/* Pattern: ember-field (see PATTERNS.md). No deps.
   Drifting sparks on a 2D canvas laid over a dark section, like the glowing flecks over a stage fire:
   short streaks that rise on a slanted wind, sway, flicker and fade; near ones are bigger, brighter
   and slightly soft. A warm glow can sit at the bottom edge. Light: capped DPR, capped count, runs only
   while the section is on screen and the tab is visible; `still` paints one frame (reduced motion).

   const kill = emberField(canvas, { count: 70, wind: -0.35, glow: "rgba(150,20,10,.35)" }); */

export type EmberOpts = {
  count?: number; // sparks per 1280x800 of area (scaled by area, capped at 2x)
  colors?: string[]; // rgb triplets
  wind?: number; // horizontal drift per vertical rise (-1..1), negative = up and to the left
  speed?: number; // rise speed in px/s at depth 1
  glow?: string | null; // radial glow painted at the bottom edge
  dpr?: number;
  still?: boolean;
};

type Spark = { x: number; y: number; z: number; len: number; ph: number; fl: number; life: number; age: number; col: string };

export function emberField(canvas: HTMLCanvasElement, o: EmberOpts = {}) {
  const ctx = canvas.getContext("2d")!;
  const colors = o.colors ?? ["255,120,40", "255,80,30", "255,170,80", "230,50,30"];
  const wind = o.wind ?? -0.35;
  const speed = o.speed ?? 38;
  const dprMax = o.dpr ?? 1.5;
  let w = 0, h = 0, dpr = 1, raf = 0, last = 0, onScreen = true, dead = false;
  const sparks: Spark[] = [];

  function make(s: Partial<Spark> = {}, fresh = false): Spark {
    const z = 0.25 + Math.random() ** 2 * 0.75;
    return {
      x: Math.random() * (w + 200) - 100,
      y: fresh ? Math.random() * h : h + 10 + Math.random() * 60,
      z, len: 4 + z * 14 + Math.random() * 6, ph: Math.random() * 6.28, fl: 2 + Math.random() * 5,
      life: 5 + Math.random() * 7, age: fresh ? Math.random() * 6 : 0,
      col: colors[(Math.random() * colors.length) | 0], ...s,
    };
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, dprMax);
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((o.count ?? 70) * Math.min(2, (w * h) / (1280 * 800)));
    while (sparks.length < n) sparks.push(make({}, true));
    sparks.length = n;
    if (o.still) draw(0);
  }

  function draw(dt: number) {
    ctx.clearRect(0, 0, w, h);
    if (o.glow) {
      const g = ctx.createRadialGradient(w / 2, h * 1.05, 0, w / 2, h * 1.05, Math.max(w, h) * 0.7);
      g.addColorStop(0, o.glow); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      s.age += dt;
      const v = speed * (0.4 + s.z);
      s.y -= v * dt;
      s.x += (v * wind + Math.sin(s.age * 1.3 + s.ph) * 8 * s.z) * dt;
      if (s.age > s.life || s.y < -30) { sparks[i] = make(); continue; }
      const t = s.age / s.life;
      const fade = Math.min(1, s.age * 1.5) * (1 - t) * (0.55 + 0.45 * Math.sin(s.age * s.fl + s.ph));
      const a = Math.max(0, fade) * (0.35 + s.z * 0.65);
      // streak points back along the travel direction
      const dx = -wind, dy = 1, k = s.len / Math.hypot(dx, dy);
      ctx.strokeStyle = `rgba(${s.col},${a.toFixed(3)})`;
      ctx.lineWidth = 0.6 + s.z * 1.6;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + dx * k, s.y + dy * k); ctx.stroke();
      if (s.z > 0.7) { // soft halo on near sparks
        ctx.fillStyle = `rgba(${s.col},${(a * 0.18).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, 3 + s.z * 3, 0, 6.283); ctx.fill();
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function loop(t: number) {
    raf = 0;
    if (dead || !onScreen || document.hidden) return;
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
    last = t;
    draw(dt);
    raf = requestAnimationFrame(loop);
  }
  function start() { if (!raf && !o.still && !dead) { last = 0; raf = requestAnimationFrame(loop); } }

  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) start(); }, { rootMargin: "100px" });
  io.observe(canvas);
  const onVis = () => { if (!document.hidden) start(); };
  document.addEventListener("visibilitychange", onVis);
  resize(); start();

  return () => { dead = true; if (raf) cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
}
