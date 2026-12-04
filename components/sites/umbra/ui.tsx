"use client";
import { useId } from "react";

/* Emblem: an eclipse. A hairline ring, a crescent of light and the moon's disc sliding over it. */
export function Emblem({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <defs>
        <mask id={`m${id}`}>
          <rect width="64" height="48" fill="#fff" />
          <circle cx="36.5" cy="22" r="15.2" fill="#000" />
        </mask>
      </defs>
      <circle cx="32" cy="24" r="21" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="32" cy="24" r="16.5" fill="currentColor" mask={`url(#m${id})`} />
      <path d="M32 2.2v6M32 39.8v6" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="47.5" cy="10.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export const Hook = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 3v6.5h7M9.5 7l2.5 2.5L9.5 12" stroke="currentColor" strokeWidth="1.1" /></svg>
);
export const Out = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5" stroke="currentColor" strokeWidth="1.1" /></svg>
);
export const BagI = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6h8l-.6 7H4.6L4 6zM6 6V5a2 2 0 0 1 4 0v1" stroke="currentColor" strokeWidth="1.1" /></svg>
);
export const Expand = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M9.5 3H13v3.5M13 3L9 7M6.5 13H3V9.5M3 13l4-4" stroke="currentColor" strokeWidth="1.1" /></svg>
);
export const Close = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 5l6 6M11 5l-6 6" stroke="currentColor" strokeWidth="1.2" /></svg>
);
export const Burger = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6.5h8M4 9.5h8" stroke="currentColor" strokeWidth="1.1" /></svg>
);
export const Chevron = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.1" /></svg>
);
export const Plus = () => (<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 4v8M4 8h8" stroke="currentColor" strokeWidth="1.1" /></svg>);
export const Minus = () => (<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 8h8" stroke="currentColor" strokeWidth="1.1" /></svg>);

/* line icons for the story bar: price tag, needle and thread, globe */
export const IcTag = () => (
  <svg viewBox="0 0 48 28" fill="none" aria-hidden="true"><path d="M8 6h22l10 8-10 8H8z" stroke="currentColor" strokeWidth="1.2" /><circle cx="31" cy="14" r="2" stroke="currentColor" strokeWidth="1.2" /><path d="M2 20c6-1 9-5 14-6" stroke="currentColor" strokeWidth="1.2" /></svg>
);
export const IcNeedle = () => (
  <svg viewBox="0 0 48 28" fill="none" aria-hidden="true"><path d="M14 24L36 3" stroke="currentColor" strokeWidth="1.4" /><ellipse cx="33.5" cy="5.6" rx="1.2" ry="2.6" transform="rotate(45 33.5 5.6)" stroke="currentColor" strokeWidth="1" /><path d="M33 6c4 6-14 4-16 12s10 7 18 4" stroke="currentColor" strokeWidth="1" /></svg>
);
export const IcGlobe = () => (
  <svg viewBox="0 0 48 28" fill="none" aria-hidden="true"><circle cx="24" cy="14" r="11" stroke="currentColor" strokeWidth="1.2" /><ellipse cx="24" cy="14" rx="4.5" ry="11" stroke="currentColor" strokeWidth="1" /><path d="M13 14h22M15 8h18M15 20h18" stroke="currentColor" strokeWidth="1" /></svg>
);

/* category icons */
export function CatIcon({ k }: { k: "tee" | "hoodie" | "cap" | "sock" }) {
  if (k === "hoodie") return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M12 5c-4 1-6 3-7 6l-1 13h4l1-8v12h14V16l1 8h4l-1-13c-1-3-3-5-7-6-1 3-2 5-4 5s-3-2-4-5z" stroke="currentColor" strokeWidth="1" /><path d="M12 5c0 4 2 7 4 7s4-3 4-7M14 11v4M18 11v4M12 22h8" stroke="currentColor" strokeWidth="1" /></svg>
  );
  if (k === "cap") return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 19c0-6 5-10 11-10s10 4 10 9H5z" stroke="currentColor" strokeWidth="1" /><path d="M26 18c3 0 4 1 4 2s-3 1-9 1M16 9v9M11 10c-1 2-2 5-2 8M21 10c1 2 2 5 2 8" stroke="currentColor" strokeWidth="1" /></svg>
  );
  if (k === "sock") return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M13 4h7v13c0 4-2 6-5 9-2 2-6 2-7-1-1-2 0-4 2-5l3-3z" stroke="currentColor" strokeWidth="1" /><path d="M13 8h7" stroke="currentColor" strokeWidth="1" /></svg>
  );
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M11 5l-7 4 2 6 3-1v13h14V14l3 1 2-6-7-4c-1 2-3 3-5 3s-4-1-5-3z" stroke="currentColor" strokeWidth="1" /></svg>
  );
}

export function Btn({ children, href = "#", hook = true, onClick, className = "", white }: { children: React.ReactNode; href?: string; hook?: boolean; onClick?: () => void; className?: string; white?: boolean }) {
  return (
    <a href={href} className={`um-bg ${white ? "is-white" : ""} ${className}`} onClick={onClick ? (e) => { e.preventDefault(); onClick(); } : undefined}>
      {hook && <span className="um-b um-b--sq"><Hook /></span>}
      <span className="um-b">{children}</span>
    </a>
  );
}
