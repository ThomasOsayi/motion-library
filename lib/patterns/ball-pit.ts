/* Pattern: physics-ball-pit (see PATTERNS.md). No dependencies (own tiny circle physics, no matter.js).
   A pile of sprite balls (sports balls, products, stickers) that drops into a canvas the first time it scrolls into view,
   bounces and settles on the floor between two walls, and is pushed away by the pointer (a repulsion field around the
   cursor), so visitors can stir it. Balls are laid out in rows (row k holds k balls, like the reference's 9 rows = 36
   balls), dropped from above the canvas with a little random spin; each kind has its own radius, bounce and density.
   The loop only runs while the canvas is on screen and stops once everything sleeps. Reduced motion draws the settled
   pile once.

   const kill = ballPit(canvas, {
     kinds: [{ src: "/b/basket.svg", r: 42, bounce: 0.7 }, { src: "/b/shuttle.svg", r: 28, air: 0.035 }],
     rows: 9,                 // 9 rows = 36 balls (6 on phones)
     radius: (w) => w / 1440, // multiplier for every r, from the canvas css width
     repel: { radius: 100, strength: 0.9 },
   }); */

export type BallKind = { src: string; r: number; bounce?: number; density?: number; air?: number };
export type BallPitOpts = {
  kinds: BallKind[];
  rows?: number;
  radius?: (w: number) => number;
  gravity?: number; // px/s^2 at scale 1
  repel?: { radius: number; strength: number };
  dpr?: number;
  start?: "visible" | "now";
};

type Ball = { k: number; x: number; y: number; vx: number; vy: number; r: number; m: number; a: number; va: number };

export function ballPit(canvas: HTMLCanvasElement, o: BallPitOpts) {
  const ctx = canvas.getContext("2d")!;
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const imgs = o.kinds.map((k) => { const i = new Image(); i.src = k.src; return i; });
  const rows = o.rows ?? 9;
  const g0 = o.gravity ?? 2200;
  const rep = o.repel ?? { radius: 100, strength: 0.9 };
  let W = 0, H = 0, S = 1, dpr = 1;
  let balls: Ball[] = [];
  let started = false, visible = false, raf = 0, last = 0, still = 0, dead = false;
  const ptr = { x: -9999, y: -9999, on: false };

  const size = () => {
    const r = canvas.getBoundingClientRect();
    const pw = W;
    W = r.width; H = r.height; dpr = Math.min(o.dpr ?? 2, devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const s = o.radius ? o.radius(W) : 1;
    if (pw && balls.length) { const f = W / pw; balls.forEach((b) => { b.x *= f; b.r = o.kinds[b.k].r * s; }); }
    S = s;
  };

  const spawn = () => {
    balls = [];
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let row = 1; row <= rows; row++) {
      for (let j = 0; j < row; j++) {
        const k = Math.floor(rnd() * o.kinds.length), K = o.kinds[k], r = K.r * S;
        balls.push({ k, r, m: (K.density ?? 1) * r * r, x: r + rnd() * (W - 2 * r), y: -row * r * 2.2 - rnd() * H * 0.4, vx: (rnd() - 0.5) * 120 * S, vy: 0, a: rnd() * 6.28, va: (rnd() - 0.5) * 4 });
      }
    }
  };

  const step = (dt: number) => {
    const g = g0 * S;
    for (const b of balls) {
      const K = o.kinds[b.k];
      b.vy += g * dt;
      const air = 1 - (K.air ?? 0.004);
      b.vx *= air; b.vy *= air;
      if (ptr.on) {
        const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), R = rep.radius * S + b.r;
        if (d < R && d > 0.01) { const f = (1 - d / R) * rep.strength * 9000 * S * dt / Math.sqrt(b.m / (b.r * b.r) || 1); b.vx += (dx / d) * f; b.vy += (dy / d) * f; }
      }
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
    }
    for (let it = 0; it < 4; it++) {
      for (let i = 0; i < balls.length; i++) {
        const a = balls[i];
        for (let j = i + 1; j < balls.length; j++) {
          const b = balls[j], dx = b.x - a.x, dy = b.y - a.y, rr = a.r + b.r, d2 = dx * dx + dy * dy;
          if (d2 >= rr * rr || d2 === 0) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = rr - d, ma = 1 / a.m, mb = 1 / b.m, w = ma + mb;
          a.x -= nx * over * (ma / w); a.y -= ny * over * (ma / w); b.x += nx * over * (mb / w); b.y += ny * over * (mb / w);
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) {
            const e = Math.min(o.kinds[a.k].bounce ?? 0.3, o.kinds[b.k].bounce ?? 0.3), jj = (-(1 + e) * rv) / w;
            a.vx -= jj * ma * nx; a.vy -= jj * ma * ny; b.vx += jj * mb * nx; b.vy += jj * mb * ny;
            const t = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx; a.va += t * 0.002; b.va -= t * 0.002;
          }
        }
      }
      for (const b of balls) {
        const e = o.kinds[b.k].bounce ?? 0.3;
        if (b.y > H - b.r) { b.y = H - b.r; if (b.vy > 0) b.vy = -b.vy * e; b.vx *= 0.96; b.va = b.vx / b.r; }
        if (b.x < b.r) { b.x = b.r; if (b.vx < 0) b.vx = -b.vx * e; }
        if (b.x > W - b.r) { b.x = W - b.r; if (b.vx > 0) b.vx = -b.vx * e; }
      }
    }
  };

  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const b of balls) {
      const im = imgs[b.k];
      if (!im.complete || !im.naturalWidth) continue;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.drawImage(im, -b.r, -b.r, b.r * 2, b.r * 2); ctx.restore();
    }
  };

  const loop = (t: number) => {
    raf = 0;
    if (dead || !visible) return;
    const dt = Math.min(0.033, (t - (last || t)) / 1000) || 0.016;
    last = t;
    step(dt / 2); step(dt / 2);
    draw();
    const e = balls.reduce((s, b) => s + b.vx * b.vx + b.vy * b.vy, 0) / Math.max(1, balls.length);
    still = e < 4 * S && !ptr.on ? still + 1 : 0;
    if (still < 90) raf = requestAnimationFrame(loop);
  };
  const wake = () => { still = 0; if (!raf && visible && started && !rm) { last = 0; raf = requestAnimationFrame(loop); } };

  const settleNow = () => { for (let i = 0; i < 900; i++) step(1 / 120); draw(); };

  const begin = () => {
    if (started) return;
    started = true; size(); spawn();
    if (rm) settleNow(); else wake();
  };

  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { if (!started && (o.start ?? "visible") === "visible") begin(); wake(); } }, { threshold: 0.15 });
  io.observe(canvas);
  if (o.start === "now") begin();

  const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = ptr.y > -40 && ptr.y < H + 40 && ptr.x > -40 && ptr.x < W + 40; if (ptr.on) wake(); };
  const leave = () => { ptr.on = false; };
  const host = canvas.parentElement || canvas;
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  const onResize = () => { if (!started) return; size(); if (rm) draw(); else wake(); };
  addEventListener("resize", onResize);
  imgs.forEach((i) => (i.onload = () => { if (started) { draw(); wake(); } }));

  return () => {
    dead = true; cancelAnimationFrame(raf); io.disconnect();
    host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave);
    removeEventListener("resize", onResize);
  };
}
