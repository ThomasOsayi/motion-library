/* Pattern: depth-cloud (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A field of scattered photos that fly past the camera as the section scrolls: each photo has a depth
   d (0 far .. 1 near); near ones start bigger, grow more and leave the frame faster, so the field reads
   as moving through a cloud of pictures while a centred title holds still.

   Markup: a stage (100vh, overflow hidden) with absolutely placed items carrying
   data-x / data-y (0..100, position in the stage) and data-d (0..1 depth), plus an optional title.
   Either let ScrollTrigger pin the stage ({ pin: true }) or make the stage CSS-sticky inside a taller
   track and pass the track as `trigger` with start/end across it.

   const kill = depthCloud(stage, { items: ".photo", title: ".txt", trigger: track, start: "top top", end: "bottom bottom" }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type DepthCloudOpts = {
  items?: string;
  title?: string;
  trigger?: HTMLElement;
  start?: string;
  end?: string;
  pin?: boolean;
  scrub?: number | boolean;
  /** how far items spread sideways and vertically, in vw / vh per unit offset from centre */
  spread?: [number, number];
  /** fade far items in from this opacity */
  farOpacity?: number;
};

export function depthCloud(stage: HTMLElement, o: DepthCloudOpts = {}) {
  const els = Array.from(stage.querySelectorAll<HTMLElement>(o.items ?? "[data-d]"));
  const [sx, sy] = o.spread ?? [1.4, 1];
  const tl = gsap.timeline({
    scrollTrigger: { trigger: o.trigger ?? stage, start: o.start ?? "top top", end: o.end ?? "+=180%", pin: o.pin ?? false, scrub: o.scrub ?? 1 },
  });
  els.forEach((el) => {
    const d = +(el.dataset.d ?? 0.5), x = +(el.dataset.x ?? 50) - 50, y = +(el.dataset.y ?? 50) - 50;
    tl.fromTo(el,
      { scale: 0.3 + d * 0.4, x: 0, y: 0, opacity: (o.farOpacity ?? 0.2) + d * 0.5 },
      { scale: 1.6 + d * 2.4, x: `${x * (sx + d)}vw`, y: `${y * (sy + d)}vh`, opacity: 1, ease: "power1.in", duration: 1 }, 0);
  });
  const title = o.title ? stage.querySelector<HTMLElement>(o.title) : null;
  if (title) tl.fromTo(title, { scale: 0.9 }, { scale: 1.05, duration: 1, ease: "none" }, 0);
  return () => { tl.scrollTrigger?.kill(); tl.kill(); gsap.set([...els, ...(title ? [title] : [])], { clearProps: "transform,opacity" }); };
}
