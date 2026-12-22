/* Pattern: chart-lines (see PATTERNS.md). No dependencies.
   Nautical chart decoration in SVG markup, generated from a seed:
   - chartContours(w, h, o): a few long dashed depth contours that wander across the frame with small depth
     numbers sitting on them (24, 32, 40...), for an overlay on photos and dark sections;
   - chartBlobs(w, h, o): layered "map" shapes (land and shallows) in three colours built from smoothed noisy
     rings, cropped by the frame, for picture frames, bands and footers;
   Both return an <svg> string sized to w x h (viewBox 0 0 w h). Pair with four dashed vertical grid lines
   (CSS) for the full chart-table look. */

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
}
const f = (n: number) => n.toFixed(1);

function smooth(pts: [number, number][], closed: boolean) {
  const n = pts.length;
  let d = `M${f((pts[0][0] + pts[1][0]) / 2)} ${f((pts[0][1] + pts[1][1]) / 2)}`;
  for (let i = 1; i < (closed ? n + 1 : n - 1); i++) {
    const a = pts[i % n], b = pts[(i + 1) % n];
    d += `Q${f(a[0])} ${f(a[1])} ${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`;
  }
  return closed ? d + "Z" : d;
}

export function chartContours(w: number, h: number, o: { seed?: number; lines?: number; color?: string; opacity?: number; labels?: boolean } = {}) {
  const r = rng(o.seed ?? 5);
  const lines = o.lines ?? 6;
  const out: string[] = [];
  const depths = [24, 32, 40, 32, 24, 48, 32];
  for (let i = 0; i < lines; i++) {
    // a long wandering stroke from one edge to another
    const vertical = r() > 0.5;
    const pts: [number, number][] = [];
    const steps = 9;
    let x = vertical ? w * (0.1 + r() * 0.8) : -20, y = vertical ? -20 : h * (0.1 + r() * 0.8);
    for (let s = 0; s <= steps; s++) {
      pts.push([x, y]);
      if (vertical) { y += h / steps + 10; x += (r() - 0.5) * w * 0.28; }
      else { x += w / steps + 10; y += (r() - 0.5) * h * 0.3; }
    }
    const d = smooth(pts, false);
    out.push(`<path d="${d}" fill="none" stroke="${o.color ?? "#fff"}" stroke-width="1" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>`);
    if (o.labels !== false) {
      [2, 5, 8].forEach((k, j) => {
        const p = pts[k]; if (!p) return;
        out.push(`<text x="${f(p[0] + 6)}" y="${f(p[1] - 6)}" font-size="9" fill="${o.color ?? "#fff"}" font-family="inherit">${depths[(i + j) % depths.length]}</text>`);
      });
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none" opacity="${o.opacity ?? 0.5}" aria-hidden="true">${out.join("")}</svg>`;
}

export function chartBlobs(w: number, h: number, o: { seed?: number; colors?: [string, string, string]; count?: number; bg?: string } = {}) {
  const r = rng(o.seed ?? 9);
  const [c1, c2, c3] = o.colors ?? ["#dcf343", "#3861db", "#9db6ff"];
  const out: string[] = [];
  if (o.bg) out.push(`<rect width="${w}" height="${h}" fill="${o.bg}"/>`);
  const count = o.count ?? 4;
  for (let i = 0; i < count; i++) {
    const cx = w * r(), cy = h * r(), base = Math.max(w, h) * (0.22 + r() * 0.3);
    // three nested rings: shallows (c3), deep edge (c2), land (c1)
    [[1, c3], [0.78, c2], [0.6, c1]].forEach(([scale, col], layer) => {
      const n = 22, pts: [number, number][] = [];
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        const rr = base * (scale as number) * (0.72 + r() * 0.5) * (1 + 0.18 * Math.sin(a * 3 + i));
        pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.8]);
      }
      out.push(`<path d="${smooth(pts, true)}" fill="${col}"${layer === 0 ? "" : ""}/>`);
    });
  }
  out.push(`<path d="M${f(w * 0.05)} ${f(h * 0.7)}C${f(w * 0.3)} ${f(h * 0.5)} ${f(w * 0.5)} ${f(h * 0.9)} ${f(w * 0.95)} ${f(h * 0.6)}" fill="none" stroke="#3861db" stroke-width="1.2" stroke-dasharray="4 4"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${out.join("")}</svg>`;
}
