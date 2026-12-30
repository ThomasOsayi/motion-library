/* Pattern: offset-deck (see PATTERNS.md). No dependencies.
   A deck of tall cards (video stills, people stories) stacked to the right: the active card sits in front,
   each card behind it peeks out a fixed offset further right and a little shorter, with a dark veil; cards
   already seen slide off to the left and fade. Click a peeking card, drag / swipe sideways, or call next() /
   prev() to move; CSS transitions do the motion (.6s, Swiper's cards-effect feel). The active card gets
   .is-active so its play button and counter show.

   Markup: <div data-deck> <div data-deck-card>..</div> x n </div>   (cards absolutely stacked by CSS)
   const deck = offsetDeck(el, { offset: 20, shrink: 0.06, onChange: (i) => {} }); deck.destroy(); */

export type OffsetDeckOpts = { offset?: number; shrink?: number; duration?: number; visible?: number; onChange?: (i: number) => void };

export function offsetDeck(root: HTMLElement, o: OffsetDeckOpts = {}) {
  const cards = [...root.querySelectorAll<HTMLElement>("[data-deck-card]")];
  const off = o.offset ?? 20, shrink = o.shrink ?? 0.06, vis = o.visible ?? 3;
  const dur = o.duration ?? 0.6;
  let i = 0;
  const layout = () => {
    cards.forEach((c, k) => {
      const r = k - i;
      c.style.transition = `transform ${dur}s cubic-bezier(.25,.1,.25,1), opacity ${dur}s`;
      c.style.zIndex = String(cards.length - Math.abs(r));
      if (r < 0) { c.style.transform = `translate3d(-115%,0,0) scale(.9)`; c.style.opacity = "0"; }
      else { c.style.transform = `translate3d(${r * off}px,0,0) scale(${1 - r * shrink})`; c.style.opacity = r >= vis ? "0" : "1"; }
      c.classList.toggle("is-active", r === 0);
      c.setAttribute("aria-hidden", r === 0 ? "false" : "true");
    });
    o.onChange?.(i);
  };
  const go = (n: number) => { i = Math.max(0, Math.min(cards.length - 1, n)); layout(); };
  const onClick = (e: MouseEvent) => {
    if (moved) return;
    const c = (e.target as HTMLElement).closest<HTMLElement>("[data-deck-card]");
    if (!c) return; const k = cards.indexOf(c);
    if (k !== i) { e.preventDefault(); go(k); }
  };
  let x0 = 0, down = false, moved = false;
  const pd = (e: PointerEvent) => { down = true; moved = false; x0 = e.clientX; };
  const pm = (e: PointerEvent) => { if (down && Math.abs(e.clientX - x0) > 8) moved = true; };
  const pu = (e: PointerEvent) => {
    if (!down) return; down = false;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
    setTimeout(() => (moved = false), 0);
  };
  root.addEventListener("click", onClick);
  root.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu);
  layout();
  return {
    next: () => go(i + 1), prev: () => go(i - 1), go,
    get index() { return i; },
    destroy() {
      root.removeEventListener("click", onClick); root.removeEventListener("pointerdown", pd);
      removeEventListener("pointermove", pm); removeEventListener("pointerup", pu);
    },
  };
}
