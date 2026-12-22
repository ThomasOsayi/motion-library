/* Pattern: drag-scatter (see PATTERNS.md). No dependencies.
   "Set the table": loose objects over an illustration that visitors can pick up and drop anywhere inside the scene,
   with inertia when thrown and a soft snap back inside the bounds when released outside (like interact.js
   draggable + inertia + restrictRect({ restriction: "parent", endOnly: true })). Pointer Events, so mouse, pen and
   touch all work; items need `touch-action: none` (set here) so dragging does not scroll the page on phones.

   const stop = dragScatter(sceneEl, ".item", { friction: 0.92, onPick: (el) => ..., onDrop: (el) => ... });

   Each item keeps its offset in data-x / data-y and moves with translate(); the picked item gets .is-dragging and
   is raised above the others. Positions are in px relative to where CSS put the item, so lay the items out in
   % of the scene and the whole thing scales with the page. Reduced motion: no inertia, items still drag. */

export type DragScatterOpts = {
  friction?: number;
  /** velocity (px per frame) under which inertia stops */
  minSpeed?: number;
  reduced?: boolean;
  onPick?: (el: HTMLElement) => void;
  onDrop?: (el: HTMLElement) => void;
};

export function dragScatter(scene: HTMLElement, itemSel: string, o: DragScatterOpts = {}) {
  const friction = o.friction ?? 0.92;
  const minSpeed = o.minSpeed ?? 0.3;
  const reduced = o.reduced ?? (typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  let z = 10;
  const cleanups: (() => void)[] = [];

  const items = Array.from(scene.querySelectorAll<HTMLElement>(itemSel));
  items.forEach((el) => {
    el.style.touchAction = "none";
    el.style.userSelect = "none";
    let x = 0, y = 0, vx = 0, vy = 0, lx = 0, ly = 0, lt = 0, raf = 0, id = -1;
    const apply = () => {
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.dataset.x = String(x); el.dataset.y = String(y);
    };
    // how far the item may move from its CSS home and still sit inside the scene
    const bounds = () => {
      const s = scene.getBoundingClientRect();
      const left = el.offsetLeft, top = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight;
      return { minX: -left, maxX: s.width - left - w, minY: -top, maxY: s.height - top - h };
    };
    const settle = () => {
      const b = bounds();
      const tx = Math.min(b.maxX, Math.max(b.minX, x)), ty = Math.min(b.maxY, Math.max(b.minY, y));
      if (tx === x && ty === y) return;
      if (reduced) { x = tx; y = ty; apply(); return; }
      const fx = x, fy = y, t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 320), e = 1 - Math.pow(1 - k, 3);
        x = fx + (tx - fx) * e; y = fy + (ty - fy) * e; apply();
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const glide = () => {
      vx *= friction; vy *= friction; x += vx; y += vy; apply();
      if (Math.hypot(vx, vy) > minSpeed) raf = requestAnimationFrame(glide);
      else settle();
    };
    const down = (e: PointerEvent) => {
      if (e.button > 0) return;
      e.preventDefault();
      cancelAnimationFrame(raf);
      id = e.pointerId; el.setPointerCapture(id);
      lx = e.clientX; ly = e.clientY; lt = performance.now(); vx = vy = 0;
      el.style.zIndex = String(++z);
      el.classList.add("is-dragging");
      o.onPick?.(el);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      e.preventDefault();
      const dx = e.clientX - lx, dy = e.clientY - ly, now = performance.now(), dt = Math.max(1, now - lt);
      x += dx; y += dy; apply();
      vx = (dx / dt) * 16; vy = (dy / dt) * 16;
      lx = e.clientX; ly = e.clientY; lt = now;
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = -1;
      el.classList.remove("is-dragging");
      o.onDrop?.(el);
      if (!reduced && performance.now() - lt < 60 && Math.hypot(vx, vy) > 1) raf = requestAnimationFrame(glide);
      else settle();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    });
  });

  return () => cleanups.forEach((c) => c());
}
