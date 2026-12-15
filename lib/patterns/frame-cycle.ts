/* Pattern: card-frame-cycle (see PATTERNS.md). No dependencies.
   Product card that flips through its extra pictures while hovered, like a quick flipbook: the preview images are
   only loaded on the first hover (fine pointers only), and once all have loaded the card steps one frame every
   650ms (each frame fades in over 150ms linear on top of the main picture). Leaving the card, hiding the tab or
   reduced motion drops back to the main picture.

   Markup: a box holding the main <img> and N preview <img data-frame-src="..."> with opacity 0.
   const kill = frameCycle(card, { interval: 650 });
   CSS hook: img[data-frame-on="true"] { opacity: 1 } with transition: opacity .15s linear. */

export type FrameCycleOpts = { interval?: number; frames?: string; hoverTarget?: HTMLElement };

export function frameCycle(card: HTMLElement, o: FrameCycleOpts = {}) {
  const frames = [...card.querySelectorAll<HTMLImageElement>(o.frames ?? "img[data-frame-src]")];
  if (!frames.length) return () => {};
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const rm = matchMedia("(prefers-reduced-motion: reduce)");
  const target = o.hoverTarget ?? card;
  let loaded = 0, requested = false, over = false, i = 0, timer = 0;
  const show = (n: number) => frames.forEach((f, k) => (f.dataset.frameOn = String(n > 0 && (k === 0 || k === n - 1))));
  const stop = () => { clearInterval(timer); timer = 0; i = 0; show(0); };
  const start = () => {
    clearInterval(timer); timer = 0;
    if (!over || loaded < frames.length || rm.matches || document.hidden) { if (!over) stop(); return; }
    i = 0; show(1);
    timer = window.setInterval(() => { i = (i + 1) % frames.length; show(i + 1); }, o.interval ?? 650);
  };
  const load = () => {
    if (requested) return; requested = true;
    frames.forEach((f) => {
      f.addEventListener("load", () => { loaded++; start(); }, { once: true });
      f.src = f.dataset.frameSrc!;
    });
  };
  const enter = () => { if (!fine.matches || rm.matches) return; over = true; load(); start(); };
  const leave = () => { over = false; stop(); };
  const vis = () => start();
  target.addEventListener("pointerenter", enter);
  target.addEventListener("pointerleave", leave);
  target.addEventListener("focusin", enter);
  target.addEventListener("focusout", leave);
  document.addEventListener("visibilitychange", vis);
  return () => {
    clearInterval(timer);
    target.removeEventListener("pointerenter", enter); target.removeEventListener("pointerleave", leave);
    target.removeEventListener("focusin", enter); target.removeEventListener("focusout", leave);
    document.removeEventListener("visibilitychange", vis);
  };
}
