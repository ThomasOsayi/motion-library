// Original artwork for the Rewind replica: the Fieldday wordmark and mark, the Rewind badge, palms, a half sun,
// a ghetto blaster scene, the horizon stripes and the perspective grid. All drawn here; nothing is taken from the
// reference (whose logo, badge, illustrations and Rive animations belong to their owners).

import type { CSSProperties } from "react";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 44" className={className} aria-hidden="true">
      <ellipse cx="30" cy="25" rx="27" ry="17" fill="#000" />
      <ellipse cx="33" cy="21" rx="27" ry="17" fill="#d7dd44" stroke="#000" strokeWidth="3" />
      <path d="M18 34 L40 7 M28 36 L50 9" stroke="#000" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="rw-logo">
      <Mark className="rw-logo-mark" />
      <span className="rw-logo-word" data-text="FIELDDAY">FIELDDAY</span>
    </span>
  );
}

export function Palm({ className, style, flip }: { className?: string; style?: CSSProperties; flip?: boolean }) {
  const frond = "M0 0 C-40 -30 -92 -22 -112 8 C-80 -8 -44 -6 -6 8 Z";
  return (
    <svg viewBox="-140 -150 280 360" className={className} style={{ ...style, transform: flip ? "scaleX(-1)" : undefined }} aria-hidden="true">
      <path d="M-6 200 C-4 140 6 70 2 -4 L14 -4 C20 70 12 140 10 200 Z" fill="#000" transform="translate(-5 6)" />
      <path d="M-6 200 C-4 140 6 70 2 -4 L14 -4 C20 70 12 140 10 200 Z" fill="#d7dd44" stroke="#000" strokeWidth="3" />
      {[0, 40, 80, 120].map((y) => <path key={y} d={`M${-3 + y / 60} ${y + 30} l14 -4`} stroke="#000" strokeWidth="2" />)}
      <g transform="translate(8 -4)">
        {[[-10, 1], [30, 1], [150, -1], [190, -1], [100, 1]].map(([a, s], k) => (
          <g key={k} transform={`rotate(${a}) scale(${s} 1)`}>
            <path d={frond} fill="#000" transform="translate(-5 7)" />
            <path d={frond} fill="#00966e" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
            <path d="M-14 -2 C-30 -8 -44 -6 -54 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" />
          </g>
        ))}
        <circle r="9" fill="#5b3a1e" stroke="#000" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** Orange half sun with two palms, sits on the horizon of the intro */
export function SunPalms({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 400 220" className="rw-sun" aria-hidden="true"><path d="M10 220 A190 190 0 0 1 390 220 Z" fill="#f09341" /></svg>
      <Palm className="rw-sun-palm a" />
      <Palm className="rw-sun-palm b" flip />
    </div>
  );
}

/** Horizon stripes: pink bands that get thicker toward the bottom, then solid */
export function Horizon({ className }: { className?: string }) {
  const bands = [3, 4, 6, 8, 11, 14, 18, 23];
  let y = 0;
  return (
    <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className={className} aria-hidden="true">
      {bands.map((h, k) => { y += 10 + k * 3; const r = <rect key={k} x="0" y={y} width="1440" height={h} fill="#eaa0cd" />; y += h; return r; })}
      <rect x="0" y={y + 12} width="1440" height={Math.max(0, 300 - y - 12)} fill="#eaa0cd" />
    </svg>
  );
}

/** Ghetto blaster on a striped sunset with palms, music notes, bolt and a big 86 (rides across the intro) */
export function BlasterScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 640" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="rwsun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f09341" /><stop offset="1" stopColor="#f2718f" /></linearGradient>
        <pattern id="rwgrid" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="skewX(-14)">
          <path d="M34 0 H0 V34" fill="none" stroke="#fff" strokeWidth="2" />
        </pattern>
      </defs>
      <path d="M150 120 L520 150 L560 520 L120 560 Z" fill="url(#rwgrid)" opacity=".9" />
      <circle cx="330" cy="300" r="170" fill="url(#rwsun)" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x="150" y={330 + k * 34} width="360" height={6 + k * 3} fill="#eaa0cd" />)}
      <g transform="translate(250 110)">
        <path d="M0 230 C2 160 10 80 6 0 L20 0 C26 80 18 160 16 230 Z" fill="#d7dd44" stroke="#000" strokeWidth="3" />
        {[-20, 25, 160, 200, 95].map((a, k) => (
          <path key={k} transform={`translate(12 0) rotate(${a})`} d="M0 0 C-30 -18 -64 -10 -80 10 C-56 -2 -30 -2 -6 6 Z" fill="#00966e" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
        ))}
      </g>
      <g transform="translate(360 210) skewX(-12)">
        <text x="0" y="150" fontSize="190" fontWeight="1000" fill="#000" style={{ fontFamily: "var(--rw-sans)", fontVariationSettings: '"wdth" 151' }} transform="translate(-10 12)">86</text>
        <text x="0" y="150" fontSize="190" fontWeight="1000" fill="#d4d7dd" stroke="#000" strokeWidth="5" style={{ fontFamily: "var(--rw-sans)", fontVariationSettings: '"wdth" 151', paintOrder: "stroke" }}>86</text>
      </g>
      <g className="rw-blaster" transform="translate(60 320) rotate(-8)">
        <path d="M120 20 Q120 -30 200 -30 H300 Q380 -30 380 20" fill="none" stroke="#000" strokeWidth="14" />
        <rect x="-6" y="30" width="470" height="230" rx="26" fill="#000" />
        <rect x="6" y="18" width="470" height="230" rx="26" fill="#00966e" stroke="#000" strokeWidth="4" />
        <rect x="30" y="40" width="420" height="34" rx="6" fill="#d7dd44" stroke="#000" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <rect key={k} x={48 + k * 44} y="50" width="22" height="14" rx="3" fill="#000" />)}
        {[110, 372].map((cx, k) => (
          <g key={k} className="rw-spk" style={{ transformOrigin: `${cx}px 162px` }}>
            <circle cx={cx} cy="162" r="70" fill="#eaa0cd" stroke="#000" strokeWidth="4" />
            <circle cx={cx} cy="162" r="48" fill="#1b1c1e" stroke="#000" strokeWidth="3" />
            <circle cx={cx} cy="162" r="16" fill="#d4d7dd" stroke="#000" strokeWidth="3" />
          </g>
        ))}
        <rect x="190" y="98" width="102" height="120" rx="8" fill="#d4d7dd" stroke="#000" strokeWidth="3" />
        <rect x="202" y="112" width="78" height="44" rx="4" fill="#7ca8d2" stroke="#000" strokeWidth="2" />
        <circle cx="222" cy="134" r="9" fill="#fff" stroke="#000" strokeWidth="2" />
        <circle cx="260" cy="134" r="9" fill="#fff" stroke="#000" strokeWidth="2" />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={200 + k * 22} y="170" width="16" height="30" rx="2" fill={["#f09341", "#eaa0cd", "#d7dd44", "#7ca8d2"][k]} stroke="#000" strokeWidth="2" />)}
      </g>
      <g className="rw-notes">
        <path d="M120 150 v-60 l40 -10 v60" fill="none" stroke="#000" strokeWidth="8" />
        <ellipse cx="110" cy="152" rx="14" ry="10" fill="#000" /><ellipse cx="150" cy="142" rx="14" ry="10" fill="#000" />
        <path d="M520 110 v-50" stroke="#000" strokeWidth="7" /><ellipse cx="510" cy="112" rx="13" ry="9" fill="#000" />
      </g>
      <path d="M470 520 L520 548 L496 556 L540 590 L456 556 L482 550 L448 528 Z" fill="#d7dd44" stroke="#000" strokeWidth="3" />
      <path d="M60 470 l10 -26 l10 26 l26 10 l-26 10 l-10 26 l-10 -26 l-26 -10 Z" fill="#fff" stroke="#000" strokeWidth="2" />
    </svg>
  );
}

