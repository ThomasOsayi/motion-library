/* Pattern: shift-gallery (see PATTERNS.md). No dependencies.
   A product gallery that shows one picture at a time in a clipped frame and is dragged (mouse, pen or touch)
   or stepped with the arrow keys. The row of items slides .49s cubic-bezier(.42,0,.1,.89); inside each item the
   picture is offset by a few columns in the opposite direction (before-active +shift, after-active -shift) and
   eases back to 0 as it becomes active, so the incoming picture seems to slide in slower than its frame.
   Inactive items carry a faint dark veil (CSS: .is-active::after opacity 0).
   Under `mobileBelow` it does nothing: let CSS turn the row into a native scroll-snap strip instead.

   const g = shiftGallery(root, { items: ".qg-item", track: ".qg-track", shift: () => innerWidth / 12 * 3 }); g.go(2); g.kill();
   Exposes root.dataset.index; fires onChange(i). */

export type ShiftGalleryOpts = {
  track: string;
  items: string;
  /** px the inner picture is offset for neighbours (reference: 3 of 12 columns) */
  shift?: () => number;
  mobileBelow?: number;
  onChange?: (i: number) => void;
};

export function shiftGallery(root: HTMLElement, o: ShiftGalleryOpts) {
  const track = root.querySelector<HTMLElement>(o.track)!;
  const items = [...root.querySelectorAll<HTMLElement>(o.items)];
  const shift = o.shift ?? (() => innerWidth / 4);
  const mobileBelow = o.mobileBelow ?? 836;
  let index = 0, startX = 0, startY = 0, dx = 0, dragging = false, axis: "x" | "y" | null = null;
  const on = () => innerWidth >= mobileBelow;

  const paint = (animate: boolean) => {
    if (!on()) { track.style.transform = ""; items.forEach((it) => { it.classList.remove("is-before", "is-after"); it.style.removeProperty("--qg-shift"); }); return; }
    const w = items[0].offsetWidth;
    track.style.transition = animate ? "" : "none";
    track.style.transform = `translateX(${-index * w + dx}px)`;
    items.forEach((it, i) => {
      it.classList.toggle("is-active", i === index);
      it.classList.toggle("is-before", i < index);
      it.classList.toggle("is-after", i > index);
      it.style.setProperty("--qg-shift", `${shift()}px`);
    });
    root.dataset.index = String(index);
  };
  const go = (i: number) => {
    const n = Math.max(0, Math.min(items.length - 1, i));
    if (n !== index) { index = n; o.onChange?.(index); }
    paint(true);
  };

  const down = (e: PointerEvent) => {
    if (!on() || e.button > 0) return;
    dragging = true; axis = e.pointerType === "mouse" ? "x" : null; startX = e.clientX; startY = e.clientY; dx = 0;
    root.classList.add("is-grabbing");
    if (axis === "x") { root.setPointerCapture(e.pointerId); e.preventDefault(); }
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    const mx = e.clientX - startX, my = e.clientY - startY;
    if (!axis) { if (Math.abs(mx) < 6 && Math.abs(my) < 6) return; axis = Math.abs(mx) > Math.abs(my) ? "x" : "y"; if (axis === "y") { dragging = false; root.classList.remove("is-grabbing"); return; } root.setPointerCapture(e.pointerId); }
    dx = mx * 0.6; paint(false);
  };
  const up = () => {
    if (!dragging) return;
    dragging = false; root.classList.remove("is-grabbing");
    const w = items[0].offsetWidth, d = dx; dx = 0;
    if (d < -w * 0.1) go(index + 1); else if (d > w * 0.1) go(index - 1); else paint(true);
  };
  const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") { go(index + 1); e.preventDefault(); } if (e.key === "ArrowLeft") { go(index - 1); e.preventDefault(); } };
  const click = (e: MouseEvent) => { if (Math.abs(e.clientX - startX) > 6 && on()) { e.preventDefault(); e.stopPropagation(); } };
  const resize = () => paint(false);

  root.style.touchAction = "pan-y";
  root.addEventListener("pointerdown", down); root.addEventListener("pointermove", move);
  root.addEventListener("pointerup", up); root.addEventListener("pointercancel", up);
  root.addEventListener("keydown", key); root.addEventListener("click", click, true);
  root.addEventListener("dragstart", (e) => e.preventDefault());
  addEventListener("resize", resize);
  paint(false);
  return {
    go, get index() { return index; },
    kill() {
      root.removeEventListener("pointerdown", down); root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up); root.removeEventListener("pointercancel", up);
      root.removeEventListener("keydown", key); root.removeEventListener("click", click, true);
      removeEventListener("resize", resize);
    },
  };
}
