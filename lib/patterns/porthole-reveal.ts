/* Pattern: porthole-reveal (see PATTERNS.md). Needs gsap.
   A circular window that follows the pointer and cuts through a light cover layer to a dark product layer
   underneath (the dark layer is clipped with circle() written every frame, never tweened as a string).
   Radius = base x entrance + speed swell + breath: the pointer is chased with quickTo (.62s power2.out),
   pointer speed swells the radius up to +130px (.3s power2.out) and it settles back 300ms after the pointer
   stops (1.1s power2.out); a 9px breath yoyos every 2.2s (sine.inOut). A soft ring 2.7x the base radius
   rides the window and fades as the window grows. Drive `state.boost` from a scrubbed timeline to open the
   window past the corners (1.2 x the screen diagonal covers everything).

   const ph = portholeReveal({ layer: darkEl, ring: ringEl, radius: 170 });
   ph.enter(1.2, .15);                     // entrance 0 -> 1, power2.inOut
   tl.to(ph.state, { boost: () => 1.2 * Math.hypot(innerWidth, innerHeight), ease: "power2.in" }, 0);
   ph.onFrame = (s) => { ... }             // pointer-driven extras (product lean, parallax)
   ph.destroy();

   Fine pointers only: on touch the caller shows the dark layer without the window. */

import gsap from "gsap";

export type PortholeState = { x: number; y: number; entrance: number; swell: number; breath: number; boost: number; hasPointer: boolean; radius: number };
export type PortholeOpts = {
  layer: HTMLElement;
  ring?: HTMLElement | null;
  radius?: number;
  follow?: number;
  breath?: number;
  breathDuration?: number;
  swellMax?: number;
  /** resting point as fractions of the viewport */
  home?: [number, number];
};

export function portholeReveal(o: PortholeOpts) {
  const R = o.radius ?? 170, swellMax = o.swellMax ?? 130;
  const home = o.home ?? [0.5, 0.48];
  const s: PortholeState = { x: innerWidth * home[0], y: innerHeight * home[1], entrance: 0, swell: 0, breath: 0, boost: 0, hasPointer: false, radius: 0 };
  const qx = gsap.quickTo(s, "x", { duration: o.follow ?? 0.62, ease: "power2.out" });
  const qy = gsap.quickTo(s, "y", { duration: o.follow ?? 0.62, ease: "power2.out" });
  const breathTw = gsap.to(s, { breath: o.breath ?? 9, duration: o.breathDuration ?? 2.2, yoyo: true, repeat: -1, ease: "sine.inOut" });
  const settle = gsap.delayedCall(0.3, () => { gsap.to(s, { swell: 0, duration: 1.1, ease: "power2.out", overwrite: "auto" }); }).pause();
  let lx = 0, ly = 0, lt = 0;
  const api = {
    state: s,
    onFrame: null as null | ((s: PortholeState) => void),
    onMove: null as null | ((e: PointerEvent) => void),
    /** send the window back to its resting point (e.g. when the scroll takes over) */
    home() { s.hasPointer = false; qx(innerWidth * home[0]); qy(innerHeight * home[1]); },
    enter(duration = 1.2, delay = 0.15) { return gsap.to(s, { entrance: 1, duration, delay, ease: "power2.inOut" }); },
    destroy() {
      removeEventListener("pointermove", move); gsap.ticker.remove(frame);
      breathTw.kill(); settle.kill(); gsap.killTweensOf(s);
    },
  };
  const move = (e: PointerEvent) => {
    const now = performance.now();
    if (!s.hasPointer) { s.hasPointer = true; lx = e.clientX; ly = e.clientY; lt = now; }
    qx(e.clientX); qy(e.clientY);
    const dt = Math.max(now - lt, 1);
    const sw = Math.min(swellMax, ((Math.hypot(e.clientX - lx, e.clientY - ly) / dt) * 1000 / 2200) * swellMax);
    if (sw > s.swell + 1) gsap.to(s, { swell: sw, duration: 0.3, ease: "power2.out", overwrite: "auto" });
    settle.restart(true);
    lx = e.clientX; ly = e.clientY; lt = now;
    api.onMove?.(e);
  };
  const frame = () => {
    api.onFrame?.(s);
    const r = Math.max(0, R * s.entrance + s.swell + s.breath * s.entrance + s.boost);
    s.radius = r;
    o.layer.style.clipPath = `circle(${r.toFixed(1)}px at ${s.x.toFixed(1)}px ${s.y.toFixed(1)}px)`;
    if (o.ring) {
      const op = s.entrance * Math.max(0, Math.min(1, 1 - s.boost / 240));
      o.ring.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%) scale(${(r / R).toFixed(3)})`;
      o.ring.style.opacity = op.toFixed(3);
    }
  };
  addEventListener("pointermove", move, { passive: true });
  gsap.ticker.add(frame);
  return api;
}
export type Porthole = ReturnType<typeof portholeReveal>;
