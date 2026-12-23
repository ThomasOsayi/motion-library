/* Pattern: path-trail (see PATTERNS.md). Needs gsap (for the helpers only).
   Samples an invisible SVG path into layout pixels so DOM items (photos, colour blocks) can ride it with the
   scroll: an item finds the nearest point of the path to where it sits, then slides along the curve from there
   while it shrinks and fades (scattering a hero collage), and new items can enter "out of" the path along its
   tangent and keep drifting that way. The path's viewBox is stretched over its <svg> box, so the curve keeps its
   shape relative to the stage at any size.

   <div class="stage">  <!-- position: relative -->
     <img class="ph" style="position:absolute; left:20%; top:30%"> ...
     <svg viewBox="0 0 1405 698" preserveAspectRatio="none" style="position:absolute; inset:0; opacity:0"><path d="..."/></svg>
   </div>
   const s = pathSampler(svg, path);              // positions relative to svg.parentElement
   const tl = gsap.timeline({ scrollTrigger: { trigger: stage, start: "top top", end: "+=150%", scrub: .1 } });
   rideAlong(tl, el, s, { at: 0.2 * i, span: 0.12 }); // slide along from the closest point, shrink, fade
   enterAlong(tl, el, s.tangent(0.8), { at: 2 });   // pop in from behind, moving along the tangent
*/

import gsap from "gsap";

export type Pt = { x: number; y: number };
export type PathSampler = {
  /** point at t (0..1) in px, relative to the svg's parent element */
  at(t: number): Pt;
  /** t of the sampled point nearest to (x, y), searched within [from, to] */
  closestT(x: number, y: number, from?: number, to?: number): number;
  /** unit direction of the path at t */
  tangent(t: number): Pt;
  /** re-measure (call on resize / ScrollTrigger refresh) */
  refresh(): void;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function pathSampler(svg: SVGSVGElement, path: SVGPathElement, samples = 60): PathSampler {
  let pts: (Pt & { t: number })[] = [];
  const refresh = () => {
    const r = svg.getBoundingClientRect();
    const pr = (svg.parentElement ?? svg).getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const sx = r.width / (vb.width || 1), sy = r.height / (vb.height || 1);
    const L = path.getTotalLength();
    pts = Array.from({ length: samples + 1 }, (_, i) => {
      const t = i / samples;
      const p = path.getPointAtLength(t * L);
      return { x: (p.x - vb.x) * sx + r.left - pr.left, y: (p.y - vb.y) * sy + r.top - pr.top, t };
    });
  };
  const at = (t: number): Pt => {
    const f = clamp01(t) * samples, i = Math.floor(f), j = Math.min(samples, i + 1);
    const a = pts[i], b = pts[j];
    if (!a || !b) return a ?? b ?? { x: 0, y: 0 };
    const k = f - i;
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  };
  refresh();
  return {
    at,
    refresh,
    closestT(x, y, from = 0, to = 1) {
      let best = from, d = Infinity;
      for (let i = Math.ceil(clamp01(from) * samples); i <= Math.floor(clamp01(to) * samples); i++) {
        const p = pts[i]; if (!p) continue;
        const dd = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (dd < d) { d = dd; best = p.t; }
      }
      return best;
    },
    tangent(t) {
      const i = Math.round(clamp01(t) * samples);
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(samples, i + 1)];
      const dx = (b?.x ?? 0) - (a?.x ?? 0), dy = (b?.y ?? 0) - (a?.y ?? 0), l = Math.hypot(dx, dy) || 1;
      return { x: dx / l, y: dy / l };
    },
  };
}

/** Even slots along [0, span] of the path for n items: item i owns [startT, endT]. */
export function pathSlot(i: number, n: number, span = 0.6) {
  const s = span / Math.max(1, n);
  return { startT: i * s, endT: (i + 1) * s };
}

/** Slide `el` along the path from its nearest point by `span`, shrinking to 0 and fading over the last 40%. */
export function rideAlong(tl: gsap.core.Timeline, el: HTMLElement, s: PathSampler,
  o: { at: number; span?: number; duration?: number; ease?: string; searchTo?: number; extra?: HTMLElement[] }) {
  // offsetLeft/Top: measured without any transform the intro may still be applying
  const cx = el.offsetLeft + el.offsetWidth / 2, cy = el.offsetTop + el.offsetHeight / 2;
  const t0 = s.closestT(cx, cy, 0, o.searchTo ?? 0.6);
  const t1 = Math.min(o.searchTo ?? 0.6, t0 + (o.span ?? 0.1));
  const p0 = s.at(t0);
  const st = { p: 0 };
  const targets = [el, ...(o.extra ?? [])];
  tl.to(st, {
    p: 1, duration: o.duration ?? 0.8, ease: o.ease ?? "power2.inOut", immediateRender: false,
    onUpdate() {
      const q = s.at(t0 + (t1 - t0) * st.p);
      gsap.set(targets, { x: q.x - p0.x, y: q.y - p0.y, scale: 1 - st.p, opacity: Math.max(0, 1 - Math.max(0, (st.p - 0.6) / 0.4)) });
    },
  }, o.at);
}

/** Pop `el` in from behind along a direction (unit vector), travelling `dist` px (default 15vw). */
export function enterAlong(tl: gsap.core.Timeline, el: HTMLElement, dir: Pt, o: { at: number; dist?: number; duration?: number }) {
  const d = () => o.dist ?? innerWidth * 0.15;
  tl.set(el, { visibility: "visible" }, o.at);
  tl.fromTo(el, { x: () => -dir.x * d(), y: () => -dir.y * d(), scale: 0, opacity: 0 },
    { x: 0, y: 0, scale: 1, opacity: 1, duration: o.duration ?? 1, ease: "power2.out", immediateRender: false }, o.at);
}
