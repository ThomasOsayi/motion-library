/* Pattern: focus-list (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A tall list of giant names where only the one crossing the middle of the screen is at full ink and every
   other name sits at 10% (100ms opacity flip). Each row owns a ScrollTrigger from "top center" to
   "bottom center"; hovering a row (fine pointers) overrides the scroll focus until the pointer leaves.
   `onChange(i)` lets the page crossfade a matching tile (sticky square beside the list in the reference).

   const kill = focusList(listEl, { onChange: (i) => tiles.forEach((t, k) => t.classList.toggle("on", k === i)) });
   CSS: [data-focus] { opacity: .1; transition: opacity .1s } [data-focus].is-on { opacity: 1 }
*/

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type FocusListOpts = { onChange?: (i: number) => void; activeClass?: string; reduced?: boolean };

export function focusList(list: HTMLElement, o: FocusListOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const rows = Array.from(list.children) as HTMLElement[];
  const cls = o.activeClass ?? "is-on";
  let scrollIdx = 0, hoverIdx = -1, shown = -1;
  const apply = () => {
    const i = hoverIdx !== -1 ? hoverIdx : scrollIdx;
    if (i === shown) return;
    shown = i;
    rows.forEach((r, k) => r.classList.toggle(cls, k === i));
    o.onChange?.(i);
  };
  const sts = rows.map((r, i) => ScrollTrigger.create({
    trigger: r, start: "top center", end: "bottom center",
    onToggle: (self) => { if (self.isActive) { scrollIdx = i; apply(); } },
  }));
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const offs: (() => void)[] = [];
  if (fine) rows.forEach((r, i) => {
    const en = () => { hoverIdx = i; apply(); }, le = () => { hoverIdx = -1; apply(); };
    r.addEventListener("pointerenter", en); r.addEventListener("pointerleave", le);
    offs.push(() => { r.removeEventListener("pointerenter", en); r.removeEventListener("pointerleave", le); });
  });
  apply();
  return () => { sts.forEach((s) => s.kill()); offs.forEach((f) => f()); };
}
