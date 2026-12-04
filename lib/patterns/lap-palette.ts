/* Pattern: lap-palette (see PATTERNS.md). Needs gsap + ScrollTrigger + Lenis.
   An endless page: Lenis runs with `infinite: true` and the last section is a pixel-identical clone of the first,
   so when the scroll wraps from the bottom back to 0 nothing jumps. Every time the clone reaches the middle of the
   screen (once per lap, going down) the page swaps to the next colour pairing by tweening two CSS custom
   properties on the root, so each lap reads as a new edition of the same page.

   const lap = attachLapPalette({
     root, clone: footerEl, palettes: [{ dark: "#0a6f74", light: "#cde8e6" }, ...],
     vars: { dark: "--dk", light: "--lt" }, duration: 2,
   });
   const lenis = makeLoopLenis();   // Lenis with infinite + syncTouch so phones loop too
   lap.kill(); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export type LapPalette = { dark: string; light: string };
export type LapPaletteOpts = {
  root: HTMLElement;
  clone: Element;
  palettes: LapPalette[];
  vars?: { dark: string; light: string };
  /** where the clone's top must be for the swap; ScrollTrigger start syntax */
  start?: string;
  duration?: number;
  onLap?: (lap: number, p: LapPalette) => void;
};

export function attachLapPalette(o: LapPaletteOpts) {
  const v = o.vars ?? { dark: "--dark", light: "--light" };
  let lap = 0;
  const st = ScrollTrigger.create({
    trigger: o.clone, start: o.start ?? "top center",
    onEnter: () => {
      const p = o.palettes[lap % o.palettes.length];
      lap++;
      gsap.to(o.root, { [v.dark]: p.dark, [v.light]: p.light, duration: o.duration ?? 2, ease: "power2.inOut", overwrite: "auto" });
      o.onLap?.(lap, p);
    },
  });
  return { kill: () => st.kill(), get lap() { return lap; } };
}

/** Lenis for an endless page; drives ScrollTrigger from gsap's ticker. Returns lenis and a cleanup. */
export function makeLoopLenis(opts: Partial<ConstructorParameters<typeof Lenis>[0]> = {}) {
  const lenis = new Lenis({
    duration: 1, infinite: true, syncTouch: true, touchMultiplier: 2, smoothWheel: true,
    easing: (x) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x)), ...opts,
  });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return { lenis, kill: () => { gsap.ticker.remove(tick); lenis.destroy(); } };
}
