/* Pattern: ink-splash-wipe (see PATTERNS.md). Needs gsap + ScrollTrigger.
   The next section's colour floods up over the end of the current one with a torn, splashy edge.
   A 100vh layer sits on the bottom of `host`; inside it a flat colour sheet scales up from the bottom
   (scaleY 0 to 1, scrubbed from the moment `next` enters the viewport until its top is 25% above it)
   behind an SVG filter: fractal noise displaces the sheet's edge by `scale` px, a blur softens it and a
   discrete alpha step cuts it back to a hard, blotchy line, so specks break off ahead of the main front.
   The ease jumps the first 18% of the rise inside the first 2% of the scroll, so the ink "hits" at once.

   const kill = inkWipe(heroEl, methodEl, { color: "#fff" });
   Never animates the filter itself, only the sheet's transform. */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type InkWipeOpts = {
  color?: string; // sheet colour (the next section's background)
  scale?: number; // displacement in px (220)
  frequency?: string; // feTurbulence baseFrequency ("0.015 0.02")
  octaves?: number; // (3)
  seed?: number; // (7)
  start?: string; // ScrollTrigger start on `next` ("top bottom")
  end?: string; // ("top -25%")
  zIndex?: number; // (40)
};

let uid = 0;
const SVGNS = "http://www.w3.org/2000/svg";

export function inkWipe(host: HTMLElement, next: HTMLElement, o: InkWipeOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const id = `ink-edge-${++uid}`;
  const svg = document.createElementNS(SVGNS, "svg");
  svg.setAttribute("width", "0"); svg.setAttribute("height", "0"); svg.setAttribute("aria-hidden", "true");
  svg.style.position = "absolute"; svg.style.pointerEvents = "none";
  svg.innerHTML =
    `<defs><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%">` +
    `<feTurbulence type="fractalNoise" baseFrequency="${o.frequency ?? "0.015 0.02"}" numOctaves="${o.octaves ?? 3}" seed="${o.seed ?? 7}" result="noise"/>` +
    `<feDisplacementMap in="SourceGraphic" in2="noise" scale="${o.scale ?? 220}" xChannelSelector="R" yChannelSelector="G" result="moved"/>` +
    `<feGaussianBlur in="moved" stdDeviation="1.8" result="soft"/>` +
    `<feComponentTransfer in="soft" result="cut"><feFuncA type="discrete" tableValues="0 0 0 0 0 1 1 1 1 1"/></feComponentTransfer>` +
    `<feGaussianBlur in="cut" stdDeviation="0.4"/></filter></defs>`;
  const clip = document.createElement("div");
  clip.setAttribute("aria-hidden", "true");
  Object.assign(clip.style, { position: "absolute", left: "0", right: "0", bottom: "0", height: "100vh", zIndex: String(o.zIndex ?? 40), overflow: "hidden", pointerEvents: "none" });
  const pad = document.createElement("div");
  Object.assign(pad.style, { position: "absolute", inset: "-300px", filter: `url(#${id})` });
  const sheet = document.createElement("div");
  Object.assign(sheet.style, { position: "absolute", left: "0", bottom: "0", width: "100%", height: "100%", background: o.color ?? "#fff", transformOrigin: "bottom", willChange: "transform" });
  pad.appendChild(sheet); clip.appendChild(pad);
  if (getComputedStyle(host).position === "static") host.style.position = "relative";
  host.appendChild(svg); host.appendChild(clip);

  gsap.set(sheet, { scaleY: 0 });
  const tw = gsap.to(sheet, {
    scaleY: 1,
    ease: (t: number) => (t < 0.02 ? (t / 0.02) * 0.18 : 0.18 + ((t - 0.02) / 0.98) * 0.82),
    scrollTrigger: { trigger: next, start: o.start ?? "top bottom", end: o.end ?? "top -25%", scrub: true },
  });
  return () => { tw.scrollTrigger?.kill(); tw.kill(); svg.remove(); clip.remove(); };
}
