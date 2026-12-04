/* Pattern: layer-zoom (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A flat illustration split into depth layers (sky, back buildings, the subject, a foreground rail)
   that drift apart as you scroll: back layers lag behind, the subject pushes in, the foreground
   keeps pace and grows a little, so the camera seems to walk up to the subject. An optional intro
   plays the same move in reverse on load (layers settle from a zoomed state, the foreground rises in).

   Mark layers with data-depth (0 = far, 1 = near) or pass explicit per-layer settings.
   All layers should share the same box (absolute, same size) so they stay registered.
   Returns { intro(timeline?), kill }. Transforms only; no filters, no will-change. */

import gsap from "gsap";
import "gsap/ScrollTrigger";

export type ZoomLayer = { el: HTMLElement; y?: number; scale?: number; origin?: string; introY?: number; introScale?: number };
export type LayerZoomOpts = {
  trigger: HTMLElement;
  layers: ZoomLayer[];
  start?: string; end?: string;
  scrub?: number | boolean;
};

/** Build layer settings from data-depth: far layers lag (y as a share of viewport height), near ones scale. */
export function layersFromDepth(els: HTMLElement[], o: { lag?: number; push?: number; origin?: string } = {}): ZoomLayer[] {
  return els.map((el) => {
    const d = +(el.dataset.depth ?? 0.5);
    return { el, y: (1 - d) * (o.lag ?? 0.38), scale: 1 + d * (o.push ?? 0.14), origin: o.origin ?? "50% 85%", introY: d > 0.9 ? 0.25 : 0, introScale: 1 + (1 - d) * 0.08 + 0.04 };
  });
}

export function attachLayerZoom(o: LayerZoomOpts) {
  const tl = gsap.timeline({ scrollTrigger: { trigger: o.trigger, start: o.start ?? "top top", end: o.end ?? "bottom top", scrub: o.scrub ?? true, invalidateOnRefresh: true } });
  o.layers.forEach((l) => {
    gsap.set(l.el, { transformOrigin: l.origin ?? "50% 85%" });
    tl.fromTo(l.el, { y: 0, scale: 1 }, { y: () => (l.y ?? 0) * innerHeight, scale: l.scale ?? 1, ease: "none" }, 0);
  });
  return {
    /** settle from the intro state; add to a timeline or play alone */
    intro(duration = 1.8, ease = "expo.out") {
      const t = gsap.timeline();
      o.layers.forEach((l, i) => {
        t.fromTo(l.el, { yPercent: (l.introY ?? 0) * 100, scale: l.introScale ?? 1 }, { yPercent: 0, scale: 1, duration, ease, clearProps: "scale", immediateRender: true }, i * 0.04);
      });
      return t;
    },
    kill() { tl.scrollTrigger?.kill(); tl.kill(); },
  };
}
