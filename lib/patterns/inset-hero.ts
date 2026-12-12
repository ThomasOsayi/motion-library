/* Pattern: inset-hero (see PATTERNS.md). No dependencies.
   A full-bleed hero that gains side gutters as the page scrolls away from it: the frame closes in
   by up to `max` px per side (1px for every `divisor` px scrolled), while the picture inside keeps its
   full width, so it looks cropped by the page margins rather than scaled. One passive scroll listener,
   one rAF, writes a single CSS variable.

   const kill = insetHero(wrap, { max: 20, divisor: 15 });

   CSS (the page content has a 20px side padding):
     .hero-wrap  { margin-inline: calc(var(--hero-inset, 0px) - 20px); overflow: hidden; }
     .hero       { margin-inline: calc(-1 * var(--hero-inset, 0px)); }   // keeps the picture full width
   With no page padding, use margin-inline: var(--hero-inset) on the wrap instead. */

export type InsetHeroOpts = {
  /** largest gutter in px (default 20) */
  max?: number;
  /** px of scroll per px of inset (default 15) */
  divisor?: number;
  /** CSS variable to write (default --hero-inset) */
  prop?: string;
  reduced?: boolean;
};

export function insetHero(wrap: HTMLElement, o: InsetHeroOpts = {}) {
  const max = o.max ?? 20, div = o.divisor ?? 15, prop = o.prop ?? "--hero-inset";
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  let raf = 0;
  const frame = () => {
    raf = 0;
    const reduced = o.reduced ?? mq.matches;
    const v = reduced ? 0 : Math.min(max, Math.max(0, -wrap.getBoundingClientRect().top) / div);
    wrap.style.setProperty(prop, `${v}px`);
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener("scroll", on, { passive: true });
  mq.addEventListener("change", on);
  frame();
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", on);
    mq.removeEventListener("change", on);
    wrap.style.removeProperty(prop);
  };
}
