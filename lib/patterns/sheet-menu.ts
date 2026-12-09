/* Pattern: sheet-menu (see PATTERNS.md). Needs gsap.
   Phone menu: a full-height sheet slides in from the right edge (0.45s), links sit centred, items with a
   sub list get a chevron on the left that opens an accordion (height tween, chevron turns 180deg).
   Escape, the close button and any link close it. Body scroll is left to the caller (stop Lenis in onToggle).

   const m = sheetMenu(sheet, { close: ".x", toggles: "[data-sub-toggle]", onToggle: (open) => ... });
   m.open(); m.close(); m.kill(); */

import gsap from "gsap";

export type SheetMenuOptions = {
  close?: string; // selector of the close control inside the sheet
  toggles?: string; // selector of chevron buttons; each controls the element named in aria-controls
  duration?: number; // slide duration (0.45)
  reduced?: boolean;
  onToggle?: (open: boolean) => void;
};

export function sheetMenu(sheet: HTMLElement, o: SheetMenuOptions = {}) {
  const d = o.reduced ? 0 : o.duration ?? 0.45;
  let isOpen = false;
  gsap.set(sheet, { xPercent: 100, visibility: "hidden" });

  const open = () => {
    if (isOpen) return;
    isOpen = true;
    sheet.setAttribute("aria-hidden", "false");
    gsap.to(sheet, { xPercent: 0, visibility: "visible", duration: d, ease: "power2.out", overwrite: true });
    o.onToggle?.(true);
  };
  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    sheet.setAttribute("aria-hidden", "true");
    gsap.to(sheet, { xPercent: 100, duration: d * 0.8, ease: "power2.in", overwrite: true, onComplete: () => { gsap.set(sheet, { visibility: "hidden" }); } });
    o.onToggle?.(false);
  };

  const subs = [...sheet.querySelectorAll<HTMLButtonElement>(o.toggles || "[data-sub-toggle]")];
  const onSub = (e: Event) => {
    const b = e.currentTarget as HTMLButtonElement;
    const list = document.getElementById(b.getAttribute("aria-controls") || "");
    if (!list) return;
    const opening = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(opening));
    gsap.to(b.querySelector("svg"), { rotate: opening ? 180 : 0, duration: d * 0.7 });
    gsap.to(list, { height: opening ? "auto" : 0, duration: d * 0.8, ease: "power2.inOut" });
  };
  subs.forEach((b) => { b.addEventListener("click", onSub); const l = document.getElementById(b.getAttribute("aria-controls") || ""); if (l) gsap.set(l, { height: 0, overflow: "hidden" }); });

  const closeBtn = o.close ? sheet.querySelector<HTMLElement>(o.close) : null;
  const links = [...sheet.querySelectorAll<HTMLAnchorElement>("a")];
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  closeBtn?.addEventListener("click", close);
  links.forEach((a) => a.addEventListener("click", close));
  addEventListener("keydown", onKey);

  return {
    open, close, isOpen: () => isOpen,
    toggle: () => (isOpen ? close() : open()),
    kill: () => {
      subs.forEach((b) => b.removeEventListener("click", onSub));
      closeBtn?.removeEventListener("click", close);
      links.forEach((a) => a.removeEventListener("click", close));
      removeEventListener("keydown", onKey);
      gsap.killTweensOf(sheet);
    },
  };
}
