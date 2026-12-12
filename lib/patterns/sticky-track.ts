/* Pattern: sticky-track (see PATTERNS.md). No dependencies (works with or without Lenis).
   A horizontal run of panels inside a CSS sticky viewport, the cheap way: no pin spacer, no ScrollTrigger.
   Every panel declares its width in vw (data-w="100"); the wrapper gets a height of (sum of widths +
   gap x (panels - 1)) vh, so one vh of scroll moves one vw sideways on average, and each frame the track is
   translated by (track width - viewport) x progress, where progress = -wrapper.top / (wrapper.height - vh).
   Empty 100vw panels at the ends let neighbouring sticky sections overlap it (negative margins) so a
   statement can hand over to the first card, and the next section can rise over the last one.
   `onProgress(p, x)` drives anything else (tints, counters); `panelProgress(el)` gives 0..1 for how far a
   panel has crossed the viewport. Below `minWidth` (or with reduced motion) it does nothing: lay the panels
   out vertically in CSS.

   <section class="wrap"><div class="sticky"><div class="track"><div data-w="100">..</div>..</div></div></section>
   const t = stickyTrack(wrap, track, { gap: 20, minWidth: 1024 }); t.kill(); */

export type StickyTrackOpts = {
  gap?: number;            // gap between panels in vw (default 20)
  minWidth?: number;       // below this the track is off (default 1024)
  reduced?: boolean;
  onProgress?: (p: number, x: number) => void;
};

export function stickyTrack(wrap: HTMLElement, track: HTMLElement, o: StickyTrackOpts = {}) {
  const gap = o.gap ?? 20;
  const panels = [...track.children] as HTMLElement[];
  let on = false, raf = 0, last = -1, dist = 0;
  const measure = () => {
    on = !o.reduced && innerWidth >= (o.minWidth ?? 1024);
    if (!on) { wrap.style.height = ""; track.style.transform = ""; return; }
    const sum = panels.reduce((a, p) => a + Number(p.dataset.w ?? 100), 0) + gap * (panels.length - 1);
    wrap.style.height = `${sum}vh`;
    track.style.columnGap = `${gap}vw`;
    panels.forEach((p) => { p.style.width = `${p.dataset.w ?? 100}vw`; });
    dist = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    last = -1;
  };
  const progress = () => {
    const r = wrap.getBoundingClientRect();
    const span = r.height - innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  };
  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (!on) return;
    const p = progress();
    if (p === last) return;
    last = p;
    const x = Math.round(dist * p);
    track.style.transform = `translate3d(${-x}px,0,0)`;
    o.onProgress?.(p, x);
  };
  measure();
  addEventListener("resize", measure);
  raf = requestAnimationFrame(tick);
  return {
    progress,
    /** 0 when the panel's left edge is at the right of the viewport, 1 when its right edge leaves on the left */
    panelProgress(el: HTMLElement) {
      const r = el.getBoundingClientRect();
      return Math.min(1, Math.max(0, (innerWidth - r.left) / (innerWidth + r.width)));
    },
    refresh: measure,
    kill() { cancelAnimationFrame(raf); removeEventListener("resize", measure); },
  };
}
