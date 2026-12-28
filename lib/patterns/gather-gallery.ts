/* Pattern: gather-gallery (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Under a centred heading, a centre photo (or film) grows from scale 0 to 1.12 as the heading scrolls up
   (scrub from heading top-top to bottom -120%), while the section pins for 300% of a screen: six satellite
   photos placed with percentage margins around the centre fade and scale in one after another (.02 stagger),
   drift up by their own 10 to 24px, then all fly off sideways past the screen edge (left three to the left,
   right three to the right, -52px, .05 stagger), leaving the centre photo alone.

   const kill = galleryGather({ title, pin, center, left: [lt, lm, lb], right: [rt, rm, rb] }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function galleryGather(o: { title: HTMLElement; pin: HTMLElement; center: HTMLElement; left: HTMLElement[]; right: HTMLElement[]; drift?: number[] }) {
  gsap.registerPlugin(ScrollTrigger);
  const all = [...o.left, ...o.right];
  const drift = o.drift ?? [-16, -24, -12, -18, -10, -22];
  const ctx = gsap.context(() => {
    gsap.set(o.center, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(all, { autoAlpha: 0, y: 180, scale: 0.9, x: 0 });
    gsap.to(o.center, { scale: 1.12, ease: "none", scrollTrigger: { trigger: o.title, start: "top top", end: "bottom -120%", scrub: true } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: o.pin, start: "top top", end: "+=300%", pin: true, scrub: 1.2, anticipatePin: 1, invalidateOnRefresh: true } });
    tl.to(all, { autoAlpha: 1, scale: 1, ease: "none", duration: 0.2, stagger: 0.02 }, 0.02);
    all.forEach((el, i) => tl.to(el, { y: drift[i % drift.length], ease: "none", duration: 1.2 }, 0.02));
    const off = (el: HTMLElement, s: number) => s * (innerWidth + el.getBoundingClientRect().width + 160);
    tl.to(o.left, { x: (_: number, el: HTMLElement) => off(el, -1), y: "-=52", ease: "none", duration: 1.1, stagger: 0.05 }, 1.25);
    tl.to(o.right, { x: (_: number, el: HTMLElement) => off(el, 1), y: "-=52", ease: "none", duration: 1.1, stagger: 0.05 }, 1.25);
  });
  return () => ctx.revert();
}
