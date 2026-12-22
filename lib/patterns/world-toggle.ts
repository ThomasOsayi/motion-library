/* Pattern: world-toggle (see PATTERNS.md). No dependencies.
   A two-world theme switch (for example AWAKE / DREAMING, day / night, lights on / off) that flips a class on a root
   element and on <body>, keeps every switch on the page in sync (role="switch", aria-checked, .is-on) and tells
   listeners. Pages style the second world with plain CSS (`.root.is-dream ...`), so images, art and colours swap
   with opacity / visibility instead of display, which never restarts load-in animations.

   const world = worldToggle(rootEl, { className: "is-dream", buttons: "[data-world-toggle]", storageKey: "ww-world" });
   world.on((on) => ...);   // subscribe; returns an unsubscribe
   world.set(true);         // programmatic
   world.destroy();

   The state is remembered per tab in sessionStorage when storageKey is given (wrapped in try / catch). */

export type WorldToggle = {
  get: () => boolean;
  set: (on: boolean) => void;
  toggle: () => void;
  on: (fn: (on: boolean) => void) => () => void;
  destroy: () => void;
};

export function worldToggle(
  root: HTMLElement,
  o: { className?: string; buttons?: string; storageKey?: string; bodyClass?: string } = {},
): WorldToggle {
  const cls = o.className ?? "is-dream";
  const bodyCls = o.bodyClass ?? cls;
  const sel = o.buttons ?? "[data-world-toggle]";
  const subs = new Set<(on: boolean) => void>();
  let state = false;

  const paint = () => {
    root.classList.toggle(cls, state);
    document.body.classList.toggle(bodyCls, state);
    document.querySelectorAll<HTMLElement>(sel).forEach((b) => {
      b.setAttribute("aria-checked", String(state));
      b.classList.toggle("is-on", state);
    });
  };
  const set = (on: boolean) => {
    if (on === state) return;
    state = on;
    paint();
    if (o.storageKey) { try { sessionStorage.setItem(o.storageKey, on ? "1" : "0"); } catch { /* storage off */ } }
    subs.forEach((fn) => fn(state));
  };
  const onClick = (e: Event) => {
    const t = (e.target as HTMLElement).closest(sel);
    if (t) { e.preventDefault(); set(!state); }
  };
  document.addEventListener("click", onClick);

  if (o.storageKey) { try { if (sessionStorage.getItem(o.storageKey) === "1") state = true; } catch { /* storage off */ } }
  paint();

  return {
    get: () => state,
    set,
    toggle: () => set(!state),
    on: (fn) => { subs.add(fn); return () => subs.delete(fn); },
    destroy: () => {
      document.removeEventListener("click", onClick);
      document.body.classList.remove(bodyCls);
      subs.clear();
    },
  };
}
