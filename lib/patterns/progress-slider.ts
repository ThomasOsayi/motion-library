/* Pattern: progress-slider (see PATTERNS.md). No dependencies.
   A left-aligned, contained card slider in the Flickity "contain + cellAlign left" style: the track can
   only travel until its last card meets the viewport edge, so the end positions collapse into one;
   drag (mouse or touch, with a 0.3 rubber band past the ends and a flick that carries one card), prev /
   next buttons that disable at the ends, and a progress bar whose fill is (index + 1) / positions wide
   (CSS: transition width .65s). The track glides with a CSS transform transition (`ease`, `duration`).
   Clicks are swallowed right after a drag. Keys: arrows when the viewport has focus.

   const s = progressSlider({ viewport, track, cells, fill, prev, next }, { duration: 700 });
   s.go(2); s.kill(); */

export type ProgressSliderEls = {
  viewport: HTMLElement;
  track: HTMLElement;
  cells: HTMLElement[];
  fill?: HTMLElement | null;
  prev?: HTMLButtonElement | null;
  next?: HTMLButtonElement | null;
};
export type ProgressSliderOpts = { duration?: number; ease?: string; onChange?: (i: number, n: number) => void };

export function progressSlider(el: ProgressSliderEls, o: ProgressSliderOpts = {}) {
  const { viewport, track, cells, fill, prev, next } = el;
  const dur = o.duration ?? 700, ease = o.ease ?? "cubic-bezier(0.22, 0.8, 0.25, 1)";
  let stops: number[] = [0], i = 0, x = 0, drag = false, moved = false, sx = 0, sy = 0, startX = 0, vx = 0, lastX = 0, lastT = 0, axis: "x" | "y" | "" = "";

  const measure = () => {
    const max = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const raw = cells.map((c) => Math.min(c.offsetLeft - cells[0].offsetLeft, max));
    stops = raw.filter((v, k) => k === 0 || Math.abs(v - raw[k - 1]) > 1);
    if (i > stops.length - 1) i = stops.length - 1;
  };
  const set = (px: number, anim: boolean) => {
    x = px;
    track.style.transition = anim ? `transform ${dur}ms ${ease}` : "none";
    track.style.transform = `translate3d(${-px}px, 0, 0)`;
  };
  const ui = () => {
    if (fill) fill.style.width = `${((i + 1) / stops.length) * 100}%`;
    if (prev) prev.disabled = i <= 0;
    if (next) next.disabled = i >= stops.length - 1;
    cells.forEach((c) => { const l = c.offsetLeft - cells[0].offsetLeft; c.classList.toggle("is-in", l + c.offsetWidth > x - 2 && l < x + viewport.clientWidth - 2); });
    o.onChange?.(i, stops.length);
  };
  const go = (n: number, anim = true) => { i = Math.max(0, Math.min(stops.length - 1, n)); set(stops[i], anim); ui(); };

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag = true; moved = false; axis = e.pointerType === "mouse" ? "x" : "";
    sx = e.clientX; sy = e.clientY; startX = x; vx = 0; lastX = e.clientX; lastT = performance.now();
  };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!axis) { if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return; axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"; }
    if (axis === "y") { drag = false; return; }
    if (Math.abs(dx) > 4) { moved = true; viewport.classList.add("is-dragging"); }
    const t = performance.now(); vx = (e.clientX - lastX) / Math.max(1, t - lastT); lastX = e.clientX; lastT = t;
    let px = startX - dx;
    const max = stops[stops.length - 1];
    if (px < 0) px *= 0.3; else if (px > max) px = max + (px - max) * 0.3;
    set(px, false);
  };
  const up = () => {
    if (!drag) return;
    drag = false;
    if (!moved) return;
    let best = 0;
    stops.forEach((s, k) => { if (Math.abs(s - x) < Math.abs(stops[best] - x)) best = k; });
    if (best === i && Math.abs(vx) > 0.35) best = i + (vx < 0 ? 1 : -1);
    go(best);
    setTimeout(() => viewport.classList.remove("is-dragging"), 100);
  };
  const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
  const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(i + 1); else if (e.key === "ArrowLeft") go(i - 1); };
  const noDrag = (e: Event) => e.preventDefault();
  const onPrev = () => go(i - 1), onNext = () => go(i + 1);
  const resize = () => { measure(); go(i, false); };

  viewport.style.touchAction = "pan-y";
  viewport.addEventListener("pointerdown", down);
  addEventListener("pointermove", move);
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  viewport.addEventListener("click", click, true);
  viewport.addEventListener("keydown", key);
  viewport.addEventListener("dragstart", noDrag);
  prev?.addEventListener("click", onPrev);
  next?.addEventListener("click", onNext);
  addEventListener("resize", resize);
  measure(); go(0, false);

  return {
    go: (n: number) => go(n),
    refresh: resize,
    kill: () => {
      viewport.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      viewport.removeEventListener("click", click, true);
      viewport.removeEventListener("keydown", key);
      viewport.removeEventListener("dragstart", noDrag);
      prev?.removeEventListener("click", onPrev);
      next?.removeEventListener("click", onNext);
      removeEventListener("resize", resize);
    },
  };
}
