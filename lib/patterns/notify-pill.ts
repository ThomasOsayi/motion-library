/* Pattern: notify-pill (see PATTERNS.md). No dependencies.
   A header pill ("Get notified") that shrinks to a round button once the page has scrolled, and opens a side panel with a
   sign-up form. It only writes two data attributes on the root and leaves the motion to CSS:
     [data-shrink=true]      after scrollY > threshold (pill width eases to its height, label fades)
     [data-aside-open=true]  panel slides in from the right (translateX .8s cubic-bezier(.77,0,.18,1)), overlay fades in
   Escape, the overlay and the pill itself close it; focus moves into the panel input on open and back to the pill on close.

   const kill = notifyPill(root, { pill, overlay, input, threshold: 60 }); */

export function notifyPill(
  root: HTMLElement,
  o: { pill: HTMLElement; overlay?: HTMLElement | null; input?: HTMLElement | null; threshold?: number },
) {
  const th = o.threshold ?? 60;
  let open = false;
  const setOpen = (v: boolean) => {
    open = v;
    root.dataset.asideOpen = String(v);
    o.pill.setAttribute("aria-expanded", String(v));
    if (v) setTimeout(() => o.input?.focus({ preventScroll: true }), 400);
    else o.pill.focus({ preventScroll: true });
  };
  const onScroll = () => { root.dataset.shrink = String(scrollY > th); };
  const onPill = () => setOpen(!open);
  const onOverlay = () => setOpen(false);
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && open) setOpen(false); };
  addEventListener("scroll", onScroll, { passive: true });
  o.pill.addEventListener("click", onPill);
  o.overlay?.addEventListener("click", onOverlay);
  addEventListener("keydown", onKey);
  onScroll();
  root.dataset.asideOpen = "false";
  return {
    setOpen,
    kill() {
      removeEventListener("scroll", onScroll);
      o.pill.removeEventListener("click", onPill);
      o.overlay?.removeEventListener("click", onOverlay);
      removeEventListener("keydown", onKey);
    },
  };
}
