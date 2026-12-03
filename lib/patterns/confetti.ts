/* Pattern: ui-confetti-settle (see PATTERNS.md). Self-contained canvas, no deps.
   Paper confetti rains into a box, tumbles (squashes as it turns), bounces once or twice on the
   floor, rests, then fades out. Good for a success state inside a modal or card. */

export type ConfettiOpts = {
  colors?: string[];
  count?: number;
  size?: number;
  gravity?: number; // px/s^2
  sway?: number; // px/s
  bounce?: number;
  hold?: number; // ms resting before fade
  fade?: number; // ms
};

type Bit = {
  start: number; x: number; y: number; vx: number; vy: number; w: number; h: number; max: number;
  rot: number; vr: number; tum: number; ts: number; sq: number; ph: number; sf: number; ss: number;
  c: string; hits: number; rest: boolean; dead: boolean;
};

export function makeConfetti(canvas: HTMLCanvasElement, o: ConfettiOpts = {}) {
  const ctx = canvas.getContext("2d")!;
  const colors = o.colors ?? ["#c8471d", "#f2c14e", "#e86a1f", "#3f8f3a", "#f08a24", "#f6dcc0", "#b89a52", "#5e5550"];
  let bits: Bit[] = [], run = false, last = 0, dropEnd = 0, fadeAt: number | null = null, W = 0, H = 0;

  function burst() {
    const r = canvas.getBoundingClientRect(), d = devicePixelRatio || 1;
    W = r.width; H = r.height;
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    const now = performance.now(), sz = o.size ?? 8;
    bits = Array.from({ length: o.count ?? 120 }, () => ({
      start: now + Math.random() * 500, x: Math.random() * W, y: -12 - Math.random() * 30,
      vx: (Math.random() - 0.5) * 60, vy: 40 + Math.random() * 120,
      w: sz * (0.7 + Math.random() * 0.6), h: sz * (0.5 + Math.random() * 0.5), max: 420 + Math.random() * 280,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 7, tum: Math.random() * 6.28, ts: 4 + Math.random() * 8, sq: 1,
      ph: Math.random() * 6.28, sf: 2 + Math.random() * 3, ss: 0.5 + Math.random(),
      c: colors[(Math.random() * colors.length) | 0], hits: 0, rest: false, dead: false,
    }));
    dropEnd = now + 600; fadeAt = null;
    if (!run) { run = true; last = now; requestAnimationFrame(tick); }
  }

  function step(dt: number, now: number) {
    const g = o.gravity ?? 1300, sw = o.sway ?? 16, bo = o.bounce ?? 0.3;
    for (const b of bits) {
      if (b.rest || b.dead || now < b.start) continue;
      b.vy = Math.min(b.vy + g * dt, b.max);
      b.ph += b.sf * dt;
      b.x += (b.vx + Math.cos(b.ph) * sw * b.ss) * dt;
      b.y += b.vy * dt; b.rot += b.vr * dt; b.tum += b.ts * dt;
      b.sq = 0.25 + 0.75 * Math.abs(Math.cos(b.tum));
      const hh = b.h / 2;
      if (b.y + hh >= H - 1) {
        if (b.vy > 170 && b.hits < 2) { b.hits++; b.vy = -b.vy * bo * (0.5 + Math.random() * 0.4); b.vx *= 0.7; }
        else { b.rest = true; b.vx = b.vy = 0; }
        b.y = H - 1 - hh;
      }
      if (b.x < -30 || b.x > W + 30 || b.y > H + 30) b.dead = true;
    }
  }

  function tick(now: number) {
    if (!run) return;
    let dt = Math.min((now - last) / 1000, 0.25); last = now;
    while (dt > 0) { const s = Math.min(dt, 1 / 60); step(s, now); dt -= s; }
    if (now > dropEnd && fadeAt === null && bits.every((b) => b.rest || b.dead)) fadeAt = now + (o.hold ?? 1600);
    let a = 1;
    if (fadeAt !== null && now >= fadeAt) { a = 1 - (now - fadeAt) / (o.fade ?? 600); if (a <= 0) return stop(); }
    ctx.clearRect(0, 0, W, H); ctx.globalAlpha = a;
    for (const b of bits) {
      if (b.dead || now < b.start) continue;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.scale(1, b.sq);
      ctx.fillStyle = b.c; ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  function stop() { run = false; bits = []; ctx.clearRect(0, 0, W, H); }
  return { burst, stop };
}
