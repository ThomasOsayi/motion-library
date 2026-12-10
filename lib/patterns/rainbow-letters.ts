/* Pattern: rainbow-letters (see PATTERNS.md). Needs gsap (+ ScrollTrigger for `scroll`).
   Each letter pops from scale .8 with a springy elastic.out(2,.5) (.6s, .07s stagger) and, as it pops,
   flashes through a palette every 70ms before settling on the ink colour, so a word "lights up" left to
   right like a sign. Works on HTML spans and on SVG <tspan>s (uses fill for SVG, color for HTML).

   const r = rainbowLetters(el, { colors: ["#f15b40", "#88c1f8", ...], ink: "#0e0e0e", scroll: { start: "top 70%" } });
   r.play(); r.destroy();
   `split(el)` wraps the text of an element in <span class="rl"> letters (keeps spaces). */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function split(el: HTMLElement, cls = "rl") {
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);
  el.textContent = "";
  for (const ch of text) {
    const s = document.createElement("span");
    s.className = cls; s.setAttribute("aria-hidden", "true");
    s.textContent = ch;
    if (ch === " ") s.style.whiteSpace = "pre";
    el.appendChild(s);
  }
  return [...el.querySelectorAll<HTMLElement>("." + cls)];
}

export type RainbowOpts = {
  letters?: Element[];
  colors: string[];
  ink: string;
  /** colour before the flash (defaults to the ink) */
  rest?: string;
  delay?: number;
  stagger?: number;
  step?: number;
  scroll?: { trigger?: Element; start?: string } | false;
  reduced?: boolean;
};

export function rainbowLetters(el: Element, o: RainbowOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const letters = o.letters ?? [...el.querySelectorAll(".rl, tspan")];
  const svg = (l: Element) => l instanceof SVGElement;
  const paint = (l: Element, c: string) => { if (svg(l)) (l as SVGElement).style.fill = c; else (l as HTMLElement).style.color = c; };
  const timers: number[] = [];
  letters.forEach((l) => paint(l, o.rest ?? o.ink));
  const flash = (l: Element) => {
    o.colors.forEach((c, i) => timers.push(window.setTimeout(() => paint(l, c), i * (o.step ?? 70))));
    timers.push(window.setTimeout(() => paint(l, o.ink), o.colors.length * (o.step ?? 70)));
  };
  if (o.reduced) { letters.forEach((l) => paint(l, o.ink)); return { play() {}, destroy() {} }; }
  const isSvg = letters.length && svg(letters[0]);
  gsap.set(letters, { scale: 0.8, transformOrigin: "50% 50%", ...(isSvg ? { transformBox: "fill-box" } : { display: "inline-block" }) });
  const tl = gsap.timeline({ paused: true, delay: o.delay ?? 0 });
  letters.forEach((l, i) => {
    const at = i * (o.stagger ?? 0.07);
    tl.call(() => flash(l), [], at);
    tl.to(l, { scale: 1, duration: 0.6, ease: "elastic.out(2, 0.5)" }, at);
  });
  let st: ScrollTrigger | undefined;
  if (o.scroll) st = ScrollTrigger.create({ trigger: o.scroll.trigger ?? el, start: o.scroll.start ?? "top 70%", once: true, onEnter: () => tl.play() });
  return {
    play: () => tl.restart(true),
    destroy() { st?.kill(); tl.kill(); timers.forEach(clearTimeout); },
  };
}
