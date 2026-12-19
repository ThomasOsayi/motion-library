/* Pattern: proximity-scale-column (see PATTERNS.md). Needs gsap + ScrollTrigger (registered by the caller).
   A pinned column of photo cards that grow as they pass the middle of their mask and shrink away from it:
   every frame each card is scaled by its distance from the mask's centre (minScale at `falloff` x viewport
   height or more, 1 at the centre), with transform-origin right top, and the cards are re-stacked so each
   one starts where the previous scaled card ends (stack top = sum of base height x scale). The track is
   solved so card 0 sits centred at the start and the last card at the end, and the pin lasts the travel
   x `slowness`. Mobile settings: shorter cards (72% of the mask), smaller minScale, a short start hold.

   const kill = proximityScaleColumn({ pin: section, mask, track, slides, cardH: () => 800, minScale: .5, falloff: .55, slowness: 3 }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type ProximityOpts = {
  pin: HTMLElement;              // element pinned while the column travels
  mask: HTMLElement;             // overflow-hidden viewport of the column
  track: HTMLElement;            // moved on y
  slides: HTMLElement[];
  cardH: () => number;           // base card height in px
  cardW?: () => number;          // base width in px (defaults to the mask width)
  minScale?: number;             // .5
  falloff?: number;              // share of innerHeight where the scale bottoms out (.55)
  slowness?: number;             // pin distance = travel x slowness (3)
  eps?: number;                  // px overlap between cards (1)
  startHold?: number;            // 0..1 of progress held before moving (mobile .07)
  reduced?: boolean;
};

export function proximityScaleColumn(o: ProximityOpts) {
  const { mask, track, slides } = o;
  if (o.reduced || slides.length < 2) return () => {};
  const min = o.minScale ?? 0.5, fall = o.falloff ?? 0.55, eps = o.eps ?? 1, hold = o.startHold ?? 0;
  let baseH = 0, yStart = 0, travel = 0;

  const layout = () => {
    const r = mask.getBoundingClientRect();
    const cy = r.top + r.height / 2;
    const scales = slides.map((s) => {
      const b = s.getBoundingClientRect();
      const d = Math.abs(b.top + b.height / 2 - cy);
      const n = Math.min(1, d / (innerHeight * fall));
      return min + (1 - min) * (1 - n);
    });
    let y = 0;
    slides.forEach((s, i) => {
      s.style.top = `${y}px`;
      s.style.transform = `scale(${scales[i]})`;
      s.style.zIndex = String(1000 + Math.round(scales[i] * 1000));
      y += baseH * scales[i] - eps;
    });
    track.style.height = `${Math.max(y + eps, mask.clientHeight + 1)}px`;
  };
  const solve = (idx: number) => {
    let y = 0;
    gsap.set(track, { y }); layout();
    for (let k = 0; k < 10; k++) {
      const r = mask.getBoundingClientRect(), b = slides[idx].getBoundingClientRect();
      const delta = r.top + r.height / 2 - (b.top + b.height / 2);
      y += delta; gsap.set(track, { y }); layout();
      if (Math.abs(delta) < 0.5) break;
    }
    return y;
  };
  const measure = () => {
    baseH = o.cardH();
    const w = o.cardW ? o.cardW() : Math.round(mask.getBoundingClientRect().width);
    slides.forEach((s) => Object.assign(s.style, { position: "absolute", right: "0px", left: "auto", width: `${w}px`, height: `${baseH}px`, transformOrigin: "right top", margin: "0" }));
    yStart = solve(0);
    const yEnd = solve(slides.length - 1);
    travel = Math.max(yStart - yEnd, 0);
    gsap.set(track, { y: yStart }); layout();
  };
  measure();

  const apply = (p: number) => {
    let q = p;
    if (hold > 0) q = p <= hold ? 0 : (p - hold) / (1 - hold);
    if (p >= 0.99) q = 1;
    gsap.set(track, { y: yStart - travel * Math.min(1, Math.max(0, q)) });
    layout();
  };
  const st = ScrollTrigger.create({
    trigger: o.pin, start: "top top", end: () => `+=${Math.max(1, Math.ceil(travel * (o.slowness ?? 3)))}`,
    pin: o.pin, pinSpacing: true, scrub: true, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: -10,
    onRefreshInit: () => { gsap.set(track, { y: 0 }); measure(); },
    onRefresh: (s) => apply(s.progress), onUpdate: (s) => apply(s.progress),
  });
  return () => { st.kill(); gsap.set(track, { clearProps: "transform,height" }); slides.forEach((s) => s.removeAttribute("style")); };
}
