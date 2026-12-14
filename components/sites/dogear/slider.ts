/* Lerped drag rail (stand-in for the reference's smooth slider): pointer drag with release momentum, wheel-x,
   prev/next by one item, edge clamping with rubber band, disabled state on the buttons. */
export function rail(view: HTMLElement, track: HTMLElement, prev?: HTMLButtonElement | null, next?: HTMLButtonElement | null) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let x = 0, tx = 0, min = 0, raf = 0, down = false, sx = 0, sTx = 0, lastX = 0, lastT = 0, v = 0, moved = 0;
  const measure = () => {
    const pad = parseFloat(getComputedStyle(track).paddingRight) || 0;
    min = Math.min(0, view.clientWidth - track.scrollWidth - pad * 0);
    tx = Math.max(min, Math.min(0, tx));
    ui();
  };
  const step = () => {
    const items = [...track.children] as HTMLElement[];
    return items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : view.clientWidth * 0.8;
  };
  const ui = () => {
    if (prev) prev.disabled = tx >= -1;
    if (next) next.disabled = tx <= min + 1;
  };
  const loop = () => {
    x += (tx - x) * (RM ? 1 : 0.1);
    if (Math.abs(tx - x) < 0.1) x = tx;
    track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    raf = x === tx && !down ? 0 : requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const go = (d: number) => { tx = Math.max(min, Math.min(0, tx - d * step())); ui(); kick(); };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    down = true; moved = 0; sx = lastX = e.clientX; sTx = tx; lastT = performance.now(); v = 0;
    view.setPointerCapture(e.pointerId);
    view.dataset.drag = "true";
    kick();
  };
  const onMove = (e: PointerEvent) => {
    if (!down) return;
    const now = performance.now();
    v = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
    moved = Math.max(moved, Math.abs(e.clientX - sx));
    let t = sTx + (e.clientX - sx);
    if (t > 0) t *= 0.35; else if (t < min) t = min + (t - min) * 0.35;
    tx = t;
  };
  const onUp = () => {
    if (!down) return;
    down = false;
    view.dataset.drag = "false";
    tx = Math.max(min, Math.min(0, tx + v * 260));
    ui(); kick();
  };
  const onClick = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
  const onWheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    tx = Math.max(min, Math.min(0, tx - e.deltaX)); ui(); kick();
  };
  const p = () => go(-1), n = () => go(1);
  view.addEventListener("pointerdown", onDown);
  view.addEventListener("pointermove", onMove);
  view.addEventListener("pointerup", onUp);
  view.addEventListener("pointercancel", onUp);
  view.addEventListener("click", onClick, true);
  view.addEventListener("wheel", onWheel, { passive: false });
  prev?.addEventListener("click", p);
  next?.addEventListener("click", n);
  const ro = new ResizeObserver(measure);
  ro.observe(view); ro.observe(track);
  measure();
  return () => {
    cancelAnimationFrame(raf); ro.disconnect();
    view.removeEventListener("pointerdown", onDown);
    view.removeEventListener("pointermove", onMove);
    view.removeEventListener("pointerup", onUp);
    view.removeEventListener("pointercancel", onUp);
    view.removeEventListener("click", onClick, true);
    view.removeEventListener("wheel", onWheel);
    prev?.removeEventListener("click", p);
    next?.removeEventListener("click", n);
  };
}
