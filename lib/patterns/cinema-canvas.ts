/* Pattern: cinema-canvas (see PATTERNS.md). Self-contained, no deps.
   A looping "video" made from a few stills on one 2D canvas, for heroes where shipping real footage
   is not possible: each shot holds with a slow camera move (push-in + drift toward a focus point),
   crossfades or cuts into the next, and procedural layers make it feel filmed:
   - particles: dust motes drifting through the light, or embers rising from a fire
   - lights: soft additive glows pinned to image coordinates (headlights, a campfire) that breathe
   - flicker: small exposure wobble like a hand-cranked shutter, plus a vignette and grade wash
   Plays in real time (requestAnimationFrame), pauses off screen / in background tabs, and a
   `still` option renders one frame for reduced motion. DPR is capped (default 1) to stay light.

   const cine = makeCinema(canvas, { shots: [{ src, dur: 6, from: [1.08, .5, .5], to: [1.22, .4, .6], lights: [[.3, .55, .05]] }] });
   cine.kill() */

export type CineShot = {
  src: string;
  dur?: number; // seconds on screen
  from?: [number, number, number]; // [scale, focusX, focusY] at the start of the shot
  to?: [number, number, number]; // ... and at the end
  lights?: [number, number, number][]; // [x, y, radius] in image space (0..1), radius as share of canvas width
  cut?: boolean; // hard cut into this shot instead of a crossfade
};

export type CineOpts = {
  shots: CineShot[];
  xfade?: number; // crossfade seconds
  particles?: { count?: number; color?: string; mode?: "dust" | "embers"; size?: number; area?: [number, number, number, number] };
  lightColor?: string; // rgb triplet "255,214,160"
  flicker?: number; // 0..1 exposure wobble
  vignette?: number; // 0..1
  grade?: string; // rgba wash painted on top, e.g. "rgba(40,20,60,.15)"
  dpr?: number;
  still?: boolean; // render one frame, no animation (reduced motion)
  paused?: boolean; // start paused on the first frame (call play())
  onShot?: (i: number) => void;
};

type P = { x: number; y: number; z: number; vx: number; vy: number; ph: number; life: number };

