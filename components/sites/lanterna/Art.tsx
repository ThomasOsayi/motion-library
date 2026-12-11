// Original marks for the Lanterna replica: a brushed lantern monogram, wordmark and social glyphs.
import type React from "react";

export function Monogram({ className = "", id = "lnm" }: { className?: string; id?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 124" aria-hidden>
      <defs>
        <filter id={`${id}-brush`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="3.2" />
        </filter>
      </defs>
      <g fill="none" stroke="currentColor" strokeLinecap="round" filter={`url(#${id}-brush)`}>
        {/* ring open at the base like a lantern frame */}
        <path d="M37.5 110A34 34 0 1 1 62.5 110" strokeWidth="14" />
        {/* hanging hook */}
        <path d="M50 40V24q0-14 13-14 9 0 10 9" strokeWidth="8" />
      </g>
      {/* flame */}
      <path fill="currentColor" d="M50 62c8 9 11 15 11 21a11 11 0 0 1-22 0c0-6 4-12 11-21z" filter={`url(#${id}-brush)`} />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`ln-logo ${className}`}>
      <Monogram className="ln-logo-mark" id="lnh" />
      <span className="ln-logo-word">LANTERNA</span>
    </span>
  );
}

export function Social({ name }: { name: string }) {
  const p: Record<string, React.ReactNode> = {
    Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r=".9" fill="currentColor" /></g>,
    LinkedIn: <g fill="currentColor"><rect x="3" y="9" width="4" height="12" /><circle cx="5" cy="4.8" r="2.3" /><path d="M10 9h3.8v1.8c.7-1.2 2.1-2.1 4-2.1 3 0 4.2 1.9 4.2 5.2V21h-4v-6.3c0-1.6-.5-2.6-1.9-2.6-1.5 0-2.1 1.1-2.1 2.6V21h-4z" /></g>,
    YouTube: <path fill="currentColor" d="M2 8.2C2 5.8 3.7 4.5 6 4.4c4-.2 8-.2 12 0 2.3.1 4 1.4 4 3.8v7.6c0 2.4-1.7 3.7-4 3.8-4 .2-8 .2-12 0-2.3-.1-4-1.4-4-3.8zm8 .8v6l5.2-3z" />,
    Facebook: <path fill="currentColor" d="M13.5 22v-8.4h2.9l.4-3.4h-3.3V8.1c0-1 .3-1.6 1.7-1.6h1.8V3.4a24 24 0 0 0-2.6-.1c-2.6 0-4.4 1.6-4.4 4.5v2.4H7v3.4h3v8.4z" />,
    TikTok: <path fill="currentColor" d="M14.5 2h3c.3 2.4 1.7 3.9 4 4.1v3.1c-1.5 0-2.8-.4-4-1.2v6.6c0 4-3.1 6.4-6.4 6.4a6.3 6.3 0 0 1-1-12.5v3.2a3.1 3.1 0 1 0 2.4 3V2z" />,
  };
  return <svg viewBox="0 0 24 24" aria-hidden>{p[name]}</svg>;
}
