/* Pattern: snowfall (see PATTERNS.md). No deps, Canvas 2D.
   Soft snow drifting over a hero, with a few four-point glints that twinkle like frost catching the
   light. The pointer leans the wind. Pauses off screen; density scales with the canvas area.

   const snow = makeSnowfall(canvas, { density: 0.00012, glints: 14, color: "255,255,255" });
   snow.setAlpha(0.5); snow.kill(); */

export type SnowOpts = { density?: number; glints?: number; color?: string; maxDpr?: number; speed?: number };

export function makeSnowfall(cv: HTMLCanvasElement, o: SnowOpts = {}) {
  const ctx = cv.getContext("2d")!;
  const col = o.color ?? "255,255,255";
  let W = 0, H = 0, dpr = 1, raf = 0, last = 0, wind = 0, windT = 0, alpha = 1, visible = true;
  type F = { x: number; y: number; r: number; v: number; ph: number; a: number };
  type G = { x: number; y: number; s: number; ph: number; sp: number };
  let flakes: F[] = [], glints: G[] = [];
  const seed = () => {
    const n = Math.round(W * H * (o.density ?? 0.00012));
    flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() ** 3 * 2.6, v: 14 + Math.random() * 34, ph: Math.random() * 6.28, a: 0.35 + Math.random() * 0.6 }));
    glints = Array.from({ length: o.glints ?? 12 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: 5 + Math.random() * 13, ph: Math.random() * 6.28, sp: 0.6 + Math.random() * 1.4 }));
  };
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, o.maxDpr ?? 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    seed();
  };
  const star = (x: number, y: number, s: number, a: number) => {
    ctx.globalAlpha = a * alpha;
    ctx.beginPath();
    ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x, y, x + s, y); ctx.quadraticCurveTo(x, y, x, y + s); ctx.quadraticCurveTo(x, y, x - s, y); ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fill();
  };
  const frame = (t: number) => {
    raf = visible ? requestAnimationFrame(frame) : 0;
    const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    const sp = o.speed ?? 1;
    wind += (windT - wind) * Math.min(1, dt * 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = `rgb(${col})`;
    for (const f of flakes) {
      f.y += f.v * dt * sp; f.ph += dt;
      f.x += (Math.sin(f.ph) * 8 + wind * 40 * (f.r / 2)) * dt * sp;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      if (f.x > W + 4) f.x = -4; else if (f.x < -4) f.x = W + 4;
      ctx.globalAlpha = f.a * alpha;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    for (const g of glints) {
      g.ph += dt * g.sp;
      const a = Math.max(0, Math.sin(g.ph)) ** 3;
      if (a < 0.01 && Math.sin(g.ph) < 0) { g.x = Math.random() * W; g.y = Math.random() * H; }
      star(g.x, g.y, g.s * (0.5 + a * 0.5), a);
    }
    ctx.globalAlpha = 1;
  };
  const onMove = (e: PointerEvent) => { windT = (e.clientX / innerWidth - 0.5) * 2; };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } });
  const ro = new ResizeObserver(size);
  size();
  io.observe(cv); ro.observe(cv);
  addEventListener("pointermove", onMove, { passive: true });
  raf = requestAnimationFrame(frame);
  return {
    setAlpha: (a: number) => { alpha = a; },
    kill: () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener("pointermove", onMove); },
  };
}
