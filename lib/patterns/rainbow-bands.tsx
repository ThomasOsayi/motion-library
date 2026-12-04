/* Pattern: rainbow-bands (see PATTERNS.md). No dependencies (pair drawBands with any timeline).
   Retro 70s rainbow stripes drawn as parallel stroked paths: every band is a dark stroke under a
   slightly narrower colour stroke, so neighbours share a clean outline. Shapes: "turn" (comes down,
   turns a quarter circle and leaves sideways, like a corner rainbow) and "straight" (vertical
   stripes). Every path has pathLength=1, so drawBands() can draw or undraw the bands from either
   end with a stagger, driven by a scrubbed progress value or a tween.

   <RainbowBands shape="turn" colors={["#f489a3", "#f0bb0d", "#f3a20f", "#f97028"]} className="rb" />
   drawBands(svg, 0.4, { from: "start", stagger: 0.075, dur: 0.75 }); */

import type { CSSProperties } from "react";

export type RainbowShape = "turn" | "straight";

export type RainbowProps = {
  shape?: RainbowShape;
  colors: string[];
  /** band width in viewBox units */ band?: number;
  /** outline width in viewBox units */ outline?: number;
  outlineColor?: string;
  /** straight: band length. turn: length of the vertical run before the bend */ length?: number;
  /** turn: radius of the innermost band's inner edge */ radius?: number;
  /** turn: how far the bands run on after the bend */ tail?: number;
  /** preserveAspectRatio; "none" lets straight bands stretch to any length without changing width */ fit?: string;
  className?: string;
  style?: CSSProperties;
};

function paths(p: RainbowProps) {
  const n = p.colors.length, b = p.band ?? 44, L = p.length ?? 360;
  const out: string[] = [];
  if ((p.shape ?? "turn") === "straight") {
    for (let i = 0; i < n; i++) { const x = i * b + b / 2; out.push(`M${x} 0V${L}`); }
    return { d: out, w: n * b, h: L };
  }
  const ri = p.radius ?? 20, tail = p.tail ?? 90;
  const cx = n * b + ri, cy = L;
  for (let i = 0; i < n; i++) {
    const x = i * b + b / 2, r = cx - x;
    out.push(`M${x} 0V${cy}A${r} ${r} 0 0 0 ${cx} ${cy + r}H${cx + tail}`);
  }
  return { d: out, w: cx + tail, h: cy + (cx - b / 2) };
}

export function RainbowBands(p: RainbowProps) {
  const { d, w, h } = paths(p);
  const b = p.band ?? 44, o = p.outline ?? 3, oc = p.outlineColor ?? "#121212";
  const common = { fill: "none", strokeLinecap: "butt" as const, pathLength: 1, strokeDasharray: "1 1" };
  return (
    <svg className={p.className} style={p.style} viewBox={`${-o / 2} 0 ${w + o} ${h}`} preserveAspectRatio={p.fit ?? "xMinYMin meet"} aria-hidden="true" data-rainbow={p.colors.length}>
      <g>{d.map((dd, i) => <path key={i} d={dd} stroke={oc} strokeWidth={b + o} {...common} />)}</g>
      <g>{d.map((dd, i) => <path key={i} d={dd} stroke={p.colors[i]} strokeWidth={b - o} {...common} />)}</g>
    </svg>
  );
}

export type DrawOpts = {
  /** "start": bands grow from their start. "end": the visible part is anchored at the path end */ from?: "start" | "end";
  /** delay between bands, in progress units of one band */ stagger?: number;
  /** length of one band's draw, same units */ dur?: number;
  /** invert the order (last band first) */ reverse?: boolean;
  /** easing applied to each band's own 0..1 draw */ ease?: (t: number) => number;
};

/** Set every band of a RainbowBands svg to a drawn amount for overall progress p (0..1). */
export function drawBands(svg: SVGSVGElement | Element, p: number, o: DrawOpts = {}) {
  const groups = svg.querySelectorAll("g");
  if (groups.length < 2) return;
  const a = groups[0].children, c = groups[1].children, n = a.length;
  const st = o.stagger ?? 0.075, du = o.dur ?? 0.75, total = du + st * (n - 1);
  for (let i = 0; i < n; i++) {
    const k = o.reverse ? n - 1 - i : i;
    const lin = Math.min(1, Math.max(0, (p * total - k * st) / du));
    const t = o.ease ? o.ease(lin) : lin;
    const off = o.from === "end" ? -(1 - t) : 1 - t;
    (a[i] as SVGPathElement).style.strokeDashoffset = String(off);
    (c[i] as SVGPathElement).style.strokeDashoffset = String(off);
  }
}
