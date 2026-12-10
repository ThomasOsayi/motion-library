/* Pattern: parallax-frame (see PATTERNS.md). No dependencies.
   Rounded card frames whose picture drifts inside them while the card crosses the viewport. The media is
   taller than the frame (140% on desktop, 125% on phones, set in CSS) and slides from translateY(start%) to
   translateY(end%) of its own height as progress runs 0 to 1, where progress = (vh - top) / (vh + height):
   0 when the frame's top touches the bottom of the screen, 1 when its bottom leaves the top.
   Pair with a CSS hover: overlay opacity up a step and media scale 1.02 (.6s cubic-bezier(.33,1,.68,1)).

   const kill = parallaxFrame([...root.querySelectorAll(".frame")], { start: -19, end: 4 });
   Markup: <div class="frame" style="overflow:clip;border-radius:20px;position:absolute;inset:0">
             <div data-parallax style="height:140%">...img or svg...</div>
           </div>
   The moving layer is the element matched by `media` (default: first child). Works with Lenis (it scrolls the window). */

export type ParallaxFrameOpts = {
  start?: number; // % of the media's own height at progress 0 (-19)
  end?: number; // % at progress 1 (4)
  media?: string; // selector of the moving layer inside each frame
  reduced?: boolean; // park every layer at the mid point
};

export function parallaxFrame(frames: HTMLElement[], o: ParallaxFrameOpts = {}) {
  const s = o.start ?? -19, e = o.end ?? 4;
  const items = frames
    .map((f) => ({ f, m: (o.media ? f.querySelector(o.media) : f.firstElementChild) as HTMLElement | null }))
    .filter((x): x is { f: HTMLElement; m: HTMLElement } => !!x.m);
  if (o.reduced) {
    items.forEach(({ m }) => { m.style.transform = `translate3d(0, ${(s + e) / 2}%, 0)`; });
    return () => {};
  }
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = innerHeight;
    for (const { f, m } of items) {
      const r = f.getBoundingClientRect();
      const p = (vh - r.top) / (vh + r.height);
      if (p <= 0 || p >= 1) continue;
      m.style.transform = `translate3d(0, ${(s + (e - s) * p).toFixed(3)}%, 0)`;
    }
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(update); };
  // start every layer where progress 0 would put it, then measure
  items.forEach(({ m }) => { m.style.transform = `translate3d(0, ${s}%, 0)`; });
  update();
  addEventListener("scroll", on, { passive: true });
  addEventListener("resize", on);
  return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
}
