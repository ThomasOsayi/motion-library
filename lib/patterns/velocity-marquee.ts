/* Pattern: velocity-marquee (see PATTERNS.md). No dependencies.
   Two rows of logo cells (each row's content repeated twice) drift in opposite directions forever and speed up
   with scroll velocity: speed in px per ms = base + min(cap, v * gain), where v is the scroll speed in px per ms
   smoothed with a 0.12 lerp each frame (indisea.com: base .028, gain .16, cap .5). Hovering a cell dims every
   other cell to .3 and shows that cell's caption (pass `dim: true` and mark captions with [data-cap]).

   const kill = velocityMarquee([rowA, rowB], { dim: true });

   Reduced motion: rows stand still. */

export type MarqueeOpts = { base?: number; gain?: number; cap?: number; dim?: boolean; cell?: string; reduced?: boolean };

export function velocityMarquee(rows: HTMLElement[], o: MarqueeOpts = {}) {
  const base = o.base ?? 0.028, gain = o.gain ?? 0.16, cap = o.cap ?? 0.5;
  const off = rows.map((r, i) => (i % 2 ? -r.scrollWidth / 2 : 0));
  let lastT = performance.now(), lastY = scrollY, v = 0, raf = 0;
  const cells = rows.flatMap((r) => Array.from(r.querySelectorAll<HTMLElement>(o.cell ?? "[data-cell]")));
  const offs: (() => void)[] = [];
  if (o.dim) cells.forEach((c) => {
    const cap = c.querySelector<HTMLElement>("[data-cap]");
    const on = () => { cells.forEach((x) => (x.style.opacity = x === c ? "1" : "0.3")); if (cap) cap.style.opacity = "1"; };
    const off2 = () => { cells.forEach((x) => (x.style.opacity = "1")); if (cap) cap.style.opacity = "0"; };
    c.addEventListener("mouseenter", on); c.addEventListener("mouseleave", off2);
    offs.push(() => { c.removeEventListener("mouseenter", on); c.removeEventListener("mouseleave", off2); });
  });
  const tick = (t: number) => {
    const dt = Math.min(60, t - lastT); lastT = t;
    const y = scrollY;
    v += (Math.abs(y - lastY) / Math.max(1, dt) - v) * 0.12; lastY = y;
    const s = (base + Math.min(cap, v * gain)) * dt;
    rows.forEach((r, i) => {
      const half = r.scrollWidth / 2;
      if (i % 2 === 0) { off[i] -= s; if (off[i] <= -half) off[i] += half; }
      else { off[i] += s; if (off[i] >= 0) off[i] -= half; }
      r.style.transform = `translate3d(${off[i]}px,0,0)`;
    });
    raf = requestAnimationFrame(tick);
  };
  if (!o.reduced) raf = requestAnimationFrame(tick);
  else rows.forEach((r, i) => (r.style.transform = `translate3d(${off[i]}px,0,0)`));
  return () => { cancelAnimationFrame(raf); offs.forEach((f) => f()); };
}
