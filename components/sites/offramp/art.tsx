// Original stickers and icons for The Off Ramp replica (no reference artwork).

export function Rocket({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 120" aria-hidden="true">
      <path d="M30 4c12 12 16 30 14 54H16C14 34 18 16 30 4Z" fill="#e2252b" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M16 58l-10 22 12-6M44 58l10 22-12-6" fill="#b5151b" stroke="#1a1a1a" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="30" cy="34" r="7" fill="#81c5e2" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M18 58h24v10H18z" fill="#1a1a1a" />
      <path d="M22 68c2 14 6 22 8 30 2-8 6-16 8-30Z" fill="#f9c314" stroke="#1a1a1a" strokeWidth="1.6" />
      <path d="M26 68c1 8 3 13 4 18 1-5 3-10 4-18Z" fill="#f15935" />
      <text x="30" y="54" textAnchor="middle" fontSize="9" fontFamily="Arial" fontWeight="700" fill="#fff">3</text>
    </svg>
  );
}

export function Bell() {
  return (
    <svg viewBox="0 0 160 130" aria-hidden="true">
      <defs>
        <linearGradient id="or-bell" x1="0" x2="1">
          <stop offset="0" stopColor="#7d838a" /><stop offset=".35" stopColor="#f3f5f7" /><stop offset=".6" stopColor="#b9bfc5" /><stop offset="1" stopColor="#555b62" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="116" rx="72" ry="12" fill="#151515" />
      <path d="M8 106h144v10H8z" fill="#222" />
      <path d="M18 104c0-40 28-66 62-66s62 26 62 66Z" fill="url(#or-bell)" stroke="#3a3d41" strokeWidth="1.5" />
      <path d="M40 70c8-14 20-20 34-22" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" fill="none" />
      <rect x="72" y="22" width="16" height="18" rx="3" fill="url(#or-bell)" stroke="#3a3d41" />
      <ellipse cx="80" cy="18" rx="14" ry="6" fill="url(#or-bell)" stroke="#3a3d41" />
    </svg>
  );
}

export function Cubes() {
  const cube = (x: number, y: number) => (
    <g transform={`translate(${x} ${y})`} stroke="#00a65d" strokeWidth="3" strokeLinejoin="round">
      <path d="M0 15 26 0l26 15-26 15Z" fill="#7fe0b0" />
      <path d="M0 15v30l26 15V30Z" fill="#00a65d" />
      <path d="M52 15v30L26 60V30Z" fill="#2fcf8a" />
    </g>
  );
  return (
    <svg viewBox="0 0 160 150" aria-hidden="true">
      {cube(54, 0)}{cube(28, 45)}{cube(80, 45)}{cube(2, 88)}{cube(54, 88)}{cube(106, 88)}
    </svg>
  );
}

