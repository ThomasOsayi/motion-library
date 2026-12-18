/* Pattern: drift-carousel-layers (see PATTERNS.md). Needs gsap.
   An endless row of cards (the set rendered twice) that drifts left at one set-width per `loop` seconds on
   the gsap ticker, stops while hovered, can be dragged (5px threshold, pointer capture, links and buttons
   stay clickable) and only ticks while on screen. `layerTilt` gives each card a layered magnetic pull: on
   mouse move every [data-layer] child follows the pointer by its own factor (0.5 s power2.out) and springs
   home on leave (0.8 s elastic.out(1, 0.5)).

   const kill = driftCarousel(row, { loop: 50 });
   const kill2 = layerTilt(cardWrap, [[card, .22], [source, .05], [stars, .07], [quote, .1], [foot, .06]]); */

import { gsap } from "gsap";

export function driftCarousel(row: HTMLElement, o: { loop?: number; reduced?: boolean } = {}) {
  if (o.reduced) return () => {};
  const half = row.scrollWidth / 2;
  if (half <= 0) return () => {};
  const speed = half / (o.loop ?? 50), wrap = gsap.utils.wrap(-half, 0);
  let x = 0, hover = false, drag = false, pressed = false, sx = 0, x0 = 0, id: number | null = null, ticking = false;
  const tick = (_t: number, dt: number) => { if (!drag && !hover) x -= (dt / 1000) * speed; x = wrap(x); gsap.set(row, { x }); };
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !ticking) { gsap.ticker.add(tick); ticking = true; }
    else if (!e.isIntersecting && ticking) { gsap.ticker.remove(tick); ticking = false; }
  }, { threshold: 0 });
  io.observe(row);
  const enter = () => { hover = true; }, leave = () => { hover = false; };
  const down = (e: PointerEvent) => {
    if (id !== null) return;
    if ((e.target as Element)?.closest("button, a, [role='button'], [data-clickable]")) return;
    id = e.pointerId; pressed = true; drag = false; sx = e.clientX; x0 = x;
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== id || !pressed) return;
    const dx = e.clientX - sx;
    if (!drag) { if (Math.abs(dx) < 5) return; drag = true; row.style.cursor = "grabbing"; try { row.setPointerCapture(e.pointerId); } catch {} }
    x = x0 + dx;
  };
  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    if (drag) { try { row.releasePointerCapture(e.pointerId); } catch {} }
    drag = false; pressed = false; id = null; row.style.cursor = "grab";
  };
  row.style.cursor = "grab";
  row.addEventListener("pointerdown", down); row.addEventListener("pointerenter", enter); row.addEventListener("pointerleave", leave);
  addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  return () => {
    io.disconnect(); if (ticking) gsap.ticker.remove(tick);
    row.removeEventListener("pointerdown", down); row.removeEventListener("pointerenter", enter); row.removeEventListener("pointerleave", leave);
    removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
  };
}

export function layerTilt(zone: HTMLElement, layers: [HTMLElement | null, number][], o: { reduced?: boolean } = {}) {
  if (o.reduced) return () => {};
  const live = layers.filter((l): l is [HTMLElement, number] => !!l[0]);
  const move = (e: MouseEvent) => {
    const r = zone.getBoundingClientRect();
    const mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
    for (const [el, k] of live) gsap.to(el, { x: mx * k, y: my * k, duration: 0.5, ease: "power2.out", overwrite: "auto" });
  };
  const leave = () => gsap.to(live.map((l) => l[0]), { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
  zone.addEventListener("mousemove", move); zone.addEventListener("mouseleave", leave);
  return () => { zone.removeEventListener("mousemove", move); zone.removeEventListener("mouseleave", leave); };
}
