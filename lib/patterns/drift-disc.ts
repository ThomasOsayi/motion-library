/* Pattern: drift-disc (see PATTERNS.md). No dependencies.
   A round CTA badge that drifts after the pointer across a whole area with very heavy smoothing (like a
   Webflow MOUSE_MOVE interaction at smoothing 98): the pointer's position over the area maps to an x / y
   offset range in % of the disc's own size, approached by a per-frame lerp; it rests at `rest` (0..1) when
   the pointer leaves. Hovering the disc turns it from `tilt` to `hoverTilt` (CSS transition on --dd-rot).
   Write the transform yourself from --dd-x / --dd-y / --dd-rot, e.g.
   transform: translate(var(--dd-x), var(--dd-y)) rotate(var(--dd-rot));  transition: --dd-rot via a wrapper.

   const kill = driftDisc(area, disc, { x: [-80, 80], y: [-120, 90], smoothing: .98, tilt: 15, hoverTilt: 8 }); */

export type DriftOpts = { x?: [number, number]; y?: [number, number]; smoothing?: number; rest?: [number, number]; tilt?: number; hoverTilt?: number; reduced?: boolean };

export function driftDisc(area: HTMLElement, disc: HTMLElement, o: DriftOpts = {}) {
  const [x0, x1] = o.x ?? [-80, 80], [y0, y1] = o.y ?? [-120, 90];
  const rest = o.rest ?? [0.4, 0.5];
  const k = 1 - (o.smoothing ?? 0.98);
  let tx = rest[0], ty = rest[1], cx = tx, cy = ty, raf = 0, last = performance.now();
  const tilt = o.tilt ?? 15, hov = o.hoverTilt ?? 8;
  disc.style.setProperty("--dd-rot", `${tilt}deg`);
  const write = () => {
    disc.style.setProperty("--dd-x", `${(x0 + (x1 - x0) * cx).toFixed(2)}%`);
    disc.style.setProperty("--dd-y", `${(y0 + (y1 - y0) * cy).toFixed(2)}%`);
  };
  write();
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (o.reduced || !fine) { disc.style.setProperty("--dd-x", "0%"); disc.style.setProperty("--dd-y", "0%"); return () => {}; }
  const loop = (t: number) => {
    const dt = Math.min(64, t - last); last = t;
    const f = 1 - Math.pow(1 - k, dt / 16.67);
    cx += (tx - cx) * f; cy += (ty - cy) * f;
    write();
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.0005 ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const move = (e: PointerEvent) => {
    const r = area.getBoundingClientRect();
    tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    kick();
  };
  const leave = () => { tx = rest[0]; ty = rest[1]; kick(); };
  const on = () => disc.style.setProperty("--dd-rot", `${hov}deg`);
  const off = () => disc.style.setProperty("--dd-rot", `${tilt}deg`);
  area.addEventListener("pointermove", move);
  area.addEventListener("pointerleave", leave);
  disc.addEventListener("pointerenter", on);
  disc.addEventListener("pointerleave", off);
  return () => {
    cancelAnimationFrame(raf);
    area.removeEventListener("pointermove", move); area.removeEventListener("pointerleave", leave);
    disc.removeEventListener("pointerenter", on); disc.removeEventListener("pointerleave", off);
  };
}
