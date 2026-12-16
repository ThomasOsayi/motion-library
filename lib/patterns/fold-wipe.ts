/* Pattern: fold-wipe-scenes (see PATTERNS.md). Needs gsap + ScrollTrigger, optional Lenis for the snap.
   A page made of pinned "scenes": each section is taller than the screen (spacing + pin screens), overlaps the
   one before it with a negative margin, and holds a sticky 100vh wrapper. The wrapper is clipped by a polygon whose
   vertices are CSS variables (--x1, --y1 ...). An enter timeline, scrubbed from "top top" to
   "top + spacing screens, bottom", tweens each vertex with its own duration, delay and ease, so the edge folds and
   bends as it sweeps across (a staggered, crooked wipe rather than a straight line). An exit timeline runs from
   "top + spacing screens, bottom - 50%" for (pin - .5) screens (scale the content down, push layers). When the
   wheel stops inside an enter window, sceneSnap() finishes or rewinds the wipe (progress > threshold goes to the
   end) with a 1.5s power1.inOut scroll, so the page reads as a run of slides.

   Tweening numeric CSS variables, never clip-path strings (see README Lessons).

   const s = foldScene(section, { spacing: 4.5, pin: 2 });
   foldVertices(s.enter, section, [{ v: "--x1", from: "100%", to: "0%", duration: 1, ease: "quad.inOut" }]);
   const stop = sceneSnap(lenis, [{ tl: s.enter, threshold: 0.2 }]); */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type FoldScene = { enter: gsap.core.Timeline; exit: gsap.core.Timeline; kill: () => void };

export function foldScene(
  section: HTMLElement,
  o: { spacing: number; pin: number; enterEnd?: () => string; exitStart?: () => string; exitEnd?: () => string },
): FoldScene {
  gsap.registerPlugin(ScrollTrigger);
  const vh = () => innerHeight;
  const enter = gsap.timeline({
    paused: true,
    scrollTrigger: {
      trigger: section, start: "top top", end: o.enterEnd ?? (() => `top+=${vh() * o.spacing} bottom`),
      scrub: true, invalidateOnRefresh: true,
    },
  });
  const exit = gsap.timeline({
    paused: true,
    scrollTrigger: {
      trigger: section, start: o.exitStart ?? (() => `top+=${vh() * o.spacing} bottom-=50%`),
      end: o.exitEnd ?? (() => `+=${Math.max(0.01, o.pin - 0.5) * 100}%`), scrub: true, invalidateOnRefresh: true,
    },
  });
  return { enter, exit, kill: () => { enter.scrollTrigger?.kill(); exit.scrollTrigger?.kill(); enter.kill(); exit.kill(); } };
}

export type FoldVertex = { v: string; from: string | number; to: string | number; duration: number; delay?: number; ease?: string };

/** Adds one tween per vertex variable at time 0 (plus its delay) of the timeline. */
export function foldVertices(tl: gsap.core.Timeline, target: Element, verts: FoldVertex[]) {
  for (const p of verts) {
    tl.fromTo(target, { [p.v]: p.from }, { [p.v]: p.to, duration: p.duration, delay: p.delay ?? 0, ease: p.ease ?? "quad.inOut", immediateRender: true }, 0);
  }
  return tl;
}

type LenisLike = {
  on: (e: "scroll", cb: (l: { velocity: number; scroll: number }) => void) => void;
  off?: (e: "scroll", cb: (l: { velocity: number; scroll: number }) => void) => void;
  scrollTo: (t: number, o?: { duration?: number; easing?: (t: number) => number; lock?: boolean; force?: boolean; onComplete?: () => void }) => void;
  scroll: number;
};

export type SnapZone = {
  tl?: gsap.core.Timeline;              // snap inside this timeline's ScrollTrigger range
  range?: () => [number, number];        // or an explicit range
  threshold?: number;                    // progress above which it goes to the end (default .2)
  forwardOnly?: boolean;                 // below the threshold, stay instead of rewinding (the hero)
  points?: () => number[];               // or snap to the nearest of these scroll positions inside the range
  duration?: number;                     // default 1.5
};

const power1InOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** Finish or rewind a wipe when scrolling stops inside one. Returns a cleanup. */
export function sceneSnap(lenis: LenisLike | null, zones: SnapZone[], o: { idle?: number; enabled?: () => boolean } = {}) {
  let timer = 0, auto = false;
  const go = (y: number, d: number) => {
    auto = true;
    const done = () => { auto = false; };
    if (lenis) lenis.scrollTo(y, { duration: d, easing: power1InOut, lock: true, force: true, onComplete: done });
    else { scrollTo({ top: y, behavior: "smooth" }); setTimeout(done, d * 1000); }
  };
  const check = () => {
    if (auto || (o.enabled && !o.enabled())) return;
    const y = lenis ? lenis.scroll : scrollY;
    for (const z of zones) {
      const r = z.range ? z.range() : z.tl?.scrollTrigger ? [z.tl.scrollTrigger.start, z.tl.scrollTrigger.end] as [number, number] : null;
      if (!r) continue;
      const [a, b] = r;
      if (y <= a + 2 || y >= b - 2) continue;
      if (z.points) {
        const pts = z.points();
        if (!pts.length) continue;
        const t = pts.reduce((m, p) => (Math.abs(p - y) < Math.abs(m - y) ? p : m), pts[0]);
        if (Math.abs(t - y) > 2) go(t, z.duration ?? Math.min(0.5, Math.max(0.25, Math.abs(t - y) / 600)));
        return;
      }
      const p = (y - a) / (b - a);
      const th = z.threshold ?? 0.2;
      if (p > th) go(b, z.duration ?? 1.5);
      else if (!z.forwardOnly) go(a, z.duration ?? 1.5);
      return;
    }
  };
  const onScroll = () => { clearTimeout(timer); timer = window.setTimeout(check, o.idle ?? 160); };
  if (lenis) lenis.on("scroll", onScroll); else addEventListener("scroll", onScroll, { passive: true });
  return () => { clearTimeout(timer); if (lenis) lenis.off?.("scroll", onScroll); else removeEventListener("scroll", onScroll); };
}
