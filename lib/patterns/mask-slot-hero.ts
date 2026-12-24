/* Pattern: mask-slot-hero (see PATTERNS.md). No dependencies (plain scroll listener, works with Lenis).
   A tall hero (e.g. 300svh) with a sticky 100svh stage. As you scroll, the full-bleed hero mask clips in
   (clip-path inset with a rounded corner, computed per frame, never tweened as a string) until it exactly
   frames an invisible slot in the middle column of a 3-column grid, while the photo inside scales down
   (1 - e * .75 * (1 - slot / mask)). Photos in the side columns slide in from their own side and from below,
   one after another (.1 apart on a 1 + .1n timeline), each through cubic-bezier(.15,.61,0,1). The hero UI
   (title, bottom bar) fades out over the first 20% of the scroll via --hero-ui-opacity.

   const kill = maskSlotHero({ root, mask, inner, slot, images, radius: 12 });
   CSS for each photo: transform: translate3d(calc((1 - var(--image-progress,0)) * var(--direction,1) * (100% + 8vw)),
                                             calc((1 - var(--image-progress,0)) * 100%), 0);
   Left column photos use --direction: -1, right column 1. Only run on fine pointers (static hero on touch). */

export type MaskSlotHeroOpts = {
  root: HTMLElement; mask: HTMLElement; inner: HTMLElement; slot: HTMLElement; images: HTMLElement[];
  radius?: number; stagger?: number; uiFade?: number; topInset?: () => number;
};

function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) { const e = sx(t) - x; const d = dx(t); if (Math.abs(e) < 1e-5 || !d) break; t -= e / d; }
    return sy(Math.min(1, Math.max(0, t)));
  };
}
export const heroEase = bezier(0.15, 0.61, 0, 1);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function maskSlotHero(o: MaskSlotHeroOpts) {
  const st = o.stagger ?? 0.1, n = o.images.length, T = 1 + st * n, r = o.radius ?? 12;
  let cx = 0, cy = 0, ratio = 0, top = 0, span = 1;
  const measure = () => {
    const mw = o.mask.clientWidth, mh = o.mask.clientHeight, sw = o.slot.clientWidth, sh = o.slot.clientHeight;
    cx = (mw - sw) / 2; cy = (mh - sh) / 2;
    ratio = mw / mh > sw / sh ? 1 - sh / mh : 1 - sw / mw;
    let t = 0, el: HTMLElement | null = o.root; while (el) { t += el.offsetTop; el = el.offsetParent as HTMLElement | null; }
    top = t; span = Math.max(1, o.root.offsetHeight - innerHeight);
  };
  const item = (p: number, k: number) => heroEase(clamp(p * T - k * st));
  const update = () => {
    const p = clamp((scrollY - top) / span);
    const e0 = item(p, 0);
    const off = o.topInset?.() ?? 0;
    o.mask.style.clipPath = `inset(${e0 * cy + off}px ${e0 * cx}px ${e0 * cy}px ${e0 * cx}px round ${r}px)`;
    o.inner.style.transform = `scale(${1 - e0 * 0.75 * ratio})`;
    o.images.forEach((im, i) => im.style.setProperty("--image-progress", String(item(p, i + 1))));
    o.root.style.setProperty("--hero-ui-opacity", String(1 - clamp(p / (o.uiFade ?? 0.2))));
  };
  const resize = () => { measure(); update(); };
  measure(); update();
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", resize);
  return () => {
    removeEventListener("scroll", update); removeEventListener("resize", resize);
    o.mask.style.clipPath = ""; o.inner.style.transform = "";
    o.images.forEach((im) => im.style.removeProperty("--image-progress"));
    o.root.style.removeProperty("--hero-ui-opacity");
  };
}
