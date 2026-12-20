/* Original SVG artwork for the Ampleaf Power replica: mark, icons, hand-drawn strokes, tape, the Ampleaf Cell
   product drawing, the day / night house scene and the neighbourhood film layers. Nothing here is traced from the
   reference. */

import type { CSSProperties } from "react";

export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 132 28" fill="none" aria-label="Ampleaf Power" role="img">
      <rect x="1.5" y="1.5" width="129" height="25" rx="7" stroke="currentColor" strokeWidth="2.4" />
      <path d="M13 20.5c0-6.6 4.4-11 11-11.6-.4 6.8-4.6 11.2-11 11.6Zm0 0 7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="33" y="19.4" fill="currentColor" fontFamily="var(--al-sans)" fontWeight="700" fontSize="14.5" letterSpacing="-.2">ampleaf</text>
    </svg>
  );
}

/** a hand-drawn marker stroke (stretched under a phrase) */
export function Stroke({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 9.5C40 6 82 4.6 128 5.2c46 .5 98 2.6 170 1.3-48 3.6-118 4.2-170 4.8C86 11.8 44 12.6 2 9.5Z" fill="var(--al-orange-60)" />
    </svg>
  );
}

/** orange paper tape with a script word on it */
export function Tape({ word, className }: { word: string; className?: string }) {
  return (
    <span className={`al-tape ${className ?? ""}`}>
      <svg viewBox="0 0 96 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M5 8 2 3l9 1 8-3 9 3 10-3 9 2 10-2 9 3 9-2 9 2 8-1-3 6 4 7-3 7 3 7-4 7 3 6-8-1-9 3-9-2-10 2-9-2-10 3-9-3-9 2-8-3-8 1 3-6-3-7 3-7-3-7 4-7Z" fill="var(--al-orange-60)" />
      </svg>
      <span>{word}</span>
    </span>
  );
}

export const Chev = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const Play = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 40 40" aria-hidden="true"><path d="M13 8.5v23a1.5 1.5 0 0 0 2.3 1.3l18-11.5a1.5 1.5 0 0 0 0-2.6l-18-11.5A1.5 1.5 0 0 0 13 8.5Z" /></svg>
);

/* chip icons: a tinted disc with a stroke that draws on */
export function ChipRise() {
  return (
    <svg viewBox="0 0 31 31" aria-hidden="true">
      <circle className="al-chip-disc" cx="15.5" cy="15.5" r="15" />
      <path className="al-chip-zig" pathLength={1} d="M7 21.5 12.5 15l4 3.5L23.5 10" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="al-chip-tip" pathLength={1} d="M18.5 10h5v5" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function ChipBolt() {
  return (
    <svg viewBox="0 0 31 31" aria-hidden="true">
      <circle className="al-chip-disc" cx="15.5" cy="15.5" r="15" />
      <path className="al-chip-zig" pathLength={1} d="M17.5 6.5 10 17h6l-2.5 7.5" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="al-chip-tip" pathLength={1} d="m13.5 24.5 7.5-10.5" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* line icons for the feature list (24px) */
export const IcoCharge = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7.5h3M4 16.5h3M4 7.5v9M17 7.5h3v9h-3M20 10.5h1.5v3H20" /><path d="m13 6.5-3 5.5h4l-3 5.5" />
  </svg>
);
export const IcoClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);
export const IcoWeather = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 16.5a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 10a3.3 3.3 0 0 1-.5 6.5" /><path d="m13 13-2 3.5h3l-2 3.5" />
  </svg>
);
export const IcoDollar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M12 3.5v17M16 7.5c-.6-1.5-2.1-2.3-4-2.3-2.4 0-4 1.2-4 3.1 0 4.4 8.3 2.4 8.3 7 0 2-1.8 3.3-4.3 3.3-2.1 0-3.8-.9-4.4-2.6" /></svg>
);

