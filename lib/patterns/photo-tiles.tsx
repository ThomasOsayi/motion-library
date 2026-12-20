/* Pattern: photo-tile-assemble (see PATTERNS.md). No dependencies; pairs with scroll-var-film (lib/patterns/scroll-vars.ts).
   One photo is cut into a grid of rounded tiles (5 x 3 on wide screens, 2 x 4 on phones) that rise in one by one
   in two waves out of order, then the gutters and margins close until the tiles lock into the full-bleed photo,
   the uncut photo fades in over the seams and a title rises from the bottom left (basepowercompany.com/core).
   Every tile shows its own slice of the same <img> (the image is offset by the tile's column and row), so the
   picture reads whole at every step. All motion is CSS calc() on a progress custom property (default --p).

   <PhotoTiles src="/x/photo.jpg" alt="" timing={{ ...DEFAULT_TILE_TIMING }} title={<h2>..</h2>} />
   plus <style>{photoTilesCss(".scope .x")}</style> once, where ".scope .x" is the motion-on selector.

   Without the motion class the tiles are hidden and the final photo shows. */

import type { ReactNode } from "react";

export type TileTiming = {
  /** each tile's start, in progress units, in the order the tiles appear */
  desktop: [col: number, row: number, start: number][];
  mobile: [col: number, row: number, start: number][];
  tileDur: number; lockAt: number; lockDur: number; finalAt: number; finalDur: number; titleAt: number; titleDur: number;
};

// Two waves (0.535 and 0.634), 0.0128 apart, as measured on the reference.
export const DEFAULT_TILE_TIMING: TileTiming = {
  desktop: [
    [2, 1, 0.535], [2, 0, 0.5478], [4, 1, 0.5606], [0, 0, 0.5734], [1, 2, 0.5862], [4, 2, 0.599],
    [3, 1, 0.6338], [0, 2, 0.6466], [1, 0, 0.6594], [3, 2, 0.6722], [0, 1, 0.685], [4, 0, 0.6978],
    [2, 2, 0.7106], [1, 1, 0.7234], [3, 0, 0.7362],
  ],
  mobile: [
    [1, 1, 0.535], [0, 0, 0.5478], [0, 3, 0.5606], [1, 2, 0.6338], [0, 1, 0.6466], [1, 3, 0.6594], [0, 2, 0.6722], [1, 0, 0.685],
  ],
  tileDur: 0.0407, lockAt: 0.814, lockDur: 0.093, finalAt: 0.8605, finalDur: 0.0407, titleAt: 0.8838, titleDur: 0.0581,
};

function corner(c: number, r: number, cols: number, rows: number) {
  const k: string[] = [];
  if (c === 0 && r === 0) k.push("tl");
  if (c === cols - 1 && r === 0) k.push("tr");
  if (c === 0 && r === rows - 1) k.push("bl");
  if (c === cols - 1 && r === rows - 1) k.push("br");
  return k.map((x) => `pt-${x}`).join(" ");
}

