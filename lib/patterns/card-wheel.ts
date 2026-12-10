/* Pattern: card-wheel (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A pinned section whose content sits on the rim of a huge circle (450vw wide, centred 225vw below the
   section top). Each item is a viewport-sized slot rotated to its own angle; scrolling turns the circle
   so the slots swing up over the top one after another, like cards on a ferris wheel seen from very close.
   Zumi: title at 0, four benefit cards at 25 / 50 / 75 / 100 degrees and the "only the best" line at 130,
   pinned for 3 viewport widths, power1.inOut.

   CSS: .wheel{position:absolute;width:450vw;height:450vw;left:calc(50% - 225vw);top:0}
        .slot{position:absolute;inset:0}  .slot > .face{width:100vw;height:100vh;margin:0 auto}

   const w = cardWheel(section, wheel, { angles: [0,25,50,75,100,130], distance: () => innerWidth * 3 });
   w.trigger (the pinning ScrollTrigger, create later triggers after this) ; w.destroy(); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type CardWheelOpts = {
  angles: number[];
  distance?: () => number;
  ease?: string;
  onUpdate?: (progress: number) => void;
};

export function cardWheel(section: HTMLElement, wheel: HTMLElement, o: CardWheelOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const slots = [...wheel.children] as HTMLElement[];
  slots.forEach((s, i) => gsap.set(s, { rotation: o.angles[i] ?? 0, transformOrigin: "50% 50%" }));
  const end = o.angles[Math.min(slots.length, o.angles.length) - 1] ?? 0;
  const tween = gsap.to(wheel, {
    rotation: -end,
    ease: o.ease ?? "power1.inOut",
    scrollTrigger: {
      trigger: section, start: "top top", end: () => "+=" + (o.distance ? o.distance() : innerWidth * 3),
      scrub: true, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: o.onUpdate ? (st) => o.onUpdate!(st.progress) : undefined,
    },
  });
  return {
    trigger: tween.scrollTrigger!,
    destroy() { tween.scrollTrigger?.kill(); tween.kill(); gsap.set([wheel, ...slots], { clearProps: "transform" }); },
  };
}
