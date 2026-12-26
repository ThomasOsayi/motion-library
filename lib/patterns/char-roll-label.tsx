/* Pattern: char-roll-label (see PATTERNS.md). No dependencies (React + CSS).
   Button / link label split into characters; each character carries a copy of itself one line below
   (text-shadow 0 1.3em currentColor) inside an overflow-hidden line box. On hover of the trigger every
   character slides up one line (translateY(-1.3em), .6s cubic-bezier(.625,.05,0,1)) with a tiny per
   character delay (default 10ms), so the label rolls over left to right like an odometer.

   <a className="btn"><RollLabel text="Book a garage" /></a>
   <style>{charRollCss(".btn:hover")}</style>   // or any hover selector, e.g. ".card:hover"

   Reduced motion: the CSS turns the roll off. Screen readers read a visually hidden copy, not the letters. */

import type { CSSProperties } from "react";

export function RollLabel({ text, step = 0.01, className = "cr-label", style }: { text: string; step?: number; className?: string; style?: CSSProperties }) {
  const chars = Array.from(text);
  return (
    <span className={className} style={style}>
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", textShadow: "none", transform: "none" }}>{text}</span>
      {chars.map((c, i) => (
        <span key={i} aria-hidden="true" style={{ transitionDelay: `${(i * step).toFixed(2)}s`, whiteSpace: c === " " ? "pre" : undefined }}>
          {c}
        </span>
      ))}
    </span>
  );
}

/** CSS for the roll. `hover` is one or more selectors (comma separated) that should trigger it. */
export function charRollCss(hover: string, o: { cls?: string; dur?: number; ease?: string; lh?: number } = {}) {
  const cls = o.cls ?? "cr-label";
  const dur = o.dur ?? 0.6;
  const ease = o.ease ?? "cubic-bezier(.625,.05,0,1)";
  const lh = o.lh ?? 1.3;
  const sel = hover.split(",").map((h) => `${h.trim()} .${cls} > span`).join(",");
  return `.${cls}{display:inline-flex;overflow:hidden;white-space:nowrap;line-height:${lh}}
.${cls} > span{display:inline-block;position:relative;text-shadow:0 ${lh}em currentColor;transform:translateY(0) rotate(.001deg);transition:transform ${dur}s ${ease}}
${sel}{transform:translateY(-${lh}em) rotate(.001deg)}
@media (prefers-reduced-motion: reduce){.${cls} > span{transition:none!important}${sel}{transform:none}}`;
}
