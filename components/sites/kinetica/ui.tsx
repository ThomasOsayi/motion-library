import type { ReactNode } from "react";

export const Arrow = ({ dir = "right" }: { dir?: "right" | "down" }) => (
  <svg className="icon icon-arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" style={dir === "down" ? { transform: "rotate(90deg)" } : undefined}>
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
export const Chevrons = () => (
  <span className="lm-arrows" aria-hidden="true">
    <svg viewBox="0 0 16 16" width="16" height="16"><path d="M4 4.5 8 8l4-3.5M4 8.5 8 12l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
    <svg viewBox="0 0 16 16" width="16" height="16"><path d="M4 4.5 8 8l4-3.5M4 8.5 8 12l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
  </span>
);
export const Copy = () => (
  <svg className="icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M3 10.5V3.5a1 1 0 0 1 1-1h6.5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
);
export const Check = () => (
  <svg className="icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
);
export const Search = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="9.5" cy="6.5" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="m6.5 9.5-4 4" stroke="currentColor" strokeWidth="1.5" /></svg>
);
export const User = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="5.5" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M2.5 14c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
);
export const Burger = () => (
  <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M2 5h12M2 8h12M2 11h12" stroke="currentColor" strokeWidth="1.4" /></svg>
);
export const Close = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3.5 3.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.5" /></svg>
);

/* wordmark: lower-case heavy italic with a red spark */
export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`k-logo ${className}`}>
    <span className="k-logo-word">kinetica</span>
    <svg className="k-logo-spark" viewBox="0 0 10 10" width="9" height="9" aria-hidden="true"><path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8Z" fill="currentColor" /></svg>
  </span>
);

/* code with a tiny token markup: {f:fn} {s:'str'} {n:1} {k:kw} */
export function Code({ src }: { src: string }) {
  const out: ReactNode[] = [];
  const re = /\{([fsnk]):([^}]*)\}/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    out.push(<span key={i++} className={`tk-${m[1]}`}>{m[2]}</span>);
    last = m.index + m[0].length;
  }
  out.push(src.slice(last));
  return <code>{out}</code>;
}
