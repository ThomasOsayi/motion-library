/* Pattern: pixel-drop-mosaic (see PATTERNS.md). Needs gsap.
   A grid of square cells laid over the top of a hero photo (CSS grid, N equal columns, aspect-ratio 1 cells) drawn
   from a string map: "#" is a solid colour cell, "." is see-through, so the photo below reads as broken into mosaic
   tiles. On load every cell drops in from y -100px and alpha 0 after its own random delay (.1 to 1s, .5s power3.out),
   so the mosaic rains onto the photo. Skip the call (cells stay put) for reduced motion.

   mosaicMap(19, 15, seed, density)  -> string[] rows (or write the rows by hand)
   const kill = pixelDrop(gridEl.children); kill(); */

import gsap from "gsap";

export type PixelDropOptions = { y?: number; duration?: number; delay?: [number, number]; ease?: string };

export function pixelDrop(cells: ArrayLike<Element>, o: PixelDropOptions = {}) {
  const [d0, d1] = o.delay ?? [0.1, 1];
  const tweens = Array.from(cells).map((c) =>
    gsap.from(c, { y: o.y ?? -100, alpha: 0, duration: o.duration ?? 0.5, delay: gsap.utils.random(d0, d1), ease: o.ease ?? "power3.out" }),
  );
  return () => tweens.forEach((t) => t.revert());
}

/** Seeded mosaic map: density(row, col) gives the chance (0..1) that a cell is solid. */
export function mosaicMap(cols: number, rows: number, seed: number, density: (r: number, c: number) => number) {
  let s = seed >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  return Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (rnd() < density(r, c) ? "#" : ".")).join(""));
}

/** Flattens map rows into one boolean per cell (true = solid), in reading order. */
export const mosaicCells = (rows: string[]) => rows.join("").split("").map((ch) => ch === "#");
