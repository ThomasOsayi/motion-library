/* Pattern: scroll-snake (see PATTERNS.md). No dependencies.
   A fat SVG stroke (a road, river or "timeline" ribbon hundreds of px wide) that draws itself as the
   page scrolls, with its head kept on a chosen viewport line, so the ribbon always seems to be just
   arriving under the reader's eyes even where it swings sideways or doubles back. The path is sampled
   once; each frame the head's target y (viewBox units) is found from the box position, mapped to an
   arc length, and the dash offset eases toward it. Several paths can share one box (drawn in order:
   the second only starts once the first is complete). Runs only while the box is near the viewport.

   const kill = scrollSnake(box, [pathA, pathB], { line: 0.72, min: 0.04, ease: 0.14 });
   box: the element the SVG fills (viewBox stretched to it with preserveAspectRatio="none" or a matching aspect). */

export type SnakeOpts = {
  line?: number;  // viewport line (0 top .. 1 bottom) the head follows
  min?: number;   // fraction of the first path always drawn
  ease?: number;  // 0..1 smoothing per frame (1 = instant)
  lead?: number;  // extra viewBox units the head runs ahead of the line
  samples?: number;
  onUpdate?: (drawn: number) => void; // 0..1 of all paths
};

export function scrollSnake(box: HTMLElement, paths: SVGPathElement[], o: SnakeOpts = {}) {
  const svg = paths[0].ownerSVGElement!;
  const vb = svg.viewBox.baseVal;
  const N = o.samples ?? 240;
  const segs = paths.map((p) => {
    const L = p.getTotalLength();
    const ys: number[] = [];
    let maxY = -Infinity;
    for (let i = 0; i <= N; i++) { const pt = p.getPointAtLength((L * i) / N); maxY = Math.max(maxY, pt.y); ys.push(maxY); }
    p.style.strokeDasharray = `${L} ${L + 2}`;
    p.style.strokeDashoffset = `${L}`;
    return { p, L, ys, cur: 0 };
  });
  const total = segs.reduce((a, s) => a + s.L, 0);
  const lenAtY = (s: (typeof segs)[number], y: number) => {
    const ys = s.ys; if (y <= ys[0]) return 0; if (y >= ys[N]) return s.L;
    let lo = 0, hi = N;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ys[m] < y) lo = m; else hi = m; }
    const f = (y - ys[lo]) / Math.max(0.0001, ys[hi] - ys[lo]);
    return ((lo + f) / N) * s.L;
  };
  let raf = 0, on = false, first = true;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const r = box.getBoundingClientRect();
    if (!r.height) return;
    const y = ((innerHeight * (o.line ?? 0.72) - r.top) / r.height) * vb.height + vb.y + (o.lead ?? 0);
    let prevDone = true, drawn = 0;
    segs.forEach((s, i) => {
      let t = prevDone ? lenAtY(s, y) : 0;
      if (i === 0) t = Math.max(t, s.L * (o.min ?? 0));
      const k = first ? 1 : o.ease ?? 0.14;
      s.cur += (t - s.cur) * k;
      if (Math.abs(t - s.cur) < 0.2) s.cur = t;
      s.p.style.strokeDashoffset = `${(s.L - s.cur).toFixed(1)}`;
      prevDone = s.cur >= s.L - 1;
      drawn += s.cur;
    });
    first = false;
    o.onUpdate?.(drawn / total);
  };
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(frame); }
    else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
  }, { rootMargin: "50% 0px" });
  io.observe(box);
  return () => { io.disconnect(); cancelAnimationFrame(raf); };
}

/** draw everything at once (reduced motion) */
export function snakeStatic(paths: SVGPathElement[]) { paths.forEach((p) => { p.style.strokeDasharray = "none"; p.style.strokeDashoffset = "0"; }); }
