/* Pattern: zoom-wall (see PATTERNS.md). No dependencies.
   An endless wall of photo tiles that you drag to pan and wheel (or pinch) to zoom, around a fixed wordmark.
   Tiles live on a repeating world grid (period X by Y); each frame every tile is wrapped to the copy nearest the
   screen centre, so the wall never ends in any direction:
     screen = centre + wrap(world - pan) * zoom          wrap(v) = ((v + P/2) mod P) - P/2
   zoom and pan ease toward their targets (k = 1 - exp(-dt * 9)); drag throws with inertia (velocity x .92 per frame).
   Wheel down zooms out, wheel up zooms in (zoom x exp(-deltaY x .0016), clamped to [min, max]).
   The intro flies every tile in from a scattered, shrunken position while the wall zooms from intro.from to the
   resting zoom (1.4s, expo-out per tile with up to .3s random delay). Reduced motion: no intro, no easing, no inertia.

   const wall = zoomWall(stage, tiles, { cols: 9, rows: 4, w: 150, h: 188, gx: 60, gy: 50, zoom: 2.3, min: 1, max: 3.4,
                                         onOpen: (i, rect) => ... });
   wall.pause(true) while a project is open; wall.kill() on unmount.
   tiles: absolutely positioned elements (left/top 0) in the stage, in grid order (column-major). */

export type ZoomWallOpts = {
  cols: number; rows: number; w: number; h: number; gx: number; gy: number;
  zoom?: number; min?: number; max?: number; unit?: () => number;
  stagger?: number; intro?: { from: number } | false;
  onOpen?: (index: number, rect: DOMRect, el: HTMLElement) => void;
};

