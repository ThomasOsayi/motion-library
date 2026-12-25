// depth-row-carousel: a single-row product carousel where every tile sits on one horizontal line and is sized,
// faded and stacked by a gaussian of its distance from the centre. Tiles are spaced by their own visual width
// (wide and narrow products keep an even gap), the row is pushed apart round the active tile with a tanh so the
// centre piece gets air, and the position eases towards its target with frame-rate independent damping
// (18/s while dragging, 6/s otherwise). Wheel moves it freely (0.004 per pixel) and settles on the nearest tile
// 160ms after the last event; drag uses a 6px threshold and flicks by velocity; arrow keys step; a hovered tile
// grows 15% and comes to full opacity. Framework free: give it the tile elements and their widths.

export type DepthRowGeo = {
  size: number; // tile box (square, px)
  pitch: number; // px per unit of slot distance
  sigma: number; // gaussian width (px)
  push: number; // extra spread round the centre (px)
  minScale: number;
  rowCenter: number; // 0..1 of the stage height
  compact: boolean;
};

/** Stage geometry by viewport, with an optional free band (top, bottom px) the row must fit in. */
export function depthRowGeo(w: number, h: number, band?: { top: number; bottom: number } | null): DepthRowGeo {
  const wide = w >= 768;
  const compact = h < 520;
  let size = compact
    ? Math.min(0.34 * h, 0.26 * w)
    : wide && w > h
      ? Math.min(0.46 * h, 0.27 * w)
      : wide
        ? Math.min(0.42 * w, 0.34 * h)
        : Math.min(0.66 * w, 0.38 * h);
  const room = band ? band.bottom - band.top : 0;
  if (room > 0) size = Math.min(size, 0.86 * room);
  const pitch = wide ? size / 2.4 : 0.6 * size;
  return {
    size,
    pitch,
    sigma: 1.1 * pitch,
    push: pitch * (wide ? 1.4 : 0.75),
    minScale: (0.95 * pitch) / size,
    rowCenter: room > 0 ? (band!.top + band!.bottom) / 2 / h : compact ? 0.56 : 0.47,
    compact,
  };
}

/** Visual footprint of a product of aspect w/h inside a square box: scale applied to the image and its width share. */
export function aspectFit(aspect: number) {
  const a = aspect > 0 && Number.isFinite(aspect) ? aspect : 1;
  const wr = Math.min(1, a);
  const hr = Math.min(1, 1 / a);
  const scale = Math.max(0.7, Math.min(1, Math.sqrt(0.5 / (wr * hr)), 0.86 / hr, 0.92 / wr));
  return { scale, width: wr * scale };
}

export type DepthRowOptions = {
  stage: HTMLElement; // receives wheel / pointer events
  tiles: () => (HTMLElement | null)[];
  widths: () => number[]; // aspectFit(...).width per tile
  geo: () => DepthRowGeo | null;
  stageWidth: () => number;
  onIndex?: (i: number) => void;
  onInteract?: () => void;
  /** wheel or swipe up / back while on the first tile (e.g. return to an intro above) */
  onLeaveStart?: () => void;
  instant?: boolean; // reduced motion: no easing
  keys?: boolean;
};

