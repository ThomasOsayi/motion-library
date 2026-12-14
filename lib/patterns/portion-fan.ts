/* Pattern: card-portion-fan (see PATTERNS.md). Needs gsap (+ ScrollTrigger for the entrance).
   A loose hand of overlapping, slightly crooked cards (random +-5% offsets and +-7.5deg tilt each). The container's
   width is cut into one slice per card: whichever slice the pointer is over, that card straightens, scales to 1.075 and
   the content of every other card slides away from it (xPercent 45 / distance, so near cards move most), all on
   elastic.out(1,.75) over .85s. The card it leaves goes crooked again with a fresh random tilt (+-10deg).
   Entrance: cards rise from +150% with a stagger of .088s (1.05s elastic) when the hand reaches 85% of the viewport.
   Fine pointers only for the fan; reduced motion skips the entrance and the tilt stays still.

   const kill = portionFan(hand, { cards: "[data-fan-card]", content: "[data-fan-content]" });
   Layout: cards side by side with negative margins (they overlap), z-index rising left to right. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type PortionFanOpts = {
  cards?: string;      // the cards (default [data-fan-card]); straightened and scaled
  content?: string;    // what slides sideways (default: the cards themselves)
  lift?: number;       // scale of the active card (default 1.075)
  push?: number;       // xPercent push numerator (default 45)
  jitter?: number;     // resting tilt range in degrees (default 15, i.e. +-7.5)
  entrance?: boolean;  // rise in on scroll (default true)
  start?: string;      // ScrollTrigger start (default "top 85%")
};

export function portionFan(hand: HTMLElement, o: PortionFanOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cards = [...hand.querySelectorAll<HTMLElement>(o.cards ?? "[data-fan-card]")];
  const content = o.content ? [...hand.querySelectorAll<HTMLElement>(o.content)] : cards;
  const jit = o.jitter ?? 15;
  const ease = "elastic.out(1, 0.75)";
  const rest = (spread = jit) => ({ xPercent: (Math.random() - 0.5) * 10, yPercent: (Math.random() - 0.5) * 10, rotation: (Math.random() - 0.5) * spread });
  cards.forEach((c) => gsap.set(c, rest()));
  let st: ScrollTrigger | undefined;
  if (!RM && o.entrance !== false) {
    const tw = gsap.from(cards, {
      rotation: (Math.random() - 0.5) * jit, yPercent: "+=150", duration: 1.05, ease, stagger: 0.088,
      scrollTrigger: { trigger: hand, start: o.start ?? "top 85%", once: true },
    });
    st = tw.scrollTrigger;
  }
  if (!fine || RM) return () => { st?.kill(); };

  let current = 0;
  const activate = (i: number) => {
    gsap.to(cards[i], { xPercent: 0, yPercent: 0, rotation: 0, scale: o.lift ?? 1.075, duration: 0.85, ease, overwrite: "auto" });
    content.forEach((el, k) => gsap.to(el, { xPercent: k === i ? 0 : (o.push ?? 45) / (k - i), duration: 0.85, ease, overwrite: "auto" }));
  };
  const reset = (i: number) => gsap.to(cards[i], { ...rest(jit * 4 / 3), scale: 1, duration: 0.85, ease, overwrite: "auto" });
  const move = (e: PointerEvent) => {
    const r = hand.getBoundingClientRect();
    const p = Math.ceil(((e.clientX - r.left) / r.width) * cards.length);
    if (p === current || p < 1 || p > cards.length) return;
    if (current) reset(current - 1);
    current = p;
    activate(p - 1);
  };
  const leave = () => {
    if (current) reset(current - 1);
    current = 0;
    gsap.to(content, { xPercent: 0, duration: 0.85, ease, overwrite: "auto" });
  };
  hand.addEventListener("pointermove", move);
  hand.addEventListener("pointerleave", leave);
  return () => {
    st?.kill();
    hand.removeEventListener("pointermove", move);
    hand.removeEventListener("pointerleave", leave);
    gsap.killTweensOf([...cards, ...content]);
  };
}
