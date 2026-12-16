/* Pattern: chevron-line-grid (see PATTERNS.md). Canvas 2D, no deps.
   A field of thin vertical zigzag lines (chevrons) drawn on a canvas that fills its parent, like engraved
   topographic hatching. Near the pointer the vertices are pushed sideways with a smooth falloff and ease back
   (lerp .08), so the lines bend around the cursor. Redraws only while something is moving; DPR capped at 2;
   static on touch screens and with reduced motion.

   const kill = chevronGrid(canvas, { color: "rgba(206,31,26,.7)", gap: 34, seg: 46, amp: 9 }); */
export function chevronGrid(
  canvas: HTMLCanvasElement,
  o: { color?: string; gap?: number; seg?: number; amp?: number; radius?: number; push?: number; width?: number; tilt?: number } = {},
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const gap = o.gap ?? 34, seg = o.seg ?? 46, amp = o.amp ?? 9, R = o.radius ?? 180, push = o.push ?? 26, lw = o.width ?? 1;
  const tilt = o.tilt ?? 0.18; // lines lean a little, like the reference
  const live = matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, dpr = 1, raf = 0, mx = -9999, my = -9999, tx = -9999, ty = -9999, vis = true;
  const size = () => {
    const r = canvas.parentElement!.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    draw();
  };
  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = o.color ?? "rgba(206,31,26,.7)";
    ctx.lineWidth = lw;
    ctx.beginPath();
    const cols = Math.ceil((w + h * tilt) / gap) + 2;
    const rows = Math.ceil(h / seg) + 2;
    for (let c = -2; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const y = r * seg - seg;
        let x = c * gap - y * tilt + (r % 2 ? amp : -amp);
        const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
        if (d < R) { const f = (1 - d / R) ** 2; x += (dx >= 0 ? 1 : -1) * f * push; }
        if (r === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  };
  const loop = () => {
    raf = 0;
    mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;
    draw();
    if (vis && (Math.abs(tx - mx) > 0.5 || Math.abs(ty - my) > 0.5)) raf = requestAnimationFrame(loop);
  };
  const move = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    tx = e.clientX - r.left; ty = e.clientY - r.top;
    if (mx < -9000) { mx = tx; my = ty; }
    if (!raf && vis) raf = requestAnimationFrame(loop);
  };
  const ro = new ResizeObserver(size); ro.observe(canvas.parentElement!);
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(canvas);
  if (live) addEventListener("pointermove", move, { passive: true });
  size();
  return () => { ro.disconnect(); io.disconnect(); removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
}
