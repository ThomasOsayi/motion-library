/* Pattern: scroll-tube (see PATTERNS.md). No dependencies.
   One thick connector tube that runs down a whole page: it starts at a hollow ring in the hero, drops in a
   vertical lane, bends with rounded corners only in the gaps between sections, and ends in a second ring inside
   the closing CTA block, where its colour switches. The stroke is scrubbed by scroll: the drawn tip follows a
   reading line at `lead` (0.62) of the viewport, so the tube always reaches a little past the middle of the
   screen. The route is AUTHORED (a list of lanes, one per section or element), then measured: each lane is
   checked against the real ink on the page (text line boxes, images, icons) and slid sideways in half-column
   steps until it clears, so the tube never crosses copy. Cards marked `data-tube-under` sit above the tube
   (give them z-index 6, the tube svg sits at 5) and are not treated as obstacles; `data-tube-ignore` too.

   Differs from view-line-draw: that one draws a fixed decorative path once on a timer; this one is routed live
   from the layout, spans every section, and is scrubbed by scroll position in both directions.

   const kill = scrollTube({
     root, main, svg,                                   // svg: absolutely positioned, left 0, width 100%, z-index 5
     weight: (W) => (W > 1024 ? 32 : W > 640 ? 16 : 8), // ring radius 2.5x, corner 2x, as a whole specimen
     plan: (g) => ({ start: [g.frac(0.78), g.top(hero) + hero.offsetHeight * 0.22],
                     lanes: [{ at: sec2, x: g.col(3) }, { at: sec4, x: g.edgeR }, { anchor: cards, x: g.col(1) }],
                     end: { el: cta, x: g.frac(0.76) } }),
     color: "var(--blue)", endColor: "var(--stone)", startHole: "var(--canvas)", endHole: "var(--blue)",
   });

   Reduced motion: the tube is drawn in full and both rings show. */

export type Pt = [number, number];
type Rect = { l: number; r: number; t: number; b: number };

/** Orthogonal polyline to an SVG path with rounded corners; each radius is clamped to half the shorter run. */
export function orthoRoute(pts: Pt[], radius: number) {
  if (!pts.length) return "";
  const out: string[] = [`M ${pts[0][0]} ${pts[0][1]}`];
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
    const a = Math.hypot(bx - ax, by - ay), c = Math.hypot(cx - bx, cy - by);
    const k = Math.min(radius, a / 2, c / 2);
    const ux = a ? (bx - ax) / a : 0, uy = a ? (by - ay) / a : 0;
    const vx = c ? (cx - bx) / c : 0, vy = c ? (cy - by) / c : 0;
    out.push(`L ${bx - ux * k} ${by - uy * k}`, `Q ${bx} ${by} ${bx + vx * k} ${by + vy * k}`);
  }
  const z = pts[pts.length - 1];
  out.push(`L ${z[0]} ${z[1]}`);
  return out.join(" ");
}

/** Ink boxes inside `scope` in coordinates relative to `origin` (its top-left): text line boxes, img, svg, i. */
export function inkRects(scope: Element, origin: Element, skip = "[data-tube],[data-tube-under],[data-tube-ignore]") {
  const o = origin.getBoundingClientRect();
  const out: Rect[] = [];
  const add = (r: DOMRect) => { if (r.width && r.height) out.push({ l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top }); };
  const tw = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.textContent?.trim() ? 1 : 2) });
  const range = document.createRange();
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const p = n.parentElement;
    if (!p || p.closest(skip)) continue;
    const cs = getComputedStyle(p);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    range.selectNodeContents(n);
    Array.from(range.getClientRects()).forEach(add);
  }
  scope.querySelectorAll("img,svg,i").forEach((el) => {
    if (el.closest(skip) || (el.parentElement && el.parentElement.closest("svg"))) return;
    const cs = getComputedStyle(el);
    if (cs.display !== "none" && cs.visibility !== "hidden") add(el.getBoundingClientRect());
  });
  return out;
}

export type TubeGeom = {
  W: number; margin: number; track: number; cols: number; w: number; r: number;
  edgeL: number; edgeR: number; col: (i: number) => number; frac: (f: number) => number;
  /** element top relative to main */ top: (el: Element) => number;
};
export type TubeLane = { at?: Element | null; anchor?: Element | null; x: number };
export type TubePlan = { start: Pt; lanes: TubeLane[]; end: { el: HTMLElement; x: number } };

export type TubeOpts = {
  root: HTMLElement; main: HTMLElement; svg: SVGSVGElement;
  plan: (g: TubeGeom) => TubePlan | null;
  weight?: (W: number) => number;
  /** element whose padding gives the page margin, and a 12-col grid for column lanes */
  wrap?: HTMLElement | null; grid?: HTMLElement | null;
  color: string; endColor: string; startHole: string; endHole: string;
  lead?: number; reduced?: boolean;
};

