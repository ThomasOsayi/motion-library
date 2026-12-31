/* Pattern: engrave-tag (see PATTERNS.md). No dependencies (React + Canvas 2D for measuring).
   Live laser-engraving preview of a leather luggage tag: a strap outline (rounded head, pinched waist, tapered tail
   with buckle holes) filled with the chosen leather colour under a light-to-dark sheen, an emblem on the head and
   up to four "LABEL: value" lines engraved in a sans at a set size. As the customer types, the block re-centres
   on the strap, blank lines are dropped, and long values shrink to fit the room before the waist (down to a
   minimum size); a value that would need less than the minimum is flagged as too long. The engraving colour flips
   from dark burn to pale on very dark hides. Measuring uses canvas measureText with the same font, so preview and
   check agree; give the font family a real loaded face (e.g. next/font) and call ready() after document.fonts.

   const fit = fitEngraving(lines, family);        // { lines with baselines, valueSize, tooLong }
   <TagPreview lines={lines} family={family} leather="#d3a874" emblem={<g>...</g>} crop />  // crop = head half only; outline="#d6df24" draws a line-art version
   const errs = checkTag(values, fields, fit);     // { name: "required" | "tooLong" | "chars" } */

import { useEffect, useMemo, useState, type ReactNode } from "react";

export const TAG = {
  w: 715, h: 67, cropW: 357,
  path: "M33.5 .5H318C334 .5 340 12 357 12S380 .5 396 .5H646C684 .5 714 18 714 33.5S684 66.5 646 66.5H396C380 66.5 374 55 357 55S334 66.5 318 66.5H33.5C15.3 66.5 .5 51.7 .5 33.5S15.3 .5 33.5 .5Z",
  holes: [596, 622, 648],
  labelX: 74, valueX: 134, valueMaxX: 312, size: 10.5, minSize: 7, pitch: 14.2, capRatio: .7, centerY: 33.5,
  emblem: { x: 16, y: 9.5, s: 48 },
};

export type TagLine = { key: string; label: string; value: string };

let ctx: CanvasRenderingContext2D | null = null;
const measure = (t: string, family: string, weight: number) => {
  if (typeof document === "undefined") return t.length * 0.55;
  ctx = ctx ?? document.createElement("canvas").getContext("2d");
  if (!ctx) return t.length * 0.55;
  ctx.font = `${weight} 100px ${family}`;
  return ctx.measureText(t).width / 100; // width per 1px of font size
};

export function fitEngraving(all: TagLine[], family: string, weight = 600, noMeasure = false) {
  const lines = all.filter((l) => l.value.trim() !== "");
  const room = TAG.valueMaxX - TAG.valueX;
  let size = TAG.size;
  const tooLong: string[] = [];
  for (const l of lines) {
    if (noMeasure) continue;
    const w = measure(l.value.trim(), family, weight);
    if (w * TAG.minSize > room) tooLong.push(l.key);
    else if (w * size > room) size = room / w;
  }
  size = +Math.max(TAG.minSize, size).toFixed(2);
  const cap = TAG.size * TAG.capRatio, block = (lines.length - 1) * TAG.pitch + cap, top = TAG.centerY - block / 2 + cap;
  return { lines: lines.map((l, i) => ({ ...l, value: l.value.trim(), baseline: +(top + i * TAG.pitch).toFixed(2) })), valueSize: size, tooLong };
}

const BAD = /[^\u0020-\u007e\u00a0-\u017f\u2018-\u201d]/;
export function checkTag(values: Record<string, string>, fields: readonly { key: string; maxLen: number; required?: boolean }[], fit?: { tooLong: string[] } | null) {
  const e: Record<string, "required" | "tooLong" | "chars"> = {};
  for (const f of fields) {
    const v = (values[f.key] ?? "").trim();
    if (f.required && !v) e[f.key] = "required";
    else if (v.length > f.maxLen) e[f.key] = "tooLong";
    else if (BAD.test(v)) e[f.key] = "chars";
  }
  for (const k of fit?.tooLong ?? []) e[k] = "tooLong";
  return e;
}

export const burnColour = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16 & 255) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000 < 60 ? "rgba(236,238,230,.42)" : "rgba(24,12,4,.78)";
};

export function TagPreview({ lines, family, leather, emblem, crop = false, weight = 600, className = "", uid = "t", outline }: {
  lines: TagLine[]; family: string; leather: string; emblem?: ReactNode; crop?: boolean; weight?: number; className?: string; uid?: string; outline?: string;
}) {
  // measure only after mount, so the server HTML and the first client render agree
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);
  const fit = useMemo(() => live ? fitEngraving(lines, family, weight) : fitEngraving(lines, family, weight, true), [lines, family, weight, live]);
  const ink = outline ?? burnColour(leather), name = lines.find((l) => l.key === "name")?.value.trim();
  const E = TAG.emblem;
  return (
    <div className={`tag-preview ${className}`}>
      <svg viewBox={`0 0 ${crop ? TAG.cropW : TAG.w} ${TAG.h}`} role="img" aria-label={name ? `Luggage tag preview for ${name}` : "Luggage tag preview"} style={{ display: "block", width: "100%", height: "auto", ["--sc-tagleather" as string]: leather }}>
        <defs><linearGradient id={`tg-${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".14" /><stop offset="1" stopColor="#000" stopOpacity=".3" /></linearGradient></defs>
        {outline ? <path d={TAG.path} fill="none" stroke={outline} strokeWidth="1.2" /> : <>
          <path d={TAG.path} fill={leather} />
          <path d={TAG.path} fill={`url(#tg-${uid})`} stroke="rgba(0,0,0,.35)" strokeWidth=".6" />
          <path d={TAG.path} fill="none" stroke="rgba(0,0,0,.28)" strokeWidth=".7" strokeDasharray="2.2 1.8" transform="translate(357.5 33.5) scale(.955 .82) translate(-357.5 -33.5)" />
        </>}
        {TAG.holes.map((x) => <ellipse key={x} cx={x} cy={33.5} rx="3.2" ry="4.4" fill={outline ? "none" : "#1a1c1b"} stroke={outline} strokeWidth={outline ? 1 : 0} />)}
        <g fill={ink} style={{ color: ink }}>
          {emblem && <g transform={`translate(${E.x} ${E.y}) scale(${E.s / 60})`}>{emblem}</g>}
          {fit.lines.map((l) => (
            <g key={l.key} fontFamily={family} fontWeight={weight}>
              <text x={TAG.labelX} y={l.baseline} fontSize={TAG.size}>{l.label}</text>
              <text x={TAG.valueX} y={l.baseline} fontSize={fit.valueSize}>{l.value}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
