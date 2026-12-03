/* Pattern: rotating-badge (see PATTERNS.md). Needs gsap (ticker + a short tween).
   A circular text badge (SVG text on a circle) around a centre mark. The ring idles at `base` deg/s and
   reacts to scrolling: speed jumps to base + k * |velocity| in the scroll direction, then eases back to
   the idle speed (keeping the last direction) about 100 ms after scrolling stops.
   Feed it velocity from Lenis (`lenis.on("scroll", e => spin.kick(e.velocity))`) or from window scroll
   deltas on touch devices (`spin.kick(dy)`). Only the ring rotates; the mark stays upright. */

import gsap from "gsap";
import type { ReactNode } from "react";

type BadgeProps = { text: string; id: string; className?: string; children?: ReactNode; fontSize?: number; spacing?: number };

export function RotatingBadge({ text, id, className, children, fontSize = 9.5, spacing = 0.32 }: BadgeProps) {
  return (
    <div className={className} style={{ position: "relative", aspectRatio: "1" }}>
      <svg data-badge-ring viewBox="0 0 120 120" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} aria-hidden="true">
        <path id={id} d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" fill="none" />
        <text fontSize={fontSize} letterSpacing={`${spacing}em`} fill="currentColor" style={{ textTransform: "uppercase" }}>
          <textPath href={`#${id}`} textLength={2 * Math.PI * 47 - 4} lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div style={{ position: "absolute", inset: "30%", display: "grid", placeItems: "center" }}>{children}</div>
    </div>
  );
}

export function attachSpin(ring: Element, o: { base?: number; k?: number; rest?: number } = {}) {
  const base = o.base ?? 30, k = o.k ?? 10, rest = o.rest ?? 1.2;
  const sp = { v: base };
  let angle = 0, dir = 1, t = 0, armed = false;
  const tick = (_: number, dt: number) => {
    angle += sp.v * (Math.min(dt, 100) / 1000);
    gsap.set(ring, { rotation: angle, transformOrigin: "50% 50%" });
  };
  gsap.ticker.add(tick);
  return {
    /** call with the current scroll velocity (px per frame or similar); ignored until the user scrolls */
    kick(v: number) {
      if (!armed) { if (v === 0) return; armed = true; }
      if (v !== 0) dir = v > 0 ? 1 : -1;
      gsap.to(sp, { v: dir * (base + k * Math.abs(v)), duration: 0.3, ease: "power2.out", overwrite: true });
      clearTimeout(t);
      t = window.setTimeout(() => gsap.to(sp, { v: base * dir, duration: rest, ease: "power2.out" }), 100);
    },
    kill() { gsap.ticker.remove(tick); clearTimeout(t); gsap.killTweensOf(sp); },
  };
}
