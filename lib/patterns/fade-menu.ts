/* Pattern: fade-menu (see PATTERNS.md). No dependencies.
   Full-screen menu panel that fades in over a 40% black backdrop (both opacity .4s cubic-bezier(.4,0,.2,1)),
   the calm Tailwind/Radix style used by museum and institution sites. The site header keeps its logo and
   actions above the panel, the burger swaps to an X. Escape and the close button shut it, focus moves to the
   first link on open and back to the opener on close, and page scroll is locked while it is open.

   const menu = fadeMenu(panel, { openers: [burger], close: ".x", backdrop: bg, onToggle: (open) => ... });
   menu.open(); menu.close(); menu.kill();

   CSS it expects (sketch):
     .panel, .backdrop { position: fixed; inset: 0; opacity: 0; visibility: hidden;
       transition: opacity .4s cubic-bezier(.4,0,.2,1), visibility 0s linear .4s; }
     .panel.is-open, .backdrop.is-open { opacity: 1; visibility: visible; transition-delay: 0s; } */

export type FadeMenuOptions = {
  openers?: (HTMLElement | null)[];
  close?: string;            // selector inside the panel (or anywhere in the document) for close buttons
  backdrop?: HTMLElement | null;
  cls?: string;              // open class ("is-open")
  lockScroll?: boolean;      // overflow hidden on <html> while open (true)
  onToggle?: (open: boolean) => void;
};

export function fadeMenu(panel: HTMLElement, o: FadeMenuOptions = {}) {
  const cls = o.cls ?? "is-open";
  const openers = (o.openers ?? []).filter(Boolean) as HTMLElement[];
  let isOpen = false;
  let last: HTMLElement | null = null;
  const html = document.documentElement;

  const set = (open: boolean) => {
    if (open === isOpen) return;
    isOpen = open;
    panel.classList.toggle(cls, open);
    o.backdrop?.classList.toggle(cls, open);
    panel.setAttribute("aria-hidden", String(!open));
    if ("inert" in panel) (panel as HTMLElement & { inert: boolean }).inert = !open;
    openers.forEach((b) => b.setAttribute("aria-expanded", String(open)));
    if (o.lockScroll !== false) html.style.overflow = open ? "hidden" : "";
    if (open) {
      last = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => panel.querySelector<HTMLElement>("a, button, input")?.focus({ preventScroll: true }));
    } else {
      last?.focus?.({ preventScroll: true });
    }
    o.onToggle?.(open);
  };
  const open = () => set(true);
  const close = () => set(false);
  const toggle = () => set(!isOpen);

  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) close(); };
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    if (o.close && t.closest(o.close)) close();
    else if (isOpen && t.closest("a[href^='#']") && panel.contains(t)) close();
  };
  openers.forEach((b) => b.addEventListener("click", toggle));
  o.backdrop?.addEventListener("click", close);
  document.addEventListener("click", onClick);
  addEventListener("keydown", onKey);
  panel.setAttribute("aria-hidden", "true");
  if ("inert" in panel) (panel as HTMLElement & { inert: boolean }).inert = true;

  return {
    open, close, toggle,
    get isOpen() { return isOpen; },
    kill() {
      openers.forEach((b) => b.removeEventListener("click", toggle));
      o.backdrop?.removeEventListener("click", close);
      document.removeEventListener("click", onClick);
      removeEventListener("keydown", onKey);
      if (isOpen && o.lockScroll !== false) html.style.overflow = "";
    },
  };
}
