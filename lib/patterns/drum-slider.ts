/* Pattern: drum-slider (see PATTERNS.md). Needs gsap.
   A vertical slider on a drum: the active slide faces you, the previous one has rolled up and away
   (rotateX, pushed back in z) and the next waits below, like a combination-lock wheel seen from the
   front. Clicking the top or bottom half of the frame (or prev/next buttons) rolls it one step; bullet
   lines show the position; optional autoplay with a progress hook. Container needs perspective.

   const d = drumSlider(list, items, { y: 30, z: 20, rx: 60, fade: false, onChange: (i) => ... });
   d.next() / d.prev() / d.go(i) / d.kill() */

import gsap from "gsap";

export type DrumOpts = {
  y?: number;          // em offset of neighbours (default 30)
  z?: number;          // em push back (default 20)
  rx?: number;         // degrees (default 60)
  fade?: boolean;      // neighbours fully transparent (default false)
  duration?: number;   // default .725
  ease?: string;
  autoplay?: number;   // seconds per slide, 0 = off
  onChange?: (i: number) => void;
  onProgress?: (p: number) => void;
};

export function drumSlider(list: HTMLElement, items: HTMLElement[], o: DrumOpts = {}) {
  const N = items.length, Y = o.y ?? 30, Z = o.z ?? 20, RX = o.rx ?? 60;
  let cur = 0, busy = false, auto: gsap.core.Tween | null = null;
  const rel = (i: number, c: number) => { let r = (((i - c) % N) + N) % N; if (r > Math.floor(N / 2)) r -= N; return Math.max(-2, Math.min(2, r)); };
  const pose = (r: number) => {
    if (r === 0) return { y: "0em", z: "0em", rotationX: 0, opacity: 1 };
    const sg = r < 0 ? 1 : -1; // previous slides sit below? (reference: -1 => below-back rotated -rx)
    const far = Math.abs(r) === 2;
    return { y: `${sg * Y}em`, z: `-${Z}em`, rotationX: -sg * RX, opacity: far || o.fade ? 0 : 1 };
  };
  const flag = () => items.forEach((el, i) => {
    const a = i === cur;
    el.setAttribute("aria-hidden", a ? "false" : "true");
    el.style.zIndex = a ? "2" : "1";
    el.style.pointerEvents = a ? "auto" : "none";
  });
  items.forEach((el, i) => gsap.set(el, { transformOrigin: "50% 50%", force3D: true, ...pose(rel(i, 0)) }));
  flag();
  function go(i: number) {
    i = ((i % N) + N) % N;
    if (i === cur || busy) return;
    busy = true; cur = i; flag(); o.onChange?.(cur);
    items.forEach((el, k) => gsap.to(el, { ...pose(rel(k, cur)), duration: o.duration ?? 0.725, ease: o.ease ?? "power3.inOut", overwrite: true }));
    gsap.delayedCall((o.duration ?? 0.725) * 0.6, () => { busy = false; });
    restart();
  }
  function restart() {
    if (!o.autoplay) return;
    auto?.kill();
    const p = { v: 0 };
    auto = gsap.to(p, { v: 1, duration: o.autoplay, ease: "none", onUpdate: () => o.onProgress?.(p.v), onComplete: () => go(cur + 1) });
  }
  restart();
  return {
    go, next: () => go(cur + 1), prev: () => go(cur - 1), get index() { return cur; },
    pause: () => auto?.pause(), resume: () => auto?.resume(),
    kill() { auto?.kill(); gsap.killTweensOf(items); void list; },
  };
}