/* inline sentence icons (colour, hand-drawn feel) */
export function CellPic({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 54 56" aria-hidden="true">
      <path d="M8 14 27 6l19 8v32l-19 8-19-8Z" fill="#d9d9d4" />
      <path d="M27 22 46 14v32l-19 8Z" fill="#b9bab3" />
      <path d="M8 14 27 22v32L8 46Z" fill="#ecebe6" />
      <path d="M8 14 27 6l19 8-19 8Z" fill="#f7f6f2" />
      <path d="M13 19.5 21 23v5l-8-3.5Z" fill="var(--al-green-60)" />
      <path d="M8 14 27 22l19-8M27 22v32" fill="none" stroke="#8f908a" strokeWidth=".8" />
    </svg>
  );
}
export function HouseIco({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 44" aria-hidden="true">
      <path d="M6 22 24 8l18 14v20H6Z" fill="#7d8fa6" />
      <path d="M42 22 24 8h22l16 14Z" fill="var(--al-orange-60)" />
      <path d="M42 22h20v20H42Z" fill="#5d708a" />
      <path d="M2 24 24 6l20 16" fill="none" stroke="#c95420" strokeWidth="3" strokeLinejoin="round" />
      <path d="M17 30h7v12h-7Z" fill="#35475f" /><path d="M48 27h7v6h-7Z" fill="#f9d77d" /><path d="M28 27h7v6h-7Z" fill="#f9d77d" />
    </svg>
  );
}
export function BoltIco({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 26 40" aria-hidden="true">
      <path d="M17 2 4 22h8l-3 16 14-22h-8Z" fill="none" stroke="var(--al-orange-40)" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}
export function DollarIco({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="none" stroke="var(--al-orange-40)" strokeWidth="2.2" />
      <path d="M20 10v20M24.5 14.5c-.7-1.5-2.3-2.3-4.5-2.3-2.6 0-4.3 1.3-4.3 3.3 0 4.6 9.2 2.6 9.2 7.4 0 2-1.9 3.4-4.8 3.4-2.3 0-4.1-1-4.8-2.8" fill="none" stroke="var(--al-orange-40)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function TowerIco({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 34 40" aria-hidden="true">
      <path d="M17 3 8 37M17 3l9 34M5 11h24M7 19h20M10.5 27h13M8 37h18M8 11l16 8M26 11 10 19M10 19l13 8M24 19l-13 8" fill="none" stroke="var(--al-orange-40)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** a vertical hand-drawn orange rule for the sign-up steps */
export function Rule({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 2c2.4 30 1.2 60 2.4 98 1 34 .4 66 1.8 98l-3.4.2C3.6 164 3.2 132 2.6 100 1.8 64 1.2 32 1.6 2.2Z" fill="var(--al-orange-60)" />
    </svg>
  );
}

/** masking-tape strip for the crew collage */
export function Strip({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 6 9 2l8 4 9-3 9 3 10-2 9 3 10-3 9 2 10-2 9 3 9-2 10 2 9-3 9 3 10-2 9 3 8-2 9 3 9-2 5 4-3 8 3 9-3 9 3 9-3 8 3 6-6 3-8-3-9 3-10-2-9 2-9-3-10 3-9-2-9 2-10-3-9 3-9-2-10 2-9-3-9 3-10-2-9 3-8-3-7 2-4-5 3-8-3-9 3-9-3-9 3-8Z" fill="#e8e2cf" opacity=".86" />
    </svg>
  );
}

export function Stars() {
  return (
    <svg viewBox="0 0 113 21" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} transform={`translate(${i * 23} 0)`} d="m10.5 1 2.8 6 6.5.7-4.9 4.4 1.4 6.4-5.8-3.3-5.7 3.3 1.4-6.4L1.3 7.7 7.8 7Z" />
      ))}
    </svg>
  );
}

