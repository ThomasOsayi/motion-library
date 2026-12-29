/* Pattern: tally-draw (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A brand mark built like a tally (four upright strokes and a slash) that writes itself as a section
   scrolls: the mark sits in a CSS sticky holder (e.g. `position: sticky; top: 33%` in an absolutely placed
   full-height column behind a card grid, like a Lottie mark that plays with scroll), each upright grows
   from the baseline in turn (scaleY 0 to 1, transform-origin bottom) over the first `barsEnd` of the
   section, then the slash draws (stroke-dashoffset) until `slashEnd`, and the whole thing rubs out again
   in reverse when scrolled back. Any SVG works: mark uprights `[data-tally-bar]` (rects) and the slash
   `[data-tally-slash]` (a stroked path). Reduced motion shows the finished mark.

   const kill = tallyDraw(svg, { trigger: section, start: "top 60%", end: "bottom 60%" }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type TallyDrawOpts = { trigger?: Element; start?: string; end?: string; barsEnd?: number; slashEnd?: number; scrub?: number | boolean; overlap?: number };

export function tallyDraw(svg: SVGSVGElement, o: TallyDrawOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const bars = [...svg.querySelectorAll<SVGGraphicsElement>("[data-tally-bar]")];
  const slash = svg.querySelector<SVGPathElement>("[data-tally-slash]");
  const len = slash ? slash.getTotalLength() : 0;
  const barsEnd = o.barsEnd ?? 0.55, slashEnd = o.slashEnd ?? 0.8, overlap = o.overlap ?? 0.35;
  const set = (p: number) => {
    const n = bars.length, seg = barsEnd / (n - (n - 1) * overlap || 1);
    bars.forEach((b, i) => {
      const s0 = i * seg * (1 - overlap), v = gsap.utils.clamp(0, 1, (p - s0) / seg);
      b.style.transform = `scaleY(${gsap.parseEase("power2.out")(v)})`;
    });
    if (slash) {
      const v = gsap.utils.clamp(0, 1, (p - barsEnd) / (slashEnd - barsEnd));
      slash.style.strokeDashoffset = String(len * (1 - gsap.parseEase("power1.inOut")(v)));
    }
  };
  bars.forEach((b) => { b.style.transformBox = "fill-box"; b.style.transformOrigin = "50% 100%"; });
  if (slash) { slash.style.strokeDasharray = `${len} ${len}`; }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { set(1); return () => {}; }
  set(0);
  const proxy = { p: 0 };
  const tw = gsap.to(proxy, { p: 1, ease: "none", onUpdate: () => set(proxy.p), scrollTrigger: { trigger: o.trigger ?? svg, start: o.start ?? "top 70%", end: o.end ?? "bottom 70%", scrub: o.scrub ?? 0.6 } });
  return () => { tw.scrollTrigger?.kill(); tw.kill(); set(1); };
}