export function makeCinema(canvas: HTMLCanvasElement, o: CineOpts) {
  const ctx = canvas.getContext("2d", { alpha: false })!;
  const shots = o.shots.map((s) => ({ dur: 6, from: [1.04, 0.5, 0.5] as [number, number, number], to: [1.16, 0.5, 0.5] as [number, number, number], ...s }));
  const total = shots.reduce((a, s) => a + s.dur, 0);
  const xf = o.xfade ?? 1.2;
  const imgs: (HTMLImageElement | null)[] = shots.map(() => null);
  let w = 0, h = 0, raf = 0, dead = false, visible = true, playing = !o.paused, seen = true, t0 = performance.now(), paused = 0, pausedAt = 0, lastShot = -1;
  const lc = o.lightColor ?? "255,214,160";
  const pc = o.particles;
  const parts: P[] = [];

  shots.forEach((s, i) => {
    const im = new Image(); im.decoding = "async"; im.src = s.src;
    im.onload = () => { if (!dead) { imgs[i] = im; if (o.still || !raf) frame(performance.now()); } };
  });

  function seed(p: P, fresh: boolean) {
    const a = pc?.area ?? [0, 0, 1, 1];
    p.x = a[0] + Math.random() * (a[2] - a[0]);
    p.y = pc?.mode === "embers" ? (fresh ? a[1] + Math.random() * (a[3] - a[1]) : a[3]) : a[1] + Math.random() * (a[3] - a[1]);
    p.z = 0.3 + Math.random() * 0.7;
    p.vx = (Math.random() - 0.5) * (pc?.mode === "embers" ? 0.012 : 0.02);
    p.vy = pc?.mode === "embers" ? -(0.04 + Math.random() * 0.06) : (Math.random() - 0.6) * 0.01;
    p.ph = Math.random() * Math.PI * 2;
    p.life = pc?.mode === "embers" ? 0.6 + Math.random() * 0.8 : 99;
  }
  for (let i = 0; i < (pc?.count ?? 0); i++) { const p = {} as P; seed(p, true); parts.push(p); }

  function place(im: HTMLImageElement, s: number, fx: number, fy: number) {
    const iw = im.naturalWidth, ih = im.naturalHeight;
    const sc = Math.max(w / iw, h / ih) * s, dw = iw * sc, dh = ih * sc;
    const x = Math.min(0, Math.max(w - dw, w / 2 - fx * dw)), y = Math.min(0, Math.max(h - dh, h / 2 - fy * dh));
    return { x, y, dw, dh };
  }
  const ease = (u: number) => u * u * (3 - 2 * u);

  function drawShot(i: number, u: number, alpha: number, time: number) {
    const im = imgs[i]; if (!im) return null;
    const s = shots[i], e = ease(Math.min(1, Math.max(0, u)));
    const sc = s.from[0] + (s.to[0] - s.from[0]) * e, fx = s.from[1] + (s.to[1] - s.from[1]) * e, fy = s.from[2] + (s.to[2] - s.from[2]) * e;
    const r = place(im, sc, fx, fy);
    ctx.globalAlpha = alpha;
    ctx.drawImage(im, r.x, r.y, r.dw, r.dh);
    if (s.lights) {
      ctx.globalCompositeOperation = "lighter";
      s.lights.forEach(([lx, ly, lr], k) => {
        const px = r.x + lx * r.dw, py = r.y + ly * r.dh;
        const breathe = 0.75 + 0.25 * Math.sin(time * 2.1 + k * 1.7) * Math.sin(time * 0.7 + k);
        const rad = lr * w * (0.9 + 0.2 * breathe);
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, `rgba(${lc},${0.55 * breathe * alpha})`);
        g.addColorStop(0.35, `rgba(${lc},${0.18 * breathe * alpha})`);
        g.addColorStop(1, `rgba(${lc},0)`);
        ctx.fillStyle = g; ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
      });
      ctx.globalCompositeOperation = "source-over";
    }
    ctx.globalAlpha = 1;
    return r;
  }

  let vg: CanvasGradient | null = null;
  function frame(now: number) {
    raf = 0;
    if (dead || !w) return;
    const time = (now - t0 - paused) / 1000;
    const tt = o.still ? 0 : time % total;
    let acc = 0, i = 0;
    while (i < shots.length - 1 && tt >= acc + shots[i].dur) { acc += shots[i].dur; i++; }
    const u = (tt - acc) / shots[i].dur;
    if (i !== lastShot) { lastShot = i; o.onShot?.(i); }
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
    drawShot(i, u, 1, time);
    const next = (i + 1) % shots.length, left = shots[i].dur - (tt - acc);
    if (!o.still && left < xf && !shots[next].cut) drawShot(next, (xf - left) / shots[next].dur * 0.3, ease(1 - left / xf), time);

    // particles
    if (pc && parts.length) {
      const sz = (pc.size ?? 2) * (w / 1400);
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = pc.color ?? "rgba(255,230,190,.5)";
      const dt = 1 / 60;
      parts.forEach((p) => {
        if (!o.still) {
          p.x += (p.vx + Math.sin(time * 0.6 + p.ph) * 0.004) * dt * p.z;
          p.y += p.vy * dt * p.z;
          p.life -= dt * 0.35;
          if (p.x < -0.05 || p.x > 1.05 || p.y < -0.05 || p.y > 1.05 || p.life <= 0) seed(p, false);
        }
        const tw = pc.mode === "embers" ? Math.min(1, p.life * 2) * (0.6 + 0.4 * Math.sin(time * 9 + p.ph)) : 0.5 + 0.5 * Math.sin(time * 1.3 + p.ph);
        ctx.globalAlpha = Math.max(0, tw) * p.z;
        const r = sz * (0.4 + p.z);
        ctx.beginPath(); ctx.arc(p.x * w, p.y * h, r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    }
    if (o.grade) { ctx.fillStyle = o.grade; ctx.fillRect(0, 0, w, h); }
    if (vg) { ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h); }
    const fl = o.flicker ?? 0;
    if (fl && !o.still) {
      const n = Math.sin(time * 23.1) * 0.5 + Math.sin(time * 7.3 + 1.2) * 0.3 + Math.sin(time * 51.7) * 0.2;
      ctx.fillStyle = n > 0 ? `rgba(0,0,0,${n * 0.06 * fl})` : `rgba(255,236,210,${-n * 0.025 * fl})`;
      ctx.fillRect(0, 0, w, h);
    }
    if (!o.still && visible) raf = requestAnimationFrame(frame);
  }

  function resize() {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, o.dpr ?? 1);
    w = Math.max(1, Math.round(r.width * d)); h = Math.max(1, Math.round(r.height * d));
    canvas.width = w; canvas.height = h;
    const v = o.vignette ?? 0.5;
    vg = v ? ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.6) : null;
    if (vg) { vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(0,0,0,${v})`); }
    if (!raf) frame(performance.now());
  }
  const setVisible = (vv: boolean) => {
    seen = vv;
    const v = vv && playing;
    if (v === visible) return;
    visible = v;
    if (!v) { pausedAt = performance.now(); if (raf) cancelAnimationFrame(raf); raf = 0; }
    else { paused += performance.now() - pausedAt; if (!raf) raf = requestAnimationFrame(frame); }
  };
  if (!playing) { visible = false; pausedAt = performance.now(); }
  const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden));
  io.observe(canvas);
  const onVis = () => setVisible(!document.hidden && canvas.getBoundingClientRect().bottom > 0);
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  resize();

  return {
    restart() { t0 = performance.now(); paused = 0; pausedAt = t0; },
    play() { playing = true; setVisible(seen); },
    pause() { playing = false; setVisible(seen); },
    get time() { return ((visible ? performance.now() : pausedAt) - t0 - paused) / 1000; },
    duration: total,
    kill() { dead = true; if (raf) cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); },
  };
}
