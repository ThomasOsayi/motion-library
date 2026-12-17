/* Pattern: mono-bracket-labels (see PATTERNS.md). React + optional gsap.
   Tiny technical labels for dark-editorial SaaS pages: uppercase mono text, items split by small square dots,
   held in a box marked only by four 3px corner ticks (right-angle triangles) instead of a border, plus a
   bracketed "[ like this ]" variant for captions and credits. A logo or quote mark gets the same corners and
   `bracketPulse` makes them breathe: the ticks creep inwards for the whole hold time of a slide, then snap
   back (.2 s) as the next one arrives.

   <BracketLabel items={["Empower your team", "Impress your audience"]} />
   <Bracketed>Sample venue</Bracketed>
   <div style={{ position: "relative" }}><Logo/><BracketCorners ref={...} /></div>
   bracketPulse(cornerEls, { hold: 3.8, travel: 9 }); */

import { forwardRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";

const tri = {
  tl: "polygon(0 0, 100% 0, 0 100%)",
  tr: "polygon(100% 0, 0 0, 100% 100%)",
  bl: "polygon(0 100%, 0 0, 100% 100%)",
  br: "polygon(100% 100%, 0 100%, 100% 0)",
} as const;

type CornerProps = { size?: string; color?: string; className?: string };

/** Four corner ticks filling the nearest positioned parent. */
export const BracketCorners = forwardRef<HTMLDivElement, CornerProps>(function BracketCorners(
  { size = "0.1875em", color = "currentColor", className },
  ref,
) {
  const base: CSSProperties = { width: size, height: size, background: color };
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", display: "grid", gridTemplate: "1fr 1fr / 1fr 1fr" }}
    >
      <span data-corner="" style={{ ...base, clipPath: tri.tl }} />
      <span data-corner="" style={{ ...base, clipPath: tri.tr, placeSelf: "start end" }} />
      <span data-corner="" style={{ ...base, clipPath: tri.bl, placeSelf: "end start" }} />
      <span data-corner="" style={{ ...base, clipPath: tri.br, placeSelf: "end" }} />
    </div>
  );
});

type LabelProps = {
  items: ReactNode[];
  className?: string;
  /** gap between items */
  gap?: string;
  /** side padding inside the corners */
  pad?: string;
  dot?: string;
  style?: CSSProperties;
};

/** Mono label: items separated by square dots inside four corner ticks. Style the font from outside. */
export function BracketLabel({ items, className, gap = "0.9375em", pad = "0.625em", dot = "0.15625em", style }: LabelProps) {
  return (
    <span className={className} style={{ position: "relative", display: "inline-flex", alignItems: "center", height: "1.4em", ...style }}>
      <span style={{ display: "flex", alignItems: "center", gap, padding: `0 ${pad}` }}>
        {items.map((it, i) => (
          <span key={i} style={{ display: "contents" }}>
            {i > 0 && <span aria-hidden="true" style={{ width: dot, height: dot, background: "currentColor", flex: "none" }} />}
            <span data-label-item="">{it}</span>
          </span>
        ))}
      </span>
      <BracketCorners />
    </span>
  );
}

/** "[ text ]" with the brackets set apart, for credits and small captions. */
export function Bracketed({ children, className, gap = "0.75em" }: { children: ReactNode; className?: string; gap?: string }) {
  return (
    <span className={className} style={{ display: "inline-flex", gap, alignItems: "center" }}>
      <span aria-hidden="true">[</span>
      <span>{children}</span>
      <span aria-hidden="true">]</span>
    </span>
  );
}

/** Corner ticks creep inwards over `hold` seconds, then snap back. Call again for every new slide. */
export function bracketPulse(corners: Element[], o: { hold?: number; travel?: number; back?: number } = {}) {
  const hold = o.hold ?? 3.8;
  const t = o.travel ?? 9;
  gsap.killTweensOf(corners);
  gsap.set(corners, { x: 0, y: 0 });
  const dirs = [
    [t, t],
    [-t, t],
    [t, -t],
    [-t, -t],
  ];
  corners.forEach((c, i) => {
    const [x, y] = dirs[i % 4];
    gsap.to(c, { x, y, duration: hold, ease: "none" });
  });
  gsap.to(corners, { x: 0, y: 0, duration: o.back ?? 0.2, delay: hold, ease: "power3.out", overwrite: false });
  return () => gsap.killTweensOf(corners);
}
