/* Pattern: wheel-slides (see PATTERNS.md). Needs gsap.
   A one-screen hero that never scrolls: each wheel notch, swipe or arrow key crossfades to the next
   full-bleed photo while the old one keeps drifting, so the page feels alive without a scroll bar.
   One gesture = one slide (a cooldown swallows trackpad momentum). Slides loop. A thin progress bar
   (optional) shows the time left before it auto-advances. Reduced motion: instant swaps, no autoplay.

   const s = wheelSlides(stage, { slides: ".slide", interval: 6, onChange: (i) => {} });
   s.go(2); s.next(); s.pause(); s.play(); s.kill();   (pause() also ignores gestures until play())
   Markup: stage (position:relative; overflow:hidden) > N absolutely positioned .slide elements. */

import gsap from "gsap";

export type WheelSlidesOpts = {
  slides?: string;        // selector inside the stage
  interval?: number;      // seconds before auto-advance, 0 = off
  cooldown?: number;      // ms a gesture is locked out after a change
  duration?: number;      // crossfade seconds
  drift?: number;         // scale the active slide grows to while visible
  bar?: HTMLElement | null; // optional element scaled on X as a timer
  target?: HTMLElement | Window; // where wheel / touch are listened for (default the stage)
  onChange?: (i: number, dir: 1 | -1) => void;
};

export function wheelSlides(stage: HTMLElement, o: WheelSlidesOpts = {}) {
  const els = [...stage.querySelectorAll<HTMLElement>(o.slides ?? ".slide")];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dur = RM ? 0 : o.duration ?? 1.2, cool = o.cooldown ?? 1100, drift = o.drift ?? 1.08;
  const interval = RM ? 0 : o.interval ?? 0;
  let i = 0, last = 0, paused = false;
  let timer: gsap.core.Tween | null = null, driftTw: gsap.core.Tween | null = null;

  els.forEach((el, k) => gsap.set(el, { autoAlpha: k === 0 ? 1 : 0, zIndex: k === 0 ? 2 : 1 }));

  const startDrift = (el: HTMLElement) => {
    driftTw?.kill();
    if (RM) return;
    gsap.set(el, { scale: 1 });
    driftTw = gsap.to(el, { scale: drift, duration: (interval || 8) + dur, ease: "none" });
  };
  const arm = () => {
    timer?.kill();
    if (!interval || paused) return;
    if (o.bar) gsap.set(o.bar, { scaleX: 0, transformOrigin: "0 50%" });
    timer = gsap.to(o.bar ?? {}, { scaleX: 1, duration: interval, ease: "none", onComplete: () => go(i + 1, 1) });
  };
  const go = (n: number, dir: 1 | -1 = n > i ? 1 : -1) => {
    const to = (n + els.length) % els.length;
    if (to === i) return;
    const from = els[i], next = els[to];
    i = to;
    gsap.set(next, { zIndex: 3, autoAlpha: 0 });
    gsap.set(from, { zIndex: 2 });
    gsap.to(next, { autoAlpha: 1, duration: dur, ease: "power2.inOut", onComplete: () => { gsap.set(from, { autoAlpha: 0, zIndex: 1 }); gsap.set(next, { zIndex: 2 }); } });
    startDrift(next);
    o.onChange?.(i, dir);
    arm();
  };
  const gesture = (dir: 1 | -1) => {
    if (paused) return; // paused also ignores gestures (e.g. while an overlay is open)
    const now = performance.now();
    if (now - last < cool) { last = now; return; } // momentum keeps extending the lock
    last = now; go(i + dir, dir);
  };

  const tgt = o.target ?? stage;
  const onWheel = (e: Event) => { const w = e as WheelEvent; if (Math.abs(w.deltaY) + Math.abs(w.deltaX) < 4) return; gesture((w.deltaY || w.deltaX) > 0 ? 1 : -1); };
  let ty = 0;
  const onTs = (e: Event) => { ty = (e as TouchEvent).touches[0].clientY; };
  const onTe = (e: Event) => { const d = ty - (e as TouchEvent).changedTouches[0].clientY; if (Math.abs(d) > 40) gesture(d > 0 ? 1 : -1); };
  const onKey = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement)?.closest?.("input,textarea,select")) return;
    if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); gesture(1); }
    if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); gesture(-1); }
  };
  tgt.addEventListener("wheel", onWheel, { passive: true });
  tgt.addEventListener("touchstart", onTs, { passive: true });
  tgt.addEventListener("touchend", onTe, { passive: true });
  addEventListener("keydown", onKey);

  startDrift(els[0]);
  arm();

  return {
    go: (n: number) => go(n),
    next: () => go(i + 1, 1),
    get index() { return i; },
    pause() { paused = true; timer?.pause(); driftTw?.pause(); },
    play() { paused = false; driftTw?.resume(); if (timer) timer.resume(); else arm(); },
    kill() {
      timer?.kill(); driftTw?.kill();
      tgt.removeEventListener("wheel", onWheel); tgt.removeEventListener("touchstart", onTs); tgt.removeEventListener("touchend", onTe);
      removeEventListener("keydown", onKey);
    },
  };
}
