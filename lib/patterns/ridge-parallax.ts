/* Pattern: ridge-parallax (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Landscape hero built from stacked cut-out layers (far plane, ridge cut-outs, foreground ledge, a CTA disc,
   a logo strip). Scrubbed (lag 1.2) from the scene's "50% bottom" to "bottom top", each layer sinks by its own
   yPercent (front layers more, the far plane not at all) so the ridges slide apart; a second scrub from
   "top bottom" to "35% top" fades far layers down and a dark overlay / logo strip up. `ridgeIntro` is the
   page-load rise: the whole stack comes up from 20% with an 8px blur after a delay.

   const kill = ridgeParallax(scene, {
     layers: [{ el: far, y: 0 }, { el: ridge, y: 30 }, { el: front, y: 70 }, { el: disc, y: 125 }, { el: logos, y: -70 }],
     fades: [{ el: ridge, to: .5 }, { el: overlay, to: 1 }],
   });
   const kill2 = ridgeIntro(stack, { delay: 1, duration: 1 }); */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type RidgeLayer = { el: Element | null; y: number };
export type RidgeFade = { el: Element | null; to: number };
export type RidgeOpts = {
  layers: RidgeLayer[]; fades?: RidgeFade[]; trigger?: Element;
  start?: string; end?: string; fadeStart?: string; fadeEnd?: string; scrub?: number; reduced?: boolean;
};

export function ridgeParallax(scene: HTMLElement, o: RidgeOpts) {
  if (o.reduced) return () => {};
  const trigger = o.trigger ?? scene;
  const move = gsap.timeline({ scrollTrigger: { trigger, start: o.start ?? "50% bottom", end: o.end ?? "bottom top", scrub: o.scrub ?? 1.2 } });
  o.layers.forEach((l) => { if (l.el) move.to(l.el, { yPercent: l.y, ease: "none" }, 0); });
  const fade = gsap.timeline({ scrollTrigger: { trigger, start: o.fadeStart ?? "top bottom", end: o.fadeEnd ?? "35% top", scrub: o.scrub ?? 1.2 } });
  (o.fades || []).forEach((f) => { if (f.el) fade.to(f.el, { opacity: f.to, ease: "none" }, 0); });
  return () => { move.scrollTrigger?.kill(); move.kill(); fade.scrollTrigger?.kill(); fade.kill(); };
}

export function ridgeIntro(el: HTMLElement, o: { y?: number; blur?: number; delay?: number; duration?: number; reduced?: boolean } = {}) {
  if (o.reduced) return () => {};
  const d = o.delay ?? 1, dur = o.duration ?? 1;
  const tl = gsap.timeline({ delay: d });
  gsap.set(el, { opacity: 0, yPercent: o.y ?? 20, filter: `blur(${o.blur ?? 8}px)` });
  tl.to(el, { opacity: 1, yPercent: 0, duration: dur, ease: "power2.out" }, 0)
    .to(el, { filter: "blur(0px)", duration: dur * 0.8, ease: "power1.in", clearProps: "filter" }, 0);
  return () => tl.kill();
}
