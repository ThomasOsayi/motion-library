/* Dogear Book Club: all drawings are original SVG/CSS (covers, books, box, line illustrations, stickers). */
import type { CSSProperties, ReactNode } from "react";
import type { Art, Cover as CoverT } from "./content";

/* ---------- small icons ---------- */
export const Arrow = () => (
  <svg viewBox="0 0 14 12" aria-hidden="true" className="dg-ico-arrow"><path d="M1 6h11M7.5 1.5 12 6l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Plus = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true" className="dg-ico-plus"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
);
export const Burger = () => (
  <svg viewBox="0 0 16 12" aria-hidden="true" className="dg-ico-burger"><path d="M1 1.5h14M1 6h14M1 10.5h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
export const IcoCamera = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="2.5" width="15" height="15" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.9" /><circle cx="10" cy="10" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.9" /><circle cx="14.4" cy="5.6" r="1.1" fill="currentColor" /></svg>
);
export const IcoNote = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 14.5a2.6 2.6 0 1 1-2.6-2.6c.3 0 .6 0 .9.1V3h2.9c.3 2 1.8 3.6 3.8 3.8v2.8a6.6 6.6 0 0 1-3.8-1.2v6.1" fill="currentColor" /></svg>
);
export const IcoPhone = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="1.5" width="10" height="17" rx="2.6" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M8.5 15.5h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
);
export const IcoTablet = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7.5 10 2l6 5.5V17a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><circle cx="10" cy="11.5" r="2.2" fill="currentColor" /></svg>
);

/* ---------- brand: a page with a folded (dog-eared) corner ---------- */
export const Mark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
    <path d="M9 4h15l9 9v20a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" fill="currentColor" />
    <path d="M24 4v6.5a2.5 2.5 0 0 0 2.5 2.5H33" fill="none" stroke="var(--dg-mark-cut, #fff)" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M12 20h14M12 25h14M12 30h9" stroke="var(--dg-mark-cut, #fff)" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);
export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`dg-logo ${className}`}>
    <Mark className="dg-logo-mark" />
    <span className="dg-logo-word">Dogear</span>
    <span className="dg-logo-sub"><span>Book</span><span>Club</span></span>
  </span>
);
/* round badge used for the pop-up eggs and the loader */
export const Seal = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" className={className}>
    <circle cx="30" cy="30" r="27" fill="none" stroke="currentColor" strokeWidth="3.4" />
    <g transform="translate(14 13) scale(.82)"><path d="M9 4h15l9 9v20a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" /><path d="M24 4v6.5a2.5 2.5 0 0 0 2.5 2.5H33" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" /></g>
  </svg>
);

