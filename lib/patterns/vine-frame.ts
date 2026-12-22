/* Pattern: vine-frame (see PATTERNS.md). No dependencies.
   Hand-drawn looking vines that creep in from the edges of the screen and curl into spirals, with almond leaves and
   small buds, generated from a seed for any width and height. Returns SVG markup (one <svg> sized to w x h) whose
   strokes use pathLength="1", so a CSS rule can draw them in: `.vines path{stroke-dasharray:1;stroke-dashoffset:1;
   transition:stroke-dashoffset 1.6s ease var(--d)}` then `.on .vines path{stroke-dashoffset:0}`. Each path carries
   --d (a stagger from its stem's start) in its style attribute. Use it as a fixed, pointer-events: none overlay for a
   "dream" / storybook world, a frame round a hero, or a page border. No filters, so it is cheap to keep fixed.

   el.innerHTML = vineFrame(innerWidth, innerHeight, { seed: 7, stems: 14, band: .2, color: "#3b1d22" }); */

export type VineFrameOpts = { seed?: number; stems?: number; band?: number; color?: string; width?: number; reach?: number };

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 10000) / 10000; };
}

export function vineFrame(w: number, h: number, o: VineFrameOpts = {}) {
  const r = rng(o.seed ?? 11);
  const stems = o.stems ?? 14;
  const m = Math.min(w, h);
  const band = (o.band ?? 0.2) * m;
  const sw = o.width ?? Math.max(1.6, m / 420);
  const color = o.color ?? "#3b1d22";
  const out: string[] = [];
  const f = (n: number) => n.toFixed(1);

  for (let i = 0; i < stems; i++) {
    // start on an edge, spread round the perimeter
    const t = (i + r() * 0.6) / stems;
    const per = 2 * (w + h);
    let d = t * per, x: number, y: number, a: number;
    if (d < w) { x = d; y = -4; a = Math.PI / 2; }
    else if ((d -= w) < h) { x = w + 4; y = d; a = Math.PI; }
    else if ((d -= h) < w) { x = w - d; y = h + 4; a = -Math.PI / 2; }
    else { d -= w; x = -4; y = h - d; a = 0; }
    a += (r() - 0.5) * 1.4;

    const delay = (i % 7) * 0.09 + r() * 0.25;
    const len = band * (1.3 + r() * (o.reach ?? 1.6));
    const steps = 26;
    const stepLen = len / steps;
    let curv = (r() - 0.5) * 0.12;
    const pts: [number, number][] = [[x, y]];
    const leaves: string[] = [];
    for (let s = 0; s < steps; s++) {
      curv += (r() - 0.5) * 0.06;
      a += curv;
      x += Math.cos(a) * stepLen; y += Math.sin(a) * stepLen;
      pts.push([x, y]);
      if (s > 3 && s % 3 === 0 && r() > 0.25) {
        // almond leaf on alternating sides
        const side = s % 2 ? 1 : -1, la = a + side * (0.9 + r() * 0.5), ll = stepLen * (2.2 + r() * 1.6);
        const tx = x + Math.cos(la) * ll, ty = y + Math.sin(la) * ll;
        const nx = Math.cos(la + Math.PI / 2) * ll * 0.32, ny = Math.sin(la + Math.PI / 2) * ll * 0.32;
        const mx = (x + tx) / 2, my = (y + ty) / 2;
        leaves.push(`M${f(x)} ${f(y)}Q${f(mx + nx)} ${f(my + ny)} ${f(tx)} ${f(ty)}Q${f(mx - nx)} ${f(my - ny)} ${f(x)} ${f(y)}M${f(x)} ${f(y)}L${f(mx + (tx - x) * 0.2)} ${f(my + (ty - y) * 0.2)}`);
      }
    }
    // curl the tip into a spiral that tightens
    let rad = stepLen * (2.4 + r() * 1.6);
    const dir = r() > 0.5 ? 1 : -1;
    for (let k = 0; k < 30; k++) {
      a += dir * 0.42;
      rad *= 0.93;
      x += Math.cos(a) * rad * 0.42; y += Math.sin(a) * rad * 0.42;
      pts.push([x, y]);
    }
    // smooth through midpoints
    let p = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let k = 1; k < pts.length - 1; k++) {
      const mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2;
      p += `Q${f(pts[k][0])} ${f(pts[k][1])} ${f(mx)} ${f(my)}`;
    }
    out.push(`<path d="${p}" pathLength="1" style="--d:${delay.toFixed(2)}s" stroke-width="${f(sw * (1.2 + r() * 0.8))}"/>`);
    leaves.forEach((l, k) => out.push(`<path d="${l}" pathLength="1" style="--d:${(delay + 0.4 + k * 0.08).toFixed(2)}s" stroke-width="${f(sw)}"/>`));
    // a bud or two
    if (r() > 0.4) {
      const [bx, by] = pts[Math.floor(pts.length * 0.45)];
      const br = sw * 3.2;
      out.push(`<path d="M${f(bx - br)} ${f(by)}a${f(br)} ${f(br)} 0 1 0 ${f(br * 2)} 0a${f(br)} ${f(br)} 0 1 0 ${f(-br * 2)} 0M${f(bx - br * .4)} ${f(by - br * .2)}a${f(br * .4)} ${f(br * .4)} 0 1 0 ${f(br * .8)} 0" pathLength="1" style="--d:${(delay + 0.9).toFixed(2)}s" stroke-width="${f(sw * .9)}"/>`);
    }
  }
  return `<svg class="vines" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${out.join("")}</svg>`;
}
