/* Pattern: name-stack-hero (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A tall hero (N triggers of 50lvh each plus 50lvh) holds a sticky full-screen stage. The upcoming names wait in a
   right-aligned stack below the middle; scrolling hands each one over: it scales to 0 from its top-right corner while
   the same name grows from 0 at the top-left (bottom-left origin) and the previous active name slides up and out.
   Each name owns a full-bleed backdrop that wipes up from the bottom (outer box from 100%, inner layer from -100%),
   and when scrolling stops inside the hero the page settles on the nearest name.

   const ns = nameStack({ triggers, titles, rest, assets, onActive: (i) => {}, snapTo: (el) => lenis.scrollTo(el) });
   ns.play();   // intro: first name and the stack scale in, then the scroll timelines start
   ns.kill();   */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type NameStackOpts = {
  hero: HTMLElement;
  /** one empty block per name, 50lvh tall each, stacked at the top of the hero */
  triggers: HTMLElement[];
  /** the active names, absolutely stacked at the top-left */
  titles: HTMLElement[];
  /** the waiting names (all but the first), right-aligned below the middle */
  rest: HTMLElement[];
  /** one { wrap, fig } per name; wrap has overflow hidden */
  assets: { wrap: HTMLElement; fig: HTMLElement }[];
  onActive?: (i: number) => void;
  /** called with the trigger of the active name when scrolling idles inside the hero; omit to disable */
  snapTo?: (el: HTMLElement) => void;
  idle?: number;
};

export function nameStack(o: NameStackOpts) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sts: ScrollTrigger[] = [];
  let tl: gsap.core.Timeline | null = null;
  let active = 0;
  let inView = true;
  let idleCall: gsap.core.Tween | null = null;
  let killed = false;

  o.assets.forEach((a, i) => {
    if (i === 0) return;
    gsap.set(a.wrap, { yPercent: 100 });
    gsap.set(a.fig, { yPercent: -100 });
  });
  gsap.set(o.titles, { scale: 0, transformOrigin: "0% 100%" });
  gsap.set(o.rest, { scale: 0, transformOrigin: "100% 0%" });

  const setActive = (i: number) => {
    if (i === active) return;
    active = i;
    o.onActive?.(i);
  };

  const initScroll = () => {
    if (killed) return;
    // active names: grow in during the first half of their trigger, slide up during the second
    o.triggers.forEach((t, i) => {
      const anim = gsap.timeline()
        .fromTo(o.titles[i], { scale: 0, transformOrigin: "0% 100%" }, { scale: 1, duration: 0.5, ease: "none" }, 0)
        .to(o.titles[i], { yPercent: -110, duration: 0.5, ease: "none" }, 0.5);
      sts.push(ScrollTrigger.create({
        animation: anim, trigger: t, start: "top center", end: "bottom top", scrub: 0,
        onUpdate: (s) => { if (s.progress > 0.25 && s.progress < 0.75) setActive(i); },
      }));
      if (i > 0) {
        const a = o.assets[i];
        const at = gsap.timeline()
          .to(a.wrap, { yPercent: 0, duration: 1, ease: "none", force3D: true }, 0)
          .to(a.fig, { yPercent: 0, duration: 1, ease: "none", force3D: true }, 0);
        sts.push(ScrollTrigger.create({ animation: at, trigger: t, start: "top center", end: "bottom center", scrub: true }));
      }
    });
    // waiting stack: one name shrinks away per step while the ones below move up a slot
    tl = gsap.timeline({ scrollTrigger: { trigger: o.hero, start: "top top", end: "bottom bottom", scrub: true } });
    tl.addLabel("s");
    tl.to(o.rest, { scale: 0, transformOrigin: "100% 0%", stagger: { each: 1 }, duration: 1, ease: "none" }, "s");
    let left = o.rest;
    o.rest.forEach((_, i) => {
      if (i === o.rest.length - 1) return;
      left = left.slice(1);
      tl!.to(left, { yPercent: -100 * (i + 1), duration: 1, ease: "none" }, `s+=${i}`);
    });
    sts.push(ScrollTrigger.create({
      trigger: o.hero, start: "top top", end: "bottom bottom",
      onEnter: () => (inView = true), onEnterBack: () => (inView = true),
      onLeave: () => (inView = false), onLeaveBack: () => (inView = false),
    }));
  };

  const onScroll = () => {
    if (!o.snapTo) return;
    idleCall?.kill();
    idleCall = gsap.delayedCall(o.idle ?? 0.5, () => {
      if (!inView) return;
      const t = o.triggers[active];
      const top = t.getBoundingClientRect().top;
      if (Math.abs(top) > 2) o.snapTo!(t);
    });
  };
  if (o.snapTo && !RM) addEventListener("scroll", onScroll, { passive: true });

  const play = () => {
    if (RM) {
      gsap.set(o.titles[0], { scale: 1 });
      gsap.set(o.rest, { scale: 1 });
      initScroll();
      return;
    }
    gsap.fromTo(o.titles[0], { scale: 0 }, { scale: 1, transformOrigin: "0% 100%", duration: 1, ease: "power2.out", onComplete: initScroll });
    gsap.fromTo(o.rest, { scale: 0 }, { scale: 1, transformOrigin: "100% 0%", stagger: 0.15, duration: 1, delay: 0.3, ease: "power2.out" });
  };

  return {
    play,
    get active() { return active; },
    kill() {
      killed = true;
      removeEventListener("scroll", onScroll);
      idleCall?.kill();
      sts.forEach((s) => s.kill());
      tl?.scrollTrigger?.kill();
      tl?.kill();
    },
  };
}
