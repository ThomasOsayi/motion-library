/* Pattern: bg-scroll-tint (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A light page that darkens around one section as you pass it, then lightens again: the section's background colour
   is interpolated through a list of stops by scroll progress, eased toward the target with a short tween (.4s
   power2.out, overwrite) so wheel steps never jump. Children can follow the same value: every `[data-tint-ink]`
   element interpolates its colour between its own `data-light` and `data-dark` colours, and `onTint(t)` gets the
   darkness 0..1 for anything else (borders, gradients, video controls).

   Measured on the reference: progress runs from the section top at the bottom of the screen ("top bottom") to its
   bottom at the top ("bottom top"); the cream page goes to a near-black teal over the first third and back.

   const kill = scrollTint(section, {
     stops: [[0, "#fdfcfa"], [0.32, "#00120f"], [0.7, "#00120f"], [1, "#fdfcfa"]],
   });

   Returns a cleanup. Below `minWidth` or with reduced motion it sets the darkest stop once (pass `fallback` to choose). */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type TintStop = [number, string];
export type ScrollTintOpts = {
  stops: TintStop[];          // [progress, colour], sorted, 0..1
  start?: string;             // default "top bottom"
  end?: string;               // default "bottom top"
  smooth?: number;            // easing tween length (default .4)
  minWidth?: number;          // default 0
  reduced?: boolean;
  fallback?: string;          // colour used when not animating (default: darkest stop)
  target?: HTMLElement;       // element to paint (default: the section)
  onTint?: (dark: number) => void;
};

const lum = (c: string) => {
  const m = gsap.utils.splitColor(c) as number[];
  return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
};

export function scrollTint(section: HTMLElement, o: ScrollTintOpts) {
  const target = o.target ?? section;
  const stops = o.stops;
  const inks = [...section.querySelectorAll<HTMLElement>("[data-tint-ink]")];
  const lums = stops.map((s) => lum(s[1]));
  const hi = Math.max(...lums), lo = Math.min(...lums);
  const colourAt = (p: number) => {
    if (p <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      if (p <= stops[i][0]) {
        const [a, ca] = stops[i - 1], [b, cb] = stops[i];
        return gsap.utils.interpolate(ca, cb, (p - a) / (b - a || 1));
      }
    }
    return stops[stops.length - 1][1];
  };
  const apply = (p: number) => {
    const c = colourAt(p);
    target.style.backgroundColor = c;
    const dark = hi === lo ? 0 : (hi - lum(c)) / (hi - lo);
    inks.forEach((el) => {
      const l = el.dataset.light, d = el.dataset.dark;
      if (l && d) el.style.color = gsap.utils.interpolate(l, d, dark);
    });
    o.onTint?.(dark);
  };

  const darkest = stops[lums.indexOf(lo)][1];
  const still = o.reduced || (o.minWidth ? !matchMedia(`(min-width: ${o.minWidth}px)`).matches : false);
  if (still) {
    const i = stops.findIndex((s) => s[1] === (o.fallback ?? darkest));
    apply(stops[i >= 0 ? i : lums.indexOf(lo)][0]);
    return () => { target.style.backgroundColor = ""; };
  }

  const state = { p: 0 };
  apply(0);
  const st = ScrollTrigger.create({
    trigger: section, start: o.start ?? "top bottom", end: o.end ?? "bottom top",
    onUpdate: (s) => gsap.to(state, { p: s.progress, duration: o.smooth ?? 0.4, ease: "power2.out", overwrite: true, onUpdate: () => apply(state.p) }),
    onRefresh: (s) => { state.p = s.progress; apply(s.progress); },
  });
  return () => { st.kill(); gsap.killTweensOf(state); target.style.backgroundColor = ""; inks.forEach((el) => (el.style.color = "")); };
}
