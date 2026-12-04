/* Pattern: tilt-stack (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Full-height colour cards that stack: each card pins when it fills the screen and the next card scrolls
   up over it. While it is being covered the pinned card shrinks, rounds its corners and swings a few
   degrees, alternating left and right, so the pile reads like cards being dealt. Pins use
   pinSpacing: false, so the cards keep their natural flow and no extra scroll is added. Give the cards
   ascending z-index (or rely on DOM order) and a solid background.

   const kill = tiltStack(cards, { scale: 0.4, angle: 10, radius: (card) => 26 * 2 }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type TiltStackOpts = {
  scale?: number;    // how much a covered card shrinks (default 0.4, so it ends at 60%)
  angle?: number;    // swing in degrees, sign alternates per card (default 10)
  radius?: number | ((card: HTMLElement) => number); // corner radius at full cover, px (default 32)
  from?: number;     // share of the pin before the swing starts (default 0.25)
  end?: string;      // ScrollTrigger end (default "bottom top-=50%")
  pinLast?: boolean; // also pin the last card (default false)
};

export function tiltStack(cards: HTMLElement[], o: TiltStackOpts = {}) {
  const s = o.scale ?? 0.4, ang = o.angle ?? 10, from = o.from ?? 0.25;
  const sts: ScrollTrigger[] = [];
  cards.forEach((card, i) => {
    const last = i === cards.length - 1;
    if (last && !o.pinLast) return;
    const sign = i % 2 === 0 ? 1 : -1;
    const rad = typeof o.radius === "function" ? o.radius(card) : o.radius ?? 32;
    card.style.willChange = "transform";
    const set = (p: number) => {
      card.style.transform = p ? `scale(${1 - p * s}) rotate(${sign * -ang * p}deg)` : "";
      card.style.borderRadius = p ? `${(p * rad).toFixed(1)}px` : "";
    };
    sts.push(ScrollTrigger.create({
      trigger: card, start: "center center", end: last ? "bottom bottom" : o.end ?? "bottom top-=50%",
      pin: true, pinSpacing: false,
      onUpdate: (e) => set(Math.min(Math.max((e.progress - from) / (1 - from), 0), 1)),
      onLeaveBack: () => set(0),
    }));
  });
  return () => {
    sts.forEach((t) => t.kill());
    cards.forEach((c) => { c.style.transform = ""; c.style.borderRadius = ""; c.style.willChange = ""; });
  };
}
