/* Pattern: swatch-pair-picker (see PATTERNS.md). No dependencies (React).
   A material swatch grid for a step configurator that picks one or two colours (exterior then interior):
   - tap a swatch: it becomes slot 1 (EXT); a second tap on another fills slot 2 (INT); a third replaces slot 2;
     tapping a picked swatch drops it (the other moves up). single: true picks exactly one (a check badge).
   - swap() flips the two slots; text(picks) gives "Exterior X . Interior Y" or "X inside & out".
   - each swatch is a square of the material's texture (image over its hex) with a light diagonal sheen, an
     outline of 2px + 2px offset in the accent when picked and a small accent badge in its top right corner; it pops
     in (scale .92 to 1, .35s, 30ms stagger) when its grid gets .is-in.
   Grid: repeat(auto-fill, minmax(84px, 1fr)), 14px by 12px gaps.

   const pair = usePairPicker();               // or usePairPicker({ single: true })
   <SwatchGrid items={LEATHERS} picks={pair.picks} onPick={pair.toggle} accent="#d6df24" />
   <button onClick={pair.swap}>Swap</button> */

import { useCallback, useState, type CSSProperties } from "react";

export type Swatch = { nm: string; hex: string; img?: string };

export function nextPicks(picks: string[], nm: string, single = false) {
  if (single) return picks[0] === nm ? picks : [nm];
  if (picks.includes(nm)) return picks.filter((p) => p !== nm);
  return picks.length < 2 ? [...picks, nm] : [picks[0], nm];
}

export function usePairPicker(o: { single?: boolean; initial?: string[] } = {}) {
  const [picks, setPicks] = useState<string[]>(o.initial ?? []);
  const toggle = useCallback((nm: string) => setPicks((p) => nextPicks(p, nm, o.single)), [o.single]);
  const swap = useCallback(() => setPicks((p) => (p.length === 2 ? [p[1], p[0]] : p)), []);
  const clear = useCallback(() => setPicks([]), []);
  return { picks, setPicks, toggle, swap, clear };
}

export const swatchBg = (s: Swatch) =>
  `linear-gradient(145deg,rgba(255,255,255,.14),rgba(0,0,0,.3)),${s.img ? `url(${s.img}) center / cover no-repeat ` : ""}${s.hex}`;

export function SwatchGrid({ items, picks, onPick, single = false, accent = "#d6df24", onAccent = "#1e211f", labels = ["EXT", "INT"], className = "", min = 84, labelColor = "rgba(236,238,230,.6)", labelFont }: {
  items: Swatch[]; picks: string[]; onPick: (nm: string) => void; single?: boolean; accent?: string; onAccent?: string; labels?: [string, string] | string[]; className?: string; min?: number; labelColor?: string; labelFont?: string;
}) {
  return (
    <div className={`sp-grid ${className}`} role={single ? "radiogroup" : "group"} aria-label="Leather"
      style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill,minmax(${min}px,1fr))`, gap: "14px 12px" }}>
      {items.map((s, i) => {
        const k = picks.indexOf(s.nm), on = k >= 0;
        const badge: CSSProperties = { position: "absolute", right: 0, top: 0, height: 18, minWidth: 18, padding: single ? 0 : "0 5px", background: accent, color: onAccent, fontFamily: labelFont, fontSize: single ? 11 : 9, letterSpacing: ".08em", fontWeight: 700, display: on ? "flex" : "none", alignItems: "center", justifyContent: "center" };
        return (
          <button key={s.nm} type="button" className="sp-swatch rv-pop" style={{ ["--i" as string]: i, display: "flex", flexDirection: "column", gap: 6, background: "none", border: 0, padding: 0, cursor: "pointer" }}
            onClick={() => onPick(s.nm)} role={single ? "radio" : undefined} aria-checked={single ? on : undefined} aria-pressed={single ? undefined : on}
            aria-label={`${s.nm}${on && !single ? (k === 0 ? ", exterior" : ", interior") : ""}`}>
            <span style={{ position: "relative", display: "block", width: "100%", aspectRatio: "1", background: swatchBg(s), boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)", outline: on ? `2px solid ${accent}` : "1px solid transparent", outlineOffset: 2 }}>
              <span style={badge}>{single ? "\u2713" : labels[k] ?? ""}</span>
            </span>
            <span style={{ fontFamily: labelFont, fontSize: 8.5, letterSpacing: ".06em", color: labelColor, textAlign: "left", width: "100%" }}>{s.nm}</span>
          </button>
        );
      })}
    </div>
  );
}

export const pairText = (picks: string[], out = "inside & out") =>
  picks.length >= 2 ? `Exterior ${picks[0]} \u00b7 Interior ${picks[1]}` : picks[0] ? `${picks[0]} ${out}` : "NONE";
