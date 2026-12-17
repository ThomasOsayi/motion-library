/* Pattern: cross-mask-hero (see PATTERNS.md). Needs gsap.
   A photo seen through a stepped checkerboard of rounded windows, the "plus" mask of a ticketing hero:
   the photo sits under an SVG overlay painted in the page colour. The overlay is a row of column groups;
   each group is one evenodd path (a solid strip with rounded holes punched where the photo should show).
   In the top and bottom rows the windows sit in one column of the pair, in the middle row in the other,
   so neighbouring windows only meet at their rounded corners and the painted strips pinch between them.

   const { viewBox, paths } = crossMaskPaths({ cols: 6, col: 150, height: 1400 });
   <div class="bg"><div data-wipe><img/></div>
     <svg viewBox={viewBox} style="color:var(--page)">{paths.map(d => <path d={d} fill="currentColor" fillRule="evenodd"/>)}</svg>
   </div>
   const tl = crossMaskIntro({ svg, paths: [...svg.querySelectorAll("path")], wipe, wipeInner: img });

   The intro slides the whole overlay in from the left, then each group except the last again from its own
   width (later groups first), while the photo is wiped in from the left by widening an overflow box (no
   clip-path tween). Defaults are the reference timings: overlay 1.3 s power3.out at .2 s, groups at .4 / .6 s,
   wipe 1.2 s power3.out at .3 s. */

import gsap from "gsap";

export type CrossMaskOpts = {
  /** number of columns (even: they are paired into groups) */
  cols?: number;
  /** column width in viewBox units */
  col?: number;
  /** viewBox height */
  height?: number;
  /** the two row boundaries as shares of the height */
  rows?: [number, number];
  /** corner radius of the windows */
  radius?: number;
  /** columns per group (each group becomes one path) */
  group?: number;
  /** 1 = the photo shows in the second column of each pair in the top row (default), 0 = the first */
  phase?: 0 | 1;
  /** how far the strips run past the top and bottom edges */
  bleed?: number;
  /** columns from this index on stay solid (no windows), e.g. where the photo ends */
  solidFrom?: number;
};

const rr = (x: number, y: number, w: number, h: number, r: number) => {
  // rounded rect drawn counter-clockwise so it cuts a hole in a clockwise strip
  const q = Math.min(r, w / 2, h / 2);
  return (
    `M${x + q} ${y}` +
    `A${q} ${q} 0 0 0 ${x} ${y + q}` +
    `V${y + h - q}` +
    `A${q} ${q} 0 0 0 ${x + q} ${y + h}` +
    `H${x + w - q}` +
    `A${q} ${q} 0 0 0 ${x + w} ${y + h - q}` +
    `V${y + q}` +
    `A${q} ${q} 0 0 0 ${x + w - q} ${y}Z`
  );
};

export function crossMaskPaths(o: CrossMaskOpts = {}) {
  const cols = o.cols ?? 6;
  const c = o.col ?? 150;
  const H = o.height ?? 1400;
  const [t0, t1] = o.rows ?? [0.39, 0.61];
  const r = o.radius ?? c * 0.25;
  const per = o.group ?? 2;
  const phase = o.phase ?? 1;
  const bleed = o.bleed ?? H * 0.2;
  const T = H * t0;
  const B = H * t1;
  const rowsY: [number, number][] = [
    [-bleed, T],
    [T, B],
    [B, H + bleed],
  ];
  const paths: string[] = [];
  for (let g = 0; g < cols; g += per) {
    const x0 = g * c;
    const w = Math.min(per, cols - g) * c;
    // the strip, clockwise
    // strips overlap by a hair so no seam shows between neighbours
    let d = `M${x0 - 0.75} ${-bleed}H${x0 + w + 0.75}V${H + bleed}H${x0 - 0.75}Z`;
    for (let k = 0; k < per && g + k < cols; k++) {
      const ci = g + k;
      rowsY.forEach(([ya, yb], ri) => {
        // checkerboard: in the middle row the photo sits in the other column
        const showsPhoto = ((ci + ri) % 2 === 1) === (phase === 1);
        if (!showsPhoto || ci >= (o.solidFrom ?? cols)) return;
        // windows on the outer rows run past the edges so only their inner corners round
        const ya2 = ri === 0 ? ya - r : ya;
        const yb2 = ri === 2 ? yb + r : yb;
        d += rr(ci * c, ya2, c, yb2 - ya2, r);
      });
    }
    paths.push(d);
  }
  return { viewBox: `0 0 ${cols * c} ${H}`, width: cols * c, height: H, paths };
}

export type CrossMaskIntroOpts = {
  svg: SVGElement;
  paths: SVGElement[];
  /** overflow box around the photo; its width grows 0 -> 100% */
  wipe?: HTMLElement | null;
  /** the photo inside the wipe box; kept at the full width while the box grows */
  wipeInner?: HTMLElement | null;
  delay?: number;
  duration?: number;
  ease?: string;
};

export function crossMaskIntro(o: CrossMaskIntroOpts) {
  const d = o.delay ?? 0;
  const dur = o.duration ?? 1.3;
  const ease = o.ease ?? "power3.out";
  const tl = gsap.timeline();
  tl.fromTo(o.svg, { xPercent: -100 }, { xPercent: 0, duration: dur, ease, delay: 0.2 + d }, 0);
  // all groups but the last (which sits under the copy) slide in again, the later ones first
  const moving = o.paths.slice(0, -1).reverse();
  moving.forEach((p, i) => {
    const box = (p as SVGGraphicsElement).getBBox?.();
    const w = box ? box.width : 300;
    tl.fromTo(p, { x: -w }, { x: 0, duration: dur, ease, delay: 0.4 + i * 0.2 + d }, 0);
  });
  if (o.wipe) {
    const box = o.wipe;
    const inner = o.wipeInner;
    const full = box.offsetWidth;
    if (inner) gsap.set(inner, { width: full });
    tl.fromTo(
      box,
      { width: 0 },
      {
        width: full,
        duration: 1.2,
        ease,
        delay: 0.3 + d,
        onComplete: () => {
          gsap.set(box, { clearProps: "width" });
          if (inner) gsap.set(inner, { clearProps: "width" });
        },
      },
      0,
    );
  }
  return tl;
}
