/* Pattern: corner-tile (see PATTERNS.md). No dependencies (React + CSS).
   Swiss block button: a flat rectangle (default 16 x 6 em of the page unit, 3.5px radius) with a short label
   resting at the bottom left and a small corner bracket at the top right. On hover or focus the label slides
   up to the top left while the bracket travels down to the bottom right turning 90deg, so the top-right
   corner tick becomes a bottom-right one (both .3s ease-in-out, the fill crossfades .3s). Tones are CSS
   variables, so one component covers the dark, blue, grey and white tiles of a page.

   <CornerTile href="#contact" label="Contact" tone="blue" />
   <style>{cornerTileCss}</style>   // once per page; size with --ct-w / --ct-h / --ct-pad on a parent */

import type { MouseEventHandler } from "react";

export type CornerTone = "dark" | "blue" | "grey" | "white";

export function CornerTile({ href = "#", label, tone = "dark", className = "", onClick, external }: {
  href?: string; label: string; tone?: CornerTone; className?: string; onClick?: MouseEventHandler<HTMLAnchorElement>; external?: boolean;
}) {
  return (
    <a className={`ct ct--${tone}${className ? ` ${className}` : ""}`} href={href} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className="ct-label">{label}</span>
      <svg className="ct-corner" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1.5h7.5V10" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
    </a>
  );
}

export const cornerTileCss = `.ct{--ct-pad:1em;position:relative;display:block;flex:none;width:var(--ct-w,16em);height:var(--ct-h,6em);border-radius:var(--ct-r,3.5px);background:var(--ct-bg);color:var(--ct-fg);text-decoration:none;transition:background-color .3s ease-in-out,color .3s ease-in-out;overflow:hidden}
.ct--dark{--ct-bg:#081423;--ct-fg:#fff;--ct-bg-h:#3366ff}
.ct--blue{--ct-bg:#3366ff;--ct-fg:#fff;--ct-bg-h:#3366ff}
.ct--grey{--ct-bg:#eeeff2;--ct-fg:#081423;--ct-bg-h:#fff}
.ct--white{--ct-bg:#fff;--ct-fg:#081423;--ct-bg-h:#eeeff2}
.ct-label{position:absolute;left:var(--ct-pad);width:75%;top:calc(100% - var(--ct-pad) - 1.3em);line-height:1.3em;transition:top .3s ease-in-out}
.ct-corner{position:absolute;right:var(--ct-pad);top:var(--ct-pad);width:.62em;height:.62em;transition:top .3s ease-in-out,transform .3s ease-in-out}
.ct:hover,.ct:focus-visible{background:var(--ct-bg-h)}
.ct:hover .ct-label,.ct:focus-visible .ct-label{top:var(--ct-pad)}
.ct:hover .ct-corner,.ct:focus-visible .ct-corner{top:calc(100% - var(--ct-pad) - .62em);transform:rotate(90deg)}
.ct:focus-visible{outline:2px solid #3366ff;outline-offset:2px}
@media (prefers-reduced-motion: reduce){.ct,.ct-label,.ct-corner{transition:none}}`;
