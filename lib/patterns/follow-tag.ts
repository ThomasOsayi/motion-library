/* Pattern: follow-tag (see PATTERNS.md). Needs gsap.
   A label (a name tag with a pointer arrow, like a multiplayer cursor) rests inside a card and
   follows the mouse while the pointer is over the card, eased; it glides home on leave and keeps
   tracking while the page scrolls under a still mouse. Fine pointers only (no-op on touch).

   const kill = followTag(card, card.querySelector(".tag")!, { offsetX: 0.08, offsetY: 0.4 }); */

import gsap from "gsap";

export type FollowTagOpts = {
  /** offset from the pointer as a fraction of the tag's own width / height */ offsetX?: number; offsetY?: number;
  duration?: number; ease?: string; homeEase?: string;
};

export function followTag(area: HTMLElement, tag: HTMLElement, o: FollowTagOpts = {}) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const ox = o.offsetX ?? 0.08, oy = o.offsetY ?? 0.4, du = o.duration ?? 0.5;
  let inside = false, last: { x: number; y: number } | null = null;
  gsap.set(tag, { x: 0, y: 0 });
  const go = () => {
    if (!last) return;
    const a = area.getBoundingClientRect();
    const cx = gsap.getProperty(tag, "x") as number, cy = gsap.getProperty(tag, "y") as number;
    const t = tag.getBoundingClientRect();
    const homeX = t.left - cx - a.left, homeY = t.top - cy - a.top;
    gsap.to(tag, { x: last.x - a.left - homeX + ox * t.width, y: last.y - a.top - homeY + oy * t.height, duration: du, ease: o.ease ?? "power3.out", overwrite: "auto" });
  };
  const enter = (e: MouseEvent) => { inside = true; last = { x: e.clientX, y: e.clientY }; go(); };
  const move = (e: MouseEvent) => { last = { x: e.clientX, y: e.clientY }; go(); };
  const leave = () => { inside = false; gsap.to(tag, { x: 0, y: 0, duration: du, ease: o.homeEase ?? "power3.inOut", overwrite: "auto" }); };
  const scroll = () => { if (inside) go(); };
  area.addEventListener("mouseenter", enter);
  area.addEventListener("mousemove", move);
  area.addEventListener("mouseleave", leave);
  window.addEventListener("scroll", scroll, { passive: true });
  return () => {
    area.removeEventListener("mouseenter", enter);
    area.removeEventListener("mousemove", move);
    area.removeEventListener("mouseleave", leave);
    window.removeEventListener("scroll", scroll);
    gsap.killTweensOf(tag);
  };
}
