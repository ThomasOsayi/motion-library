/* Small UI atoms, icons and the hand-made SVG props that get collaged into the paintings. */
import type { CSSProperties, ReactNode } from "react";

export const Arrow = ({ s = 10 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 10 10" aria-hidden="true"><path d="M2.5 7.5 7.5 2.5M3.5 2.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
);
export const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
);
export const SearchIcon = ({ s = 14 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 14 14" aria-hidden="true"><circle cx="6" cy="6" r="4.3" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="m9.2 9.2 3.3 3.3" stroke="currentColor" strokeWidth="1.5" /></svg>
);
export const Close = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" /></svg>
);
export const Play = () => (
  <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M2 1.5v17L17 10z" fill="currentColor" /></svg>
);
export const Send = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);
/** Relay mark: an R made from two relay batons */
export const Mark = ({ s = 16 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 16 16" aria-hidden="true">
    <rect x="1" y="1" width="14" height="14" rx="3.5" fill="currentColor" />
    <path d="M5 12V4h3.6a2.4 2.4 0 0 1 0 4.8H5M8.2 8.8 11 12" fill="none" stroke="var(--mark-ink, #000)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
/** Squire avatar: a little visor */
export const Squire = ({ s = 18 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 18 18" aria-hidden="true">
    <circle cx="9" cy="9" r="9" fill="#2b1f4a" />
    <path d="M3.4 8.2c1.6-1.7 3.4-2.1 5.6-2.1s4 .4 5.6 2.1c-.4 1.8-1.4 2.9-2.8 2.9-1 0-1.6-.7-2.8-.7s-1.8.7-2.8.7c-1.4 0-2.4-1.1-2.8-2.9Z" fill="#a98bff" />
    <circle cx="6.4" cy="8.6" r="1" fill="#2b1f4a" /><circle cx="11.6" cy="8.6" r="1" fill="#2b1f4a" />
  </svg>
);

export function Pill({ children, href = "#", dark }: { children: ReactNode; href?: string; dark?: boolean }) {
  return (
    <a className={`pill${dark ? " pill--dark" : ""}`} href={href} onClick={(e) => e.preventDefault()}>
      <span>{children}</span><i><Arrow s={8} /></i>
    </a>
  );
}

/** The script drop-cap heading: first letter set in Imperial Script */
export function Swash({ text, as: Tag = "h3", className = "" }: { text: string; as?: "h3" | "p"; className?: string }) {
  return <Tag className={`swash ${className}`} aria-label={text}><span aria-hidden="true" className="swash__cap">{text[0]}</span><span aria-hidden="true">{text.slice(1)}</span></Tag>;
}

/* ---------------------------------------------------------------- props for the collages */

export const Skateboard = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 400 120" aria-hidden="true">
    <defs>
      <linearGradient id="sb-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf6f0" /><stop offset="1" stopColor="#e4d6cc" /></linearGradient>
      <radialGradient id="sb-w" cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#ff9bf1" /><stop offset=".6" stopColor="#ff2fd3" /><stop offset="1" stopColor="#b3009a" /></radialGradient>
    </defs>
    <path d="M40 40h320c22 0 34 10 34 22s-12 22-34 22H40C18 84 6 74 6 62s12-22 34-22Z" fill="url(#sb-d)" stroke="#6d5b55" strokeWidth="2" />
    <path d="M58 56c18-12 30 10 48-2s26 8 44-4 30 12 50-2 28 10 46-4 26 10 44-2 22 6 36 0" fill="none" stroke="#ff2fc0" strokeWidth="9" strokeLinecap="round" opacity=".92" />
    <path d="M70 70c14-6 22 4 36-2m60-4c16-6 26 6 44-2m70 0c12-4 20 4 30 0" fill="none" stroke="#ff2fc0" strokeWidth="5" strokeLinecap="round" opacity=".8" />
    <rect x="82" y="84" width="46" height="10" rx="3" fill="#b9a89d" /><rect x="272" y="84" width="46" height="10" rx="3" fill="#b9a89d" />
    <circle cx="86" cy="102" r="15" fill="url(#sb-w)" /><circle cx="124" cy="102" r="15" fill="url(#sb-w)" />
    <circle cx="276" cy="102" r="15" fill="url(#sb-w)" /><circle cx="314" cy="102" r="15" fill="url(#sb-w)" />
  </svg>
);

export const Cup = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 80 110" aria-hidden="true">
    <defs><linearGradient id="cup-g" x1="0" x2="1"><stop offset="0" stopColor="#c7168f" /><stop offset=".45" stopColor="#ff4fc4" /><stop offset="1" stopColor="#a10f78" /></linearGradient></defs>
    <path d="M10 28h60l-8 78H18Z" fill="url(#cup-g)" />
    <path d="M6 18h68v12H6z" fill="#f4ece6" /><path d="M14 8h52l4 10H10z" fill="#fff" stroke="#d8cfc8" />
    <path d="M16 52h48l-3 30H19z" fill="#fff" opacity=".18" />
  </svg>
);

export const Bag = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 150 170" aria-hidden="true">
    <defs><linearGradient id="bag-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff5ccf" /><stop offset=".55" stopColor="#ff2db4" /><stop offset="1" stopColor="#c10f86" /></linearGradient></defs>
    <path d="M52 44c0-22 10-34 24-34s24 12 24 34" fill="none" stroke="#e01b9f" strokeWidth="6" />
    <path d="M18 46h112l14 116H6Z" fill="url(#bag-g)" />
    <path d="M18 46h56l-10 116H6Z" fill="#fff" opacity=".12" />
    <path d="M60 52c0-16 6-24 16-24s16 8 16 24" fill="none" stroke="#ff8fe0" strokeWidth="4" />
  </svg>
);

