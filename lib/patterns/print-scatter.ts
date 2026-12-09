/* Pattern: print-scatter (see PATTERNS.md). Needs GSAP.
   A loader for makers, galleries and photographers. A screen-wide hairline draws across the middle, then a
   loose scatter of small numbered prints ("Fig. 1" ... "Fig. 8", top half anchored to the line from below,
   bottom half from above) pops in pair by pair from the outside in: each image scales .8 to 1 and its card
   fades in (.7s power3.inOut, pairs at 0 / .2 / .3 / .35s). At 2s the prints fade away (.4s) and the page
   assembles out of the centre of the screen: the hero frame grows from scale 0 at the screen centre into
   place, the two column rules grow from the centre (scaleY 0 to 1, starting 60% of the way to the centre),
   and the hairline and nav rule slide to their real rows (.8s power3.inOut, from 2.9s). The wordmark
   panels fade in and slide 100 design-px inwards from 3s.

   const tl = printScatter({ items, images, frame, rules, line, navLine, panels, unit });
   tl.play();  // returns a paused timeline; call play() once images and fonts are ready

   `items` and `images` must be ordered [top 1..4, bottom 8..5] so pairs are [0,7] [1,6] [2,5] [3,4].
   `unit` converts design px (1920-wide comp) to screen px. Pass only what you have; missing pieces are skipped. */

import gsap from "gsap";

export type PrintScatterOpts = {
  items: HTMLElement[];
  images: HTMLElement[];
  frame?: HTMLElement | null;
  /** [left rule, right rule] */
  rules?: HTMLElement[];
  /** the long horizontal rule under the hero */
  line?: HTMLElement | null;
  /** the rule under the nav */
  navLine?: HTMLElement | null;
  /** [left panel heading, right panel heading] */
  panels?: HTMLElement[];
  /** design px to screen px (default innerWidth / 1920) */
  unit?: number;
  /** when false, only the prints play and the whole overlay fades at 2s (phones and inner pages) */
  assemble?: boolean;
  overlay?: HTMLElement | null;
};

export function printScatter(o: PrintScatterOpts) {
  const ease = "power3.inOut";
  const { items: it, images: im } = o;
  const P = (a: number, b: number, arr: HTMLElement[]) => [arr[a], arr[b]].filter(Boolean);
  const tl = gsap.timeline({ paused: true });
  const pairs: [number, number, number, number][] = [
    [0, 7, 0, 0], [1, 6, 0.35, 0.4], [2, 5, 0.3, 0.3], [3, 4, 0.2, 0.2],
  ];
  pairs.forEach(([a, b, ts, ta], k) => {
    tl.fromTo(P(a, b, im), { scale: 0.8 }, { scale: 1, ease, duration: 0.7 }, ts);
    tl.fromTo(P(a, b, it), { autoAlpha: 0 }, { autoAlpha: 1, ease, duration: k === 3 ? 0.8 : 0.7 }, ta);
  });

  const W = innerWidth, H = innerHeight;
  const u = o.unit ?? W / 1920;
  if (o.assemble === false || !o.frame) {
    if (o.overlay) tl.fromTo(o.overlay, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.8, ease }, 2);
    return tl;
  }

  const f = o.frame.getBoundingClientRect();
  gsap.set(o.frame, { y: H / 2 - f.height / 2 - f.top, scale: 0, autoAlpha: 0 });
  if (o.line) {
    const r = o.line.getBoundingClientRect();
    gsap.set(o.line, { y: Math.round(H / 2 - r.top), scaleX: 0 });
  }
  if (o.navLine) {
    const r = o.navLine.getBoundingClientRect();
    gsap.set(o.navLine, { y: Math.round(H / 2 - r.top), autoAlpha: 0 });
  }
  const [rl, rr] = o.rules ?? [];
  if (rl) {
    const r = rl.getBoundingClientRect();
    const y = H / 2 - r.top - r.height / 2;
    gsap.set(rl, { y, x: 0.6 * (W / 2 - r.left - r.width / 2), scaleY: 0, transformOrigin: "center" });
    if (rr) gsap.set(rr, { y, x: 0.6 * (W / 2 - (W - r.left) - r.width / 2), scaleY: 0, transformOrigin: "center" });
  }

  tl.to(it, { autoAlpha: 0, ease, duration: 0.4 }, 2)
    .to(o.frame, { autoAlpha: 1, duration: 0.4, ease }, 2.91)
    .to(o.frame, { y: 0, scale: 1, duration: 0.8, ease }, 2.91);
  if (rl) tl.to([rl, rr].filter(Boolean), { y: 0, x: 0, scaleY: 1, duration: 0.8, ease }, 2.9);
  if (o.line) tl.to(o.line, { y: 0, duration: 0.8, ease }, 2.9);
  if (o.navLine) tl.to(o.navLine, { autoAlpha: 1, duration: 0.1 }, 2.9).to(o.navLine, { y: 0, duration: 0.8, ease }, 2.9);
  const [pl, pr] = o.panels ?? [];
  const wraps = [pl?.parentElement, pr?.parentElement].filter(Boolean) as HTMLElement[];
  if (wraps.length) tl.fromTo(wraps, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease }, 3);
  if (pr) tl.fromTo(pr, { x: 100 * u }, { x: 0, duration: 0.8, ease }, 3);
  if (pl) tl.fromTo(pl, { x: -100 * u }, { x: 0, duration: 0.8, ease }, 3);
  return tl;
}

/** draw the hairline from the centre before the prints arrive (power4.inOut, .5s) */
export function drawHairline(el: HTMLElement) {
  return gsap.to(el, { scaleX: 1, ease: "power4.inOut", duration: 0.5 });
}
