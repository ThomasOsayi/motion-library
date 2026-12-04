/* Pattern: scatter-stack (see PATTERNS.md). Needs gsap + ScrollTrigger (registered by the caller).
   A loose grid of small photos is scattered over a pinned stage; as you scroll, every photo flies to one
   target slot, grows to its size and lands with a small random tilt, building a messy stack behind a
   headline. Photos nearest the target land first. Reverse scroll scatters them again.

   const kill = scatterStack({ items: [...grid.children], target: slotEl, trigger: stage,
     start: "top top", end: "+=2400", scrub: true, tilt: 9 });
   Pass a timeline as `timeline` (and `at`) instead of trigger/start/end to put it in an existing scrubbed timeline. */

import gsap from "gsap";

export type ScatterStackOpts = {
  items: HTMLElement[];
  target: HTMLElement;
  trigger?: HTMLElement;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  tilt?: number; // max landing rotation in degrees
  spread?: number; // 0..1 share of the timeline used to stagger arrivals
  timeline?: gsap.core.Timeline;
  at?: number | string;
  duration?: number; // only with timeline
  ease?: string;
};

export function scatterStack(o: ScatterStackOpts) {
  const tilt = o.tilt ?? 9, spread = o.spread ?? 0.55;
  const rot = o.items.map(() => gsap.utils.random(-tilt, tilt));
  const off = o.items.map(() => [gsap.utils.random(-0.06, 0.06), gsap.utils.random(-0.05, 0.05)]);
  const geo = (el: HTMLElement) => {
    // layout box without transforms
    let x = 0, y = 0, n: HTMLElement | null = el;
    while (n) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  const dist = o.items.map((el) => { const a = geo(el), t = geo(o.target); return Math.hypot(a.x + a.w / 2 - t.x - t.w / 2, a.y + a.h / 2 - t.y - t.h / 2); });
  const maxD = Math.max(...dist, 1);
  const own = !o.timeline;
  const tl = o.timeline ?? gsap.timeline({ scrollTrigger: { trigger: o.trigger ?? o.target, start: o.start ?? "top top", end: o.end ?? "bottom bottom", scrub: o.scrub ?? true, invalidateOnRefresh: true } });
  const total = o.timeline ? (o.duration ?? 1) : 1;
  const base = o.at ?? 0;
  o.items.forEach((el, i) => {
    const d = total * (1 - spread);
    const delay = (dist[i] / maxD) * total * spread;
    tl.to(el, {
      x: () => { const a = geo(el), t = geo(o.target); return t.x + t.w / 2 - (a.x + a.w / 2) + off[i][0] * t.w; },
      y: () => { const a = geo(el), t = geo(o.target); return t.y + t.h / 2 - (a.y + a.h / 2) + off[i][1] * t.h; },
      scale: () => geo(o.target).w / Math.max(1, geo(el).w),
      rotation: rot[i],
      duration: d, ease: o.ease ?? "power2.inOut",
    }, typeof base === "number" ? base + delay : `${base}+=${delay}`);
  });
  return () => { if (own) { tl.scrollTrigger?.kill(); tl.kill(); } gsap.set(o.items, { clearProps: "transform" }); };
}
