// Original SVG art for the Castell replica: wordmark, monogram, laurel, signature, icons, product art.
import type { CSSProperties } from "react";

export function Wordmark({ className }: { className?: string }) {
  // two lines forced to the same width with textLength, like a stacked driver wordmark
  return (
    <svg className={className} viewBox="0 0 138 63" aria-label="Rio Castell" role="img">
      <text data-wm="1" x="0" y="29" className="wm-a">RIO</text>
      <text data-wm="2" x="0" y="61.5" className="wm-b">CASTELL</text>
    </svg>
  );
}

/** italic stroke monogram; strokes carry data-draw for the transition draw-in */
export function Mono({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 70 58" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="8" strokeLinejoin="miter" strokeLinecap="butt">
        <path data-draw d="M9 54 L19 6" />
        <path data-draw d="M17 9 H33 C42 9 42 27 31 27 H17" />
        <path data-draw d="M26 27 L32 54" />
        <path data-draw d="M66 12 C60 6 50 6 46 12 C41 20 40 38 43 47 C46 54 56 54 62 47" />
      </g>
    </svg>
  );
}

export function Laurel({ className }: { className?: string }) {
  const leaves = (side: 1 | -1) =>
    Array.from({ length: 7 }, (_, i) => {
      const a = (-70 + i * 22) * (Math.PI / 180), r = 20;
      const cx = 32 + side * Math.cos(a) * r, cy = 26 - Math.sin(a) * r * .95;
      const rot = side * (i * 22 - 70) + (side > 0 ? 0 : 180);
      return <ellipse key={i} cx={cx} cy={cy} rx="5.2" ry="2.1" transform={`rotate(${90 - rot} ${cx} ${cy})`} />;
    });
  return (
    <svg className={className} viewBox="0 0 64 52" fill="currentColor" aria-hidden>
      <g opacity=".85">{leaves(1)}{leaves(-1)}</g>
      <path d="M21 33 C20 20 26 13 33 13 C41 13 45 19 45 27 L45 33 C45 35 43 36 41 36 L24 36 C22 36 21 35 21 33 Z" />
      <path d="M27 24 H44 V29 H28 Z" fill="var(--laurel-cut, #0000)" />
    </svg>
  );
}

export function Signature({ className, sw = 14 }: { className?: string; sw?: number }) {
  return (
    <svg className={className} viewBox="0 0 420 320" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        <path data-sig d="M44 300 L250 26" />
        <path data-sig d="M118 236 C150 160 182 120 176 176 C170 226 150 262 196 206 C236 154 262 112 254 170 C248 214 250 240 300 186 L398 92" />
        <path data-sig d="M300 186 C320 210 344 214 360 196" />
      </g>
    </svg>
  );
}

export function TrackMap({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 30" fill="none" aria-hidden>
      <path d="M4 20 C8 12 18 10 26 12 L38 6 C44 3 50 6 52 10 L60 12 C70 13 77 17 74 22 C72 26 64 25 58 23 L40 22 C30 22 26 27 18 27 C10 27 2 25 4 20 Z" stroke="currentColor" strokeWidth="2" />
      <circle cx="38" cy="6" r="1.8" fill="currentColor" />
    </svg>
  );
}

export const Bag = () => (
  <svg viewBox="0 0 16 18" fill="none" aria-hidden><path d="M2 6.5 H14 L13 16.5 H3 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M5 6.5 V5 C5 2.8 6.3 1.5 8 1.5 C9.7 1.5 11 2.8 11 5 V6.5" stroke="currentColor" strokeWidth="1.8" /></svg>
);
export const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" aria-hidden><path d="M3 9 L9 3 M4 3 H9 V8" stroke="currentColor" strokeWidth="1.6" /></svg>
);
export const Hand = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M9 11 V4.5 C9 3.6 9.7 3 10.5 3 C11.3 3 12 3.6 12 4.5 V10 M12 9 C12 8.2 12.7 7.6 13.5 7.6 C14.3 7.6 15 8.2 15 9 V11 M15 10 C15 9.2 15.7 8.7 16.5 8.7 C17.3 8.7 18 9.2 18 10 V15 C18 18.5 15.8 21 12.5 21 C9.8 21 8.4 19.6 7 17.4 L4.6 13.6 C4.1 12.8 4.4 11.9 5.2 11.6 C5.9 11.3 6.6 11.6 7 12.2 L9 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Pad = () => (
  <svg viewBox="0 0 40 26" fill="none" aria-hidden><path d="M10 3 H30 C36 3 39 9 39 16 C39 22 36 24 33 24 C30 24 28 20 26 18 H14 C12 20 10 24 7 24 C4 24 1 22 1 16 C1 9 4 3 10 3 Z" stroke="currentColor" strokeWidth="2" /><path d="M9 10 V16 M6 13 H12" stroke="currentColor" strokeWidth="2" /><circle cx="29" cy="11" r="1.6" fill="currentColor" /><circle cx="32" cy="15" r="1.6" fill="currentColor" /></svg>
);
export const Flag = () => (
  <svg viewBox="0 0 28 16" aria-hidden fill="currentColor">
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={3 + (i % 6) * 4} y={2 + Math.floor(i / 6) * 4 + ((i % 6) % 2) * 0} width="2" height="2" opacity={(i + Math.floor(i / 6)) % 2 ? .3 : 1} />)}
    <path d="M2 1 V15" stroke="currentColor" strokeWidth="1.2" />
    <path d="M3 2 C10 0 16 4 26 2 V10 C16 12 10 8 3 10 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export function Tee({ dark, print }: { dark?: boolean; print: "num" | "photo" }) {
  const body = dark ? "#1b1b1b" : "#f7f7f4", ink = dark ? "#d8b65a" : "#1b1b1b";
  return (
    <svg viewBox="0 0 200 220" aria-hidden>
      <path d="M62 14 C74 26 126 26 138 14 L186 38 L170 82 L148 72 L150 206 H50 L52 72 L30 82 L14 38 Z" fill={body} stroke={dark ? "#000" : "#ddd"} strokeWidth="1.5" />
      <path d="M62 14 C74 30 126 30 138 14" fill="none" stroke={dark ? "#333" : "#ccc"} strokeWidth="3" />
      {print === "num" ? (
        <g fill={ink}>
          <text x="100" y="128" textAnchor="middle" fontSize="88" fontStyle="italic" fontWeight="900" fontFamily="Arial">27</text>
          <text x="100" y="152" textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="2" fontFamily="Arial">CASTELL</text>
          <path d="M70 66 l6 -10 l6 10 l-12 -6 h12 z" />
        </g>
      ) : (
        <g>
          <rect x="72" y="58" width="56" height="70" fill="#2b2b2b" />
          <circle cx="100" cy="86" r="16" fill="#d2ff00" />
          <rect x="84" y="80" width="32" height="7" rx="3" fill="#111" />
          <text x="100" y="146" textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="1.5" fontFamily="Arial" fill="#1b1b1b">RIO CASTELL</text>
        </g>
      )}
    </svg>
  );
}
