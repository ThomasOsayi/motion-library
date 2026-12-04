/* Pattern: arc-slider (see PATTERNS.md). Needs gsap.
   Endless card slider on an arc: every card turns around one pivot far below the row, a fixed number
   of degrees per slot, so neighbours tilt away down both sides like a fanned hand. Drag (mouse or touch,
   with fling), arrow keys, or tab buttons move it; it eases to the nearest card with expo.out. Exposes
   the active index so tabs and status attributes stay in sync.

   const a = arcSlider(list, cards, { step: 20, pivot: 2.6, onChange: (i) => tabs... });
   a.go(i) / a.next() / a.prev() / a.kill()
   cards: absolutely centred in list (left 50%). pivot = distance to the pivot in card heights. */

import gsap from "gsap";

export type ArcOpts = {
  step?: number;        // degrees per slot (default 20)
  pivot?: number;       // pivot distance below card centre, in card heights (default 2.6)
  duration?: number;    // default 1.5
  ease?: string;        // default expo.out
  dragScale?: number;   // slots per card width of drag (default 1)
  onChange?: (i: number) => void;
  onDragState?: (s: "grab" | "grabbing") => void;
};

export function arcSlider(list: HTMLElement, cards: HTMLElement[], o: ArcOpts = {}) {
  const N = cards.length, step = o.step ?? 20;
  const st = { p: 0 };
  let idx = -1;
  const wrap = (i: number) => ((i % N) + N) % N;
  function layout() {
    const h = cards[0]?.offsetHeight ?? 1;
    cards.forEach((c) => { c.style.transformOrigin = `50% ${50 + (o.pivot ?? 2.6) * 100}%`; void h; });
    render();
  }
  function render() {
    const p = st.p;
    cards.forEach((c, i) => {
      let d = i - p;
      d = d - Math.round(d / N) * N;
      gsap.set(c, { xPercent: -50, rotation: d * step, zIndex: 100 - Math.round(Math.abs(d) * 10) });
      c.dataset.arcStatus = Math.abs(d) < 0.5 ? "active" : Math.abs(d) < 1.5 ? "inview" : "off";
    });
    const n = wrap(Math.round(p));
    if (n !== idx) { idx = n; o.onChange?.(idx); }
  }
  function go(i: number) {
    // shortest way round
    let t = i, d = t - st.p; d = d - Math.round(d / N) * N; t = st.p + d;
    gsap.to(st, { p: Math.round(t), duration: o.duration ?? 1.5, ease: o.ease ?? "expo.out", onUpdate: render, overwrite: true });
  }
  let down = false, x0 = 0, p0 = 0, lx = 0, lt = 0, vel = 0, moved = false, pid = -1;
  const W = () => cards[0]?.offsetWidth || 300;
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    down = true; moved = false; x0 = lx = e.clientX; lt = performance.now(); p0 = st.p; vel = 0; pid = e.pointerId;
    gsap.killTweensOf(st); o.onDragState?.("grabbing");
  };
  const onMove = (e: PointerEvent) => {
    if (!down || e.pointerId !== pid) return;
    const dx = e.clientX - x0;
    if (!moved && Math.abs(dx) > 5) { moved = true; try { list.setPointerCapture(pid); } catch {} }
    if (!moved) return;
    const t = performance.now();
    vel = (e.clientX - lx) / Math.max(1, t - lt); lx = e.clientX; lt = t;
    st.p = p0 - (dx / W()) * (o.dragScale ?? 1);
    render();
  };
  const onUp = (e: PointerEvent) => {
    if (!down || e.pointerId !== pid) return;
    down = false; o.onDragState?.("grab");
    if (!moved) return;
    const target = Math.round(st.p - vel * 0.35 * (o.dragScale ?? 1) * 1000 / W() * 0.35);
    go(target);
  };
  const block = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
  list.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  list.addEventListener("click", block, true);
  list.style.touchAction = "pan-y";
  layout();
  return {
    go: (i: number) => go(i), next: () => go(Math.round(st.p) + 1), prev: () => go(Math.round(st.p) - 1),
    layout, get index() { return idx; },
    kill() {
      gsap.killTweensOf(st);
      list.removeEventListener("pointerdown", onDown); window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp);
      list.removeEventListener("click", block, true);
    },
  };
}
