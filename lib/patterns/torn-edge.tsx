/* Pattern: torn-edge (see PATTERNS.md). No deps beyond React.
   A seeded torn-paper edge: a ragged SVG band where one surface (artwork, a dark section) gives
   way to another (paper). A lighter fibre strip shows just above the tear, like the white core of
   ripped card stock. Same seed = same tear on server and client, so no hydration mismatch.

   <TornEdge seed={3} fill="#dbdbcf" fibre="#fbfbf4" height={120} />
   Put it at the top of the lower section with `position:absolute; bottom:100%` (or `flip` for a bottom edge). */

import type { CSSProperties } from "react";

export type TornOpts = { seed?: number; points?: number; rough?: number; swell?: number; fibre?: number };

function rng(seed: number) {
  let s = (seed * 9301 + 49297) % 233280 || 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

/** Returns the ragged line's points in a 1000 x 100 box (y = 0 top, 100 bottom). */
export function tornPoints(o: TornOpts = {}) {
  const r = rng(o.seed ?? 1), n = o.points ?? 140, rough = o.rough ?? 7, swell = o.swell ?? 26;
  const ph = [r() * 6.28, r() * 6.28, r() * 6.28];
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * 1000;
    const big = Math.sin(x / 160 + ph[0]) * 0.5 + Math.sin(x / 71 + ph[1]) * 0.3 + Math.sin(x / 37 + ph[2]) * 0.2;
    const y = 55 + big * swell * 0.5 + (r() - 0.5) * rough * (r() > 0.85 ? 2.4 : 1);
    pts.push([x, Math.max(4, Math.min(96, y))]);
  }
  return pts;
}

export function tornPath(o: TornOpts = {}, offset = 0) {
  const pts = tornPoints(o);
  return "M0,100 L" + pts.map(([x, y]) => `${x.toFixed(1)},${(y + offset).toFixed(1)}`).join(" L") + " L1000,100 Z";
}

type Props = TornOpts & {
  fill: string;
  fibreColor?: string;
  height?: number | string;
  flip?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function TornEdge({ fill, fibreColor = "#fbfbf4", height = 110, flip, className, style, ...o }: Props) {
  const r = rng((o.seed ?? 1) + 7);
  const fib = o.fibre ?? 5;
  // the fibre strip sits a few units above the paper, with its own finer jitter
  const fpts = tornPoints({ ...o, rough: (o.rough ?? 7) * 1.6 }).map(([x, y]) => [x, y - fib - r() * fib * 1.4] as const);
  const fibrePath = "M0,100 L" + fpts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L") + " L1000,100 Z";
  return (
    <svg
      className={className}
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ display: "block", width: "100%", height, transform: flip ? "scaleY(-1)" : undefined, ...style }}
    >
      <path d={fibrePath} fill={fibreColor} opacity="0.92" />
      <path d={tornPath(o)} fill={fill} />
    </svg>
  );
}
