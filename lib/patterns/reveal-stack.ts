/* Pattern: reveal-stack (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Full-screen photos stacked in a pinned stage; scrolling raises each next photo from the bottom edge
   while the photo itself stays put (the box grows, its inner layer is anchored to the stage bottom), so
   it reads as a curtain of images being uncovered. One shared copy area switches to the matching text
   once the new photo has risen past `switchAt`, and a progress value drives any bar or counter.
   Markup: a tall section (n x 100vh) holding a sticky 100vh stage; each layer = a clip box
   (position:absolute; bottom:0; overflow:hidden) with an inner box (position:absolute; bottom:0; height = stage).
   No clip-path tweens: only box heights change. For reduced motion skip it and lay the panels out normally. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type RevealStackOpts = {
  section: HTMLElement;        // the tall scroll container
  clips: HTMLElement[];        // clip boxes for layers 1..n-1 (layer 0 is always fully shown)
  switchAt?: number;           // 0..1 rise of a layer at which it becomes the active one (default .3)
  onIndex?: (i: number, prev: number) => void;
  onProgress?: (p: number) => void;
  start?: string;              // ScrollTrigger start (default "top top")
  end?: string;                // ScrollTrigger end (default "bottom bottom")
};

export function makeRevealStack(o: RevealStackOpts) {
  const n = o.clips.length + 1, sw = o.switchAt ?? 0.3;
  let idx = 0;
  const set = (p: number) => {
    const t = p * (n - 1);
    let active = 0;
    o.clips.forEach((c, k) => {
      const q = gsap.utils.clamp(0, 1, t - k);
      c.style.height = `${(q * 100).toFixed(3)}%`;
      if (q >= sw) active = k + 1;
    });
    if (active !== idx) { const prev = idx; idx = active; o.onIndex?.(active, prev); }
    o.onProgress?.(p);
  };
  set(0);
  const st = ScrollTrigger.create({
    trigger: o.section, start: o.start ?? "top top", end: o.end ?? "bottom bottom",
    onUpdate: (s) => set(s.progress), onRefresh: (s) => set(s.progress),
  });
  return {
    get index() { return idx; },
    trigger: st,
    kill() { st.kill(); o.clips.forEach((c) => { c.style.height = ""; }); },
  };
}
