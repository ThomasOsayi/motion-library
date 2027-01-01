/* Pattern: pill-loader (see PATTERNS.md). Needs gsap.
   Opening curtain for calm, crafted brands: the hero turns a deep colour, a page-coloured pill (aspect 2/3,
   fully rounded) grows from nothing to 20vw in the middle while a 0 to 100% counter runs underneath (2.5s,
   power2.inOut) and the hero's mascot or line drawing floats up into the pill. At 2.5s the pill swells to
   100vw, which is taller than the screen, so it becomes the page background; only its curved shoulders stay
   visible as two slivers of the deep colour in the bottom corners of the hero. The drawing glides back to its
   place and `onReveal` fires at 4s for the nav and title entrances.

   The stage IS the hero background (absolute, inset 0, overflow hidden, below the hero content), so nothing
   has to be removed afterwards. Desktop only on the reference; on phones or with reduced motion call
   `pillLoader.skip(...)` to set the end state.

   const tl = pillLoader({ stage, pill, count, float: bird, colour: "#6d7056", onReveal: heroIn });  */

import gsap from "gsap";

export type PillLoaderOpts = {
  stage: HTMLElement;          // full hero background
  pill: HTMLElement;           // the growing pill (aspect-ratio 2/3; border-radius 999px; width 0)
  count?: HTMLElement | null;  // the % counter
  float?: HTMLElement | null;  // drawing that rises into the pill and settles back
  colour: string;              // the deep colour shown while loading
  lift?: string;               // how far the drawing rises (default -40vh)
  onReveal?: () => void;       // at 4.01s
  onDone?: () => void;         // at 5.06s
};

export function pillLoader(o: PillLoaderOpts) {
  const tl = gsap.timeline({ onComplete: o.onDone });
  gsap.set(o.stage, { backgroundColor: o.colour });
  tl.fromTo(o.pill, { width: "0vw" }, { width: "20vw", duration: 1, ease: "power2.out" }, 0);
  if (o.float) {
    tl.to(o.float, { y: o.lift ?? "-40vh", duration: 1.5, ease: "power3.inOut" }, 0)
      .to(o.float, { y: 0, duration: 2, ease: "power2.inOut" }, 3);
  }
  if (o.count) {
    const v = { n: 0 };
    tl.to(v, { n: 100, duration: 2.5, ease: "power2.inOut", onUpdate: () => { o.count!.textContent = `${Math.round(v.n)}%`; } }, 0)
      .to(o.count, { opacity: 0, y: -12, duration: 0.5, ease: "power2.out" }, 2.65);
  }
  tl.to(o.pill, { width: "100vw", duration: 1.5, ease: "power2.inOut" }, 2.5);
  if (o.onReveal) tl.call(o.onReveal, [], 4.01);
  tl.set({}, {}, 5.06);
  return tl;
}

pillLoader.skip = (o: Pick<PillLoaderOpts, "stage" | "pill" | "count" | "colour">) => {
  gsap.set(o.stage, { backgroundColor: o.colour });
  gsap.set(o.pill, { width: "100vw" });
  if (o.count) gsap.set(o.count, { opacity: 0 });
};
