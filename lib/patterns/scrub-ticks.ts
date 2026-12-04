/* Pattern: scrub-ticks (see PATTERNS.md).
   A page-progress ruler: hairline ticks with a red playhead that follows scroll progress. Hovering shows a
   ghost playhead under the pointer (it scales in and eases after the mouse); clicking jumps the page there,
   dragging the playhead scrubs. Works with or without a smooth-scroll instance (pass `scrollTo`).

   const sb = makeScrubTicks(el, { scrollTo: (y) => lenis.scrollTo(y, { duration: 1.2 }) });
   sb.set(progress)  // call from your scroll handler
   sb.kill()

   Markup it builds inside `el`: .st-bar > .st-cursor + .st-ghost. Style the colours from CSS:
   .st-bar { background-image: linear-gradient(to right, rgba(255,255,255,.15) 1px, transparent 1px) } etc. */

export type ScrubTicksOpts = {
  scrollTo?: (y: number) => void;
  max?: () => number;       // scrollable distance (default document height - viewport)
  ease?: number;            // ghost follow factor per frame (default .2)
};

export function makeScrubTicks(el: HTMLElement, o: ScrubTicksOpts = {}) {
  el.classList.add("st-root");
  const bar = document.createElement("div"); bar.className = "st-bar";
  const cur = document.createElement("i"); cur.className = "st-cursor";
  const ghost = document.createElement("i"); ghost.className = "st-ghost";
  bar.append(ghost, cur); el.appendChild(bar);
  const max = o.max ?? (() => document.documentElement.scrollHeight - innerHeight);
  const go = o.scrollTo ?? ((y: number) => scrollTo({ top: y, behavior: "smooth" }));
  let p = 0, gx = 0, gt = 0, gs = 0, gst = 0, raf = 0, drag = false;
  const w = () => bar.clientWidth;
  const at = (e: PointerEvent) => { const r = bar.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
  const loop = () => {
    gx += (gt - gx) * (o.ease ?? .2); gs += (gst - gs) * .2;
    ghost.style.transform = `translateX(${gx}px) scaleY(${gs})`;
    ghost.style.opacity = String(gs * .9);
    if (Math.abs(gt - gx) > .3 || Math.abs(gst - gs) > .01) raf = requestAnimationFrame(loop); else raf = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const enter = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; gst = 1; gt = gx = at(e) * w(); kick(); };
  const move = (e: PointerEvent) => {
    gt = at(e) * w(); kick();
    if (drag) { const y = at(e) * max(); scrollTo(0, y); }
  };
  const leave = () => { gst = 0; kick(); };
  const down = (e: PointerEvent) => {
    if (e.target === cur) { drag = true; cur.setPointerCapture(e.pointerId); el.classList.add("is-drag"); return; }
    go(at(e) * max());
  };
  const up = () => { drag = false; el.classList.remove("is-drag"); };
  bar.addEventListener("pointerenter", enter); bar.addEventListener("pointermove", move);
  bar.addEventListener("pointerleave", leave); bar.addEventListener("pointerdown", down);
  cur.addEventListener("pointermove", move); cur.addEventListener("pointerup", up); cur.addEventListener("pointercancel", up);
  return {
    set(v: number) { p = Math.max(0, Math.min(1, v)); cur.style.transform = `translateX(${p * (w() - 3)}px)`; },
    get progress() { return p; },
    kill() {
      cancelAnimationFrame(raf);
      bar.removeEventListener("pointerenter", enter); bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerleave", leave); bar.removeEventListener("pointerdown", down);
      bar.remove(); el.classList.remove("st-root");
    },
  };
}
