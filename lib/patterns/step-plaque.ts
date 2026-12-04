/* Pattern: step-plaque (see PATTERNS.md). No dependencies.
   A centred multi-line headline sits on one solid plaque that follows the width of each line: wide lines
   step out, narrow lines step in, and every corner (outer and inner) is rounded, like a sticker cut around
   the words. The shape is an SVG path rebuilt from the measured line boxes whenever the block resizes.

   const kill = stepPlaque(blockEl, { lines: ".pl-line", fill: "#ffe000", radius: 22, padX: 26, padY: 4 });
   blockEl gets position:relative; each line element should be display:block with width:fit-content. */

export type StepPlaqueOpts = {
  lines?: string;
  fill?: string;
  radius?: number;
  padX?: number;
  padY?: number;
  className?: string;
};

type Pt = [number, number];

export function plaquePath(rects: { l: number; r: number; t: number; b: number }[], radius: number) {
  if (!rects.length) return "";
  // make the bands contiguous
  for (let i = 0; i < rects.length - 1; i++) { const m = (rects[i].b + rects[i + 1].t) / 2; rects[i].b = m; rects[i + 1].t = m; }
  const n = rects.length, pts: Pt[] = [];
  pts.push([rects[0].l, rects[0].t], [rects[0].r, rects[0].t]);
  for (let i = 0; i < n - 1; i++) { pts.push([rects[i].r, rects[i].b], [rects[i + 1].r, rects[i].b]); }
  pts.push([rects[n - 1].r, rects[n - 1].b], [rects[n - 1].l, rects[n - 1].b]);
  for (let i = n - 1; i > 0; i--) { pts.push([rects[i].l, rects[i].t], [rects[i - 1].l, rects[i].t]); }
  // drop zero-length steps and collinear points
  const clean: Pt[] = [];
  for (const p of pts) { const q = clean[clean.length - 1]; if (q && Math.abs(q[0] - p[0]) < 0.5 && Math.abs(q[1] - p[1]) < 0.5) continue; clean.push(p); }
  const out: Pt[] = clean.filter((p, i) => {
    const a = clean[(i - 1 + clean.length) % clean.length], b = clean[(i + 1) % clean.length];
    return Math.abs((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])) > 0.5;
  });
  const len = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  let d = "";
  out.forEach((p, i) => {
    const a = out[(i - 1 + out.length) % out.length], b = out[(i + 1) % out.length];
    const r = Math.min(radius, len(a, p) / 2, len(p, b) / 2);
    const u1: Pt = [(p[0] - a[0]) / len(a, p), (p[1] - a[1]) / len(a, p)];
    const u2: Pt = [(b[0] - p[0]) / len(p, b), (b[1] - p[1]) / len(p, b)];
    const s: Pt = [p[0] - u1[0] * r, p[1] - u1[1] * r], e: Pt = [p[0] + u2[0] * r, p[1] + u2[1] * r];
    d += `${i ? "L" : "M"}${s[0].toFixed(1)},${s[1].toFixed(1)} Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${e[0].toFixed(1)},${e[1].toFixed(1)} `;
  });
  return d + "Z";
}

export function stepPlaque(block: HTMLElement, o: StepPlaqueOpts = {}) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  const path = document.createElementNS(NS, "path");
  svg.setAttribute("aria-hidden", "true");
  if (o.className) svg.setAttribute("class", o.className);
  svg.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;z-index:0;pointer-events:none;";
  path.setAttribute("fill", o.fill ?? "currentColor");
  svg.append(path);
  if (getComputedStyle(block).position === "static") block.style.position = "relative";
  block.prepend(svg);
  const lines = () => [...block.querySelectorAll<HTMLElement>(o.lines ?? ".pl-line")];
  const draw = () => {
    // layout boxes (offset*), so transforms on the block or the lines (reveal animations) never skew the shape
    const px = o.padX ?? 24, py = o.padY ?? 4;
    const rects = lines().map((l) => {
      let x = 0, y = 0, n: HTMLElement | null = l;
      while (n && n !== block) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
      return { l: x - px, r: x + l.offsetWidth + px, t: y - py, b: y + l.offsetHeight + py };
    });
    path.setAttribute("d", plaquePath(rects, o.radius ?? 22));
  };
  draw();
  const ro = new ResizeObserver(draw);
  ro.observe(block);
  document.fonts?.ready.then(draw);
  return () => { ro.disconnect(); svg.remove(); };
}