/* ---------- the Ampleaf Cell, a three-quarter product drawing with dimension call-outs ---------- */
export function CellDrawing({ dims }: { dims?: boolean }) {
  return (
    <svg viewBox="0 0 640 560" className="al-celldraw" role="img" aria-label="Drawing of the Ampleaf Cell home battery">
      <defs>
        <linearGradient id="al-cf" x1="0" x2="1"><stop offset="0" stopColor="#f6f5f1" /><stop offset="1" stopColor="#e3e2dc" /></linearGradient>
        <linearGradient id="al-cs" x1="0" x2="1"><stop offset="0" stopColor="#c9cac3" /><stop offset="1" stopColor="#b2b3ac" /></linearGradient>
      </defs>
      <ellipse cx="330" cy="500" rx="250" ry="26" fill="#000" opacity=".12" />
      <path d="M130 170 330 120l190 60v300l-190 40-200-60Z" fill="url(#al-cf)" />
      <path d="M330 180 520 180v300l-190 40Z" fill="url(#al-cs)" />
      <path d="M130 170 330 180v280l-200-60Z" fill="url(#al-cf)" />
      <path d="M130 170 330 120l190 60-190 0Z" fill="#fbfaf7" />
      <path d="M130 170c0-22 14-36 40-44l160-6c28 2 50 14 62 28" fill="none" stroke="#d2d1cb" strokeWidth="2" />
      <path d="M130 250 330 262v-4l-200-12Z" fill="#9c9d96" opacity=".55" />
      <path d="M330 262l190-6v-4l-190 6Z" fill="#8a8b84" opacity=".55" />
      <rect x="168" y="196" width="120" height="40" rx="10" transform="skewY(3.4)" fill="#f1f0eb" stroke="#cfcec7" />
      <path d="M196 214c0-7 4.5-11.4 11.4-12-.4 7-4.8 11.6-11.4 12Zm0 0 7-7" transform="skewY(3.4)" fill="none" stroke="var(--al-green-60)" strokeWidth="2.6" strokeLinecap="round" />
      <text x="214" y="225" transform="skewY(3.4)" fill="#7f8a7a" fontFamily="var(--al-sans)" fontWeight="700" fontSize="15">ampleaf</text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M${352 + i * 18} ${300 - i * 0.6}v118`} stroke="#a3a49d" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      ))}
      {dims && (
        <g fill="none" stroke="var(--al-orange-60)" strokeWidth="1.6" fontFamily="var(--al-sans)" fontSize="15" fontWeight="600">
          <path d="M104 178v226M98 178h12M98 404h12" />
          <text x="40" y="296" fill="var(--al-orange-60)" stroke="none">36.4" H</text>
          <path d="M132 440 324 494M128 434l8 12M320 488l8 12" />
          <text x="184" y="500" fill="var(--al-orange-60)" stroke="none">31.2" W</text>
          <path d="M342 110 524 166M338 104l8 12M520 160l8 12" />
          <text x="452" y="122" fill="var(--al-orange-60)" stroke="none">22.6" L</text>
        </g>
      )}
    </svg>
  );
}

/* ---------- day / night house scene for the grid toggle (920 x 558) ---------- */
function HouseScene({ night }: { night: boolean }) {
  const sky = night ? "#27324d" : "#f7dcbc";
  const sky2 = night ? "#3a4566" : "#fbe9d3";
  const ground = night ? "#1c3d28" : "#2f6b3b";
  const wall = night ? "#53627c" : "#8ea3bd";
  const wallSide = night ? "#3f4c64" : "#6f86a3";
  const roof = night ? "#a2552e" : "#e8692e";
  const roofSide = night ? "#7c3f22" : "#c4521f";
  const trim = night ? "#c9ced8" : "#f4efe4";
  const win = night ? "#ffd27a" : "#dfe7ef";
  const winGlow = night ? "#ffbf52" : "transparent";
  return (
    <svg viewBox="0 0 920 558" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`al-sky-${night}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky} /><stop offset="1" stopColor={sky2} /></linearGradient>
        <radialGradient id={`al-glow-${night}`}><stop offset="0" stopColor={winGlow} stopOpacity=".55" /><stop offset="1" stopColor={winGlow} stopOpacity="0" /></radialGradient>
        <pattern id={`al-grain-${night}`} width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#000" opacity=".06" /><circle cx="4" cy="4" r=".6" fill="#fff" opacity=".05" /></pattern>
      </defs>
      <rect width="920" height="558" fill={`url(#al-sky-${night})`} />
      {night && [[90, 60], [180, 110], [260, 40], [420, 70], [520, 30], [640, 90], [760, 50], [850, 120], [330, 130], [60, 170]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 ? 1.4 : 2} fill="#fff" opacity=".8" />
      ))}
      {/* wires and pole */}
      <path d="M0 150C80 160 140 164 182 158M182 158c160 24 360 40 738 30M0 175c70 10 130 12 182 6M182 182c170 22 380 34 738 26" fill="none" stroke={night ? "#8b93a8" : "#6b5a4a"} strokeWidth="1.6" opacity=".8" />
      <path d="M178 110h10v260h-10Z" fill={night ? "#4b4038" : "#7a5b44"} />
      <path d="M152 142h62v7h-62ZM158 170h50v6h-50Z" fill={night ? "#4b4038" : "#7a5b44"} />
      {/* ground */}
      <path d="M0 330h920v228H0Z" fill={ground} />
      <path d="M0 330h920v228H0Z" fill={`url(#al-grain-${night})`} />
      {/* tree */}
      <path d="M78 380c-40-6-58-46-34-76-10-34 22-62 52-50 18-28 66-22 72 14 34 6 40 54 12 72 4 34-44 52-70 32-10 8-22 10-32 8Z" fill={night ? "#163522" : "#24502d"} />
      <path d="M110 360v60" stroke={night ? "#2a2a22" : "#3b3227"} strokeWidth="8" />
      <IsoHouse c={{ wall, wallSide, roof, roofSide, trim, win, winGlow, night }} />
      {/* bushes */}
      <path d="M250 486c-10-24 16-36 32-26 6-20 40-20 44 4 22-6 34 18 18 30Z" fill={night ? "#163522" : "#3c7a43"} />
      <path d="M640 512c-8-20 14-30 28-22 6-16 34-16 36 4 18-4 28 14 14 24Z" fill={night ? "#163522" : "#3c7a43"} />
    </svg>
  );
}

