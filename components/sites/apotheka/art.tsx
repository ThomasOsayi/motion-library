// Original line-art illustrations for Apotheka: rigged hands (lib/patterns/line-hand), logo, map outline.
import { LineHand } from "@/lib/patterns/line-hand";
import type { CSSProperties } from "react";

const INK = "#141414";
const xs = { stroke: INK, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
/* an extra mark that draws on with the hand and can flicker */
const M = ({ d, w = 3, fill }: { d: string; w?: number; fill?: string }) => <path className="lh-x" pathLength={1} {...xs} strokeWidth={w} fill={fill ?? "none"} d={d} />;

export type IlloName = "peace" | "thumb" | "heart" | "snap" | "wave" | "point" | "ok" | "fistbump" | "pill" | "question" | "mini";

const VB: Record<IlloName, string> = {
  peace: "-62 -163 141 249",
  thumb: "-76 -69 212 117",
  heart: "-71 -168 147 255",
  snap: "-88 -156 150 239",
  wave: "-114 -146 209 234",
  point: "-74 -162 129 243",
  ok: "-94 -150 150 232",
  fistbump: "-201 -147 403 294",
  pill: "-75 -168 156 256",
  question: "-60 -160 132 244",
  mini: "-58 -120 104 188",
};

export function Illo({ name, className, style }: { name: IlloName; className?: string; style?: CSSProperties }) {
  return (
    <svg className={`ap-illo ${className ?? ""}`} data-illo={name} viewBox={VB[name]} style={style} aria-hidden="true" overflow="visible">
      {name === "peace" && <LineHand id="a" pose="peace" rot={12} cuff="button">
        <g data-marks=""><M d="M-34 -132 l-7 -12" /><M d="M-18 -138 l0 -14" /><M d="M2 -134 l6 -12" /></g>
      </LineHand>}
      {name === "thumb" && <LineHand id="a" pose="thumb" x={58} y={0} rot={-90} flip cuff="stripe">
        <g data-marks=""><M d="M-40 -104 q-10 -6 -12 -18" /><M d="M-20 -110 q-2 -10 6 -18" /></g>
      </LineHand>}
      {name === "heart" && <>
        <LineHand id="a" pose="pinch" rot={18} cuff="plain" />
        <g data-prop=""><M w={3.2} fill="#ffa9e9" d="M-16 -128 C-32 -142 -48 -130 -40 -116 C-34 -106 -22 -100 -16 -92 C-10 -100 2 -106 8 -116 C16 -130 0 -142 -16 -128 Z" /></g>
        <g data-marks=""><M d="M-54 -134 l-10 -8" /><M d="M-38 -148 l-4 -12" /><M d="M-14 -150 l2 -12" /></g>
      </>}
      {name === "snap" && <>
        <LineHand id="a" pose="snap" rot={8} cuff="button" />
        <g data-marks=""><M d="M-58 -112 l-14 -8" /><M d="M-52 -128 l-8 -14" /><M d="M-36 -134 l0 -16" /><M d="M-66 -94 l-16 0" /></g>
      </>}
      {name === "wave" && <>
        <LineHand id="a" pose="spread" rot={-10} cuff="stripe" />
        <g data-marks=""><M d="M-82 -118 q-14 22 -6 46" /><M d="M-96 -126 q-18 30 -8 62" /><M d="M60 -134 q16 20 12 46" /><M d="M74 -140 q20 28 14 60" /></g>
      </>}
      {name === "point" && <>
        <LineHand id="a" pose="point" rot={4} cuff="button" />
        <g data-marks=""><M d="M-44 -136 q-10 16 -6 36" /><M d="M-58 -144 q-14 22 -8 48" /><M d="M16 -148 q12 16 10 38" /><M d="M30 -156 q16 22 12 50" /></g>
      </>}
      {name === "ok" && <>
        <LineHand id="a" pose="ok" rot={-6} cuff="plain" />
        <g data-marks=""><M d="M-74 -96 l-14 -6" /><M d="M-72 -116 l-12 -10" /><M d="M-58 -130 l-6 -14" /></g>
      </>}
      {name === "fistbump" && <>
        <g data-side="l"><LineHand id="l" pose="fist" x={-112} y={70} rot={62} cuff="button" /></g>
        <g data-side="r"><LineHand id="r" pose="fist" x={112} y={-70} rot={-118} cuff="stripe" /></g>
        <g data-marks=""><M d="M-8 -54 l-6 -16" /><M d="M10 -52 l8 -14" /><M d="M-26 -34 l-16 -6" /><M d="M24 30 l14 8" /><M d="M6 48 l6 16" /></g>
      </>}
      {name === "pill" && <>
        <LineHand id="a" pose="pinch" rot={22} cuff="stripe" />
        <g data-prop="" transform="translate(-10 -116) rotate(-38)">
          <path className="lh-x" pathLength={1} {...xs} strokeWidth={3.2} fill="#ffa9e9" d="M0 -22 L-11 -22 A11 11 0 0 0 -11 0 L0 0 Z" transform="translate(0 11)" />
          <path className="lh-x" pathLength={1} {...xs} strokeWidth={3.2} fill="#fff" d="M0 -22 L11 -22 A11 11 0 0 1 11 0 L0 0 Z" transform="translate(0 11)" />
        </g>
        <g data-marks=""><M d="M-46 -132 l-10 -8" /><M d="M-30 -146 l-4 -12" /><M d="M-6 -150 l4 -12" /></g>
      </>}
      {name === "question" && <>
        <LineHand id="a" pose="point" rot={10} cuff="plain" />
        <g data-marks=""><M w={4} d="M40 -142 c2 -16 26 -16 26 0 c0 12 -14 12 -14 26" /><M w={4} d="M52 -100 l0 0.5" /><M d="M-46 -128 q-10 16 -6 36" /></g>
      </>}
      {name === "mini" && <LineHand id="a" pose="point" rot={-8} cuff="plain" sw={4} hole={false} />}
    </svg>
  );
}

/* ---------- logo: letters with pill dots ---------- */
const WORD = "APOTHEKA".split("");
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`ap-logo ${className ?? ""}`} aria-label="Apotheka" role="img">
      {WORD.map((c, i) => (
        <span className="ap-logo__c" key={i} aria-hidden="true">
          <span className="ap-logo__dots">{(i === 7 ? [0, 1] : [0]).map((k) => <i key={k} />)}</span>
          <b>{c}</b>
        </span>
      ))}
    </span>
  );
}
export const LOGO_LETTERS = WORD;