export function Ruler() {
  return (
    <svg viewBox="0 0 240 60" aria-hidden="true">
      <g transform="rotate(-12 120 30)">
        <rect x="6" y="18" width="228" height="26" rx="3" fill="#f2d48b" stroke="#8a6a2c" strokeWidth="1.5" />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${16 + i * 10} 18v${i % 5 === 0 ? 12 : 7}`} stroke="#5c4415" strokeWidth="1.2" />)}
      </g>
    </svg>
  );
}

export function Bulb() {
  return (
    <svg viewBox="0 0 90 130" aria-hidden="true">
      <path d="M45 6c22 0 38 16 38 38 0 16-10 26-16 34-4 6-4 12-4 16H27c0-4 0-10-4-16C17 70 7 60 7 44 7 22 23 6 45 6Z" fill="#fff6b8" stroke="#1a1a1a" strokeWidth="2.5" />
      <path d="M34 92V62l11 10 11-10v30" fill="none" stroke="#f15935" strokeWidth="2.5" />
      <path d="M27 96h36v8H27zM29 104h32v8H29zM34 112h22l-4 10H38z" fill="#9aa0a6" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M24 34c3-10 10-16 18-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Fork() {
  return (
    <svg viewBox="0 0 70 160" aria-hidden="true">
      <g transform="rotate(18 35 80)">
        <path d="M22 8v40c0 8 6 12 13 12s13-4 13-12V8" fill="none" stroke="#c9ced3" strokeWidth="6" strokeLinecap="round" />
        <path d="M35 8v38" stroke="#c9ced3" strokeWidth="6" strokeLinecap="round" />
        <path d="M35 58v94" stroke="#aab0b6" strokeWidth="9" strokeLinecap="round" />
        <path d="M32 70v70" stroke="#fff" strokeWidth="2" opacity=".6" />
      </g>
    </svg>
  );
}

export function Mailbox() {
  return (
    <svg viewBox="0 0 170 220" aria-hidden="true">
      <path d="M78 150h14v70H78z" fill="#3a3a3a" />
      <path d="M22 70c0-34 22-56 63-56s63 22 63 56v86H22Z" fill="#e2252b" stroke="#7a0f12" strokeWidth="3" />
      <path d="M40 74h90v12H40z" fill="#1a1a1a" />
      <rect x="54" y="104" width="62" height="28" rx="2" fill="#fff" />
      <text x="85" y="123" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="13" fill="#e2252b">POST</text>
      <path d="M30 156h110v10H30z" fill="#b5151b" />
      <path d="M44 42c10-14 26-20 44-20" stroke="#ff8f8f" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

export function TV({ src }: { src: string }) {
  return (
    <div className="or-tv" data-mh>
      <div className="or-tv-box" data-mh-target>
        <div className="or-tv-screen">
          <img src={src} alt="A sample film from the house: an orchestra and choir rehearsing" loading="lazy" />
          <span className="or-tv-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
        </div>
        <div className="or-tv-side"><i /><i /><span /><span /></div>
      </div>
      <div className="or-tv-legs"><i /><i /></div>
    </div>
  );
}

/* little pieces for the rain */
const P = (inner: string, vb = "0 0 60 60") => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
export const RAIN: Record<string, string> = {
  rocket: P(`<path d="M30 4c12 12 16 30 14 54H16C14 34 18 16 30 4Z" fill="#e2252b" stroke="#1a1a1a" stroke-width="2"/><path d="M16 58l-10 22 12-6M44 58l10 22-12-6" fill="#b5151b" stroke="#1a1a1a" stroke-width="2"/><circle cx="30" cy="34" r="7" fill="#81c5e2" stroke="#1a1a1a" stroke-width="2"/><path d="M22 66c2 14 6 22 8 30 2-8 6-16 8-30Z" fill="#f9c314"/>`, "0 0 60 100"),
  carrot: P(`<path d="M18 22c8-4 18-2 22 6L22 58c-4 2-8 0-8-4Z" fill="#f15935" stroke="#1a1a1a" stroke-width="2"/><path d="M34 22c2-10 8-16 16-18-2 8-6 14-12 18M36 26c8-4 16-4 22 0-6 4-14 4-22 0" fill="#00a65d" stroke="#1a1a1a" stroke-width="2"/>`),
  leaf: P(`<path d="M8 52C8 24 26 8 54 6c0 28-16 46-46 46Z" fill="#00a65d" stroke="#1a1a1a" stroke-width="2"/><path d="M10 50 44 16" stroke="#1a1a1a" stroke-width="2"/>`),
  moon: P(`<path d="M40 6a24 24 0 1 0 14 40A20 20 0 0 1 40 6Z" fill="#f9c314" stroke="#1a1a1a" stroke-width="2"/>`),
  pillow: P(`<path d="M6 14c16 4 32 4 48 0-4 12-4 20 0 32-16-4-32-4-48 0 4-12 4-20 0-32Z" fill="#fff" stroke="#1a1a1a" stroke-width="2"/>`),
  bulb: P(`<path d="M30 4c12 0 20 8 20 20 0 9-6 14-9 19-2 3-2 6-2 8H21c0-2 0-5-2-8-3-5-9-10-9-19C10 12 18 4 30 4Z" fill="#fff6b8" stroke="#1a1a1a" stroke-width="2"/><path d="M21 51h18v6H21z" fill="#9aa0a6" stroke="#1a1a1a" stroke-width="2"/>`),
  pencil: P(`<path d="M8 50 42 8l10 8-34 42-12 4Z" fill="#f9c314" stroke="#1a1a1a" stroke-width="2"/><path d="M42 8l10 8" stroke="#ff8ac4" stroke-width="6"/>`),
  cube: P(`<path d="M4 16 30 2l26 14-26 14Z" fill="#7fe0b0" stroke="#00a65d" stroke-width="2.5"/><path d="M4 16v28l26 14V30Z" fill="#00a65d" stroke="#00a65d" stroke-width="2.5"/><path d="M56 16v28L30 58V30Z" fill="#2fcf8a" stroke="#00a65d" stroke-width="2.5"/>`),
};

export function MenuIcon() {
  return (
    <svg viewBox="0 0 26 22" aria-hidden="true">
      <circle cx="7" cy="3" r="2.6" fill="currentColor" />
      <path d="M3.6 7h6.8l-1 7H8.6v7h-3v-7H4.6Z" fill="currentColor" />
      <path d="M15 4h9l-4.5 6Z" fill="currentColor" />
      <path d="M15 18h9l-4.5-6Z" fill="currentColor" />
    </svg>
  );
}

export function Arrow({ dir = "ne" }: { dir?: "ne" | "e" | "w" | "sw" }) {
  const rot = { ne: 0, e: 45, w: 225, sw: 180 }[dir];
  return (
    <svg className="or-arrow" viewBox="0 0 16 16" style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}
