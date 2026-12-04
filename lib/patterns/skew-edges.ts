/* Pattern: skew-edges (see PATTERNS.md). Needs gsap ScrollTrigger.
   A colour section whose top and bottom edges tip into slopes as it scrolls through: the top edge
   leans in while the section arrives, the bottom edge leans out while it leaves. No clip-path: the
   section's own background is transparent and two plain colour bands (top half, bottom half, each a
   bit taller than half so they overlap) are skewed with skewY around their centre.

   Markup: <section style="position:relative"> <span data-edge="top"/> <span data-edge="bottom"/> ...
   The bands get absolute positioning and the colour you pass; content needs `position: relative`
   and a z-index above them. Give the section a z-index above its neighbours so the slopes overlap them.
   Returns a cleanup function. */

import { ScrollTrigger } from "gsap/ScrollTrigger";

export type SkewEdgeOpts = {
  color?: string;          // band fill (any CSS background, e.g. a colour plus a grain image)
  top?: number;            // max skew of the top edge in deg (negative raises the right side), default -5
  bottom?: number;         // max skew of the bottom edge in deg, default 3
  topRange?: [number, number];    // progress window for the top edge, default [0, .4]
  bottomRange?: [number, number]; // progress window for the bottom edge, default [.6, .9]
  mobileScale?: number;    // multiply the angles below 821px (default 1.2)
};

const map = (p: number, [a, b]: [number, number]) => Math.max(0, Math.min(1, (p - a) / (b - a)));

export function attachSkewEdges(section: HTMLElement, o: SkewEdgeOpts = {}) {
  const top = section.querySelector<HTMLElement>('[data-edge="top"]');
  const bot = section.querySelector<HTMLElement>('[data-edge="bottom"]');
  if (!top || !bot) return () => {};
  const base: Partial<CSSStyleDeclaration> = { position: "absolute", left: "-5%", width: "110%", height: "56%", zIndex: "0", pointerEvents: "none", transformOrigin: "50% 50%" };
  Object.assign(top.style, base, { top: "0" });
  Object.assign(bot.style, base, { bottom: "0" });
  if (o.color) { top.style.background = o.color; bot.style.background = o.color; }
  const render = (p: number) => {
    const k = innerWidth < 821 ? o.mobileScale ?? 1.2 : 1;
    top.style.transform = `skewY(${(map(p, o.topRange ?? [0, 0.4]) * (o.top ?? -5) * k).toFixed(3)}deg)`;
    bot.style.transform = `skewY(${(map(p, o.bottomRange ?? [0.6, 0.9]) * (o.bottom ?? 3) * k).toFixed(3)}deg)`;
  };
  const st = ScrollTrigger.create({ trigger: section, start: "top bottom", end: "bottom top", onUpdate: (s) => render(s.progress), onRefresh: (s) => render(s.progress) });
  return () => st.kill();
}
