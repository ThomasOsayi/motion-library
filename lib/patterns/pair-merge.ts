/* Pattern: pair-merge (see PATTERNS.md). Needs gsap + ScrollTrigger.
   "Make the match" scene: two halves of one photo enter from opposite sides of a light section and lock
   together behind a big headline, then shrink to a small print. The back half is the full photo with a ghost
   (hatched cut-out) where the subject should be; the front half is only the cut-out subject (a mask or a
   transparent PNG), so the picture is complete only once both meet.
   Desktop: the section pins when its bottom reaches the bottom of the screen and a scrubbed timeline runs over
   `distance` px (slide in for half, shrink for half, scrub 1.2). Phones: the same timeline plays once
   (0.7 s sine.out in, 0.7 s sine.in shrink) when the section centre passes 75% of the screen, reversing on
   the way back.

   <section data-pair style="position:relative;overflow:hidden">
     <div data-back style="position:absolute;z-index:-1"><img/><i class="ghost"/></div>
     <h2 style="position:relative;z-index:2">make the match</h2>
     <div data-front style="position:absolute;z-index:1"><img style="mask-image:url(arch.svg)"/></div>
   </section>
   const kill = pairMerge({ section, front, back, mode: isPhone ? "toggle" : "scrub" }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type PairMergeOpts = {
  section: HTMLElement;
  front: HTMLElement;
  back: HTMLElement;
  mode?: "scrub" | "toggle";
  /** start offset of each half, in vw (default 65 scrub, 100 toggle) */
  from?: number;
  /** final scale (default 0.3) */
  scale?: number;
  /** pinned scroll length in px for scrub mode (default 2000) */
  distance?: number;
  scrub?: number | boolean;
};

export function pairMerge(o: PairMergeOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const toggle = o.mode === "toggle";
  const from = o.from ?? (toggle ? 100 : 65);
  const tl = gsap.timeline({ paused: toggle });
  const d = toggle ? 0.7 : 2;
  tl.fromTo(o.front, { x: `${from}vw` }, { x: "0vw", duration: d, ease: toggle ? "sine.out" : "power1.out" }, 0)
    .fromTo(o.back, { x: `${-from}vw` }, { x: "0vw", duration: d, ease: toggle ? "sine.out" : "power1.out" }, 0)
    .to([o.back, o.front], { scale: o.scale ?? 0.3, x: 0, duration: d, ease: toggle ? "sine.in" : "power1.out" });
  const st = toggle
    ? ScrollTrigger.create({ trigger: o.section, start: "center 75%", end: "bottom top", animation: tl, toggleActions: "play none none reverse" })
    : ScrollTrigger.create({ trigger: o.section, pin: true, start: "bottom bottom", end: `+=${o.distance ?? 2000}`, animation: tl, scrub: o.scrub ?? 1.2 });
  return () => { st.kill(); tl.kill(); gsap.set([o.front, o.back], { clearProps: "transform" }); };
}
