/* Pattern: card-quick-panel (see PATTERNS.md). No dependencies.
   Shop product card whose picture is a small scroll-snap slider (packshot, then worn shots). On fine pointers,
   hovering the picture fades in two chevron arrows (.15s) and slides a white quick panel up 6px (.2s) with the
   materials as swatches, the sizes and the price; the arrows step the slider one frame (smooth scroll, instant
   under reduced motion) and wrap around; the mouse can also drag the track (snap is paused while dragging and
   settles on the nearest frame). Touch keeps a native swipe and 2px dash dots that follow the frame.

   const kill = quickCard(cardMediaEl, { drag: true });
   Markup inside the media element:
     .qc-track > .qc-slide*        (overflow-x: auto; scroll-snap-type: x mandatory)
     [data-qc="prev"], [data-qc="next"]   arrow buttons
     .qc-dots > .qc-dot*           optional, gets .is-active
   CSS (in the replica): arrows and panel hidden by default and shown on `.media:hover` / `:has(:focus-visible)`. */

export type QuickCardOptions = { drag?: boolean; loop?: boolean; reduced?: boolean };

export function quickCard(root: HTMLElement, o: QuickCardOptions = {}): () => void {
  const track = root.querySelector<HTMLElement>(".qc-track");
  if (!track) return () => {};
  const slides = [...track.children] as HTMLElement[];
  const dots = [...root.querySelectorAll<HTMLElement>(".qc-dot")];
  const reduced = o.reduced ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loop = o.loop ?? true;
  const offs: (() => void)[] = [];
  const on = (el: EventTarget, ev: string, fn: EventListener, opt?: AddEventListenerOptions) => {
    el.addEventListener(ev, fn, opt);
    offs.push(() => el.removeEventListener(ev, fn, opt));
  };

  const index = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  const go = (i: number) => {
    const n = slides.length;
    if (loop) i = (i + n) % n; else i = Math.max(0, Math.min(n - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };
  const paint = () => { const i = index(); dots.forEach((d, k) => d.classList.toggle("is-active", k === i)); };

  root.querySelectorAll<HTMLElement>("[data-qc]").forEach((b) => {
    on(b, "click", (e) => { e.preventDefault(); e.stopPropagation(); go(index() + (b.dataset.qc === "next" ? 1 : -1)); });
  });
  on(track, "scroll", paint, { passive: true });
  paint();

  if (o.drag !== false) {
    let x0 = 0, s0 = 0, down = false, moved = false;
    on(track, "pointerdown", ((e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; x0 = e.clientX; s0 = track.scrollLeft;
    }) as EventListener);
    on(window, "pointermove", ((e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 4) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = s0 - dx;
    }) as EventListener);
    on(window, "pointerup", (() => {
      if (!down) return;
      down = false;
      if (!moved) return;
      const i = index();
      track.classList.remove("is-dragging");
      go(i);
    }) as EventListener);
    // a drag must not follow the card link
    on(track, "click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, { capture: true });
    on(track, "dragstart", (e) => e.preventDefault());
  }

  return () => offs.forEach((f) => f());
}
