/* Pattern: sticker-type (see PATTERNS.md). No dependencies.
   Display words set as die-cut stickers: each word gets a rounded sticker border (a ring of
   text-shadows, so corners stay round instead of the spikes a thick text-stroke gives), a thin
   outline around the sticker and a soft offset drop shadow on its own layer (so the 15% alpha
   never compounds). Hover presses the sticker down and darkens the shadow. Words are separate
   inline-flex boxes, so they wrap like text and can be animated one by one ([data-stk-word]).

   <StickerWords as="h1" text="Design talks, good times." className="hero-h1" />
   <StickerWords text="BRIGHTSIDE" ring={0.12} line={0.05} />          // a wordmark
   Size it with font-size on the element; all offsets are in em. */

import type { CSSProperties, ElementType } from "react";

export type StickerOpts = {
  /** letter colour */ fill?: string;
  /** sticker (border) colour */ sticker?: string;
  /** thin outline colour around the sticker */ outline?: string;
  /** sticker border width in em */ ring?: number;
  /** outline width in em */ line?: number;
  /** drop shadow offset in em */ drop?: number;
  /** drop shadow opacity (doubles on hover) */ dropAlpha?: number;
  /** ring resolution: shadows per circle */ steps?: number;
};

const ring = (r: number, color: string, n: number) => {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push(`${(Math.cos(a) * r).toFixed(4)}em ${(Math.sin(a) * r).toFixed(4)}em 0 ${color}`);
  }
  return out;
};

/** text-shadow string for the sticker layer: inner fill rings in `sticker`, outer ring in `outline` */
export function stickerShadow(o: StickerOpts = {}) {
  const r = o.ring ?? 0.16, l = o.line ?? 0.035, n = o.steps ?? 24, s = o.sticker ?? "#fff", c = o.outline ?? "#121212";
  return [...ring(r * 0.45, s, Math.max(10, n >> 1)), ...ring(r, s, n), ...ring(r + l, c, n), ...ring(r + l * 0.5, c, n)].join(",");
}

/** text-shadow string for the separate drop-shadow layer (solid; fade it with opacity) */
export function stickerDrop(o: StickerOpts = {}) {
  const r = o.ring ?? 0.16, l = o.line ?? 0.035, n = o.steps ?? 24, c = o.outline ?? "#121212";
  return [...ring((r + l) * 0.5, c, Math.max(10, n >> 1)), ...ring(r + l, c, n)].join(",");
}

const CSS = `
.stk{display:flex;flex-wrap:wrap;justify-content:center}
.stk-w{position:relative;display:inline-flex;white-space:nowrap}
.stk-d,.stk-f{display:block;transition:transform .25s cubic-bezier(.625,.05,0,1),opacity .25s cubic-bezier(.625,.05,0,1)}
.stk-d{position:absolute;left:0;top:0;pointer-events:none;user-select:none}
.stk-f{position:relative}
@media (hover:hover){.stk-w:hover .stk-d{opacity:var(--stk-a2)}.stk-w:hover .stk-f{transform:translateY(var(--stk-press))}}
`;

export function StickerWords({
  text, as, className, style, gap = 0.25, ...o
}: StickerOpts & { text: string; as?: ElementType; className?: string; style?: CSSProperties; gap?: number }) {
  const Tag = (as ?? "span") as ElementType;
  const words = text.split(/\s+/).filter(Boolean);
  const a = o.dropAlpha ?? 0.15, drop = o.drop ?? 0.1;
  const fStyle: CSSProperties = { color: o.fill ?? "#121212", textShadow: stickerShadow(o) };
  const dStyle: CSSProperties = { color: o.outline ?? "#121212", textShadow: stickerDrop(o), opacity: a, transform: `translateY(${drop}em)` };
  const vars = { "--stk-a2": String(Math.min(1, a * 2)), "--stk-press": `${drop * 0.5}em`, columnGap: `${gap}em`, ...style } as CSSProperties;
  return (
    <Tag className={`stk ${className ?? ""}`} style={vars} aria-label={text}>
      <style>{CSS}</style>
      {words.map((w, i) => (
        <span className="stk-w" data-stk-word key={i} aria-hidden="true">
          <span className="stk-d" style={dStyle}>{w}</span>
          <span className="stk-f" style={fStyle}>{w}</span>
        </span>
      ))}
    </Tag>
  );
}
