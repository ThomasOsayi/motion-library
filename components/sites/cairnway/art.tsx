// Original line art and marks for Cairnway (all drawn here, nothing traced from the reference).
import type { CSSProperties, ReactElement } from "react";

export const Mark = ({ size = 34 }: { size?: number }) => (
  <svg viewBox="0 0 40 36" width={size} height={size * 0.9} aria-hidden="true">
    <ellipse cx="20" cy="30" rx="15" ry="5.2" fill="#efb300" />
    <ellipse cx="19" cy="20.5" rx="10.5" ry="4.6" fill="#efb300" />
    <ellipse cx="21" cy="12" rx="7" ry="3.8" fill="#efb300" />
    <ellipse cx="20" cy="5" rx="3.8" ry="2.6" fill="#efb300" />
  </svg>
);

export const Logo = ({ dark, sub }: { dark?: boolean; sub?: boolean }) => (
  <span className={`cw-logo${dark ? " is-dark" : ""}`}>
    <Mark />
    <span className="cw-logo__txt">
      <b>CAIRNWAY</b>
      {sub && <small>for steadier organisations</small>}
    </span>
  </span>
);

export const Chev = () => (
  <svg viewBox="0 0 12 8" width="10" height="7" aria-hidden="true"><path d="M1 1.5l5 4.5 5-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

export const Arrow = ({ w = 34 }: { w?: number }) => (
  <svg viewBox="0 0 40 10" width={w} height="10" aria-hidden="true"><path d="M0 5h38M33 1l5 4-5 4" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
);

export const Check = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="8" cy="8" r="7.5" fill="#efb300" /><path d="M4.6 8.2l2.2 2.1 4.6-4.7" fill="none" stroke="#0d352e" strokeWidth="1.8" strokeLinecap="round" /></svg>
);

export const UpArrow = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M10 17V4M4.5 9.5L10 4l5.5 5.5" fill="none" stroke="#efb300" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** hand-drawn style line icons for the cards (stroke only) */
export function Icon({ name, className }: { name: string; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const g: Record<string, ReactElement> = {
    puzzle: <path {...p} d="M30 40h30v-10c0-8 14-8 14 0v10h30v30h-10c-8 0-8 14 0 14h10v30H74v-10c0-8-14-8-14 0v10H30V84h10c8 0 8-14 0-14H30z" />,
    rocket: <g {...p}><path d="M92 20c-30 4-48 24-56 52l18 18c28-8 48-26 52-56z" /><circle cx="74" cy="44" r="8" /><path d="M36 72l-16 2 10-18 14-2M54 90l-2 16 18-10 2-14M30 92c-6 6-8 14-8 14s8-2 14-8" /></g>,
    map: <g {...p}><path d="M18 34l26-10 30 10 28-10v70l-28 10-30-10-26 10z" /><path d="M44 24v70M74 34v70" /><path d="M26 60c10-6 18 6 28-2s16-4 24 4" strokeDasharray="4 5" /></g>,
    bulb: <g {...p}><path d="M60 22c-18 0-30 13-30 29 0 12 8 19 12 26 3 5 3 9 3 13h30c0-4 0-8 3-13 4-7 12-14 12-26 0-16-12-29-30-29z" /><path d="M46 98h28M50 106h20M52 60l8 10 8-10" /><path d="M16 28l8 4M104 28l-8 4M60 6v8" /></g>,
    tent: <g {...p}><path d="M14 98L60 26l46 72z" /><path d="M60 26l-14 72M60 26l14 72M50 98l10-24 10 24" /><path d="M8 98h104" /></g>,
    fire: <g {...p}><path d="M60 22c10 16 26 22 22 46-2 14-12 22-22 22s-22-8-22-22c0-12 8-16 10-28 6 6 6 12 6 12s2-18 6-30z" /><path d="M24 104l72-14M24 90l72 14" /></g>,
    pad: <g {...p}><rect x="24" y="16" width="62" height="88" rx="6" /><path d="M36 38h38M36 52h38M36 66h26" /><path d="M96 34l10 6-30 54-12 6 2-14z" /></g>,
    book: <g {...p}><path d="M60 30c-12-8-28-10-44-8v70c16-2 32 0 44 8 12-8 28-10 44-8V22c-16-2-32 0-44 8z" /><path d="M60 30v70M26 40h22M26 52h22M26 64h18M72 40h22M72 52h22" /></g>,
    pack: <g {...p}><path d="M38 34c0-14 44-14 44 0v60c0 8-6 12-12 12H50c-6 0-12-4-12-12z" /><path d="M48 34c0-10 24-10 24 0M38 58h44M50 58v12h20V58M30 64v26M90 64v26" /></g>,
    news: <g {...p}><rect x="16" y="24" width="88" height="72" rx="4" /><path d="M28 40h64M28 56h28M28 68h28M28 80h28M66 56h26v24H66z" /><text x="30" y="38" fontSize="0">.</text></g>,
  };
  return <svg viewBox="0 0 120 120" className={className} aria-hidden="true">{g[name]}</svg>;
}

/** a hiker with a raised arm, standing on the ledge in the hero */
export const Hiker = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 90" className={className} aria-hidden="true">
    <g fill="#13201a">
      <circle cx="20" cy="9" r="5" />
      <path d="M13 18c2-3 12-3 14 0l2 22-4 1-1 22 2 22h-5l-2-20-2 20h-5l1-22-1-22-4-1z" />
      <path d="M26 20l8-17 3 1-7 20z" />
      <path d="M12 21l-5 16 3 1 6-14z" />
    </g>
    <path d="M14 20h12v14H14z" fill="#d79a12" opacity=".9" />
  </svg>
);

