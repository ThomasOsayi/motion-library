/* Pattern: pixel-hover-reveal (see PATTERNS.md). Needs gsap.
   Hovering a card fades in a set of square "pixel" cells drawn over its photo (SVG rects or grid spans), each after
   its own random delay (.01 to .3s, .5s power3.out), and leaving plays the same timeline backwards, so the photo
   breaks into mosaic and mends again. Use it two ways: a strip of cells growing from one edge of a food photo
   around a label block, or a full 14 x 14 grid that leaves a silhouette of see-through cells over a portrait.
   Fine pointers at or above minWidth (992px) only; below that the cells keep their CSS state (show them as a static
   pattern on the strip, hide them on the full grid).

   const kill = pixelHover([...cards], ".pixel"); kill(); */

import gsap from "gsap";

export type PixelHoverOptions = { minWidth?: number; delay?: [number, number]; duration?: number; ease?: string };

export function pixelHover(cards: HTMLElement[], cellSelector = ".pixel", o: PixelHoverOptions = {}) {
  if (!matchMedia(`(min-width: ${o.minWidth ?? 992}px) and (hover: hover)`).matches) return () => {};
  const [d0, d1] = o.delay ?? [0.01, 0.3];
  const offs = cards.map((card) => {
    const cells = card.querySelectorAll(cellSelector);
    gsap.set(cells, { y: 0, alpha: 0 });
    const tl = gsap.timeline({ paused: true });
    cells.forEach((c) => tl.to(c, { alpha: 1, y: 0, duration: o.duration ?? 0.5, delay: gsap.utils.random(d0, d1), ease: o.ease ?? "power3.out" }, 0));
    const on = () => tl.play(), off = () => tl.reverse();
    card.addEventListener("mouseenter", on);
    card.addEventListener("mouseleave", off);
    return () => { card.removeEventListener("mouseenter", on); card.removeEventListener("mouseleave", off); tl.kill(); gsap.set(cells, { clearProps: "all" }); };
  });
  return () => offs.forEach((k) => k());
}
