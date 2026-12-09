/* Pattern: enter-preset (see PATTERNS.md). Needs gsap.
   Site-builder style entrance presets, played once when an element first enters the viewport:
   - "float":  fades in while drifting from an offset (default 60px from above), 1.2s sine in-out
   - "reveal": wipes in from the left by widening an overflow box (child width pinned, no clip-path tween)
   - "fade":   plain opacity fade
   Delays are per element, so a hero can stagger title (0s), sub copy (0.5s) and button (0.5s).

   const kill = enterPreset([title], { type: "float", y: -60 });
   enterPreset([button], { type: "reveal", delay: 0.5, ease: "power2.inOut" }); */

import gsap from "gsap";

export type EnterType = "float" | "reveal" | "fade";
export type EnterOptions = {
  type?: EnterType;
  duration?: number; // seconds (1.2)
  delay?: number; // seconds (0)
  x?: number; // float offset in px (0)
  y?: number; // float offset in px (-60: comes down from above)
  ease?: string; // "sine.inOut" (Wix floatIn) ; reveal defaults to "power2.inOut"
  threshold?: number; // share of the element that must be visible (0.15)
  reduced?: boolean; // show at once
};

export function enterPreset(els: (HTMLElement | null)[], o: EnterOptions = {}) {
  const type = o.type ?? "float";
  const dur = o.duration ?? 1.2;
  const list = els.filter(Boolean) as HTMLElement[];
  const tweens: gsap.core.Animation[] = [];

  const play = (el: HTMLElement) => {
    if (type === "reveal") {
      const child = el.firstElementChild as HTMLElement | null;
      const w = el.offsetWidth;
      if (child) child.style.width = `${w}px`;
      el.style.overflow = "hidden";
      tweens.push(
        gsap.fromTo(el, { width: 0, autoAlpha: 1 }, {
          width: w, duration: dur, delay: o.delay ?? 0, ease: o.ease ?? "power2.inOut",
          onComplete: () => { el.style.removeProperty("width"); el.style.removeProperty("overflow"); if (child) child.style.removeProperty("width"); },
        }),
      );
    } else if (type === "fade") {
      tweens.push(gsap.to(el, { autoAlpha: 1, duration: dur, delay: o.delay ?? 0, ease: o.ease ?? "sine.inOut" }));
    } else {
      tweens.push(gsap.fromTo(el, { autoAlpha: 0, x: o.x ?? 0, y: o.y ?? -60 }, { autoAlpha: 1, x: 0, y: 0, duration: dur, delay: o.delay ?? 0, ease: o.ease ?? "sine.inOut", clearProps: "transform" }));
    }
  };

  if (o.reduced) {
    list.forEach((el) => gsap.set(el, { autoAlpha: 1, clearProps: "transform" }));
    return () => {};
  }
  list.forEach((el) => gsap.set(el, { autoAlpha: 0 }));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); play(e.target as HTMLElement); } }),
    { threshold: o.threshold ?? 0.15 },
  );
  list.forEach((el) => io.observe(el));
  return () => { io.disconnect(); tweens.forEach((t) => t.kill()); };
}
