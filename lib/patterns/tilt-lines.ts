/* Pattern: tilt-lines (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Big display lines that swing through 3D space as they cross the viewport: each line rises from
   below, fades in, and turns slowly around Y, Z and X from one side to the other while it travels,
   so a stacked headline looks like it is printed on a card being tilted past the camera.

   Every line is driven by its own progress p (0 when the line's top meets the viewport bottom,
   1 when its bottom leaves the viewport top). Values are plain linear maps of p:
     rise:    y from `rise` px to 0 over [0, riseEnd]
     fade:    opacity 0 to 1 over [0, fadeEnd]
     drift:   x from -drift to +drift px over [0, 1]
     turn:    rotateY -ry..+ry, rotateZ -rz..+rz, rotateX +rx..-rx over [0, 1]
   Give a line `data-tilt="-1"` to mirror its swing, `data-tilt="0"` to keep it upright.
   Put `perspective` on the parent. Phones (below `minWidth`) get a one-shot rise instead.
   Returns a cleanup function. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type TiltOpts = {
  rise?: number; riseEnd?: number; fadeEnd?: number;
  drift?: number; ry?: number; rz?: number; rx?: number;
  start?: string; end?: string;
  minWidth?: number; // below this width use the one-shot reveal (default 821)
  onProgress?: (p: number, el: HTMLElement, i: number) => void;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const c01 = (v: number) => Math.max(0, Math.min(1, v));

export function tiltAt(el: HTMLElement, p: number, o: TiltOpts = {}) {
  const k = el.dataset.tilt !== undefined ? +el.dataset.tilt : 1;
  const rise = o.rise ?? 300, drift = o.drift ?? 50, ry = o.ry ?? 40, rz = o.rz ?? 10, rx = o.rx ?? 15;
  const y = lerp(rise, 0, c01(p / (o.riseEnd ?? 0.45)));
  const x = lerp(-drift, drift, p) * k, Y = lerp(-ry, ry, p) * k, Z = lerp(-rz, rz, p) * k, X = lerp(rx, -rx, p) * k;
  el.style.opacity = String(c01(p / (o.fadeEnd ?? 0.4)));
  el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${Y.toFixed(2)}deg) rotateZ(${Z.toFixed(2)}deg) rotateX(${X.toFixed(2)}deg)`;
}

export function attachTiltLines(lines: HTMLElement[], o: TiltOpts = {}) {
  const sts: ScrollTrigger[] = [];
  const tws: gsap.core.Tween[] = [];
  const mm = gsap.matchMedia();
  const min = o.minWidth ?? 821;
  mm.add({ d: `(min-width: ${min}px)`, m: `(max-width: ${min - 1}px)` }, (ctx) => {
    const d = ctx.conditions!.d;
    lines.forEach((el, i) => {
      if (d) {
        sts.push(ScrollTrigger.create({
          trigger: el, start: o.start ?? "top bottom", end: o.end ?? "bottom top",
          onUpdate: (s) => { tiltAt(el, s.progress, o); o.onProgress?.(s.progress, el, i); },
          onRefresh: (s) => { tiltAt(el, s.progress, o); o.onProgress?.(s.progress, el, i); },
        }));
      } else {
        gsap.set(el, { opacity: 0, y: 60, rotateX: -35, transformOrigin: "50% 100%" });
        sts.push(ScrollTrigger.create({
          trigger: el, start: "top 88%", once: true,
          onEnter: () => { tws.push(gsap.to(el, { opacity: 1, y: 0, rotateX: 0, duration: 1, ease: "expo.out", delay: i * 0.06 })); o.onProgress?.(1, el, i); },
        }));
      }
    });
    return () => { sts.splice(0).forEach((s) => s.kill()); tws.splice(0).forEach((t) => t.kill()); lines.forEach((l) => { l.style.transform = ""; l.style.opacity = ""; }); };
  });
  return () => mm.revert();
}
