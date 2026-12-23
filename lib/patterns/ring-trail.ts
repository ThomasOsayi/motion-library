/* Pattern: ring-trail (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A pinned ring of photos and colour blocks around a centred heading. Items are placed at seeded, evenly
   spaced random angles on a circle (radius .42 of the ring box); as you scroll each one grows in from a point
   a little behind its slot (angle - .3 rad), the whole ring turns half a turn while every item counter-turns
   so photos stay upright, and at the end all items fly out to twice the radius, swelling to 1.4 and fading.

   <section class="trail">                       <!-- the trigger; pinned for `length` -->
     <div class="trail-inner" style="height:100vh; display:grid; place-items:center">
       <h2>...</h2>
       <div class="ring" style="position:relative; aspect-ratio:1; height:min(90vh,130vw)">
         <div class="ring-item" style="position:absolute; left:0; top:0; width:7%">...</div> ...
       </div>
     </div>
   </section>
   const kill = ringTrail({ section, pin: inner, ring, items, length: "+=300%" });
   Reduced motion: items are set on the ring at once, no pin. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type RingTrailOpts = {
  section: HTMLElement;
  /** element pinned while the ring plays (usually a 100vh inner box) */
  pin: HTMLElement;
  ring: HTMLElement;
  items: HTMLElement[];
  /** scroll length of the pin, ScrollTrigger end syntax */
  length?: string;
  /** fraction of min(ring width, height) */
  radius?: number;
  /** degrees the ring turns */
  spin?: number;
  seed?: number;
  /** called with the ring's rotation while it turns (e.g. to swap a header colour past 180) */
  onSpin?: (deg: number) => void;
  /** called with the pin progress 0..1 (e.g. to swap the centred text) */
  onProgress?: (p: number) => void;
  reduced?: boolean;
};

/** seeded, sorted angles in [0, 2pi) with a minimum gap, pushed apart over three passes */
export function ringAngles(n: number, seed = 1, minGap = (Math.PI * 2) / n * 0.55) {
  const rnd = (i: number) => { const t = 1e4 * Math.sin(seed * 97 + i * 13.37); return t - Math.floor(t); };
  const a = Array.from({ length: n }, (_, i) => ((i + rnd(i) * 0.8) / n) * Math.PI * 2).sort((x, y) => x - y);
  for (let pass = 0; pass < 3; pass++)
    for (let i = 0; i < n - 1; i++) {
      const d = a[i + 1] - a[i];
      if (d < minGap) { const k = (minGap - d) / 2; a[i] -= k; a[i + 1] += k; }
    }
  return a;
}

export function ringTrail(o: RingTrailOpts) {
  const { ring, items } = o;
  const n = items.length;
  const angles = ringAngles(n, o.seed ?? 1);
  const geo = () => {
    const w = ring.offsetWidth, h = ring.offsetHeight;
    return { cx: w / 2, cy: h / 2, r: (o.radius ?? 0.42) * Math.min(w, h) };
  };
  const pos = (el: HTMLElement, a: number, k = 1) => {
    const { cx, cy, r } = geo();
    return { x: cx + Math.cos(a) * r * k - el.offsetWidth / 2, y: cy + Math.sin(a) * r * k - el.offsetHeight / 2 };
  };

  if (o.reduced) {
    items.forEach((el, i) => gsap.set(el, { ...pos(el, angles[i]), opacity: 1, scale: 1 }));
    return () => {};
  }

  const spin = o.spin ?? 180;
  const turn = 0.5 * n + 1;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: o.section, start: "top top", end: o.length ?? "+=300%", pin: o.pin, scrub: 0.1, invalidateOnRefresh: true,
      onUpdate: (s) => o.onProgress?.(s.progress),
    },
  });
  items.forEach((el, i) => {
    const a = angles[i];
    tl.set(el, { x: () => pos(el, a - 0.3).x, y: () => pos(el, a - 0.3).y, scale: 0, opacity: 0, rotation: 0, zIndex: n - i }, 0);
    tl.to(el, { x: () => pos(el, a).x, y: () => pos(el, a).y, scale: 1, opacity: 1, duration: 1, ease: "power2.out" }, 0.5 * i);
    tl.to(el, { rotation: -spin, duration: turn, ease: "power1.out" }, 0);
  });
  tl.to(ring, {
    rotation: spin, duration: turn, ease: "power1.out",
    onUpdate: () => o.onSpin?.(Number(gsap.getProperty(ring, "rotation"))),
  }, 0);
  items.forEach((el, i) => {
    tl.to(el, { x: () => pos(el, angles[i], 2).x, y: () => pos(el, angles[i], 2).y, scale: 1.4, opacity: 0, duration: 2, ease: "power2.in" }, turn);
  });
  return () => { tl.scrollTrigger?.kill(); tl.kill(); };
}
