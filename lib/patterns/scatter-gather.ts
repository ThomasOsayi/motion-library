/* Pattern: scatter-gather (see PATTERNS.md). Needs gsap + ScrollTrigger (registered by the caller).
   A big headline sits in a sticky stage; UI cards and photos float up from below and from the sides, pass
   through a loose constellation around the headline, then gather into one tidy stack above the centre and
   leave upward while the headline shrinks. Scrubbed by scroll over a tall wrapper (CSS sticky, no pin spacer).

   Each item's "rest" position is its CSS position (where it sits in the constellation). From it the module
   derives the entry (pushed out by `spread` and down by `rise`) and the gathered stack (centre, small offsets).

   const kill = scatterGather({ wrap, stage, items, title, rise: 1.1, spread: 1.6 });                         */

import gsap from "gsap";

export type ScatterOpts = {
  wrap: HTMLElement;        // tall scroll wrapper (e.g. 300vh)
  stage: HTMLElement;       // sticky 100vh stage inside it, items positioned in it
  items: HTMLElement[];
  title?: HTMLElement;
  rise?: number;            // entry offset below, in viewport heights
  spread?: number;          // entry offset outward, multiple of the distance from centre
  stackY?: number;          // where the stack gathers, fraction of stage height from centre (negative = above)
  exitY?: number;           // where the stack leaves to, viewport heights (negative = up)
  titleScale?: number;      // headline scale at the end
  stagger?: number;         // 0..1, how staggered the items arrive
  start?: string;
  end?: string;
  scrub?: boolean | number;
};

export function scatterGather(o: ScatterOpts) {
  const rise = o.rise ?? 1.1, spread = o.spread ?? 1.5, stackY = o.stackY ?? -0.12, exitY = o.exitY ?? -1.1;
  const stg = o.stagger ?? 0.35;
  let tl: gsap.core.Timeline | null = null;
  const build = () => {
    tl?.scrollTrigger?.kill(); tl?.kill();
    gsap.set(o.items, { clearProps: "transform" });
    const S = o.stage.getBoundingClientRect(), cx = S.width / 2, cy = S.height / 2, vh = innerHeight;
    tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: o.wrap, start: o.start ?? "top bottom", end: o.end ?? "bottom bottom", scrub: o.scrub ?? true } });
    o.items.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const ex = r.left - S.left + r.width / 2 - cx, ey = r.top - S.top + r.height / 2 - cy;
      const d = (i / Math.max(1, o.items.length - 1)) * stg;
      const rot = (i % 2 ? 1 : -1) * (3 + (i % 3) * 2);
      tl!.fromTo(el, { x: ex * (spread - 1), y: rise * vh + ey * (spread - 1) * 0.5, rotate: 0 },
        { x: 0, y: 0, duration: 0.5 - d * 0.5, ease: "power1.out" }, d * 0.5);
      tl!.to(el, { x: -ex + (i - (o.items.length - 1) / 2) * 6, y: -ey + stackY * S.height + i * 4, rotate: rot * 0.4, scale: 0.92, duration: 0.3, ease: "power2.inOut" }, 0.5 + d * 0.15);
      tl!.to(el, { y: `+=${exitY * vh}`, duration: 0.2, ease: "power1.in" }, 0.8 + (o.items.length - i) * 0.01);
    });
    if (o.title) tl.fromTo(o.title, { scale: 1 }, { scale: o.titleScale ?? 0.72, duration: 0.45, ease: "power1.inOut" }, 0.45)
      .to(o.title, { autoAlpha: 0, duration: 0.15 }, 0.82);
  };
  build();
  let w = innerWidth;
  const onResize = () => { if (innerWidth !== w) { w = innerWidth; build(); } };
  window.addEventListener("resize", onResize);
  return () => { window.removeEventListener("resize", onResize); tl?.scrollTrigger?.kill(); tl?.kill(); gsap.set([...o.items, ...(o.title ? [o.title] : [])], { clearProps: "all" }); };
}
