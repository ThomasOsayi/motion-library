/* Pattern: footer-letter-drop (see PATTERNS.md). No dependencies.
   A giant footer wordmark that comes apart: on the first hover (fine pointers) or 1s after it is 60% in
   view (touch), every letter becomes a rotated box body and drops with gravity, bounce, friction and spin.
   Desktop floor is stepped: letters over the left part (splitAt of the width) land on top of the footer
   menus, the rest fall past a wall down to the bottom of the footer. Phones get one floor above the menus.
   The pointer kicks letters it moves through (its velocity plus spin from the offset); on touch a letter
   can be grabbed and dragged. Own impulse solver (corner contacts against floors and walls, corner and
   edge-midpoint contacts between letters), DOM transforms only, stops while the footer is off screen.
   Reduced motion: nothing happens, the wordmark stays whole.

   const drop = letterDrop({ word, footer, menus });   drop.kill();
   word: the element holding the wordmark text (one text node, uppercase is fine).
   footer: the box the letters may fall to the bottom of. menus: the element the left floor sits on. */

export type LetterDropOpts = {
  word: HTMLElement; footer: HTMLElement; menus: HTMLElement;
  splitAt?: number; mobileBreakpoint?: number; gravity?: number; restitution?: number;
  friction?: number; air?: number; maxSpeed?: number; pushWidth?: number; pushTransfer?: number; pushSpin?: number;
};

type Body = { el: HTMLSpanElement; w: number; h: number; m: number; I: number; x: number; y: number; a: number; vx: number; vy: number; va: number; x0: number; y0: number; held: boolean };
type Floor = { y: number; x1: number; x2: number; e: number };
type Wall = { x: number; y1: number; y2: number; e: number; side: -1 | 1 };

