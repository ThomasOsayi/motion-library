// Original SVG for the Benchcut replica: wordmarks, icons and invented sample client marks.

type P = { className?: string };

/** The wordmark as text in the display face; `outline` draws it as a stroke only. */
export function Wordmark({ className, outline, fit }: P & { outline?: boolean; fit?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 1000 150" aria-hidden="true" preserveAspectRatio={fit ? "none" : "xMinYMid meet"}>
      <text
        x="0" y="128" textLength="1000" lengthAdjust="spacingAndGlyphs"
        style={{ font: "700 168px var(--bc-display)", fontStretch: "125%", letterSpacing: 0 }}
        fill={outline ? "none" : "currentColor"} stroke={outline ? "currentColor" : "none"} strokeWidth={outline ? 3 : 0}
      >BENCHCUT.</text>
    </svg>
  );
}

export const Chevron = ({ className }: P) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Arrow = ({ className, left }: P & { left?: boolean }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true" style={left ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M2.5 8h10.5M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Pin = ({ className }: P) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a4.8 4.8 0 0 0-4.8 4.8c0 3.6 4.8 8.2 4.8 8.2s4.8-4.6 4.8-8.2A4.8 4.8 0 0 0 8 1.5zm0 6.6a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6z" fill="currentColor" /></svg>
);
export const Person = ({ className }: P) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1l6 3.3v7.4L8 15l-6-3.3V4.3z" fill="currentColor" /><circle cx="8" cy="6.4" r="2.1" fill="#fff5e8" /><path d="M4.6 11.6c.7-1.6 2-2.4 3.4-2.4s2.7.8 3.4 2.4" fill="#fff5e8" /></svg>
);
export const Play = ({ className }: P) => (
  <svg className={className} viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#fff5e8" /><path d="M16 12.5l11 7.5-11 7.5z" fill="#0057a5" /></svg>
);
export const Burger = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={open ? "M5 5l14 14" : "M4 7h16"} stroke="currentColor" strokeWidth="1.5" fill="none" style={{ transition: "d .4s" }} />
    <path d="M4 12h16" stroke="currentColor" strokeWidth="1.5" fill="none" style={{ opacity: open ? 0 : 1, transition: "opacity .2s" }} />
    <path d={open ? "M5 19L19 5" : "M4 17h16"} stroke="currentColor" strokeWidth="1.5" fill="none" style={{ transition: "d .4s" }} />
  </svg>
);
export const Close = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" /></svg>
);

/** Generic social glyphs (not any network's logo). */
export function Social({ k }: { k: number }) {
  if (k === 0) return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M13 19v-6h2l.4-2.4H13V9.4c0-.7.3-1.2 1.3-1.2h1.2V6.1c-.4 0-1-.1-1.8-.1-1.9 0-3.1 1.1-3.1 3.2v1.4H8.6V13h2v6z" fill="#0057a5" /></svg>;
  if (k === 1) return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2.5" fill="currentColor" /><path d="M7 10v7M7 7.2v.1M11 17v-7M11 13c0-2 1.2-3 2.6-3S16 11 16 13v4" stroke="#0057a5" strokeWidth="2" strokeLinecap="round" fill="none" /></svg>;
}

/** Invented sample client marks for the trusted-by strip (none is a real company). */
export function ClientMark({ i, name }: { i: number; name: string }) {
  const shapes = [
    <path key="s" d="M2 26L14 4l12 22z" />,
    <rect key="s" x="3" y="6" width="22" height="18" rx="3" />,
    <path key="s" d="M3 24V10l7-6 7 6 7-6v20z" />,
    <circle key="s" cx="14" cy="15" r="11" />,
    <path key="s" d="M3 15c4-12 18-12 22 0-4 12-18 12-22 0z" />,
    <path key="s" d="M4 24h20L19 6H9z" />,
    <path key="s" d="M3 8h22v4H3zM3 16h22v4H3z" />,
  ];
  const styles = [
    { font: "700 20px var(--bc-display)", fontStretch: "125%" },
    { font: "italic 700 22px Georgia, serif" },
    { font: "500 17px var(--bc-sans)" },
    { font: "700 19px var(--bc-sans)", letterSpacing: ".18em" },
    { font: "400 21px Georgia, serif" },
    { font: "700 18px var(--bc-mono)" },
    { font: "600 20px var(--bc-display)" },
  ] as const;
  return (
    <svg className="bc-mark" viewBox="0 0 210 30" role="img" aria-label={`${name} (sample client mark)`}>
      <g fill="currentColor">{shapes[i % shapes.length]}</g>
      <text x="34" y="22" fill="currentColor" style={styles[i % styles.length]}>{name}</text>
    </svg>
  );
}

/** Invented sample association marks for the footer bar. */
export function Assoc({ i }: { i: number }) {
  const t = ["CVCA", "SAFE+", "VRBA", "CCIA", "GRADE"][i];
  return (
    <svg viewBox="0 0 90 26" aria-label={`${t} (sample association mark)`} role="img">
      {i % 2 === 0 ? <path d="M2 20L9 6l7 14z" fill="currentColor" /> : <rect x="2" y="6" width="14" height="14" rx="7" fill="none" stroke="currentColor" strokeWidth="2" />}
      <text x="22" y="19" fill="currentColor" style={{ font: "700 14px var(--bc-display)", fontStretch: "125%" }}>{t}</text>
    </svg>
  );
}
