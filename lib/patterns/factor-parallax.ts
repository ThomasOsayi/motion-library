/* Pattern: factor-parallax (see PATTERNS.md). No dependencies.
   The classic speed-factor parallax of editorial shop themes, one passive scroll listener and one rAF:
   - with a parent: y = (parent.top - (innerHeight - parent.height) / 2) * factor, i.e. 0 when the parent is centred
     on screen; halved under 600px; `mirror` clamps negative values to 0 (the element only starts to move once
     its parent has passed the centre, used for the big hero image)
   - without a parent: y = ((scrollY + innerHeight) - pageTop) * factor / -2, i.e. counted from the moment the
     element's top reaches the bottom of the screen
   Only elements near the screen are written, and a move larger than the screen is skipped (as the reference does).

   const kill = factorParallax([
     { el: bigImage, factor: -0.2, parent: slide, mirror: true },
     { el: smallImage, factor: 1, parent: slide },
     { el: tile, factor: 0.3, minWidth: 1024 },          // off below 1024px
   ]); */

export type ParallaxItem = {
  el: HTMLElement;
  factor: number;
  parent?: HTMLElement | null;
  mirror?: boolean;
  /** disable under this viewport width (element is reset to 0) */
  minWidth?: number;
};

export function factorParallax(items: ParallaxItem[], o: { reduced?: boolean } = {}) {
  const reduced = o.reduced ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return () => {};
  let raf = 0;
  const pageTop = (el: HTMLElement) => { let y = 0, n: HTMLElement | null = el; while (n) { y += n.offsetTop; n = n.offsetParent as HTMLElement | null; } return y; };
  const tops = new Map<HTMLElement, number>();
  const measure = () => { items.forEach((it) => { const t = it.el.style.transform; it.el.style.transform = ""; tops.set(it.el, pageTop(it.el)); it.el.style.transform = t; }); };
  const frame = () => {
    raf = 0;
    const wh = document.documentElement.clientHeight, ww = document.documentElement.clientWidth;
    for (const it of items) {
      if (it.minWidth && ww < it.minWidth) { it.el.style.transform = ""; continue; }
      const y = it.el.getBoundingClientRect().y;
      if (!(y < wh * 2 && y > -(it.el.offsetHeight + wh))) continue;
      let p: number;
      if (it.parent) {
        const r = it.parent.getBoundingClientRect();
        p = (r.y - (wh - it.parent.offsetHeight) / 2) * it.factor;
        if (ww < 600) p /= 2;
        if (it.mirror && p < 0) p = 0;
      } else {
        p = Math.round((scrollY + wh - (tops.get(it.el) ?? 0)) * it.factor / -2);
      }
      if (Math.abs(p) < wh) it.el.style.transform = `translateY(${p.toFixed(1)}px)`;
    }
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const onResize = () => { measure(); frame(); };
  measure(); frame();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onResize);
  return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); items.forEach((it) => (it.el.style.transform = "")); };
}