/** Artist visual: striped orange sun behind the photo */
export function StripedSun({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 1000" className={className} aria-hidden="true">
      <defs>
        <mask id="rwstripe">
          <rect width="1000" height="1000" fill="#fff" />
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x="0" y={540 + k * 70} width="1000" height={10 + k * 5} fill="#000" />)}
        </mask>
      </defs>
      <circle cx="500" cy="500" r="500" fill="#f09341" mask="url(#rwstripe)" />
    </svg>
  );
}

/** Footer badge: a pennant with a script word, block letters and a ribbon */
export function Badge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 300" className={className} role="img" aria-label="Fieldday Rewind, since 1986">
      <defs>
        <linearGradient id="rwpen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d4fae" /><stop offset="1" stopColor="#00966e" /></linearGradient>
        <linearGradient id="rwblk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2718f" /><stop offset="1" stopColor="#eaa0cd" /></linearGradient>
      </defs>
      <path d="M40 40 L360 80 L14 230 Z" fill="#000" transform="translate(-8 12)" />
      <path d="M40 40 L360 80 L14 230 Z" fill="url(#rwpen)" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
      <text x="60" y="160" fontSize="128" transform="rotate(-12 60 160)" fill="#f2718f" stroke="#000" strokeWidth="3" style={{ fontFamily: "var(--rw-script)", paintOrder: "stroke" }}>Rewind</text>
      <g transform="translate(200 212) skewX(-10)">
        <text x="-6" y="8" fontSize="60" fontWeight="1000" fill="#000" style={{ fontFamily: "var(--rw-sans)", fontVariationSettings: '"wdth" 120' }}>FIELDDAY</text>
        <text x="0" y="0" fontSize="60" fontWeight="1000" fill="url(#rwblk)" stroke="#000" strokeWidth="3" style={{ fontFamily: "var(--rw-sans)", fontVariationSettings: '"wdth" 120', paintOrder: "stroke" }}>FIELDDAY</text>
      </g>
      <path d="M268 232 H560 L540 270 H248 Z" fill="#000" transform="translate(-6 10)" />
      <path d="M268 232 H560 L540 270 H248 Z" fill="#d7dd44" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
      <text x="404" y="261" textAnchor="middle" fontSize="26" fontWeight="900" fontStyle="italic" style={{ fontFamily: "var(--rw-sans)", fontVariationSettings: '"wdth" 110' }}>SINCE 1986</text>
    </svg>
  );
}

/** Tilted perspective grid of white lines behind the footer badge */
export function PerspectiveGrid({ className }: { className?: string }) {
  const lines: string[] = [];
  const P = [[50, 210], [990, 0], [830, 800], [560, 800]]; // a skewed quad
  const lerp = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  for (let k = 0; k <= 12; k++) {
    const t = k / 12;
    const a = lerp(P[0], P[1], t), b = lerp(P[3], P[2], t);
    lines.push(`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`);
    const c = lerp(P[0], P[3], t), d = lerp(P[1], P[2], t);
    lines.push(`M${c[0]} ${c[1]} L${d[0]} ${d[1]}`);
  }
  return (
    <svg viewBox="0 0 1040 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <path d={lines.join(" ")} stroke="#fff" strokeOpacity=".85" strokeWidth="1.4" fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Chevron({ dir = "right", className }: { dir?: "left" | "right"; className?: string }) {
  const d = dir === "right" ? "M10 4 L26 22 L10 40" : "M26 4 L10 22 L26 40";
  return (
    <svg viewBox="0 0 36 48" className={className} aria-hidden="true">
      <path d={d} fill="none" stroke="#000" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" transform="translate(-2 3)" />
      <path d={d} fill="none" stroke="#000" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
