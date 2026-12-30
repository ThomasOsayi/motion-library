// Original SVG for the Aubeline replica: wordmark, generic social glyphs, the sound toggle icons and a close cross.

export function Wordmark({ className }: { className?: string }) {
  // A thin geometric wordmark drawn as text in the replica's sans, with a small sun over the i.
  return (
    <svg className={className} viewBox="0 0 300 94" role="img" aria-label="Aubeline">
      <text x="150" y="74" textAnchor="middle" fontSize="80" fontWeight="300" letterSpacing="-2" fill="currentColor" style={{ fontFamily: "var(--au-sans)" }}>Aubeline</text>
    </svg>
  );
}

export function Insta() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Note() {
  // generic music note glyph (stands in for a short video app link)
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden>
      <path d="M12.6 2.5h3.1c.3 2.4 1.9 4.1 4.3 4.4v3.1c-1.6 0-3-.5-4.3-1.3v6.6a5.6 5.6 0 1 1-5.6-5.6h.3v3.2h-.3a2.4 2.4 0 1 0 2.5 2.4z" fill="currentColor" />
    </svg>
  );
}

export function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg className={`au-snd ${on ? "is-on" : "is-off"}`} viewBox="0 0 20 20" width="100%" height="100%" aria-hidden>
      {on ? (
        <g fill="currentColor">
          {[4, 7, 10, 13, 16].map((x, i) => <rect key={x} className={`au-bar au-bar-${i}`} x={x - 0.75} y="4" width="1.5" height="12" rx=".75" />)}
        </g>
      ) : (
        <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 7.8h2.6L9.6 5v10l-3.5-2.8H3.5z" />
          <path className="au-wave au-wave-1" d="M12 8a2.8 2.8 0 0 1 0 4" />
          <path className="au-wave au-wave-2" d="M14.2 6.1a5.6 5.6 0 0 1 0 7.8" />
          <path className="au-slash" d="M12.2 7.6l4.6 4.8M16.8 7.6l-4.6 4.8" />
        </g>
      )}
    </svg>
  );
}

export function Cross() {
  return (
    <svg viewBox="0 0 51 51" width="100%" height="100%" aria-hidden>
      <path d="M49.1.9l1.4 1.4L2.4 50.4 1 49z M50.1 49.1l-1.4 1.4L.6 2.4 2 1z" fill="currentColor" />
    </svg>
  );
}
