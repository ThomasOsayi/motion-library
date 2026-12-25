/* Pattern: ink-rise-tile (see PATTERNS.md). No dependencies.
   Row of link tiles (photo, caps title at the bottom) where hovering or focusing a tile raises a solid ink
   panel from the bottom edge behind the title (translateY 100% to 0, .28s ease-in-out) and then opens a
   clamped blurb and a small underlined link under it (grid-template-rows minmax(0,0fr) to minmax(0,1fr),
   .12s after a .12s delay), so the copy unfolds out of the title rather than fading in. Pure CSS.

   <InkRiseTile href="#" img="/x.jpg" title="Our story" text="..." more="more" />
   plus <style>{inkRiseTileCss(".scope")}</style> once; colours come from --irt-ink (panel) and --irt-text. */

import type { CSSProperties } from "react";

export function InkRiseTile({ href = "#", img, title, text, more = "more", style }: {
  href?: string; img: string; title: string; text?: string; more?: string; style?: CSSProperties;
}) {
  return (
    <a className="irt" href={href} style={style}>
      <img className="irt-img" src={img} alt="" loading="lazy" />
      <span className="irt-c">
        <span className="irt-t">{title}</span>
        <span className="irt-h"><span className="irt-hi">
          {text && <span className="irt-x">{text}</span>}
          <span className="irt-m">{more}</span>
        </span></span>
      </span>
    </a>
  );
}

export function inkRiseTileCss(scope: string, o: { pad?: string; dur?: string; fast?: string } = {}) {
  const s = scope;
  const pad = o.pad ?? "24px";
  const dur = o.dur ?? ".28s";
  const fast = o.fast ?? ".12s";
  return `
${s} .irt{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;color:var(--irt-text,#fff);text-decoration:none;isolation:isolate}
${s} .irt-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
${s} .irt-c{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-rows:auto minmax(0,0fr);padding:12px ${pad} ${pad};overflow:hidden;transition:grid-template-rows ${fast} ${fast} ease-in-out}
${s} .irt-c::after{content:"";position:absolute;inset:0;z-index:-1;background:var(--irt-ink,#000);transform:translateY(100%);transition:transform ${dur} ease-in-out}
${s} .irt:hover .irt-c,${s} .irt:focus-visible .irt-c{grid-template-rows:auto minmax(0,1fr)}
${s} .irt:hover .irt-c::after,${s} .irt:focus-visible .irt-c::after{transform:translateY(0)}
${s} .irt-h{overflow:hidden}
${s} .irt-hi{display:block;padding-top:8px}
${s} .irt-x{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font-size:14px;line-height:1.5;font-weight:400;margin-bottom:12px}
${s} .irt-m{display:inline-block;font-size:14px;font-weight:500;border-bottom:2px solid currentColor;line-height:1.3}
${s} .irt-m:hover{border-bottom-color:transparent}
@media (hover:none){${s} .irt-c{grid-template-rows:auto minmax(0,0fr)}}
@media (prefers-reduced-motion:reduce){${s} .irt-c,${s} .irt-c::after{transition:none}}
`;
}
