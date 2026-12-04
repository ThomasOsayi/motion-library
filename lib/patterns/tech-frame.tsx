/* Pattern: tech-frame (see PATTERNS.md). React only, no deps, inline styles (no stylesheet needed).
   The "engineering drawing" chrome of industrial / deep-tech sites:
   - <CornerBox>: a hairline box with small filled squares on its four corners, for diagrams and specs.
   - <TechGrid>: a hairline grid (cols x rows) with tick squares on every intersection, drawn as one
     SVG that scales to its box; put it behind a floating product or render.
   - <DotField>: sparse registration dots on a regular grid, for quiet light backgrounds.
   - <CalloutChip>: a small mono label with a circled plus, for hotspots on a render; pass onClick
     to open details. Hover rotates the plus (CSS hook: .tf-chip:hover .tf-plus).
   Colours and sizes are props, so it works on light and dark grounds.

   <CornerBox line="rgba(0,0,0,.2)" tick="rgba(0,0,0,.45)">...</CornerBox>
   <TechGrid cols={4} rows={2} line="rgba(255,255,255,.12)" tick="rgba(255,255,255,.35)" /> */

import type { CSSProperties, ReactNode } from "react";

type Common = { line?: string; tick?: string; tickSize?: number; className?: string; style?: CSSProperties };

export function CornerBox({ line = "rgba(0,0,0,.18)", tick = "rgba(0,0,0,.4)", tickSize = 4, className, style, children }: Common & { children?: ReactNode }) {
  const t = (pos: CSSProperties) => <i aria-hidden style={{ position: "absolute", width: tickSize, height: tickSize, background: tick, ...pos }} />;
  const o = -tickSize / 2 - 0.5;
  return (
    <div className={className} style={{ position: "relative", border: `1px solid ${line}`, ...style }}>
      {t({ left: o + 4, top: o + 4 })}{t({ right: o + 4, top: o + 4 })}{t({ left: o + 4, bottom: o + 4 })}{t({ right: o + 4, bottom: o + 4 })}
      {children}
    </div>
  );
}

export function TechGrid({ cols = 4, rows = 2, line = "rgba(255,255,255,.12)", tick = "rgba(255,255,255,.35)", tickSize = 4, colStops, className, style }: Common & { cols?: number; rows?: number; colStops?: number[] }) {
  // colStops: optional custom column edges in 0..1 (e.g. [0,.2,.5,.8,1]); default equal columns
  const xs = colStops ?? Array.from({ length: cols + 1 }, (_, i) => i / cols);
  const ys = Array.from({ length: rows + 1 }, (_, i) => i / rows);
  return (
    <div aria-hidden className={className} style={{ position: "absolute", inset: 0, pointerEvents: "none", ...style }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {xs.map((x, i) => <line key={`x${i}`} x1={`${x * 100}%`} x2={`${x * 100}%`} y1="0" y2="100%" stroke={line} strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
        {ys.map((y, i) => <line key={`y${i}`} y1={`${y * 100}%`} y2={`${y * 100}%`} x1="0" x2="100%" stroke={line} strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
      </svg>
      {xs.flatMap((x, i) => ys.map((y, j) => (
        <i key={`t${i}-${j}`} style={{ position: "absolute", left: `calc(${x * 100}% + ${i === 0 ? 8 : i === xs.length - 1 ? -8 : 0}px)`, top: `calc(${y * 100}% + ${j === 0 ? 8 : j === ys.length - 1 ? -8 : 0}px)`, width: tickSize, height: tickSize, margin: -tickSize / 2, background: tick }} />
      )))}
    </div>
  );
}

export function DotField({ cols = 5, rows = 3, tick = "rgba(0,0,0,.35)", tickSize = 2, className, style }: Common & { cols?: number; rows?: number }) {
  const dots = [];
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    dots.push(<i key={`${i}-${j}`} style={{ position: "absolute", left: `${(i / (cols - 1)) * 100}%`, top: `${(j / (rows - 1)) * 100}%`, width: tickSize, height: tickSize, margin: -tickSize / 2, background: tick }} />);
  }
  return <div aria-hidden className={className} style={{ position: "absolute", pointerEvents: "none", ...style }}>{dots}</div>;
}

export function CalloutChip({ label, onClick, className, style, bg = "#1b1b1b", color = "#f8f8f8" }: { label: string; onClick?: () => void; className?: string; style?: CSSProperties; bg?: string; color?: string }) {
  return (
    <button type="button" className={`tf-chip ${className ?? ""}`} onClick={onClick} aria-label={`${label}: more detail`}
      style={{ display: "inline-flex", alignItems: "center", gap: "0.8em", padding: "0.85em 1em 0.85em 1.25em", border: 0, borderRadius: 6, background: bg, color, cursor: "pointer", font: "inherit", whiteSpace: "nowrap", ...style }}>
      <span>{label}</span>
      <svg className="tf-plus" width="1.5em" height="1.5em" viewBox="0 0 20 20" aria-hidden style={{ transition: "transform .5s cubic-bezier(.6,0,.2,1)" }}>
        <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeOpacity=".7" />
        <path d="M10 6v8M6 10h8" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    </button>
  );
}