type HouseColours = { wall: string; wallSide: string; roof: string; roofSide: string; trim: string; win: string; winGlow: string; night: boolean };
/** a small isometric house built from one projection, so every face lines up */
function IsoHouse({ c }: { c: HouseColours }) {
  const cx = 500, cy = 292, W = 180, D = 236, H = 118, R = 92, O = 16;
  const P = (x: number, y: number, z: number) => `${(cx + (x - y) * 0.866).toFixed(1)},${(cy + (x + y) * 0.5 - z).toFixed(1)}`;
  const poly = (pts: [number, number, number][]) => pts.map((p) => P(...p)).join(" ");
  // rectangle on the front gable (plane y = D): x0..x1, z0..z1
  const fr = (x0: number, x1: number, z0: number, z1: number) => poly([[x0, D, z0], [x1, D, z0], [x1, D, z1], [x0, D, z1]]);
  // rectangle on the side wall (plane x = W): y0..y1, z0..z1
  const sd = (y0: number, y1: number, z0: number, z1: number) => poly([[W, y0, z0], [W, y1, z0], [W, y1, z1], [W, y0, z1]]);
  const glow = c.night;
  return (
    <g>
      <polygon points={poly([[W + 70, -10, 0], [W + 70, D + 30, 0], [-10, D + 30, 0]])} fill="#000" opacity=".1" />
      {/* front gable wall */}
      <polygon points={poly([[0, D, 0], [W, D, 0], [W, D, H], [W / 2, D, H + R], [0, D, H]])} fill={c.wall} />
      {/* side wall */}
      <polygon points={poly([[W, 0, 0], [W, D, 0], [W, D, H], [W, 0, H]])} fill={c.wallSide} />
      {/* roof: far slope, then near slope, with an overhang */}
      <polygon points={poly([[-O * 0.8, -O, H - O * 0.5], [W / 2, -O, H + R], [W / 2, D + O, H + R], [-O * 0.8, D + O, H - O * 0.5]])} fill={c.roofSide} />
      <polygon points={poly([[W / 2, -O, H + R], [W + O * 0.8, -O, H - O * 0.5], [W + O * 0.8, D + O, H - O * 0.5], [W / 2, D + O, H + R]])} fill={c.roof} />
      <polygon points={poly([[-O * 0.8, D + O, H - O * 0.5], [W / 2, D + O, H + R], [W + O * 0.8, D + O, H - O * 0.5], [W + O * 0.8, D + O, H - O * 0.5 - 7], [W / 2, D + O, H + R - 9], [-O * 0.8, D + O, H - O * 0.5 - 7]])} fill={c.roofSide} />
      {/* front: arched door, two windows, round attic window */}
      <polygon points={fr(66, 112, 0, 64)} fill={c.night ? "#2b3850" : "#3d5272"} />
      <polygon points={fr(74, 104, 40, 60)} fill={c.win} />
      <polygon points={fr(14, 50, 52, 96)} fill={c.win} stroke={c.trim} strokeWidth="4" />
      <polygon points={fr(130, 166, 52, 96)} fill={c.win} stroke={c.trim} strokeWidth="4" />
      <polygon points={fr(74, 106, H + 18, H + 50)} fill={c.win} stroke={c.trim} strokeWidth="4" />
      {/* side: three windows */}
      {[24, 96, 168].map((y) => <polygon key={y} points={sd(y, y + 44, 50, 98)} fill={c.win} stroke={c.trim} strokeWidth="4" />)}
      {/* porch light */}
      <circle cx={(cx + (122 - D) * 0.866).toFixed(1)} cy={(cy + (122 + D) * 0.5 - 70).toFixed(1)} r="4.5" fill={c.night ? "#ffd27a" : "#e8692e"} />
      {glow && (
        <g fill={`url(#al-glow-true)`}>
          {[[32, D, 74], [148, D, 74], [W, 46, 74], [W, 118, 74], [W, 190, 74], [90, D, 30]].map(([x, y, z], i) => {
            const [px, py] = P(x, y, z).split(",").map(Number);
            return <ellipse key={i} cx={px} cy={py} rx="58" ry="46" />;
          })}
        </g>
      )}
      {/* the Ampleaf Cell beside the side wall, with its cable */}
      <polygon points={poly([[W + 22, D - 92, 0], [W + 22, D - 46, 0], [W + 22, D - 46, 58], [W + 22, D - 92, 58]])} fill={c.night ? "#b9bcc4" : "#eeede8"} />
      <polygon points={poly([[W + 22, D - 46, 0], [W + 56, D - 46, 0], [W + 56, D - 46, 58], [W + 22, D - 46, 58]])} fill={c.night ? "#9a9ea8" : "#d3d2cb"} />
      <polygon points={poly([[W + 22, D - 92, 58], [W + 56, D - 92, 58], [W + 56, D - 46, 58], [W + 22, D - 46, 58]])} fill={c.night ? "#d6d8de" : "#fbfaf6"} />
      <polygon points={poly([[W + 22, D - 84, 40], [W + 22, D - 70, 40], [W + 22, D - 70, 46], [W + 22, D - 84, 46]])} fill={c.night ? "#9cf27a" : "#77a45a"} />
      <path d={`M${P(W + 22, D - 92, 30)} Q${P(W + 8, D - 110, 34)} ${P(W, D - 116, 52)}`} fill="none" stroke="#2b2b2b" strokeWidth="4" />
    </g>
  );
}