export function scrollTube(o: TubeOpts) {
  const lead = o.lead ?? 0.62;
  const weight = o.weight ?? ((W: number) => (W > 1024 ? 32 : W > 640 ? 16 : 8));
  type Built = { path: SVGPathElement; len: number; s0: number; s1: number; startEl: SVGCircleElement; endEl: SVGCircleElement; W: number; H: number };
  let b: Built | null = null;
  let raf = 0, alive = true;

  const build = (): Built | null => {
    const { root, main, svg } = o;
    const W = root.clientWidth;
    if (!W) return null;
    const mr = main.getBoundingClientRect();
    const wrap = o.wrap ?? main.querySelector<HTMLElement>("[data-wrap]");
    const grid = o.grid ?? main.querySelector<HTMLElement>("[data-g]");
    const pad = wrap ? parseFloat(getComputedStyle(wrap).paddingLeft) : 40;
    const margin = (wrap ? wrap.getBoundingClientRect().left - root.getBoundingClientRect().left : 0) + pad;
    const gap = grid ? parseFloat(getComputedStyle(grid).columnGap) || 16 : 16;
    const cols = grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : 12;
    const cw = W - margin * 2, colW = (cw - gap * (cols - 1)) / cols, track = colW + gap;
    const w = weight(W), r = w * 2.5, corner = w * 2, clear = w / 2 + 10;
    const inset = Math.max(W <= 640 ? r + w / 2 + 2 : w / 2 + 2, margin / 2);
    const g: TubeGeom = {
      W, margin, track, cols, w, r, edgeL: inset, edgeR: W - inset,
      col: (i) => margin + Math.max(0, Math.min(cols - 1, i)) * track + colW / 2,
      frac: (f) => margin + cw * f,
      top: (el) => el.getBoundingClientRect().top - mr.top,
    };
    const plan = o.plan(g);
    if (!plan) return null;
    const ink = inkRects(main, main);
    const blocked = (x: number, y0: number, y1: number) => ink.some((k) => k.r > x - clear && k.l < x + clear && k.b > y0 && k.t < y1);
    const room = (x: number, y0: number, y1: number) => ink.reduce((m, k) => (k.b <= y0 || k.t >= y1 ? m : Math.min(m, k.l > x ? k.l - x : k.r < x ? x - k.r : -1)), Infinity);
    const settle = (x: number, y0: number, y1: number) => {
      if (!blocked(x, y0, y1)) return x;
      for (let k = 1; k <= 8; k++) {
        const d = k * track * 0.5;
        if (x + d < W - w / 2 - 2 && !blocked(x + d, y0, y1)) return x + d;
        if (x - d > w / 2 + 2 && !blocked(x - d, y0, y1)) return x - d;
      }
      return [g.edgeL, g.edgeR, x].reduce((best, c) => (room(c, y0, y1) > room(best, y0, y1) ? c : best), x);
    };
    const band = (y: number, x1: number, x2: number) => {
      const lo = Math.min(x1, x2) - clear, hi = Math.max(x1, x2) + clear;
      return ink.some((k) => k.b > y - clear && k.t < y + clear && k.r > lo && k.l < hi);
    };

    // crossings: inside a section's own top padding, or in the gap above an anchored element
    const steps = plan.lanes.map((l) => {
      if (l.at) {
        const el = l.at as HTMLElement;
        const pt = parseFloat(getComputedStyle(el).paddingTop) || 0;
        const t = g.top(el);
        return { y: pt > 90 ? t + Math.min(120, pt * 0.42) : t - 56, x: l.x };
      }
      if (l.anchor) {
        const mt = parseFloat(getComputedStyle(l.anchor).marginTop) || 0;
        return { y: g.top(l.anchor) - Math.max(20, Math.min(mt * 0.5, 90)), x: l.x };
      }
      return null;
    }).filter(Boolean).sort((a, c) => a!.y - c!.y) as { y: number; x: number }[];

    const endTop = g.top(plan.end.el), endH = plan.end.el.offsetHeight;
    const pts: Pt[] = [[plan.start[0], plan.start[1]]];
    let cx = plan.start[0], cy = plan.start[1];
    steps.forEach((st, i) => {
      const runEnd = i + 1 < steps.length ? steps[i + 1].y : endTop;
      let tx = settle(st.x, st.y, runEnd);
      if (Math.abs(tx - cx) < 1) {
        if (!blocked(cx, cy, runEnd)) return;
        tx = settle(cx, cy, runEnd);
        if (Math.abs(tx - cx) < 1) return;
      }
      let y = st.y;
      if (band(y, cx, tx)) {
        const alt = [1, 2, 3, 4, 5].flatMap((k) => [y - k * 40, y + k * 40]).find((v) => v > cy + corner && !band(v, cx, tx));
        if (alt === undefined) return;
        y = alt;
      }
      if (pts.length >= 3 && y - cy < corner * 2) { pts[pts.length - 1][0] = tx; cx = tx; return; }
      if (y <= cy + corner) return;
      pts.push([cx, y], [tx, y]);
      cx = tx; cy = y;
    });
    const ex = settle(plan.end.x, endTop, endTop + endH);
    if (Math.abs(ex - cx) > 1) {
      const pt = parseFloat(getComputedStyle(plan.end.el).paddingTop) || 160;
      const yc = endTop + Math.min(110, pt * 0.4);
      if (yc > cy + corner) { pts.push([cx, yc], [ex, yc]); cx = ex; cy = yc; }
    }
    let endY = endTop + endH * 0.5;
    if (endY < cy + r + corner) endY = cy + r + corner;
    endY = Math.min(endY, endTop + endH - r - 24);
    pts.push([cx, endY - r]); // stop at the ring's edge, not its centre

    const H = Math.ceil(main.offsetHeight + 40);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.style.top = `${main.offsetTop}px`;
    svg.style.height = `${H}px`;
    const ns = "http://www.w3.org/2000/svg";
    svg.innerHTML = "";
    const defs = document.createElementNS(ns, "defs");
    const lg = document.createElementNS(ns, "linearGradient");
    lg.setAttribute("id", "tube-hue"); lg.setAttribute("gradientUnits", "userSpaceOnUse");
    lg.setAttribute("x1", "0"); lg.setAttribute("x2", "0"); lg.setAttribute("y1", String(endTop - 1)); lg.setAttribute("y2", String(endTop));
    [["0", o.color], ["1", o.endColor]].forEach(([off, c]) => { const s = document.createElementNS(ns, "stop"); s.setAttribute("offset", off); s.setAttribute("stop-color", c); lg.appendChild(s); });
    defs.appendChild(lg); svg.appendChild(defs);
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", orthoRoute(pts, corner));
    path.setAttribute("fill", "none"); path.setAttribute("stroke", "url(#tube-hue)");
    path.setAttribute("stroke-width", String(w)); path.setAttribute("stroke-linecap", "round");
    svg.appendChild(path);
    const ring = (x: number, y: number, fill: string, stroke: string) => {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", String(x)); c.setAttribute("cy", String(y)); c.setAttribute("r", String(r));
      c.setAttribute("fill", fill); c.setAttribute("stroke", stroke); c.setAttribute("stroke-width", String(w));
      svg.appendChild(c); return c;
    };
    const startEl = ring(plan.start[0], plan.start[1], o.startHole, o.color);
    startEl.style.transformBox = "fill-box"; startEl.style.transformOrigin = "center";
    startEl.style.transition = "transform 600ms cubic-bezier(0.16,1,0.3,1)";
    const endEl = ring(cx, endY, o.endHole, o.endColor);
    endEl.setAttribute("opacity", o.reduced ? "1" : "0");
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = o.reduced ? "0" : `${len}`;
    return { path, len, s0: plan.start[1], s1: endY - r, startEl, endEl, W, H };
  };

  const tick = () => {
    const H = Math.ceil(o.main.offsetHeight + 40);
    if (b && (Math.abs(o.root.clientWidth - b.W) > 1 || Math.abs(H - b.H) > 2)) b = null;
    if (!b) b = build();
    if (!b) return;
    const mainTop = o.main.getBoundingClientRect().top; // viewport coords
    const line = innerHeight * lead - mainTop;           // reading line in main coords
    const p = Math.min(1, Math.max(0, (line - b.s0) / Math.max(1, b.s1 - b.s0)));
    if (!o.reduced) b.path.style.strokeDashoffset = String(b.len * (1 - p));
    b.startEl.style.transform = o.reduced || p > 0.001 ? "scale(1)" : "scale(0.4)";
    if (!o.reduced) b.endEl.setAttribute("opacity", p >= 1 ? "1" : "0");
  };
  const loop = () => { if (!alive) return; tick(); raf = requestAnimationFrame(loop); };
  const reroute = () => { b = null; };
  const onResize = () => { b = null; tick(); };
  addEventListener("resize", onResize);
  addEventListener("scroll", tick, { passive: true });
  // the route is measured, so re-measure once web fonts and images have settled
  const timers = [400, 1400, 2600].map((ms) => setTimeout(reroute, ms));
  document.fonts?.ready.then(() => { if (alive) reroute(); }).catch(() => {});
  if (document.readyState !== "complete") addEventListener("load", reroute, { once: true });
  tick();
  if (!o.reduced) raf = requestAnimationFrame(loop);
  return () => {
    alive = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout);
    removeEventListener("resize", onResize); removeEventListener("scroll", tick);
    removeEventListener("load", reroute); o.svg.innerHTML = "";
  };
}
