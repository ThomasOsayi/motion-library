/* Pattern: stepped-title (see PATTERNS.md). Needs gsap.
   Big serif words on staggered rows (GLOW / FLOW / YOGA on yogabynina.com) that rise out of an
   overflow-hidden mask while their row un-skews, one row after another. The skew makes each word
   look like it swings up into place rather than sliding. Also used for menu titles (smaller skew)
   and, reversed, for their exit.

   markup per row:  <div class="row">  <- skewed (rows[])
                      <div style="overflow:hidden"><h1 class="word">GLOW</h1></div>   <- moved (inner)
                    </div>

   steppedTitleSet(rows);                       // hidden state
   const tl = steppedTitleIn(rows, { delay: 1 }); // rise in
   steppedTitleOut(rows).then(...)              // tip forward and drop back into the mask */

import gsap from "gsap";

export type SteppedOpts = {
  /** selector of the moving element inside each row (default: the last descendant with text, ".st-word" if present) */
  inner?: string;
  /** starting skew [x, y] in deg (default [-5, -12]) */
  skew?: [number, number];
  /** starting offset in % of the word height (default 100) */
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  moveEase?: string;
  skewEase?: string;
  fade?: boolean;
};

const innerOf = (row: HTMLElement, sel?: string) =>
  (sel ? row.querySelector<HTMLElement>(sel) : row.querySelector<HTMLElement>(".st-word")) ?? (row.firstElementChild?.firstElementChild as HTMLElement) ?? row;

export function steppedTitleSet(rows: HTMLElement[], o: SteppedOpts = {}) {
  const [sx, sy] = o.skew ?? [-5, -12];
  rows.forEach((r) => {
    gsap.set(r, { skewX: sx, skewY: sy });
    gsap.set(innerOf(r, o.inner), { yPercent: o.y ?? 100, opacity: o.fade === false ? 1 : 0 });
  });
}

export function steppedTitleIn(rows: HTMLElement[], o: SteppedOpts = {}) {
  const d = o.duration ?? 1, st = o.stagger ?? 0.2;
  const tl = gsap.timeline({ delay: o.delay ?? 0 });
  rows.forEach((r, i) => {
    const inner = innerOf(r, o.inner);
    tl.to(r, { skewX: 0, skewY: 0, duration: d, ease: o.skewEase ?? "quart.out" }, i * st)
      .to(inner, { yPercent: 0, duration: d, ease: o.moveEase ?? "quint.out" }, i * st);
    if (o.fade !== false) tl.to(inner, { opacity: 1, duration: d, ease: "power1.out" }, i * st);
  });
  return tl;
}

/** exit: words tip forward (skew [3,-6]) and fall to `y`% while fading */
export function steppedTitleOut(rows: HTMLElement[], o: SteppedOpts = {}) {
  const [sx, sy] = o.skew ?? [3, -6];
  const d = o.duration ?? 1.2;
  const tl = gsap.timeline({ delay: o.delay ?? 0 });
  rows.forEach((r) => {
    const inner = innerOf(r, o.inner);
    tl.to(r, { skewX: sx, skewY: sy, duration: d, ease: "quart.out" }, 0)
      .to(inner, { yPercent: o.y ?? 130, duration: d, ease: "quart.out" }, 0)
      .to(inner, { opacity: 0, duration: 0.5, ease: "quart.out" }, 0);
  });
  return tl;
}
