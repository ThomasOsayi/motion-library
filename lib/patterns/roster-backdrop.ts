/* Pattern: roster-backdrop (see PATTERNS.md). No dependencies.
   A long name list in its own scroll box over a full-bleed backdrop. Whichever name sits at the
   middle of the viewport (checked on page scroll and on the list's own scroll) turns the accent colour
   and swaps the backdrop to its photo. Hovering a name previews its photo and colour; leaving returns
   to the centred one. Photos are preloaded so swaps never flash.

   const kill = rosterBackdrop(list, backdrop, { accent: "#4CFF64" });
   Items: <a data-image="url">Name</a> inside `list` (selector configurable). */

export type RosterOpts = { accent?: string; rest?: string; itemSelector?: string };

export function rosterBackdrop(list: HTMLElement, backdrop: HTMLElement, o: RosterOpts = {}) {
  const accent = o.accent ?? "#4CFF64", rest = o.rest ?? "";
  const items = [...list.querySelectorAll<HTMLElement>(o.itemSelector ?? "a[data-image]")];
  items.forEach((a) => { const i = new Image(); i.src = a.dataset.image!; });
  let active: HTMLElement | null = null, hovered: HTMLElement | null = null;
  const show = (a: HTMLElement | null) => { if (a) backdrop.style.backgroundImage = `url("${a.dataset.image}")`; };
  const paint = () => items.forEach((a) => { a.style.color = a === (hovered ?? active) ? accent : rest; });
  const check = () => {
    const mid = innerHeight / 2;
    let hit: HTMLElement | null = null;
    for (const a of items) {
      const r = a.getBoundingClientRect();
      if (Math.abs(r.top + r.height / 2 - mid) < r.height / 2) { hit = a; break; }
    }
    if (hit && hit !== active) { active = hit; if (!hovered) show(active); paint(); }
  };
  const enter = (e: Event) => { hovered = e.currentTarget as HTMLElement; show(hovered); paint(); };
  const leave = () => { hovered = null; show(active); paint(); };
  items.forEach((a) => { a.addEventListener("pointerenter", enter); a.addEventListener("pointerleave", leave); });
  addEventListener("scroll", check, { passive: true });
  list.addEventListener("scroll", check, { passive: true });
  check();
  if (!active && items[0]) { active = items[0]; show(active); paint(); }
  return () => {
    items.forEach((a) => { a.removeEventListener("pointerenter", enter); a.removeEventListener("pointerleave", leave); });
    removeEventListener("scroll", check);
    list.removeEventListener("scroll", check);
  };
}
