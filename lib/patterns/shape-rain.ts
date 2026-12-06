/* Pattern: shape-rain (see PATTERNS.md). No dependencies.
   Giant letters or flat shapes rain into a footer when it scrolls into view and tumble into a pile on its
   floor: real rigid bodies (rotation, stacking, restitution, friction) built from a few overlapping circles
   per shape, so a W, an S, a ring or a flower collide by their actual outline, not a bounding box.
   Each entry re-drops them from above, staggered by height, with a random tilt and a downward kick.
   Pure DOM transforms on a handful of elements; the loop stops once everything has settled or the
   stage scrolls back out.

   const rain = shapeRain(stage, [{ el, vb: [300, 220], circles: [[x, y, r], ...] }], { gravity: 1400 });
   rain.drop(); rain.kill();

   - stage: position: relative; overflow: hidden. Bodies are positioned against its box (floor = its bottom).
   - el: absolutely placed at left/top 0, sized in CSS (width; height follows the viewBox aspect).
   - vb + circles: the collision outline in the element's own viewBox units (centre x, centre y, radius).
     Sample circles along each stroke for letters drawn as thick strokes.
   - autoDrop (default true): drops whenever the stage enters the viewport from above.
   Reduced motion: the shapes are laid on the floor in a row, upright, with no simulation. */

export type RainShape = { el: HTMLElement; vb: [number, number]; circles: [number, number, number][] };
export type RainOpts = { gravity?: number; bounce?: number; friction?: number; kick?: number; autoDrop?: boolean };

type C = { x: number; y: number; r: number };
type Body = {
  el: HTMLElement; shape: RainShape; local: C[]; com: [number, number];
  x: number; y: number; a: number; vx: number; vy: number; w: number;
  im: number; ii: number; R: number; world: C[];
};

