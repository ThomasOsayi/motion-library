/* Pattern: speed-scrub-parallax (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Floating photos that drift at their own speeds through a section: every `[data-speed]` element inside `root` runs
   from yPercent +range x speed to -range x speed (percent of its own height) while its section crosses the screen
   ("top bottom" to "bottom top"), scrubbed with a short lag (.25s) so wheel steps glide. On phones a gentler fixed
   drift is used instead: y from 0 to -offset rem, scrub true.

   Measured on the reference: range 60 from 768px (speeds .4 to .9), 8rem below.

   const kill = speedScrubParallax(main, { range: 60, mobileRem: 8, query: "(min-width: 768px)" });

   The trigger is the closest `section` (or the element). Returns a cleanup; do nothing under reduced motion. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type SpeedParallaxOpts = {
  range?: number;      // percent of own height per unit of speed (default 60)
  scrub?: number;      // default .25
  mobileRem?: number;  // default 8
  query?: string;      // desktop media query (default "(min-width: 768px)")
  selector?: string;   // default "[data-speed]"
};

export function speedScrubParallax(root: HTMLElement, o: SpeedParallaxOpts = {}) {
  const els = [...root.querySelectorAll<HTMLElement>(o.selector ?? "[data-speed]")];
  const mm = gsap.matchMedia();
  const q = o.query ?? "(min-width: 768px)";
  const trig = (el: HTMLElement) => el.closest("section") || el;
  mm.add(q, () => {
    els.forEach((el) => {
      const d = (o.range ?? 60) * (parseFloat(el.dataset.speed || "") || 0.5);
      gsap.fromTo(el, { yPercent: d }, {
        yPercent: -d, ease: "none",
        scrollTrigger: { trigger: trig(el), start: "top bottom", end: "bottom top", scrub: o.scrub ?? 0.25 },
      });
    });
  });
  mm.add(`not all and ${q}`, () => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    els.forEach((el) => {
      gsap.fromTo(el, { y: 0 }, {
        y: -(o.mobileRem ?? 8) * rem, ease: "none",
        scrollTrigger: { trigger: trig(el), start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  });
  return () => mm.revert();
}