export const Mask = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 220 90" aria-hidden="true">
    <defs>
      <linearGradient id="mask-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a874ff" /><stop offset=".55" stopColor="#7a3ef0" /><stop offset="1" stopColor="#4c16b0" /></linearGradient>
      <radialGradient id="mask-h" cx=".5" cy=".2" r=".7"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    </defs>
    {/* evenodd: the eye holes are real holes, so the painted eyes show through */}
    <path fillRule="evenodd" fill="url(#mask-g)" d="M6 34C26 12 70 8 110 24 150 8 194 12 214 34c-2 26-20 46-48 50-22 3-36-12-56-12S76 87 54 84C26 80 8 60 6 34Z M34 44c4-13 18-19 30-17 12 2 24 9 26 17-6 11-19 16-31 14S32 53 34 44Z M130 44c2-8 14-15 26-17 12-2 26 4 30 17 2 9-12 14-25 14s-27-3-31-14Z" />
    <path fillRule="evenodd" fill="url(#mask-h)" d="M6 34C26 12 70 8 110 24 150 8 194 12 214 34c-6 6-40-10-104-2C46 22 12 40 6 34Z" />
    <path d="M36 44c4-12 16-17 28-16M184 44c-4-12-16-17-28-16" fill="none" stroke="#2a0a66" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
    <path d="M60 80c20 2 30-10 50-10s30 12 52 10" fill="none" stroke="#2a0a66" strokeOpacity=".35" strokeWidth="3" />
  </svg>
);

export const Laptop = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 420 300" aria-hidden="true">
    <defs><linearGradient id="lap-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2f1ee" /><stop offset=".6" stopColor="#c9c8c4" /><stop offset="1" stopColor="#9e9d99" /></linearGradient></defs>
    <path d="M40 20 300 0l60 200-266 26Z" fill="url(#lap-g)" stroke="#8c8b87" />
    <path d="M178 96c8-6 20-4 26 4" fill="none" stroke="#b7b6b2" strokeWidth="6" />
    <path d="M94 226 360 200l58 50-300 40Z" fill="#d9d8d4" stroke="#8c8b87" />
  </svg>
);

export const Armillary = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 300 380" aria-hidden="true">
    <defs>
      <linearGradient id="arm-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3a1" /><stop offset=".45" stopColor="#c38a2d" /><stop offset="1" stopColor="#6d4310" /></linearGradient>
    </defs>
    <g fill="none" stroke="url(#arm-g)" strokeWidth="10">
      <circle cx="150" cy="150" r="118" />
      <ellipse cx="150" cy="150" rx="118" ry="42" transform="rotate(-24 150 150)" />
      <ellipse cx="150" cy="150" rx="42" ry="118" transform="rotate(30 150 150)" />
      <ellipse cx="150" cy="150" rx="118" ry="70" transform="rotate(62 150 150)" strokeWidth="6" />
    </g>
    <circle cx="150" cy="150" r="18" fill="url(#arm-g)" />
    <path d="M150 268v60M106 350h88l-14-22h-60Z" stroke="url(#arm-g)" strokeWidth="12" fill="url(#arm-g)" />
  </svg>
);

