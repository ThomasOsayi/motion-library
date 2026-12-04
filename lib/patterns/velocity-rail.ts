/* Pattern: velocity-rail (see PATTERNS.md). Needs gsap (ticker only).
   Endless logo / pill rail that idles at a slow speed and speeds up with scroll velocity; the rail
   also flips direction with the scroll direction, so stacked rails (alternating `direction`) feel
   like gears. The pattern (first child) is cloned to cover the viewport plus one, the offset wraps
   every pattern width. Pauses off screen.

   const kill = velocityRail(railEl, { speed: 0.35, direction: -1, velocity: () => lenis?.velocity ?? 0 });
   Markup: <div class="rail" style="overflow:hidden"><div class="track" style="display:flex"><div class="pattern">...items</div></div></div> */

import gsap from "gsap";

export type RailOpts = {
  speed?: number;      // px per frame at 60fps when idle
  direction?: 1 | -1;
  boost?: number;      // how much scroll velocity adds
  velocity?: () => number; // signed scroll velocity source (px / frame); defaults to window scroll delta
};

export function velocityRail(rail: HTMLElement, o: RailOpts = {}) {
  const track = rail.firstElementChild as HTMLElement;
  const pattern = track.firstElementChild as HTMLElement;
  const speed = o.speed ?? 0.35, dir = o.direction ?? 1, boost = o.boost ?? 0.3;
  let x = 0, w = 0, lastY = scrollY, lastDir = 1, on = false;
  const layout = () => {
    track.querySelectorAll("[data-clone]").forEach((c) => c.remove());
    w = pattern.offsetWidth || 1;
    const n = Math.ceil(innerWidth / w) + 1;
    for (let i = 0; i < n; i++) { const c = pattern.cloneNode(true) as HTMLElement; c.setAttribute("data-clone", ""); c.setAttribute("aria-hidden", "true"); track.appendChild(c); }
    x = dir === 1 ? -w : 0;
  };
  layout();
  const tick = (_t: number, dt: number) => {
    let v: number;
    if (o.velocity) v = o.velocity(); else { v = scrollY - lastY; lastY = scrollY; }
    if (Math.abs(v) > 0.3) lastDir = v > 0 ? 1 : -1;
    const k = dt / 16.67;
    x += (speed + Math.abs(v) * boost * speed) * dir * lastDir * k;
    if (x <= -w) x += w; else if (x >= 0) x -= w;
    track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
  };
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; gsap.ticker.add(tick); }
    else if (!e.isIntersecting && on) { on = false; gsap.ticker.remove(tick); }
  });
  io.observe(rail);
  let rw = innerWidth;
  const onR = () => { if (innerWidth !== rw) { rw = innerWidth; layout(); } };
  window.addEventListener("resize", onR);
  return () => { io.disconnect(); gsap.ticker.remove(tick); window.removeEventListener("resize", onR); };
}
