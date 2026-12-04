/* Pattern: sticky-index (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Turns scroll progress through a tall (usually sticky) block into "which item is current". The block is
   split into n equal slices; the item for the current slice gets the active class, its neighbours get prev /
   next classes (wrapping), so CSS can do the rest: a stack of circles where the one crossing the middle
   turns yellow, a caption that swaps line by line, a step list. Only class changes, no per-frame styles.

   const st = stickyIndex({ trigger: wrap, items: [...lis], start: "top top", end: "bottom bottom" });
   // optional: onProgress(p) to drive something continuous (a circle that scales up in the first 10%)
   st.kill() on cleanup.

   Create it after any pins above it (ScrollTrigger order). */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type StickyIndexOpts = {
  trigger: Element;
  items: Element[];
  start?: string | (() => string);
  end?: string | (() => string);
  active?: string;   // class names
  prev?: string | null;
  next?: string | null;
  initial?: number;  // index shown before the block is reached (default 0, -1 for none)
  onIndex?: (i: number, prev: number) => void;
  onProgress?: (p: number) => void;
  onToggle?: (isActive: boolean, self: ScrollTrigger) => void;
};

export function stickyIndex(o: StickyIndexOpts) {
  const n = o.items.length;
  const A = o.active ?? "is-active", P = o.prev === undefined ? "is-prev" : o.prev, N = o.next === undefined ? "is-next" : o.next;
  let cur = -2;
  const set = (i: number) => {
    if (i === cur) return;
    const was = cur;
    cur = i;
    o.items.forEach((el, k) => {
      el.classList.toggle(A, k === i);
      if (P) el.classList.toggle(P, i >= 0 && k === (i - 1 + n) % n && n > 2);
      if (N) el.classList.toggle(N, i >= 0 && k === (i + 1) % n && n > 2);
    });
    o.onIndex?.(i, was);
  };
  set(o.initial ?? 0);
  return ScrollTrigger.create({
    trigger: o.trigger,
    start: o.start ?? "top top",
    end: o.end ?? "bottom bottom",
    invalidateOnRefresh: true,
    onUpdate: (s) => {
      set(Math.min(n - 1, Math.max(0, Math.floor(s.progress * n))));
      o.onProgress?.(s.progress);
    },
    onToggle: (s) => o.onToggle?.(s.isActive, s),
  });
}
