/* Pattern: soft-parallax (see PATTERNS.md). No dependencies.
   Barely-there image parallax for tiles and full-width photos: the inner layer moves by
   offset = min(cap, ratio x tileHeight) x intensity x (2p - 1)
   where p goes 0 to 1 while the tile crosses the viewport ((innerHeight - top) / (innerHeight + height)).
   Defaults cap 20px, ratio .035 (after morrow.valerian.studio). Make the image overscan its box (e.g. inset -4% top and
   bottom) so the edges never show. Writes one CSS variable (--parallax-offset) per frame, only while the tile is on
   screen (IntersectionObserver with 64px margin); reduced motion removes it.

   const kill = softParallax(tile, inner, { intensity: 1, reverse: false });
   CSS: .inner { translate: 0 var(--parallax-offset, 0px) } */

export type SoftParallaxOpts = { intensity?: number; reverse?: boolean; cap?: number; ratio?: number; prop?: string };

export function softParallax(box: HTMLElement, inner: HTMLElement, o: SoftParallaxOpts = {}) {
  const prop = o.prop ?? "--parallax-offset";
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  let raf = 0, on = false;
  const tick = () => {
    raf = 0;
    if (!on || mq.matches) return;
    const { top, height } = box.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight - top) / (innerHeight + height)));
    const v = Math.min(o.cap ?? 20, (o.ratio ?? 0.035) * height) * (o.intensity ?? 1) * (2 * p - 1) * (o.reverse ? -1 : 1);
    inner.style.setProperty(prop, `${v.toFixed(2)}px`);
  };
  const req = () => { if (on && !mq.matches && !raf) raf = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) req(); }, { rootMargin: "64px 0px" });
  const mqc = () => { if (mq.matches) inner.style.removeProperty(prop); else req(); };
  io.observe(box);
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  mq.addEventListener("change", mqc);
  return () => {
    if (raf) cancelAnimationFrame(raf);
    io.disconnect();
    removeEventListener("scroll", req); removeEventListener("resize", req);
    mq.removeEventListener("change", mqc);
    inner.style.removeProperty(prop);
  };
}
