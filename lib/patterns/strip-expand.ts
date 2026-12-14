/* Pattern: scroll-strip-expand (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A horizontal strip of photo tiles under a hero. Scrolling first slides the strip sideways until one chosen tile sits in
   the middle of the screen (power1.out, scrubbed from "top top" to `slideEnd` of the intro block), then that tile leaves
   the strip and grows, on a pinned full-viewport layer, from its slot into a big in-flow frame further down the page
   (width, height, x and y interpolated between the two live rects). When the pin ends the grown copy sits exactly on the
   in-flow frame and scrolls away with the page, so there is no seam.

   Markup (all inside `section`, which must be position:relative and as tall as the whole sequence):
     intro   the block holding the title and the strip (its bottom drives the end of the slide)
     track   the strip's moving row of tiles
     item    the tile that grows (hidden while the copy is shown)
     layer   full width, height 100vh: the pinned stage, placed inside a wrapper that is position:absolute; inset:0
             over the section (so the pin spacer lives in that wrapper and never pushes the page)
     clone   absolute child of layer holding the same media as item (top/left 0, transform-origin 0 0)
     target  the in-flow frame the copy grows into

   const kill = stripExpand({ section, intro, track, item, layer, clone, target });
   Phones: pass { expand: false } to only drift the strip (x -= drift px, scrub 1) and keep the tile in the row. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type StripExpandOpts = {
  section: HTMLElement;
  intro: HTMLElement;
  track: HTMLElement;
  item: HTMLElement;
  layer: HTMLElement;
  clone: HTMLElement;
  target: HTMLElement;
  slideEnd?: string; // end of the slide on the intro block, default "bottom 65%"
  ease?: string; // slide ease, default "power1.out"
  expand?: boolean; // false = phone mode, the strip only drifts
  drift?: number; // phone mode drift in px, default 200
};

export function stripExpand(o: StripExpandOpts) {
  const { section, intro, track, item, layer, clone, target } = o;
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  if (o.expand === false) {
    gsap.set(layer, { autoAlpha: 0 });
    const tw = gsap.to(track, { x: `-=${o.drift ?? 200}`, ease: "none", scrollTrigger: { trigger: intro, start: "top top", end: "bottom top", scrub: 1 } });
    return () => { tw.scrollTrigger?.kill(); tw.kill(); };
  }

  gsap.set(layer, { autoAlpha: 1 });
  gsap.set(item, { autoAlpha: 0 });

  /* put the copy on the slot (stage 1) or between the slot and the frame (stage 2) */
  const place = (p: number) => {
    const L = layer.getBoundingClientRect(), a = item.getBoundingClientRect(), b = target.getBoundingClientRect();
    gsap.set(clone, { width: lerp(a.width, b.width, p), height: lerp(a.height, b.height, p), x: lerp(a.left, b.left, p), y: lerp(a.top, b.top, p) - L.top });
  };

  const slide = gsap.to(track, {
    x: () => { const r = item.getBoundingClientRect(); return -r.left + innerWidth * 0.5 - r.width * 0.5; },
    ease: o.ease ?? "power1.out",
    scrollTrigger: { trigger: intro, start: "top top", end: o.slideEnd ?? "bottom 65%", scrub: true, invalidateOnRefresh: true, onUpdate: (s) => { if (s.isActive) place(0); } },
  });
  const pinEnd = () => section.offsetHeight - layer.offsetHeight;
  const grow = ScrollTrigger.create({
    trigger: section,
    start: () => slide.scrollTrigger!.end,
    end: pinEnd,
    scrub: true,
    invalidateOnRefresh: true,
    onRefresh: (s) => place(s.progress),
    onUpdate: (s) => place(s.progress),
  });
  const pin = ScrollTrigger.create({ trigger: section, pin: layer, start: "top top", end: pinEnd, invalidateOnRefresh: true });
  const onResize = () => { if ((slide.scrollTrigger?.progress ?? 0) < 1) place(0); };
  addEventListener("resize", onResize);
  place(0);

  return () => {
    removeEventListener("resize", onResize);
    slide.scrollTrigger?.kill(); slide.kill(); grow.kill(); pin.kill();
    gsap.set([item, layer], { clearProps: "opacity,visibility" });
  };
}
