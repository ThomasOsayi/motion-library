/* Pattern: glide-slider (see PATTERNS.md). No dependencies.
   A wrap-around, draggable one-card slider with Flickity's soft physics: every frame the selected cell pulls the track
   with force = (target - x) * attraction, velocity += force, velocity *= 1 - friction, x += velocity (attraction .015 and
   friction .2 give the slow, slightly floaty glide of the reference). Cells are placed modulo the loop, so the
   neighbours peek in from both sides while it moves. Optional autoplay (3500ms, restarted after any arrow or drag,
   paused while hovered), prev / next buttons, and an onChange(index) hook (used to crossfade a big background photo and
   to flag the selected card with .is-selected). Drag with mouse or touch: a flick or a drag over a third of a cell
   moves one step. Reduced motion: jumps without the glide and never autoplays.

   const s = glideSlider(viewportEl, { cells: ".cell", autoPlay: 3500, prev, next, onChange: (i) => ... });
   s.destroy(); */

export type GlideOpts = {
  cells?: string;
  attraction?: number;
  friction?: number;
  autoPlay?: number | false;
  prev?: HTMLElement | null;
  next?: HTMLElement | null;
  onChange?: (i: number) => void;
  reduced?: boolean;
  selectedClass?: string;
};

export function glideSlider(view: HTMLElement, o: GlideOpts = {}) {
  const cells = [...view.querySelectorAll<HTMLElement>(o.cells ?? "[data-cell]")];
  const n = cells.length;
  const A = o.attraction ?? 0.015, F = o.friction ?? 0.2;
  const sel = o.selectedClass ?? "is-selected";
  let w = view.clientWidth || 1;
  let index = 0, x = 0, v = 0, target = 0;
  let raf = 0, drag: null | { sx: number; sy: number; x0: number; lastX: number; lastT: number; vel: number; moved: boolean; id: number } = null;
  let timer = 0, hovered = false, alive = true;
  view.style.touchAction = "pan-y";
  cells.forEach((c) => { c.style.position = "absolute"; c.style.top = "0"; c.style.left = "0"; c.style.width = "100%"; });
  if (n) { cells[0].style.position = "relative"; }

  const place = () => {
    const L = n * w;
    cells.forEach((c, i) => {
      let p = i * w - x;
      p = ((p % L) + L) % L;
      if (p > L - w) p -= L;
      c.style.transform = `translate3d(${p}px,0,0)`;
    });
  };
  const mark = () => cells.forEach((c, i) => c.classList.toggle(sel, i === index));
  const tick = () => {
    raf = 0;
    if (!alive || drag) return;
    const f = (target - x) * A;
    v = (v + f) * (1 - F);
    x += v;
    if (Math.abs(target - x) < 0.1 && Math.abs(v) < 0.01) { x = target; v = 0; place(); return; }
    place();
    raf = requestAnimationFrame(tick);
  };
  const go = (i: number, user = false) => {
    const step = i - index;
    index = ((i % n) + n) % n;
    target += step * w;
    mark();
    o.onChange?.(index);
    if (o.reduced) { x = target; v = 0; place(); }
    else if (!raf) raf = requestAnimationFrame(tick);
    if (user) restart();
  };
  const play = () => {
    clearTimeout(timer);
    if (!o.autoPlay || o.reduced) return;
    timer = window.setTimeout(() => { if (!hovered && !drag && !document.hidden) go(index + 1); play(); }, o.autoPlay);
  };
  const restart = () => play();

  const onPrev = () => go(index - 1, true);
  const onNext = () => go(index + 1, true);
  o.prev?.addEventListener("click", onPrev);
  o.next?.addEventListener("click", onNext);

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag = { sx: e.clientX, sy: e.clientY, x0: x, lastX: e.clientX, lastT: performance.now(), vel: 0, moved: false, id: e.pointerId };
    cancelAnimationFrame(raf); raf = 0;
  };
  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.sx;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(e.clientY - drag.sy) > Math.abs(dx)) { drag = null; return; }
      drag.moved = true;
      view.setPointerCapture?.(e.pointerId);
    }
    const t = performance.now();
    drag.vel = (e.clientX - drag.lastX) / Math.max(1, t - drag.lastT);
    drag.lastX = e.clientX; drag.lastT = t;
    x = drag.x0 - dx;
    place();
  };
  const up = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.moved) { if (!raf) raf = requestAnimationFrame(tick); return; }
    const dx = d.x0 - x;
    // keep the position where the finger left it and glide to the chosen cell
    let step = 0;
    if (dx > w / 3 || d.vel > 0.4) step = -1;
    else if (dx < -w / 3 || d.vel < -0.4) step = 1;
    v = -d.vel * 16 * 0.3;
    target = target + step * w;
    index = (((index + step) % n) + n) % n;
    mark(); o.onChange?.(index);
    restart();
    if (o.reduced) { x = target; v = 0; place(); } else if (!raf) raf = requestAnimationFrame(tick);
  };
  const clickGuard = (e: MouseEvent) => { if (Math.abs(x - target) > 8) { e.preventDefault(); e.stopPropagation(); } };
  const enter = () => (hovered = true);
  const leave = () => { hovered = false; };
  const resize = () => {
    const nw = view.clientWidth || 1;
    if (nw === w) return;
    const k = nw / w; w = nw; x *= k; target *= k; place();
  };
  view.addEventListener("pointerdown", down);
  addEventListener("pointermove", move);
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  view.addEventListener("click", clickGuard, true);
  view.addEventListener("pointerenter", enter);
  view.addEventListener("pointerleave", leave);
  const ro = new ResizeObserver(resize);
  ro.observe(view);
  w = view.clientWidth || 1;
  place(); mark(); o.onChange?.(0); play();

  return {
    go: (i: number) => go(i, true),
    get index() { return index; },
    destroy() {
      alive = false;
      cancelAnimationFrame(raf); clearTimeout(timer); ro.disconnect();
      o.prev?.removeEventListener("click", onPrev);
      o.next?.removeEventListener("click", onNext);
      view.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      view.removeEventListener("click", clickGuard, true);
      view.removeEventListener("pointerenter", enter);
      view.removeEventListener("pointerleave", leave);
    },
  };
}
