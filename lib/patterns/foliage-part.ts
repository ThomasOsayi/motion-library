/* Pattern: foliage-part (see PATTERNS.md). No dependencies.
   A tall section with a sticky full-screen scene closed by two foliage cut-outs (left and right) that part
   sideways as you scroll through it (xPercent 0 -> -50 / +50 over the section's progress), uncovering a
   backdrop; keyframed extras ride the same progress (a badge that fades in late, a sprig that fades and
   returns). Progress = section top at viewport top (0) to section bottom at viewport bottom (1), i.e. the pinned stretch, smoothed
   by a per-frame lerp (Webflow smoothing 50 = .5). A second, shorter window blurs the foliage as the scene
   leaves (`blurFrom` / `blurTo`, 0..1 of the section's in-view progress) so the next section reads over it.

   const kill = foliagePart(section, { left, right, part: 50, keys: [{ el: badge, k: [[0, 0], [.4, 0], [.74, 1]] }] }); */

export type Keys = [number, number][];
export type FoliageOpts = {
  left: HTMLElement; right: HTMLElement; part?: number; smoothing?: number;
  keys?: { el: HTMLElement; k: Keys; prop?: "opacity" | "blur" }[];
  blur?: { els: HTMLElement[]; from: number; to: number; max: number };
  reduced?: boolean;
};

export function keyframe(p: number, k: Keys) {
  if (p <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (p <= k[i][0]) { const [a, va] = k[i - 1], [b, vb] = k[i]; return va + (vb - va) * ((p - a) / (b - a || 1)); }
  }
  return k[k.length - 1][1];
}

export function foliagePart(section: HTMLElement, o: FoliageOpts) {
  if (o.reduced) return () => {};
  const part = o.part ?? 50, k = 1 - (o.smoothing ?? 0.5);
  let p = 0, q = 0, raf = 0, on = false, last = performance.now();
  const loop = (t: number) => {
    const dt = Math.min(64, t - last); last = t;
    const f = 1 - Math.pow(1 - k, dt / 16.67);
    const r = section.getBoundingClientRect(), vh = innerHeight;
    const target = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    const view = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    p += (target - p) * f; q += (view - q) * f;
    o.left.style.transform = `translate3d(${(-part * p).toFixed(2)}%,0,0)`;
    o.right.style.transform = `translate3d(${(part * p).toFixed(2)}%,0,0)`;
    (o.keys || []).forEach(({ el, k: ks, prop }) => {
      const v = keyframe(p, ks);
      if (prop === "blur") el.style.filter = v > 0.05 ? `blur(${v.toFixed(1)}px)` : "";
      else el.style.opacity = v.toFixed(3);
    });
    if (o.blur) {
      const b = Math.min(1, Math.max(0, (q - o.blur.from) / (o.blur.to - o.blur.from))) * o.blur.max;
      o.blur.els.forEach((el) => { el.style.filter = b > 0.1 ? `blur(${b.toFixed(1)}px)` : ""; });
    }
    raf = on ? requestAnimationFrame(loop) : 0;
  };
  const io = new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }, { rootMargin: "200px 0px" });
  io.observe(section);
  return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); };
}
