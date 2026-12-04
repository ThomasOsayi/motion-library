/* Pattern: row-preview (see PATTERNS.md). Needs gsap.
   A list of big text rows (styles, services, menu items, projects). Hovering a row shows its photo in a
   floating card that trails the cursor with a little lag and tilts with the horizontal speed; moving to
   another row swaps the photo in place. Touch devices: nothing floats, rows just stay tappable.

   const kill = rowPreview(list, { rows: "[data-preview]", size: [220, 280] });
   Each row carries data-preview="<image url>". The card is created and appended to the list. */

import gsap from "gsap";

export type RowPreviewOpts = { rows?: string; size?: [number, number]; radius?: number; className?: string };

export function rowPreview(list: HTMLElement, o: RowPreviewOpts = {}) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [w, h] = o.size ?? [220, 280];
  const card = document.createElement("div");
  card.className = o.className ?? "row-preview";
  Object.assign(card.style, { position: "fixed", left: "0", top: "0", width: `${w}px`, height: `${h}px`, margin: `${-h / 2}px 0 0 ${-w / 2}px`, borderRadius: `${o.radius ?? 10}px`, overflow: "hidden", pointerEvents: "none", zIndex: "40", opacity: "0", transform: "scale(.6)", willChange: "transform" });
  const img = document.createElement("img");
  Object.assign(img.style, { width: "100%", height: "100%", objectFit: "cover", display: "block" });
  img.alt = "";
  card.appendChild(img);
  document.body.appendChild(card);

  const qx = gsap.quickTo(card, "x", { duration: RM ? 0 : 0.55, ease: "power3.out" });
  const qy = gsap.quickTo(card, "y", { duration: RM ? 0 : 0.55, ease: "power3.out" });
  let lastX = 0;
  const move = (e: PointerEvent) => {
    qx(e.clientX); qy(e.clientY);
    const vx = e.clientX - lastX; lastX = e.clientX;
    if (!RM) gsap.to(card, { rotate: Math.max(-12, Math.min(12, vx * 0.6)), duration: 0.5, overwrite: "auto" });
  };
  const rows = [...list.querySelectorAll<HTMLElement>(o.rows ?? "[data-preview]")];
  const enter = (e: Event) => {
    const src = (e.currentTarget as HTMLElement).dataset.preview!;
    if (img.src !== src) img.src = src;
    gsap.to(card, { opacity: 1, scale: 1, duration: RM ? 0 : 0.4, ease: "back.out(1.6)", overwrite: "auto" });
  };
  const leave = () => gsap.to(card, { opacity: 0, scale: 0.6, rotate: 0, duration: RM ? 0 : 0.3, overwrite: "auto" });
  rows.forEach((r) => { r.addEventListener("pointerenter", enter); });
  list.addEventListener("pointerleave", leave);
  addEventListener("pointermove", move);
  // preload
  rows.forEach((r) => { const i = new Image(); i.src = r.dataset.preview!; });
  return () => {
    rows.forEach((r) => r.removeEventListener("pointerenter", enter));
    list.removeEventListener("pointerleave", leave); removeEventListener("pointermove", move); card.remove();
  };
}