export function depthRowCarousel(o: DepthRowOptions) {
  let pos = 0; // current (fractional index)
  let target = 0;
  let current = 0;
  let raf = 0;
  let last = 0;
  let hovered: number | null = null;
  const hover: number[] = [];
  let settleT: number | null = null;
  const drag = { down: false, moved: false, startX: 0, startY: 0, lastX: 0, lastT: 0, v: 0 };

  const count = () => o.tiles().length;
  const clamp = (v: number) => Math.max(0, Math.min(count() - 1, v));

  function slots() {
    const w = o.widths();
    const gaps = w.slice(1).map((x, i) => (w[i] + x) / 2 + 0.3);
    const mean = gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 1;
    const u = [0];
    for (const g of gaps) u.push(u[u.length - 1] + g / mean);
    const meanW = w.length ? w.reduce((a, b) => a + b, 0) / w.length : 1;
    return { u, w, meanW };
  }
  function slotAt(u: number[], t: number) {
    if (!u.length) return t;
    if (t <= 0) return u[0] + t;
    const n = u.length - 1;
    if (t >= n) return u[n] + (t - n);
    const i = Math.floor(t);
    return u[i] + (t - i) * (u[i + 1] - u[i]);
  }
  function widthAt(w: number[], t: number) {
    if (!w.length) return 1;
    if (w.length === 1) return w[0];
    const c = Math.min(w.length - 1, Math.max(0, t));
    const i = Math.min(w.length - 2, Math.floor(c));
    return w[i] + (c - i) * (w[i + 1] - w[i]);
  }

  function layout() {
    const g = o.geo();
    if (!g) return;
    const els = o.tiles();
    const s = slots();
    const at = slotAt(s.u, pos);
    const spread = g.push * Math.min(1.35, Math.max(0.55, widthAt(s.w, pos) / s.meanW));
    const half = o.stageWidth() / 2;
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (!el) continue;
      const d = ((s.u[i] ?? i) - at) * g.pitch;
      const k = Math.exp(-((d / g.sigma) ** 2));
      const h = hover[i] ?? 0;
      const scale = Math.min(1, (g.minScale + (1 - g.minScale) * k) * (1 + 0.15 * h));
      const x = d + spread * Math.tanh(d / g.sigma);
      const op = 0.55 + 0.45 * k;
      el.style.transform = `translate3d(${x.toFixed(1)}px,0,0) scale(${scale.toFixed(3)})`;
      el.style.opacity = String(op + (1 - op) * h);
      el.style.zIndex = String(Math.round(100 * k) + (h > 0.01 ? 101 : 0));
      el.style.visibility = Math.abs(x) > half + g.size ? "hidden" : "visible";
      if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
    }
    if (best !== current) { current = best; o.onIndex?.(best); }
  }

  function frame(t: number) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    const k = o.instant ? 1 : 1 - Math.exp(-dt * (drag.down ? 18 : 6));
    pos += (target - pos) * k;
    const kh = o.instant ? 1 : 1 - Math.exp(-12 * dt);
    let still = true;
    for (let i = 0; i < count(); i++) {
      const want = hovered === i ? 1 : 0;
      const v = hover[i] ?? 0;
      if (v !== want) {
        hover[i] = Math.abs(want - v) < 0.005 ? want : v + (want - v) * kh;
        if (hover[i] !== want) still = false;
      }
    }
    layout();
    if (Math.abs(target - pos) < 5e-4 && still) { pos = target; layout(); raf = 0; }
    else raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  function settle(by = 0) { target = clamp(Math.round(target + by)); kick(); }
  function go(i: number) { target = clamp(i); kick(); }
  function step(d: number) { go(Math.round(target) + d); o.onInteract?.(); }

  function onWheel(e: WheelEvent) {
    e.preventDefault();
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (o.onLeaveStart && d < 0 && target <= 0.05) { o.onLeaveStart(); return; }
    target = clamp(target + 0.004 * d);
    o.onInteract?.();
    if (settleT !== null) clearTimeout(settleT);
    settleT = window.setTimeout(() => settle(), 160);
    kick();
  }
  function onDown(e: PointerEvent) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    Object.assign(drag, { down: true, moved: false, startX: e.clientX, lastX: e.clientX, startY: e.clientY, lastT: performance.now(), v: 0 });
    const pointerType = e.pointerType;
    const move = (ev: PointerEvent) => {
      const g = o.geo();
      if (!g) return;
      if (o.onLeaveStart && pointerType === "touch" && !drag.moved && ev.clientY - drag.startY > 60 &&
        Math.abs(ev.clientY - drag.startY) > 1.5 * Math.abs(ev.clientX - drag.startX) && target <= 0.05) {
        up(); o.onLeaveStart(); return;
      }
      if (!drag.moved && Math.abs(ev.clientX - drag.startX) > 6) drag.moved = true;
      if (!drag.moved) return;
      o.onInteract?.();
      const now = performance.now();
      const dx = ev.clientX - drag.lastX;
      target = clamp(target - dx / g.pitch);
      drag.v = -dx / g.pitch / Math.max(1, now - drag.lastT);
      drag.lastX = ev.clientX;
      drag.lastT = now;
      kick();
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      drag.down = false;
      if (drag.moved) { settle(320 * drag.v); setTimeout(() => (drag.moved = false), 0); }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }
  function onClickCapture(e: MouseEvent) { if (drag.moved) { e.preventDefault(); e.stopPropagation(); } }
  function onKey(e: KeyboardEvent) {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  }

  o.stage.addEventListener("wheel", onWheel, { passive: false });
  o.stage.addEventListener("pointerdown", onDown);
  o.stage.addEventListener("click", onClickCapture, true);
  if (o.keys !== false) window.addEventListener("keydown", onKey);

  return {
    layout,
    go,
    step,
    /** restart from `from` tiles to the right (the row slides in) and land on 0 */
    reset(from = 4) {
      hovered = null; hover.length = 0;
      target = 0; pos = o.instant ? 0 : from; current = -1;
      layout(); kick();
    },
    hover(i: number, on: boolean) { if (on) hovered = i; else if (hovered === i) hovered = null; kick(); },
    get index() { return current; },
    get dragging() { return drag.moved; },
    destroy() {
      cancelAnimationFrame(raf);
      if (settleT !== null) clearTimeout(settleT);
      o.stage.removeEventListener("wheel", onWheel);
      o.stage.removeEventListener("pointerdown", onDown);
      o.stage.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("keydown", onKey);
    },
  };
}

/** Soft silhouette shadow of a cut-out image drawn on a canvas behind it (shadow offset trick, no filters). */
export function alphaShadow(canvas: HTMLCanvasElement, img: HTMLImageElement, box: number, opts: { color?: string; blur?: number; dy?: number } = {}) {
  if (!img.naturalWidth || !img.naturalHeight) return;
  const full = box + 160;
  canvas.width = Math.round(full * 0.5);
  canvas.height = Math.round(full * 0.5);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const f = Math.min(box / img.naturalWidth, box / img.naturalHeight);
  const w = img.naturalWidth * f;
  const h = img.naturalHeight * f;
  const off = canvas.width + 100;
  ctx.shadowColor = opts.color ?? "rgba(0,0,0,0.38)";
  ctx.shadowBlur = opts.blur ?? 28;
  ctx.shadowOffsetX = off;
  ctx.shadowOffsetY = opts.dy ?? 12;
  ctx.drawImage(img, (80 + (box - w) / 2) * 0.5 - off, (80 + (box - h) / 2) * 0.5, w * 0.5, h * 0.5);
}
