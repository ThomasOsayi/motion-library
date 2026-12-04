/* Pattern: depth-field (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Objects scattered at different depths around a centred message: each one drifts up at its own speed
   while the section passes (scrubbed), and on fine pointers leans away from the cursor by its depth.
   Far items are smaller and fainter, so a flat page reads as a field with depth. Used for floating
   packs around a quiz prompt and for wildlife photos scattered round a conservation heading.

   const kill = depthField(section, { range: 260, lean: 18 });
   Markup: section > [data-depth="0.2..1"] absolutely positioned items (set left/top in CSS or inline).
   Depth 1 = nearest (largest move). Items keep any transform you give their child, not themselves. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type DepthFieldOpts = { range?: number; lean?: number; fade?: boolean; selector?: string };

export function depthField(section: HTMLElement, o: DepthFieldOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const range = o.range ?? 240, lean = o.lean ?? 16;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const items = [...section.querySelectorAll<HTMLElement>(o.selector ?? "[data-depth]")];
  const kills: (() => void)[] = [];

  items.forEach((el) => {
    const d = +(el.dataset.depth || 0.5);
    if (o.fade !== false) el.style.opacity = String(0.35 + d * 0.65);
  });
  if (RM) return () => {};

  items.forEach((el) => {
    const d = +(el.dataset.depth || 0.5);
    const tw = gsap.fromTo(el, { y: range * d }, {
      y: -range * d, ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
    });
    kills.push(() => { tw.scrollTrigger?.kill(); tw.kill(); });
  });

  if (FINE && lean) {
    const setters = items.map((el) => {
      const inner = (el.firstElementChild as HTMLElement) || el;
      return { d: +(el.dataset.depth || 0.5), x: gsap.quickTo(inner, "x", { duration: 0.9, ease: "power3.out" }), y: gsap.quickTo(inner, "y", { duration: 0.9, ease: "power3.out" }) };
    });
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      setters.forEach((s) => { s.x(-nx * lean * 2 * s.d); s.y(-ny * lean * 2 * s.d); });
    };
    const onLeave = () => setters.forEach((s) => { s.x(0); s.y(0); });
    section.addEventListener("pointermove", onMove); section.addEventListener("pointerleave", onLeave);
    kills.push(() => { section.removeEventListener("pointermove", onMove); section.removeEventListener("pointerleave", onLeave); });
  }
  return () => kills.forEach((k) => k());
}
