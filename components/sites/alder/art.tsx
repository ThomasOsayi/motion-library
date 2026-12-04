/* Original SVG art for the Alder Ridge replica: logo, fox mascot (sitting and leaping), fir silhouettes,
   illustrated map card, three campus maps, footer fence and the icon set. Drawn for this replica. */
import type { ReactNode } from "react";

/* ---------- deterministic fir silhouettes ---------- */
function rnd(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
/** one jagged fir: tiers of drooping branches, x = centre, b = ground line */
export function firPath(x: number, b: number, h: number, w: number, tiers = 6) {
  const top = b - h, pts: string[] = [`M${x.toFixed(1)},${top.toFixed(1)}`];
  const left: string[] = [], right: string[] = [];
  for (let i = 1; i <= tiers; i++) {
    const y = top + (h * 0.92 * i) / tiers, half = (w / 2) * (0.28 + 0.72 * (i / tiers)), inner = half * 0.55;
    const yi = y - (h / tiers) * 0.38;
    right.push(`L${(x + inner).toFixed(1)},${yi.toFixed(1)}`, `L${(x + half).toFixed(1)},${y.toFixed(1)}`);
    left.unshift(`L${(x - half).toFixed(1)},${y.toFixed(1)}`, `L${(x - inner).toFixed(1)},${yi.toFixed(1)}`);
  }
  const tw = Math.max(1.5, w * 0.05);
  return pts.concat(right, [`L${(x + tw).toFixed(1)},${(b - h * 0.08).toFixed(1)}`, `L${(x + tw).toFixed(1)},${b}`, `L${(x - tw).toFixed(1)},${b}`, `L${(x - tw).toFixed(1)},${(b - h * 0.08).toFixed(1)}`], left, ["Z"]).join("");
}
/** a band of firs across a W x H box, tallest at the edges when `valley` is set */
export function firBand(W: number, H: number, o: { seed?: number; n?: number; min?: number; max?: number; valley?: boolean } = {}) {
  const r = rnd(o.seed ?? 7), n = o.n ?? 28, min = o.min ?? 0.35, max = o.max ?? 0.95;
  let d = "";
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 + (r() - 0.5) * 0.8) * (W / n);
    let k = min + r() * (max - min);
    if (o.valley) { const e = Math.abs(x / W - 0.5) * 2; k *= 0.45 + 0.75 * e; }
    const h = H * Math.min(1, k), w = h * (0.34 + r() * 0.12);
    d += firPath(x, H, h, w, 5 + Math.round(r() * 3));
  }
  return d;
}

export const Firs = ({ w = 1440, h = 260, fill = "currentColor", seed = 7, n = 28, min, max, valley, className = "" }: { w?: number; h?: number; fill?: string; seed?: number; n?: number; min?: number; max?: number; valley?: boolean; className?: string }) => (
  <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d={firBand(w, h, { seed, n, min, max, valley })} fill={fill} />
  </svg>
);

/* ---------- logo ---------- */
export const MarkSvg = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 50" fill="currentColor" aria-hidden="true">
    <path d={firPath(22, 34, 32, 17, 5) + firPath(34, 32, 28, 15, 5) + firPath(12, 36, 22, 12, 4) + firPath(45, 35, 22, 12, 4) + firPath(54, 37, 15, 9, 3)} />
    <path d="M2 38c14-5 34-6 60-2v3C38 36 18 37 2 42z" />
    <path d="M2 44c16-5 36-6 60-2v3C38 42 18 43 2 48z" />
  </svg>
);

export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`logo ${className}`}>
    <MarkSvg className="logo_mark" />
    <span className="logo_t">
      <span className="logo_the">The</span>
      <span className="logo_name">Alder Ridge School</span>
      <span className="logo_est">Est. 1971</span>
    </span>
  </span>
);

