"use client";

/* Pattern: orbit-network (see PATTERNS.md). React, no other dependencies.
   A square "we are everywhere" graphic: a soft multi-colour glow, two dashed orbit rings that turn in
   opposite directions (60s linear), a globe badge in the middle wired to label pills, and round photos
   placed around the rings that scale in from 0 (.8s cubic-bezier(.165,.84,.44,1), .15s apart) when the
   graphic's top passes 85% of the viewport (95% under 1000px). Positions are in % of the square.
   Reduced motion: rings still, photos shown.

   <OrbitNetwork nodes={[{ label: "London", x: 70, y: 28 }]} photos={[{ src, x: 10, y: 14, size: 11 }]} /> */

import { useEffect, useRef, useState, type CSSProperties } from "react";

export type OrbitNode = { label: string; x: number; y: number };
export type OrbitPhoto = { src: string; x: number; y: number; size: number; alt?: string };
export type OrbitNetworkProps = {
  nodes: OrbitNode[];
  photos?: OrbitPhoto[];
  ink?: string;
  pillText?: string;
  glow?: string[];
  className?: string;
};

export function OrbitNetwork({ nodes, photos = [], ink = "#1b1b1f", pillText = "#ffffff", glow = ["#9787fa", "#89f0ca", "#f6e58d", "#f5b8e8"], className = "" }: OrbitNetworkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setOn(true); return; }
    const check = () => {
      const lim = innerWidth > 1000 ? 0.85 : 0.95;
      if (el.getBoundingClientRect().top <= innerHeight * lim) { setOn(true); removeEventListener("scroll", check); }
    };
    addEventListener("scroll", check, { passive: true });
    check();
    return () => removeEventListener("scroll", check);
  }, []);
  const g = (i: number) => glow[i % glow.length];
  return (
    <div ref={ref} className={`orbit-net${on ? " is-on" : ""} ${className}`} style={{ position: "relative", aspectRatio: "1 / 1", width: "100%", containerType: "inline-size" } as CSSProperties}>
      <style>{`
        .orbit-net .on-ring { transform-origin: 50% 50%; transform-box: fill-box; animation: on-spin 60s linear infinite; }
        .orbit-net .on-ring.is-rev { animation-direction: reverse; }
        @keyframes on-spin { to { transform: rotate(360deg); } }
        .orbit-net .on-photo { position: absolute; transform: translate(-50%, -50%); }
        .orbit-net .on-photo img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 100%; transform: scale(0); transition: transform .8s cubic-bezier(0.165, 0.84, 0.44, 1); }
        .orbit-net.is-on .on-photo img { transform: scale(1); }
        .orbit-net .on-pill { position: absolute; transform: translate(-50%, -50%); padding: 1em 1.45em; border-radius: 999px; font-size: clamp(8px, 2.45cqw, 12px); font-weight: 500; letter-spacing: .02em; text-transform: uppercase; white-space: nowrap; line-height: 1.2; }
        @media (prefers-reduced-motion: reduce) { .orbit-net .on-ring { animation: none; } .orbit-net .on-photo img { transition: none; transform: none; } }
      `}</style>
      <div aria-hidden="true" style={{ position: "absolute", inset: "8%", borderRadius: "50%", filter: "blur(22px)", opacity: 0.9,
        background: `radial-gradient(circle at 50% 50%, #fff 0, rgba(255,255,255,0) 22%), radial-gradient(circle at 30% 42%, ${g(1)} 0, transparent 40%), radial-gradient(circle at 70% 38%, ${g(0)} 0, transparent 42%), radial-gradient(circle at 62% 70%, ${g(3)} 0, transparent 40%), radial-gradient(circle at 36% 72%, ${g(2)} 0, transparent 38%)` }} />
      <svg viewBox="0 0 480 480" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} aria-hidden="true">
        <circle className="on-ring" cx="240" cy="240" r="232" fill="none" stroke={ink} strokeOpacity=".22" strokeDasharray="2 6" strokeLinecap="round" />
        <circle className="on-ring is-rev" cx="240" cy="240" r="150" fill="none" stroke={ink} strokeOpacity=".18" strokeDasharray="2 7" strokeLinecap="round" />
        {nodes.map((n) => <line key={n.label} x1="240" y1="240" x2={(n.x / 100) * 480} y2={(n.y / 100) * 480} stroke={ink} strokeWidth="2.2" />)}
        <circle cx="240" cy="240" r="44" fill="#fff" stroke={ink} strokeWidth="2.4" />
        <g fill="none" stroke={ink} strokeWidth="2.2">
          <circle cx="240" cy="240" r="28" />
          <ellipse cx="240" cy="240" rx="12" ry="28" />
          <path d="M212 240h56M216 226h48M216 254h48" />
        </g>
      </svg>
      {nodes.map((n) => (
        <span key={n.label} className="on-pill" style={{ left: `${n.x}%`, top: `${n.y}%`, background: ink, color: pillText }}>{n.label}</span>
      ))}
      {photos.map((p, i) => (
        <span key={i} className="on-photo" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.size}%`, height: `${p.size}%` }}>
          <img src={p.src} alt={p.alt ?? ""} loading="lazy" style={{ transitionDelay: `${i * 0.15}s` }} />
        </span>
      ))}
    </div>
  );
}
