/* Pattern: chapter-scroll (see PATTERNS.md). No dependencies.
   Discrete "one gesture, one chapter" navigation for full-screen experiences that do not scroll the
   page: a wheel burst, a swipe, arrow / page keys or space step to the next or previous chapter, then
   input is locked until the transition reports done (or `lockMs` passes). Trackpad inertia is
   swallowed: after a step, wheel input must go quiet for `quietMs` before another step can fire.

   const nav = chapterScroll(window, { count: 9, onChange: (to, from, dir) => playTransition(to).then(nav.unlock) });
   nav.go(3); nav.next(); nav.prev(); nav.index; nav.enable(false); nav.kill(); */

export type ChapterScrollOpts = {
  count: number;
  start?: number;
  threshold?: number;     // accumulated wheel delta that triggers a step (default 40)
  swipe?: number;         // px of touch travel that triggers a step (default 40)
  lockMs?: number;        // safety unlock if the caller never calls unlock() (default 2600)
  quietMs?: number;       // wheel silence needed after a step before the next (default 180)
  keys?: boolean;         // arrow / page / space / home / end (default true)
  loop?: boolean;
  onChange: (to: number, from: number, dir: 1 | -1) => void;
  onBlocked?: (dir: 1 | -1) => void; // gesture at either end
};

export function chapterScroll(target: HTMLElement | Window, o: ChapterScrollOpts) {
  const th = o.threshold ?? 40, sw = o.swipe ?? 40, lockMs = o.lockMs ?? 2600, quiet = o.quietMs ?? 180;
  let index = o.start ?? 0, locked = false, enabled = true, acc = 0, lastWheel = 0, needQuiet = false;
  let lockT = 0, touchY: number | null = null, touchX = 0;

  const lock = () => { locked = true; clearTimeout(lockT); lockT = window.setTimeout(unlock, lockMs); };
  function unlock() { locked = false; clearTimeout(lockT); acc = 0; }

  const go = (to: number, force = false) => {
    if (o.loop) to = (to + o.count) % o.count;
    if (to < 0 || to >= o.count || to === index) return false;
    if ((locked || !enabled) && !force) return false;
    const from = index; index = to; lock(); needQuiet = true;
    o.onChange(to, from, to > from ? 1 : -1);
    return true;
  };
  const step = (dir: 1 | -1) => {
    if (!enabled || locked) return;
    const to = index + dir;
    if (!o.loop && (to < 0 || to >= o.count)) { o.onBlocked?.(dir); return; }
    go(to);
  };

  const onWheel = (e: Event) => {
    const w = e as WheelEvent;
    if (!enabled) return;
    w.preventDefault();
    const now = performance.now(), gap = now - lastWheel; lastWheel = now;
    if (needQuiet) { if (gap < quiet) return; needQuiet = false; acc = 0; }
    if (locked) return;
    const d = Math.abs(w.deltaY) > Math.abs(w.deltaX) ? w.deltaY : w.deltaX;
    acc += w.deltaMode === 1 ? d * 30 : d;
    if (Math.abs(acc) >= th) { const dir = acc > 0 ? 1 : -1; acc = 0; step(dir); }
  };
  const onTouchStart = (e: Event) => { const t = (e as TouchEvent).touches[0]; touchY = t.clientY; touchX = t.clientX; };
  const onTouchMove = (e: Event) => {
    if (touchY === null || !enabled) return;
    const t = (e as TouchEvent).touches[0];
    const dy = touchY - t.clientY, dx = touchX - t.clientX;
    if (Math.abs(dy) > sw && Math.abs(dy) > Math.abs(dx)) { touchY = null; step(dy > 0 ? 1 : -1); }
  };
  const onTouchEnd = () => { touchY = null; };
  const onKey = (e: KeyboardEvent) => {
    if (!enabled || o.keys === false) return;
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (["ArrowDown", "PageDown", " ", "ArrowRight"].includes(e.key)) { e.preventDefault(); step(1); }
    else if (["ArrowUp", "PageUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); step(-1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(o.count - 1); }
  };

  target.addEventListener("wheel", onWheel, { passive: false });
  target.addEventListener("touchstart", onTouchStart, { passive: true });
  target.addEventListener("touchmove", onTouchMove, { passive: true });
  target.addEventListener("touchend", onTouchEnd);
  window.addEventListener("keydown", onKey);

  return {
    get index() { return index; },
    get locked() { return locked; },
    go: (i: number) => go(i),
    next: () => step(1),
    prev: () => step(-1),
    unlock,
    enable: (v: boolean) => { enabled = v; acc = 0; touchY = null; },
    kill: () => {
      clearTimeout(lockT);
      target.removeEventListener("wheel", onWheel);
      target.removeEventListener("touchstart", onTouchStart);
      target.removeEventListener("touchmove", onTouchMove);
      target.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    },
  };
}
