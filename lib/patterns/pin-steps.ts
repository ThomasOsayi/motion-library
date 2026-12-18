/* Pattern: pin-steps (see PATTERNS.md). Needs gsap ScrollTrigger (registered by the caller).
   Pins a full-screen section for N screens and turns its scroll progress into a discrete step index, with
   ScrollTrigger snapping onto the steps (min .25s to max .55s, power2.inOut, .1s delay) and scrub 1 so the
   page settles on a step after the wheel stops. The section's own content does not scrub: each step change
   fires `onStep(i, prev)` and the caller plays short state tweens (copy out -26px in .25s power3.in, next copy
   in from +26px .45s power3.out, products and numerals crossfading). Thresholds can carry hysteresis so a step
   does not flicker on the boundary. `go(i)` scrolls to a step (through Lenis when given).

   const ps = pinSteps(sectionEl, { steps: 3, screens: 3, onStep: (i) => show(i) });
   button.onclick = () => ps.go(2, lenis);
   ps.kill();

   Defaults: steps equally spaced, index = floor(progress x steps) clamped. Pass `snap` and `index` to change. */

import { ScrollTrigger } from "gsap/ScrollTrigger";

type LenisLike = { scrollTo: (y: number, o?: { duration?: number }) => void } | null | undefined;
export type PinStepsOpts = {
  steps: number;
  /** pinned length in viewport heights */
  screens: number;
  snap?: number[] | false;
  /** progress -> step; receives the previous step for hysteresis */
  index?: (p: number, prev: number) => number;
  /** where go(i) lands, as progress */
  at?: (i: number) => number;
  onStep?: (i: number, prev: number) => void;
  onProgress?: (p: number) => void;
  refreshPriority?: number;
};

export function pinSteps(el: HTMLElement, o: PinStepsOpts) {
  let cur = 0;
  const idx = o.index ?? ((p: number) => Math.min(o.steps - 1, Math.max(0, Math.floor(o.steps * p - 1e-4))));
  const snapTo = o.snap === false ? undefined : o.snap ?? Array.from({ length: o.steps + 1 }, (_, i) => i / o.steps);
  const st = ScrollTrigger.create({
    trigger: el, start: "top top", end: () => `+=${o.screens * innerHeight}`,
    pin: true, pinSpacing: true, scrub: 1, invalidateOnRefresh: true, refreshPriority: o.refreshPriority ?? 0,
    snap: snapTo ? { snapTo, duration: { min: 0.25, max: 0.55 }, ease: "power2.inOut", directional: false, delay: 0.1 } : undefined,
    onUpdate: (s) => {
      o.onProgress?.(s.progress);
      const n = idx(s.progress, cur);
      if (n !== cur) { const prev = cur; cur = n; o.onStep?.(n, prev); }
    },
  });
  return {
    st,
    get step() { return cur; },
    go(i: number, lenis?: LenisLike, duration = 1) {
      const p = o.at ? o.at(i) : i / o.steps;
      const y = st.start + (st.end - st.start) * Math.min(1, p);
      if (lenis) lenis.scrollTo(y, { duration }); else scrollTo({ top: y, behavior: "smooth" });
    },
    kill() { st.kill(); },
  };
}
