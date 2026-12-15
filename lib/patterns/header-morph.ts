/* Pattern: nav-header-morph (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A full-width transparent header (light text over a hero) that, scrubbed over the first `distance` px of scroll,
   shrinks into a floating frosted bar: width to the viewport minus two gutters, top 10px, 10px radius, padding to
   1em x 1.25em, a translucent paper fill with a 20px backdrop blur and dark text. At the same time the letters of the
   wordmark slip right and fade one after another (each .18 of the scrub, spread from .05 to .85) while a compact
   mark spins in from the wordmark's left edge (rotation -180 and scale 0 to 0 and 1). Letter and mark tweens use
   quart.out inside the linear scrub. Pair it with a plain scroll listener for hide on scroll (README Lessons).

   const kill = headerMorph(header, { letters: [...header.querySelectorAll(".l")], mark, gutter: () => 10 });  */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const quartOut = (t: number) => 1 - Math.pow(1 - t, 4);

export type HeaderMorphOpts = {
  letters?: HTMLElement[];
  mark?: Element | null;
  logo?: HTMLElement | null; // the wordmark box (its width sets the mark's start offset)
  gutter?: () => number;
  distance?: number;
  top?: number;
  bg?: string;
  ink?: string;
  blur?: number;
  pad?: [number, number]; // vertical, horizontal px in the floating state
};

export function headerMorph(el: HTMLElement, o: HeaderMorphOpts = {}) {
  const gutter = o.gutter ?? (() => 20);
  const letters = o.letters ?? [];
  const mark = o.mark ?? null;
  const half = () => -0.5 * (o.logo?.getBoundingClientRect().width ?? 0);
  if (mark) gsap.set(mark, { x: half(), rotation: -180, scale: 0 });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      start: 0,
      end: "+=" + (o.distance ?? 500),
      scrub: true,
      invalidateOnRefresh: true,
      onRefreshInit: () => { if (mark && tl.progress() === 0) gsap.set(mark, { x: half() }); },
    },
  });
  tl.to(el, {
    width: () => document.documentElement.clientWidth - 2 * gutter(),
    top: o.top ?? 10,
    borderRadius: 10,
    paddingTop: o.pad?.[0] ?? 16,
    paddingBottom: o.pad?.[0] ?? 16,
    paddingLeft: o.pad?.[1] ?? 20,
    paddingRight: o.pad?.[1] ?? 20,
    backgroundColor: o.bg ?? "rgba(255, 253, 242, 0.8)",
    backdropFilter: `blur(${o.blur ?? 20}px)`,
    color: o.ink ?? "#2e1414",
    duration: 1,
  }, 0);
  if (letters.length && mark) {
    const d = 0.18, s0 = 0.05, s1 = 0.85, n = letters.length, step = n > 1 ? (s1 - d) / (n - 1) : 0;
    letters.forEach((l, i) => tl.fromTo(l, { x: 0, opacity: 1 }, { x: 10, opacity: 0, ease: quartOut, duration: d }, s0 + i * step));
    tl.fromTo(mark, { x: half, rotation: -180, scale: 0 }, { x: 0, rotation: 0, scale: 1, ease: quartOut, duration: 1 }, 0);
  }
  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set(el, { clearProps: "width,top,borderRadius,padding,backgroundColor,backdropFilter,color" });
    if (letters.length) gsap.set(letters, { clearProps: "opacity,transform" });
    if (mark) gsap.set(mark, { clearProps: "transform" });
  };
}
