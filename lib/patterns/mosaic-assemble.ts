/*
  mosaic-assemble: a tile index that starts blown up (scale > 1, every tile thrown outward
  along its own direction vector) and is scrubbed by page scroll until the tiles lock into a
  gapless mosaic. Each tile can have a "ghost" twin carrying 1px edge lines that run far past
  the viewport: because the ghosts move with the tiles, their lines form the background grid,
  and the lines are counter-scaled so they stay 1px at any tile scale.

  No layout here: tiles are absolutely placed by CSS (their final rects), with a CSS
  transform-origin on the corner that faces the centre. This module only drives transforms.
*/
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** CSS-style cubic-bezier(x1, y1, x2, y2) as an easing function of t in [0, 1]. */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  if (x1 === y1 && x2 === y2) return (t: number) => t;
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 30; i++) {
      t = (lo + hi) / 2;
      const d = sx(t) - x;
      if (Math.abs(d) < 1e-6) break;
      if (d > 0) hi = t; else lo = t;
    }
    return sy(t);
  };
}

export type MosaicTile = {
  el: HTMLElement;
  /** Throw direction in units of `reach()`; e.g. [4, 2] starts the tile 4 reaches left and 2 up. */
  dir: [number, number];
  /** Optional twin box (same rect / origin) carrying grid lines; gets the same transform. */
  ghost?: HTMLElement;
};

export type MosaicOptions = {
  tiles: () => MosaicTile[];
  /** Scale at progress 0 (tiles end at 1). Default 2. */
  startScale?: number;
  /** One throw unit in px, measured before scaling. Default (max(vw, vh) - 90) / 2 / startScale. */
  reach?: () => number;
  /** Maps raw scroll progress to assembly progress. Default: a late, heavy curve. */
  ease?: (p: number) => number;
  /** Horizontal lines to keep 1px tall and vertical lines to keep 1px wide. */
  hLines?: HTMLElement[];
  vLines?: HTMLElement[];
  /** Scroll range; defaults to the whole document (0 to max scroll). */
  trigger?: Element;
  start?: string | number;
  end?: string | number;
  /** Called every update with the eased and raw progress. */
  onUpdate?: (eased: number, raw: number) => void;
  /** Ease the page to the end if scrolling stops within this many px of it (0 = off). Default 200. */
  snapEndPx?: number;
  /** Used for the end snap; pass a Lenis instance's scrollTo when Lenis drives scroll. */
  scrollTo?: (y: number) => void;
};

export function mosaicAssemble(o: MosaicOptions) {
  const S = o.startScale ?? 2;
  const ease = o.ease ?? cubicBezier(1, 0.25, 0.85, 1);
  const reach = o.reach ?? (() => (Math.max(innerWidth, innerHeight) - 90) / 2 / S);
  let tiles = o.tiles();
  let unit = reach();
  let last = -1;

  const apply = (raw: number) => {
    const e = ease(Math.min(1, Math.max(0, raw)));
    const s = S - (S - 1) * e;
    const k = 1 - e;
    for (const t of tiles) {
      // scale(s) translate(tx, ty) == translate(s*tx, s*ty) scale(s)
      const tx = -t.dir[0] * k * unit * s, ty = -t.dir[1] * k * unit * s;
      const tr = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(5)})`;
      t.el.style.transform = tr;
      if (t.ghost) t.ghost.style.transform = tr;
    }
    const inv = (1 / s).toFixed(5);
    o.hLines?.forEach((l) => (l.style.transform = `translateX(50%) scaleY(${inv})`));
    o.vLines?.forEach((l) => (l.style.transform = `translateY(-50%) scaleX(${inv})`));
    last = raw;
    o.onUpdate?.(e, raw);
  };

  let idle = 0;
  const snapPx = o.snapEndPx ?? 200;
  const st = ScrollTrigger.create({
    trigger: o.trigger ?? document.documentElement,
    start: o.start ?? 0,
    end: o.end ?? "max",
    onUpdate: (self) => {
      apply(self.progress);
      if (!snapPx) return;
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        const max = ScrollTrigger.maxScroll(window);
        const y = scrollY;
        if (y < max - 1 && max - y <= snapPx) (o.scrollTo ?? ((v) => scrollTo({ top: v, behavior: "smooth" })))(max);
      }, 250);
    },
    onRefresh: (self) => {
      tiles = o.tiles();
      unit = reach();
      apply(self.progress);
    },
  });
  apply(st.progress);

  return {
    /** Re-measure (tile list, reach) and redraw at the current progress. */
    refresh() { tiles = o.tiles(); unit = reach(); apply(last < 0 ? st.progress : last); },
    /** Draw a fixed progress (e.g. 1 for a static, assembled mosaic). */
    set: apply,
    kill() { clearTimeout(idle); st.kill(); },
  };
}

/** Static assembled state with no scroll binding (prefers-reduced-motion). */
export function mosaicStatic(tiles: MosaicTile[], hLines: HTMLElement[] = [], vLines: HTMLElement[] = []) {
  for (const t of tiles) { t.el.style.transform = "none"; if (t.ghost) t.ghost.style.transform = "none"; }
  hLines.forEach((l) => (l.style.transform = "translateX(50%)"));
  vLines.forEach((l) => (l.style.transform = "translateY(-50%)"));
}
