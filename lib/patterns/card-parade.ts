/* Pattern: card-parade (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A row of big tilted colour cards parades across a sticky section title while you scroll: the track
   slides in from beyond the right edge and leaves past the left, and each card swings from one tilt to
   the opposite one (from-to pairs such as -50 -> 20 or 50 -> -20), starts spread one card-width apart
   and closes up, with a little vertical jitter. All scrubbed, transforms only.

   Markup: section (tall, e.g. 300vh) > stage (position: sticky; top: 0; height: 100vh; overflow: hidden)
   holding the title and the track (display: inline-flex; align-items: center; position: absolute) > cards.

   const p = cardParade({ section, track, cards, travel: "bottom center", tilt: "bottom top" });
   p.kill();

   Options:
   - enter / exit: how far right the track starts (x viewport widths) and how far left it ends (x track widths)
   - travel / tilt: ScrollTrigger end for the track slide and the card swings (start is always "top top")
   - tilts: from-to rotation pairs, picked per card with a seeded random
   - seed: makes the picks repeatable
   Reduced motion: nothing is scrubbed; the module adds `is-static` to the section so CSS can lay the cards out. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type ParadeOpts = {
  section: HTMLElement;
  track: HTMLElement;
  cards: HTMLElement[];
  enter?: number;
  exit?: number;
  travel?: string;
  tilt?: string;
  tilts?: { from: number; to: number }[];
  seed?: number;
};

const TILTS = [
  { from: -50, to: 20 }, { from: -30, to: 30 }, { from: -20, to: 50 },
  { from: 50, to: -20 }, { from: 30, to: -30 }, { from: 20, to: -50 },
];

export function cardParade(o: ParadeOpts) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (RM) {
    o.section.classList.add("is-static");
    return { kill: () => o.section.classList.remove("is-static") };
  }
  let s = o.seed ?? 7;
  const rnd = (a: number, b: number) => { s = (s * 16807) % 2147483647; return Math.round(a + ((s - 1) / 2147483646) * (b - a)); };
  const tilts = o.tilts ?? TILTS;
  const enter = o.enter ?? 1.1, exit = o.exit ?? 1.1;

  const slide = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: o.section, start: "top top", end: o.travel ?? "bottom center", scrub: true, invalidateOnRefresh: true },
  }).fromTo(o.track, { x: () => enter * innerWidth }, { x: () => -exit * o.track.offsetWidth, duration: 1.2 }, 0);

  const swing = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: o.section, start: "top top", end: o.tilt ?? "bottom top", scrub: true, invalidateOnRefresh: true },
  });
  o.cards.forEach((card, i) => {
    const t = tilts[rnd(0, tilts.length - 1)];
    const y0 = rnd(0, 10), y1 = rnd(-10, 0), x1 = rnd(-20, 0);
    swing.fromTo(card, { yPercent: y0, xPercent: 100 * i, rotate: t.from }, { yPercent: y1, xPercent: x1, rotate: t.to }, 0);
  });

  return {
    kill() {
      slide.scrollTrigger?.kill(); slide.kill();
      swing.scrollTrigger?.kill(); swing.kill();
      gsap.set([o.track, ...o.cards], { clearProps: "transform" });
    },
  };
}