export function zoomWall(stage: HTMLElement, tiles: HTMLElement[], o: ZoomWallOpts) {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const unit = o.unit ?? (() => (innerWidth < 700 ? 0.62 : 1));
  const PX = o.cols * (o.w + o.gx), PY = o.rows * (o.h + o.gy);
  const base = tiles.map((_, i) => {
    const c = Math.floor(i / o.rows), r = i % o.rows;
    const off = (c % 2 ? 0.5 : 0) * (o.h + o.gy) + ((c * 37) % 23) - 11;
    return { x: c * (o.w + o.gx) + o.w / 2, y: r * (o.h + o.gy) + off + o.h / 2 };
  });
  const rest = o.zoom ?? 2.3;
  const st = { zoom: rest, tz: rest, px: PX / 2, py: PY / 2, tx: PX / 2, ty: PY / 2, vx: 0, vy: 0 };
  // centre the wall on the middle tile column so the opening frame is composed
  const intro = tiles.map(() => ({ t: rm || o.intro === false ? 1 : 0, d: Math.random() * 0.3, dx: (Math.random() - 0.5) * 2, dy: (Math.random() - 0.5) * 2, s: 0.35 + Math.random() * 0.4 }));
  if (!rm && o.intro !== false) { st.zoom = o.intro?.from ?? 0.9; }
  let paused = false, raf = 0, last = performance.now(), t0 = 0;
  const wrap = (v: number, p: number) => ((((v + p / 2) % p) + p) % p) - p / 2;
  const ease = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const clamp = (z: number) => Math.min(o.max ?? 3.4, Math.max(o.min ?? 1, z));

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (paused) return;
    t0 += dt;
    const k = rm ? 1 : 1 - Math.exp(-dt * 9);
    if (!drag.on && !rm) { st.tx += st.vx; st.ty += st.vy; st.vx *= 0.92; st.vy *= 0.92; }
    st.zoom += (st.tz - st.zoom) * (t0 < 1.6 && !rm ? 1 - Math.exp(-dt * 3.2) : k);
    st.px += (st.tx - st.px) * k;
    st.py += (st.ty - st.py) * k;
    const z = st.zoom * unit(), cx = innerWidth / 2, cy = innerHeight / 2;
    for (let i = 0; i < tiles.length; i++) {
      const b = base[i], it = intro[i];
      if (it.t < 1) it.t = Math.min(1, Math.max(0, (t0 - it.d) / 1.4));
      const e = ease(it.t);
      const wx = wrap(b.x - st.px, PX), wy = wrap(b.y - st.py, PY);
      const sx = cx + wx * z + (1 - e) * it.dx * innerWidth * 0.3;
      const sy = cy + wy * z + (1 - e) * it.dy * innerHeight * 0.3;
      const sc = z * (it.s + (1 - it.s) * e);
      const el = tiles[i];
      el.style.transform = `translate3d(${(sx - (o.w * sc) / 2).toFixed(1)}px,${(sy - (o.h * sc) / 2).toFixed(1)}px,0) scale(${sc.toFixed(4)})`;
      el.style.opacity = e < 1 ? String(Math.min(1, 0.15 + e * 2.5)) : "";
    }
  };

  /* drag (mouse, pen, touch) with a click threshold, plus two-finger pinch */
  const drag = { on: false, x: 0, y: 0, moved: 0, id: -1, lx: 0, ly: 0 };
  const pts = new Map<number, { x: number; y: number }>();
  let pinch0 = 0, zoom0 = 0;
  const down = (e: PointerEvent) => {
    if (paused || e.button > 0) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = st.tz; return; }
    drag.on = true; drag.x = drag.lx = e.clientX; drag.y = drag.ly = e.clientY; drag.moved = 0; drag.id = e.pointerId;
    st.vx = st.vy = 0;
    stage.setPointerCapture(e.pointerId);
    stage.classList.add("is-dragging");
  };
  const move = (e: PointerEvent) => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && pinch0) { const [a, b] = [...pts.values()]; st.tz = clamp(zoom0 * (Math.hypot(a.x - b.x, a.y - b.y) / pinch0)); return; }
    if (!drag.on || e.pointerId !== drag.id) return;
    const z = st.zoom * unit();
    const dx = e.clientX - drag.lx, dy = e.clientY - drag.ly;
    drag.lx = e.clientX; drag.ly = e.clientY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    st.tx -= dx / z; st.ty -= dy / z;
    st.vx = -dx / z; st.vy = -dy / z;
  };
  const up = (e: PointerEvent) => {
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch0 = 0;
    if (!drag.on || e.pointerId !== drag.id) return;
    drag.on = false;
    stage.classList.remove("is-dragging");
    if (drag.moved < 6) {
      st.vx = st.vy = 0;
      const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-tile]") as HTMLElement | null;
      if (hit && o.onOpen) o.onOpen(+hit.dataset.tile!, hit.getBoundingClientRect(), hit);
    }
  };
  const wheel = (e: WheelEvent) => {
    if (paused) return;
    e.preventDefault();
    if (e.ctrlKey) { st.tz = clamp(st.tz * Math.exp(-e.deltaY * 0.01)); return; }
    st.tz = clamp(st.tz * Math.exp(-e.deltaY * 0.0016));
  };
  const key = (e: KeyboardEvent) => {
    if (paused) return;
    const z = st.zoom * unit(), step = 120 / z;
    if (e.key === "ArrowLeft") st.tx -= step; else if (e.key === "ArrowRight") st.tx += step;
    else if (e.key === "ArrowUp") st.ty -= step; else if (e.key === "ArrowDown") st.ty += step;
    else if (e.key === "+" || e.key === "=") st.tz = clamp(st.tz * 1.25); else if (e.key === "-") st.tz = clamp(st.tz / 1.25);
    else return;
    e.preventDefault();
  };
  stage.addEventListener("pointerdown", down);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerup", up);
  stage.addEventListener("pointercancel", up);
  stage.addEventListener("wheel", wheel, { passive: false });
  stage.addEventListener("keydown", key);
  raf = requestAnimationFrame(frame);

  return {
    state: st,
    pause(v: boolean) { paused = v; last = performance.now(); },
    zoomTo(z: number) { st.tz = clamp(z); },
    kill() {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", down); stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up); stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("wheel", wheel); stage.removeEventListener("keydown", key);
    },
  };
}
