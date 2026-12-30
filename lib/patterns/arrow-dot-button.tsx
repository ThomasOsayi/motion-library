/* Pattern: arrow-dot-button (see PATTERNS.md). CSS only.
   A small square-cornered label button with a dot after the label. On hover an arrow slides in from the left edge, the
   label steps right and the dot slides out of the right edge (transforms of one icon width, .4s / .3s quart out),
   while the fill crossfades (.25s) to an accent; leaving reverses in .3s. Everything moves inside an overflow-hidden
   row so icons appear and vanish at the edges.

   Measured on the reference (Webflow IX2 "Main Button Hover"): icon boxes .75rem, rest translate -.75rem for the
   arrow and label, hover arrow 0 / label +.75rem / dot +.75rem, 400 / 300ms outQuart in, 300ms outQuart out,
   padding .75rem, radius .25rem, 1rem / 500 label.

   <ArrowDotButton label="Join the list" href="#join" className="my-btn" />
   <style>{arrowDotButtonCss(".my-btn", { bg: "#232323", ink: "ivory", hoverBg: "#8c5a4b" })}</style>  */

import type { CSSProperties, MouseEventHandler } from "react";

export function ArrowDotButton({ label, href, className, onClick, type, style }: {
  label: string; href?: string; className?: string; onClick?: MouseEventHandler<HTMLElement>; type?: "button" | "submit"; style?: CSSProperties;
}) {
  const inner = (
    <span className="adb-row">
      <span className="adb-icon adb-l" aria-hidden>
        <svg viewBox="0 0 78 64" width="100%" height="100%"><path d="M77.8 32 45.9 63.9l-7.8-7.8 18.6-18.6H0v-11h56.7L38.1 7.9 45.9.1z" fill="currentColor" /></svg>
      </span>
      <span className="adb-text">{label}</span>
      <span className="adb-icon adb-r" aria-hidden>
        <svg viewBox="0 0 14 14" width="8" height="8"><circle cx="7" cy="7" r="7" fill="currentColor" /></svg>
      </span>
    </span>
  );
  if (href) return <a href={href} className={`adb ${className ?? ""}`} onClick={onClick} style={style}>{inner}</a>;
  return <button type={type ?? "button"} className={`adb ${className ?? ""}`} onClick={onClick} style={style}>{inner}</button>;
}

export function arrowDotButtonCss(scope: string, o: { bg: string; ink: string; hoverBg: string; hoverInk?: string; radius?: string; icon?: string }) {
  const i = o.icon ?? ".75rem";
  const q = "cubic-bezier(.25,1,.5,1)";
  return `
${scope}.adb{display:inline-flex;align-items:center;justify-content:center;padding:.75rem;border:0;border-radius:${o.radius ?? ".25rem"};background:${o.bg};color:${o.ink};text-decoration:none;cursor:pointer;position:relative;overflow:hidden;font:inherit;transition:background-color .25s,color .25s}
${scope}.adb:hover,${scope}.adb:focus-visible{background:${o.hoverBg};color:${o.hoverInk ?? o.ink}}
${scope} .adb-row{display:flex;align-items:center;position:relative;overflow:hidden}
${scope} .adb-icon{width:${i};height:${i};display:flex;align-items:center;justify-content:center;flex:none;position:relative;z-index:1}
${scope} .adb-l{transform:translateX(-${i});transition:transform .3s ${q}}
${scope} .adb-r{transition:transform .3s ${q}}
${scope} .adb-text{font-size:1rem;font-weight:500;line-height:1.5;white-space:nowrap;transform:translateX(-${i});transition:transform .3s ${q}}
${scope}.adb:hover .adb-l,${scope}.adb:focus-visible .adb-l{transform:none;transition-duration:.4s}
${scope}.adb:hover .adb-text,${scope}.adb:focus-visible .adb-text{transform:translateX(${i})}
${scope}.adb:hover .adb-r,${scope}.adb:focus-visible .adb-r{transform:translateX(${i});transition-duration:.4s}
@media (prefers-reduced-motion: reduce){${scope} .adb-l,${scope} .adb-r,${scope} .adb-text{transition:none}}
`;
}
