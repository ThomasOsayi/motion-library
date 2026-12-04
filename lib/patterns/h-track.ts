/* Pattern: h-track (see PATTERNS.md). Needs gsap + ScrollTrigger; Lenis optional.
   A horizontal scroller driven by the normal page scroll: the wrapper is pinned for (track width - viewport)
   px of scroll and the track is translated left by exactly that amount, so the wheel, trackpad (both axes
   when Lenis has gestureOrientation "both"), keyboard and the native scrollbar all move it sideways.
   Adds mouse drag (grab and throw sideways) and helpers for scroll effects inside the track:
   - parallaxX / parallaxY: scrubbed offset while an element crosses the viewport (containerAnimation)
   - reveal: one-shot callback when an element's left edge passes a point of the viewport
   - xToY / scrollToX: convert a track position to a page scroll position and go there.
   Call it inside a gsap.matchMedia() branch for desktop and stack the sections vertically on phones. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type LenisLike = { scrollTo: (t: number, o?: any) => void; scroll: number } | null;

export type HTrackOpts = {
  wrap: HTMLElement;
  track: HTMLElement;
  lenis?: LenisLike;
  /** enable click-and-drag with the mouse (default true) */
  drag?: boolean;
  /** px of scroll per px of drag (default 1.4) */
  dragFactor?: number;
  /** called every update with progress 0..1 and the current track offset in px (positive) */
  onUpdate?: (progress: number, x: number) => void;
};

export function makeHTrack(o: HTrackOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const { wrap, track } = o;
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  let x = 0;
  const tween = gsap.to(track, {
    x: () => -dist(),
    ease: "none",
    scrollTrigger: {
      trigger: wrap, pin: true, start: "top top", end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: (s) => { x = s.progress * dist(); o.onUpdate?.(s.progress, x); },
    },
  });
  const st = tween.scrollTrigger!;
  const xToY = (px: number) => st.start + Math.max(0, Math.min(dist(), px));
  const scrollToX = (px: number, duration = 1.6) => {
    const y = xToY(px);
    if (o.lenis) o.lenis.scrollTo(y, { duration, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
    else scrollTo({ top: y, behavior: "smooth" });
  };

  /* ---- drag ---- */
  const kills: (() => void)[] = [];
  if (o.drag !== false) {
    const f = o.dragFactor ?? 1.4;
    let down = false, moved = false, sx = 0, sy = 0;
    const pd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; sx = e.clientX; sy = o.lenis ? o.lenis.scroll : scrollY;
    };
    const pm = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; wrap.classList.add("is-dragging"); }
      const y = sy - dx * f;
      if (o.lenis) o.lenis.scrollTo(y, { lerp: 0.18 }); else scrollTo(0, y);
    };
    const pu = () => { down = false; requestAnimationFrame(() => wrap.classList.remove("is-dragging")); };
    const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    const ds = (e: Event) => e.preventDefault();
    wrap.addEventListener("pointerdown", pd);
    addEventListener("pointermove", pm);
    addEventListener("pointerup", pu);
    wrap.addEventListener("click", clk, true);
    wrap.addEventListener("dragstart", ds);
    kills.push(() => {
      wrap.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu);
      wrap.removeEventListener("click", clk, true); wrap.removeEventListener("dragstart", ds);
    });
  }

  /* ---- helpers for effects inside the track ---- */
  const tw: (gsap.core.Tween | ScrollTrigger)[] = [];
  function parallaxX(el: HTMLElement, from: number | string, to: number | string, trigger: HTMLElement = el) {
    const t = gsap.fromTo(el, { x: from }, { x: to, ease: "none", scrollTrigger: { trigger, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
    tw.push(t); return t;
  }
  function parallaxY(el: HTMLElement, from: number | string, to: number | string, trigger: HTMLElement = el) {
    const t = gsap.fromTo(el, { y: from }, { y: to, ease: "none", scrollTrigger: { trigger, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
    tw.push(t); return t;
  }
  /** fires `enter` once when the element's left edge reaches `at` (0..1 of the viewport width from the left) */
  function reveal(el: HTMLElement, enter: () => void, at = 0.85) {
    const s = ScrollTrigger.create({ trigger: el, containerAnimation: tween, start: () => `left ${at * 100}%`, once: true, onEnter: enter });
    tw.push(s); return s;
  }

  return {
    tween, st, dist, xToY, scrollToX, parallaxX, parallaxY, reveal,
    get x() { return x; },
    kill() { kills.forEach((k) => k()); tw.forEach((t) => t.kill()); st.kill(); tween.kill(); gsap.set(track, { clearProps: "transform" }); },
  };
}
