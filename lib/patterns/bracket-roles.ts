/* Pattern: bracket-roles (see PATTERNS.md). Needs gsap + ScrollTrigger; Lenis recommended.
   A dark scene where one bold word sits pinned in the middle of the screen between two big italic brackets and
   swaps to the next word at fixed points of the scroll (default 30% and 80% of the pin): the stack of words rolls
   up one line (0.5 s sine.out) while the old word fades out and the new one fades in (CSS, 0.3 s). Around it,
   photos drift past at different depths: each one scrolls at its own speed (0.8 to 1.1 x the page, like
   ScrollSmoother's data-speed, with optional extra lag) and leans away from the pointer with its own inertia.

   <div data-box style="position:absolute;height:2em;line-height:2em;overflow:hidden">
     <p data-word><span>Talent scout</span></p><p data-word>...</p>
   </div>                                       // brackets: ::before "(" and ::after ")" on the box
   CSS: [data-box] p { opacity:0; transition: opacity .3s } [data-box][data-index="1"] p:nth-child(1) { opacity:1 } ...

   const kill = bracketRoles({ box, words, until: nextSection, end: "top bottom" });
   const kill2 = depthDrift({ root: scene, items: photoEls.map((el, i) => ({ el, speed: [.8,.9,.85,.9,.9,1.1][i] })) }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type BracketRolesOpts = {
  box: HTMLElement;
  words: HTMLElement[];
  /** element whose top ends the pin (default: pin for one viewport) */
  until?: Element;
  /** ScrollTrigger end for `until` (default "top bottom") */
  end?: string;
  /** where the pin starts (default "center center") */
  start?: string;
  /** progress points where the next word takes over (default [0.3, 0.8]) */
  steps?: number[];
  /** roll per word (default "-2em", matching a 2em line box) */
  line?: number;
  duration?: number;
  ease?: string;
  pin?: boolean;
  onChange?: (index: number) => void;
};

export function bracketRoles(o: BracketRolesOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const steps = o.steps ?? [0.3, 0.8];
  const line = o.line ?? 2;
  let cur = 0;
  const show = (i: number) => {
    if (i === cur) return;
    cur = i;
    o.box.dataset.index = String(i);
    gsap.to(o.words, { y: `${-line * (i - 1)}em`, duration: o.duration ?? 0.5, ease: o.ease ?? "sine.out", overwrite: "auto" });
    o.onChange?.(i);
  };
  show(1);
  const st = ScrollTrigger.create({
    trigger: o.box,
    start: o.start ?? "center center",
    endTrigger: o.until,
    end: o.until ? o.end ?? "top bottom" : "+=100%",
    pin: o.pin ?? true,
    pinSpacing: false,
    onUpdate: (s) => {
      let i = 1;
      steps.forEach((p, k) => { if (s.progress > p) i = k + 2; });
      show(i);
    },
  });
  return () => { st.kill(); gsap.set(o.words, { clearProps: "transform" }); };
}

export type DriftItem = {
  el: HTMLElement;
  /** scroll speed relative to the page: < 1 lags behind (far), > 1 runs ahead (near) */
  speed?: number;
  /** extra smoothing in seconds (ScrollSmoother "lag") */
  lag?: number;
  /** inner element moved by the pointer (default: first img inside el) */
  inner?: HTMLElement | null;
  /** pointer travel multiplier (default by index from [0.5, 0.7, 0.9, 0.9, 1.5, 2.1, 1.8, 0.8]) */
  inertia?: number;
  /** pointer catch-up duration in s (default by index from [1.1, 1.7, 1.3, 2, 1.2, 1.7, 2.1, 1.8]) */
  follow?: number;
};

export type DepthDriftOpts = {
  /** element that listens for the pointer */
  root: HTMLElement;
  items: DriftItem[];
  /** px of pointer offset from the centre divided by this (default 10) */
  divisor?: number;
  /** turn the pointer lean off (phones) */
  pointer?: boolean;
  /** turn the scroll speeds off (phones) */
  speeds?: boolean;
};

const INERTIA = [0.5, 0.7, 0.9, 0.9, 1.5, 2.1, 1.8, 0.8];
const FOLLOW = [1.1, 1.7, 1.3, 2, 1.2, 1.7, 2.1, 1.8];

export function depthDrift(o: DepthDriftOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const kills: (() => void)[] = [];
  if (o.speeds !== false) {
    o.items.forEach((it) => {
      const s = it.speed ?? 1;
      if (s === 1) return;
      // offset grows linearly with scroll; zero when the element is centred on screen
      const range = () => innerHeight + it.el.offsetHeight;
      const tw = gsap.fromTo(it.el, { y: () => (-(1 - s) * range()) / 2 }, {
        y: () => ((1 - s) * range()) / 2, ease: "none",
        scrollTrigger: { trigger: it.el, start: "top bottom", end: "bottom top", scrub: it.lag ? 0.1 + it.lag * 4 : true, invalidateOnRefresh: true },
      });
      kills.push(() => { tw.scrollTrigger?.kill(); tw.kill(); gsap.set(it.el, { clearProps: "transform" }); });
    });
  }
  if (o.pointer !== false) {
    const div = o.divisor ?? 10;
    const inners = o.items.map((it) => it.inner ?? it.el.querySelector("img"));
    const move = (e: MouseEvent) => {
      const mx = (e.clientX - innerWidth / 2) / div, my = (e.clientY - innerHeight / 2) / div;
      inners.forEach((el, i) => {
        if (!el) return;
        const k = o.items[i].inertia ?? INERTIA[i % INERTIA.length];
        gsap.to(el, { x: mx * k, y: my * k, duration: o.items[i].follow ?? FOLLOW[i % FOLLOW.length], ease: "power1.out", overwrite: "auto" });
      });
    };
    o.root.addEventListener("mousemove", move);
    kills.push(() => { o.root.removeEventListener("mousemove", move); gsap.set(inners.filter(Boolean) as HTMLElement[], { clearProps: "transform" }); });
  }
  return () => kills.forEach((k) => k());
}
