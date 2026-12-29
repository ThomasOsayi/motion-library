// Original artwork for Tallyforth: the tally mark, icons, sample client marks and news icons.

export function TallyMark({ className, draw }: { className?: string; draw?: boolean }) {
  // four uprights and a slash; `draw` adds data hooks for lib/patterns/tally-draw
  const bars = [12, 44, 76, 108];
  return (
    <svg className={className} viewBox="0 0 132 100" aria-hidden="true">
      {bars.map((x) => <rect key={x} x={x} y="6" width="13" height="88" fill="currentColor" {...(draw ? { "data-tally-bar": "" } : {})} />)}
      <path d="M2 74 130 30" fill="none" stroke="currentColor" strokeWidth="12" {...(draw ? { "data-tally-slash": "" } : {})} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`tf-logo ${className ?? ""}`}>
      <TallyMark className="tf-logo-mark" />
      <span className="tf-logo-word">Tallyforth</span>
    </span>
  );
}

export const Plus = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.2" fill="none" /></svg>
);
export const Chevron = ({ className, dir = "right" }: { className?: string; dir?: "right" | "left" }) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden="true" style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}><path d="M4 1.5 8.5 6 4 10.5" stroke="currentColor" strokeWidth="1.3" fill="none" /></svg>
);
export const ArrowUp = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 38V6M6 19 20 5l14 14" stroke="currentColor" strokeWidth="4.5" fill="none" /></svg>
);
export const Pause = ({ className, playing }: { className?: string; playing: boolean }) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden="true">{playing ? <path d="M3.5 2v8M8.5 2v8" stroke="currentColor" strokeWidth="2" /> : <path d="M3 1.8v8.4L10 6z" fill="currentColor" />}</svg>
);
export const Corner = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1.5h7.5V10" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
);

export function NewsIcon({ k }: { k: string }) {
  if (k === "cal") return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <defs><linearGradient id="tfCal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d9def0" /></linearGradient></defs>
      <rect x="10" y="16" width="60" height="54" rx="8" fill="url(#tfCal)" stroke="#b9c2e6" />
      <path d="M10 24a8 8 0 0 1 8-8h44a8 8 0 0 1 8 8v8H10z" fill="#3366ff" />
      {[22, 34, 46, 58].map((x) => <rect key={x} x={x - 2} y="9" width="4" height="13" rx="2" fill="#7d8bb8" />)}
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={17 + c * 12.5} y={39 + r * 9.5} width="8" height="6" rx="1.5" fill={r === 0 && c === 1 ? "#3366ff" : "#c3cbe8"} />))}
    </svg>
  );
  if (k === "note") return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <rect x="18" y="8" width="46" height="64" rx="6" fill="#f4f6ff" stroke="#b9c2e6" />
      {[18, 28, 38, 48, 58].map((y) => <path key={y} d={`M28 ${y + 2}h28`} stroke="#8fa2f0" strokeWidth="3" strokeLinecap="round" />)}
      {[14, 26, 38, 50, 62].map((y) => <rect key={y} x="12" y={y} width="12" height="5" rx="2.5" fill="#3366ff" />)}
    </svg>
  );
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <rect x="16" y="6" width="48" height="68" rx="9" fill="#c6f14d" />
      <rect x="23" y="13" width="34" height="16" rx="3" fill="#081423" />
      <text x="53" y="26" textAnchor="end" fontSize="11" fontFamily="monospace" fill="#c6f14d">4,004</text>
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={23 + c * 12} y={35 + r * 12} width="9" height="9" rx="2.5" fill={c === 2 && r === 2 ? "#3366ff" : "#7fa12a"} />))}
    </svg>
  );
}

// Invented sample client marks (none of these companies exist)
export function ClientMark({ i }: { i: number }) {
  const ink = "#081423";
  switch (i) {
    case 0: return (
      <svg viewBox="0 0 200 40" aria-label="Northbank Studio, sample client mark"><circle cx="18" cy="20" r="13" fill="none" stroke={ink} strokeWidth="3" /><path d="M11 27 18 11l7 16" fill="none" stroke={ink} strokeWidth="3" /><text x="40" y="27" fontSize="19" fontFamily="Georgia, serif" fill={ink}>Northbank</text></svg>
    );
    case 1: return (
      <svg viewBox="0 0 200 40" aria-label="Quaystone Freight, sample client mark"><rect x="4" y="9" width="22" height="22" fill="#3366ff" /><rect x="12" y="17" width="22" height="22" fill="none" stroke={ink} strokeWidth="2.5" /><text x="44" y="28" fontSize="18" fontWeight="700" letterSpacing="2" fontFamily="Arial, sans-serif" fill={ink}>QUAYSTONE</text></svg>
    );
    case 2: return (
      <svg viewBox="0 0 200 40" aria-label="Fernlow Labs, sample client mark"><path d="M14 34C14 18 22 8 34 6c-2 12-8 22-20 28Z" fill="#2fa36b" /><path d="M14 34c-4-8-2-16 4-20" stroke="#2fa36b" strokeWidth="2.5" fill="none" /><text x="42" y="27" fontSize="20" fontFamily="Arial, sans-serif" fill={ink}>fernlow<tspan fill="#2fa36b">labs</tspan></text></svg>
    );
    case 3: return (
      <svg viewBox="0 0 200 40" aria-label="Brightmoor Coffee, sample client mark"><circle cx="20" cy="20" r="15" fill="#f08a24" /><path d="M8 24h24" stroke="#fff" strokeWidth="3" /><path d="M12 17h16" stroke="#fff" strokeWidth="3" /><text x="44" y="26" fontSize="16" fontStyle="italic" fontFamily="Georgia, serif" fill={ink}>Brightmoor</text></svg>
    );
    case 4: return (
      <svg viewBox="0 0 200 40" aria-label="Halden Outdoor, sample client mark"><path d="M4 32 16 10l8 13 5-7 11 16Z" fill={ink} /><text x="48" y="28" fontSize="17" fontWeight="800" letterSpacing="4" fontFamily="Arial, sans-serif" fill={ink}>HALDEN</text></svg>
    );
    default: return (
      <svg viewBox="0 0 200 40" aria-label="Oakvale Systems, sample client mark"><g fill="#6b4ee6">{[0, 1, 2].map((k) => <rect key={k} x={4 + k * 9} y={26 - k * 8} width="7" height={8 + k * 8} />)}</g><text x="38" y="27" fontSize="20" fontWeight="600" fontFamily="Arial, sans-serif" fill="#6b4ee6">oakvale</text></svg>
    );
  }
}

export function PartnerMark() {
  return (
    <svg viewBox="0 0 180 40" aria-label="Ledgerline, sample partner mark">
      {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return <circle key={k} cx={20 + Math.cos(a) * 11} cy={20 + Math.sin(a) * 11} r={k % 2 ? 2 : 3} fill="#081423" />; })}
      <text x="40" y="27" fontSize="20" fontFamily="Arial, sans-serif" fill="#081423">ledgerline</text>
    </svg>
  );
}