export const Beanie = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 300 220" aria-hidden="true">
    <defs><linearGradient id="bea-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6ec8" /><stop offset=".6" stopColor="#ef2f9c" /><stop offset="1" stopColor="#b11873" /></linearGradient>
      <pattern id="bea-r" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M5 0v10" stroke="#000" strokeOpacity=".12" strokeWidth="3" /></pattern></defs>
    <path d="M20 150C14 60 70 6 150 6s136 54 130 144Z" fill="url(#bea-g)" />
    <path d="M20 150C14 60 70 6 150 6s136 54 130 144Z" fill="url(#bea-r)" />
    <path d="M8 140h284c6 0 8 4 8 10v44c0 8-4 12-10 12H10c-6 0-10-4-10-12v-44c0-6 2-10 8-10Z" fill="url(#bea-g)" />
    <path d="M8 140h284c6 0 8 4 8 10v44c0 8-4 12-10 12H10c-6 0-10-4-10-12v-44c0-6 2-10 8-10Z" fill="url(#bea-r)" />
    <rect x="60" y="160" width="58" height="20" rx="2" fill="#111" /><text x="66" y="175" fontSize="11" fill="#fff" fontFamily="sans-serif">relay</text>
  </svg>
);

export const Cap = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 300 180" aria-hidden="true">
    <defs><linearGradient id="cap-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8f7bff" /><stop offset=".6" stopColor="#5a3ff0" /><stop offset="1" stopColor="#3a22b8" /></linearGradient></defs>
    <path d="M40 120C40 50 90 10 150 10s104 40 104 108Z" fill="url(#cap-g)" />
    <path d="M30 118c80-14 170-14 270 10-20 26-90 36-170 22-50-8-90-18-100-32Z" fill="#4a30d6" />
    <path d="M150 10v108" stroke="#2e1aa0" strokeWidth="3" />
    <circle cx="150" cy="60" r="18" fill="#fff" opacity=".9" /><path d="M144 66v-14h7a4 4 0 0 1 0 8h-7m6 0 5 6" stroke="#4a30d6" strokeWidth="3" fill="none" />
  </svg>
);

export const PayCard = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 120 180" aria-hidden="true">
    <defs><linearGradient id="card-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7fd0" /><stop offset="1" stopColor="#e0218f" /></linearGradient></defs>
    <rect x="2" y="2" width="116" height="176" rx="10" fill="url(#card-g)" />
    <rect x="18" y="26" width="26" height="20" rx="4" fill="#f5d36b" />
    <text x="16" y="164" fontSize="10" fill="#fff" fontFamily="sans-serif" opacity=".9">relay purse</text>
  </svg>
);

export const Coin = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 60 60" aria-hidden="true">
    <defs><radialGradient id="coin-g" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff2c2" /><stop offset=".5" stopColor="#e7b54a" /><stop offset="1" stopColor="#8a5a13" /></radialGradient></defs>
    <circle cx="30" cy="30" r="28" fill="url(#coin-g)" /><circle cx="30" cy="30" r="20" fill="none" stroke="#9a6a1d" strokeWidth="2" opacity=".6" />
  </svg>
);

export const Parcel = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 220 180" aria-hidden="true">
    <path d="M10 40 120 10l90 30v110l-90 26L10 150Z" fill="#e9752b" />
    <path d="M120 10v166L10 150V40Z" fill="#f48a3c" /><path d="M120 10l90 30-90 28L10 40Z" fill="#ffa660" />
    <rect x="132" y="80" width="60" height="70" fill="#fff" transform="skewY(-16)" />
    <path d="M140 92h40M140 100h30M140 108h40" stroke="#222" strokeWidth="3" transform="skewY(-16)" />
    <path d="M62 26l90 28v40" stroke="#5b3a1d" strokeWidth="10" fill="none" opacity=".75" />
  </svg>
);

export const Book = ({ style, className = "" }: { style?: CSSProperties; className?: string }) => (
  <svg className={className} style={style} viewBox="0 0 320 160" aria-hidden="true">
    <path d="M160 30C120 10 60 8 10 20v120c50-12 110-10 150 10Z" fill="#efe4c8" stroke="#8e7a52" />
    <path d="M160 30c40-20 100-22 150-10v120c-50-12-110-10-150 10Z" fill="#f6ecd2" stroke="#8e7a52" />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M28 ${42 + i * 14}c40-6 80-4 116 6M176 ${48 + i * 14}c36-10 76-12 116-6`} stroke="#9c8b67" strokeWidth="2" opacity=".55" fill="none" />)}
  </svg>
);
