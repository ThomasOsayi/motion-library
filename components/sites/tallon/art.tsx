// Original SVG art for the Tallon replica: the stacked wordmark, the footer logotype, arrows, social glyphs and the
// neutral sample partner marks (invented associations, drawn from scratch, not any real logo).

export function Wordmark({ className = "tl-logo", title = "Tallon" }: { className?: string; title?: string }) {
  // two heavy grotesk lines forced to the same width, like a stacked stencil block
  return (
    <svg className={className} viewBox="0 0 108 84" role="img" aria-label={title}>
      <text x="0" y="38" textLength="107" lengthAdjust="spacingAndGlyphs" className="tl-logo-t">TAL</text>
      <text x="0" y="81" textLength="107" lengthAdjust="spacingAndGlyphs" className="tl-logo-t">LON</text>
    </svg>
  );
}

export function FootMark() {
  return (
    <svg className="tl-fmark" viewBox="0 0 180 35" role="img" aria-label="Tallon kitchens and bathrooms">
      <text x="0" y="23" textLength="180" lengthAdjust="spacingAndGlyphs" className="tl-logo-t">TALLON</text>
      <text x="43" y="33.5" textLength="136" lengthAdjust="spacingAndGlyphs" className="tl-fmark-s">KITCHENS &amp; BATHROOMS</text>
    </svg>
  );
}

export function ArrowBox({ dir }: { dir: 1 | -1 }) {
  return (
    <svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true">
      <rect width="30" height="30" rx="3" fill="#f4f4f4" />
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform={dir < 0 ? "translate(30 0) scale(-1 1)" : undefined}>
        <path d="M9.7 14.7h9.9" />
        <path d="M14.5 9.6l5.1 5.1-5.1 5.1" />
      </g>
    </svg>
  );
}

/** the small arrow used inside pill buttons and menu links (drawn by CSS mask in the stylesheet) */
export const ARROW_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 15 15'%3E%3Cg fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1.5 7.5h11.5'/%3E%3Cpath d='M8 2.5l5 5-5 5'/%3E%3C/g%3E%3C/svg%3E";

export function Social({ k }: { k: "yt" | "fb" | "ig" | "tt" }) {
  if (k === "yt")
    return (
      <svg viewBox="0 0 28 20" height="20" aria-hidden="true"><rect width="28" height="20" rx="5" fill="currentColor" /><path d="M11 6v8l7-4z" fill="#fff" /></svg>
    );
  if (k === "fb")
    return <svg viewBox="0 0 11 20" height="20" aria-hidden="true"><path d="M7 20v-9h3l.5-3.5H7V5.3c0-1 .3-1.7 1.8-1.7h1.9V.5C10.3.4 9.2.3 8 .3 5.3.3 3.5 1.9 3.5 4.9v2.6H.5V11h3v9z" fill="currentColor" /></svg>;
  if (k === "ig")
    return (
      <svg viewBox="0 0 20 20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="1" y="1" width="18" height="18" rx="5" /><circle cx="10" cy="10" r="4.2" /><circle cx="15.2" cy="4.8" r=".6" fill="currentColor" /></svg>
    );
  return (
    <svg viewBox="0 0 18 20" height="20" aria-hidden="true"><path d="M12.6 0c.3 2.6 1.8 4.2 4.4 4.4v3c-1.5.1-2.9-.4-4.4-1.3v6c0 7.6-8.3 10-11.6 4.5-2.1-3.5-.8-9.7 6-9.9v3.2c-.5.1-1.1.2-1.6.4-1.5.5-2.4 1.5-2.2 3.2.5 3.3 6.5 4.2 6-2.2V0z" fill="currentColor" /></svg>
  );
}

/** Neutral sample partner marks: geometric monograms with an invented name, all in grey and navy. */
export function CertMark({ id, label }: { id: string; label: string }) {
  const ink = "#072343", grey = "#8a94a3";
  const common = { className: "tl-cert", role: "img" as const, "aria-label": label };
  if (id === "guild")
    return (
      <svg viewBox="0 0 150 46" {...common}>
        <path d="M6 38 L18 8 L30 38" fill="none" stroke={ink} strokeWidth="3" />
        <path d="M11 28h14" stroke={grey} strokeWidth="2.4" />
        <text x="40" y="22" className="tl-cert-t" fill={ink}>CABINETMAKERS</text>
        <text x="40" y="34" className="tl-cert-s" fill={grey}>GUILD · SAMPLE MARK</text>
      </svg>
    );
  if (id === "chamber")
    return (
      <svg viewBox="0 0 150 46" {...common}>
        <circle cx="18" cy="23" r="14" fill="none" stroke={grey} strokeWidth="2.4" />
        <path d="M11 23h14M18 16v14" stroke={ink} strokeWidth="2.4" />
        <text x="40" y="20" className="tl-cert-t" fill={ink}>HARBOURSIDE</text>
        <text x="40" y="32" className="tl-cert-s" fill={grey}>CHAMBER · SAMPLE</text>
      </svg>
    );
  if (id === "made")
    return (
      <svg viewBox="0 0 150 46" {...common}>
        <rect x="5" y="9" width="28" height="28" rx="3" fill="none" stroke={ink} strokeWidth="2.4" />
        <path d="M11 29l6-12 4 8 3-5 4 9" fill="none" stroke={grey} strokeWidth="2" strokeLinejoin="round" />
        <text x="40" y="22" className="tl-cert-t" fill={ink}>MADE LOCAL</text>
        <text x="40" y="34" className="tl-cert-s" fill={grey}>SAMPLE LABEL</text>
      </svg>
    );
  if (id === "network")
    return (
      <svg viewBox="0 0 150 46" {...common}>
        <circle cx="10" cy="14" r="4" fill={ink} /><circle cx="27" cy="12" r="4" fill={grey} /><circle cx="18" cy="33" r="4" fill={ink} />
        <path d="M10 14L27 12L18 33Z" fill="none" stroke={grey} strokeWidth="1.6" />
        <text x="40" y="20" className="tl-cert-t" fill={ink}>NORTHFIELD</text>
        <text x="40" y="32" className="tl-cert-s" fill={grey}>NETWORK · SAMPLE</text>
      </svg>
    );
  return (
    <svg viewBox="0 0 150 46" {...common}>
      <circle cx="23" cy="23" r="19" fill="none" stroke={grey} strokeWidth="1.4" />
      <circle cx="23" cy="23" r="7" fill="none" stroke={ink} strokeWidth="2" />
      <text x="50" y="21" className="tl-cert-t" fill={ink}>STUDIO NINE</text>
      <text x="50" y="33" className="tl-cert-s" fill={grey}>PHOTO · SAMPLE</text>
    </svg>
  );
}
