/* Pattern: radial-marquee (see PATTERNS.md). Needs gsap.
   Cards spaced evenly around a huge wheel whose top arc rises over the fold, turning slowly forever like
   a carousel seen edge on. Each card sits on the rim (translated up by the radius, rotated by its slot)
   and the wheel rotates as one transform, so it costs one style write per frame. Scroll speed can be
   added as a kick (wheel spins faster, then eases back), and it only runs while on screen.

   const m = makeRadialMarquee(wheel, cards, { period: 90, radius: () => wheel.offsetWidth * 0.43 });
   m.kick(lenis.velocity); m.intro(-45, 2); m.layout() on resize; m.kill()

   wheel: square element (aspect-ratio 1) centred on the circle, cards: its children (absolute, centred). */

import gsap from "gsap";

export type RadialOpts = {
  period?: number;                 // seconds per full turn (default 90)
  direction?: 1 | -1;              // -1 = counter clockwise (default)
  radius?: () => number;           // px from centre to card centre (default 43% of wheel width)
  kickScale?: number;              // degrees per second added per unit of kick (default 0.6)
  maxKick?: number;                // cap on extra deg/s (default 40)
};

export function makeRadialMarquee(wheel: HTMLElement, cards: HTMLElement[], o: RadialOpts = {}) {
  const period = o.period ?? 90, dir = o.direction ?? -1;
  const base = 360 / period;
  let angle = 0, extra = 0, offset = 0, visible = true, alive = true;
  const N = cards.length;
  function layout() {
    const r = o.radius ? o.radius() : wheel.offsetWidth * 0.43;
    cards.forEach((c, i) => {
      c.style.position = "absolute";
      c.style.left = "50%";
      c.style.top = "50%";
      c.style.transform = `translate(-50%, -50%) rotate(${(i * 360) / N}deg) translateY(${-r}px)`;
    });
  }
  const set = gsap.quickSetter(wheel, "rotation", "deg");
  const tick = (_t: number, dt: number) => {
    if (!alive || !visible) return;
    const s = dt / 1000;
    angle += dir * (base + extra) * s;
    extra += (0 - extra) * Math.min(1, s * 2.2);
    set(angle + offset);
  };
  gsap.ticker.add(tick);
  const io = new IntersectionObserver((e) => { visible = e[0]?.isIntersecting ?? true; }, { threshold: 0 });
  io.observe(wheel);
  layout();
  set(0);
  return {
    layout,
    kick(v: number) { extra = Math.max(-(o.maxKick ?? 40), Math.min(o.maxKick ?? 40, extra + Math.abs(v) * (o.kickScale ?? 0.6))); },
    /** wheel starts `from` degrees away and settles over `duration` (expo out) */
    intro(from = -45, duration = 2, delay = 0) {
      const st = { v: from };
      offset = from;
      return gsap.to(st, { v: 0, duration, delay, ease: "expo.out", onUpdate: () => { offset = st.v; } });
    },
    get angle() { return angle; },
    kill() { alive = false; gsap.ticker.remove(tick); io.disconnect(); },
  };
}
