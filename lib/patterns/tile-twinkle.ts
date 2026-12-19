/* Pattern: tile-twinkle (see PATTERNS.md). No dependencies.
   A field of small brand-shape tiles (groups in an SVG or plain elements) that never sits still: every
   `interval` ms a random 1 to `max` tiles dim to `dim` opacity and come back after `hold` ms, each through a
   `fade` ms opacity transition (liver.ca's pale logo patterns: every 250 ms, 1 to 5 groups, .25, 1 s).

   const kill = tileTwinkle(root.querySelectorAll(".pattern-group"), { interval: 250, max: 5, dim: 0.25, hold: 1000 });

   Reduced motion: does nothing. */

export type TwinkleOpts = { interval?: number; max?: number; dim?: number; hold?: number; fade?: number; reduced?: boolean };

export function tileTwinkle(list: ArrayLike<Element>, o: TwinkleOpts = {}) {
  const els = Array.from(list) as (HTMLElement | SVGElement)[];
  if (o.reduced || !els.length) return () => {};
  const max = o.max ?? 5, dim = o.dim ?? 0.25, hold = o.hold ?? 1000, fade = o.fade ?? 1000;
  els.forEach((el) => { el.style.transition = `opacity ${fade}ms ease`; });
  const timers = new Set<number>();
  const tick = () => {
    if (document.hidden) return;
    const n = Math.floor(Math.random() * max) + 1;
    const pick = new Set<number>();
    while (pick.size < Math.min(n, els.length)) pick.add(Math.floor(Math.random() * els.length));
    pick.forEach((i) => {
      els[i].style.opacity = String(dim);
      const t = window.setTimeout(() => { els[i].style.opacity = ""; timers.delete(t); }, hold);
      timers.add(t);
    });
  };
  const iv = window.setInterval(tick, o.interval ?? 250);
  return () => { clearInterval(iv); timers.forEach(clearTimeout); els.forEach((el) => { el.style.opacity = ""; }); };
}
