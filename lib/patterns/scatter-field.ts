/* Pattern: scatter-photo-field (see PATTERNS.md). Needs gsap + ScrollTrigger; Lenis recommended.
   A loose field of photos at different sizes placed on a 16-column grid (each one spans a few columns,
   some pushed down with a margin, some bleeding past the edge with a negative margin). A few of them drift
   at their own speed while the page scrolls: the picture inside its slot moves from `from` to `to` yPercent
   (power1.out, scrubbed from "top bottom" to "bottom top" of the slot), so neighbours slide past each other.
   Photos without a drift scroll with the page, which is what makes the field feel layered.

   <div class="grid">
     <div class="place" data-drift="10"><figure data-drift-target><img/></figure></div>
     <div class="place"><figure><img/></figure></div>       // static one
   </div>
   const kill = scatterField({ items: places.map(el => ({ el, from: +el.dataset.drift!, to: 0 })) });

   Drifts are switched off at or below `disableBelow` px (the reference turns them off on tablets and phones)
   and under prefers-reduced-motion. Returns a cleanup function. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type ScatterItem = {
  /** the slot that triggers (its box decides when the drift runs) */
  el: HTMLElement;
  /** what moves; defaults to [data-drift-target] inside the slot, else the slot */
  target?: HTMLElement | null;
  /** start yPercent (or xPercent with axis "x") */
  from: number;
  /** end yPercent (default 0) */
  to?: number;
  axis?: "x" | "y";
  /** true = locked to the scroll, a number = seconds of smoothing (default true) */
  scrub?: boolean | number;
  start?: string;
  end?: string;
  /** skip this item at or below this width (px); overrides the field default */
  disableBelow?: number;
};

export type ScatterOpts = {
  items: ScatterItem[];
  disableBelow?: number;
  ease?: string;
};

export function scatterField(o: ScatterOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  const groups = new Map<number, ScatterItem[]>();
  o.items.forEach((it) => {
    const lim = it.disableBelow ?? o.disableBelow ?? 991;
    groups.set(lim, [...(groups.get(lim) ?? []), it]);
  });
  groups.forEach((items, lim) => {
    mm.add(`(min-width: ${lim + 1}px) and (prefers-reduced-motion: no-preference)`, () => {
      items.forEach((it) => {
        const target = it.target ?? it.el.querySelector<HTMLElement>("[data-drift-target]") ?? it.el;
        const prop = it.axis === "x" ? "xPercent" : "yPercent";
        gsap.fromTo(
          target,
          { [prop]: it.from },
          {
            [prop]: it.to ?? 0,
            ease: o.ease ?? "power1.out",
            scrollTrigger: {
              trigger: it.el,
              start: `clamp(${it.start ?? "top bottom"})`,
              end: `clamp(${it.end ?? "bottom top"})`,
              scrub: it.scrub ?? true,
            },
          },
        );
      });
    });
  });
  return () => mm.revert();
}
