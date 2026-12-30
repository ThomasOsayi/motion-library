/* Pattern: tick-progress-rail (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A ruler of N hairline ticks beside (or under) a short list of chapter labels: the whole page's scroll progress picks
   one tick, index = floor(progress x N), which grows to full length and full opacity (.25s) while the one it leaves
   shrinks back to .6 and .6 opacity (.2s). Ticks are short horizontal lines in a column on desktop (scaleX from the
   left) and short vertical lines in a row on phones (scaleY from the bottom), switched by a media query.

   Measured on the reference: 33 ticks, .875rem x 1px, .5rem gap, rest scale .6 / opacity .6, trigger the main wrapper
   "top top" to "bottom bottom", horizontal ticks from 992px.

   const kill = tickProgressRail(ticksWrap, { trigger: main, query: "(min-width: 992px)" });

   Labels are not driven here (use a section observer for those). Returns a cleanup. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type TickRailOpts = {
  trigger: Element;
  query?: string;            // media query for the vertical column (horizontal ticks); default "(min-width: 992px)"
  rest?: number;             // rest scale and opacity, default .6
  inDur?: number;            // default .25
  outDur?: number;           // default .2
  start?: string;            // default "top top"
  end?: string;              // default "bottom bottom"
  onIndex?: (i: number, total: number) => void;
};

export function tickProgressRail(wrap: HTMLElement, o: TickRailOpts) {
  const ticks = [...wrap.children] as HTMLElement[];
  const total = ticks.length;
  const rest = o.rest ?? 0.6;
  const mm = gsap.matchMedia();
  const build = (axis: "x" | "y") => {
    const prop = axis === "x" ? "scaleX" : "scaleY";
    gsap.set(ticks, { scaleX: 1, scaleY: 1 });
    gsap.set(ticks, { [prop]: rest, opacity: rest, transformOrigin: axis === "x" ? "left center" : "center bottom" });
    let active = -1;
    ScrollTrigger.create({
      trigger: o.trigger,
      start: o.start ?? "top top",
      end: o.end ?? "bottom bottom",
      onUpdate(self) {
        const idx = Math.min(total - 1, Math.floor(self.progress * total));
        if (idx === active) return;
        if (active >= 0) gsap.to(ticks[active], { [prop]: rest, opacity: rest, duration: o.outDur ?? 0.2, overwrite: true });
        active = idx;
        gsap.to(ticks[active], { [prop]: 1, opacity: 1, duration: o.inDur ?? 0.25, overwrite: true });
        o.onIndex?.(idx, total);
      },
      onRefresh(self) {
        if (active < 0) self.vars.onUpdate?.(self);
      },
    });
  };
  const q = o.query ?? "(min-width: 992px)";
  mm.add(q, () => build("x"));
  mm.add(`not all and ${q}`, () => build("y"));
  return () => mm.revert();
}
