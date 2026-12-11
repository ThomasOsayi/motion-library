// Product art drawn in SVG so the replica uses none of the reference's packshots.
// Gift boxes (heart or square lid), cut-open bites, a foil bar and protein cases.
import { useId } from "react";
import type { Shell } from "./content";

const SHELL: Record<Shell, { top: string; front: string; side: string }> = {
  dark: { top: "#5a3524", front: "#3b2117", side: "#2c180f" },
  milk: { top: "#9b6340", front: "#7a4a2c", side: "#5f3820" },
  white: { top: "#fbf1dc", front: "#eedfc0", side: "#dcc79f" },
};

const FOILS = ["#e8508f", "#c8102e", "#f3c13a", "#3c8a5a", "#7d4cc2", "#2aa6c8", "#e98b2a", "#d8d3c8"];

const HEART = "M200 338 C 92 268 44 204 56 140 C 68 80 148 56 200 116 C 252 56 332 80 344 140 C 356 204 308 268 200 338 Z";

function Wrapped({ x, y, r, c, s = 1 }: { x: number; y: number; r: number; c: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-34 -12 l-10 -6 v36 l10 -6 Z M34 -12 l10 -6 v36 l10 -6 Z" fill={c} opacity=".85" />
      <rect x="-34" y="-17" width="68" height="34" rx="5" fill={c} />
      <rect x="-34" y="-17" width="68" height="12" rx="5" fill="#fff" opacity=".22" />
      <rect x="-22" y="-2" width="44" height="5" rx="2" fill="#fff" opacity=".7" />
      <rect x="-14" y="7" width="28" height="3" rx="1.5" fill="#fff" opacity=".45" />
    </g>
  );
}

/** A gift box: heart or square lid with two lines of condensed lid type and a few wrapped bites on top. */
export function BoxArt({ shape, lid, ink, words, seed = 0, label = true }: {
  shape: "heart" | "square"; lid: string; ink: string; words: [string, string] | string[]; seed?: number; label?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const foils = [0, 1, 2].map((i) => FOILS[(seed * 3 + i * 2) % FOILS.length]);
  if (shape === "heart") {
    return (
      <svg viewBox="0 0 400 400" aria-hidden="true" className="ms-art">
        <defs>
          <radialGradient id={`h${id}`} cx="38%" cy="30%" r="75%">
            <stop offset="0" stopColor="#fff" stopOpacity=".38" />
            <stop offset=".55" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".22" />
          </radialGradient>
        </defs>
        <g transform="rotate(-9 200 200)">
          <path d={HEART} transform="translate(0 20)" fill={lid} />
          <path d={HEART} transform="translate(0 20)" fill="#000" opacity=".32" />
          <path d={HEART} fill={lid} />
          <path d={HEART} fill={`url(#h${id})`} />
          {label && (
            <text x="128" y="186" fill={ink} className="ms-art__lid" fontSize="56">
              <tspan x="118" dy="0">{words[0]}</tspan>
              <tspan x="118" dy="50">{words[1]}</tspan>
            </text>
          )}
          <text x="122" y="286" fill={ink} className="ms-art__mark" fontSize="17">MORSEL</text>
        </g>
        <Wrapped x={262} y={128} r={-24} c={foils[0]} />
        <Wrapped x={300} y={222} r={18} c={foils[1]} s={0.9} />
        <Wrapped x={236} y={292} r={-8} c={foils[2]} s={0.85} />
      </svg>
    );
  }
  // square: an isometric box; the lid label is mapped onto the top face with an affine matrix
  const A = [52, 176], B = [226, 112], C = [352, 182];
  const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
  const h = 64;
  const P = (pts: number[][]) => pts.map((p) => p.join(",")).join(" ");
  const u = [(C[0] - B[0]) / 200, (C[1] - B[1]) / 200];
  const v = [(A[0] - B[0]) / 200, (A[1] - B[1]) / 200];
  const m = `matrix(${u[0]} ${u[1]} ${v[0]} ${v[1]} ${B[0]} ${B[1]})`;
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="ms-art">
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset="1" stopColor="#000" stopOpacity=".1" />
        </linearGradient>
      </defs>
      <polygon points={P([A, D, [D[0], D[1] + h], [A[0], A[1] + h]])} fill={lid} />
      <polygon points={P([A, D, [D[0], D[1] + h], [A[0], A[1] + h]])} fill="#000" opacity=".18" />
      <polygon points={P([D, C, [C[0], C[1] + h], [D[0], D[1] + h]])} fill={lid} />
      <polygon points={P([D, C, [C[0], C[1] + h], [D[0], D[1] + h]])} fill="#000" opacity=".34" />
      <polygon points={P([A, B, C, D])} fill={lid} />
      <polygon points={P([A, B, C, D])} fill={`url(#s${id})`} />
      <g transform={m}>
        {label && (
          <text className="ms-art__lid" fill={ink} fontSize="40">
            <tspan x="26" y="74">{words[0]}</tspan>
            <tspan x="26" y="112">{words[1]}</tspan>
          </text>
        )}
        <text x="26" y="178" className="ms-art__mark" fill={ink} fontSize="15">MORSEL</text>
      </g>
      <Wrapped x={262} y={162} r={22} c={foils[0]} s={0.9} />
      <Wrapped x={300} y={128} r={-14} c={foils[1]} s={0.8} />
      <Wrapped x={170} y={232} r={8} c={foils[2]} s={0.85} />
    </svg>
  );
}

