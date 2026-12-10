/* Pattern: drop-menu (see PATTERNS.md). No dependencies.
   A full-width black menu panel that unrolls from the top edge by animating grid-template-rows 0fr to 1fr
   (.36s cubic-bezier(.32,.08,.24,1)), while the page behind blurs (backdrop-filter 10px, fading in) and the
   menu items drop in from -.5rem in a cascade: delay = 80ms + min(group * 45ms + item * 25ms, 280ms),
   .28s each. Closing rolls it back up faster (.22s ease-in-cubic, items fade in .12s with no stagger).
   On phones the panel is 100dvh tall, so the same motion reads as a full-screen sheet.

   This module toggles classes, writes the stagger delays and handles focus, Escape and backdrop clicks.
   const menu = dropMenu(root, { panel: ".menu", open: ".burger", close: ".menu-x", backdrop: ".menu-bg",
                                 onToggle: (o) => o ? lenis.stop() : lenis.start() });
   Markup: items carry data-item; groups (columns) carry data-group. root gets .is-menu-open while open.
   CSS (essentials):
     .menu { position:fixed; inset:0; visibility:hidden; transition: visibility 0s .22s }
     .is-menu-open .menu { visibility:visible; transition:none }
     .menu-bg { position:absolute; inset:0; backdrop-filter:blur(10px); opacity:0; transition: opacity .22s cubic-bezier(.32,0,.67,0) }
     .menu-box { display:grid; grid-template-rows:0fr; transition: grid-template-rows .22s cubic-bezier(.32,0,.67,0) }
     .menu-box > div { min-height:0; overflow:hidden }
     .is-menu-open .menu-bg { opacity:1; transition-duration:.36s; transition-timing-function: cubic-bezier(.32,.08,.24,1) }
     .is-menu-open .menu-box { grid-template-rows:1fr; transition: grid-template-rows .36s cubic-bezier(.32,.08,.24,1) }
     [data-item] { opacity:0; transform:translateY(-.5rem); transition: opacity .12s, transform .12s }
     .is-menu-open [data-item] { opacity:1; transform:none; transition: opacity .28s var(--ease) var(--d), transform .28s var(--ease) var(--d) } */

export type DropMenuOpts = {
  panel: string;
  open: string; // selector(s) of the button(s) that open it
  close?: string;
  backdrop?: string;
  openClass?: string; // "is-menu-open" on root
  itemDelay?: number; // ms (80)
  groupStagger?: number; // ms (45)
  itemStagger?: number; // ms (25)
  maxStagger?: number; // ms (280)
  onToggle?: (open: boolean) => void;
};

export function dropMenu(root: HTMLElement, o: DropMenuOpts) {
  const panel = root.querySelector<HTMLElement>(o.panel);
  if (!panel) return { open: () => {}, close: () => {}, kill: () => {} };
  const cls = o.openClass ?? "is-menu-open";
  const openers = [...root.querySelectorAll<HTMLElement>(o.open)];
  const closer = o.close ? panel.querySelector<HTMLElement>(o.close) : null;
  const bg = o.backdrop ? panel.querySelector<HTMLElement>(o.backdrop) : null;
  const base = o.itemDelay ?? 80, gs = o.groupStagger ?? 45, is = o.itemStagger ?? 25, max = o.maxStagger ?? 280;

  // stagger: groups in document order, items counted inside their group
  const groups = [...panel.querySelectorAll<HTMLElement>("[data-group]")];
  const loose = [...panel.querySelectorAll<HTMLElement>("[data-item]")].filter((el) => !el.closest("[data-group]"));
  loose.forEach((el, i) => el.style.setProperty("--d", `${base + Math.min(i * is, max)}ms`));
  groups.forEach((g, gi) => {
    [...g.querySelectorAll<HTMLElement>("[data-item]")].forEach((el, i) => el.style.setProperty("--d", `${base + Math.min(gi * gs + i * is, max)}ms`));
  });

  let isOpen = false, last: HTMLElement | null = null;
  panel.setAttribute("aria-hidden", "true");
  panel.inert = true;
  const set = (v: boolean) => {
    if (v === isOpen) return;
    isOpen = v;
    root.classList.toggle(cls, v);
    panel.setAttribute("aria-hidden", String(!v));
    panel.inert = !v;
    openers.forEach((b) => b.setAttribute("aria-expanded", String(v)));
    if (v) { last = document.activeElement as HTMLElement | null; setTimeout(() => closer?.focus({ preventScroll: true }), 60); }
    else last?.focus?.({ preventScroll: true });
    o.onToggle?.(v);
  };
  const open = () => set(true), close = () => set(false);
  const key = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) close(); };
  openers.forEach((b) => b.addEventListener("click", open));
  closer?.addEventListener("click", close);
  bg?.addEventListener("click", close);
  addEventListener("keydown", key);
  // a link inside closes it (same-page anchors)
  const links = [...panel.querySelectorAll<HTMLAnchorElement>("a[href^='#']")];
  links.forEach((a) => a.addEventListener("click", close));
  return {
    open, close,
    kill: () => {
      openers.forEach((b) => b.removeEventListener("click", open));
      closer?.removeEventListener("click", close);
      bg?.removeEventListener("click", close);
      links.forEach((a) => a.removeEventListener("click", close));
      removeEventListener("keydown", key);
      root.classList.remove(cls);
    },
  };
}
