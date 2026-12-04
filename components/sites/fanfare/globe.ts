/* Dotted globe on a 2D canvas: points on a Fibonacci sphere, kept where a cheap 3D noise says "land",
   rotating slowly. Draws only while visible. */

function hash(x: number, y: number, z: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const f = (t: number) => t * t * (3 - 2 * t);
  const u = f(xf), v = f(yf), w = f(zf);
  let r = 0;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
    r += hash(xi + i, yi + j, zi + k) * (i ? u : 1 - u) * (j ? v : 1 - v) * (k ? w : 1 - w);
  }
  return r;
}

export function makeGlobe(canvas: HTMLCanvasElement, o: { reduced?: boolean; color?: string } = {}) {
  const ctx = canvas.getContext("2d")!;
  const N = 5200;
  const pts: number[][] = [];
  const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i;
    const x = Math.cos(th) * r, z = Math.sin(th) * r;
    const n = noise(x * 1.6 + 3, y * 1.6 + 1, z * 1.6) * 0.65 + noise(x * 4, y * 4, z * 4) * 0.35;
    if (n > 0.52 && Math.abs(y) < 0.93) pts.push([x, y, z]);
  }
  let W = 0, H = 0, dpr = 1, rot = 0.6, raf = 0, vis = false;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  };
  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * 0.46, cx = W / 2, cy = H / 2;
    const c = Math.cos(rot), s = Math.sin(rot), tilt = 0.35, ct = Math.cos(tilt), stt = Math.sin(tilt);
    ctx.fillStyle = o.color ?? "#ffffff";
    const dot = Math.max(1, R / 210);
    for (const [x, y, z] of pts) {
      const x1 = x * c + z * s, z1 = -x * s + z * c;
      const y2 = y * ct - z1 * stt, z2 = y * stt + z1 * ct;
      if (z2 < -0.05) continue;
      ctx.globalAlpha = Math.min(1, 0.25 + z2);
      ctx.fillRect(cx + x1 * R, cy - y2 * R, dot, dot);
    }
    ctx.globalAlpha = 1;
  };
  const loop = () => { rot += 0.0016; draw(); raf = requestAnimationFrame(loop); };
  size(); draw();
  const ro = new ResizeObserver(() => { size(); draw(); }); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    vis = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (vis && !o.reduced) raf = requestAnimationFrame(loop);
  });
  io.observe(canvas);
  return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
}
