/* Pattern: snap-rail (see PATTERNS.md). No dependencies.
   A virtual horizontal rail for full-screen WebGL or DOM "pages in a row" (comic boards, album covers,
   cards): wheel (vertical or horizontal), mouse or touch drag with a velocity flick, arrow keys, and
   a snap to the nearest stop once the input goes quiet. It owns no DOM; read `rail.x` (current, eased)
   every frame and lay your items out from it. Positions are in "stops" units (0 .. count - 1), so the
   same rail drives a carousel (spacing 1) or boards of any width.

   const rail = snapRail(canvas, { count: 8, onIndex: (i) => ..., onTap: (e) => ... });
   // per frame: rail.update(dtMs); layout(rail.x);   rail.go(3); rail.next(); rail.kill(); */

export type SnapRailOpts = {
  count: number;
  wheel?: number;        // stops per 1000px of wheel delta (default 3)
  drag?: number;         // stops per px of drag (default 1 / innerWidth * 1.4)
  ease?: number;         // follow factor per 16ms frame (default 0.1)
  snapDelay?: number;    // ms of quiet before snapping (default 140)
  snapMs?: number;       // snap tween duration (default 320)
  flick?: number;        // velocity multiplier on release (default 160)
  keys?: boolean;        // arrow keys + A / D (default true)
  rubber?: number;       // how far past the ends you can pull, in stops (default 0.25)
  locked?: () => boolean;
  onIndex?: (i: number, prev: number) => void;
  onKeyStep?: (dir: 1 | -1) => boolean; // return true to swallow (e.g. step panels instead)
  onTap?: (e: PointerEvent) => void;    // pointer up without a drag
  onDrag?: (dragging: boolean) => void;
};

export function snapRail(el: HTMLElement, o: SnapRailOpts) {
  let count = o.count, target = 0, x = 0, index = 0, enabled = true;
  let down = false, moved = 0, lastX = 0, lastT = 0, vel = 0, quietAt = 0, tween: { from: number; to: number; t0: number; ms: number } | null = null;
  const wheelK = (o.wheel ?? 3) / 1000, easeK = o.ease ?? 0.1, snapDelay = o.snapDelay ?? 140, snapMs = o.snapMs ?? 320, rub = o.rubber ?? 0.25;
  const dragK = () => o.drag ?? 1.4 / Math.max(320, innerWidth);
  const isLocked = () => !enabled || (o.locked?.() ?? false);
  const clampSoft = (v: number) => Math.max(-rub, Math.min(count - 1 + rub, v));
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  function go(i: number, ms = snapMs) {
    i = Math.max(0, Math.min(count - 1, Math.round(i)));
    tween = { from: x, to: i, t0: performance.now(), ms };
    target = i;
  }
  const onWheel = (e: WheelEvent) => {
    if (isLocked()) return;
    e.preventDefault();
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const k = e.deltaMode === 1 ? 30 : 1;
    tween = null; target = clampSoft(target + d * k * wheelK); quietAt = performance.now();
  };
  const onDown = (e: PointerEvent) => {
    if (isLocked() || (e.pointerType === "mouse" && e.button !== 0)) return;
    down = true; moved = 0; lastX = e.clientX; lastT = performance.now(); vel = 0; tween = null;
  };
  const onMove = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - lastX, now = performance.now();
    moved += Math.abs(dx);
    if (moved > 6) o.onDrag?.(true);
    target = clampSoft(target - dx * dragK());
    vel = vel * 0.6 + (-dx * dragK() / Math.max(1, now - lastT)) * 0.4;
    lastX = e.clientX; lastT = now; quietAt = now;
  };
  const onUp = (e: PointerEvent) => {
    if (!down) return;
    down = false; o.onDrag?.(false);
    if (moved <= 6) { o.onTap?.(e); return; }
    const fl = vel * (o.flick ?? 160);
    const base = Math.round(x + Math.sign(fl) * Math.min(0.5, Math.abs(fl)));
    go(Math.abs(fl) > 0.15 ? Math.round(x) + Math.sign(fl) : base, 380);
  };
  const onKey = (e: KeyboardEvent) => {
    if (isLocked() || !(o.keys ?? true)) return;
    const k = e.key.toLowerCase();
    const dir = k === "arrowright" || k === "d" ? 1 : k === "arrowleft" || k === "a" || k === "q" ? -1 : 0;
    if (!dir) return;
    if (o.onKeyStep?.(dir as 1 | -1)) return;
    go(index + dir, 400);
  };
  el.addEventListener("wheel", onWheel, { passive: false });
  el.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("keyup", onKey);

  function update(dt: number) {
    const now = performance.now();
    if (tween) {
      const t = Math.min(1, (now - tween.t0) / tween.ms);
      x = tween.from + (tween.to - tween.from) * ease(t);
      if (t >= 1) { x = tween.to; tween = null; }
      target = x;
    } else {
      x += (target - x) * (1 - Math.pow(1 - easeK, dt / 16.67));
      if (!down && now - quietAt > snapDelay && Math.abs(target - Math.round(target)) > 0.001) go(Math.round(Math.max(0, Math.min(count - 1, target))));
    }
    const ni = Math.max(0, Math.min(count - 1, Math.round(x)));
    if (ni !== index) { const p = index; index = ni; o.onIndex?.(ni, p); }
  }
  return {
    get x() { return x; }, get index() { return index; }, get dragging() { return down && moved > 6; },
    update, go, next: () => go(index + 1, 400), prev: () => go(index - 1, 400),
    set(i: number) { x = target = i; tween = null; index = Math.round(i); },
    setCount(n: number) { count = n; },
    enable(v: boolean) { enabled = v; if (!v) down = false; },
    kill() {
      el.removeEventListener("wheel", onWheel); el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp); window.removeEventListener("keyup", onKey);
    },
  };
}
export type SnapRail = ReturnType<typeof snapRail>;
