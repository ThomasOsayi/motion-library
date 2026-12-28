/* Pattern: scribble-underline (see PATTERNS.md). No dependencies (React + CSS + IntersectionObserver).
   A hand-drawn marker scribble under one word of a heading. The scribble is an inline SVG stroke stretched
   under the word (0.32em tall, from the word's left edge to its right) and revealed left to right by a
   clip-path inset (1s cubic-bezier(.4,0,.2,1) after .15s) the first time the word is 15% in view. Four
   original stroke shapes; colour comes from --scribble (defaults to currentColor).

   <h2>Everything you <Scribble v={1}>need</Scribble>, within reach</h2>
   <style>{scribbleCss}</style>    // once per page
   useScribbles(rootEl)            // observes every [data-scribble] inside root */

import type { ReactNode } from "react";

const PATHS = [
  "M2 14C40 6 90 4 140 8s100 6 156 2",
  "M2 10c30 6 60-6 92 0s52 8 84 2 70-8 118-2M60 18c40-6 120-4 200-2",
  "M3 12C48 3 98 16 146 9s104-10 150 1",
  "M2 8c50 8 96-6 150 0 34 4 60 8 96 2 18-3 30-6 46-4M40 16c50-4 140-2 220 0",
];

export function Scribble({ v = 0, children, className }: { v?: number; children: ReactNode; className?: string }) {
  return (
    <span className={`scr-wrap${className ? ` ${className}` : ""}`} data-scribble={v}>
      {children}
      <svg className="scr-line" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
        <path d={PATHS[v % PATHS.length]} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

export const scribbleCss = `.scr-wrap{position:relative;display:inline-block;padding-bottom:.25em}
.scr-line{position:absolute;left:0;right:0;bottom:.02em;width:100%;height:.32em;color:var(--scribble,currentColor);pointer-events:none;clip-path:inset(0 100% 0 0);overflow:visible}
.scr-wrap.is-drawn .scr-line{animation:scr-reveal 1s cubic-bezier(.4,0,.2,1) .15s forwards}
@keyframes scr-reveal{to{clip-path:inset(0 0 0 0)}}
@media (prefers-reduced-motion: reduce){.scr-line{clip-path:none}.scr-wrap.is-drawn .scr-line{animation:none}}`;

export function scribblesIn(root: HTMLElement) {
  const nodes = [...root.querySelectorAll<HTMLElement>("[data-scribble]")];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { nodes.forEach((n) => n.classList.add("is-drawn")); return () => {}; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-drawn"); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });
  nodes.forEach((n) => io.observe(n));
  return () => io.disconnect();
}
