// Hepatica Foundation artwork: an original mark built from the replica's own shape kit.
// The mark is a three-lobed hepatica leaf: three pointed leaf lenses aimed at a centre point plus a round bud,
// laid out on a 2 x 2 module grid. The photo frames reuse the same modules (leaf, bud, droplet).

import type { ReactElement, SVGProps } from "react";

export const LEAF_TL = "M0 0A47 47 0 0 1 47 47A47 47 0 0 1 0 0Z";
export const LEAF_TR = "M53 47A47 47 0 0 1 100 0A47 47 0 0 1 53 47Z";
export const LEAF_BL = "M0 100A47 47 0 0 1 47 53A47 47 0 0 1 0 100Z";
export const BUD = { cx: 76.5, cy: 76.5, r: 23.5 };

type MarkColors = { a?: string; b?: string; c?: string; d?: string };

export function Mark({ a = "var(--mark-blue)", b = "var(--green)", c = "var(--mark-blue)", d = "var(--purple)", ...p }: MarkColors & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...p}>
      <path d={LEAF_TL} fill={a} />
      <path d={LEAF_TR} fill={b} />
      <path d={LEAF_BL} fill={c} />
      <circle {...BUD} fill={d} />
    </svg>
  );
}

export function MarkOutline({ stroke = "var(--green)", ...p }: { stroke?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="-3 -3 106 106" aria-hidden="true" {...p}>
      <g fill="none" stroke={stroke} strokeWidth="1.6" vectorEffect="non-scaling-stroke">
        <path d={LEAF_TL} vectorEffect="non-scaling-stroke" />
        <path d={LEAF_TR} vectorEffect="non-scaling-stroke" />
        <path d={LEAF_BL} vectorEffect="non-scaling-stroke" />
        <circle {...BUD} vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="hp-logo">
      <Mark className="hp-logo__mark" />
      <span className="hp-logo__label">hepatica foundation</span>
    </span>
  );
}

/** pale tile field: each cell is one mini mark, each module its own twinkling group */
const PALE = ["var(--blue-light)", "var(--pink-light)", "var(--blue-lightest)", "var(--pink)"];
export function Pattern({ rows, cell = 56, className, seed = 1 }: { rows: string[]; cell?: number; className?: string; seed?: number }) {
  const cols = Math.max(...rows.map((r) => r.length));
  let s = seed;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const out: ReactElement[] = [];
  rows.forEach((row, y) => row.split("").forEach((ch, x) => {
    if (ch === ".") return;
    const parts = ch === "#" ? [0, 1, 2, 3] : ch === "a" ? [0, 2] : ch === "b" ? [1, 3] : ch === "c" ? [0, 1] : [2, 3];
    parts.forEach((m) => {
      const fill = PALE[Math.floor(rnd() * 3.2)];
      out.push(
        <g key={`${x}-${y}-${m}`} className="hp-pg" transform={`translate(${x * cell} ${y * cell}) scale(${(cell - 4) / 100})`}>
          {m === 0 && <path d={LEAF_TL} fill={fill} />}
          {m === 1 && <path d={LEAF_TR} fill={fill} />}
          {m === 2 && <path d={LEAF_BL} fill={fill} />}
          {m === 3 && <circle {...BUD} fill={fill} />}
        </g>,
      );
    });
  }));
  return (
    <svg className={className} viewBox={`0 0 ${cols * cell} ${rows.length * cell}`} aria-hidden="true">{out}</svg>
  );
}

/* lime lines, drawn by view-line-draw */
export const LineHeader = () => (
  <svg viewBox="0 0 575 230" fill="none" aria-hidden="true"><path d="M-12 206H210C338 206 436 134 478 -12" stroke="var(--green)" strokeWidth="9" strokeLinecap="round" /></svg>
);
export const LineHeaderMobile = () => (
  <svg viewBox="0 0 410 90" fill="none" aria-hidden="true" preserveAspectRatio="none"><path d="M-12 74C110 74 230 74 300 66C352 60 388 40 424 4" stroke="var(--green)" strokeWidth="6" strokeLinecap="round" /></svg>
);
export const LineCards = () => (
  <svg viewBox="0 0 1300 420" fill="none" aria-hidden="true" preserveAspectRatio="none"><path d="M-60 268H1050C1150 268 1214 236 1262 150C1290 98 1304 40 1330 -20" stroke="var(--green)" strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
);
export const LineStory = () => (
  <svg viewBox="0 0 430 1000" fill="none" aria-hidden="true"><path d="M300 -12V430C300 640 352 790 450 900" stroke="var(--green)" strokeWidth="9" strokeLinecap="round" /></svg>
);

/* icons */
type I = SVGProps<SVGSVGElement>;
export const Globe = (p: I) => (
  <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...p}><circle cx="10" cy="10" r="8" /><path d="M2 10h16M10 2c2.4 2.3 3.4 5 3.4 8s-1 5.7-3.4 8c-2.4-2.3-3.4-5-3.4-8s1-5.7 3.4-8z" /></svg>
);
export const Search = (p: I) => (
  <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" {...p}><circle cx="10.5" cy="10.5" r="7.5" /><path d="M16 16l5.5 5.5" /></svg>
);
export const Close = (p: I) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" {...p}><path d="M3 3l18 18M21 3L3 21" /></svg>
);
export const Chev = (p: I) => (
  <svg viewBox="0 0 14.6 8.3" width="14" height="8" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}><path d="m1.4 1.4 5.9 5.9 5.9-5.9" /></svg>
);
export const Contrast = (p: I) => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" {...p}><circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M10 1.8a8.2 8.2 0 0 1 0 16.4z" fill="currentColor" /></svg>
);
export const FontSize = (p: I) => (
  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" {...p}><path d="M7 4h11M12.5 4v13M2 9h7M5.5 9v8" /></svg>
);
export const Envelope = (p: I) => (
  <svg viewBox="0 0 64 64" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}><rect x="8" y="16" width="48" height="34" rx="6" /><path d="M10 20l22 17 22-17" /><path d="M46 6c4 1 8 4 9 8M50 1c6 2 11 6 13 12" strokeWidth="4" /></svg>
);

export const Social = {
  f: () => <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.6 2 10.6 3.4 10.6 5.8V8H8.4v3h2.2v11H14V11h2.6l.4-3z" /></svg>,
  ig: () => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>,
  yt: () => <svg viewBox="0 0 24 24" width="24" height="22" fill="currentColor" aria-hidden="true"><path d="M22 8.2c-.2-1.6-1-2.6-2.6-2.8C17 5 12 5 12 5s-5 0-7.4.4C3 5.6 2.2 6.6 2 8.2 1.8 9.6 1.8 12 1.8 12s0 2.4.2 3.8c.2 1.6 1 2.6 2.6 2.8C7 19 12 19 12 19s5 0 7.4-.4c1.6-.2 2.4-1.2 2.6-2.8.2-1.4.2-3.8.2-3.8s0-2.4-.2-3.8zM10 15V9l5.2 3z" /></svg>,
  li: () => <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M3.5 9h3.8v12H3.5zM5.4 3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.6 9h3.6v1.7c.5-1 1.8-2 3.7-2 3.9 0 4.6 2.5 4.6 5.8V21h-3.8v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.6z" /></svg>,
};
