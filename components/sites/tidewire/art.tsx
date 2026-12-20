// Original marks and icons for Tidewire (no reference artwork).

export function Mark({ size = 26, ink = "currentColor", blue = "#3BBFF7" }: { size?: number; ink?: string; blue?: string }) {
  // a node ring with a short tube dropping out of it, sitting on a tide line
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="10" r="6.5" fill="none" stroke={blue} strokeWidth="4" />
      <path d="M16 16.5v6.5" stroke={blue} strokeWidth="4" strokeLinecap="round" />
      <path d="M3 27c3.2 0 3.2-2.4 6.5-2.4S12.7 27 16 27s3.2-2.4 6.5-2.4S25.8 27 29 27" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ h = 26 }: { h?: number }) {
  return (
    <span className="tw-logo" style={{ height: h }}>
      <Mark size={h + 2} />
      <span className="tw-logo__word">Tidewire</span>
    </span>
  );
}

type IconName = "arrow-right" | "arrow-down" | "arrow-up" | "copy" | "moon" | "sun" | "monitor" | "truck" | "box" | "rail" | "doc";
export function Icon({ name, size = 20, color }: { name: IconName; size?: number; color?: string }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, style: color ? { color } : undefined } as const;
  switch (name) {
    case "arrow-right": return <svg {...p}><path d="M4 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case "arrow-down": return <svg {...p}><path d="M12 4v13M6 12l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case "arrow-up": return <svg {...p}><path d="M12 20V7M6 12l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case "copy": return <svg {...p}><rect x="8" y="8" width="12" height="12" rx="2.5" fill="currentColor" /><path d="M5 15V6a2 2 0 0 1 2-2h8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
    case "moon": return <svg {...p}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" /></svg>;
    case "sun": return <svg {...p}><circle cx="12" cy="12" r="4.5" fill="currentColor" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
    case "monitor": return <svg {...p}><rect x="2.5" y="4" width="19" height="12.5" rx="2" fill="currentColor" /><path d="M8 20.5h8M12 16.5v4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
    case "truck": return <svg {...p}><path d="M2 6.5h11v9H2zM13 9.5h4.5l3.5 3.5v2.5h-8z" fill="currentColor" /><circle cx="6.5" cy="17.5" r="2.2" fill="currentColor" /><circle cx="17" cy="17.5" r="2.2" fill="currentColor" /></svg>;
    case "box": return <svg {...p}><path d="M12 2.5 21 7v10l-9 4.5L3 17V7z" fill="currentColor" /><path d="M3.5 7.2 12 11.5l8.5-4.3M12 11.5v9.5" fill="none" stroke="var(--surface-card)" strokeWidth="1.6" /></svg>;
    case "rail": return <svg {...p}><rect x="5" y="2.5" width="14" height="14" rx="3.5" fill="currentColor" /><rect x="7.5" y="5" width="9" height="5" rx="1" fill="var(--surface-card)" /><path d="M8 21.5l2.2-4M16 21.5l-2.2-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
    case "doc": return <svg {...p}><path d="M5 2.5h9.5L19 7v14.5H5z" fill="currentColor" /><path d="M8.5 11h7M8.5 14.5h7M8.5 18h4" stroke="var(--surface-card)" strokeWidth="1.8" strokeLinecap="round" /></svg>;
  }
}

function Glyph({ g }: { g: string }) {
  const s = { width: "1.05em", height: "1.05em", flex: "none" } as const;
  if (g === "ring") return <svg viewBox="0 0 20 20" style={s}><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="3.4" /></svg>;
  if (g === "box") return <svg viewBox="0 0 20 20" style={s}><rect x="3" y="3" width="14" height="14" rx="2" fill="currentColor" /><path d="M7 10h6" stroke="var(--surface-card)" strokeWidth="2.4" /></svg>;
  if (g === "bar") return <svg viewBox="0 0 20 20" style={s}><path d="M3 6h14M3 10h10M3 14h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>;
  if (g === "tri") return <svg viewBox="0 0 20 20" style={s}><path d="M10 3l7.5 13h-15z" fill="currentColor" /></svg>;
  return <svg viewBox="0 0 20 20" style={s}><circle cx="10" cy="10" r="6" fill="currentColor" /><circle cx="10" cy="10" r="2.2" fill="var(--surface-card)" /></svg>;
}

/** An invented sample wordmark set in one of six type treatments. */
export function Wordmark({ name, style, glyph, size = 18 }: { name: string; style: number; glyph?: string; size?: number }) {
  return (
    <span className={`tw-wm tw-wm--${style}`} style={{ fontSize: size }}>
      {glyph && <Glyph g={glyph} />}
      <span>{name}</span>
    </span>
  );
}
