/* Pattern: skew-marquee (see PATTERNS.md). Needs gsap ScrollTrigger (registered by the caller).
   Two stacked name rails that run in opposite directions (one xPercent 0 to -50 over 38s, the other -50 to 0
   over 52s, both linear and endless; each track holds its items twice) and react to scroll speed: the band
   skews against the scroll (-velocity / 420 deg, clamped to +-6deg) and springs back in .9s power2.out, while
   both rails speed up to 1 + |velocity| / 1200 (max 4x) in .4s and ease back to 1x over 1.4s after .4s.

   const kill = skewMarquee(bandEl, [trackA, trackB], { durations: [38, 52] });

   Reduced motion: static rows. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type SkewMarqueeOpts = { durations?: [number, number]; maxSkew?: number; skewDiv?: number; speedDiv?: number; maxSpeed?: number };

export function skewMarquee(band: HTMLElement, tracks: HTMLElement[], o: SkewMarqueeOpts = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const [d1, d2] = o.durations ?? [38, 52];
  const tws = tracks.map((t, i) => (i % 2 === 0
    ? gsap.to(t, { xPercent: -50, duration: i === 0 ? d1 : d2, ease: "none", repeat: -1 })
    : gsap.fromTo(t, { xPercent: -50 }, { xPercent: 0, duration: i === 1 ? d2 : d1, ease: "none", repeat: -1 })));
  const c = { skew: 0 };
  const setSkew = gsap.quickSetter(band, "skewX", "deg");
  const clamp = gsap.utils.clamp(-(o.maxSkew ?? 6), o.maxSkew ?? 6);
  const st = ScrollTrigger.create({
    trigger: band, start: "top bottom", end: "bottom top",
    onUpdate: (s) => {
      const v = s.getVelocity();
      const k = clamp(-(v / (o.skewDiv ?? 420)));
      if (Math.abs(k) > Math.abs(c.skew)) {
        c.skew = k;
        gsap.to(c, { skew: 0, duration: 0.9, ease: "power2.out", overwrite: true, onUpdate: () => setSkew(c.skew) });
      }
      const ts = gsap.utils.clamp(1, o.maxSpeed ?? 4, 1 + Math.abs(v) / (o.speedDiv ?? 1200));
      tws.forEach((tw) => {
        gsap.to(tw, { timeScale: ts, duration: 0.4, ease: "power1.out", overwrite: "auto" });
        gsap.to(tw, { timeScale: 1, duration: 1.4, delay: 0.4, ease: "power1.out" });
      });
    },
  });
  return () => { st.kill(); tws.forEach((t) => t.kill()); gsap.killTweensOf(c); };
}
