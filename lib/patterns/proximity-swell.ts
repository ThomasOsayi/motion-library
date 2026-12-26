/* Pattern: proximity-swell (see PATTERNS.md). Needs gsap.
   A field of scattered photos that answers the cursor two ways at once: every photo swells a little
   the closer the pointer gets (scale = 1 + e^(-distance / radius) x (max - 1), eased with quickTo), and
   the whole field leans a fraction of the pointer's offset from the viewport centre (a soft magnet,
   x / y = offset x strength, 1s power3.out). Centres are re-measured on resize and scroll. Fine pointers
   at or above `minWidth` only; on touch it does nothing.

   const kill = proximitySwell(wrapper, wrapper.querySelectorAll(".photo"), { radius: 500, max: 1.05 });
   extra magnets (e.g. a glow behind a CTA): proximitySwell(null, [], { magnets: [glowEl] }) */

import gsap from "gsap";

export type ProximitySwellOpts = {
  /** distance (px) over which the swell falls off, default 500 */ radius?: number;
  /** scale at zero distance, default 1.05 */ max?: number;
  /** swell tween, default .6s power3.out */ duration?: number; ease?: string;
  /** magnet strength as a fraction of the pointer offset, default .01 (0 = off) */ strength?: number;
  /** extra elements that lean with the magnet */ magnets?: HTMLElement[];
  /** narrowest viewport that runs it, default 1024 */ minWidth?: number;
};

export function proximitySwell(wrapper: HTMLElement | null, photos: ArrayLike<HTMLElement>, o: ProximitySwellOpts = {}) {
  if (typeof window === "undefined" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const radius = o.radius ?? 500, max = o.max ?? 1.05, strength = o.strength ?? 0.01, minW = o.minWidth ?? 1024;
  const els = Array.from(photos);
  const items = els.map((el) => ({
    el,
    sx: gsap.quickTo(el, "scaleX", { duration: o.duration ?? 0.6, ease: o.ease ?? "power3.out" }),
    sy: gsap.quickTo(el, "scaleY", { duration: o.duration ?? 0.6, ease: o.ease ?? "power3.out" }),
    cx: 0, cy: 0,
  }));
  const magnets = [...(wrapper ? [wrapper] : []), ...(o.magnets ?? [])];
  const measure = () => items.forEach((it) => { const r = it.el.getBoundingClientRect(); it.cx = r.left + r.width / 2; it.cy = r.top + r.height / 2; });
  let px = 0, py = 0, queued = false;
  const frame = () => {
    queued = false;
    items.forEach((it) => { const d = Math.hypot(px - it.cx, py - it.cy); const s = 1 + Math.exp(-d / radius) * (max - 1); it.sx(s); it.sy(s); });
  };
  const onMove = (e: PointerEvent) => {
    if (innerWidth < minW) return;
    px = e.clientX; py = e.clientY;
    if (!queued) { queued = true; requestAnimationFrame(frame); }
    if (strength) {
      const dx = (px - innerWidth / 2) * strength, dy = (py - innerHeight / 2) * strength;
      magnets.forEach((m) => gsap.to(m, { x: dx, y: dy, duration: 1, ease: "power3.out", overwrite: "auto" }));
    }
  };
  measure();
  addEventListener("pointermove", onMove, { passive: true });
  addEventListener("resize", measure);
  addEventListener("scroll", measure, { passive: true });
  return () => {
    removeEventListener("pointermove", onMove);
    removeEventListener("resize", measure);
    removeEventListener("scroll", measure);
    gsap.killTweensOf([...els, ...magnets]);
  };
}
