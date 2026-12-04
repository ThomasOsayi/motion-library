/* Pattern: year-countdown (see PATTERNS.md). Needs gsap.
   Preloader numerals: the digits of a year (default: this year) rise in one by one from below their
   line, then the number runs down (or up) to a founding year, then hands over to the caller.
   The element gets one inline-block span per digit inside an overflow:hidden line so the rise is masked
   without clip-path. Returns a timeline you can extend (curtain wipes etc). */

import gsap from "gsap";

export type YearCountOpts = { from?: number; to: number; rise?: number; stagger?: number; count?: number; ease?: string };

export function yearCountdown(el: HTMLElement, o: YearCountOpts) {
  const from = o.from ?? new Date().getFullYear();
  const digits = String(from).split("");
  el.textContent = "";
  Object.assign(el.style, { display: "inline-flex", overflow: "hidden", lineHeight: "1.05" });
  const spans = digits.map((d) => {
    const s = document.createElement("span");
    s.textContent = d;
    s.style.display = "inline-block";
    el.appendChild(s);
    return s;
  });
  const v = { n: from };
  const tl = gsap.timeline();
  tl.fromTo(spans, { yPercent: 110 }, { yPercent: 0, duration: o.rise ?? 0.35, ease: "power4.inOut", stagger: o.stagger ?? 0.15 })
    .to(v, {
      n: o.to, duration: o.count ?? 1.5, ease: o.ease ?? "none",
      onUpdate: () => {
        const str = String(Math.floor(v.n)).padStart(digits.length, "0");
        spans.forEach((s, i) => { if (s.textContent !== str[i]) s.textContent = str[i]; });
      },
    }, "+=0.1");
  return tl;
}