/* ---------- generated book covers ---------- */
function artFor(a: Art, fg: string, ac: string): ReactNode {
  switch (a) {
    case "ring": return <g><circle cx="100" cy="162" r="52" fill="none" stroke={ac} strokeWidth="16" /><circle cx="100" cy="162" r="30" fill={fg} opacity=".14" /><path d="M64 214q36 40 72 0" fill="none" stroke={fg} strokeWidth="3" opacity=".5" /><path d="M100 96v14" stroke={ac} strokeWidth="5" strokeLinecap="round" /></g>;
    case "type": return <g><path d="M0 120q50-30 100 0t100 0v180H0Z" fill={ac} /><circle cx="150" cy="80" r="18" fill={fg} /></g>;
    case "moth": return <g transform="translate(100 160)"><path d="M0-40C-30-80-86-60-70-10-60 20-20 18 0 0" fill={ac} /><path d="M0-40C30-80 86-60 70-10 60 20 20 18 0 0" fill={ac} /><path d="M0 0C-20 10-50 30-40 60-20 66-6 40 0 20" fill={fg} opacity=".85" /><path d="M0 0C20 10 50 30 40 60 20 66 6 40 0 20" fill={fg} opacity=".85" /><path d="M0-48v80" stroke={fg} strokeWidth="5" strokeLinecap="round" /><circle cx="-38" cy="-30" r="8" fill={fg} /><circle cx="38" cy="-30" r="8" fill={fg} /></g>;
    case "city": return <g>{[[14, 150, 30], [48, 120, 26], [78, 168, 34], [116, 104, 28], [148, 140, 38]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={300 - y} fill={i % 2 ? fg : ac} opacity={i % 2 ? 0.9 : 1} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={x + 6} y={y + 10 + k * 18} width={w - 12} height="6" fill={i % 2 ? ac : fg} opacity=".55" />)}</g>)}<circle cx="160" cy="64" r="14" fill={fg} /></g>;
    case "skull": return <g transform="translate(100 170)"><path d="M-46 0a46 46 0 1 1 92 0c0 18-10 26-18 30v18h-56V30C-36 26-46 18-46 0Z" fill={fg} /><circle cx="-18" cy="2" r="12" fill={ac} /><circle cx="18" cy="2" r="12" fill={ac} /><path d="M0 18l-6 10h12Z" fill={ac} /><path d="M-18 48v-12M-6 48v-12M6 48v-12M18 48v-12" stroke={ac} strokeWidth="3" /></g>;
    case "planet": return <g><circle cx="100" cy="166" r="46" fill={ac} /><ellipse cx="100" cy="166" rx="84" ry="16" fill="none" stroke={fg} strokeWidth="5" transform="rotate(-16 100 166)" />{[[30, 110], [170, 230], [44, 250], [160, 100], [120, 260]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.5 + (i % 3)} fill={fg} />)}</g>;
    case "wave": return <g>{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${150 + i * 34}q25-22 50 0t50 0 50 0 50 0V300H0Z`} fill={i % 2 ? ac : fg} opacity={1 - i * 0.12} />)}</g>;
    case "house": return <g><path d="M46 260V170l54-46 54 46v90Z" fill={fg} /><rect x="86" y="200" width="28" height="60" fill={ac} /><rect x="60" y="182" width="20" height="20" fill={ac} /><rect x="120" y="182" width="20" height="20" fill={ac} opacity=".6" /><circle cx="156" cy="74" r="18" fill={fg} opacity=".9" /></g>;
    case "leaf": return <g><path d="M100 290V150" stroke={fg} strokeWidth="5" />{[[-1, 170], [1, 196], [-1, 222], [1, 248]].map(([s, y], i) => <path key={i} d={`M100 ${y}c${s * 30}-6 ${s * 56}-30 ${s * 60}-56 ${s * -30}-2 ${s * -56} 22 ${s * -60} 56Z`} fill={i % 2 ? ac : fg} />)}<circle cx="100" cy="132" r="18" fill={ac} /></g>;
    case "key": return <g transform="rotate(-30 100 170)"><circle cx="100" cy="112" r="34" fill="none" stroke={ac} strokeWidth="14" /><path d="M100 146v110M100 220h26M100 244h20" stroke={ac} strokeWidth="14" strokeLinecap="round" /></g>;
    case "eye": return <g><path d="M24 170q76-80 152 0-76 80-152 0Z" fill={fg} /><circle cx="100" cy="170" r="30" fill={ac} /><circle cx="100" cy="170" r="12" fill="#000" /><circle cx="108" cy="162" r="5" fill="#fff" /></g>;
    case "boat": return <g><path d="M50 208h100l-16 26H66Z" fill={ac} /><path d="M100 120v88M100 124l44 70h-44Z" fill={fg} stroke={fg} strokeWidth="3" strokeLinejoin="round" /><path d="M0 240q25-14 50 0t50 0 50 0 50 0V300H0Z" fill={fg} opacity=".55" /></g>;
  }
}
function lines(t: string, max: number) {
  const out: string[] = [];
  t.split(" ").forEach((w) => { const l = out[out.length - 1]; if (l && (l + " " + w).length <= max) out[out.length - 1] = l + " " + w; else out.push(w); });
  return out;
}
export function Cover({ c, className = "", style }: { c: CoverT; className?: string; style?: CSSProperties }) {
  const ls = lines(c.title, c.face === "cond" ? 11 : 10);
  const fs = ls.length > 2 ? 24 : c.face === "cond" ? 34 : 30;
  const ff = { display: "var(--dg-display)", serif: "var(--dg-serif)", hand: "var(--dg-hand)", cond: "var(--dg-display)" }[c.face];
  const up = c.face === "cond";
  const bottom = c.art === "type" || c.art === "wave" || c.art === "boat";
  const y0 = bottom ? 300 - 52 - (ls.length - 1) * fs * 0.95 : 44;
  return (
    <svg viewBox="0 0 200 300" className={`dg-cover ${className}`} style={style} role="img" aria-label={`${c.title} by ${c.author} (sample cover)`}>
      <rect width="200" height="300" fill={c.bg} />
      {artFor(c.art, c.fg, c.accent)}
      <rect x="0" y="0" width="7" height="300" fill="#000" opacity=".12" />
      <g fill={c.art === "type" ? c.fg : c.fg} style={{ fontFamily: ff, fontWeight: c.face === "serif" || c.face === "hand" ? 400 : 800, fontStretch: up ? "75%" : undefined, letterSpacing: up ? "-0.01em" : "-0.02em" }}>
        {ls.map((l, i) => <text key={i} x="100" y={y0 + i * fs * 0.95} textAnchor="middle" fontSize={fs}>{up ? l.toUpperCase() : l}</text>)}
      </g>
      <text x="100" y={bottom ? 286 : 284} textAnchor="middle" fontSize="11" fill={c.fg} style={{ fontFamily: "var(--dg-sans)", fontWeight: 700, letterSpacing: ".14em" }}>{c.author.toUpperCase()}</text>
    </svg>
  );
}

/* ---------- CSS 3D hardcover ---------- */
export function Book3D({ className = "", front, spine, edge = "#efe9dc", children, style }: { className?: string; front: string; spine: string; edge?: string; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div className={`dg-b3 ${className}`} style={{ ...style, ["--front" as string]: front, ["--spine" as string]: spine, ["--edge" as string]: edge }} aria-hidden="true">
      <div className="dg-b3-face dg-b3-front">{children}</div>
      <div className="dg-b3-face dg-b3-back" />
      <div className="dg-b3-face dg-b3-spine" />
      <div className="dg-b3-face dg-b3-fore" />
      <div className="dg-b3-face dg-b3-top" />
      <div className="dg-b3-face dg-b3-bottom" />
    </div>
  );
}

/* ---------- wavy print (box, gift book, footer) ---------- */
export const WavePrint = ({ id, colors = ["#3b308f", "#ff008c", "#feb6fa", "#0f0a2a", "#1ce8ed"] }: { id: string; colors?: string[] }) => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="dg-print" aria-hidden="true">
    <defs>
      <pattern id={`${id}-dots`} width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill="#000" opacity=".35" /></pattern>
    </defs>
    <rect width="400" height="300" fill={colors[0]} />
    <rect width="400" height="300" fill={`url(#${id}-dots)`} />
    <path d="M-20 40C60-10 120 120 200 70s140-90 220 10v60c-80-60-140 40-220 70S60 120-20 160Z" fill={colors[1]} />
    <path d="M-20 170c80-50 120 40 200 10s150-70 240-10v40c-90-50-160 40-240 50S40 200-20 230Z" fill={colors[2]} />
    <path d="M-20 110c60-40 100 30 160 20s100-60 160-40 80 40 120 30v26c-60 10-100-40-150-20s-110 70-170 50S20 120-20 150Z" fill={colors[3]} />
    <path d="M-20 250c70-30 140 30 220 10s150-40 220 0v60H-20Z" fill={colors[4]} />
  </svg>
);
export const HalftoneWaves = ({ id }: { id: string }) => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="dg-print" aria-hidden="true">
    <defs>
      <pattern id={`${id}-ht`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3.5" cy="3.5" r="2.1" fill="#26252b" /></pattern>
      <linearGradient id={`${id}-sh`} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#d7d7dc" /></linearGradient>
    </defs>
    <rect width="400" height="300" fill={`url(#${id}-sh)`} />
    <path d="M-20 30c60-30 110 50 170 30S260-10 330 20s70 40 90 30v40c-40 10-60-30-110-20S210 90 150 100 40 60-20 80Z" fill={`url(#${id}-ht)`} />
    <path d="M-20 190c50-40 120 20 180 0s120-70 190-30 50 20 70 20v40c-30 0-50-30-90-20s-90 70-170 60S30 200-20 230Z" fill={`url(#${id}-ht)`} />
    <path d="M250 120c30-20 70-10 90 20s50 30 80 20v26c-30 10-60-10-80-30s-50-20-90-10Z" fill={`url(#${id}-ht)`} />
  </svg>
);

/* ---------- CSS 3D mailer box ---------- */
export function Box3D() {
  return (
    <div className="dg-box3" aria-hidden="true">
      <div className="dg-box3-f dg-box3-floor" />
      <div className="dg-box3-f dg-box3-bottom" />
      <div className="dg-box3-f dg-box3-front"><WavePrint id="bx-f" /></div>
      <div className="dg-box3-f dg-box3-fronti" />
      <div className="dg-box3-f dg-box3-backw"><HalftoneWaves id="bx-bi" /></div>
      <div className="dg-box3-f dg-box3-left"><WavePrint id="bx-l" colors={["#0f0a2a", "#1ce8ed", "#ff008c", "#3b308f", "#feb6fa"]} /></div>
      <div className="dg-box3-f dg-box3-lefti" />
      <div className="dg-box3-f dg-box3-right"><WavePrint id="bx-r" colors={["#ff008c", "#3b308f", "#1ce8ed", "#feb6fa", "#0f0a2a"]} /></div>
      <div className="dg-box3-f dg-box3-righti" />
      <div className="dg-box3-f dg-box3-book dg-box3-book1" />
      <div className="dg-box3-f dg-box3-book dg-box3-book2" />
      <div className="dg-box3-f dg-box3-book dg-box3-book3"><span className="dg-box3-card" /></div>
      <div className="dg-box3-lid">
        <div className="dg-box3-f dg-box3-lid-out"><WavePrint id="bx-t" colors={["#3b308f", "#feb6fa", "#ff008c", "#0f0a2a", "#ffd24a"]} /><span className="dg-box3-seal"><Seal /></span></div>
        <div className="dg-box3-f dg-box3-lid-in"><HalftoneWaves id="bx-li" /></div>
      </div>
    </div>
  );
}

/* ---------- line illustrations for How it works (own drawings) ---------- */
const L = { fill: "none", stroke: "#000", strokeWidth: 2.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const StepArt = ({ i }: { i: number }) => {
  const arts = [
    /* walker carrying a giant calendar */
    <g key="0"><rect x="96" y="14" width="96" height="70" rx="6" {...L} fill="#fff" transform="rotate(-8 144 49)" /><g transform="rotate(-8 144 49)">{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={104 + c * 17} y={30 + r * 12} width="12" height="8" rx="1.5" {...L} strokeWidth={1.6} />))}<path d="M110 14v-8M176 14v-8" {...L} /></g>
      <circle cx="92" cy="86" r="11" {...L} fill="#fff" /><path d="M84 78c4-8 16-8 19 1" {...L} fill="#000" /><path d="M100 82l12-14M86 96l-6 10" {...L} /><path d="M80 100c-12 6-18 22-14 40h30c2-16-2-30-14-40Z" {...L} fill="#fff" />{[[74, 116], [84, 126], [78, 134], [90, 112]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.4" {...L} strokeWidth={1.4} />)}
      <path d="M94 104l16-28" {...L} /><path d="M74 140l-12 30 -14 4M88 140l10 28 12 2" {...L} /><path d="M40 176h24M96 174h22" {...L} strokeWidth={1.4} /></g>,
    /* deck-chair reader */
    <g key="1"><path d="M40 176l70-90M70 176l40-54M150 176l-46-60M40 176h130" {...L} /><path d="M100 96l46 62" {...L} /><path d="M74 100c10 20 30 34 60 40l26 12 12-4" {...L} fill="#fff" /><circle cx="76" cy="84" r="11" {...L} fill="#fff" /><path d="M62 78c2-14 26-16 30-2-8-2-20-2-30 2Z" {...L} fill="#000" /><path d="M86 106l26-16 10 18-26 12Z" {...L} fill="#fff" /><path d="M99 98l9 15" {...L} strokeWidth={1.4} /><path d="M50 150c20 2 34 10 40 20" {...L} strokeWidth={1.4} /><path d="M150 40c8 4 10 12 6 18M164 30c12 8 14 22 6 32" {...L} strokeWidth={1.6} /></g>,
    /* box at the door with things flying out */
    <g key="2"><path d="M60 120l50-16 50 16v48l-50 14-50-14Z" {...L} fill="#fff" /><path d="M60 120l50 14 50-14M110 134v48" {...L} /><path d="M60 120l-18-20 50-14 18 18M160 120l18-20-50-14" {...L} fill="#fff" /><rect x="80" y="40" width="26" height="34" rx="2" {...L} fill="#fff" transform="rotate(-24 93 57)" /><rect x="122" y="28" width="24" height="32" rx="2" {...L} fill="#000" transform="rotate(18 134 44)" /><path d="M150 76l12-10 6 14Z" {...L} fill="#fff" /><path d="M58 64l10-6 4 12Z" {...L} fill="#000" /><circle cx="176" cy="54" r="5" {...L} /><path d="M106 96c-4-10 2-18 8-22M124 98c4-8 10-12 18-12" {...L} strokeWidth={1.6} /><path d="M40 182h140" {...L} strokeWidth={1.4} /></g>,
    /* two readers chatting */
    <g key="3"><rect x="118" y="18" width="62" height="40" rx="12" {...L} fill="#000" /><circle cx="136" cy="38" r="3" fill="#fff" /><circle cx="149" cy="38" r="3" fill="#fff" /><circle cx="162" cy="38" r="3" fill="#fff" /><path d="M132 58l-6 10 14-10" {...L} fill="#000" /><rect x="34" y="62" width="56" height="34" rx="11" {...L} fill="#fff" /><circle cx="50" cy="79" r="2.6" fill="#000" /><circle cx="62" cy="79" r="2.6" fill="#000" /><circle cx="74" cy="79" r="2.6" fill="#000" /><path d="M76 96l6 10-14-10" {...L} fill="#fff" />
      <circle cx="96" cy="118" r="12" {...L} fill="#fff" /><path d="M86 112c2-10 20-10 22 0" {...L} fill="#000" /><path d="M82 176c-4-26 4-40 14-44s22 8 22 22" {...L} fill="#fff" /><circle cx="146" cy="102" r="12" {...L} fill="#fff" /><path d="M134 98c0-12 24-12 24 0-8-4-16-4-24 0Z" {...L} fill="#000" /><path d="M126 176c0-36 8-56 22-58s22 26 20 58" {...L} fill="#000" /><path d="M116 146l14-8M60 176h130" {...L} strokeWidth={1.6} /></g>,
  ];
  return <svg viewBox="0 0 220 190" className="dg-step-art" aria-hidden="true">{arts[i]}</svg>;
};

/* ---------- stickers / emoji (own drawings) ---------- */
export const Heart = () => (
  <svg viewBox="0 0 100 92" aria-hidden="true"><path d="M50 88C14 62 2 44 4 26 6 10 22 2 34 4c8 1 13 6 16 12 3-6 8-11 16-12 12-2 28 6 30 22 2 18-10 36-46 62Z" fill="#ff2e8a" stroke="#000" strokeWidth="3" /><ellipse cx="36" cy="38" rx="9" ry="12" fill="#fff" stroke="#000" strokeWidth="2.5" /><ellipse cx="64" cy="38" rx="9" ry="12" fill="#fff" stroke="#000" strokeWidth="2.5" /><circle cx="39" cy="41" r="5" fill="#000" /><circle cx="61" cy="41" r="5" fill="#000" /></svg>
);
export const Popper = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 92 34 30l36 36Z" fill="#ffd24a" stroke="#000" strokeWidth="3" strokeLinejoin="round" /><path d="M22 60l14 14M28 46l26 26" stroke="#9982de" strokeWidth="6" /><path d="M48 24c6-10 14-12 20-6M66 40c10-4 18 0 18 8M58 14c2-6 8-8 12-4" fill="none" stroke="#ff008c" strokeWidth="4" strokeLinecap="round" /><circle cx="84" cy="22" r="4" fill="#1ce8ed" /><circle cx="76" cy="62" r="3.5" fill="#f9a220" /><rect x="40" y="6" width="6" height="10" rx="1" fill="#2de124" transform="rotate(20 43 11)" /></svg>
);
export const Trophy = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M28 10h44v22c0 16-10 28-22 28S28 48 28 32Z" fill="#e8b21c" stroke="#000" strokeWidth="3" /><path d="M28 18H14c0 14 6 22 16 24M72 18h14c0 14-6 22-16 24" fill="none" stroke="#000" strokeWidth="3" /><path d="M44 60h12v14H44Z" fill="#c99512" stroke="#000" strokeWidth="3" /><rect x="30" y="74" width="40" height="14" rx="3" fill="#8a5a12" stroke="#000" strokeWidth="3" /><path d="M38 20c0 10 2 16 6 22" stroke="#fff6c2" strokeWidth="4" strokeLinecap="round" fill="none" /></svg>
);
export const Sparkle = ({ c = "#ffd24a" }: { c?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2c2 10 8 16 18 18-10 2-16 8-18 18-2-10-8-16-18-18C12 18 18 12 20 2Z" fill={c} stroke="#000" strokeWidth="1.6" strokeLinejoin="round" /></svg>
);
export const Burst = ({ text, c = "#f9a220" }: { text: string; c?: string }) => {
  const pts = Array.from({ length: 32 }, (_, i) => { const r = i % 2 ? 40 : 50, a = (i / 32) * Math.PI * 2; return `${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`; }).join(" ");
  return (
    <svg viewBox="0 0 100 100" className="dg-burst" aria-hidden="true"><polygon points={pts} fill={c} /><text x="50" y="47" textAnchor="middle" fontSize="27" style={{ fontFamily: "var(--dg-display)", fontWeight: 800 }}>{text.slice(0, 2)}</text><text x="50" y="72" textAnchor="middle" fontSize="27" style={{ fontFamily: "var(--dg-display)", fontWeight: 800 }}>{text.slice(2)}</text></svg>
  );
};
/* the three extras inside every box */
export const Extra = ({ i }: { i: number }) => {
  const g = [
    <g key="0"><path d="M14 6h20v36l-10-8-10 8Z" fill="#ff008c" stroke="#000" strokeWidth="2.4" strokeLinejoin="round" /></g>,
    <g key="1"><rect x="5" y="10" width="38" height="28" rx="2" fill="#fff" stroke="#000" strokeWidth="2.4" /><path d="M25 14v20M29 18h10M29 23h8" stroke="#000" strokeWidth="2" /><rect x="10" y="15" width="10" height="9" fill="#1ce8ed" stroke="#000" strokeWidth="1.6" /></g>,
    <g key="2"><circle cx="24" cy="24" r="17" fill="#ffd24a" stroke="#000" strokeWidth="2.4" /><path d="M16 22c0-3 4-3 4 0M28 22c0-3 4-3 4 0M16 29c4 5 12 5 16 0" stroke="#000" strokeWidth="2.2" fill="none" strokeLinecap="round" /></g>,
    <g key="3"><path d="M8 8h24l8 8v24H8Z" fill="#c2b4eb" stroke="#000" strokeWidth="2.4" strokeLinejoin="round" /><path d="M32 8v8h8" fill="none" stroke="#000" strokeWidth="2.4" /><path d="M14 24h18M14 30h14" stroke="#000" strokeWidth="2" /></g>,
  ];
  return <svg viewBox="0 0 48 48" aria-hidden="true">{g[i]}</svg>;
};
