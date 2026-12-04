/* Original SVG icons and small illustrations for Mirabel. */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const S = (p: P) => ({ fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, ...p });

/* ---------- logo: wordmark with an oat sprig leaning over the "a" ---------- */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 170 120" aria-label="Mirabel" role="img">
      <g className="lg-sprig" transform="translate(104 2)">
        <path d="M14 108 C 12 80, 16 52, 26 24" stroke="#E56A27" strokeWidth="3" fill="none" strokeLinecap="round" />
        {[[26, 22, -18], [21, 40, -30], [17, 58, -36], [14, 76, -40]].map(([x, y, r], i) => (
          <g key={i}>
            <ellipse cx={x + 7} cy={y} rx="9" ry="4.6" transform={`rotate(${r} ${x + 7} ${y})`} fill="#F08A4B" />
            <ellipse cx={x - 7} cy={y + 4} rx="9" ry="4.6" transform={`rotate(${-r - 180} ${x - 7} ${y + 4})`} fill="#E56A27" />
          </g>
        ))}
        <ellipse cx="27" cy="9" rx="5" ry="9" transform="rotate(18 27 9)" fill="#F08A4B" />
      </g>
      <text x="0" y="86" className="lg-word" fontSize="46" fill="currentColor">Mirabel</text>
    </svg>
  );
}

