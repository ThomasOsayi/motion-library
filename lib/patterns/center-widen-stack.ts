/* Pattern: center-widen-stack (see PATTERNS.md). Needs gsap + ScrollTrigger (registered by the caller).
   A pinned full-screen hero made of stacked layers (videos or photos). Layer 1 sits underneath; every
   later layer is a box anchored at left 50% / xPercent -50 whose width grows from 0% to 100%, so it opens
   out of a vertical slit in the centre. The boxes resize (never clip-path); give each layer's media a fixed
   100vw width centred inside the box so the picture does not squash:
     .layer { position: absolute; top: 0; bottom: 0; overflow: hidden; }
     .layer > img { position: absolute; top: 0; left: 50%; width: 100vw; height: 100%; transform: translateX(-50%); object-fit: cover; }
   One paused timeline (hold, open, hold, open, hold) is scrubbed across `distance` px of pinned scroll.

   const kill = centerWidenStack(hero, [layer2, layer3], { distance: 4200, scrub: 1.2 }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type WidenOpts = {
  distance?: number;          // pinned scroll length in px (4200)
  scrub?: number | boolean;   // 1.2
  holds?: number[];           // timeline gaps before / between / after the openings (1.1, .7, .9)
  duration?: number;          // each opening (1.8)
  ease?: string;              // "power2.inOut"
  pinSpacing?: boolean | "margin";
  reduced?: boolean;          // true: layers stay closed, no pin
};

export function centerWidenStack(root: HTMLElement, layers: HTMLElement[], o: WidenOpts = {}) {
  if (o.reduced || !layers.length) return () => {};
  const holds = o.holds ?? [1.1, 0.7, 0.9];
  const dur = o.duration ?? 1.8, ease = o.ease ?? "power2.inOut";
  gsap.set(layers, { left: "50%", xPercent: -50, width: "0%", overflow: "hidden" });
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: holds[0] ?? 1 });
  layers.forEach((l, i) => {
    tl.to(l, { width: "100%", duration: dur, ease });
    const h = holds[Math.min(i + 1, holds.length - 1)];
    if (i < layers.length - 1) tl.to({}, { duration: h });
  });
  tl.to({}, { duration: holds[holds.length - 1] ?? 0.9 });
  const st = ScrollTrigger.create({
    trigger: root, start: "top top", end: `+=${o.distance ?? 4200}`,
    pin: true, pinSpacing: o.pinSpacing ?? true, scrub: o.scrub ?? 1.2, anticipatePin: 1,
    refreshPriority: 100, animation: tl,
  });
  return () => { st.kill(); tl.kill(); gsap.set(layers, { clearProps: "left,width,transform,overflow" }); };
}
