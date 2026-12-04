/* Pattern: golden-grid (see PATTERNS.md). Needs gsap for the draw-in only.
   A construction-drawing backdrop around a centred frame: verticals and horizontals on golden
   ratios, nested golden rectangles in two opposite corners, two large arcs that kiss at the frame's
   centre and long diagonals through it. Hairline strokes, drawn in with stroke-dashoffset.

   const g = buildGoldenGrid(svgEl, { frame: { w: 340, h: 464 }, stroke: "#fff", opacity: 0.16 });
   const tl = drawGoldenGrid(svgEl, { duration: 1.8 });   // returns a gsap timeline
   call buildGoldenGrid again on resize (it clears and redraws). */

import gsap from "gsap";

export type GoldenOpts = {
  frame: { w: number; h: number; x?: number; y?: number };
  stroke?: string;
  opacity?: number;
  width?: number; // stroke width in px
  depth?: number; // nested golden rectangle levels
};

const NS = "http://www.w3.org/2000/svg";
const PHI = 0.618;

export function buildGoldenGrid(svg: SVGSVGElement, o: GoldenOpts) {
  const W = svg.clientWidth || innerWidth, H = svg.clientHeight || innerHeight;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = "";
  const fw = Math.min(o.frame.w, W - 40), fh = Math.min(o.frame.h, H - 80);
  const fx = o.frame.x ?? (W - fw) / 2, fy = o.frame.y ?? (H - fh) / 2;
  const cx = fx + fw / 2, cy = fy + fh / 2;
  const g = document.createElementNS(NS, "g");
  g.setAttribute("fill", "none");
  g.setAttribute("stroke", o.stroke ?? "#fff");
  g.setAttribute("stroke-opacity", String(o.opacity ?? 0.16));
  g.setAttribute("stroke-width", String(o.width ?? 1));
  g.setAttribute("vector-effect", "non-scaling-stroke");
  svg.appendChild(g);
  const add = (tag: string, a: Record<string, number | string>) => {
    const e = document.createElementNS(NS, tag);
    for (const k in a) e.setAttribute(k, String(a[k]));
    e.setAttribute("pathLength", "1");
    e.setAttribute("data-gg", "");
    g.appendChild(e);
    return e;
  };
  const line = (x1: number, y1: number, x2: number, y2: number) => add("line", { x1, y1, x2, y2 });
  // verticals and horizontals
  const a = fw * PHI;
  [fx, fx + fw, cx, fx - a, fx + fw + a].forEach((x) => line(x, 0, x, H));
  [fy + fh * 0.276, fy + fh * 0.724].forEach((y, i) => (i === 0 ? line(0, y, fx, y) : line(fx + fw, y, W, y)));
  // nested golden rectangles, top-left and bottom-right of the frame
  const nest = (x: number, y: number, w: number, h: number, dir: 1 | -1) => {
    let X = x, Y = y, w0 = w, h0 = h;
    for (let i = 0; i < (o.depth ?? 5); i++) {
      add("rect", { x: X, y: Y, width: w0, height: h0 });
      if (i % 2 === 0) { const s = w0 * PHI; if (dir > 0) X += w0 - s; w0 = s; }
      else { const s = h0 * PHI; if (dir < 0) Y += h0 - s; h0 = s; }
    }
  };
  nest(fx - a, fy, a, fh * 0.276, 1);
  nest(fx + fw, fy + fh * 0.724, a, fh * 0.276, -1);
  // two arcs touching at the centre
  const R = Math.max(W, H) * 0.42;
  add("circle", { cx, cy: cy - R, r: R });
  add("circle", { cx, cy: cy + R, r: R });
  // diagonals through the centre
  const L = Math.hypot(W, H);
  [Math.atan2(fh, fw), -Math.atan2(fh, fw), Math.atan2(1, 2), -Math.atan2(1, 2)].forEach((t) =>
    line(cx - Math.cos(t) * L, cy - Math.sin(t) * L, cx + Math.cos(t) * L, cy + Math.sin(t) * L)
  );
  return { fx, fy, fw, fh, cx, cy };
}

export function drawGoldenGrid(svg: SVGSVGElement, o: { duration?: number; stagger?: number; delay?: number } = {}) {
  const els = [...svg.querySelectorAll<SVGElement>("[data-gg]")];
  gsap.set(els, { strokeDasharray: 1, strokeDashoffset: 1 });
  return gsap.to(els, {
    strokeDashoffset: 0,
    duration: o.duration ?? 1.8,
    ease: "power2.inOut",
    delay: o.delay ?? 0,
    stagger: { each: o.stagger ?? 0.05, from: "random" },
  });
}
