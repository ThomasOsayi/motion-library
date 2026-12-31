// Original artwork for the Saddlecut replica: wordmark, badge mark (a crossed awl and harness needle over a
// swell inside a stitched shield), wallet line drawings and the three tag-head emblems. Nothing here is traced.

import type { ReactNode } from "react";

type P = { className?: string; title?: string };

export function Wordmark({ className = "" }: P) {
  return <span className={`sc-wordmark ${className}`} aria-label="Saddlecut">SADDLECUT</span>;
}

/* Shield badge. ink = outline / fills, paper = the panel colour. */
export function Badge({ className = "", ink = "#1e211f", paper = "#d6df24", title }: P & { ink?: string; paper?: string }) {
  return (
    <svg className={className} viewBox="0 0 132 132" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {/* shield */}
      <path d="M66 4 L118 20 Q122 21 122 26 L122 70 Q122 104 66 128 Q10 104 10 70 L10 26 Q10 21 14 20 Z" fill={ink} />
      <path d="M66 12 L114 26 L114 70 Q114 98 66 119 Q18 98 18 70 L18 26 Z" fill={paper} />
      <path d="M66 18 L108 30.5 L108 70 Q108 94 66 112.5 Q24 94 24 70 L24 30.5 Z" fill="none" stroke={ink} strokeWidth="1.6" strokeDasharray="4 3" />
      {/* swell */}
      <path d="M26 86 Q38 76 50 84 T74 84 T98 82 Q104 81 106 84" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M32 96 Q44 88 56 94 T80 94 T100 92" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      {/* awl: bulb handle top left, spike to bottom right */}
      <g transform="rotate(-40 66 58)">
        <ellipse cx="66" cy="27" rx="9" ry="12" fill={ink} />
        <rect x="62.5" y="37" width="7" height="6" fill={ink} />
        <path d="M64.6 43 L67.4 43 L66.6 86 L65.4 86 Z" fill={ink} />
        <ellipse cx="63.5" cy="24" rx="2.2" ry="4" fill={paper} opacity=".55" />
      </g>
      {/* harness needle with an eye and a loop of thread */}
      <g transform="rotate(40 66 58)">
        <path d="M64.4 22 Q66 18 67.6 22 L67.2 84 L66 90 L64.8 84 Z" fill={ink} />
        <ellipse cx="66" cy="28" rx=".9" ry="3.2" fill={paper} />
      </g>
      <path d="M78 34 Q96 30 92 48 Q88 62 74 56" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
      {/* banner */}
      <path d="M8 58 L124 58 L118 66 L124 74 L8 74 L14 66 Z" fill={ink} />
      <text x="66" y="70.6" textAnchor="middle" fontFamily="var(--sc-display), sans-serif" fontWeight="800" fontSize="15.5" letterSpacing=".6" fill={paper}>SADDLECUT</text>
    </svg>
  );
}

/* Wallet line drawings for the home "Choose your model" step; widths match the share each takes in its row. */
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const WALLET_ART: Record<string, { w: number; h: number; d: ReactNode }> = {
  SLIP: { w: 104, h: 70, d: <><rect x="2" y="10" width="100" height="58" rx="6" {...S} /><path d="M2 26 H102 M2 40 H102" {...S} /><path d="M38 26 Q52 36 66 26" {...S} /><rect x="6" y="14" width="92" height="50" rx="4" {...S} strokeDasharray="2 2.4" strokeWidth={.8} /></> },
  FOLD: { w: 150, h: 104, d: <><rect x="2" y="2" width="146" height="100" rx="6" {...S} /><path d="M75 2 V102" {...S} /><path d="M8 18 H69 M8 32 H69 M8 46 H69 M81 18 H142 M81 32 H142" {...S} /><path d="M8 18 Q38 28 69 18" {...S} /><rect x="22" y="84" width="34" height="5" rx="2.5" {...S} /></> },
  FLAP: { w: 160, h: 104, d: <><rect x="2" y="2" width="156" height="100" rx="6" {...S} /><path d="M80 2 V102" {...S} /><path d="M8 20 H74 M8 36 H74" {...S} /><path d="M86 14 H140 Q152 14 152 26 V60 Q152 72 140 72 H112 Q100 72 100 84 V96" {...S} /><path d="M116 20 Q126 40 116 64" {...S} /><path d="M126 22 Q136 42 126 66" {...S} /></> },
  LEDGER: { w: 214, h: 92, d: <><rect x="2" y="2" width="210" height="88" rx="6" {...S} /><path d="M107 2 V90" {...S} /><path d="M8 16 H101 M8 28 H101 M8 40 H101 M8 52 H101 M113 16 H206 M113 28 H206 M113 40 H206" {...S} /><path d="M8 70 H206" {...S} strokeDasharray="2 2.4" strokeWidth={.8} /></> },
  DRIFTER: { w: 84, h: 132, d: <><rect x="10" y="34" width="64" height="96" rx="6" {...S} /><path d="M10 58 H74" {...S} /><path d="M30 34 V18 Q30 6 42 6 Q54 6 54 18 V34" {...S} /><circle cx="64" cy="14" r="7" {...S} /><circle cx="64" cy="14" r="2.5" {...S} /><path d="M20 30 Q12 18 22 10 Q30 6 34 12" {...S} /><rect x="16" y="108" width="52" height="16" rx="3" {...S} strokeDasharray="2 2.4" strokeWidth={.8} /></> },
};

export function WalletArt({ name }: { name: string }) {
  const a = WALLET_ART[name];
  return <svg viewBox={`0 0 ${a.w} ${a.h}`} width={a.w} height={a.h} aria-hidden="true">{a.d}</svg>;
}

/* Tag-head emblems: drawn inside a 60x60 box, single fill so they engrave like the text. */
export function Emblem({ mark }: { mark: string }) {
  if (mark === "wordmark") return (
    <g><rect x="2" y="17" width="56" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <text x="30" y="35.5" textAnchor="middle" fontFamily="var(--sc-display), sans-serif" fontWeight="800" fontSize="15" letterSpacing=".2">SADDLECUT</text></g>
  );
  if (mark === "island") return (
    <g><path d="M8 40 Q16 26 24 30 Q30 14 38 22 Q44 18 52 40 Z" />
      <path d="M4 46 Q12 41 20 46 T36 46 T52 46 T58 45" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10 53 Q18 48 26 53 T42 53 T54 52" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="11" r="5" /></g>
  );
  return (
    <g transform="translate(2 1) scale(.425)"><path d="M66 4 L118 20 Q122 21 122 26 L122 70 Q122 104 66 128 Q10 104 10 70 L10 26 Q10 21 14 20 Z" />
      <path d="M8 58 L124 58 L118 66 L124 74 L8 74 L14 66 Z" fill="var(--sc-tagleather, #d3a874)" />
      <text x="66" y="70.6" textAnchor="middle" fontFamily="var(--sc-display), sans-serif" fontWeight="800" fontSize="15.5">SADDLECUT</text>
      <path d="M26 92 Q38 82 50 90 T74 90 T98 88" fill="none" stroke="var(--sc-tagleather, #d3a874)" strokeWidth="5" strokeLinecap="round" /></g>
  );
}

export function EmblemIcon({ mark }: { mark: string }) {
  return <svg viewBox="0 0 60 60" aria-hidden="true"><Emblem mark={mark} /></svg>;
}

export function Plus({ className = "" }: P) {
  return <svg className={className} viewBox="0 0 30 30" aria-hidden="true"><path d="M15 0 V30 M0 15 H30" stroke="currentColor" strokeWidth="1.5" /></svg>;
}
