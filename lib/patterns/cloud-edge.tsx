/* Pattern: cloud-edge (see PATTERNS.md). No dependencies.
   Soft, lumpy section edges drawn as one SVG path from a seeded row of rounded bumps, so a coloured section
   rises out of the page like a hill of clouds (top) or melts back into the next colour (bottom). Bumps are
   cubic arcs of varying width and height with a taller dome near the middle; the path is generated, so every
   section can get its own silhouette from a seed. Put it absolutely at the section's edge with a negative
   offset of its own height and fill it with the section colour.

   <section style="position:relative;background:#b4cdf0">
     <CloudEdge fill="#b4cdf0" seed={3} style={{ position:"absolute", left:0, bottom:"100%", width:"100%", height:"18vw" }} />
   </section>  // edge="bottom" flips it to sit at the foot, filled with the next section's colour */

import type { CSSProperties } from "react";

function rng(seed: number) { let s = seed * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }

export function cloudPath(seed = 1, bumps = 7, w = 1366, h = 260, dome = 0.55) {
  const r = rng(seed);
  const widths = Array.from({ length: bumps }, () => 0.6 + r() * 0.8);
  const sum = widths.reduce((a, b) => a + b, 0);
  let x = 0, d = `M0 ${h} L0 ${h * (0.55 + r() * 0.2)}`;
  widths.forEach((wi, i) => {
    const bw = (wi / sum) * w;
    const mid = Math.abs((x + bw / 2) / w - 0.5);
    const peak = h * (1 - Math.max(0.18, (1 - mid * 1.6) * (dome + r() * 0.35))) - h * 0.1;
    const endY = i === bumps - 1 ? h * (0.5 + r() * 0.2) : h * (0.42 + r() * 0.3);
    d += ` C${(x + bw * 0.05).toFixed(1)} ${peak.toFixed(1)} ${(x + bw * 0.95).toFixed(1)} ${peak.toFixed(1)} ${(x + bw).toFixed(1)} ${endY.toFixed(1)}`;
    x += bw;
  });
  return `${d} L${w} ${h} Z`;
}

export function CloudEdge({ fill, seed = 1, bumps = 7, edge = "top", dome, className, style }: { fill: string; seed?: number; bumps?: number; edge?: "top" | "bottom"; dome?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={{ display: "block", ...(edge === "bottom" ? { transform: "scaleY(-1)" } : {}), ...style }} viewBox="0 0 1366 260" preserveAspectRatio="none" aria-hidden="true">
      <path d={cloudPath(seed, bumps, 1366, 260, dome)} fill={fill} />
    </svg>
  );
}
