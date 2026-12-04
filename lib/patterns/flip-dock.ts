/* Pattern: flip-dock (see PATTERNS.md). Needs gsap + ScrollTrigger + Flip.
   A floating element (badge, sticker, CTA) lives in a fixed "home" layer and, as sections scroll in, hops into
   docking slots inside those sections with a Flip (it flies, spins and rescales into the slot's size and rotation),
   then hops back home after the last stop. The target slot is recomputed from scroll position on every change and
   applied once per frame, so big jumps (anchor links, an infinite-scroll wrap) land in the right slot without a
   chain of half-finished flips.

   const dock = attachFlipDock({
     el: badge, home: fixedLayer,
     stops: [{ trigger: secA, slot: slotA, start: "top 70%" }, { trigger: secB, slot: slotB, start: "top center", end: "bottom center" }],
     enabled: () => innerWidth > 768,
   });
   dock.kill(); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

export type FlipDockStop = { trigger: Element; slot: Element; start?: string; end?: string };
export type FlipDockOpts = {
  el: HTMLElement;
  home: Element;
  stops: FlipDockStop[];
  /** return false to keep the element at home (e.g. on phones) */
  enabled?: () => boolean;
  duration?: number;
  ease?: string;
  spin?: boolean;
};

export function attachFlipDock(o: FlipDockOpts) {
  const dur = o.duration ?? 1.8, ease = o.ease ?? "power2.inOut";
  const on = o.enabled ?? (() => true);
  const parents: Element[] = [o.home, ...o.stops.map((s) => s.slot)];
  let cur = 0, raf = 0;
  const sts = o.stops.map((s, i) => ScrollTrigger.create({
    trigger: s.trigger, start: s.start ?? "top center",
    end: i === o.stops.length - 1 ? (s.end ?? "bottom center") : "max",
    onToggle: queue, onRefresh: queue,
  }));
  function target() {
    if (!on() || !sts.length) return 0;
    const y = sts[0].scroll();
    let t = 0;
    sts.forEach((st, i) => { if (y >= st.start) t = i + 1; });
    const last = sts[sts.length - 1];
    if (y >= last.end) t = 0;
    return t;
  }
  function queue() {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; apply(); });
  }
  function apply() {
    const t = target();
    if (t === cur) return;
    const state = Flip.getState(o.el, { props: "opacity", simple: true });
    parents[t].appendChild(o.el);
    cur = t;
    Flip.from(state, { duration: dur, ease, absolute: true, scale: true, spin: o.spin ?? true, simple: true, overwrite: true });
  }
  const onResize = () => queue();
  addEventListener("resize", onResize);
  queue();
  return {
    kill() {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
      sts.forEach((s) => s.kill());
      gsap.killTweensOf(o.el);
      gsap.set(o.el, { clearProps: "all" });
      o.home.appendChild(o.el);
    },
    get index() { return cur; },
  };
}