export function PhotoTiles({ src, alt, timing = DEFAULT_TILE_TIMING, children }: {
  src: string; alt: string; timing?: TileTiming; children?: ReactNode;
}) {
  const t = timing;
  const vars = {
    "--pt-tile-wd": t.tileDur, "--pt-lock-a": t.lockAt, "--pt-lock-d": t.lockDur, "--pt-final-a": t.finalAt,
    "--pt-final-d": t.finalDur, "--pt-title-a": t.titleAt, "--pt-title-d": t.titleDur,
  } as React.CSSProperties;
  return (
    <div className="pt" style={vars}>
      <div className="pt-tiles pt-desk" aria-hidden="true">
        {t.desktop.map(([c, r, ws]) => (
          <div key={`${c}-${r}`} className={`pt-tile ${corner(c, r, 5, 3)}`} style={{ "--c": c, "--r": r, "--ws": ws } as React.CSSProperties}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
      <div className="pt-tiles pt-mob" aria-hidden="true">
        {t.mobile.map(([c, r, ws]) => (
          <div key={`${c}-${r}`} className={`pt-tile ${corner(c, r, 2, 4)}`} style={{ "--c": c, "--r": r, "--ws": ws } as React.CSSProperties}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
      <div className="pt-final"><img src={src} alt={alt} /></div>
      <div className="pt-scrim" />
      <div className="pt-plate">{children}</div>
    </div>
  );
}

/** The CSS the component needs. `on` is the selector that is present while motion runs (e.g. ".site.x"). */
export function photoTilesCss(on: string, progress = "--p") {
  const P = `var(${progress}, 0)`;
  return `
.pt{position:absolute;inset:0;container-type:size;--pt-pos:50% 55%}
.pt-final{position:absolute;inset:0;overflow:hidden}
.pt-final img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:var(--pt-pos)}
.pt-tiles{display:none}
.pt-scrim{position:absolute;inset:auto 0 0;height:48%;background:linear-gradient(to top,#000000a8,#2a2a2a00);pointer-events:none}
.pt-plate{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:0 24px 6svh}
@media (min-width:768px){.pt-plate{padding:0 clamp(24px,4.375vw,63px) 10svh}}
${on} .pt-tiles{--lt:clamp(0,calc((${P} - var(--pt-lock-a)) / var(--pt-lock-d)),1);--un:calc(1 - var(--lt));--rad:calc(var(--un) * 16px);
--gw:calc(100cqw - 2 * var(--mx));--gh:calc(100cqh - 2 * var(--my));
--tw:calc((var(--gw) - (var(--cols) - 1) * var(--gx)) / var(--cols));--th:calc((var(--gh) - (var(--rows) - 1) * var(--gy)) / var(--rows));
display:block;position:absolute;inset:0}
${on} .pt-desk{--cols:5;--rows:3;--mx:calc(var(--un) * 1.6cqw);--my:calc(var(--un) * 4.22cqh);--gx:calc(var(--un) * 1.39cqw);--gy:calc(var(--un) * 2cqh)}
${on} .pt-mob{--cols:2;--rows:4;--mx:calc(var(--un) * 7.63cqw);--my:calc(var(--un) * 4.23cqh);--gx:calc(var(--un) * 3.16cqw);--gy:calc(var(--un) * 1.44cqh)}
@media (max-width:767.9px),(orientation:portrait){${on} .pt-desk{display:none}}
@media (min-width:768px) and (orientation:landscape){${on} .pt-mob{display:none}}
${on} .pt-tile{--w:clamp(0,calc((${P} - var(--ws,0)) / var(--pt-tile-wd)),1);position:absolute;
top:calc(var(--my) + var(--r) * (var(--th) + var(--gy)));left:calc(var(--mx) + var(--c) * (var(--tw) + var(--gx)));
width:var(--tw);height:var(--th);overflow:hidden;opacity:var(--w);transform:translateY(calc((1 - var(--w)) * 18px))}
${on} .pt-tile img{display:block;position:absolute;top:calc(-1 * var(--r) * (var(--th) + var(--gy)));left:calc(-1 * var(--c) * (var(--tw) + var(--gx)));
width:var(--gw);height:var(--gh);max-width:none;object-fit:cover;object-position:var(--pt-pos)}
${on} .pt-tl{border-top-left-radius:var(--rad)}${on} .pt-tr{border-top-right-radius:var(--rad)}
${on} .pt-bl{border-bottom-left-radius:var(--rad)}${on} .pt-br{border-bottom-right-radius:var(--rad)}
${on} .pt-final{opacity:clamp(0,calc((${P} - var(--pt-final-a)) / var(--pt-final-d)),1)}
${on} .pt-scrim{opacity:clamp(0,calc((${P} - var(--pt-title-a)) / var(--pt-title-d)),1)}
${on} .pt-plate > *{--w:clamp(0,calc((${P} - var(--ws,var(--pt-title-a))) / var(--pt-title-d)),1);opacity:var(--w);transform:translateY(calc((1 - var(--w)) * 28px))}
`;
}
