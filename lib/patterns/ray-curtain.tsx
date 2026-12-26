/* Pattern: ray-curtain (see PATTERNS.md). No dependencies.
   The entrance of a full-screen modal: a few tall gradient bars (dark at 37%, bright at the right edge, like
   light through a colonnade) sweep in from far right, tilted -5deg and half the screen wide, then each
   narrows to one column (8.25% by default) and straightens, landing side by side on the left third
   (.6s ease-in-out, staggered .1s left to right; on close they leave in reverse order, the last to arrive
   leaving first). The modal ground fades in after .1s and out .7s later on close, so the bars carry the
   whole transition. Pure CSS: put the bars inside the modal and toggle the open class on any ancestor.

   <div className="modal" data-open={open}><RayCurtain from="#232e51" to="#849bb9" />...</div>
   plus <style>{rayCurtainCss(".scope", ".modal[data-open=true]")}</style> once. */

import type { CSSProperties } from "react";

export function RayCurtain({ from, to, count = 4, id = "rc", style }: { from: string; to: string; count?: number; id?: string; style?: CSSProperties }) {
  return (
    <div className="rc" aria-hidden style={style}>
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} className="rc-bar" style={{ ["--i" as string]: i, ["--n" as string]: count } as CSSProperties} viewBox="0 0 120 1000" preserveAspectRatio="none">
          <defs><linearGradient id={`${id}-${i}`} x1="0" x2="1" y1="0" y2="0"><stop offset=".37" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient></defs>
          <rect width="120" height="1000" fill={`url(#${id}-${i})`} />
        </svg>
      ))}
    </div>
  );
}

/** open = selector (inside scope) of the open ancestor, e.g. ".modal.is-open" */
export function rayCurtainCss(scope: string, open: string, o: { col?: number; dur?: string; step?: number; phoneShift?: number } = {}) {
  const s = scope, col = o.col ?? 8.25, dur = o.dur ?? ".6s", step = o.step ?? 0.1;
  return `
${s} .rc{position:fixed;left:0;top:-100px;width:100%;height:calc(100vh + 200px);z-index:2;pointer-events:none}
${s} .rc-bar{position:absolute;top:0;height:100%;width:50%;left:calc(var(--i) * ${col}%);transform:translateX(220%) rotate(-5deg);transition:transform ${dur} ease-in-out,width ${dur} ease-in-out;transition-delay:calc((var(--n) - var(--i) + 1) * ${step}s + ${step}s)}
${s} ${open} .rc-bar{transform:none;width:${col}%;transition-delay:calc(var(--i) * ${step}s)}
@media (max-width:767px){${s} .rc-bar{left:calc((var(--i) - ${o.phoneShift ?? 3}) * ${col}%);transform:translateX(200vw) rotate(-5deg)}}
@media (prefers-reduced-motion:reduce){${s} .rc-bar{transition:none}}
`;
}