/* ---------- fox mascot, sitting, rises out of a green disc ---------- */
export const FoxDisc = () => (
  <svg className="foxdisc" viewBox="0 0 200 230" aria-hidden="true">
    <defs>
      <clipPath id="ar-fox-clip">
        <circle cx="100" cy="134" r="92" />
        <rect x="0" y="0" width="200" height="134" />
      </clipPath>
    </defs>
    <circle cx="100" cy="134" r="92" fill="#6fa34a" />
    <g clipPath="url(#ar-fox-clip)">
      <g className="foxdisc_fox">
        {/* tail */}
        <path d="M128 212c44-2 66-34 50-76-4 32-24 52-58 54z" fill="#d46f33" />
        <path d="M178 136c8 20 4 40-10 54-2-18 4-38 10-54z" fill="#f7ead6" />
        {/* body */}
        <path d="M62 134c-8 34-6 66 0 98h76c6-32 8-64 0-98-12 10-24 14-38 14s-26-4-38-14z" fill="#d9783a" />
        <path d="M80 142c12 8 28 8 40 0 6 30 4 60-2 90H82c-6-30-8-60-2-90z" fill="#f7ead6" />
        <path d="M84 150l5 6 5-6 6 6 6-6 5 6 5-6" fill="none" stroke="#e9d3b4" strokeWidth="2" strokeLinejoin="round" />
        <path d="M86 172l4 5 5-5 5 5 5-5 5 5 4-5" fill="none" stroke="#e9d3b4" strokeWidth="2" strokeLinejoin="round" />
        {/* ears */}
        <path d="M54 82 44 18l46 36z" fill="#d9783a" />
        <path d="M146 82l10-64-46 36z" fill="#d9783a" />
        <path d="M58 70 52 32l26 22z" fill="#4a2a1f" />
        <path d="M142 70l6-38-26 22z" fill="#4a2a1f" />
        {/* head */}
        <path d="M50 84c2-26 22-36 50-36s48 10 50 36c1 18-12 30-26 38l-14 12c-6 5-14 5-20 0l-14-12c-14-8-27-20-26-38z" fill="#e0823f" />
        <path d="M50 88c10 10 26 16 38 34l12 12 12-12c12-18 28-24 38-34-2 16-14 26-26 34l-14 12c-6 5-14 5-20 0l-14-12c-12-8-24-18-26-34z" fill="#f7ead6" />
        <path d="M70 64c8-4 16-4 22 2M130 64c-8-4-16-4-22 2" stroke="#b9572a" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* eyes */}
        <circle cx="80" cy="88" r="11" fill="#f4b41a" />
        <circle cx="120" cy="88" r="11" fill="#f4b41a" />
        <circle cx="80" cy="89" r="6" fill="#2b1a12" />
        <circle cx="120" cy="89" r="6" fill="#2b1a12" />
        <circle cx="82.5" cy="86" r="2.2" fill="#fff" />
        <circle cx="122.5" cy="86" r="2.2" fill="#fff" />
        <path d="M93 128c4-3 10-3 14 0-2 5-5 7-7 7s-5-2-7-7z" fill="#2b1a12" />
        {/* paws */}
        <ellipse cx="84" cy="224" rx="11" ry="7" fill="#4a2a1f" />
        <ellipse cx="116" cy="224" rx="11" ry="7" fill="#4a2a1f" />
      </g>
    </g>
  </svg>
);