/** A chocolate bite cut in half: shell colour outside, filling (and optional bits) on the cut face. */
export function BiteArt({ shell, fill, bits }: { shell: Shell; fill: string; bits?: string }) {
  const s = SHELL[shell];
  const dots = bits ? [[96, 132], [128, 150], [150, 126], [180, 146], [112, 164], [166, 166]] : [];
  return (
    <svg viewBox="0 0 260 260" aria-hidden="true" className="ms-art">
      <ellipse cx="134" cy="204" rx="92" ry="12" fill="#000" opacity=".28" />
      {/* top */}
      <path d="M58 98 L118 70 L214 88 L156 118 Z" fill={s.top} stroke={s.top} strokeWidth="10" strokeLinejoin="round" />
      {/* right side */}
      <path d="M156 118 L214 88 L214 162 L156 196 Z" fill={s.side} stroke={s.side} strokeWidth="10" strokeLinejoin="round" />
      {/* cut face */}
      <path d="M58 98 L156 118 L156 196 L58 176 Z" fill={s.front} stroke={s.front} strokeWidth="10" strokeLinejoin="round" />
      <path d="M72 112 L142 126 L142 180 L72 166 Z" fill={fill} stroke={fill} strokeWidth="6" strokeLinejoin="round" />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 4 : 5.5} fill={bits} />
      ))}
      <path d="M70 90 L118 74 L180 86" stroke="#fff" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Foil-wrapped bar, torn open at one end to show the squares. */
export function BarArt() {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 600 420" aria-hidden="true" className="ms-art">
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f2f0" />
          <stop offset=".28" stopColor="#9c9c98" />
          <stop offset=".52" stopColor="#e7e7e4" />
          <stop offset=".8" stopColor="#7d7d79" />
          <stop offset="1" stopColor="#c9c9c5" />
        </linearGradient>
      </defs>
      <g transform="rotate(-32 300 210)">
        <rect x="64" y="150" width="470" height="122" rx="6" fill="#000" opacity=".12" transform="translate(10 16)" />
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={420 + i * 38} y="150" width="34" height="58" rx="4" fill="#f4ead2" />
              <rect x={420 + i * 38} y="214" width="34" height="58" rx="4" fill="#eadcbc" />
            </g>
          ))}
        </g>
        <path d="M64 150 H420 l10 12 -8 14 10 16 -8 18 10 16 -8 18 10 14 -6 14 H64 Z" fill={`url(#f${id})`} />
        <rect x="120" y="168" width="250" height="86" fill="#2a2a28" opacity=".9" />
        <text x="138" y="208" className="ms-art__lid" fill="#f4efe6" fontSize="34">MORSEL®</text>
        <text x="138" y="238" className="ms-art__mark" fill="#e8e1d2" fontSize="18">Liquorice Liv</text>
      </g>
    </svg>
  );
}

/** A case of protein bars: coloured sleeve, window onto the bars, two bars leaning in front. */
export function CaseArt({ color, accent, label }: { color: string; accent: string; label: string }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="ms-art">
      <ellipse cx="206" cy="300" rx="160" ry="16" fill="#000" opacity=".16" />
      <polygon points="56,170 270,128 350,160 136,206" fill={accent} />
      <polygon points="56,170 136,206 136,292 56,252" fill={accent} />
      <polygon points="136,206 350,160 350,246 136,292" fill={accent} />
      <polygon points="136,206 350,160 350,246 136,292" fill="#000" opacity=".28" />
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon key={i} points={`${150 + i * 38},${214 - i * 8} ${182 + i * 38},${207 - i * 8} ${182 + i * 38},${232 - i * 8} ${150 + i * 38},${239 - i * 8}`} fill={color} />
      ))}
      <polygon points="56,170 136,206 136,232 56,196" fill={color} />
      <text transform="matrix(1 .45 0 1 64 190)" className="ms-art__mark" fontSize="12" fill={accent}>MORSEL ACTIVE</text>
      <g transform="translate(212 278) rotate(-10)">
        <rect x="-96" y="-22" width="192" height="44" rx="4" fill={accent} />
        <rect x="-96" y="-22" width="70" height="44" rx="4" fill={color} />
        <text x="-14" y="6" className="ms-art__lid" fontSize="20" fill="#fff">{label}</text>
      </g>
    </svg>
  );
}
