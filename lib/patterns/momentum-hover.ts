/* Pattern: ui-momentum-hover (see PATTERNS.md). No dependencies.
   Stickers, labels or badges that get knocked by the pointer: when the mouse enters an element its target is thrown
   with the pointer's velocity (x/y = velocity x 25, clamped to +-1080 px/s) and spun by the torque of where it was hit
   (offset from the centre crossed with the velocity, / lever length x 15, clamped to +-60 deg/s), then a damped spring
   pulls it home. A slow brush barely moves it, a fast swipe flings it and it wobbles back. Same feel as GSAP's
   InertiaPlugin with end: 0 and resistance 160, written as a tiny spring so it needs no plugin.
   Fine pointers only; reduced motion turns it off.

   const kill = momentumHover(section, { item: "[data-mh]", target: "[data-mh-target]" });
   Writes `translate` and `rotate` (individual properties), so a CSS `transform` on the same node is left alone. */

export type MomentumOpts = {
  item?: string;        // hover zones (default [data-mh])
  target?: string;      // what moves inside each zone (default: the zone)
  xy?: number;          // velocity multiplier (default 25)
  spin?: number;        // torque multiplier (default 15)
  stiffness?: number;   // spring (default 60)
  damping?: number;     // (default 9)
};

export function momentumHover(root: HTMLElement, o: MomentumOpts = {}) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
  let px = 0, py = 0, vx = 0, vy = 0, last = performance.now();
  const onMove = (e: PointerEvent) => {
    const now = performance.now();
    const dt = Math.max(8, now - last) / 16.7; // per-frame units like the original
    vx = (e.clientX - px) / dt; vy = (e.clientY - py) / dt;
    px = e.clientX; py = e.clientY; last = now;
  };
  root.addEventListener("pointermove", onMove);
  type S = { el: HTMLElement; x: number; y: number; r: number; vx: number; vy: number; vr: number };
  const live = new Set<S>();
  let raf = 0;
  const K = o.stiffness ?? 60, D = o.damping ?? 9;
  const tick = (t0: number) => {
    let prev = t0;
    const step = (t: number) => {
      const dt = Math.min(0.033, (t - prev) / 1000); prev = t;
      live.forEach((s) => {
        s.vx += (-K * s.x - D * s.vx) * dt; s.x += s.vx * dt;
        s.vy += (-K * s.y - D * s.vy) * dt; s.y += s.vy * dt;
        s.vr += (-K * s.r - D * s.vr) * dt; s.r += s.vr * dt;
        s.el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        s.el.style.rotate = `${s.r.toFixed(2)}deg`;
        if (Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.r) < 0.05 && Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.vr) < 0.5) {
          s.el.style.translate = ""; s.el.style.rotate = ""; live.delete(s);
        }
      });
      raf = live.size ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  };
  const states = new Map<HTMLElement, S>();
  const offs: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>(o.item ?? "[data-mh]").forEach((zone) => {
    const el = (o.target && zone.querySelector<HTMLElement>(o.target)) || zone;
    const enter = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const ox = e.clientX - (b.left + b.width / 2), oy = e.clientY - (b.top + b.height / 2);
      const torque = (ox * vy - oy * vx) / (Math.hypot(ox, oy) || 1);
      let s = states.get(el);
      if (!s) { s = { el, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0 }; states.set(el, s); }
      s.vx += clamp(vx * (o.xy ?? 25), 1080) * 0.35;
      s.vy += clamp(vy * (o.xy ?? 25), 1080) * 0.35;
      s.vr += clamp(torque * (o.spin ?? 15), 60) * 2.2;
      live.add(s);
      if (!raf) tick(performance.now());
    };
    zone.addEventListener("pointerenter", enter);
    offs.push(() => zone.removeEventListener("pointerenter", enter));
  });
  return () => {
    cancelAnimationFrame(raf);
    root.removeEventListener("pointermove", onMove);
    offs.forEach((f) => f());
    states.forEach((s) => { s.el.style.translate = ""; s.el.style.rotate = ""; });
  };
}
