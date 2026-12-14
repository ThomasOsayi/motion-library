/* Pattern: scroll-pin-rail (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A row of tall product cards wider than the screen: the cards rise in once (y 42, autoAlpha 0, .65s power2.out,
   .14s stagger, at "top 72%"), then on wide screens the section pins at "center center" and the track slides left by
   exactly its overflow (last card's right edge + the track's left padding - the track's width), scrub 1, so the pin
   lasts as many pixels as there is to see. Below `minWidth` it does nothing beyond the rise, leaving the track to a
   native scroll-snap row or a carousel.

   const kill = pinRail(section, track, { cards: "[data-rail-card]", minWidth: 768 });

   Returns a cleanup. With reduced motion nothing moves (style the track to scroll natively in that case). */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type PinRailOpts = {
  cards?: string;      // selector for the rising cards, inside the track (default [data-rail-card])
  minWidth?: number;   // pin only at this width and up (default 768)
  start?: string;      // pin start (default "center center")
  scrub?: number | boolean; // default 1
  rise?: number;       // rise distance in px (default 42)
  stagger?: number;    // default .14
  reduced?: boolean;
  onProgress?: (p: number) => void;
};

export function pinRail(section: HTMLElement, track: HTMLElement, o: PinRailOpts = {}) {
  if (o.reduced) return () => {};
  const ctx = gsap.context(() => {
    const cards = gsap.utils.toArray<HTMLElement>(o.cards ?? "[data-rail-card]", track);
    gsap.from(cards, {
      autoAlpha: 0, y: o.rise ?? 42, duration: 0.65, ease: "power2.out", stagger: o.stagger ?? 0.14,
      scrollTrigger: { trigger: section, start: "top 72%", once: true },
    });
    const mm = gsap.matchMedia();
    mm.add(`(min-width: ${o.minWidth ?? 768}px)`, () => {
      const overflow = () => {
        const last = track.lastElementChild as HTMLElement | null;
        if (!last) return 0;
        const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        return Math.max(0, last.offsetLeft + last.offsetWidth + pad - track.clientWidth);
      };
      if (overflow() <= 0) return;
      gsap.to(track, {
        x: () => -overflow(),
        ease: "none",
        scrollTrigger: {
          trigger: section, pin: true, scrub: o.scrub ?? 1, start: o.start ?? "center center",
          end: () => `+=${overflow()}`, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => o.onProgress?.(s.progress),
        },
      });
    });
  }, section);
  return () => ctx.revert();
}