/* ---------- leaping fox for the about collage ---------- */
export const FoxLeap = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 200 120" aria-hidden="true">
    <path d="M52 62C30 40 8 38 0 52c8 18 28 24 50 20z" fill="#d46f33" />
    <path d="M0 52c4-8 12-10 20-9-6 6-10 12-12 20-4-2-6-6-8-11z" fill="#f7ead6" />
    <path d="M56 66 26 92l-4-4 4-4-2-2 26-24z" fill="#4a2a1f" />
    <path d="M70 70 52 100l-5-3 3-4-2-2 14-26z" fill="#5a3424" />
    <path d="M118 70l30 16 3-5-3-3 2-3-26-14z" fill="#4a2a1f" />
    <path d="M108 72l24 24 4-4-2-3 2-2-22-22z" fill="#5a3424" />
    <path d="M44 60c12-16 40-22 70-18 14 2 24 6 30 12-6 14-24 22-52 24-22 2-40-4-48-18z" fill="#d9783a" />
    <path d="M60 72c20 6 46 6 70-6-8 10-24 14-42 15-12 1-22-2-28-9z" fill="#f7ead6" />
    <path d="M122 50c10-14 28-18 42-10l20 10c-6 8-16 12-28 14-14 2-28-2-34-14z" fill="#e0823f" />
    <path d="M152 58l32-8c-6 10-16 16-28 16-6 0-10-2-12-6z" fill="#f7ead6" />
    <path d="M134 44l2-24 16 18z" fill="#d9783a" />
    <path d="M138 40l1-12 8 9z" fill="#4a2a1f" />
    <path d="M146 40 154 20l8 20z" fill="#d9783a" />
    <circle cx="157" cy="47" r="3" fill="#2b1a12" />
    <circle cx="158" cy="46" r="1" fill="#fff" />
    <circle cx="184" cy="50" r="3" fill="#2b1a12" />
  </svg>
);

