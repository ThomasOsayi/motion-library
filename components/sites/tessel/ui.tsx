import type { CSSProperties } from "react";

/* Tessel mark: a disc filled with steered fibre lines that bend around its centre. */
export function Mark({ size = 26, style, className }: { size?: number; style?: CSSProperties; className?: string }) {
  const lines = [];
  for (let i = 0; i < 9; i++) {
    const y = 3 + i * 2.25;
    const bend = (i - 4) * 0.9;
    lines.push(<path key={i} d={`M1 ${y} C 8 ${y - bend}, 16 ${y + bend}, 23 ${y}`} />);
  }
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.05">
      <defs><clipPath id="tsMarkClip"><circle cx="12" cy="12" r="11" /></clipPath></defs>
      <g clipPath="url(#tsMarkClip)">{lines}</g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`ts-logo ${className ?? ""}`}>
      <Mark className="ts-logo-mark" />
      <span className="ts-logo-word" data-scramble="TESSEL">TESSEL</span>
    </span>
  );
}

export const Arrow = ({ dir = "right", className }: { dir?: "right" | "down" | "upright"; className?: string }) => (
  <svg className={className} width="0.8em" height="0.8em" viewBox="0 0 12 12" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.3"
    style={{ transform: dir === "down" ? "rotate(90deg)" : dir === "upright" ? "rotate(-45deg)" : undefined }}>
    <path d="M1 6h9.5M6.5 2l4 4-4 4" />
  </svg>
);
export const Chevron = ({ className }: { className?: string }) => (
  <svg className={className} width="0.8em" height="0.8em" viewBox="0 0 12 12" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
);
export const Play = () => (<svg width="0.7em" height="0.7em" viewBox="0 0 10 10" aria-hidden><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>);
export const Close = () => (<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden stroke="currentColor" strokeWidth="1.2"><path d="M2 2l8 8M10 2l-8 8" /></svg>);
export const Burger = () => (<svg width="14" height="10" viewBox="0 0 14 10" aria-hidden stroke="currentColor" strokeWidth="1.2"><path d="M1 3h12M1 7h12" /></svg>);

export function FeatureIcon({ name }: { name: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.1 } as const;
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden {...p}>
      {name === "waves" && [5, 9, 13, 17, 21].map((y) => <path key={y} d={`M2 ${y} q3 -3 5.5 0 t5.5 0 t5.5 0 t5.5 0`} />)}
      {name === "layers" && [6, 10, 14].map((y) => <path key={y} d={`M13 ${y - 4} L23 ${y} L13 ${y + 4} L3 ${y} Z`} />)}
      {name === "check" && (<><rect x="4" y="7" width="15" height="15" /><path d="M8 4h14v14" /><path d="M8 14.5l3 3 5-6" /></>)}
      {name === "expand" && (<><path d="M3 3l20 20M23 3L3 23" /><path d="M3 9V3h6M17 3h6v6M23 17v6h-6M9 23H3v-6" /></>)}
      {name === "nodes" && (<><path d="M5 3v20M13 3v20M21 3v20M5 13h16" /><circle cx="5" cy="3" r="1.6" /><circle cx="13" cy="3" r="1.6" /><circle cx="21" cy="3" r="1.6" /><circle cx="5" cy="23" r="1.6" /><circle cx="13" cy="23" r="1.6" /><circle cx="21" cy="23" r="1.6" /></>)}
    </svg>
  );
}

/* Fictional customer wordmarks, drawn as type so no real logos are used. */
export function CoMark({ co }: { co: string }) {
  if (co === "northwind") return (<svg className="ts-co" viewBox="0 0 60 20" aria-label="Northwind Aero"><path d="M6 14 L14 5 L22 14 M14 5 L14 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>);
  if (co === "kestrel") return (<span className="ts-co ts-co-txt" style={{ fontWeight: 800, letterSpacing: ".12em", fontSize: "0.82em" }}>KESTREL SYSTEMS</span>);
  if (co === "orbita") return (<span className="ts-co ts-co-txt" style={{ fontStyle: "italic", fontWeight: 800, fontSize: "1.25em", letterSpacing: "-.02em" }}>ORBITA</span>);
  return (<span className="ts-co ts-co-txt"><span className="ts-co-pill">HALDEN</span> Halden Mobility</span>);
}

/* Fibre diagrams for the comparison boxes: straight plies cut by a hole vs tows steered around it. */
export function FibreDiagram({ steered }: { steered?: boolean }) {
  const lines = [];
  const cx = 150, cy = 150, r = 34;
  for (let i = -14; i <= 14; i++) {
    const x = cx + i * 9;
    if (!steered) {
      lines.push(<path key={i} pathLength={1} d={`M${x} 30 L${x} 270`} className={Math.abs(x - cx) < r ? "is-cut" : ""} />);
    } else {
      const d = x - cx;
      const push = Math.abs(d) < r + 30 ? Math.sign(d || 1) * (r + 6 - Math.abs(d) * 0.35) * Math.max(0, 1 - Math.abs(d) / (r + 60)) * 1.6 : 0;
      lines.push(<path key={i} pathLength={1} d={`M${x} 30 C ${x} 95, ${x + push} 110, ${x + push} 150 S ${x} 205, ${x} 270`} />);
    }
  }
  return (
    <svg className={`ts-fibre ${steered ? "is-steered" : ""}`} viewBox="0 0 300 300" aria-hidden>
      <g className="ts-fibre-lines">{lines}</g>
      <circle cx={cx} cy={cy} r={r} className="ts-fibre-hole" />
      {!steered && [-1, 1].map((s) => <path key={s} d={`M${cx + s * (r + 4)} ${cy - 12} l${s * 10} -6 M${cx + s * (r + 4)} ${cy + 12} l${s * 10} 6`} className="ts-fibre-stress" />)}
    </svg>
  );
}
