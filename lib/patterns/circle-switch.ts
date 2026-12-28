/* Pattern: circle-switch (see PATTERNS.md). Needs gsap.
   Full-screen hero slideshow where the next photo grows out of a circle anchored at the right edge
   (clip-path circle(0% at 100% 50%) to circle(150% at 100% 50%), 1.3s power3.out) over the current one,
   then becomes the current layer. Thumbnails pick a slide; the active thumbnail gets a white frame and a
   dark fill that rises over the autoplay interval (10s), restarted by any click and paused when the tab hides.
   Only clip-path strings of the same shape are tweened (one circle radius), so no point-pairing glitches.

   const s = circleSwitch({ current, next, thumbs, srcs, onChange: (i) => ... }); s.go(2); s.kill(); */

import gsap from "gsap";

export function circleSwitch(o: { current: HTMLImageElement; next: HTMLImageElement; thumbs: HTMLElement[]; srcs: string[]; interval?: number; duration?: number; onChange?: (i: number) => void }) {
  const ms = o.interval ?? 10000, dur = o.duration ?? 1.3;
  let active = 0, busy = false, timer: ReturnType<typeof setInterval> | 0 = 0;
  gsap.set(o.next, { opacity: 0, clipPath: "circle(0% at 100% 50%)" });
  const mark = (i: number) => {
    o.thumbs.forEach((t, k) => { t.classList.remove("is-active"); if (k === i) { void t.offsetWidth; t.classList.add("is-active"); } });
    o.onChange?.(i);
  };
  const go = async (i: number, auto = false) => {
    if (busy || i === active) return;
    busy = true; active = i; mark(i);
    const img = new Image(); img.src = o.srcs[i];
    await img.decode().catch(() => null);
    o.next.src = o.srcs[i];
    gsap.set(o.next, { opacity: 1, clipPath: "circle(0% at 100% 50%)" });
    gsap.to(o.next, {
      clipPath: "circle(150% at 100% 50%)", duration: dur, ease: "power3.out",
      onComplete: () => { o.current.src = o.srcs[i]; gsap.set(o.next, { opacity: 0, clipPath: "circle(0% at 100% 50%)" }); busy = false; if (!auto) start(); },
    });
  };
  const start = () => { if (timer) clearInterval(timer); if (document.hidden) return; timer = setInterval(() => !busy && go((active + 1) % o.srcs.length, true), ms); };
  const clicks = o.thumbs.map((t, i) => { const f = () => go(i); t.addEventListener("click", f); return () => t.removeEventListener("click", f); });
  const vis = () => (document.hidden ? timer && clearInterval(timer) : start());
  document.addEventListener("visibilitychange", vis);
  mark(0); start();
  return { go, get index() { return active; }, kill: () => { if (timer) clearInterval(timer); clicks.forEach((k) => k()); document.removeEventListener("visibilitychange", vis); gsap.killTweensOf(o.next); } };
}
