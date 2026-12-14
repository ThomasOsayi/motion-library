/* Pattern: ui-segment-autoplay (see PATTERNS.md). No dependencies.
   Autoplay controller for a slide set with progress segments: the active segment fills over `duration`
   (written as --seg-p 0..1 on it, so CSS draws a bar, a stretched dot or a ring), then the next slide comes up.
   Played segments stay full (--seg-p 1), later ones empty. It pauses while the root is off screen, while hovered
   (optional), while the tab is hidden and under reduced motion (then it only steps on click).
   Clicking a segment jumps to it; `go(i)` lets swipes, arrows or a scroll-snap row drive it.

   Two looks on the reference: a row of four thin bars over a phone product carousel, and a frosted pill of dots where
   the active dot stretches to 48px and fills (both about 5s per slide).

   const ap = segmentAutoplay(root, { segments: "[data-seg]", duration: 5000, onIndex: (i) => show(i) });
   ap.go(2); ap.kill(); */

export type SegmentAutoplayOpts = {
  segments: string;               // selector of the segment elements, inside root, in slide order
  duration?: number;              // ms per slide (default 5000)
  onIndex: (i: number, prev: number) => void;
  pauseOnHover?: boolean;         // default true
  loop?: boolean;                 // default true
  reduced?: boolean;
};

export function segmentAutoplay(root: HTMLElement, o: SegmentAutoplayOpts) {
  const segs = [...root.querySelectorAll<HTMLElement>(o.segments)];
  const n = segs.length;
  const dur = o.duration ?? 5000;
  let index = 0, elapsed = 0, last = 0, raf = 0;
  let visible = false, hovered = false;
  const paint = () => {
    segs.forEach((s, i) => {
      s.style.setProperty("--seg-p", String(i < index ? 1 : i === index ? Math.min(1, elapsed / dur) : 0));
      s.toggleAttribute("data-active", i === index);
      s.setAttribute("aria-current", i === index ? "true" : "false");
    });
  };
  const go = (i: number, fromUser = true) => {
    const next = ((i % n) + n) % n;
    const prev = index;
    index = next; elapsed = 0;
    paint();
    if (next !== prev || fromUser) o.onIndex(next, prev);
  };
  const running = () => !o.reduced && visible && !hovered && !document.hidden;
  const frame = (t: number) => {
    raf = requestAnimationFrame(frame);
    const dt = last ? t - last : 0; last = t;
    if (!running()) return;
    elapsed += Math.min(dt, 100);
    if (elapsed >= dur) {
      if (index === n - 1 && o.loop === false) { elapsed = dur; paint(); return; }
      go(index + 1, false);
    } else paint();
  };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.25 });
  io.observe(root);
  const enter = () => { if (o.pauseOnHover !== false) hovered = true; };
  const leave = () => { hovered = false; };
  root.addEventListener("pointerenter", enter);
  root.addEventListener("pointerleave", leave);
  const clicks = segs.map((s, i) => { const f = () => go(i); s.addEventListener("click", f); return () => s.removeEventListener("click", f); });
  paint();
  raf = requestAnimationFrame(frame);
  return {
    go: (i: number) => go(i),
    get index() { return index; },
    kill() {
      cancelAnimationFrame(raf); io.disconnect(); clicks.forEach((c) => c());
      root.removeEventListener("pointerenter", enter); root.removeEventListener("pointerleave", leave);
    },
  };
}
