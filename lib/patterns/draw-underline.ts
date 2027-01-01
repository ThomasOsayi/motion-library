/* Pattern: draw-underline (see PATTERNS.md). Needs gsap + DrawSVGPlugin (free in gsap 3.13+).
   Nav and footer links that get a hand-drawn line under them on hover: each hover picks the next of six
   original marker strokes (a random one first), injects it into the link's [data-du-box] (100% wide, .625em
   tall, stretched with preserveAspectRatio none) and draws it 0 -> 100% (.5s power2.inOut); leaving erases it
   from its start ("100% 100%", .5s) and removes it, waiting for a draw still running to finish first. The
   stroke takes the link colour.

   <a data-du href="#">Runs<span data-du-box /></a>
   const kill = drawUnderline(rootEl);
*/

import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

if (typeof window !== "undefined") gsap.registerPlugin(DrawSVGPlugin);

// six original strokes in a 310 x 40 box: a lazy wave, a tick and flick, a loop back, a fast zigzag, a rising dash, a double pass
export const UNDERLINES = [
  "M6 24C40 16 78 14 112 20S178 30 214 22 276 12 304 18",
  "M6 18C70 20 150 24 232 20 262 18 286 14 298 8M296 10C300 18 302 26 300 32",
  "M6 26C60 18 120 12 176 14 214 16 236 24 222 30 204 36 170 32 178 22 190 10 250 10 304 14",
  "M6 24 30 14 52 26 78 14 104 26 130 14 156 26 182 14 208 26 234 14 260 26 286 14 304 22",
  "M8 30C80 28 160 22 230 14 256 11 282 9 304 8",
  "M6 18C90 12 190 12 300 16M40 28C120 24 200 24 290 26",
];

export function drawUnderline(root: HTMLElement, variants: string[] = UNDERLINES) {
  let next: number | null = null;
  const offs: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>("[data-du]").forEach((link) => {
    const box = link.querySelector<HTMLElement>("[data-du-box]");
    if (!box) return;
    let inTw: gsap.core.Tween | null = null, outTw: gsap.core.Tween | null = null;
    const enter = () => {
      if (inTw?.isActive()) return;
      outTw?.kill();
      if (next === null) next = Math.floor(Math.random() * variants.length);
      box.innerHTML = `<svg viewBox="0 0 310 40" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="${variants[next]}" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
      next = (next + 1) % variants.length;
      const p = box.querySelector("path");
      if (!p) return;
      (p as SVGPathElement).style.strokeWidth = "2px";
      gsap.set(p, { drawSVG: "0%" });
      inTw = gsap.to(p, { drawSVG: "100%", duration: 0.5, ease: "power2.inOut", onComplete: () => { inTw = null; } });
    };
    const leave = () => {
      const p = box.querySelector("path");
      if (!p) return;
      const out = () => {
        if (outTw?.isActive()) return;
        outTw = gsap.to(p, { drawSVG: "100% 100%", duration: 0.5, ease: "power2.inOut", onComplete: () => { outTw = null; box.innerHTML = ""; } });
      };
      if (inTw?.isActive()) inTw.eventCallback("onComplete", out); else out();
    };
    link.addEventListener("mouseenter", enter);
    link.addEventListener("mouseleave", leave);
    offs.push(() => { link.removeEventListener("mouseenter", enter); link.removeEventListener("mouseleave", leave); inTw?.kill(); outTw?.kill(); box.innerHTML = ""; });
  });
  return () => offs.forEach((f) => f());
}

export const drawUnderlineCss = `
[data-du]{position:relative;display:inline-flex;flex-direction:column}
[data-du-box]{display:block;width:100%;height:.625em;position:relative;color:inherit;pointer-events:none}
[data-du-box] svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
`;
