// Small original SVG/CSS pieces for the Forma Club replica.
import { useId, type CSSProperties, type ReactNode } from "react";

/** A rubber bumper plate drawn in SVG: dark rubber rings, steel hub, brand lettering on both arcs. */
export function Plate({ className, style, kg = "25" }: { className?: string; style?: CSSProperties; kg?: string }) {
  const id = "fp" + useId().replace(/:/g, "");
  return (
    <div className={`plate ${className ?? ""}`} style={style} aria-hidden="true">
      <div className="plate-3d">
      {[1, 2, 3, 4, 5].map((k) => <span key={k} className="plate-rim" style={{ "--z": k } as CSSProperties} />)}
      <svg viewBox="0 0 200 200">
        <defs>
          <radialGradient id={`${id}r`} cx="40%" cy="35%" r="75%">
            <stop offset="0" stopColor="#5a5a5c" />
            <stop offset=".55" stopColor="#333335" />
            <stop offset="1" stopColor="#1d1d1f" />
          </radialGradient>
          <radialGradient id={`${id}h`} cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#f4f4f4" />
            <stop offset=".6" stopColor="#a9a9ab" />
            <stop offset="1" stopColor="#6b6b6d" />
          </radialGradient>
          <path id={`${id}t`} d="M30,100 a70,70 0 0,1 140,0" />
          <path id={`${id}b`} d="M24,100 a76,76 0 0,0 152,0" />
        </defs>
        <circle cx="100" cy="104" r="97" fill="#151516" />
        <circle cx="100" cy="100" r="97" fill={`url(#${id}r)`} />
        <circle cx="100" cy="100" r="62" fill="none" stroke="#202022" strokeWidth="3" />
        <circle cx="100" cy="100" r="44" fill="#2a2a2c" stroke="#3e3e40" strokeWidth="2" />
        <circle cx="100" cy="100" r="20" fill={`url(#${id}h)`} />
        <circle cx="100" cy="100" r="11" fill="#ffe000" />
        <text className="plate-word" fontSize="25" fill="#fff" textAnchor="middle"><textPath href={`#${id}t`} startOffset="50%">FORMA</textPath></text>
        <text className="plate-word" fontSize="25" fill="#fff" textAnchor="middle"><textPath href={`#${id}b`} startOffset="50%">FORMA</textPath></text>
        <text className="plate-kg" x="38" y="96" fontSize="11" fill="#fff" transform="rotate(-90 38 100)">{kg} KG</text>
        <text className="plate-kg" x="162" y="104" fontSize="11" fill="#fff" transform="rotate(90 162 100)">{kg} KG</text>
      </svg>
      </div>
    </div>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return <span className={`wordmark ${className ?? ""}`}>FORMA</span>;
}

export function Burger() {
  return (
    <span className="burger" aria-hidden="true">
      <i /><i />
    </span>
  );
}

export function Eq() {
  return (
    <span className="eq" aria-hidden="true">
      {[0.35, 0.6, 1, 0.75, 0.45, 0.8, 0.5, 0.3].map((h, i) => <i key={i} style={{ "--h": h, "--d": `${i * 0.09}s` } as CSSProperties} />)}
    </span>
  );
}

export function ArrowDown({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 4v30M8 23c6 2 10 6 12 11 2-5 6-9 12-11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Plus() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" /></svg>
  );
}

/** Starburst sticker for the hero offer. */
export function Burst({ top, bottom }: { top: string; bottom: string }) {
  const pts = Array.from({ length: 32 }, (_, i) => {
    const a = (i / 32) * Math.PI * 2, r = i % 2 ? 84 : 100;
    return `${(100 + Math.cos(a) * r).toFixed(1)},${(100 + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <div className="burst" aria-hidden="true">
      <svg viewBox="0 0 200 200"><polygon points={pts} fill="#ffe000" /></svg>
      <span><b>{top}</b><em>{bottom}</em></span>
    </div>
  );
}

/** Brush lettering that paints in from left to right (the box width animates, never clip-path). */
export function Brush({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={`brush ${className ?? ""}`} data-brush>
      <span className="brush-m"><span className="brush-t">{children}</span></span>
    </span>
  );
}

/** Generic store button, drawn without any store logos. */
export function StoreBtn({ top, label, icon }: { top: string; label: string; icon: "phone" | "play" }) {
  return (
    <a className="store" href="#app">
      <svg viewBox="0 0 20 20" aria-hidden="true">
        {icon === "phone" ? <rect x="5" y="2" width="10" height="16" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /> : <path d="M5 3l11 7-11 7z" fill="currentColor" />}
      </svg>
      <span><small>{top}</small>{label}</span>
    </a>
  );
}

/** A tiny class-type glyph used on the class cards. */
export function Bolt() {
  return <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M7 0L0 8h5l-1 6 7-8H6z" fill="currentColor" /></svg>;
}
