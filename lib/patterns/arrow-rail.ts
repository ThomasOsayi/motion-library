/* Pattern: arrow-rail (see PATTERNS.md). No dependencies.
   Native horizontal card rail (overflow-x: auto + scroll-snap) with Prev / Next arrow buttons, like
   museum and venue "highlights" carousels. Touch and trackpads scroll it natively; the arrows scroll by one
   card (card width + gap, or `step` cards) with smooth behaviour, and each arrow gets `disabled` (style it
   at opacity .35) when the rail sits at that end. Optional mouse drag for desktop mice.

   The track should be the scrolling element; its first child list holds the cards. Give the list
   padding-inline equal to the page gutter so the first card lines up with the content column and the last
   card can scroll fully into view (the rail peeks past the right edge).

   const kill = arrowRail(track, { prev: prevBtn, next: nextBtn, card: "li", drag: true });

   CSS it expects (sketch):
     .rail { overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; }
     .rail li { scroll-snap-align: start; scroll-margin-inline-start: var(--gutter); flex: 0 0 auto; }
     .rail-btn:disabled { opacity: .35; cursor: default; } */

export type ArrowRailOptions = {
  prev?: HTMLElement | null;
  next?: HTMLElement | null;
  card?: string;      // selector for one card, used to measure the step ("li")
  step?: number;      // cards per click (1)
  drag?: boolean;     // mouse drag to scroll on fine pointers (false)
  reduced?: boolean;  // jump instead of smooth scrolling
  onChange?: (atStart: boolean, atEnd: boolean) => void;
};

export function arrowRail(track: HTMLElement, o: ArrowRailOptions = {}) {
  const step = o.step ?? 1;
  const measure = () => {
    const card = track.querySelector<HTMLElement>(o.card ?? "li");
    if (!card) return track.clientWidth * 0.8;
    const list = card.parentElement!;
    const gap = parseFloat(getComputedStyle(list).columnGap || "0") || 0;
    return (card.offsetWidth + gap) * step;
  };
  const setDisabled = (b: HTMLElement | null | undefined, v: boolean) => {
    if (!b) return;
    if (b instanceof HTMLButtonElement) b.disabled = v;
    b.setAttribute("aria-disabled", String(v));
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 2;
    const atEnd = track.scrollLeft >= max - 2;
    setDisabled(o.prev, atStart);
    setDisabled(o.next, atEnd);
    o.onChange?.(atStart, atEnd);
  };
  const go = (dir: 1 | -1) => {
    track.scrollBy({ left: dir * measure(), behavior: o.reduced ? "auto" : "smooth" });
  };
  const onPrev = () => go(-1);
  const onNext = () => go(1);
  o.prev?.addEventListener("click", onPrev);
  o.next?.addEventListener("click", onNext);
  track.addEventListener("scroll", update, { passive: true });
  const ro = new ResizeObserver(update);
  ro.observe(track);
  update();

  // optional mouse drag: turns snapping off while dragging, restores it after so the rail settles on a card
  let down = false, sx = 0, sl = 0, moved = 0;
  const pd = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; sx = e.clientX; sl = track.scrollLeft; moved = 0;
  };
  const pm = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - sx;
    moved = Math.max(moved, Math.abs(dx));
    if (moved > 4) { track.style.scrollSnapType = "none"; track.style.scrollBehavior = "auto"; track.classList.add("is-dragging"); }
    track.scrollLeft = sl - dx;
  };
  const pu = () => {
    if (!down) return;
    down = false;
    track.classList.remove("is-dragging");
    track.style.removeProperty("scroll-snap-type");
    track.style.removeProperty("scroll-behavior");
  };
  const click = (e: MouseEvent) => { if (moved > 4) { e.preventDefault(); e.stopPropagation(); moved = 0; } };
  if (o.drag && matchMedia("(pointer: fine)").matches) {
    track.addEventListener("pointerdown", pd);
    addEventListener("pointermove", pm);
    addEventListener("pointerup", pu);
    track.addEventListener("click", click, true);
    track.addEventListener("dragstart", (e) => e.preventDefault());
  }

  return () => {
    o.prev?.removeEventListener("click", onPrev);
    o.next?.removeEventListener("click", onNext);
    track.removeEventListener("scroll", update);
    ro.disconnect();
    track.removeEventListener("pointerdown", pd);
    removeEventListener("pointermove", pm);
    removeEventListener("pointerup", pu);
    track.removeEventListener("click", click, true);
  };
}
