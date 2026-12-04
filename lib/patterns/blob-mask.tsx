"use client";
/* Pattern: blob-mask (see PATTERNS.md). React, no other deps.
   A photo shown through a soft organic blob that slowly breathes: the outline is a closed Catmull-Rom
   curve through N points on a circle whose radii wobble with smooth sine noise, rebuilt each frame as an
   SVG <clipPath> path (an SVG path `d`, never a CSS clip-path string). Pointer proximity bulges the
   nearest side a little. Stops while off screen. Reduced motion: a still blob.

   <BlobMask src={url} seed={3} points={9} wobble={0.09} className="hero-blob" />
   Give the element a size and a position (relative or absolute) in CSS. It fills its box; the image is cover-fitted and clipped with CSS
   clip-path: url(#svg-clipPath) whose path we rewrite, so no clip-path string is ever tweened. */

import { useEffect, useId, useRef } from "react";

type Props = {
  src: string; alt?: string; seed?: number; points?: number; wobble?: number; speed?: number;
  className?: string; children?: React.ReactNode;
};

export function BlobMask({ src, alt = "", seed = 1, points = 9, wobble = 0.08, speed = 0.25, className, children }: Props) {
  const id = useId().replace(/:/g, "");
  const pathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const path = pathRef.current!, svg = svgRef.current!.parentElement as HTMLElement;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ph = Array.from({ length: points }, (_, i) => [Math.sin(seed * 9.1 + i * 3.7) * 10, Math.cos(seed * 4.3 + i * 1.9) * 10]);
    let px = -9, py = -9, raf = 0, vis = false, t0 = performance.now();
    const build = (t: number) => {
      const pts: [number, number][] = [];
      for (let i = 0; i < points; i++) {
        const a = (i / points) * Math.PI * 2 - Math.PI / 2;
        let r = 0.44 + wobble * (Math.sin(t * speed * 1.3 + ph[i][0]) * 0.6 + Math.sin(t * speed * 0.7 + ph[i][1]) * 0.4);
        const x0 = 0.5 + Math.cos(a) * 0.4, y0 = 0.5 + Math.sin(a) * 0.4;
        const d = Math.hypot(px - x0, py - y0);
        r += Math.max(0, 0.06 - d * 0.12);
        pts.push([0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r]);
      }
      // closed Catmull-Rom to cubic Bezier
      let d = `M${pts[0][0].toFixed(4)},${pts[0][1].toFixed(4)}`;
      for (let i = 0; i < points; i++) {
        const p0 = pts[(i - 1 + points) % points], p1 = pts[i], p2 = pts[(i + 1) % points], p3 = pts[(i + 2) % points];
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += `C${c1[0].toFixed(4)},${c1[1].toFixed(4)} ${c2[0].toFixed(4)},${c2[1].toFixed(4)} ${p2[0].toFixed(4)},${p2[1].toFixed(4)}`;
      }
      path.setAttribute("d", d + "Z");
    };
    const loop = (now: number) => { build((now - t0) / 1000); if (vis) raf = requestAnimationFrame(loop); };
    build(0);
    if (RM) return;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(loop); });
    io.observe(svg);
    const mv = (e: PointerEvent) => { const r = svg.getBoundingClientRect(); px = (e.clientX - r.left) / r.width; py = (e.clientY - r.top) / r.height; };
    const lv = () => { px = -9; py = -9; };
    svg.addEventListener("pointermove", mv); svg.addEventListener("pointerleave", lv);
    return () => { io.disconnect(); cancelAnimationFrame(raf); svg.removeEventListener("pointermove", mv); svg.removeEventListener("pointerleave", lv); };
  }, [points, seed, speed, wobble]);

  return (
    <div className={className}>
      <svg ref={svgRef} width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs><clipPath id={`bm${id}`} clipPathUnits="objectBoundingBox"><path ref={pathRef} /></clipPath></defs>
      </svg>
      <img src={src} alt={alt} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", clipPath: `url(#bm${id})` }} />
      {children}
    </div>
  );
}