export function letterDrop(o: LetterDropOpts) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const G = o.gravity ?? 0.22, E = o.restitution ?? 0.65, MU = o.friction ?? 0.1, AIR = o.air ?? 0.003, VMAX = o.maxSpeed ?? 30;
  const PW = o.pushWidth ?? 24, PT = o.pushTransfer ?? 0.6, PS = o.pushSpin ?? 0.5, BP = o.mobileBreakpoint ?? 800;
  let bodies: Body[] = [], floors: Floor[] = [], walls: Wall[] = [], ceiling = -1e9;
  let raf = 0, visible = true, started = false, killed = false, last = 0;
  let px = -9999, py = -9999, pvx = 0, pvy = 0, lastPx = -9999, lastPy = -9999;
  let grab: Body | null = null, gx = 0, gy = 0;
  const box = document.createElement("div");
  const cleanups: (() => void)[] = [];

  const split = () => {
    // measure each letter's ink box (canvas metrics) so bodies hug the glyph, not the line box
    const text = o.word.textContent ?? "";
    o.word.textContent = "";
    const spans = [...text].map((ch) => { const s = document.createElement("span"); s.textContent = ch; s.style.display = "inline-block"; if (ch === " ") s.style.width = "0.25em"; o.word.appendChild(s); return s; });
    const ctx = document.createElement("canvas").getContext("2d")!;
    const cs = getComputedStyle(o.word);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const wr = o.word.getBoundingClientRect();
    const probe = document.createElement("i"); probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
    const items = spans.map((s) => {
      const r = s.getBoundingClientRect();
      s.appendChild(probe); const base = probe.getBoundingClientRect().top; probe.remove();
      const ch = s.textContent ?? "";
      const mt = ctx.measureText(ch);
      const w = mt.actualBoundingBoxLeft + mt.actualBoundingBoxRight, h = mt.actualBoundingBoxAscent + mt.actualBoundingBoxDescent;
      const ink = w > 1 && h > 1 ? { l: r.left - mt.actualBoundingBoxLeft, t: base - mt.actualBoundingBoxAscent, w, h } : { l: r.left, t: r.top, w: r.width, h: r.height };
      return { ch, left: r.left - wr.left, top: r.top - wr.top, ink: { l: ink.l - wr.left, t: ink.t - wr.top, w: ink.w, h: ink.h } };
    });
    o.word.textContent = "";
    box.style.cssText = "position:relative;height:0;overflow:visible;user-select:none;-webkit-user-select:none";
    o.word.appendChild(box);
    bodies = [];
    items.forEach((it) => {
      if (it.ch.trim() === "" || it.ch === "-" || it.ch === ".") return;
      const el = document.createElement("span");
      el.textContent = it.ch;
      el.style.cssText = `position:absolute;left:0;top:0;will-change:transform;transform-origin:${it.ink.l + it.ink.w / 2 - it.left}px ${it.ink.t + it.ink.h / 2 - it.top}px;transform:translate(${it.left}px,${it.top}px)`;
      box.appendChild(el);
      const cx = it.ink.l + it.ink.w / 2, cy = it.ink.t + it.ink.h / 2, m = it.ink.w * it.ink.h;
      bodies.push({ el, w: it.ink.w, h: it.ink.h, m, I: (m * (it.ink.w ** 2 + it.ink.h ** 2)) / 12, x: cx, y: cy, a: 0, vx: 0, vy: 0, va: 0, x0: cx - it.left, y0: cy - it.top, held: false });
    });
  };

  const colliders = () => {
    const b = box.getBoundingClientRect(), mr = o.menus.getBoundingClientRect(), fr = o.footer.getBoundingClientRect();
    const top = mr.top - b.top, bottom = fr.bottom - b.top - 10, L = -b.left, R = innerWidth - b.left, W = R - L;
    floors = []; walls = [];
    if (innerWidth <= BP) floors.push({ y: top, x1: L - 50, x2: R + 50, e: 0.9 });
    else {
      const s = L + (o.splitAt ?? 0.35) * W;
      floors.push({ y: top, x1: L - 25, x2: s, e: 0.9 }, { y: bottom, x1: s, x2: R + 25, e: 0.9 });
      walls.push({ x: s, y1: top, y2: bottom, e: 0.5, side: 1 });
    }
    walls.push({ x: L, y1: -1e9, y2: 1e9, e: 0.5, side: 1 }, { x: R, y1: -1e9, y2: 1e9, e: 0.5, side: -1 });
    ceiling = Math.min(...bodies.map((q) => q.y - q.h / 2)) - 40;
  };

  const impulse = (q: Body, rx: number, ry: number, nx: number, ny: number, e: number) => {
    // rigid body contact impulse at offset (rx, ry) along normal n, plus Coulomb friction
    const vcx = q.vx - q.va * ry, vcy = q.vy + q.va * rx, vn = vcx * nx + vcy * ny;
    if (vn >= 0) return;
    const rn = rx * ny - ry * nx, k = 1 / q.m + (rn * rn) / q.I, j = (-(1 + e) * vn) / k;
    q.vx += (j * nx) / q.m; q.vy += (j * ny) / q.m; q.va += (rn * j) / q.I;
    const tx = -ny, ty = nx, vt = vcx * tx + vcy * ty, rt = rx * ty - ry * tx, kt = 1 / q.m + (rt * rt) / q.I;
    let jt = -vt / kt; const lim = MU * j; jt = Math.max(-lim, Math.min(lim, jt));
    q.vx += (jt * tx) / q.m; q.vy += (jt * ty) / q.m; q.va += (rt * jt) / q.I;
  };

  const step = (): void => {
    for (const q of bodies) {
      if (q.held) { q.vx = (gx - q.x) * 0.1; q.vy = (gy - q.y) * 0.1; q.va *= 0.9; }
      else { q.vy += G; q.vx *= 1 - AIR; q.vy *= 1 - AIR; q.va *= 1 - AIR * 2; }
      const sp = Math.hypot(q.vx, q.vy); if (sp > VMAX) { q.vx *= VMAX / sp; q.vy *= VMAX / sp; }
      q.x += q.vx; q.y += q.vy; q.a += q.va;
      const c = Math.cos(q.a), s = Math.sin(q.a);
      for (const [lx, ly] of [[-q.w / 2, -q.h / 2], [q.w / 2, -q.h / 2], [q.w / 2, q.h / 2], [-q.w / 2, q.h / 2]]) {
        const rx = lx * c - ly * s, ry = lx * s + ly * c, X = q.x + rx, Y = q.y + ry;
        for (const f of floors) if (X > f.x1 && X < f.x2 && Y > f.y && q.y < f.y) { q.y -= Y - f.y; impulse(q, rx, ry, 0, -1, f.e > 0.8 ? E : f.e); }
        if (Y < ceiling) { q.y += ceiling - Y; impulse(q, rx, ry, 0, 1, 0.5); }
        for (const w of walls) {
          if (Y < w.y1 || Y > w.y2) continue;
          if (w.side === 1 && X < w.x && q.x > w.x) { q.x += w.x - X; impulse(q, rx, ry, 1, 0, w.e); }
          if (w.side === -1 && X > w.x && q.x < w.x) { q.x -= X - w.x; impulse(q, rx, ry, -1, 0, w.e); }
        }
      }
    }
    // letter against letter: every corner of one box that sits inside the other is pushed out of the
    // nearest face, with a two-body impulse at that corner (so stacked letters tip and spin)
    for (let it = 0; it < 2; it++) for (let i = 0; i < bodies.length; i++) for (let j = 0; j < bodies.length; j++) {
      if (i !== j) cornersInto(bodies[i], bodies[j]);
    }
  };

  const cornersInto = (A: Body, B: Body) => {
    const dx0 = B.x - A.x, dy0 = B.y - A.y, reach = (A.w + A.h + B.w + B.h) / 2;
    if (dx0 * dx0 + dy0 * dy0 > reach * reach) return;
    const ca = Math.cos(A.a), sa = Math.sin(A.a), cb = Math.cos(B.a), sb = Math.sin(B.a);
    // corners plus edge midpoints, so two boxes meeting edge to edge (same height, side by side) still touch
    for (const [lx, ly] of [[-A.w / 2, -A.h / 2], [A.w / 2, -A.h / 2], [A.w / 2, A.h / 2], [-A.w / 2, A.h / 2], [0, -A.h / 2], [A.w / 2, 0], [0, A.h / 2], [-A.w / 2, 0]]) {
      const X = A.x + lx * ca - ly * sa, Y = A.y + lx * sa + ly * ca;
      const rx = X - B.x, ry = Y - B.y, bx = rx * cb + ry * sb, by = -rx * sb + ry * cb;
      const px = B.w / 2 - Math.abs(bx), py = B.h / 2 - Math.abs(by);
      if (px <= 0 || py <= 0) continue;
      // outward normal of B's nearest face, in world space
      let nx: number, ny: number, pen: number;
      if (px < py) { const sg = Math.sign(bx) || 1; nx = sg * cb; ny = sg * sb; pen = px; }
      else { const sg = Math.sign(by) || 1; nx = -sg * sb; ny = sg * cb; pen = py; }
      const ta = 1 / A.m, tb = 1 / B.m, k = ta / (ta + tb);
      A.x += nx * pen * k; A.y += ny * pen * k; B.x -= nx * pen * (1 - k); B.y -= ny * pen * (1 - k);
      const rax = X - A.x, ray = Y - A.y, rbx = X - B.x, rby = Y - B.y;
      const vax = A.vx - A.va * ray, vay = A.vy + A.va * rax, vbx = B.vx - B.va * rby, vby = B.vy + B.va * rbx;
      const vn = (vax - vbx) * nx + (vay - vby) * ny;
      if (vn >= 0) continue;
      const ran = rax * ny - ray * nx, rbn = rbx * ny - rby * nx;
      const j = (-(1 + E * 0.4) * vn) / (ta + tb + (ran * ran) / A.I + (rbn * rbn) / B.I);
      A.vx += nx * j * ta; A.vy += ny * j * ta; A.va += (ran * j) / A.I;
      B.vx -= nx * j * tb; B.vy -= ny * j * tb; B.va -= (rbn * j) / B.I;
      // a little tangential friction
      const tx = -ny, ty = nx, vt = (vax - vbx) * tx + (vay - vby) * ty, jt = Math.max(-MU * j, Math.min(MU * j, -vt / (ta + tb)));
      A.vx += tx * jt * ta; A.vy += ty * jt * ta; B.vx -= tx * jt * tb; B.vy -= ty * jt * tb;
    }
  };

  const kick = () => {
    if (px < -9000) return;
    for (const q of bodies) {
      const c = Math.cos(-q.a), s = Math.sin(-q.a), dx = px - q.x, dy = py - q.y;
      const lx = dx * c - dy * s, ly = dx * s + dy * c;
      if (Math.abs(lx) > q.w / 2 + PW || Math.abs(ly) > q.h / 2 + PW) continue;
      q.vx += pvx * PT; q.vy += pvy * PT;
      q.va += ((dx * pvy - dy * pvx) / (q.w * q.w + q.h * q.h)) * PS;
    }
  };

  const draw = () => bodies.forEach((q) => { q.el.style.transform = `translate(${(q.x - q.x0).toFixed(1)}px,${(q.y - q.y0).toFixed(1)}px) rotate(${q.a.toFixed(4)}rad)`; });

  const tick = (t: number) => {
    const n = Math.max(1, Math.min(3, Math.round((t - last) / 16.67))); last = t;
    if (px > -9000) { pvx = lastPx > -9000 ? px - lastPx : 0; pvy = lastPy > -9000 ? py - lastPy : 0; }
    lastPx = px; lastPy = py;
    for (let i = 0; i < n; i++) { kick(); step(); pvx = pvy = 0; }
    draw();
    if (visible && !killed) raf = requestAnimationFrame(tick);
  };

  const local = (cx: number, cy: number) => { const b = box.getBoundingClientRect(); return [cx - b.left, cy - b.top]; };

  const start = () => {
    if (started || killed) return;
    started = true;
    split(); colliders();
    const b = box.getBoundingClientRect(), mid = innerWidth / 2 - b.left;
    bodies.forEach((q) => { q.vx = 0.02 * (mid - q.x) + 4 * (Math.random() - 0.5); q.vy = 3 * (Math.random() - 0.5); q.va = 0.3 * (Math.random() - 0.5) * 0.1; });
    const onMove = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; [px, py] = local(e.clientX, e.clientY); };
    const onLeave = () => { px = py = lastPx = lastPy = -9999; };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const [x, y] = local(e.clientX, e.clientY);
      let best: Body | null = null, bd = 60;
      for (const q of bodies) { const d = Math.hypot(q.x - x, q.y - y) - Math.min(q.w, q.h) / 2; if (d < bd) { bd = d; best = q; } }
      if (best) { grab = best; best.held = true; gx = x; gy = y; }
    };
    const onDrag = (e: PointerEvent) => { if (!grab) return; [gx, gy] = local(e.clientX, e.clientY); };
    const onUp = () => { if (grab) grab.held = false; grab = null; };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    box.addEventListener("pointerdown", onDown);
    o.footer.addEventListener("pointerdown", onDown);
    document.addEventListener("pointermove", onDrag, { passive: true });
    document.addEventListener("pointerup", onUp);
    const onResize = () => colliders();
    addEventListener("resize", onResize);
    cleanups.push(() => {
      document.removeEventListener("pointermove", onMove); document.documentElement.removeEventListener("pointerleave", onLeave);
      o.footer.removeEventListener("pointerdown", onDown); document.removeEventListener("pointermove", onDrag);
      document.removeEventListener("pointerup", onUp); removeEventListener("resize", onResize);
    });
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };

  if (!RM) {
    const vis = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && started && !killed) { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    vis.observe(o.footer);
    cleanups.push(() => vis.disconnect());
    if (matchMedia("(hover: hover)").matches) {
      const onEnter = () => start();
      o.word.addEventListener("mouseenter", onEnter, { once: true });
      cleanups.push(() => o.word.removeEventListener("mouseenter", onEnter));
    } else {
      let timer = 0;
      const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io.disconnect(); timer = window.setTimeout(start, 1000); } }, { threshold: 0.6 });
      io.observe(o.word);
      cleanups.push(() => { io.disconnect(); clearTimeout(timer); });
    }
  }

  return {
    start,
    kill() { killed = true; cancelAnimationFrame(raf); cleanups.forEach((f) => f()); },
  };
}