/* ---------- illustrated map card (about collage) ---------- */
const Ribbon = ({ x, y, w, rot, fill, text, size = 16, tail = "#b9781a" }: { x: number; y: number; w: number; rot: number; fill: string; text: string; size?: number; tail?: string }) => {
  const h = size * 1.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M-10 ${h * 0.25}h14v${h}h-14l6-${h / 2}z`} fill={tail} />
      <path d={`M${w + 10} ${h * 0.25}h-14v${h}h14l-6-${h / 2}z`} fill={tail} />
      <path d={`M0 0h${w}v${h}H0z`} fill={fill} />
      <text x={w / 2} y={h * 0.7} textAnchor="middle" fontFamily="var(--ar-serif), Georgia, serif" fontWeight="600" fontSize={size} fill="#21201f">{text}</text>
    </g>
  );
};

export const MapCard = ({ big, r1, r2 }: { big: string; r1: string; r2: string }) => (
  <svg className="mapcard" viewBox="0 0 320 330" aria-hidden="true">
    <rect width="320" height="330" fill="#f1d9a8" />
    <path d="M0 0h120c-10 30 8 50-6 80-12 26-44 30-44 64 0 30 30 44 22 80-6 30-40 40-38 106H0z" fill="#7fc3d6" />
    <path d="M320 0v90c-30 4-46 30-40 60 6 34 40 40 40 70v110H250c20-40-10-70 10-110 16-34-30-60-10-110 8-22 30-30 30-110z" fill="#7fc3d6" />
    <path d="M110 0c-8 30 10 52-4 80-12 26-44 32-44 64 0 30 30 46 22 80-6 30-38 42-36 106" fill="none" stroke="#f7ead6" strokeWidth="5" strokeDasharray="1 9" strokeLinecap="round" />
    <path d="M150 330c10-50 60-60 70-110 8-40-30-70-20-120 6-30 30-50 30-100" fill="none" stroke="#e5c287" strokeWidth="10" />
    <path d="M150 330c10-50 60-60 70-110 8-40-30-70-20-120 6-30 30-50 30-100" fill="none" stroke="#fff6e4" strokeWidth="2" strokeDasharray="6 6" />
    {/* lighthouse */}
    <g transform="translate(118 46)">
      <ellipse cx="22" cy="132" rx="34" ry="8" fill="#e5c287" />
      <path d="M10 130 14 30h16l4 100z" fill="#fff8ee" />
      <path d="M12 104h20l1 14H11zM13 70h18l1 14H12zM14 40h16v14H14z" fill="#c4473a" />
      <path d="M12 30h20v-8H12z" fill="#2f3a3a" />
      <path d="M14 22h16l-2-12h-12z" fill="#ffe28a" />
      <path d="M10 10h24L22 0z" fill="#c4473a" />
      <path d="M16 130v-12h12v12z" fill="#2f3a3a" />
    </g>
    <Ribbon x={176} y={150} w={92} rot={18} fill="#e5a56b" tail="#a8673a" text={r2} size={13} />
    <Ribbon x={150} y={196} w={110} rot={-8} fill="#9fc98a" tail="#5f8a4c" text={r1} size={13} />
    <Ribbon x={58} y={244} w={150} rot={6} fill="#fdb813" text={big} size={22} />
    {/* pin */}
    <g transform="translate(262 54)">
      <ellipse cx="0" cy="44" rx="7" ry="3" fill="rgba(0,0,0,.18)" />
      <path d="M0 44C-6 30-22 22-22 4a22 22 0 0 1 44 0c0 18-16 26-22 40z" fill="#005829" />
      <circle cx="0" cy="3" r="15" fill="#0b6b36" />
      <g transform="translate(-13 -9) scale(.42)" fill="#fff"><path d={firPath(22, 34, 32, 17, 5) + firPath(34, 32, 28, 15, 5) + firPath(12, 36, 22, 12, 4) + firPath(45, 35, 22, 12, 4)} /><path d="M2 38c14-5 34-6 60-2v3C38 36 18 37 2 42z" /></g>
    </g>
  </svg>
);

/* ---------- campus maps (Local / Regional / Global) ---------- */
const MapRibbon = ({ x, y, w, rot, fill, text, size }: { x: number; y: number; w: number; rot: number; fill: string; text: string; size: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={`M0 0h${w}l-14 ${size * 0.95}L${w} ${size * 1.9}H0l10-${size * 0.95}z`} fill={fill} />
    <text x={w / 2 - 4} y={size * 1.3} textAnchor="middle" fontFamily="var(--ar-serif), Georgia, serif" fontWeight="600" fontSize={size} fill="#21201f">{text}</text>
  </g>
);
const tinyTree = (x: number, y: number, s = 1) => `M${x} ${y - 14 * s}l${7 * s} ${14 * s}h-${4 * s}l${5 * s} ${8 * s}h-${16 * s}l${5 * s}-${8 * s}h-${4 * s}z`;
const Seal = ({ x, y, r = 46 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#005829" />
    <g transform={`translate(${-r * 0.62} ${-r * 0.5}) scale(${r / 52})`} fill="#fff"><path d={firPath(22, 34, 32, 17, 5) + firPath(34, 32, 28, 15, 5) + firPath(12, 36, 22, 12, 4) + firPath(45, 35, 22, 12, 4) + firPath(54, 37, 15, 9, 3)} /><path d="M2 38c14-5 34-6 60-2v3C38 36 18 37 2 42z" /><path d="M2 44c16-5 36-6 60-2v3C38 42 18 43 2 48z" /></g>
  </g>
);

export const MapLocal = () => (
  <svg viewBox="0 0 1132 585" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1132" height="585" fill="#9dc47d" />
    <path d="M330 120h560l60 80v220H700v120H330z" fill="#7fb05f" />
    <path d="M250 40l90 20-30 90-90-24zM360 90l80 30-24 70-80-28zM930 220h110v150H930z" fill="#6aa04c" />
    <path d="M440 210l120-20 40 160-170 30z" fill="#d6e8c8" />
    <path d="M620 220c60-20 120 0 160 40s20 110-40 120-110-20-140-60 0-90 20-100z" fill="#cfe3c0" />
    <path d="M0 230c120 0 220 40 330 30 120-10 160 50 260 40" fill="none" stroke="#bfe6f0" strokeWidth="7" />
    <path d="M0 230c120 0 220 40 330 30 120-10 160 50 260 40" fill="none" stroke="#7cc6dc" strokeWidth="3" />
    <g fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="5 7" strokeLinecap="round">
      <path d="M380 470c-40-60 20-110-10-170s40-110 110-130 180 0 240 30 160 30 200 100" />
      <path d="M470 520c60-40 160-30 220-80s40-120 120-150" />
      <path d="M560 140c10 80 70 120 60 200s-90 120-60 190" />
      <path d="M760 40c20 60 0 100 40 140" />
      <path d="M330 300c-40 30-80 10-110 50" />
    </g>
    <path d="M520 360c40-10 80 0 110 30M640 300c40 20 70 50 90 90" stroke="#e8f2df" strokeWidth="10" fill="none" strokeLinecap="round" />
    <g fill="#8e3b2a">
      <rect x="560" y="200" width="56" height="40" transform="rotate(-8 588 220)" />
      <rect x="636" y="236" width="40" height="56" />
      <rect x="530" y="290" width="34" height="30" transform="rotate(14 547 305)" />
      <rect x="575" y="330" width="44" height="30" transform="rotate(-20 597 345)" />
      <rect x="690" y="330" width="30" height="42" />
      <rect x="742" y="300" width="52" height="34" transform="rotate(10 768 317)" />
      <rect x="820" y="350" width="74" height="44" />
      <rect x="912" y="340" width="64" height="48" />
      <rect x="650" y="400" width="36" height="36" transform="rotate(25 668 418)" />
      <rect x="600" y="150" width="30" height="26" />
    </g>
    <g fill="#5f9a45">
      {[[120, 300], [210, 380], [150, 460], [480, 130], [880, 150], [980, 470], [1080, 240], [1060, 120], [300, 520], [820, 520], [720, 90], [420, 420]].map(([x, y], i) => <path key={i} d={tinyTree(x, y, 1.2)} />)}
    </g>
    <Seal x={430} y={350} r={48} />
    <MapRibbon x={30} y={30} w={290} rot={10} fill="#fdb813" text="4 miles to Hollis Falls" size={22} />
    <MapRibbon x={22} y={92} w={240} rot={16} fill="#3aa0c8" text="12 miles to Cedar Bay" size={17} />
    <MapRibbon x={18} y={140} w={200} rot={22} fill="#c8414f" text="21 miles to Marrow Point" size={13} />
  </svg>
);

export const MapRegional = () => (
  <svg viewBox="0 0 1132 585" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1132" height="585" fill="#9dc47d" />
    <path d="M0 0h300c-20 60 30 100 0 170s-80 90-60 170 60 120 20 245H0z" fill="#7fc3d6" />
    <path d="M300 0c-20 60 30 100 0 170s-80 90-60 170 60 120 20 245" fill="none" stroke="#e9f4d9" strokeWidth="6" />
    <path d="M760 0c40 80 160 90 200 180s172 120 172 120V0z" fill="#cfe3c0" />
    <path d="M840 60l60-50 50 60 60-40 70 70-20 60H820z" fill="#b5d49e" />
    <path d="M300 300c120-30 200 40 300 10s170-110 250-90 160 120 282 110" fill="none" stroke="#7cc6dc" strokeWidth="6" />
    <g fill="#6aa04c">{Array.from({ length: 40 }, (_, i) => { const r = rnd(i + 3); return <path key={i} d={tinyTree(330 + r() * 780, 120 + r() * 440, 0.9 + r() * 0.5)} />; })}</g>
    <g fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round">
      <path d="M560 360C460 380 380 300 250 270" />
      <path d="M560 360c80-80 200-180 340-260" />
      <path d="M560 360c90 40 200 60 300 30" />
    </g>
    <Seal x={560} y={360} r={40} />
    {[[250, 270, "#fdb813"], [900, 100, "#c8414f"], [860, 390, "#3aa0c8"]].map(([x, y, c], i) => (
      <g key={i} transform={`translate(${x} ${y})`}><path d="M0 26C-4 16-16 10-16-2a16 16 0 0 1 32 0c0 12-12 18-16 28z" fill={c as string} /><circle cy="-2" r="6" fill="#fff" /></g>
    ))}
    <MapRibbon x={120} y={300} w={210} rot={-6} fill="#fdb813" text="Cedar Bay tide flats" size={17} />
    <MapRibbon x={790} y={140} w={200} rot={6} fill="#f2a0a8" text="Foothill meadows" size={17} />
    <MapRibbon x={770} y={430} w={190} rot={-4} fill="#9fd3e6" text="Hollis Creek" size={17} />
  </svg>
);

export const MapGlobal = () => {
  const r = rnd(42);
  const dots: ReactNode[] = [];
  const blobs = [[160, 160, 170, 110], [300, 400, 90, 130], [560, 150, 110, 80], [600, 360, 110, 140], [820, 190, 210, 120], [930, 440, 90, 60]];
  blobs.forEach(([cx, cy, rx, ry], b) => {
    for (let i = 0; i < 140; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r());
      const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
      dots.push(<circle key={`${b}-${i}`} cx={Math.round(x / 14) * 14} cy={Math.round(y / 14) * 14} r="4.2" />);
    }
  });
  return (
    <svg viewBox="0 0 1132 585" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1132" height="585" fill="#9dc47d" />
      <g fill="#6aa04c">{dots}</g>
      <g fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round">
        <path d="M180 170Q380 20 560 140" /><path d="M180 170Q500 120 840 180" /><path d="M180 170Q360 300 610 360" /><path d="M180 170Q560 420 930 440" />
      </g>
      <Seal x={180} y={170} r={34} />
      {[[560, 140, "#fdb813"], [840, 180, "#c8414f"], [610, 360, "#3aa0c8"], [930, 440, "#f2a0a8"]].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}><path d="M0 26C-4 16-16 10-16-2a16 16 0 0 1 32 0c0 12-12 18-16 28z" fill={c as string} /><circle cy="-2" r="6" fill="#fff" /></g>
      ))}
      <MapRibbon x={380} y={60} w={230} rot={-4} fill="#fdb813" text="Exchange partners" size={17} />
      <MapRibbon x={640} y={430} w={230} rot={4} fill="#9fd3e6" text="Project Week abroad" size={17} />
    </svg>
  );
};

/* ---------- footer art: firs and a split-rail fence ---------- */
export const FooterArt = () => (
  <svg className="footart" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d={firBand(1440, 360, { seed: 11, n: 30, min: 0.25, max: 0.9 })} fill="#0a4a26" transform="translate(0 60)" />
    <path d={firBand(1440, 240, { seed: 23, n: 22, min: 0.3, max: 1 })} fill="#0e5a2f" transform="translate(0 180)" />
    <g fill="#fff">
      <path d="M560 420C760 330 1000 270 1440 240v18C1010 290 780 350 600 420z" />
      <path d="M520 420C730 360 980 320 1440 300v18C990 340 760 380 570 420z" />
      {[640, 760, 880, 1000, 1120, 1240, 1360].map((x, i) => {
        const t = (x - 560) / 880, top = 330 - t * 120;
        return <path key={i} d={`M${x} ${top}l14-10 14 10v${420 - top}h-28z`} />;
      })}
    </g>
  </svg>
);

/* ---------- icons ---------- */
const I = (d: ReactNode, vb = "0 0 24 24") => <svg viewBox={vb} fill="currentColor" aria-hidden="true">{d}</svg>;
export const Ico: Record<string, ReactNode> = {
  user: I(<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-3.3 0-8 1.7-8 5v1h16v-1c0-3.3-4.7-5-8-5Z" />),
  cal: I(<path d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2Zm-2 7h14v10H5Z" />),
  mask: I(<path d="M3 4h18v6c0 5-4 9-9 9s-9-4-9-9Zm4 5a1.5 1.5 0 1 0 0 .1Zm10 0a1.5 1.5 0 1 0 0 .1ZM8 13c1 2 7 2 8 0-2 1-6 1-8 0Z" />),
  ball: I(<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3 3 2.2-1.1 3.6h-3.8L9 7.2Zm-6.3 4 2.4.8 1.2 3.6-2.2 3-2.3-.4A7.9 7.9 0 0 1 5.7 9Zm12.6 0a7.9 7.9 0 0 1 .9 7l-2.3.4-2.2-3 1.2-3.6ZM12 15l2.3 1.7-.7 2.9a8 8 0 0 1-3.2 0l-.7-2.9Z" />),
  pen: I(<path d="m15 4 5 5-11 11H4v-5Zm2-2 1-1 5 5-1 1Z" />),
  help: I(<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 16h-2v-2h2Zm2.1-7.7-.9.9c-.7.7-1.2 1.3-1.2 2.8h-2v-.5c0-1.1.4-2.1 1.2-2.8l1.2-1.3A2 2 0 1 0 10 8H8a4 4 0 1 1 7.1 2.3Z" />),
  heart: I(<path d="M12 21 3.5 12.6A5.3 5.3 0 0 1 12 5.4a5.3 5.3 0 0 1 8.5 7.2Z" />),
  sun: I(<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-1-6h2v3h-2Zm0 19h2v3h-2ZM1 11h3v2H1Zm19 0h3v2h-3ZM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4Zm12.1 12.1 1.4-1.4 2.1 2.1-1.4 1.4ZM4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1ZM16.3 6.3l2.1-2.1 1.4 1.4-2.1 2.1Z" />),
  search: I(<path d="M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3Zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" />),
  menu: I(<path d="M3 6h18v2H3Zm0 5h18v2H3Zm0 5h18v2H3Z" />),
  close: I(<path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4Z" />),
  news: I(<path d="M4 3h16v18H4Zm3 4v2h10V7Zm0 4v2h10v-2Zm0 4v2h6v-2Z" />),
  group: I(<path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 2c-2.7 0-6 1.3-6 4v2h12v-2c0-2.7-3.3-4-6-4Zm8 0c-.6 0-1.3.1-1.9.2A4.6 4.6 0 0 1 16 17v2h6v-2c0-2.7-3.3-4-6-4Z" />),
  pin: I(<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />),
  pie: I(<path d="M11 3v10h10A10 10 0 1 1 11 3Zm2-1a9 9 0 0 1 9 9h-9Z" />),
  hand: I(<path d="M12 21c-1-1-7-5-7-9a3 3 0 0 1 5-2l2 2 2-2a3 3 0 0 1 5 2c0 4-6 8-7 9ZM4 3h3v5H4Zm13 0h3v5h-3Z" />),
  tree: I(<path d="m12 2 6 8h-3l4 6h-6v6h-2v-6H5l4-6H6Z" />),
  chevL: I(<path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12Z" />),
  chevR: I(<path d="M8.6 7.4 10 6l6 6-6 6-1.4-1.4 4.6-4.6Z" />),
  chevD: I(<path d="M7.4 8.6 6 10l6 6 6-6-1.4-1.4-4.6 4.6Z" />),
  arrL: I(<path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20Z" />),
  arrR: I(<path d="M4 11h12.2l-5.6-5.6L12 4l8 8-8 8-1.4-1.4 5.6-5.6H4Z" />),
  play: I(<path d="M7 4v16l13-8Z" />),
  pause: I(<path d="M6 4h4v16H6Zm8 0h4v16h-4Z" />),
  speaker: I(<path d="M3 9v6h4l5 5V4L7 9Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4ZM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6Z" />),
  quote: I(<path d="M4 18v-5c0-4 2-7 6-8l1 2c-2 1-3 2.5-3 5h3v6Zm9 0v-5c0-4 2-7 6-8l1 2c-2 1-3 2.5-3 5h3v6Z" />),
  camera: I(<path d="M9 4 7.5 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L15 4Zm3 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />),
  film: I(<path d="M3 5h18v14H3Zm7 3v8l6-4Z" />),
  chat: I(<path d="M4 4h16v12H8l-4 4Z" />),
};
