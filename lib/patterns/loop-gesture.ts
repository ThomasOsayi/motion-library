/* Pattern: loop-gesture (see PATTERNS.md). No dependencies.
   Recognises a hand-drawn closed loop (a zero, an O, a circle) from a pointer or touch stroke.
   Feed it points while the pointer is down; it fires `onNear` when the stroke has swept most of
   a turn and `onLoop` once it has swept a full turn around its own centroid, stayed roughly round
   and ended near where it began. Coordinates can be anything (px or -1..1); only ratios matter.

   const g = loopGesture({ onLoop: (c) => burst(c.x, c.y), onNear: () => hint() });
   g.attach(canvas);              // or call g.push(x, y) / g.end() yourself
   g.kill(); */

export type LoopResult = { x: number; y: number; r: number; turns: number; dir: 1 | -1 };
export type LoopGestureOpts = {
  minPoints?: number;     // ignore strokes shorter than this (default 18)
  sweep?: number;         // radians that count as closed (default 5.8, about 330 deg)
  roundness?: number;     // max std-dev of the radius / mean radius (default .38)
  closeRatio?: number;    // end must be within closeRatio * radius of the start (default 1.1)
  minRadius?: number;     // in input units (default 24 for px)
  nearAt?: number;        // fraction of `sweep` that fires onNear (default .8)
  maxPoints?: number;     // stroke buffer cap (default 1500)
  onLoop?: (r: LoopResult) => void;
  onNear?: () => void;
  onPoint?: (x: number, y: number, down: boolean) => void;
};

export function loopGesture(o: LoopGestureOpts = {}) {
  const minPts = o.minPoints ?? 18, sweep = o.sweep ?? 5.8, round = o.roundness ?? 0.38;
  const closeR = o.closeRatio ?? 1.1, minR = o.minRadius ?? 24, nearAt = o.nearAt ?? 0.8, max = o.maxPoints ?? 1500;
  let xs: number[] = [], ys: number[] = [], near = false, done = false, down = false;

  function test() {
    const n = xs.length;
    if (n < minPts) return;
    let cx = 0, cy = 0;
    for (let i = 0; i < n; i++) { cx += xs[i]; cy += ys[i]; }
    cx /= n; cy /= n;
    let sum = 0, sq = 0;
    for (let i = 0; i < n; i++) { const d = Math.hypot(xs[i] - cx, ys[i] - cy); sum += d; sq += d * d; }
    const mean = sum / n;
    if (mean < minR) return;
    const dev = Math.sqrt(Math.max(0, sq / n - mean * mean));
    if (dev / mean > round) return;
    // accumulated signed angle around the centroid
    let acc = 0, prev = Math.atan2(ys[0] - cy, xs[0] - cx);
    for (let i = 1; i < n; i++) {
      const a = Math.atan2(ys[i] - cy, xs[i] - cx);
      let d = a - prev;
      if (d > Math.PI) d -= Math.PI * 2; else if (d < -Math.PI) d += Math.PI * 2;
      acc += d; prev = a;
    }
    const abs = Math.abs(acc);
    if (!near && abs >= sweep * nearAt) { near = true; o.onNear?.(); }
    if (abs < sweep) return;
    const gap = Math.hypot(xs[n - 1] - xs[0], ys[n - 1] - ys[0]);
    if (gap > mean * closeR) return;
    done = true;
    o.onLoop?.({ x: cx, y: cy, r: mean, turns: abs / (Math.PI * 2), dir: acc > 0 ? 1 : -1 });
  }

  const api = {
    push(x: number, y: number) {
      if (done) return;
      const n = xs.length;
      if (n && Math.hypot(x - xs[n - 1], y - ys[n - 1]) < 2) return;
      if (n >= max) { xs.shift(); ys.shift(); }
      xs.push(x); ys.push(y);
      test();
    },
    end() { xs = []; ys = []; near = false; },
    reset() { api.end(); done = false; },
    get done() { return done; },
    attach(el: HTMLElement) {
      const pd = (e: PointerEvent) => { down = true; el.setPointerCapture?.(e.pointerId); api.end(); api.push(e.clientX, e.clientY); o.onPoint?.(e.clientX, e.clientY, true); };
      const pm = (e: PointerEvent) => { o.onPoint?.(e.clientX, e.clientY, down); if (down) api.push(e.clientX, e.clientY); };
      const pu = () => { down = false; api.end(); };
      el.addEventListener("pointerdown", pd); el.addEventListener("pointermove", pm);
      el.addEventListener("pointerup", pu); el.addEventListener("pointercancel", pu);
      detach = () => {
        el.removeEventListener("pointerdown", pd); el.removeEventListener("pointermove", pm);
        el.removeEventListener("pointerup", pu); el.removeEventListener("pointercancel", pu);
      };
      return api;
    },
    kill() { detach(); },
  };
  let detach = () => {};
  return api;
}
