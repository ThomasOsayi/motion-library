/* Pattern: list-scale-handoff (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A long list scrolls up the right edge; every item sticks at a line (default 52% of the viewport), and as the page
   moves on it shrinks to 0 from its top-right corner while its twin grows from 0 at the bottom-left of a fixed list
   on the left edge, which then scrolls away upward with the page. Both lists usually sit in mix-blend-mode:
   difference so they read over photos and white alike.

   Markup: right list items stick (`position: sticky; top: 52dvh`); a parallel invisible list of the same item heights,
   not sticky, provides the triggers (sticky elements give ScrollTrigger the wrong positions).
   const kill = scaleHandoff({ left, right, markers, line: 0.52 }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type ScaleHandoffOpts = {
  /** items of the fixed left list (absolutely stacked at its bottom) */
  left: HTMLElement[];
  /** inner spans of the sticky right list items */
  right: HTMLElement[];
  /** non-sticky twins of the right items, used as triggers */
  markers: HTMLElement[];
  /** the handoff line as a fraction of the viewport height */
  line?: number;
};

export function scaleHandoff(o: ScaleHandoffOpts) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const line = o.line ?? 0.52;
  const pct = `${Math.round(line * 100)}%`;
  const sts: ScrollTrigger[] = [];
  if (RM) {
    gsap.set(o.left, { autoAlpha: 0 });
    return () => gsap.set(o.left, { clearProps: "all" });
  }
  gsap.set(o.left, { scale: 0, transformOrigin: "0% 100%" });
  o.markers.forEach((m, i) => {
    const swap = gsap.timeline()
      .fromTo(o.right[i], { scale: 1, transformOrigin: "100% 0%" }, { scale: 0, ease: "none", duration: 0.5 }, 0)
      .fromTo(o.left[i], { scale: 0, transformOrigin: "0% 100%" }, { scale: 1, ease: "none", duration: 0.5 }, 0);
    sts.push(ScrollTrigger.create({ animation: swap, trigger: m, start: `top ${pct}`, end: `bottom ${pct}`, scrub: true }));
    const away = gsap.fromTo(o.left[i], { y: 0 }, { y: () => -line * innerHeight, ease: "none", duration: 1, immediateRender: false });
    sts.push(ScrollTrigger.create({ animation: away, trigger: m, start: `bottom ${pct}`, end: "bottom top", scrub: true, invalidateOnRefresh: true }));
  });
  return () => {
    sts.forEach((s) => { s.animation?.kill(); s.kill(); });
    gsap.set([...o.left, ...o.right], { clearProps: "all" });
  };
}
