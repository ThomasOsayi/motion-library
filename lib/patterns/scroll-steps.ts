/* Pattern: scroll-steps (see PATTERNS.md). No dependencies.
   A pinned (sticky) stage swaps a stack of text blocks as scroll progress moves through it: each block
   owns an equal window of the progress, fades and lifts in at the start of its window and out at the
   end, so only one is readable at a time. Call it from any scroll callback (ScrollTrigger onUpdate,
   a scroll listener); it returns the active index so you can drive a timeline bar or dots.

   const set = scrollSteps([...stage.querySelectorAll("[data-step]")], { fade: 0.22, lift: 24 });
   ScrollTrigger.create({ trigger: section, start: "top top", end: "bottom bottom", onUpdate: (s) => set(s.progress) }); */

export type ScrollStepsOpts = {
  /** share of each block's window spent fading in and out */
  fade?: number;
  /** px the block travels while fading */
  lift?: number;
  /** keep the first block fully shown at progress 0 and the last at 1 */
  holdEnds?: boolean;
  /** extra windows of empty progress before the first block / after the last */
  lead?: number;
  tail?: number;
};

export function scrollSteps(blocks: HTMLElement[], o: ScrollStepsOpts = {}) {
  const fade = o.fade ?? 0.22, lift = o.lift ?? 24, hold = o.holdEnds ?? true;
  const lead = o.lead ?? 0, tail = o.tail ?? 0;
  const n = blocks.length;
  const slots = n + lead + tail;
  let lastActive = -2;
  blocks.forEach((b) => { b.style.willChange = "opacity, transform"; });
  return (p: number) => {
    const x = Math.max(0, Math.min(0.99999, p)) * slots - lead;
    let active = -1;
    blocks.forEach((b, i) => {
      const t = x - i; // 0..1 inside this block's window
      let a = 0, y = 0;
      if (t >= 0 && t < 1) {
        active = i;
        if (t < fade && !(hold && i === 0 && lead === 0)) { a = t / fade; y = (1 - a) * lift; }
        else if (t > 1 - fade && !(hold && i === n - 1 && tail === 0)) { a = (1 - t) / fade; y = -(1 - a) * lift; }
        else a = 1;
      }
      b.style.opacity = a.toFixed(3);
      b.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
      b.style.visibility = a > 0.001 ? "visible" : "hidden";
    });
    if (active !== lastActive) lastActive = active;
    return active;
  };
}