export function shapeRain(stage: HTMLElement, shapes: RainShape[], o: RainOpts = {}) {
  const G = o.gravity ?? 1400, E = o.bounce ?? 0.1, MU = o.friction ?? 0.35, KICK = o.kick ?? 900;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, raf = 0, last = 0, calm = 0, running = false, seen = false, dropped = false;
  const bodies: Body[] = shapes.map((shape) => ({
    el: shape.el, shape, local: [], com: [0, 0], x: 0, y: 0, a: 0, vx: 0, vy: 0, w: 0, im: 0, ii: 0, R: 0, world: [],
  }));

  const measure = () => {
    W = stage.clientWidth; H = stage.clientHeight;
    bodies.forEach((b) => {
      const s = b.el.offsetWidth / b.shape.vb[0];
      const cs = b.shape.circles.map(([x, y, r]) => ({ x: x * s, y: y * s, r: r * s }));
      let m = 0, cx = 0, cy = 0;
      cs.forEach((c) => { const mi = c.r * c.r; m += mi; cx += c.x * mi; cy += c.y * mi; });
      cx /= m; cy /= m;
      let I = 0, R = 0;
      b.local = cs.map((c) => {
        const x = c.x - cx, y = c.y - cy, mi = c.r * c.r;
        I += mi * (c.r * c.r / 2 + x * x + y * y);
        R = Math.max(R, Math.hypot(x, y) + c.r);
        return { x, y, r: c.r };
      });
      b.com = [cx, cy]; b.im = 1 / m; b.ii = 1 / I; b.R = R;
      b.world = b.local.map((c) => ({ ...c }));
      b.el.style.position = "absolute"; b.el.style.left = "0"; b.el.style.top = "0";
      b.el.style.transformOrigin = `${cx}px ${cy}px`;
    });
  };

  const draw = () => bodies.forEach((b) => {
    b.el.style.transform = `translate3d(${(b.x - b.com[0]).toFixed(1)}px,${(b.y - b.com[1]).toFixed(1)}px,0) rotate(${(b.a * 57.2958).toFixed(2)}deg)`;
  });

  const place = (b: Body) => {
    const c = Math.cos(b.a), s = Math.sin(b.a);
    b.local.forEach((l, i) => { const w = b.world[i]; w.x = b.x + l.x * c - l.y * s; w.y = b.y + l.x * s + l.y * c; });
  };

  // impulse between body a (or a static wall when null) and body b at contact point (px, py), normal n from a to b
  const resolve = (a: Body | null, b: Body, px: number, py: number, nx: number, ny: number, depth: number) => {
    const ima = a ? a.im : 0, iia = a ? a.ii : 0;
    const rax = a ? px - a.x : 0, ray = a ? py - a.y : 0, rbx = px - b.x, rby = py - b.y;
    // positional correction
    const corr = Math.max(depth - 0.3, 0) * 0.5 / (ima + b.im);
    if (a) { a.x -= nx * corr * ima; a.y -= ny * corr * ima; }
    b.x += nx * corr * b.im; b.y += ny * corr * b.im;
    const vax = a ? a.vx - a.w * ray : 0, vay = a ? a.vy + a.w * rax : 0;
    const vbx = b.vx - b.w * rby, vby = b.vy + b.w * rbx;
    const rvx = vbx - vax, rvy = vby - vay, vn = rvx * nx + rvy * ny;
    if (vn > 0) return;
    const ran = rax * ny - ray * nx, rbn = rbx * ny - rby * nx;
    const k = ima + b.im + ran * ran * iia + rbn * rbn * b.ii;
    const j = (-(1 + (Math.abs(vn) < 40 ? 0 : E)) * vn) / k;
    const apply = (ix: number, iy: number) => {
      if (a) { a.vx -= ix * ima; a.vy -= iy * ima; a.w -= (rax * iy - ray * ix) * iia; }
      b.vx += ix * b.im; b.vy += iy * b.im; b.w += (rbx * iy - rby * ix) * b.ii;
    };
    apply(nx * j, ny * j);
    // friction along the tangent
    let tx = rvx - vn * nx, ty = rvy - vn * ny; const tl = Math.hypot(tx, ty);
    if (tl < 1e-6) return;
    tx /= tl; ty /= tl;
    const rat = rax * ty - ray * tx, rbt = rbx * ty - rby * tx;
    const kt = ima + b.im + rat * rat * iia + rbt * rbt * b.ii;
    let jt = -(rvx * tx + rvy * ty) / kt;
    jt = Math.max(-MU * j, Math.min(MU * j, jt));
    apply(tx * jt, ty * jt);
  };

  const step = (dt: number) => {
    for (const b of bodies) {
      b.vy += G * dt; b.vx *= 0.999; b.vy *= 0.999; b.w *= 0.996;
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt;
      place(b);
    }
    for (let it = 0; it < 2; it++) {
      for (const b of bodies) {
        for (const c of b.world) {
          if (c.y + c.r > H) { resolve(null, b, c.x, H, 0, -1, c.y + c.r - H); place(b); }
          if (c.x - c.r < 0) { resolve(null, b, 0, c.y, 1, 0, c.r - c.x); place(b); }
          if (c.x + c.r > W) { resolve(null, b, W, c.y, -1, 0, c.x + c.r - W); place(b); }
        }
      }
      for (let i = 0; i < bodies.length; i++) for (let k = i + 1; k < bodies.length; k++) {
        const p = bodies[i], q = bodies[k];
        if (Math.hypot(q.x - p.x, q.y - p.y) > p.R + q.R) continue;
        for (const ca of p.world) for (const cb of q.world) {
          const dx = cb.x - ca.x, dy = cb.y - ca.y, m = ca.r + cb.r, d2 = dx * dx + dy * dy;
          if (d2 >= m * m) continue;
          const d = Math.sqrt(d2) || 0.01, nx = dx / d, ny = dy / d, depth = m - d;
          resolve(p, q, ca.x + nx * (ca.r - depth / 2), ca.y + ny * (ca.r - depth / 2), nx, ny, depth);
          place(p); place(q);
        }
      }
    }
  };

  const loop = (t: number) => {
    const dt = Math.min(0.033, (t - (last || t)) / 1000); last = t;
    const n = 8;
    for (let i = 0; i < n; i++) step(dt / n);
    draw();
    const e = bodies.reduce((s, b) => s + Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.w) * b.R, 0);
    calm = e < 12 * bodies.length ? calm + dt : 0;
    if (calm > 1.2) { running = false; return; }
    raf = requestAnimationFrame(loop);
  };
  const start = () => { if (running) return; running = true; last = 0; calm = 0; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  const rest = () => {
    let x = 0;
    const total = bodies.reduce((s, b) => s + b.el.offsetWidth, 0), gap = Math.max(0, (W - total) / (bodies.length + 1));
    bodies.forEach((b) => {
      const h = b.el.offsetHeight;
      x += gap; b.a = 0; b.x = x + b.com[0]; b.y = H - h + b.com[1]; x += b.el.offsetWidth;
    });
    draw();
  };

  const drop = () => {
    dropped = true;
    measure();
    if (RM) { rest(); return; }
    let top = 0;
    bodies.forEach((b) => {
      top += b.R * 2 + 10;
      b.x = b.R + Math.random() * Math.max(1, W - 2 * b.R);
      b.y = -top; b.a = (Math.random() - 0.5) * Math.PI; b.vx = 0; b.vy = KICK; b.w = 0;
    });
    draw();
    start();
  };

  measure();
  if (RM) rest(); else bodies.forEach((b) => { b.y = -2 * b.R - H; b.x = W / 2; }), draw();

  let io: IntersectionObserver | null = null;
  if (o.autoDrop !== false) {
    io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !seen) {
        seen = true;
        // enter from above (scrolling down) re-drops; a stage already on screen at load drops too
        if (en.boundingClientRect.top > 0 || !dropped) drop();
      } else if (!en.isIntersecting) {
        seen = false;
        if (en.boundingClientRect.top > 0) stop();
      }
    }, { threshold: 0 });
    io.observe(stage);
  }

  let rw = innerWidth, rt = 0;
  const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => { if (innerWidth === rw) return; rw = innerWidth; measure(); if (RM) rest(); else drop(); }, 250); };
  addEventListener("resize", onResize);

  return {
    drop,
    kill() { stop(); io?.disconnect(); removeEventListener("resize", onResize); clearTimeout(rt); bodies.forEach((b) => { b.el.style.transform = ""; }); },
  };
}

/* helper: circles along a polyline of points (for letters drawn as thick strokes) */
export function strokeCircles(pts: [number, number][], r: number, spacing = r * 0.8): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L / spacing));
    for (let k = 0; k < n; k++) out.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n, r]);
  }
  const [lx, ly] = pts[pts.length - 1];
  out.push([lx, ly, r]);
  return out;
}
