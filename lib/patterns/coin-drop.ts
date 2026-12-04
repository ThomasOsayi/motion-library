/* Pattern: coin-drop (see PATTERNS.md). No dependencies.
   Round tokens (flags, coins, avatars, stickers) rain into a box, bounce, roll and pile up at the bottom with
   a tiny circle-physics solver (gravity, circle-circle and wall collisions, rolling spin). The pointer shoves
   them around (listened on window, so overlays above the box don't block it). DOM elements are moved with transforms only; the loop sleeps when the pile settles or the box
   leaves the screen, and wakes on pointer moves or when it scrolls back into view.

   const drop = makeCoinDrop(box, [...box.querySelectorAll(".coin")], { gravity: 2200 });
   drop.start();   // starts raining (e.g. from an IntersectionObserver or ScrollTrigger onEnter)
   drop.kill();

   Each item should be a square element; its offsetWidth sets the radius. Items are absolutely positioned at
   0,0 by the module. Reduced motion: call drop.settle() to place a finished pile with no animation. */

export type CoinDropOpts = {
  gravity?: number;        // px/s^2
  bounce?: number;         // restitution 0..1
  friction?: number;       // tangential damping on contact 0..1
  interval?: number;       // ms between drops
  spread?: number;         // 0..1 of the box width used for spawn x
  push?: number;           // pointer shove strength
  iterations?: number;     // solver passes per step
  floorInset?: number;     // px above the box bottom
};

type B = { el: HTMLElement; r: number; x: number; y: number; px: number; py: number; a: number; live: boolean };

export function makeCoinDrop(box: HTMLElement, items: HTMLElement[], o: CoinDropOpts = {}) {
  const G = o.gravity ?? 2200, E = o.bounce ?? 0.25, F = o.friction ?? 0.04, IT = o.iterations ?? 4;
  const interval = o.interval ?? 45, spread = o.spread ?? 0.96, PUSH = o.push ?? 1, inset = o.floorInset ?? 0;
  let W = box.clientWidth, H = box.clientHeight;
  const bodies: B[] = items.map((el) => {
    el.style.position = "absolute"; el.style.left = "0"; el.style.top = "0"; el.style.visibility = "hidden";
    return { el, r: el.offsetWidth / 2 || 30, x: 0, y: -200, px: 0, py: -200, a: Math.random() * 360, live: false };
  });
  let raf = 0, last = 0, spawned = 0, spawnT = 0, running = false, visible = true, calm = 0, started = false;
  const pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, on: false };

  function spawn(b: B) {
    const x = W * (0.5 - spread / 2) + Math.random() * W * spread;
    b.x = b.px = Math.max(b.r, Math.min(W - b.r, x));
    b.y = b.py = -b.r * 2 - Math.random() * 80;
    b.px -= (Math.random() - 0.5) * 6;
    b.live = true; b.el.style.visibility = "visible";
  }

  function step(dt: number) {
    const live = bodies.filter((b) => b.live);
    const floor = H - inset;
    for (const b of live) {
      const vx = (b.x - b.px) * 0.995, vy = (b.y - b.py) * 0.995;
      b.px = b.x; b.py = b.y;
      b.x += vx; b.y += vy + G * dt * dt;
      if (pointer.on) {
        const dx = b.x - pointer.x, dy = b.y - pointer.y, d = Math.hypot(dx, dy), R = b.r + 40;
        if (d < R && d > 0.01) { const k = ((R - d) / R) * 6 * PUSH; b.x += (dx / d) * k + pointer.vx * 0.02 * PUSH; b.y += (dy / d) * k + pointer.vy * 0.02 * PUSH; }
      }
    }
    for (let it = 0; it < IT; it++) {
      for (let i = 0; i < live.length; i++) {
        const a = live[i];
        for (let j = i + 1; j < live.length; j++) {
          const b = live[j], dx = b.x - a.x, dy = b.y - a.y, m = a.r + b.r;
          if (Math.abs(dx) > m || Math.abs(dy) > m) continue;
          const d2 = dx * dx + dy * dy;
          if (d2 >= m * m || d2 < 1e-6) continue;
          const d = Math.sqrt(d2), ov = (m - d) / 2, nx = dx / d, ny = dy / d;
          a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
        }
      }
      for (const b of live) {
        if (b.y > floor - b.r) { const vy = b.y - b.py; b.y = floor - b.r; b.py = b.y + vy * E; b.px += (b.x - b.px) * F; }
        if (b.x < b.r) { const vx = b.x - b.px; b.x = b.r; b.px = b.x + vx * E; }
        if (b.x > W - b.r) { const vx = b.x - b.px; b.x = W - b.r; b.px = b.x + vx * E; }
      }
    }
    let motion = 0;
    for (const b of live) {
      const vx = b.x - b.px;
      b.a += (vx / b.r) * 57.3;
      motion += Math.abs(vx) + Math.abs(b.y - b.py);
      b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(2)}px,${(b.y - b.r).toFixed(2)}px,0) rotate(${b.a.toFixed(1)}deg)`;
    }
    return live.length ? motion / live.length : 0;
  }

  function loop(t: number) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(1 / 30, last ? (t - last) / 1000 : 1 / 60);
    last = t;
    if (spawned < bodies.length) {
      spawnT += dt * 1000;
      while (spawnT >= interval && spawned < bodies.length) { spawnT -= interval; spawn(bodies[spawned++]); }
    }
    const m = step(dt / 2) + step(dt / 2);
    pointer.vx *= 0.8; pointer.vy *= 0.8;
    calm = m < 0.08 && spawned === bodies.length ? calm + 1 : 0;
    if (calm > 45 && !pointer.on) sleep();
  }
  function wake() { if (running || !started || !visible) return; running = true; last = 0; calm = 0; raf = requestAnimationFrame(loop); }
  function sleep() { running = false; cancelAnimationFrame(raf); }

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); else sleep(); });
  io.observe(box);
  const onMove = (e: PointerEvent) => {
    const r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) { if (pointer.on) onLeave(); return; }
    if (pointer.on) { pointer.vx = x - pointer.x; pointer.vy = y - pointer.y; }
    pointer.x = x; pointer.y = y; pointer.on = true; wake();
  };
  const onLeave = () => { pointer.on = false; pointer.x = pointer.y = -1e4; };
  window.addEventListener("pointermove", onMove, { passive: true });
  const onResize = () => { W = box.clientWidth; H = box.clientHeight; bodies.forEach((b) => (b.r = b.el.offsetWidth / 2 || b.r)); calm = 0; wake(); };
  window.addEventListener("resize", onResize);

  return {
    start() { if (started) return; started = true; wake(); },
    /** place a settled pile instantly (reduced motion / thumbnails) */
    settle() {
      started = true;
      bodies.forEach((b) => spawn(b));
      bodies.forEach((b, i) => { b.y = b.py = H - b.r - (i % 3) * b.r * 2; });
      for (let k = 0; k < 400; k++) step(1 / 120);
    },
    kill() { sleep(); io.disconnect(); window.removeEventListener("pointermove", onMove); window.removeEventListener("resize", onResize); },
  };
}