/* ---------- map: a loose hand-drawn outline of Great Britain ---------- */
const COAST: [number, number][] = [
  [-5.7, 50.06], [-5.2, 49.96], [-4.14, 50.37], [-3.64, 50.22], [-3.4, 50.62], [-2.9, 50.72], [-2.45, 50.56], [-1.98, 50.7],
  [-1.4, 50.8], [-0.79, 50.73], [-0.14, 50.82], [0.25, 50.73], [0.97, 50.91], [1.32, 51.12], [1.44, 51.38], [0.7, 51.47],
  [0.9, 51.6], [1.15, 51.79], [1.28, 51.94], [1.57, 52.09], [1.75, 52.48], [1.3, 52.93], [0.5, 52.95], [0.2, 52.8],
  [0.34, 53.14], [0.12, 53.58], [-0.08, 54.12], [-0.61, 54.49], [-1.2, 54.69], [-1.43, 55.0], [-1.65, 55.5], [-2.0, 55.77],
  [-2.13, 55.9], [-2.5, 56.0], [-3.2, 55.98], [-2.58, 56.28], [-2.9, 56.45], [-2.46, 56.7], [-2.08, 57.14], [-1.77, 57.5],
  [-2.0, 57.69], [-2.52, 57.67], [-4.2, 57.48], [-3.77, 57.86], [-3.65, 58.12], [-3.08, 58.44], [-3.03, 58.64], [-3.37, 58.67],
  [-5.0, 58.62], [-5.25, 58.15], [-5.16, 57.9], [-5.7, 57.73], [-5.71, 57.28], [-5.83, 57.0], [-6.22, 56.73], [-5.47, 56.41],
  [-5.8, 55.3], [-5.6, 55.42], [-4.63, 55.46], [-5.03, 54.9], [-4.86, 54.64], [-3.6, 54.97], [-3.2, 54.95], [-3.64, 54.49],
  [-3.23, 54.11], [-2.86, 54.07], [-3.05, 53.82], [-3.0, 53.42], [-3.1, 53.36], [-3.86, 53.34], [-4.6, 53.4], [-4.68, 53.31],
  [-4.77, 52.8], [-4.06, 52.72], [-4.08, 52.41], [-4.67, 52.1], [-5.3, 51.88], [-5.1, 51.7], [-4.7, 51.67], [-4.2, 51.56],
  [-3.95, 51.6], [-3.17, 51.46], [-2.6, 51.58], [-2.98, 51.35], [-3.48, 51.2], [-4.53, 51.02], [-4.94, 50.54], [-5.48, 50.21],
];
export const MAP_W = 1000, MAP_H = 1720;
const K = 196, COS = Math.cos((54 * Math.PI) / 180);
export const project = (lon: number, lat: number): [number, number] => [(lon + 6.6) * COS * K + 150, (59.1 - lat) * K];
function catmull(pts: [number, number][]) {
  const n = pts.length, p = (i: number) => pts[(i + n) % n];
  let d = `M${p(0)[0].toFixed(1)} ${p(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = p(i - 1), p1 = p(i), p2 = p(i + 1), p3 = p(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
export const COAST_D = catmull(COAST.map(([a, b]) => project(a, b)));