/** fine line mountain sketch for the cream sections */
export const LineRange = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <svg viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice" className={className} style={style} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-20 640L120 420l60 40 90-170 70 90 60-60 140 250" />
      <path d="M380 640l170-330 40 30 70-150 110 160 50-30 120 210 90-80 140 190" />
      <path d="M1000 640l160-260 50 50 110-190 90 140 60-40 150 300" />
      <path d="M270 290l-30 90 40 30-20 70M660 160l-40 120 50 40-30 90M1270 250l-40 130 60 40-40 80" />
      <path d="M140 460l30 40M190 450l40 70M240 440l50 90M300 430l40 80M560 330l40 90M600 340l50 110M640 330l40 100M1180 410l40 80M1220 400l60 120" opacity=".7" />
    </g>
  </svg>
);

/** loose map doodles for the CTA section */
export const MapDoodles = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 1280 500" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M90 120c40-30 90-10 110 30s70 40 100 10M820 80c30 20 40 60 90 60s60-40 110-30M640 420c30-20 70-30 110-10" />
      <path d="M180 360l20-34 20 34zM196 336v-20M1080 300l18-30 18 30zM1100 270v-18M520 90l16-26 16 26z" />
      <path d="M300 420l14 14M314 420l-14 14M960 60l12 12M972 60l-12 12M1160 420l14 14M1174 420l-14 14" />
      <circle cx="420" cy="260" r="26" /><circle cx="420" cy="260" r="12" />
      <path d="M720 240c20-30 60-20 70 10s50 30 70 0" strokeDasharray="5 7" />
    </g>
  </svg>
);

export const Flag = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 120 150" className={className} aria-hidden="true">
    <rect x="86" y="8" width="3" height="142" fill="#8a8f8c" />
    <path className="cw-flag__cloth" d="M88 12C70 22 40 14 18 30c4 16 0 30-8 44 22-14 50-6 78-16z" fill="#efc21a" />
    <path d="M88 12C70 22 40 14 18 30c4 16 0 30-8 44 22-14 50-6 78-16z" fill="url(#cwFlagShade)" />
    <g transform="translate(40 30) rotate(-14)"><ellipse cx="12" cy="22" rx="10" ry="3.4" fill="#0d352e" /><ellipse cx="12" cy="15" rx="7" ry="3" fill="#0d352e" /><ellipse cx="13" cy="9" rx="4.4" ry="2.4" fill="#0d352e" /></g>
    <defs><linearGradient id="cwFlagShade" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".18" /><stop offset=".5" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#000" stopOpacity=".1" /></linearGradient></defs>
  </svg>
);

export const XMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true"><path d="M6 6c10 8 20 18 28 30M34 5C24 14 14 24 5 35" fill="none" stroke="#0d352e" strokeWidth="2.6" strokeLinecap="round" /></svg>
);

export const SmallArrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true"><path d="M8 6c-4 12 0 22 10 28M12 30l6 4 1-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const Compass = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 120 140" className={className} aria-hidden="true">
    <circle cx="60" cy="14" r="9" fill="none" stroke="#b08a3a" strokeWidth="4" />
    <circle cx="60" cy="78" r="50" fill="#b9934a" /><circle cx="60" cy="78" r="44" fill="#f4efe2" stroke="#7a5d26" strokeWidth="2" />
    <g stroke="#3a3a3a" strokeWidth="1.4">{Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2; return <line key={i} x1={60 + Math.cos(a) * 36} y1={78 + Math.sin(a) * 36} x2={60 + Math.cos(a) * (i % 6 ? 40 : 43)} y2={78 + Math.sin(a) * (i % 6 ? 40 : 43)} />; })}</g>
    <path d="M60 46l7 32-7 32-7-32z" fill="#c33" /><path d="M60 78l7 0-7 32-7-32z" fill="#555" /><circle cx="60" cy="78" r="3.4" fill="#222" />
  </svg>
);
