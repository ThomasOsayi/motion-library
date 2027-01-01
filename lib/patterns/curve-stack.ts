/* Pattern: curve-stack (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Sections whose top edge is the crown of a huge circle (600vw across), so every colour change on the page is a
   soft hill instead of a straight line. Each edge is a 10vh "cap" holding the circle; the circle overflows down
   behind the section that follows (its content sits above it on a higher z-index), and it swells from 1 to 1.1 as
   it crosses the screen (scrub .8), so the hill rises a little as you scroll onto it. Sticky stacks work too: put
   the cap on top of each sticky card and every card slides up over the last one as a hill.

   Markup (repeat per section; give each cap and content a rising z-index):
   <div class="cs-cap" data-cs-cap><div class="cs-circle" data-cs-circle style="background:#6d7056"/></div>
   <div class="cs-body">...content...</div>

   css: curveStackCss(".site")      js: const kill = curveStack(root)  */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function curveStackCss(scope = "", size = "600vw", cap = "10vh") {
  return `
${scope} .cs-cap{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;height:${cap}}
${scope} .cs-circle{position:relative;flex:none;min-width:${size};min-height:${size};border-radius:50%;transform-origin:50% 0}
${scope} .cs-body{position:relative}
`;
}

export function curveStack(root: ParentNode = document, o: { scale?: number; scrub?: number } = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const tws = [...root.querySelectorAll<HTMLElement>("[data-cs-cap]")].map((cap) => {
    const c = cap.querySelector<HTMLElement>("[data-cs-circle]");
    if (!c) return null;
    return gsap.fromTo(c, { scale: 1 }, {
      scale: o.scale ?? 1.1, ease: "none",
      scrollTrigger: { trigger: cap, start: "top bottom", end: "bottom 40%", scrub: o.scrub ?? 0.8 },
    });
  });
  return () => tws.forEach((t) => { t?.scrollTrigger?.kill(); t?.kill(); });
}