/* ---------- UI ---------- */
export const Bag = (p: P) => (<svg viewBox="0 0 16 16" width="16" height="16" {...S(p)}><path d="M3 5.5h10l-.8 8.5H3.8L3 5.5Z" /><path d="M5.6 7V4.4a2.4 2.4 0 0 1 4.8 0V7" /></svg>);
export const User = (p: P) => (<svg viewBox="0 0 16 16" width="16" height="16" {...S(p)}><circle cx="8" cy="5" r="3" /><path d="M2.5 15c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6" /></svg>);
export const Chevron = (p: P) => (<svg viewBox="0 0 10 6" width="10" height="6" {...S(p)}><path d="M1 1l4 4 4-4" /></svg>);
export const Arrow = (p: P) => (<svg viewBox="0 0 16 16" width="16" height="16" {...S(p)}><path d="M4 12 12 4M5.5 4H12v6.5" /></svg>);
export const Close = (p: P) => (<svg viewBox="0 0 24 24" width="24" height="24" {...S({ strokeWidth: 1.6, ...p })}><path d="M3 3l18 18M21 3 3 21" /></svg>);
export const Plus = (p: P) => (<svg viewBox="0 0 12 12" width="12" height="12" {...S(p)}><path d="M6 1v10M1 6h10" /></svg>);
export const Minus = (p: P) => (<svg viewBox="0 0 12 12" width="12" height="12" {...S(p)}><path d="M1 6h10" /></svg>);
export const Clock = (p: P) => (<svg viewBox="0 0 14 14" width="12" height="12" {...S({ strokeWidth: 1, ...p })}><circle cx="7" cy="7" r="6" /><path d="M7 3.5V7l2.5 1.6" /></svg>);
export function Burger() {
  return (<svg viewBox="0 0 32 12" width="32" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M1 1.5h30" /><path className="bg-b" d="M13 10.5h18" /></svg>);
}
export const Insta = (p: P) => (<svg viewBox="0 0 16 16" width="15" height="15" {...S(p)}><rect x="1.5" y="1.5" width="13" height="13" rx="4" /><circle cx="8" cy="8" r="3" /><circle cx="12" cy="4" r=".6" fill="currentColor" /></svg>);
export const Pin = (p: P) => (<svg viewBox="0 0 16 16" width="15" height="15" {...S(p)}><circle cx="8" cy="8" r="6.5" /><path d="M7 12l1.6-6.4M6 6.8c0-1.5 1-2.4 2.4-2.4 1.5 0 2.3 1 2.3 2.2 0 1.6-.9 2.8-2.1 2.8" /></svg>);

/* ---------- need icons (filled) ---------- */
export const NeedIcon = ({ i }: { i: number }) => {
  const d = [
    <path key="0" d="M8 1.5C6 4.5 3.8 7 3.8 9.6a4.2 4.2 0 0 0 8.4 0C12.2 7 10 4.5 8 1.5Z" />,
    <g key="1"><circle cx="5" cy="6" r="2.6" /><circle cx="10.6" cy="5" r="2" /><circle cx="9.5" cy="10.5" r="3" /></g>,
    <path key="2" d="M8 1.2 2.8 3.2v4.2c0 3.4 2.2 6 5.2 7.4 3-1.4 5.2-4 5.2-7.4V3.2L8 1.2Z" />,
    <path key="3" d="M10.8 1.6A6.6 6.6 0 1 0 14.4 10 5.4 5.4 0 0 1 10.8 1.6Z" />,
  ][i % 4];
  return <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor">{d}</svg>;
};
export const SeriesIcon = ({ i }: { i: number }) => {
  const d = [
    <g key="0"><path d="M8 15V5" stroke="currentColor" strokeWidth="1.3" /><ellipse cx="10.5" cy="5.5" rx="2.6" ry="1.4" transform="rotate(-35 10.5 5.5)" /><ellipse cx="5.5" cy="7.5" rx="2.6" ry="1.4" transform="rotate(35 5.5 7.5)" /><ellipse cx="10.5" cy="9.5" rx="2.6" ry="1.4" transform="rotate(-35 10.5 9.5)" /><ellipse cx="8" cy="2.6" rx="1.3" ry="2.2" /></g>,
    <g key="1">{[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cx="8" cy="3.6" rx="1.8" ry="3" transform={`rotate(${r} 8 8)`} />)}<circle cx="8" cy="8" r="2" fill="#fff" /></g>,
    <g key="2"><circle cx="6" cy="10" r="3.6" /><circle cx="11" cy="9" r="2.6" /><path d="M7 6c0-2 1.2-3.6 3.4-4.2" stroke="currentColor" strokeWidth="1.2" fill="none" /></g>,
    <path key="3" d="M2.5 13.5C2.5 7 6.5 2.5 13.5 2.5 13.5 9 9.5 13.5 2.5 13.5Zm0 0L9 7" />,
    <g key="4"><path d="M8 15V6" stroke="currentColor" strokeWidth="1.2" />{[2, 4, 6].map((y) => <g key={y}><ellipse cx="6.6" cy={y + 1} rx="1.2" ry="1.8" /><ellipse cx="9.4" cy={y + 1} rx="1.2" ry="1.8" /></g>)}</g>,
  ][i % 5];
  return <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">{d}</svg>;
};

/* ---------- statement illustrations ---------- */
export function IlOat() {
  return (
    <svg viewBox="0 0 60 90" width="56" height="84" aria-hidden>
      <path d="M30 88C28 64 30 40 36 14" stroke="#E56A27" strokeWidth="3" fill="none" strokeLinecap="round" />
      {[[36, 16, -20], [33, 34, -28], [31, 52, -34]].map(([x, y, r], i) => (
        <g key={i}><ellipse cx={x + 9} cy={y} rx="11" ry="6" transform={`rotate(${r} ${x + 9} ${y})`} fill="#F68357" /><ellipse cx={x - 9} cy={y + 5} rx="11" ry="6" transform={`rotate(${-r - 180} ${x - 9} ${y + 5})`} fill="#E56A27" /></g>
      ))}
      <ellipse cx="38" cy="5" rx="5" ry="8" transform="rotate(16 38 5)" fill="#F68357" />
    </svg>
  );
}
export function IlSprout() {
  return (
    <svg viewBox="0 0 60 64" width="56" height="60" aria-hidden>
      <path d="M8 34h44l-4 22a8 8 0 0 1-8 7H20a8 8 0 0 1-8-7L8 34Z" fill="#602918" />
      <circle cx="22" cy="46" r="2.2" fill="#F6EBDD" /><circle cx="34" cy="52" r="2.2" fill="#F6EBDD" /><circle cx="42" cy="42" r="2.2" fill="#F6EBDD" />
      <path d="M30 34V18" stroke="#5F701B" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 22C22 22 16 16 16 8c8 0 14 6 14 14Z" fill="#5F701B" /><path d="M30 18c0-8 6-14 15-14 0 9-6 14-15 14Z" fill="#7C8F2A" />
    </svg>
  );
}
export function IlStars() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden fill="#F2B0B5">
      <path d="M14 4c1 7 3.5 9.6 10 10.5-6.5 1-9 3.6-10 10.5-1-6.9-3.5-9.5-10-10.5C10.5 13.6 13 11 14 4Z" />
      <path d="M29 22c.6 4.2 2.1 5.7 6 6.3-3.9.6-5.4 2.1-6 6.3-.6-4.2-2.1-5.7-6-6.3 3.9-.6 5.4-2.1 6-6.3Z" opacity=".8" />
    </svg>
  );
}
export function IlJar() {
  return (
    <svg viewBox="0 0 48 52" width="44" height="48" aria-hidden>
      <rect x="10" y="4" width="28" height="9" rx="3" fill="#432955" />
      <path d="M8 16c0-2 1.6-3 3.6-3h24.8c2 0 3.6 1 3.6 3v26a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V16Z" fill="#432955" />
      <rect x="14" y="24" width="20" height="14" rx="3" fill="#F6EBDD" />
      <path d="M19 31h10" stroke="#432955" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 30l6-4M40 36l7 1" stroke="#F9D45B" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
export function IlPen() {
  return (
    <svg viewBox="0 0 180 110" width="180" height="110" aria-hidden className="il-pen">
      <path className="pen-path" d="M8 40C40 70 90 82 140 52" stroke="#B5BC98" strokeWidth="1.5" fill="none" />
      <path d="M8 40 40 66M140 52l30-18" stroke="#B5BC98" strokeWidth="1" strokeDasharray="3 3" fill="none" />
      {[[8, 40], [40, 66], [170, 34]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.5" fill="#F6EBDD" stroke="#9AA27A" strokeWidth="1.2" />)}
      <circle cx="140" cy="52" r="4.5" fill="#4A8BE8" />
      <g transform="translate(146 66)">
        <path d="M2 2l12 30 4-10 10-4L2 2Z" fill="#fff" stroke="#222" strokeWidth="2" strokeLinejoin="round" />
        <path d="M10 15l6 6" stroke="#222" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
export function IlDrop() {
  return (
    <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden>
      <path d="M18 8C13 16 7 22 7 29a11 11 0 0 0 22 0C29 22 23 16 18 8Z" fill="#6CBAFF" />
      <path d="M34 4c-2 3.4-4.4 5.8-4.4 8.6a4.4 4.4 0 0 0 8.8 0C38.4 9.8 36 7.4 34 4Z" fill="#9CD0FF" />
      <path d="M12 28a6 6 0 0 0 5 6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".8" />
    </svg>
  );
}
export function IlShield() {
  return (
    <svg viewBox="0 0 44 48" width="36" height="40" aria-hidden>
      <path d="M22 3 6 9v12c0 11 7 19 16 24 9-5 16-13 16-24V9L22 3Z" fill="#432955" />
      <path d="M15 24l5 5 10-11" stroke="#F6EBDD" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function IlHand() {
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden>
      <path d="M14 44c-5-3-8-9-8-15V18a3 3 0 0 1 6 0v8V9a3 3 0 0 1 6 0v14V6a3 3 0 0 1 6 0v17V9a3 3 0 0 1 6 0v18l3-5a3 3 0 0 1 5 3l-6 11c-2 5-6 8-11 8h-7Z" fill="#E2744A" />
      <path d="M40 6l1.4 3.6L45 11l-3.6 1.4L40 16l-1.4-3.6L35 11l3.6-1.4L40 6Z" fill="#fff" />
      <circle cx="6" cy="8" r="2" fill="#fff" />
    </svg>
  );
}
export function IlSparkle() {
  return (<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="#F9D45B"><path d="M12 2c.8 6 3.6 8.8 10 10-6.4 1.2-9.2 4-10 10-.8-6-3.6-8.8-10-10C8.4 10.8 11.2 8 12 2Z" /></svg>);
}
export function Seal() {
  return (
    <svg viewBox="0 0 120 120" width="100" height="100" aria-hidden className="seal">
      <defs><path id="mb-seal" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
      <circle cx="60" cy="60" r="58" fill="#E9DFC2" stroke="#B8A36A" strokeWidth="2" />
      <circle cx="60" cy="60" r="36" fill="#9C8C55" />
      <text fontSize="10.5" letterSpacing="2.2" fill="#6E5F2E" fontFamily="var(--mb-ui)"><textPath href="#mb-seal">{"GENTLE FROM DAY ONE · FOR THE WHOLE FAMILY ·"}</textPath></text>
      <text x="60" y="56" textAnchor="middle" fontSize="13" fill="#F6EBDD" fontFamily="var(--mb-serif)">OAT</text>
      <text x="60" y="71" textAnchor="middle" fontSize="13" fill="#F6EBDD" fontFamily="var(--mb-serif)">MILK</text>
      <rect x="40" y="88" width="40" height="13" rx="2" fill="#F6EBDD" />
      <text x="60" y="98" textAnchor="middle" fontSize="8.5" fill="#6E5F2E" fontFamily="var(--mb-serif)">CARE</text>
    </svg>
  );
}
