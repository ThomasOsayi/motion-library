/* Pattern: color-carousel (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A pinned row of round "plate" cards that slides sideways as you scroll; the whole section's
   background (and any element using the --cc-bg / --cc-ink variables) eases to the colour of the card
   nearest the centre, so each special or product gets its own room. The centred card scales up a
   touch, the others dim. Phones: no pin, a native horizontal scroller that still recolours on scroll.

   const kill = colorCarousel(section, track, { cards: ".cc-card", colors: ["#7cc3c0", ...], inks: [...] });
   Markup: section (overflow hidden) > track (display:flex, width max-content) > cards. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type ColorCarouselOpts = {
  cards?: string;
  colors: string[];
  inks?: string[];
  lenis?: { on: (e: "scroll", f: () => void) => void } | null;
  mobile?: number; // px width below which there is no pin
};

export function colorCarousel(section: HTMLElement, track: HTMLElement, o: ColorCarouselOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const cards = [...track.querySelectorAll<HTMLElement>(o.cards ?? ".cc-card")];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = -1;
  const paint = (i: number) => {
    if (i === cur) return; cur = i;
    const bg = o.colors[i % o.colors.length], ink = o.inks?.[i % o.inks.length];
    gsap.to(section, { "--cc-bg": bg, ...(ink ? { "--cc-ink": ink } : {}), duration: RM ? 0 : 0.7, ease: "power2.out", overwrite: "auto" } as gsap.TweenVars);
    cards.forEach((c, k) => c.classList.toggle("is-active", k === i));
  };
  const nearest = () => {
    const mid = innerWidth / 2;
    let best = 0, bd = Infinity;
    cards.forEach((c, k) => { const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = k; } });
    return best;
  };
  section.style.setProperty("--cc-bg", o.colors[0]);
  if (o.inks) section.style.setProperty("--cc-ink", o.inks[0]);
  paint(0);

  const mm = gsap.matchMedia();
  mm.add(`(min-width: ${o.mobile ?? 820}px)`, () => {
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const tw = gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: RM ? true : 0.6, invalidateOnRefresh: true, onUpdate: () => paint(nearest()) },
    });
    return () => { tw.scrollTrigger?.kill(); tw.kill(); gsap.set(track, { x: 0 }); };
  });
  mm.add(`(max-width: ${(o.mobile ?? 820) - 1}px)`, () => {
    const sc = track.parentElement as HTMLElement;
    const f = () => paint(nearest());
    sc.addEventListener("scroll", f, { passive: true });
    return () => sc.removeEventListener("scroll", f);
  });
  return () => mm.revert();
}
