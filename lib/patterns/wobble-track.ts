/* Pattern: wobble-track (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A pinned section (430% of a screen, scrub 1) whose centred heading lifts 230px, a lilac gradient fades in
   behind it and the scribble under the heading darkens, while a row of cards travels from past the right
   edge to past the left edge. Each card wobbles on its own preset as it goes (tilts of about 3deg plus small
   x / y nudges in three beats), and the heading drops back as the last card leaves. Desktop only (>= 991px).

   const kill = wobbleTrack({ section, sticky, title, track, cards, bg, scribbles }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PRESETS = [
  { dir: 1, base: -3.2, xa: 8, ya: 3.5, ra: 3.2 },
  { dir: -1, base: 3.0, xa: 9, ya: 4.5, ra: 3.4 },
  { dir: 1, base: -2.8, xa: 7, ya: 3.0, ra: 2.9 },
  { dir: -1, base: 3.4, xa: 8, ya: 4.0, ra: 3.6 },
];

export function wobbleTrack(o: { section: HTMLElement; sticky: HTMLElement; title: HTMLElement; track: HTMLElement; cards: HTMLElement[]; bg?: HTMLElement | null; scribbles?: HTMLElement[]; from?: string; to?: string }) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add("(min-width: 991px)", () => {
    const xEnd = -(o.track.scrollWidth + 220);
    gsap.set(o.track, { x: innerWidth + 220 });
    if (o.bg) gsap.set(o.bg, { opacity: 0 });
    if (o.scribbles?.length) gsap.set(o.scribbles, { "--scribble": o.from ?? "#e8ceff" });
    o.cards.forEach((c, i) => gsap.set(c, { rotation: PRESETS[i % 4].base }));
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: o.section, start: "top top", end: "+=430%", pin: o.sticky, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true } });
    tl.to(o.title, { y: -230, duration: 0.3 }, 0);
    if (o.bg) tl.to(o.bg, { opacity: 1, duration: 0.55, ease: "power2.out" }, 0.06);
    if (o.scribbles?.length) tl.to(o.scribbles, { "--scribble": o.to ?? "#292929", duration: 0.45, ease: "power2.out" }, 0.1);
    tl.to(o.track, { x: xEnd, duration: 1 }, 0.08).to(o.title, { y: 0, duration: 0.24 }, 0.82);
    o.cards.forEach((c, i) => {
      const p = PRESETS[i % 4];
      tl.to(c, { xPercent: p.dir * p.xa, yPercent: -p.ya, rotation: p.base + p.ra, duration: 0.24 }, 0.1)
        .to(c, { xPercent: -p.dir * p.xa * 0.7, yPercent: p.ya * 0.55, rotation: p.base - p.ra * 0.7, duration: 0.26 }, 0.36)
        .to(c, { xPercent: p.dir * p.xa * 0.35, yPercent: -p.ya * 0.3, rotation: p.base + 0.8, duration: 0.24 }, 0.64);
    });
  });
  return () => mm.revert();
}
