/* Pattern: node-diagram (see PATTERNS.md). Depends on orthoRoute from scroll-tube.
   A product-to-hub-to-platforms diagram built from real DOM nodes (round icon rings laid out with CSS grid):
   the lines are measured from the live node boxes and routed orthogonally with rounded corners, a charcoal
   trunk from the source into the hub, then one branch per target in its own hue. The lines draw in once the
   card's top passes `trigger` of the viewport (stroke-dashoffset, 900ms cubic-bezier(0.16,1,0.3,1),
   110ms apart). Re-measured whenever the card's box changes (icons decoding, resize).

   const kill = nodeDiagram(wrap, svg, { source, hub, targets, hues: ["var(--blue)", ...], trunk: "var(--ink)" });

   Reduced motion: lines shown drawn. */
import { orthoRoute } from "./scroll-tube";

export type NodeDiagramOpts = {
  source: Element; hub: Element; targets: Element[]; hues: string[]; trunk: string;
  width?: number; radius?: number; trigger?: number; duration?: number; stagger?: number; reduced?: boolean;
};

export function nodeDiagram(wrap: HTMLElement, svg: SVGSVGElement, o: NodeDiagramOpts) {
  const w = o.width ?? 4, rad = o.radius ?? 16, trig = o.trigger ?? 0.82;
  let drawn = false, size = "", raf = 0, alive = true;
  let paths: SVGPathElement[] = [];
  const build = () => {
    const box = wrap.getBoundingClientRect();
    if (!box.width) return;
    size = `${Math.round(box.width)}x${Math.round(box.height)}`;
    const rel = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - box.left, r: r.right - box.left, cy: r.top + r.height / 2 - box.top };
    };
    const S = rel(o.source), H = rel(o.hub), T = o.targets.map(rel);
    const trunkX = S.r + Math.max(16, (H.l - S.r) / 2);
    const branchX = H.r + Math.max(20, (Math.min(...T.map((t) => t.l)) - H.r) / 2);
    const segs = [{ d: orthoRoute([[S.r, S.cy], [trunkX, S.cy], [trunkX, H.cy], [H.l, H.cy]], rad), c: o.trunk }]
      .concat(T.map((t, i) => ({ d: orthoRoute([[H.r, H.cy], [branchX, H.cy], [branchX, t.cy], [t.l, t.cy]], rad), c: o.hues[i % o.hues.length] })));
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.innerHTML = segs.map((s) => `<path d="${s.d}" fill="none" stroke="${s.c}" stroke-width="${w}" stroke-linecap="round"></path>`).join("");
    paths = Array.from(svg.querySelectorAll("path"));
    paths.forEach((p, i) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = drawn || o.reduced ? "0" : `${len}`;
      p.style.transition = `stroke-dashoffset ${o.duration ?? 900}ms cubic-bezier(0.16,1,0.3,1) ${i * (o.stagger ?? 110)}ms`;
    });
  };
  const tick = () => {
    if (!alive) return;
    const r = wrap.getBoundingClientRect();
    if (`${Math.round(r.width)}x${Math.round(r.height)}` !== size) build();
    if (!drawn && r.top < innerHeight * trig) { drawn = true; paths.forEach((p) => (p.style.strokeDashoffset = "0")); }
    raf = requestAnimationFrame(tick);
  };
  build();
  raf = requestAnimationFrame(tick);
  return () => { alive = false; cancelAnimationFrame(raf); };
}
