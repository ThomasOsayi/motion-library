/* Pattern: dot-grid-ripple (see PATTERNS.md). No dependencies.
   A fixed full-screen canvas of faint dots on a square grid (1px radius every 22px at 9% white). Each click
   on empty page (not on links, buttons, fields or [data-cursor-hover]) sends a ring out from the pointer:
   the ring grows 380 px/s for 2.2 s, dots within 80px of it are pushed outward along a cosine profile (up to
   14px, fading with age) and brighten (+.28 alpha). Up to six rings at once; the loop stops when they end.

   const kill = dotGridRipple(canvas, { gap: 22, color: "255,255,255", alpha: .09 }); */

export type DotGridRippleOpts = {
  gap?: number; radius?: number; color?: string; alpha?: number;
  speed?: number; life?: number; band?: number; push?: number; glow?: number; max?: number; reduced?: boolean;
};

export function dotGridRipple(canvas: HTMLCanvasElement, o: DotGridRippleOpts = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const gap = o.gap ?? 22, rad = o.radius ?? 1, rgb = o.color ?? "255, 255, 255", base = o.alpha ?? 0.09;
  const speed = o.speed ?? 380, life = o.life ?? 2.2, band = o.band ?? 80, push = o.push ?? 14, glow = o.glow ?? 0.28, max = o.max ?? 6;
  let w = 0, h = 0, raf = 0, running = false;
  const rings: { x: number; y: number; t0: number }[] = [];
  const still = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = `rgba(${rgb}, ${base})`;
    ctx.beginPath();
    for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) { ctx.moveTo(x + rad, y); ctx.arc(x, y, rad, 0, 6.2832); }
    ctx.fill();
  };
  const size = () => {
    w = innerWidth; h = innerHeight;
    const pr = devicePixelRatio || 1;
    canvas.width = Math.floor(w * pr); canvas.height = Math.floor(h * pr);
    canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
    ctx.setTransform(pr, 0, 0, pr, 0, 0);
    still();
  };
  const frame = () => {
    const now = performance.now() / 1000;
    for (let i = rings.length - 1; i >= 0; i--) if (now - rings[i].t0 >= life) rings.splice(i, 1);
    if (!rings.length) { running = false; still(); return; }
    raf = requestAnimationFrame(frame);
    const live = rings.map((r) => { const age = now - r.t0, k = 1 - age / life; return { x: r.x, y: r.y, R: speed * age, amp: push * k, br: glow * k }; });
    ctx.clearRect(0, 0, w, h);
    for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) {
      let px = x, py = y, a = base;
      for (const r of live) {
        const dx = x - r.x, dy = y - r.y, d = Math.hypot(dx, dy), off = d - r.R;
        if (Math.abs(off) >= band) continue;
        const c = Math.cos((off / band) * Math.PI * 0.5), inv = d > 0.001 ? 1 / d : 0;
        px += dx * inv * c * r.amp; py += dy * inv * c * r.amp; a += r.br * Math.max(0, c);
      }
      ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, a)})`;
      ctx.beginPath(); ctx.arc(px, py, rad, 0, 6.2832); ctx.fill();
    }
  };
  const click = (e: MouseEvent) => {
    const t = e.target as Element | null;
    if (t?.closest?.('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')) return;
    if (rings.length >= max) rings.shift();
    rings.push({ x: e.clientX, y: e.clientY, t0: performance.now() / 1000 });
    if (!running) { running = true; raf = requestAnimationFrame(frame); }
  };
  size();
  addEventListener("resize", size);
  if (!o.reduced) addEventListener("click", click);
  return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("click", click); };
}
