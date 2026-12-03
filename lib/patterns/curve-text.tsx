/* Pattern: curve-text (see PATTERNS.md). No deps beyond React.
   Sets words along the top of a rising semicircle (an arched section edge) with SVG <textPath>.
   Each word is its own textPath so the spacing can be scrubbed cheaply: call `spreadCurve(svg, s)`
   from a ScrollTrigger onUpdate and the words fan out along the curve (s = extra gap, in % of the arc).
   The SVG is drawn in a W x W/2 box, so give it `width: 100%` and it lines up with an element whose
   top corners are rounded by 50% of its width (border-radius: 50vw 50vw 0 0 on a full-width section). */

import type { CSSProperties } from "react";

type Props = {
  words: string[];
  id: string; // unique path id
  inset?: number; // distance of the baseline inside the curve, in viewBox units (W = 1000)
  gap?: number; // base gap between word centres, % of the arc length
  arc?: number; // how much of the semicircle the arc spans, 0..1 (1 = the whole half circle)
  className?: string;
  style?: CSSProperties;
  fontSize?: number; // viewBox units
};

export function CurveText({ words, id, inset = 70, gap = 9, arc = 1, className, style, fontSize = 34 }: Props) {
  const W = 1000, R = W / 2 - inset, cx = W / 2, cy = W / 2;
  const a0 = Math.PI * (1 - (1 - arc) / 2), a1 = Math.PI * ((1 - arc) / 2);
  const p = (a: number) => `${(cx + R * Math.cos(a)).toFixed(2)} ${(cy - R * Math.sin(a)).toFixed(2)}`;
  const d = `M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}`;
  const n = words.length;
  return (
    <svg className={className} style={style} viewBox={`0 0 ${W} ${W / 2}`} data-curve data-gap={gap} data-n={n} aria-label={words.join(" ")} role="img" preserveAspectRatio="xMidYMin meet">
      <path id={id} d={d} fill="none" />
      <text fontSize={fontSize} textAnchor="middle" aria-hidden="true">
        {words.map((w, i) => (
          <textPath key={i} href={`#${id}`} startOffset={`${50 + (i - (n - 1) / 2) * gap}%`} data-i={i}>{w}</textPath>
        ))}
      </text>
    </svg>
  );
}

/** Fan the words out: s is added to the base gap (in % of the arc). Clamped so words stay on the arc. */
export function spreadCurve(svg: SVGSVGElement, s: number) {
  const gap = parseFloat(svg.dataset.gap || "9") + s, n = parseInt(svg.dataset.n || "1", 10);
  svg.querySelectorAll<SVGTextPathElement>("textPath").forEach((tp, i) => {
    const off = Math.max(2, Math.min(98, 50 + (i - (n - 1) / 2) * gap));
    tp.setAttribute("startOffset", `${off}%`);
  });
}
