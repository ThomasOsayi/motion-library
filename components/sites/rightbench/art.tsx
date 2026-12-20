// Original artwork for Rightbench: the bench mark, the wordmark and "Perch", an owl operator in a headset.

export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg className="rb-mark" width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <rect width="26" height="26" rx="7" fill="#C6E79E" />
      <path d="M6 9.5h14M6 13.5h14M8 13.5v6M18 13.5v6M6.5 9.5V7" fill="none" stroke="#183A33" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={light ? "rb-wm light" : "rb-wm"}>
      <Mark />
      <span>rightbench</span>
    </span>
  );
}

/* Perch: viewBox 300 x 380. `wave` raises the right wing; classes let CSS blink the eyes and wave the wing. */
export function Owl({ className = "", wave = true }: { className?: string; wave?: boolean }) {
  return (
    <svg className={`rb-owl ${className}`} viewBox="0 0 300 380" aria-hidden="true">
      <defs>
        <linearGradient id="owlBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" /><stop offset=".7" stopColor="#F4EDE1" /><stop offset="1" stopColor="#E6DCCB" />
        </linearGradient>
        <linearGradient id="owlWing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2C5A4F" /><stop offset="1" stopColor="#123029" />
        </linearGradient>
        <radialGradient id="owlEye" cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EEF2EF" />
        </radialGradient>
      </defs>
      {/* feet */}
      <g fill="#F4B73E" stroke="#D9982A" strokeWidth="2">
        <path d="M108 344c-6 12-4 22 6 22s14-6 16-12 4-12-2-14-14-4-20 4z" />
        <path d="M192 344c6 12 4 22-6 22s-14-6-16-12-4-12 2-14 14-4 20 4z" />
      </g>
      {/* left wing (behind) */}
      <path d="M58 196c-30 40-34 98-6 142 10 14 28 6 30-10 4-40 6-84-24-132z" fill="url(#owlWing)" />
      {/* body */}
      <path d="M150 64c-70 0-112 52-112 138 0 92 46 156 112 156s112-64 112-156c0-86-42-138-112-138z" fill="url(#owlBody)" />
      {/* tufts */}
      <path d="M78 92l-8-46 44 30z" fill="#183A33" /><path d="M222 92l8-46-44 30z" fill="#183A33" />
      {/* belly */}
      <ellipse cx="150" cy="268" rx="70" ry="76" fill="#E6F3D4" />
      <g fill="none" stroke="#AEDA7E" strokeWidth="3.2" strokeLinecap="round">
        <path d="M116 236q9 9 18 0M150 236q9 9 18 0M133 258q9 9 18 0M167 258q9 9 18 0M99 258q9 9 18 0M116 280q9 9 18 0M150 280q9 9 18 0M133 302q9 9 18 0" />
      </g>
      {/* face disc */}
      <path d="M150 120c-46 0-82 22-82 56 0 30 30 50 82 50s82-20 82-50c0-34-36-56-82-56z" fill="#FFFFFF" opacity=".55" />
      {/* eyes */}
      <g className="rb-eyes">
        <circle cx="112" cy="168" r="34" fill="url(#owlEye)" stroke="#AEDA7E" strokeWidth="6" />
        <circle cx="188" cy="168" r="34" fill="url(#owlEye)" stroke="#AEDA7E" strokeWidth="6" />
        <circle className="rb-pupil" cx="116" cy="170" r="15" fill="#183A33" />
        <circle className="rb-pupil" cx="184" cy="170" r="15" fill="#183A33" />
        <circle cx="121" cy="164" r="5" fill="#fff" /><circle cx="189" cy="164" r="5" fill="#fff" />
      </g>
      {/* cheeks + beak */}
      <ellipse cx="88" cy="204" rx="11" ry="6" fill="#F6B8A0" opacity=".55" />
      <ellipse cx="212" cy="204" rx="11" ry="6" fill="#F6B8A0" opacity=".55" />
      <path d="M138 196h24l-12 20z" fill="#F4B73E" stroke="#D9982A" strokeWidth="2" strokeLinejoin="round" />
      {/* headset */}
      <path d="M62 160c0-62 40-96 88-96s88 34 88 96" fill="none" stroke="#183A33" strokeWidth="9" strokeLinecap="round" />
      <rect x="48" y="146" width="24" height="44" rx="12" fill="#183A33" />
      <rect x="228" y="146" width="24" height="44" rx="12" fill="#183A33" />
      <path d="M240 188c4 26-14 40-52 40" fill="none" stroke="#183A33" strokeWidth="5" strokeLinecap="round" />
      <circle cx="184" cy="228" r="8" fill="#C6E79E" stroke="#183A33" strokeWidth="3" />
      {/* right wing, waving */}
      <g className={wave ? "rb-wing wave" : "rb-wing"}>
        <path d="M242 200c34 6 54-22 50-58-2-14-18-14-24-2-10 20-22 34-36 40z" fill="url(#owlWing)" />
      </g>
    </svg>
  );
}

export const Chev = () => <span aria-hidden="true">›</span>;
export const LockI = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" /></svg>
);
export const CheckDot = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#183A33" /><path d="M4.6 8.3l2.2 2.2 4.6-5" fill="none" stroke="#C6E79E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Ck = () => (
  <svg className="ck" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" /><path d="M6.5 12.5l3.6 3.6 7.4-8" /></svg>
);
export const DrawCk = () => (
  <svg className="dck" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" /><path d="M4.6 8.3l2.2 2.2 4.6-5" /></svg>
);
export const Shield = () => (
  <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" fill="none" stroke="#183A33" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M24 6l14 5v11c0 9-6 16-14 20-8-4-14-11-14-20V11z" /><path d="M17 24l5 5 9-10" /></svg>
);
export const LinkedIn = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zM9 9h2.9v1.7h.1c.4-.8 1.4-1.9 3.1-1.9 3.3 0 3.9 2.2 3.9 5V21h-3v-6.2c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H9z" /></svg>
);
export const IndIcon = ({ i }: { i: number }) => {
  const d = [
    "M5 19V9l7-5 7 5v10M9 19v-5h6v5", "M4 20V8h16v12M8 12h2M14 12h2M8 16h2M14 16h2", "M4 11l8-7 8 7M6 10v10h12V10",
    "M12 4v16M4 12h16", "M5 7h14l-1.5 9h-11zM9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM16 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    "M12 3a5 5 0 0 1 5 5c0 4-5 9-5 9s-5-5-5-9a5 5 0 0 1 5-5z", "M14 4l6 6-9 9H5v-6z", "M12 3v18M5 7h14M7 7l-3 7h6zM17 7l-3 7h6z",
  ][i % 8];
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
};

/* rotating seal text for the replacement promise card */
export function Seal() {
  return (
    <svg className="seal-ring" viewBox="0 0 220 220" aria-hidden="true">
      <defs><path id="sealPath" d="M110 110m-86 0a86 86 0 1 1 172 0a86 86 0 1 1-172 0" /></defs>
      <text fill="#C6E79E" fontSize="15" letterSpacing="4.2" fontFamily="var(--fm)">
        <textPath href="#sealPath">COVERED · EVERY HIRE · EVERY MONTH YOU STAY · </textPath>
      </text>
    </svg>
  );
}
