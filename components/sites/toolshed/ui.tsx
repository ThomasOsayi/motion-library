import type { CSSProperties, ReactNode } from "react";

type BtnProps = {
  children: string;
  theme?: "dark" | "lime" | "light" | "purple" | "grey" | "coral" | "d600" | "white";
  round?: boolean;
  full?: boolean;
  href?: string;
  className?: string;
  attrs?: Record<string, string>;
  icon?: ReactNode;
};

/* Button with a swinging label (lib/patterns/swing-label). */
export function Btn({ children, theme = "light", round, full, href, className = "", attrs = {}, icon }: BtnProps) {
  const inner = (
    <>
      <span className="btn-bg" />
      {icon}
      <span className="btn-lw" data-swing-wrap>
        <span data-swing-l>{children}</span>
        <span data-swing-l aria-hidden="true">{children}</span>
      </span>
    </>
  );
  const p = { className: `btn ${className}`, "data-theme": theme, "data-round": round ? "" : undefined, "data-full": full ? "" : undefined, "data-swing": "", ...attrs };
  return href !== undefined ? <a href={href} {...p}>{inner}</a> : <button type="button" {...p}>{inner}</button>;
}

/* Ring of tick marks (dial). */
export function Ticks({ n = 120, len = 3, w = 0.5, gap = 0, className = "", style }: { n?: number; len?: number; w?: number; gap?: number; className?: string; style?: CSSProperties }) {
  const lines = [];
  for (let i = 0; i < n; i++) {
    if (gap && i % gap === 0) continue;
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const r1 = 50 - 0.5, r0 = r1 - len;
    lines.push(<line key={i} x1={(50 + c * r0).toFixed(2)} y1={(50 + s * r0).toFixed(2)} x2={(50 + c * r1).toFixed(2)} y2={(50 + s * r1).toFixed(2)} />);
  }
  return (
    <svg className={`ticks ${className}`} style={style} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={w} aria-hidden="true">
      {lines}
    </svg>
  );
}

export function Arrow({ className = "", flip }: { className?: string; flip?: boolean }) {
  // hand-drawn scribble arrow
  return (
    <svg className={`scr-arrow ${className}`} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <path d="M4 5c6 2 13 7 15 15 1.5 6 0 10-3 13" />
      <path d="M11 29l5 5 4-6" />
    </svg>
  );
}

export function Tag({ children, theme = "grey", round }: { children: ReactNode; theme?: string; round?: boolean }) {
  return <span className="tag" data-theme={theme} data-round={round ? "" : undefined}>{children}</span>;
}
