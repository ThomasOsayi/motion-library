/* Talus brand art, drawn for this replica: a ring holding a scree slope of three stones under a peak. */

export function Mark({ size = 50 }: { size?: number }) {
  return (
    <svg className="tl-mark" viewBox="0 0 50 50" width={size} height={size} aria-hidden="true">
      <circle cx="25" cy="25" r="22" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M9.5 31.5 L19 18.5 L24 24 L30 14.5 L41 31.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M26.6 20 L30 14.5 L33.4 20 L31.4 18.9 L30 20.3 L28.4 18.9 Z" fill="currentColor" />
      <rect x="15" y="34" width="6.4" height="4" rx="1.8" fill="currentColor" />
      <rect x="22.8" y="34.5" width="5" height="3.4" rx="1.5" fill="currentColor" />
      <rect x="29.2" y="34" width="6" height="4" rx="1.8" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ sub = "Mountain guides" }: { sub?: string }) {
  return (
    <span className="tl-wordmark">
      <Mark size={64} />
      <span className="tl-wordmark__t">
        <span className="tl-wordmark__n">Talus</span>
        <span className="tl-wordmark__s">{sub}</span>
      </span>
    </span>
  );
}

export function SubBrand({ name }: { name: string }) {
  return (
    <span className="tl-subbrand">
      <Mark size={26} />
      <span><b>{name}</b><small>by Talus guides</small></span>
    </span>
  );
}

export function LongArrow({ dir = 1 }: { dir?: 1 | -1 }) {
  return (
    <svg className="tl-larrow" viewBox="0 0 40 14" width="40" height="14" aria-hidden="true" style={dir < 0 ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M0 7h38M32 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function BtnArrow({ dir = 1 }: { dir?: 1 | -1 }) {
  return (
    <svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true" style={dir < 0 ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M2 10h23M17 3l8 7-8 7" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Close() {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 13l14 14M27 13L13 27" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Stars() {
  return (
    <span className="tl-stars" aria-label="5 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 6L10 14.8 4.7 17.8l1.2-6L1.4 7.7l6-.7z" fill="currentColor" /></svg>
      ))}
    </span>
  );
}

export function Social({ kind }: { kind: "fb" | "ig" | "chat" | "trip" }) {
  const p = {
    fb: <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.7V14h2.7v8" fill="none" stroke="currentColor" strokeWidth="1.3" />,
    ig: <g fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.7" /><circle cx="16.9" cy="7.1" r=".6" fill="currentColor" /></g>,
    chat: <g fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 19z" /><path d="M9 9.5c.3 2 2.4 4.4 5 5l1.2-1.3" /></g>,
    trip: <g fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="7" cy="13" r="3.4" /><circle cx="17" cy="13" r="3.4" /><path d="M3 9h18M12 9v1.5" /><circle cx="7" cy="13" r=".8" fill="currentColor" /><circle cx="17" cy="13" r=".8" fill="currentColor" /></g>,
  }[kind];
  return <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">{p}</svg>;
}

/* invented partner badges for the marquee: generic shapes plus text, no real organisations */
export function PartnerBadge({ name, i }: { name: string; i: number }) {
  const shape = i % 4;
  return (
    <span className={`tl-partner is-s${shape}`}>
      <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
        {shape === 0 && <><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M12 31l8-11 5 6 4-5 7 10z" fill="currentColor" /></>}
        {shape === 1 && <><rect x="5" y="5" width="38" height="38" rx="5" fill="currentColor" /><path d="M14 30l10-14 10 14" fill="none" stroke="#f2f2f3" strokeWidth="3" /></>}
        {shape === 2 && <><path d="M24 4l17 8v12c0 10-8 17-17 20C15 41 7 34 7 24V12z" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M16 26l6 6 11-13" fill="none" stroke="currentColor" strokeWidth="3" /></>}
        {shape === 3 && <><path d="M24 6c8 7 13 14 13 21a13 13 0 0 1-26 0c0-7 5-14 13-21z" fill="currentColor" /><path d="M18 30c2 3 5 4 8 3" stroke="#f2f2f3" strokeWidth="2.5" fill="none" /></>}
      </svg>
      <span>{name}</span>
    </span>
  );
}

/* tiny drawn location map for the contact overlay */
export function MiniMap() {
  return (
    <svg className="tl-minimap" viewBox="0 0 460 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="460" height="180" fill="#bfe3cf" />
      <path d="M0 120 C80 100 140 140 230 118 S380 70 460 90" stroke="#fff" strokeWidth="10" fill="none" />
      <path d="M250 0 C260 50 240 90 270 180" stroke="#fff" strokeWidth="7" fill="none" />
      <path d="M330 0 C320 40 360 110 420 180" stroke="#aac7d9" strokeWidth="6" fill="none" />
      <circle cx="300" cy="60" r="9" fill="#e0457b" /><circle cx="390" cy="140" r="9" fill="#e0457b" />
      <path d="M232 112c0-12 9-20 18-20s18 8 18 20c0 12-18 30-18 30s-18-18-18-30z" fill="#d93025" />
      <circle cx="250" cy="111" r="6" fill="#7a1010" />
      <g transform="translate(14 12)"><rect width="190" height="76" rx="3" fill="#fff" /><text x="12" y="22" fontSize="12" fill="#222" fontFamily="Arial">Talus Mountain Guides</text><text x="12" y="40" fontSize="9.5" fill="#666" fontFamily="Arial">14 Glacier Road, Corrie Village</text><rect x="12" y="50" width="88" height="18" rx="9" fill="#1a73e8" /><text x="22" y="62.5" fontSize="9" fill="#fff" fontFamily="Arial">Open in maps</text></g>
      <text x="276" y="114" fontSize="11" fill="#b3261e" fontFamily="Arial">Talus base (sample)</text>
    </svg>
  );
}
