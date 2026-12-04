/* Pattern: physics-pile (see PATTERNS.md). No dependencies.
   Round objects (product discs, badges, social buttons) drop in from above when the section comes into
   view and pile up at the bottom with gravity, bounce and circle collisions. Each one can be grabbed and
   thrown with the mouse or a finger; a click that does not drag still follows the element's link.
   Pure DOM transforms on a handful of bodies, so it is cheap. Stops when off screen or settled.
   Reduced motion: the bodies are laid out in their resting row with no simulation.

   const pile = physicsPile(stage, { selector: "[data-body]", gravity: 2400, bounce: 0.35 });
   pile.drop(); pile.kill();
   Markup: stage (position:relative; overflow:hidden; a fixed height) > [data-body] elements, each a
   circle sized in CSS (width = height). Bodies are positioned by this module. */

export type PileOpts = { selector?: string; gravity?: number; bounce?: number; friction?: number; autoDrop?: boolean };

type B = { el: HTMLElement; r: number; x: number; y: number; vx: number; vy: number; a: number; va: number; held: boolean };

export function physicsPile(stage: HTMLElement, o: PileOpts = {}) {
  const G = o.gravity ?? 2400, E = o.bounce ?? 0.35, F = o.friction ?? 0.985;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bodies: B[] = [...stage.querySelectorAll<HTMLElement>(o.selector ?? "[data-body]")].map((el) => ({ el, r: el.offsetWidth / 2, x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, held: false }));
  bodies.forEach((b) => { b.el.style.position = "absolute"; b.el.style.left = "0"; b.el.style.top = "0"; b.el.style.willChange = "transform"; b.el.style.touchAction = "none"; });
  let W = stage.clientWidth, H = stage.clientHeight, raf = 0, last = 0, running = false, dropped = false, still = 0;

  const draw = () => bodies.forEach((b) => { b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px,0) rotate(${b.a.toFixed(1)}deg)`; });
  const rest = () => {
    // resting row along the floor, used for reduced motion and as the start layout
    let x = 0; const total = bodies.reduce((s, b) => s + b.r * 2, 0), gap = Math.max(0, (W - total) / (bodies.length + 1));
    bodies.forEach((b) => { x += gap + b.r; b.x = x; b.y = H - b.r; x += b.r; });
  };
  const drop = () => {
    dropped = true;
    bodies.forEach((b, i) => { b.r = b.el.offsetWidth / 2; b.x = b.r + ((i * 0.618) % 1) * (W - 2 * b.r); b.y = -b.r - i * b.r * 1.3; b.vx = (Math.random() - 0.5) * 300; b.vy = 0; b.va = (Math.random() - 0.5) * 200; });
    start();
  };
  const step = (dt: number) => {
    let energy = 0;
    for (const b of bodies) {
      if (b.held) continue;
      b.vy += G * dt; b.vx *= F; b.va *= 0.99;
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
      if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -E; b.vx *= 0.92; b.va = b.vx * 0.6; if (Math.abs(b.vy) < 30) b.vy = 0; }
      if (b.x < b.r) { b.x = b.r; b.vx *= -E; } if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -E; }
      energy += Math.abs(b.vx) + Math.abs(b.vy);
    }
    for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
      const p = bodies[i], q = bodies[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 0.01, m = p.r + q.r;
      if (d >= m) continue;
      const nx = dx / d, ny = dy / d, push = (m - d) / 2;
      if (!p.held) { p.x -= nx * push; p.y -= ny * push; } if (!q.held) { q.x += nx * push; q.y += ny * push; }
      const rv = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
      if (rv < 0) { const k = -(1 + E) * rv / 2; if (!p.held) { p.vx -= k * nx; p.vy -= k * ny; } if (!q.held) { q.vx += k * nx; q.vy += k * ny; } }
    }
    return energy;
  };
  const loop = (now: number) => {
    const dt = Math.min(0.033, (now - last) / 1000); last = now;
    for (let s = 0; s < 3; s++) { const e = step(dt / 3); still = e < 20 * bodies.length ? still + 1 : 0; }
    draw();
    if (running && still < 90) raf = requestAnimationFrame(loop); else running = false;
  };
  const start = () => { if (RM) { rest(); draw(); return; } if (running) return; running = true; still = 0; last = performance.now(); raf = requestAnimationFrame(loop); };

  // dragging
  let held: B | null = null, ox = 0, oy = 0, lx = 0, ly = 0, lt = 0, moved = 0;
  const local = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const down = (e: PointerEvent) => {
    const b = bodies.find((x) => x.el === (e.currentTarget as HTMLElement)); if (!b || RM) return;
    const [x, y] = local(e); held = b; b.held = true; ox = b.x - x; oy = b.y - y; lx = x; ly = y; lt = performance.now(); moved = 0;
    b.el.setPointerCapture(e.pointerId); start();
  };
  const move = (e: PointerEvent) => {
    if (!held) return; const [x, y] = local(e), now = performance.now(), dt = Math.max(0.008, (now - lt) / 1000);
    held.vx = (x - lx) / dt; held.vy = (y - ly) / dt; moved += Math.abs(x - lx) + Math.abs(y - ly);
    held.x = Math.min(W - held.r, Math.max(held.r, x + ox)); held.y = Math.min(H - held.r, y + oy); lx = x; ly = y; lt = now; still = 0;
  };
  const up = () => { if (!held) return; held.held = false; held.vx = Math.max(-2500, Math.min(2500, held.vx)); held.vy = Math.max(-2500, Math.min(2500, held.vy)); held = null; start(); };
  const click = (e: MouseEvent) => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } };
  bodies.forEach((b) => { b.el.addEventListener("pointerdown", down); b.el.addEventListener("pointermove", move); b.el.addEventListener("pointerup", up); b.el.addEventListener("pointercancel", up); b.el.addEventListener("click", click, true); b.el.draggable = false; });

  const io = new IntersectionObserver(([en]) => { if (en.isIntersecting && (o.autoDrop ?? true) && !dropped) drop(); }, { threshold: 0.35 });
  io.observe(stage);
  const resize = () => { W = stage.clientWidth; H = stage.clientHeight; bodies.forEach((b) => { b.r = b.el.offsetWidth / 2; b.x = Math.min(W - b.r, b.x); b.y = Math.min(H - b.r, b.y); }); start(); };
  addEventListener("resize", resize);
  rest(); bodies.forEach((b) => { b.y = -200; }); draw();
  if (RM) { rest(); draw(); }

  return {
    drop,
    kill() {
      io.disconnect(); cancelAnimationFrame(raf); running = false; removeEventListener("resize", resize);
      bodies.forEach((b) => { b.el.removeEventListener("pointerdown", down); b.el.removeEventListener("pointermove", move); b.el.removeEventListener("pointerup", up); b.el.removeEventListener("pointercancel", up); b.el.removeEventListener("click", click, true); });
    },
  };
}
