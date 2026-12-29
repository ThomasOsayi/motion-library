/* Pattern: mega-drop-header (see PATTERNS.md). No dependencies.
   Swiss grid header with "+ Company / + Services" drop triggers. Behaviour only; the look lives in the page CSS.
   - Compact on scroll: past `compactAt` px the root gets `.is-compact` (a plain scroll listener, which keeps
     firing on phones under Lenis); CSS shrinks the bar (e.g. 105 to 71px, height .5s ease-in-out) and lifts
     the small eyebrow labels out (opacity 0, -1em).
   - Drops: clicking a `[data-mdh-trigger="id"]` opens `[data-mdh-panel="id"]` (and closes any other);
     the trigger gets `.is-open` (CSS turns it ink with "x Close"), the panel `.is-open` (CSS grows it with
     grid-template-rows 0fr to 1fr, .5s ease-in-out) and the root `.has-open`, which fades in a
     `[data-mdh-veil]` page veil (pale grey, backdrop blur). Escape, the veil or a second click close it.
   - Phones: a `[data-mdh-burger]` toggles `.menu-open` on the root (full-screen frosted sheet); the same
     triggers then work as an accordion inside it.

   const kill = megaDropHeader(headerEl, { compactAt: 40, onOpen: (id) => lenis?.stop(), onClose: () => lenis?.start() }); */

export type MegaDropOpts = { compactAt?: number; onOpen?: (id: string) => void; onClose?: () => void };

export function megaDropHeader(root: HTMLElement, o: MegaDropOpts = {}) {
  const triggers = [...root.querySelectorAll<HTMLElement>("[data-mdh-trigger]")];
  const panels = [...root.querySelectorAll<HTMLElement>("[data-mdh-panel]")];
  const veils = [...root.querySelectorAll<HTMLElement>("[data-mdh-veil]")];
  const burger = root.querySelector<HTMLElement>("[data-mdh-burger]");
  let open: string | null = null;

  const set = (id: string | null) => {
    open = id;
    triggers.forEach((t) => { const on = t.dataset.mdhTrigger === id; t.classList.toggle("is-open", on); t.setAttribute("aria-expanded", String(on)); });
    panels.forEach((p) => { const on = p.dataset.mdhPanel === id; p.classList.toggle("is-open", on); p.toggleAttribute("inert", !on); });
    root.classList.toggle("has-open", !!id);
    if (id) o.onOpen?.(id); else if (!root.classList.contains("menu-open")) o.onClose?.();
  };
  const onTrigger = (e: Event) => { const id = (e.currentTarget as HTMLElement).dataset.mdhTrigger!; set(open === id ? null : id); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { set(null); setMenu(false); } };
  const onVeil = () => set(null);
  const setMenu = (on: boolean) => {
    root.classList.toggle("menu-open", on);
    burger?.setAttribute("aria-expanded", String(on));
    if (!on) set(null); else o.onOpen?.("menu");
    if (!on) o.onClose?.();
  };
  const onBurger = () => setMenu(!root.classList.contains("menu-open"));
  const compactAt = o.compactAt ?? 40;
  const onScroll = () => root.classList.toggle("is-compact", scrollY > compactAt);

  triggers.forEach((t) => { t.addEventListener("click", onTrigger); t.setAttribute("aria-expanded", "false"); });
  panels.forEach((p) => p.setAttribute("inert", ""));
  veils.forEach((v) => v.addEventListener("click", onVeil));
  burger?.addEventListener("click", onBurger);
  addEventListener("keydown", onKey);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  return Object.assign(() => {
    triggers.forEach((t) => t.removeEventListener("click", onTrigger));
    veils.forEach((v) => v.removeEventListener("click", onVeil));
    burger?.removeEventListener("click", onBurger);
    removeEventListener("keydown", onKey);
    removeEventListener("scroll", onScroll);
  }, { close: () => { set(null); setMenu(false); } });
}
