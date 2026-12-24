/* Pattern: sticky-scale-stack (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Cards that stick one after another under a giant sticky title (or any heading). Each card writes its
   own --sticky-progress from "top-=h top" to "bottom-=h top" (h = 10vw + 10vh), and CSS turns that into
   scale(1 - p * .15) translateY(p * -5%) with transform-origin top, so the card beneath shrinks back and
   lifts as the next one slides over it. Side blocks can fade with --progress over their own range.

   const kill = stickyScaleStack(cards, { blocks: [{ el, start: "top 50%", end: "bottom 40%" }] });
   .card { position: sticky; top: 20vh; transform-origin: top;
           transform: scale(calc(1 - var(--sticky-progress, 0) * .15)) translate3d(0, calc(var(--sticky-progress, 0) * -5%), 0); }
   .block { opacity: calc(1 - var(--progress, 0)); } */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type StickyScaleStackOpts = { blocks?: { el: HTMLElement; start: string; end: string }[]; offset?: () => number };

export function stickyScaleStack(cards: HTMLElement[], o: StickyScaleStackOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const h = () => (o.offset ? o.offset() : innerWidth * 0.1 + innerHeight * 0.1);
  const sts = cards.map((c) => ScrollTrigger.create({
    trigger: c, start: () => `top-=${h()}px top`, end: () => `bottom-=${h()}px top`, invalidateOnRefresh: true,
    onUpdate: (s) => c.style.setProperty("--sticky-progress", s.progress.toFixed(4)),
  }));
  (o.blocks ?? []).forEach((b) => sts.push(ScrollTrigger.create({
    trigger: b.el, start: b.start, end: b.end,
    onUpdate: (s) => b.el.style.setProperty("--progress", s.progress.toFixed(4)),
  })));
  return () => { sts.forEach((s) => s.kill()); cards.forEach((c) => c.style.removeProperty("--sticky-progress")); };
}
