/* Pattern: line-fill (see PATTERNS.md). Needs gsap + ScrollTrigger (registered by the caller).
   Headings and paragraphs are split into their visual lines; each line is painted with a text-clipped
   gradient whose width grows 0% -> 100% one line after another as you scroll, so dim text "inks in"
   line by line. Lines are measured from the live layout and rebuilt on resize.

   const kill = lineFill(container, { selector: "h2, p", dim: "rgba(34,34,34,.2)", ink: "#222", start: "top 80%", end: "top 20%" });
   Inside a pinned horizontal section, pass { containerAnimation } or a scroll range that ends before the pin. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type LineFillOpts = {
  selector?: string;
  dim?: string;
  ink?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  trigger?: HTMLElement;
};

function split(el: HTMLElement) {
  const text = el.dataset.lfText ?? el.textContent ?? "";
  el.dataset.lfText = text;
  el.innerHTML = text.split(/(\s+)/).map((w) => (w.trim() ? `<span class="lf-w">${w}</span>` : w)).join("");
  const lines: string[][] = [];
  let top: number | null = null;
  el.querySelectorAll<HTMLElement>(".lf-w").forEach((w) => {
    const t = w.offsetTop;
    if (top === null || Math.abs(t - top) > 4) { lines.push([]); top = t; }
    lines[lines.length - 1].push(w.textContent!);
  });
  el.innerHTML = lines.map((l) => `<span class="lf-line">${l.join(" ")}</span>`).join(" ");
  return [...el.querySelectorAll<HTMLElement>(".lf-line")];
}

export function lineFill(container: HTMLElement, o: LineFillOpts = {}) {
  const els = [...container.querySelectorAll<HTMLElement>(o.selector ?? "h1, h2, h3, p")];
  const dim = o.dim ?? "rgba(34,34,34,.2)", ink = o.ink ?? "#222";
  let tl: gsap.core.Timeline | null = null;
  const build = () => {
    tl?.scrollTrigger?.kill(); tl?.kill();
    const lines = els.flatMap(split);
    lines.forEach((l) => {
      l.style.cssText = `display:inline;color:${dim};background-image:linear-gradient(to right,${ink},${ink});background-repeat:no-repeat;`
        + "-webkit-background-clip:text;background-clip:text;background-size:0% 100%;-webkit-box-decoration-break:clone;box-decoration-break:clone;";
    });
    tl = gsap.timeline({ scrollTrigger: { trigger: o.trigger ?? container, start: o.start ?? "top 80%", end: o.end ?? "top 20%", scrub: o.scrub ?? true } });
    lines.forEach((l, i) => tl!.to(l, { backgroundSize: "100% 100%", duration: 1, ease: "none" }, i));
  };
  build();
  let w = innerWidth;
  const onRefresh = () => { if (innerWidth !== w) { w = innerWidth; build(); } };
  ScrollTrigger.addEventListener("refreshInit", onRefresh);
  return () => {
    ScrollTrigger.removeEventListener("refreshInit", onRefresh);
    tl?.scrollTrigger?.kill(); tl?.kill();
    els.forEach((e) => { if (e.dataset.lfText) e.textContent = e.dataset.lfText; });
  };
}
