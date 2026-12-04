/* Pattern: topo-lines (see PATTERNS.md). No deps.
   Hairline topographic contour lines drawn into a 2D canvas behind a section: a slow fbm field is
   contoured with marching squares at every level step, so the lines breathe and drift like isobars.
   Redraws at a capped frame rate only while on screen; one still frame for reduced motion. The colour
   comes from a CSS custom property on the canvas, so the same canvas follows section themes.

   <canvas data-topo style="--topo: rgba(255,255,255,.12)"></canvas>
   const kill = topoLines(canvas, { scale: 1, levels: 6, speed: .04, cell: 8, fps: 20, seed: 4 }); */

export type TopoOpts = { scale?: number; levels?: number; speed?: number; cell?: number; fps?: number; seed?: number; width?: number; still?: boolean; color?: string };

function noise3(seed: number) {
  const p = new Uint8Array(512);
  let s = (seed * 2654435761) >>> 0;
  const r = () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296);
  const b = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  for (let i = 0; i < 512; i++) p[i] = b[i & 255];
  const f = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const g = (h: number, x: number, y: number, z: number) => { const k = h & 15, u = k < 8 ? x : y, v = k < 4 ? y : k === 12 || k === 14 ? x : z; return ((k & 1) ? -u : u) + ((k & 2) ? -v : v); };
  return (x: number, y: number, z: number) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = f(x), v = f(y), w = f(z);
    const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    const l = (a: number, b2: number, t: number) => a + (b2 - a) * t;
    return l(l(l(g(p[AA], x, y, z), g(p[BA], x - 1, y, z), u), l(g(p[AB], x, y - 1, z), g(p[BB], x - 1, y - 1, z), u), v),
      l(l(g(p[AA + 1], x, y, z - 1), g(p[BA + 1], x - 1, y, z - 1), u), l(g(p[AB + 1], x, y - 1, z - 1), g(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
}

export function topoLines(cv: HTMLCanvasElement, o: TopoOpts = {}) {
  const n = noise3(o.seed ?? 1), ctx = cv.getContext("2d")!;
  const cell = o.cell ?? 8, levels = o.levels ?? 5, sc = (o.scale ?? 1) / 620, fpsMs = 1000 / (o.fps ?? 20);
  let W = 0, H = 0, dpr = 1, cols = 0, rows = 0, field = new Float32Array(0), t = (o.seed ?? 1) * 10, raf = 0, vis = false, lastT = 0;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr));
    cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1;
    field = new Float32Array(cols * rows);
  };
  const draw = () => {
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = i * cell * sc, y = j * cell * sc;
      const v = n(x, y, t) * .7 + n(x * 2.3 + 5, y * 2.3, t * 1.3) * .3;
      field[j * cols + i] = (v + 1) * .5 * levels;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = o.color ?? (getComputedStyle(cv).getPropertyValue("--topo").trim() || "rgba(0,0,0,.12)");
    ctx.lineWidth = o.width ?? 1;
    ctx.beginPath();
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = field[j * cols + i], b = field[j * cols + i + 1], c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
      const lo = Math.ceil(Math.min(a, b, c, d)), hi = Math.floor(Math.max(a, b, c, d));
      const x0 = i * cell, y0 = j * cell;
      for (let L = lo; L <= hi; L++) {
        const pts: number[] = [];
        const e = (va: number, vb: number, ax: number, ay: number, bx: number, by: number) => {
          if ((va < L) !== (vb < L)) { const k = (L - va) / (vb - va); pts.push(ax + (bx - ax) * k, ay + (by - ay) * k); }
        };
        e(a, b, x0, y0, x0 + cell, y0); e(b, c, x0 + cell, y0, x0 + cell, y0 + cell);
        e(c, d, x0 + cell, y0 + cell, x0, y0 + cell); e(d, a, x0, y0 + cell, x0, y0);
        if (pts.length >= 4) { ctx.moveTo(pts[0], pts[1]); ctx.lineTo(pts[2], pts[3]); }
        if (pts.length >= 8) { ctx.moveTo(pts[4], pts[5]); ctx.lineTo(pts[6], pts[7]); }
      }
    }
    ctx.stroke();
  };
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - lastT < fpsMs) return;
    const dt = Math.min(.1, (now - (lastT || now)) / 1000); lastT = now;
    t += dt * (o.speed ?? .04);
    draw();
  };
  size(); draw();
  const ro = new ResizeObserver(() => { size(); draw(); });
  ro.observe(cv);
  let io: IntersectionObserver | null = null;
  if (!o.still) {
    io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !vis) { vis = true; lastT = 0; raf = requestAnimationFrame(loop); }
      else if (!en.isIntersecting && vis) { vis = false; cancelAnimationFrame(raf); }
    });
    io.observe(cv);
  }
  return () => { ro.disconnect(); io?.disconnect(); cancelAnimationFrame(raf); };
}
