/* Pattern: glow-field (see PATTERNS.md). No dependencies.
   Soft drifting colour glows behind a hero, as on yogabynina.com: a few big radial-gradient discs that
   breathe (scale up slowly, ease back, loop) and drift toward or away from the pointer with very heavy
   smoothing, so they feel like light moving through mist. The softness comes from a many-stop gaussian
   gradient, never from CSS filter blur, so it stays cheap on full-viewport layers.

   const field = makeGlowField(heroEl, [
     { color: "#c5af81", size: "60vw", pos: { left: "15%", top: "7%" }, followX: [-30, 70], followY: [-70, 30] },
     { color: "#111111", alpha: 0.4, size: "40vw", pos: { right: "20%", bottom: "19%" }, followX: [40, -60], followY: [60, -60], pulse: { delay: 0.2 } },
   ], { smoothing: 0.96, rest: [0.4, 0.25] });
   field.fadeIn(1);   // opacity 0 -> 1 over 1 s
   field.kill();

   followX / followY are translate percentages (of the glow's own size) at pointer 0 and 1 across the host
   (or `pointerTarget`). pulse: scale to `up` over `upDur`, then to `down` over `downDur`, looped (sine out). */

export type GlowSpec = {
  color: string;
  /** peak alpha (default 1) */
  alpha?: number;
  /** css width/height, e.g. "60vw" or "80vh" */
  size: string;
  pos: { left?: string; top?: string; right?: string; bottom?: string };
  /** radius where the glow reaches 0, as a fraction of the half size (default 0.95) */
  reach?: number;
  followX?: [number, number];
  followY?: [number, number];
  pulse?: { up?: number; down?: number; upDur?: number; downDur?: number; delay?: number } | false;
};

export type GlowFieldOpts = {
  /** per-frame smoothing at 60fps, 0..1 (0.96 = very slow, as Webflow "smoothing 96") */
  smoothing?: number;
  /** resting pointer position before the first move, 0..1 */
  rest?: [number, number];
  pointerTarget?: HTMLElement;
  /** no motion at all (reduced motion) */
  still?: boolean;
  className?: string;
  zIndex?: number;
};

function rgb(hex: string) {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h.slice(0, 6);
  const n = parseInt(f, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** many-stop gaussian radial gradient, reads like a blurred disc */
export function softGlow(color: string, alpha = 1, reach = 0.95) {
  const [r, g, b] = rgb(color);
  const stops: string[] = [];
  const N = 10;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const a = i === N ? 0 : alpha * Math.exp(-t * t * 3.2) * (1 - t * t * 0.35);
    stops.push(`rgba(${r},${g},${b},${a.toFixed(3)}) ${(t * reach * 100).toFixed(1)}%`);
  }
  return `radial-gradient(circle closest-side, ${stops.join(",")})`;
}

const sineOut = (t: number) => Math.sin((t * Math.PI) / 2);

export function makeGlowField(host: HTMLElement, initial: GlowSpec[], o: GlowFieldOpts = {}) {
  const specs = initial.slice();
  const layer = document.createElement("div");
  layer.className = o.className ?? "glow-field";
  Object.assign(layer.style, { position: "absolute", inset: "0", pointerEvents: "none", zIndex: String(o.zIndex ?? 0), overflow: "hidden" });
  host.prepend(layer);
  const els = specs.map((s) => {
    const d = document.createElement("div");
    Object.assign(d.style, { position: "absolute", width: s.size, height: s.size, backgroundImage: softGlow(s.color, s.alpha ?? 1, s.reach ?? 0.95), willChange: "transform" }, s.pos);
    layer.appendChild(d);
    return d;
  });

  const sm = o.smoothing ?? 0.96;
  const rest = o.rest ?? [0.5, 0.5];
  let tx = rest[0], ty = rest[1], cx = tx, cy = ty;
  const target = o.pointerTarget ?? host;
  const onMove = (e: PointerEvent) => {
    const r = target.getBoundingClientRect();
    tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  };

  const pulses = specs.map((s) => (s.pulse === false ? null : { up: 1.5, down: 0.75, upDur: 3, downDur: 1.75, delay: 0, ...(s.pulse || {}) }));
  const upLen = Math.max(0, ...pulses.map((p) => (p ? p.delay + p.upDur : 0)));
  const downLen = Math.max(0, ...pulses.map((p) => (p ? p.downDur : 0)));
  const cycle = upLen + downLen;

  const scaleAt = (i: number, t: number) => {
    const p = pulses[i];
    if (!p || cycle === 0) return 1;
    const first = t < cycle;
    const tc = t % cycle;
    const from = first ? 1 : p.down;
    if (tc < p.delay) return from;
    if (tc < p.delay + p.upDur) return from + (p.up - from) * sineOut((tc - p.delay) / p.upDur);
    if (tc < upLen) return p.up;
    const k = Math.min(1, (tc - upLen) / p.downDur);
    return p.up + (p.down - p.up) * sineOut(k);
  };

  const apply = (t: number) => {
    els.forEach((d, i) => {
      const s = specs[i];
      const fx = s.followX ?? [0, 0], fy = s.followY ?? [0, 0];
      const x = fx[0] + (fx[1] - fx[0]) * cx;
      const y = fy[0] + (fy[1] - fy[0]) * cy;
      d.style.transform = `translate3d(${x.toFixed(2)}%,${y.toFixed(2)}%,0) scale(${scaleAt(i, t).toFixed(4)})`;
    });
  };

  let raf = 0, last = 0, clock = 0, visible = true, alive = true;
  const loop = (now: number) => {
    if (!alive) return;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016;
    last = now;
    clock += dt;
    const k = 1 - Math.pow(sm, dt * 60);
    cx += (tx - cx) * k;
    cy += (ty - cy) * k;
    apply(clock);
    raf = visible ? requestAnimationFrame(loop) : 0;
  };

  let io: IntersectionObserver | null = null;
  if (o.still) apply(0);
  else {
    window.addEventListener("pointermove", onMove, { passive: true });
    io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) { last = 0; raf = requestAnimationFrame(loop); }
    });
    io.observe(host);
    raf = requestAnimationFrame(loop);
  }

  return {
    layer,
    els,
    fadeIn(seconds = 1, delay = 0) {
      layer.style.opacity = "0";
      layer.style.transition = `opacity ${seconds}s ease ${delay}s`;
      requestAnimationFrame(() => requestAnimationFrame(() => (layer.style.opacity = "1")));
    },
    setPointer(x: number, y: number) { tx = x; ty = y; },
    /** swap sizes, positions and follow ranges (e.g. on a breakpoint change); colours stay */
    update(next: GlowSpec[]) {
      next.forEach((n, i) => {
        const d = els[i];
        if (!d) return;
        specs[i] = { ...specs[i], ...n };
        d.style.left = d.style.right = d.style.top = d.style.bottom = "";
        Object.assign(d.style, { width: n.size, height: n.size }, n.pos);
      });
      if (o.still) apply(0);
    },
    kill() {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      io?.disconnect();
      layer.remove();
    },
  };
}