export const HouseDay = () => <HouseScene night={false} />;
export const HouseNight = () => <HouseScene night />;

/* ---------- neighbourhood film: skyline, a wide field of roofs and trees, one home that stays lit ---------- */
const winPath = (w: number, h: number) => `M${w * 0.12} ${h * 0.66}h${w * 0.14}v${h * 0.2}h-${w * 0.14}ZM${w * 0.62} ${h * 0.66}h${w * 0.14}v${h * 0.2}h-${w * 0.14}Z`;
function rng(seed: number) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

export function Neighbourhood() {
  const r = rng(7);
  const roofs: { x: number; y: number; w: number; h: number; c: string; lit: boolean; tone: number }[] = [];
  for (let row = 0; row < 11; row++) {
    const y = 560 + row * row * 3.2 + row * 30;
    const scale = 0.55 + row * 0.13;
    let x = -60 + r() * 60;
    while (x < 1660) {
      const w = (58 + r() * 50) * scale;
      roofs.push({ x, y: y + r() * 8, w, h: w * (0.42 + r() * 0.12), c: r() > 0.55 ? "#e9e6dc" : r() > 0.5 ? "#7d97b8" : "#c9d2dc", lit: r() > 0.9, tone: r() });
      x += w + (18 + r() * 40) * scale;
    }
  }
  const trees: { x: number; y: number; s: number }[] = [];
  for (let i = 0; i < 70; i++) trees.push({ x: r() * 1600, y: 560 + r() * 380, s: 0.6 + r() * 1.3 });
  trees.sort((a, b) => a.y - b.y);
  const sky: [number, number][] = [];
  let sx = 0;
  while (sx < 1600) { const w = 14 + r() * 36; const h = 10 + r() * (sx > 900 && sx < 1250 ? 120 : 46); sky.push([sx, h]); sx += w; }
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="al-nf-svg">
      <defs>
        <linearGradient id="al-nf-horizon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f07a3a" stopOpacity="0" /><stop offset=".6" stopColor="#f07a3a" stopOpacity=".9" /><stop offset="1" stopColor="#f5a05a" /></linearGradient>
        <radialGradient id="al-nf-win"><stop offset="0" stopColor="#ffc674" stopOpacity=".55" /><stop offset="1" stopColor="#ffb05c" stopOpacity="0" /></radialGradient>
      </defs>
      <rect className="al-nf-horizon" x="0" y="420" width="1600" height="140" fill="url(#al-nf-horizon)" />
      <path className="al-nf-skyline" d={`M0 560 ${sky.map(([x, h], i) => `L${x} ${560 - h} L${x + 12 + (i % 3) * 6} ${560 - h}`).join(" ")} L1600 560Z`} fill="#3f5f78" />
      <path d="M0 556h1600v344H0Z" fill="#8eac6a" />
      <path d="M0 556c300 10 600 4 900 12 260 6 480 0 700-6v38H0Z" fill="#a9c079" opacity=".6" />
      {roofs.map((h, i) => (
        <g key={i} transform={`translate(${h.x.toFixed(1)} ${h.y.toFixed(1)})`}>
          <path d={`M0 ${h.h * 0.55}L${h.w * 0.22} 0H${h.w * 0.78}L${h.w} ${h.h * 0.55}Z`} fill={h.c} />
          <path d={`M0 ${h.h * 0.55}H${h.w}V${h.h}H0Z`} fill={h.tone > 0.5 ? "#f3f1ea" : "#dcd8cd"} />
          <path d={winPath(h.w, h.h)} className="al-nf-win" />
        </g>
      ))}
      {trees.map((t, i) => (
        <g key={i} transform={`translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) scale(${t.s.toFixed(2)})`}>
          <path d="M-18 0c-14-4-16-22-4-30-2-16 16-26 28-16 12-10 30 0 26 16 12 8 8 26-6 30Z" fill={i % 3 ? "#2f6b3b" : "#3f7f44"} />
          <path d="M-2 -2v10" stroke="#3b3227" strokeWidth="3" />
        </g>
      ))}
      {/* the hero home, front row centre-right */}
      <g transform="translate(980 790) scale(2.1)">
        <path d="M0 30 28 4h52l28 26Z" fill="#7d97b8" />
        <path d="M0 30h108v40H0Z" fill="#f3f1ea" />
        <path d="M112 50l12-4 12 4v20l-12 4-12-4Z" fill="#f7f6f1" />
        <path d="M115 56l6 2v3l-6-2Z" fill="#77a45a" />
      </g>
      <rect className="al-nf-nightrect" x="0" y="0" width="1600" height="900" fill="#0b1424" opacity="0" />
      {roofs.filter((h) => h.lit).map((h, i) => (
        <path key={i} transform={`translate(${h.x.toFixed(1)} ${h.y.toFixed(1)})`} d={winPath(h.w, h.h)} className="al-nf-lit" />
      ))}
      <path className="al-nf-lit" transform="translate(980 790) scale(2.1)" d="M14 40h18v16H14ZM46 40h18v16H46ZM78 40h18v16H78Z" />
      <ellipse className="al-nf-glow" cx="1094" cy="905" rx="210" ry="110" fill="url(#al-nf-win)" />
    </svg>
  );
}
