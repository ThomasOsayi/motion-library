/* Pattern: wedge-reveal (see PATTERNS.md). Needs ScrollTrigger (registered by the caller).
   A colour section is eaten from the bottom by a rising triangular wedge (a roof / tent shape) of the next colour.
   The section holds two copies of the same content: the base layer (e.g. white text on red) and a top layer
   (red text on white). The top layer's clip-path polygon is SET every frame from numbers (never tweened as a
   string), so the headline flips colour exactly along the wedge edges while the apex climbs past the top.

   const kill = wedgeReveal({ trigger: wrap, layer: topLayer, start: "top top", end: "bottom bottom" });
   wedgePolygon(p) returns the polygon string for a progress 0..1 if you want to drive it yourself. */

import { ScrollTrigger } from "gsap/ScrollTrigger";

export type WedgeOpts = {
  /** how far (in layer heights) the side points trail the apex. 0.25 = gentle roof, 0.6 = steep tent */
  slope?: number;
  /** extra travel so the apex and sides end well above the top (in layer heights) */
  overshoot?: number;
  /** horizontal position of the apex, 0..1 */
  apexX?: number;
};

export function wedgePolygon(p: number, o: WedgeOpts = {}) {
  const slope = o.slope ?? 0.32, over = o.overshoot ?? 0.05, ax = (o.apexX ?? 0.5) * 100;
  const travel = 1 + slope + over;
  const apex = (1 - travel * p) * 100;
  const side = (1 + slope - travel * p) * 100;
  const f = (n: number) => n.toFixed(3);
  return `polygon(0% 100%, 0% ${f(Math.min(100, side))}%, ${f(ax)}% ${f(Math.min(100, apex))}%, 100% ${f(Math.min(100, side))}%, 100% 100%)`;
}

export function wedgeReveal(o: WedgeOpts & {
  trigger: HTMLElement;
  layer: HTMLElement;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  ease?: (t: number) => number;
  onUpdate?: (p: number) => void;
}) {
  const ease = o.ease ?? ((t: number) => t);
  const set = (p: number) => { o.layer.style.clipPath = wedgePolygon(ease(p), o); o.onUpdate?.(p); };
  set(0);
  const st = ScrollTrigger.create({
    trigger: o.trigger, start: o.start ?? "top top", end: o.end ?? "bottom bottom", scrub: o.scrub ?? true,
    onUpdate: (s) => set(s.progress), onRefresh: (s) => set(s.progress),
  });
  return () => { st.kill(); o.layer.style.clipPath = ""; };
}
