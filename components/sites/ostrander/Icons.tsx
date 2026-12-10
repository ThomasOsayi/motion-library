// Original line and solid icons for the Ostrander Museum replica.

export function Logo({ className = "" }: { className?: string }) {
  // A white ticket-like plaque with a round notch bitten out of the top and bottom edges, three stacked words.
  return (
    <svg className={className} viewBox="0 0 121 121" role="img" aria-label="Ostrander Museum Veldmere">
      <path
        d="M8 0h40a12.5 12.5 0 0 0 25 0h40a8 8 0 0 1 8 8v105a8 8 0 0 1-8 8H73a12.5 12.5 0 0 0-25 0H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z"
        fill="#fafafa"
      />
      <g fill="#001317" style={{ fontFamily: "var(--os-font), Rubik, Arial, sans-serif" }}>
        <text x="12" y="45" fontSize="17" fontWeight="700" textLength="97" lengthAdjust="spacingAndGlyphs">OSTRANDER</text>
        <text x="12" y="67" fontSize="20" fontWeight="700" letterSpacing="-0.2">MUSEUM</text>
        <text x="12" y="89" fontSize="17" fontWeight="400" textLength="90" lengthAdjust="spacingAndGlyphs">VELDMERE</text>
      </g>
    </svg>
  );
}

export const Search = () => (
  <svg viewBox="0 0 32 32" aria-hidden>
    <circle cx="13.5" cy="13.5" r="10.5" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M21.2 21.2L30 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Burger = () => (
  <svg viewBox="0 0 40 24" aria-hidden>
    <path d="M1.5 2h37M1.5 12h37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const Close = () => (
  <svg viewBox="0 0 32 32" aria-hidden>
    <path d="M4 4l24 24M28 4L4 28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const Arrow = ({ left = false }: { left?: boolean }) => (
  <svg viewBox="0 0 32 32" aria-hidden style={left ? undefined : { transform: "scaleX(-1)" }}>
    <path d="M3 16h26M14 5L3 16l11 11" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Pause = () => (
  <svg viewBox="0 0 32 32" aria-hidden>
    <circle cx="16" cy="16" r="16" fill="currentColor" />
    <rect x="11.6" y="10.5" width="3" height="11" rx="1" fill="#001317" />
    <rect x="17.4" y="10.5" width="3" height="11" rx="1" fill="#001317" />
  </svg>
);

export const Play = () => (
  <svg viewBox="0 0 32 32" aria-hidden>
    <circle cx="16" cy="16" r="16" fill="currentColor" />
    <path d="M13 10.5v11l9-5.5z" fill="#001317" />
  </svg>
);

const S = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const Socials = [
  { name: "Instagram", el: <svg viewBox="0 0 24 24" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" {...S} /><circle cx="12" cy="12" r="4" {...S} /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" /></svg> },
  { name: "TikTok", el: <svg viewBox="0 0 24 24" aria-hidden><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.7" {...S} /></svg> },
  { name: "Facebook", el: <svg viewBox="0 0 24 24" aria-hidden><path d="M14.5 21v-8h2.7l.4-3.2h-3.1V7.9c0-.9.3-1.6 1.6-1.6h1.7V3.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H8.4V13h2.8v8z" fill="currentColor" /></svg> },
  { name: "LinkedIn", el: <svg viewBox="0 0 24 24" aria-hidden><rect x="4" y="9" width="3.2" height="11" fill="currentColor" /><circle cx="5.6" cy="5.4" r="1.9" fill="currentColor" /><path d="M10 9h3v1.6c.5-.9 1.7-1.9 3.5-1.9 3.2 0 3.6 2.1 3.6 4.7V20h-3.2v-5.8c0-1.4 0-3-1.9-3s-2.2 1.4-2.2 2.9V20H10z" fill="currentColor" /></svg> },
  { name: "YouTube", el: <svg viewBox="0 0 24 24" aria-hidden><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" /><path d="M10 9v6l5-3z" fill="#001317" /></svg> },
];

// Sample partner marks (original lettering, no real partners)
export const PartnerA = () => (
  <svg viewBox="0 0 92 32" aria-hidden className="os-partner">
    <text x="0" y="13" fontSize="13.5" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--os-font), Rubik, Arial" }}>ARTS FUND</text>
    <text x="0" y="29" fontSize="13.5" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--os-font), Rubik, Arial" }}>VELDMERE</text>
  </svg>
);
export const PartnerB = () => (
  <svg viewBox="0 0 124 26" aria-hidden className="os-partner">
    <path d="M9 3l1.9 5.8H17l-4.9 3.6 1.9 5.8L9 14.6l-4.9 3.6 1.9-5.8L1 8.8h6.1z" fill="currentColor" />
    <text x="22" y="19" fontSize="16" fontWeight="500" fill="currentColor" style={{ fontFamily: "var(--os-font), Rubik, Arial" }} letterSpacing="0.5">CANALSIDE</text>
  </svg>
);
