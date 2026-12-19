/* Pattern: mosaic-pan (see PATTERNS.md). No dependencies.
   A dark hero behind a photo mosaic that is larger than the hero: the grid drifts against the pointer
   (the pointer's position over the hero, -.5..+.5, times the grid's overflow, chased by a per-frame lerp
   of .05), and every `every` ms `count` random tiles (never the ones swapped last time) fade out over
   `fade` ms, take a photo from `pool` that is not on screen, and fade back in. Pauses while the hero is
   off screen or `paused()` returns true (an open menu). Reduced motion or coarse pointers: no pan;
   reduced motion: no swaps either.

   Markup: area (overflow hidden) > grid (absolutely centred, larger than area) > tiles > img.
   The grid is written as translate(calc(-50% - Xpx), calc(-50% - Ypx)), so centre it with the same
   transform in CSS.

   const kill = mosaicPan(hero, grid, [...grid.querySelectorAll("img")], { pool: urls, every: 1200 }); */

export type MosaicPanOpts = {
  pool?: string[];
  lerp?: number;
  every?: number;
  count?: number;
  fade?: number;
  pan?: boolean;
  reduced?: boolean;
  paused?: () => boolean;
};

export function mosaicPan(area: HTMLElement, grid: HTMLElement, imgs: HTMLImageElement[], o: MosaicPanOpts = {}) {
  const k = o.lerp ?? 0.05, every = o.every ?? 1200, count = o.count ?? 3, fade = o.fade ?? 400;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pan = (o.pan ?? true) && fine && !o.reduced;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, visible = true, last = performance.now();
  const timers: number[] = [];

  const write = () => { grid.style.transform = `translate(calc(-50% - ${cx.toFixed(2)}px), calc(-50% - ${cy.toFixed(2)}px))`; };
  const loop = (t: number) => {
    const dt = Math.min(64, t - last); last = t;
    const f = 1 - Math.pow(1 - k, dt / 16.67);
    cx += (tx - cx) * f; cy += (ty - cy) * f;
    write();
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.05 ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const move = (e: MouseEvent) => {
    if (!visible || o.paused?.()) return;
    const a = area.getBoundingClientRect();
    if (e.clientX < a.left || e.clientX > a.right || e.clientY < a.top || e.clientY > a.bottom) return;
    const g = grid.getBoundingClientRect();
    const rx = Math.max(-0.5, Math.min(0.5, (e.clientX - a.left) / a.width - 0.5));
    const ry = Math.max(-0.5, Math.min(0.5, (e.clientY - a.top) / a.height - 0.5));
    tx = rx * (g.width - a.width); ty = ry * (g.height - a.height);
    kick();
  };
  if (pan) document.addEventListener("mousemove", move);

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(area);

  // tile swaps
  const pool = o.pool ?? [];
  let lastPicked: number[] = [];
  let iv = 0;
  if (!o.reduced && pool.length > imgs.length) {
    iv = window.setInterval(() => {
      if (!visible || document.hidden || o.paused?.()) return;
      const all = imgs.map((_, i) => i);
      let free = all.filter((i) => !lastPicked.includes(i));
      if (free.length < count) free = all;
      const pick = free.sort(() => 0.5 - Math.random()).slice(0, Math.min(count, imgs.length));
      lastPicked = pick;
      pick.forEach((i) => { imgs[i].style.transition = `opacity ${fade / 1000}s ease`; imgs[i].style.opacity = "0"; });
      timers.push(window.setTimeout(() => {
        const shown = imgs.map((im) => im.dataset.path || im.getAttribute("src") || "");
        pick.forEach((i) => {
          const im = imgs[i], cur = im.dataset.path || im.getAttribute("src") || "";
          let cand = pool.filter((p) => !shown.includes(p));
          if (!cand.length) cand = pool.filter((p) => p !== cur);
          if (cand.length) {
            const next = cand[Math.floor(Math.random() * cand.length)];
            const done = () => { im.style.opacity = "1"; im.removeEventListener("load", done); };
            im.addEventListener("load", done);
            im.src = next; im.dataset.path = next;
            shown.splice(shown.indexOf(cur), 1, next);
            if (im.complete) done();
          } else im.style.opacity = "1";
        });
      }, fade));
    }, every);
  }

  return () => {
    cancelAnimationFrame(raf);
    if (pan) document.removeEventListener("mousemove", move);
    io.disconnect();
    clearInterval(iv);
    timers.forEach((t) => clearTimeout(t));
  };
}
