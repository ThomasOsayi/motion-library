/* Pattern: chamfer-panel (see PATTERNS.md). No dependencies.
   Sci-fi glass panel: a rounded card with a big chamfered corner and a stepped notch along its bottom
   edge, drawn as an SVG at the element's real pixel size (corners never stretch), applied as both the
   background (faint fill + fading hairline edge) and the mask (so photos, video and canvases inside are
   cut to the same outline). Rebuilt on resize. Works for any number of panels.

   <article data-panel data-cut="0.27" data-notch="0.6" data-depth="0.09">...</article>
   const kill = chamferPanels(root, { fill: "rgba(255,255,255,.05)", edge: "#fff", edgeOpacity: 0.15 });

   data-cut / data-depth: fraction of the shorter side (or px if > 1); data-notch: where the lower
   bottom edge begins, as a fraction of the width from the left (0 = no notch). */

export type ChamferOpts = {
  selector?: string;
  fill?: string;
  edge?: string;
  edgeOpacity?: number;
  radius?: number;
  /** defaults when the element has no data attributes */
  cut?: number;
  notch?: number;
  depth?: number;
  /** "tr" (top right, default) or "tl" for the chamfer corner */
  corner?: "tr" | "tl";
};

type P = [number, number];

/** SVG path for a polygon with rounded corners. */
export function roundedPolygon(pts: P[], r: number) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const l1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const rr = Math.min(r, l1 / 2, l2 / 2);
    const a: P = [p1[0] + ((p0[0] - p1[0]) / l1) * rr, p1[1] + ((p0[1] - p1[1]) / l1) * rr];
    const b: P = [p1[0] + ((p2[0] - p1[0]) / l2) * rr, p1[1] + ((p2[1] - p1[1]) / l2) * rr];
    d += `${i ? "L" : "M"}${a[0].toFixed(2)} ${a[1].toFixed(2)}Q${p1[0]} ${p1[1]} ${b[0].toFixed(2)} ${b[1].toFixed(2)}`;
  }
  return d + "Z";
}

export function chamferPath(w: number, h: number, cut: number, notchAt: number, depth: number, r = 7, corner: "tr" | "tl" = "tr") {
  const m = Math.min(w, h);
  const c = cut > 1 ? cut : cut * m;
  const dd = depth > 1 ? depth : depth * m;
  let pts: P[] = [[0, 0], [w - c, 0], [w, c], [w, h]];
  if (notchAt > 0) {
    const nx = notchAt * w;
    pts.push([nx, h], [nx - dd, h - dd], [0, h - dd]);
  } else pts.push([0, h]);
  if (corner === "tl") pts = pts.map(([x, y]) => [w - x, y] as P).reverse();
  return roundedPolygon(pts, r);
}

const enc = (s: string) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;

export function chamferPanels(root: HTMLElement, o: ChamferOpts = {}) {
  const els = [...root.querySelectorAll<HTMLElement>(o.selector ?? "[data-panel]")];
  const draw = (el: HTMLElement) => {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return;
    const ds = el.dataset;
    const d = chamferPath(w, h, +(ds.cut ?? o.cut ?? 0.27), +(ds.notch ?? o.notch ?? 0.6), +(ds.depth ?? o.depth ?? 0.09), o.radius ?? 7, (ds.corner as "tr" | "tl") ?? o.corner ?? "tr");
    const fill = ds.fill ?? o.fill ?? "rgba(255,255,255,.05)";
    const edge = o.edge ?? "#fff";
    const bg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><defs><linearGradient id='e' x1='0' y1='0' x2='0' y2='${h}' gradientUnits='userSpaceOnUse'><stop stop-color='${edge}'/><stop offset='1' stop-color='${edge}' stop-opacity='0'/></linearGradient></defs><path d='${d}' fill='${fill}'/><path d='${d}' fill='none' stroke='url(#e)' stroke-opacity='${o.edgeOpacity ?? 0.15}' stroke-width='1.4'/></svg>`;
    const mask = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><path d='${d}' fill='#000'/></svg>`;
    el.style.backgroundImage = enc(bg);
    el.style.backgroundSize = "100% 100%";
    el.style.backgroundRepeat = "no-repeat";
    const m = enc(mask);
    el.style.setProperty("mask-image", m);
    el.style.setProperty("-webkit-mask-image", m);
    el.style.setProperty("mask-size", "100% 100%");
    el.style.setProperty("-webkit-mask-size", "100% 100%");
    el.style.setProperty("mask-repeat", "no-repeat");
    el.style.setProperty("-webkit-mask-repeat", "no-repeat");
  };
  const sizes = new WeakMap<HTMLElement, string>();
  const ro = new ResizeObserver((entries) => entries.forEach((e) => {
    const el = e.target as HTMLElement, k = `${el.offsetWidth}x${el.offsetHeight}`;
    if (sizes.get(el) === k) return;
    sizes.set(el, k); draw(el);
  }));
  els.forEach((el) => { draw(el); ro.observe(el); });
  return () => ro.disconnect();
}
