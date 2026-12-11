/* Pattern: side-drawer (see PATTERNS.md). No dependencies.
   Shop-theme side panels (menu from the left, cart or search from the right) over one shared dim overlay:
   the panel slides in with transform .5s ease-in-out, the overlay fades to rgba(0,0,0,.3) over .3s linear.
   Only one panel is open at a time; Escape, the overlay and any [data-drawer-close] inside close it; focus moves
   to the panel's close button and back to the opener; page scroll is locked while open.

   const drawers = sideDrawers({ overlay, panels: { menu: menuEl, cart: cartEl } });
   drawers.open("cart", openerButton); drawers.close(); drawers.kill();
   CSS hooks: panel.is-open, overlay.is-open, html.drawer-lock. */

export type SideDrawers = { open: (id: string, opener?: HTMLElement | null) => void; close: () => void; current: () => string | null; kill: () => void };

export function sideDrawers(o: { overlay: HTMLElement; panels: Record<string, HTMLElement>; onChange?: (id: string | null) => void }): SideDrawers {
  let cur: string | null = null, opener: HTMLElement | null = null;
  const html = document.documentElement;
  const close = () => {
    if (!cur) return;
    const p = o.panels[cur];
    p.classList.remove("is-open"); p.setAttribute("aria-hidden", "true"); p.inert = true;
    o.overlay.classList.remove("is-open"); html.classList.remove("drawer-lock");
    cur = null; o.onChange?.(null);
    opener?.focus({ preventScroll: true }); opener = null;
  };
  const open = (id: string, from?: HTMLElement | null) => {
    if (cur === id) return;
    if (cur) { const p = o.panels[cur]; p.classList.remove("is-open"); p.setAttribute("aria-hidden", "true"); p.inert = true; }
    const p = o.panels[id]; if (!p) return;
    opener = from ?? (document.activeElement as HTMLElement | null);
    cur = id; p.inert = false; p.setAttribute("aria-hidden", "false");
    void p.offsetWidth; p.classList.add("is-open"); o.overlay.classList.add("is-open"); html.classList.add("drawer-lock");
    o.onChange?.(id);
    setTimeout(() => p.querySelector<HTMLElement>("[data-drawer-close]")?.focus({ preventScroll: true }), 60);
  };
  const key = (e: KeyboardEvent) => { if (e.key === "Escape" && cur) close(); };
  const click = (e: Event) => { if ((e.target as HTMLElement).closest("[data-drawer-close]")) { e.preventDefault(); close(); } };
  Object.values(o.panels).forEach((p) => { p.inert = true; p.setAttribute("aria-hidden", "true"); p.addEventListener("click", click); });
  o.overlay.addEventListener("click", close);
  addEventListener("keydown", key);
  return {
    open, close, current: () => cur,
    kill() { removeEventListener("keydown", key); o.overlay.removeEventListener("click", close); Object.values(o.panels).forEach((p) => p.removeEventListener("click", click)); html.classList.remove("drawer-lock"); },
  };
}
