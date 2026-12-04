/* Brightside: all illustration drawn for this replica (sun mascot, waves, icons, pixel cursors). */

const DK = "#121212";

/* ---------- pixel cursors (data URIs) ---------- */
const ARROW = [
  "X...........", "XX..........", "XWX.........", "XWWX........", "XWWWX.......", "XWWWWX......",
  "XWWWWWX.....", "XWWWWWWX....", "XWWWWWWWX...", "XWWWWWWWWX..", "XWWWWWWWWWX.", "XWWWWWWXXXXX",
  "XWWWXWWX....", "XWWX.XWWX...", "XWX..XWWX...", "XX....XWWX..", "X.....XWWX..", ".......XX...",
];
const HAND = [
  ".....XX.........", "....XWWX........", "....XWWX........", "....XWWX........", "....XWWXXX......",
  "....XWWXWWXXX...", "....XWWXWWXWWXX.", ".XX.XWWXWWXWWXWX", "XWWXXWWWWWWWWXWX", "XWWWXWWWWWWWWWWX",
  ".XWWWWWWWWWWWWWX", "..XWWWWWWWWWWWWX", "..XWWWWWWWWWWWX.", "...XWWWWWWWWWWX.", "...XWWWWWWWWWX..",
  "....XWWWWWWWWX..", "....XWWWWWWWWX..", "....XXXXXXXXXX..",
];
function pix(map: string[], s = 2) {
  let r = "";
  map.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === "X") r += `<rect x='${x * s}' y='${y * s}' width='${s}' height='${s}' fill='%23131313'/>`;
    if (c === "W") r += `<rect x='${x * s}' y='${y * s}' width='${s}' height='${s}' fill='%23fffefb'/>`;
  }));
  const w = map[0].length * s, h = map.length * s;
  return `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' shape-rendering='crispEdges'>${r}</svg>")`;
}
export const CURSORS = { arrow: `${pix(ARROW)} 1 1, auto`, hand: `${pix(HAND)} 10 1, pointer` };

/* ---------- sun mascot ---------- */
function star(n: number, ro: number, ri: number, c = 100) {
  const p: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? ri : ro;
    p.push(`${(c + Math.cos(a) * r).toFixed(2)},${(c + Math.sin(a) * r).toFixed(2)}`);
  }
  return p.join(" ");
}
const RAYS = star(40, 98, 86);

export function Sun({ big = false, className = "" }: { big?: boolean; className?: string }) {
  return (
    <span className={`sun ${big ? "is-big" : ""} ${className}`} data-sun>
      <svg viewBox="0 0 200 200" className="sun_svg" aria-hidden="true">
        <circle cx="100" cy="100" r="97" fill="var(--light)" />
        <g className="sun_rays"><polygon points={RAYS} fill="var(--mango)" stroke={DK} strokeWidth={big ? 1.4 : 2.6} strokeLinejoin="round" /></g>
        <circle cx="100" cy="100" r="80" fill="var(--light)" stroke={DK} strokeWidth={big ? 1.4 : 2.6} />
        <circle cx="100" cy="100" r="73.5" fill="var(--mango)" stroke={DK} strokeWidth={big ? 1.4 : 2.6} />
      </svg>
      <span className="sun_face" data-sun-face>
        <svg viewBox="0 0 60 40" aria-hidden="true">
          <g className="f-eyes"><circle cx="16" cy="12" r="4.6" fill={DK} /><circle cx="44" cy="10" r="4.6" fill={DK} /></g>
          <g className="f-wink"><circle cx="16" cy="12" r="4.6" fill={DK} /><path d="M38 11h12" stroke={DK} strokeWidth="4" strokeLinecap="round" /></g>
          <g className="f-happy"><path d="M11 13q5-6 10 0M39 11q5-6 10 0" fill="none" stroke={DK} strokeWidth="4" strokeLinecap="round" /></g>
          <path className="f-smile" d="M19 25q11 11 22 0" fill="none" stroke={DK} strokeWidth="4.2" strokeLinecap="round" />
          <path className="f-grin" d="M17 24q13 15 26 0z" fill={DK} stroke={DK} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}

export const ChatTail = () => (
  <svg className="chat_tail" viewBox="0 0 20 13" aria-hidden="true"><path d="M19 1C14 5 8 9 1 12c6 0 12-1 18-4z" fill="var(--orange)" stroke={DK} strokeWidth="1.8" strokeLinejoin="round" /></svg>
);

/* ---------- icons ---------- */
export const IconShuffle = () => (
  <svg viewBox="0 0 24 24" className="ico" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9M4 13a8 8 0 0 0 14.3 4.9M5 3v4h4M19 21v-4h-4" fill="none" stroke={DK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const IconPlay = () => (
  <svg viewBox="0 0 24 24" className="ico is-play" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="var(--pink)" stroke={DK} strokeWidth="2.2" strokeLinejoin="round" /></svg>
);
export const IconPlus = () => (
  <svg viewBox="0 0 24 24" className="acc_plus" aria-hidden="true"><path d="M12 3v18M3 12h18" stroke={DK} strokeWidth="2.2" strokeLinecap="round" /></svg>
);
export const PointerArrow = () => (
  <svg viewBox="0 0 24 24" className="spk_ptr" aria-hidden="true"><path d="M3 2l18 8.5-8 2.2-3.5 8z" fill="var(--orange)" stroke="#000" strokeWidth="2" strokeLinejoin="round" /></svg>
);
export const PostIcon = () => (
  <svg viewBox="0 0 32 32" className="post_ico" aria-hidden="true">
    <path d="M5 7.5A3.5 3.5 0 0 1 8.5 4h15A3.5 3.5 0 0 1 27 7.5v11a3.5 3.5 0 0 1-3.5 3.5H14l-6.5 5v-5h0A3.5 3.5 0 0 1 4 18.5z" fill="var(--pink)" stroke={DK} strokeWidth="2" strokeLinejoin="round" />
    <path d="M10 11h12M10 15.5h8" stroke={DK} strokeWidth="2" strokeLinecap="round" />
  </svg>
);
export const WfSquare = () => (
  <svg viewBox="0 0 10 10" className="wf_sq" aria-hidden="true"><rect x="1" y="1" width="8" height="8" fill="none" stroke="#fff" strokeWidth="1.4" /></svg>
);

/* ---------- sponsor marks (fictional) ---------- */
export const Lumen = () => (
  <span className="mq_logo is-lumen">lumen<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg></span>
);
export const Paperkite = () => (
  <span className="mq_logo is-kite"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l9 10-9 12-9-12z" fill="currentColor" /><path d="M12 1v22M3 11h18" stroke="var(--mango)" strokeWidth="1.6" /></svg>paperkite</span>
);

/* ---------- prefooter waves ---------- */
export function Waves({ className = "" }: { className?: string }) {
  return (
    <svg className={`wave ${className}`} viewBox="0 0 800 420" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 150C150 124 250 196 390 206S600 290 720 420H0z" fill="var(--mango)" />
      <path d="M0 238C130 214 236 278 350 288S520 356 590 420H0z" fill="var(--yellow)" />
      <path d="M0 318C110 298 208 346 300 354S420 396 452 420H0z" fill="var(--orange)" />
      <g fill="none" stroke={DK} strokeWidth="2.4">
        <path d="M0 150C150 124 250 196 390 206S600 290 720 420" vectorEffect="non-scaling-stroke" />
        <path d="M0 238C130 214 236 278 350 288S520 356 590 420" vectorEffect="non-scaling-stroke" />
        <path d="M0 318C110 298 208 346 300 354S420 396 452 420" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}
