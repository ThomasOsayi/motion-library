/* Pattern: overscan-parallax (see PATTERNS.md). No dependencies.
   Split-section image parallax with an overscanned layer. The layer is absolutely positioned inside an
   overflow: hidden media box and stretched `speed * 10` px above and below it, then moved by up to that
   much as the box crosses the screen:
     u = clamp((innerHeight - box.top) / (innerHeight + box.height), 0, 1)   // 0 entering, 1 leaving
     d = 2u - 1                                                               // -1 .. 1
   The first d seen while the box is on screen becomes the rest position c (so a box that loads mid-screen
   does not jump), and d is renormalised from c to the ends: p = (d - c) / (d >= c ? 1 - c : 1 + c).
   transform = translate3d(0, p * speed * 10 px, 0). Negative speed moves the other way.
   Only at min-width 1024px with motion allowed; elsewhere the layer is reset and the overscan removed.

   const kill = overscanParallax([{ layer: el, speed: 15 }, { layer: el2, speed: -15 }]);
   Markup: <div class="media" style="position:relative;overflow:hidden"><div class="layer"><img></div></div>
   (the layer gets position:absolute; inset: -overscan 0 from this module) */

export type OverscanItem = { layer: HTMLElement; speed: number };

export function overscanParallax(items: OverscanItem[], o: { query?: string } = {}) {
  const mq = matchMedia(o.query ?? "(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
  const state = items.map((it) => ({ ...it, parent: it.layer.parentElement as HTMLElement, rest: undefined as number | undefined, range: Math.abs(it.speed) * 10 }));
  let raf = 0;
  const reset = () => state.forEach((s) => {
    s.layer.style.removeProperty("transform"); s.layer.style.removeProperty("will-change");
    s.layer.style.position = "absolute"; s.layer.style.inset = "0"; s.rest = undefined;
  });
  const frame = () => {
    raf = 0;
    if (!mq.matches) { reset(); return; }
    const vh = innerHeight;
    for (const s of state) {
      if (!s.parent) continue;
      s.layer.style.position = "absolute";
      s.layer.style.inset = `-${s.range}px 0`;
      const r = s.parent.getBoundingClientRect();
      const u = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const d = u * 2 - 1;
      if (s.rest === undefined) s.rest = u > 0 && u < 1 ? d : 0;
      const c = s.rest;
      const p = (d - c) / (d >= c ? 1 - c : 1 + c);
      s.layer.style.transform = `translate3d(0, ${(p * s.range * Math.sign(s.speed)).toFixed(2)}px, 0)`;
      s.layer.style.willChange = "transform";
    }
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const ro = new ResizeObserver(on);
  state.forEach((s) => s.parent && ro.observe(s.parent));
  addEventListener("scroll", on, { passive: true, capture: true });
  addEventListener("resize", on);
  mq.addEventListener("change", on);
  frame();
  return () => {
    cancelAnimationFrame(raf); ro.disconnect();
    removeEventListener("scroll", on, { capture: true } as EventListenerOptions);
    removeEventListener("resize", on);
    mq.removeEventListener("change", on);
    reset();
  };
}
