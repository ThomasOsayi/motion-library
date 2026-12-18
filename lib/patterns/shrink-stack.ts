/* Pattern: shrink-stack (see PATTERNS.md). No dependencies.
   Sticky card stack (each card `position: sticky; top: <n>px` in one column, the next one covers it): every
   card but the last is driven by the in-view progress of the card that follows it (0 when that card's top
   meets the viewport bottom, 1 when its bottom leaves the top; a sticky card keeps its live rect, as Webflow's
   "while scrolling in view" does), mapped to scale 1 -> `scaleTo` over the whole span and opacity 1 -> 0 by
   `fadeBy`, so a card only recedes once the next one is on its way; the values chase the
   target with a per-frame lerp (`smoothing` .95 = Webflow smoothing 95). `extra` drives other elements from
   the second card's progress (e.g. a badge that fades out by 40%). Runs only while the stack is on screen.

   const kill = shrinkStack(cards, { scaleTo: .5, fadeBy: .5, smoothing: .95, extra: [{ el: badge, fadeBy: .4 }] }); */

export type ShrinkOpts = { scaleTo?: number; fadeBy?: number; smoothing?: number; extra?: { el: HTMLElement; fadeBy: number }[]; reduced?: boolean };

export function shrinkStack(cards: HTMLElement[], o: ShrinkOpts = {}) {
  if (o.reduced || cards.length < 2) return () => {};
  const scaleTo = o.scaleTo ?? 0.5, fadeBy = o.fadeBy ?? 0.5, k = 1 - (o.smoothing ?? 0.95);
  const live = cards.slice(0, -1);
  const cur = live.map(() => 0);
  let raf = 0, on = false, last = performance.now();
  const progress = (el: HTMLElement) => {
    const r = el.getBoundingClientRect(), vh = innerHeight;
    return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
  };
  // the sticky wrapper is measured, the inner face is transformed (so scaling never feeds back into the rect)
  const face = (el: HTMLElement) => (el.firstElementChild as HTMLElement) || el;
  const loop = (t: number) => {
    const dt = Math.min(64, t - last); last = t;
    const f = 1 - Math.pow(1 - k, dt / 16.67);
    live.forEach((el, i) => {
      cur[i] += (progress(cards[i + 1]) - cur[i]) * f;
      const p = cur[i];
      const s = 1 - (1 - scaleTo) * p;
      const a = Math.max(0, 1 - p / fadeBy);
      const fc = face(el);
      fc.style.transform = `scale(${s.toFixed(4)})`;
      fc.style.opacity = a.toFixed(3);
    });
    (o.extra || []).forEach((x) => { x.el.style.opacity = Math.max(0, 1 - cur[0] / x.fadeBy).toFixed(3); });
    raf = on ? requestAnimationFrame(loop) : 0;
  };
  const io = new IntersectionObserver((es) => {
    on = es.some((e) => e.isIntersecting) || cards.some((c) => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  });
  cards.forEach((c) => io.observe(c));
  return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); };
}
