/* Pattern: strip-menu (see PATTERNS.md). No deps.
   A nav item that drops a full-width strip of equal columns under the header (like a small mega menu):
   opens on hover or keyboard focus, stays open while the pointer is on the item or the strip, closes
   after a short grace delay, on Escape, or when focus leaves. Each column is a big link with a short
   dash under its label; the CSS fills the hovered column with the accent colour.

   <li data-strip><a data-strip-trigger aria-expanded="false">Contact</a><div data-strip-panel hidden>...</div></li>
   const kill = stripMenu(li, { delay: 150 });  // toggles .is-open on the item and the hidden attribute */

export function stripMenu(item: HTMLElement, o: { delay?: number; openClass?: string } = {}) {
  const trigger = item.querySelector<HTMLElement>("[data-strip-trigger]")!;
  const panel = item.querySelector<HTMLElement>("[data-strip-panel]")!;
  const cls = o.openClass ?? "is-open";
  let timer = 0;
  const set = (open: boolean) => {
    clearTimeout(timer);
    item.classList.toggle(cls, open);
    panel.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
  };
  const enter = () => set(true);
  const leave = () => { clearTimeout(timer); timer = window.setTimeout(() => set(false), o.delay ?? 150); };
  const key = (e: KeyboardEvent) => { if (e.key === "Escape" && item.classList.contains(cls)) { set(false); trigger.focus(); } };
  const focusOut = (e: FocusEvent) => { if (!item.contains(e.relatedTarget as Node)) set(false); };
  const click = (e: MouseEvent) => { if (matchMedia("(hover: none)").matches) { e.preventDefault(); set(!item.classList.contains(cls)); } };
  item.addEventListener("pointerenter", enter);
  item.addEventListener("pointerleave", leave);
  item.addEventListener("focusin", enter);
  item.addEventListener("focusout", focusOut);
  trigger.addEventListener("click", click);
  document.addEventListener("keydown", key);
  set(false);
  return () => {
    clearTimeout(timer);
    item.removeEventListener("pointerenter", enter);
    item.removeEventListener("pointerleave", leave);
    item.removeEventListener("focusin", enter);
    item.removeEventListener("focusout", focusOut);
    trigger.removeEventListener("click", click);
    document.removeEventListener("keydown", key);
  };
}
