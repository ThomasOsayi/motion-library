/* Pattern: drag-marquee (see PATTERNS.md). No dependencies.
   An endless row of cards that drifts sideways on its own, stops while the pointer rests on a card,
   and can be grabbed and flung with mouse or touch (vertical page scroll still works on touch).
   Children are cloned until the row is at least twice the viewport wide, then the offset wraps
   seamlessly every "set" width. Only one transform is written per frame.

   const kill = dragMarquee(track, { speed: 60, pauseOnHover: true });   // speed in px per second
   Markup: <div class="viewport" style="overflow:hidden"><div class="track" style="display:flex">...cards</div></div> */

export type DragMarqueeOpts = {
  speed?: number;        // px/s, negative drifts right
  pauseOnHover?: boolean;
  friction?: number;     // 0..1 fling decay per frame at 60fps
  itemSelector?: string; // what counts as a card for hover pause (default: direct children)
  drag?: boolean;        // false = drift and hover-pause only, no grab or fling (default true)
  onlyInView?: boolean;  // pause the loop while the track is off screen (default false)
};

export function dragMarquee(track: HTMLElement, o: DragMarqueeOpts = {}) {
  const speed = o.speed ?? 60, friction = o.friction ?? 0.93;
  const originals = [...track.children] as HTMLElement[];
  if (!originals.length) return () => {};
  const clones: HTMLElement[] = [];
  let setW = 0;
  const measure = () => {
    clones.forEach((c) => c.remove()); clones.length = 0;
    const first = originals[0], last = originals[originals.length - 1];
    const gap = parseFloat(getComputedStyle(last).marginRight) || parseFloat(getComputedStyle(track).columnGap) || 0;
    setW = last.offsetLeft + last.offsetWidth + gap - first.offsetLeft;
    const need = Math.ceil((innerWidth * 2) / Math.max(1, setW)) + 1;
    for (let k = 0; k < need; k++) originals.forEach((n) => { const c = n.cloneNode(true) as HTMLElement; c.setAttribute("aria-hidden", "true"); c.dataset.clone = ""; track.appendChild(c); clones.push(c); });
  };
  measure();
  let x = 0, v = 0, hovered = false, dragging = false, lastX = 0, lastT = 0, startX = 0, startY = 0, axis: "x" | "y" | null = null, raf = 0, prev = performance.now();
  const wrap = () => { if (setW > 0) { x %= setW; if (x > 0) x -= setW; } };
  let inView = true;
  const io = o.onlyInView ? new IntersectionObserver(([en]) => { inView = en.isIntersecting; }) : null;
  io?.observe(track);
  const loop = (t: number) => {
    const dt = Math.min(0.05, (t - prev) / 1000); prev = t;
    if (!inView) { raf = requestAnimationFrame(loop); return; }
    if (!dragging) {
      if (Math.abs(v) > 0.5) { x += v * dt; v *= Math.pow(friction, dt * 60); }
      else if (!(hovered && o.pauseOnHover !== false)) x -= speed * dt;
    }
    wrap();
    track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  const isItem = (e: Event) => { const t = e.target as HTMLElement; return o.itemSelector ? !!t.closest(o.itemSelector) : t !== track && track.contains(t); };
  const over = (e: Event) => { hovered = isItem(e); };
  const leave = () => { hovered = false; };
  const down = (e: PointerEvent) => {
    if (o.drag === false) return;
    dragging = true; axis = e.pointerType === "mouse" ? "x" : null; v = 0;
    startX = lastX = e.clientX; startY = e.clientY; lastT = performance.now();
    if (axis === "x") { track.setPointerCapture(e.pointerId); track.style.cursor = "grabbing"; e.preventDefault(); }
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    if (!axis) {
      const dx = Math.abs(e.clientX - startX), dy = Math.abs(e.clientY - startY);
      if (dx < 6 && dy < 6) return;
      axis = dx > dy ? "x" : "y";
      if (axis === "y") { dragging = false; return; }
      track.setPointerCapture(e.pointerId);
    }
    const now = performance.now(), dx = e.clientX - lastX;
    x += dx; v = (dx / Math.max(1, now - lastT)) * 1000; lastX = e.clientX; lastT = now;
  };
  const up = () => { if (!dragging) return; dragging = false; track.style.cursor = ""; if (performance.now() - lastT > 80) v = 0; };
  const click = (e: MouseEvent) => { if (Math.abs(lastX - startX) > 6) { e.preventDefault(); e.stopPropagation(); } };
  if (o.drag !== false) track.style.touchAction = "pan-y";
  track.addEventListener("pointerover", over); track.addEventListener("pointerleave", leave);
  track.addEventListener("pointerdown", down); track.addEventListener("pointermove", move);
  track.addEventListener("pointerup", up); track.addEventListener("pointercancel", up);
  track.addEventListener("click", click, true);
  track.addEventListener("dragstart", (e) => e.preventDefault());
  let w = innerWidth;
  const resize = () => { if (innerWidth !== w) { w = innerWidth; measure(); } };
  addEventListener("resize", resize);
  return () => {
    cancelAnimationFrame(raf); removeEventListener("resize", resize); io?.disconnect();
    track.removeEventListener("pointerover", over); track.removeEventListener("pointerleave", leave);
    track.removeEventListener("pointerdown", down); track.removeEventListener("pointermove", move);
    track.removeEventListener("pointerup", up); track.removeEventListener("pointercancel", up);
    track.removeEventListener("click", click, true);
    clones.forEach((c) => c.remove()); track.style.transform = "";
  };
}
