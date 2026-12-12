/* Pattern: nav-half-subnav (see PATTERNS.md). No dependencies.
   Shop header whose items open panels that hang under the header: hovering a trigger opens its panel after a
   short intent delay (200ms, cancelled if the pointer leaves first), clicking opens at once (or toggles), and
   hovering a plain nav item marked as a "leave" target closes whatever is open. Inside a panel, hovering an item
   that carries data-image swaps the sidebar picture and restores it on leave. Escape, the dim backdrop and leaving
   the panel close it; only one panel is open at a time; page scroll is locked (with scrollbar compensation).

   Markup hooks (any tag):
     trigger            [data-subnav="jewellery"]          (hover + click)
     leave target       [data-subnav-leave]                (hover closes)
     panel              element passed in panels{}         gets .is-open, inert while closed
       inner            [data-subnav-inner]                pointer leaving it closes the panel
       backdrop         [data-subnav-bg]                   click closes; add data-close="enter" to close on hover
       sidebar image    img[data-subnav-image]             data-src holds the default picture
       items            [data-image="/x.jpg"]              hover swaps the sidebar image
   CSS hooks: panel.is-open, trigger.is-active, html.has-subnav-open (+ html.has-subnav-<id>).

   const nav = hoverSubnav({ triggers, panels: { jewellery: el, search: el2 }, leaves, onChange });
   nav.open("jewellery"); nav.close(); nav.kill(); */

export type HoverSubnav = { open: (id: string, from?: HTMLElement | null) => void; close: () => void; current: () => string | null; kill: () => void };

export type HoverSubnavOptions = {
  triggers: HTMLElement[];
  panels: Record<string, HTMLElement>;
  leaves?: HTMLElement[];
  /** hover intent delay before opening, ms (reference: 200) */
  delay?: number;
  /** open on hover at all (defaults to fine pointers only) */
  hover?: boolean;
  /** lock page scroll while a panel is open */
  lockScroll?: boolean;
  /** focus this selector inside the panel on open (e.g. the search input) */
  focus?: string;
  onChange?: (id: string | null) => void;
};

export function hoverSubnav(o: HoverSubnavOptions): HoverSubnav {
  const html = document.documentElement;
  const delay = o.delay ?? 200;
  const hover = o.hover ?? matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lock = o.lockScroll ?? true;
  let cur: string | null = null;
  let timer = 0;
  const offs: (() => void)[] = [];
  const on = <K extends keyof HTMLElementEventMap>(el: EventTarget, ev: K | string, fn: (e: never) => void) => {
    el.addEventListener(ev, fn as EventListener);
    offs.push(() => el.removeEventListener(ev, fn as EventListener));
  };
  const idOf = (t: HTMLElement) => t.dataset.subnav || "";

  const sync = () => {
    o.triggers.forEach((t) => {
      const a = idOf(t) === cur;
      t.classList.toggle("is-active", a);
      t.setAttribute("aria-expanded", String(a));
    });
    Object.entries(o.panels).forEach(([id, p]) => {
      const a = id === cur;
      p.classList.toggle("is-open", a);
      p.inert = !a;
      html.classList.toggle(`has-subnav-${id}`, a);
    });
    html.classList.toggle("has-subnav-open", !!cur);
    if (lock) {
      if (cur) {
        const sb = innerWidth - html.clientWidth;
        if (sb > 0) document.body.style.paddingRight = sb + "px";
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.paddingRight = "";
        document.body.style.overflow = "";
      }
    }
    o.onChange?.(cur);
  };

  const open = (id: string) => {
    clearTimeout(timer);
    if (!o.panels[id] || cur === id) return;
    cur = id;
    sync();
    if (o.focus) setTimeout(() => o.panels[id]?.querySelector<HTMLElement>(o.focus!)?.focus({ preventScroll: true }), 60);
  };
  const close = () => {
    clearTimeout(timer);
    if (!cur) return;
    const p = o.panels[cur];
    const back = p.contains(document.activeElement) ? o.triggers.find((t) => idOf(t) === cur) : null;
    cur = null;
    sync();
    back?.focus({ preventScroll: true });
  };

  o.triggers.forEach((t) => {
    if (hover) {
      on(t, "mouseenter", () => { clearTimeout(timer); const id = idOf(t); timer = window.setTimeout(() => open(id), delay); });
      on(t, "mouseleave", () => clearTimeout(timer));
    }
    on(t, "click", (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const id = idOf(t);
      if (cur === id) close(); else open(id);
    });
  });
  if (hover) (o.leaves ?? []).forEach((l) => on(l, "mouseenter", close));

  Object.values(o.panels).forEach((p) => {
    p.inert = true;
    const inner = p.querySelector<HTMLElement>("[data-subnav-inner]");
    if (inner && hover) on(inner, "mouseleave", (e: MouseEvent) => {
      // leaving upward into the header (towards another trigger) is handled by the triggers themselves
      const to = e.relatedTarget as Node | null;
      if (to && o.triggers.some((t) => t.contains(to))) return;
      close();
    });
    const bg = p.querySelector<HTMLElement>("[data-subnav-bg]");
    if (bg) {
      on(bg, "click", close);
      if (hover && bg.dataset.close === "enter") on(bg, "mouseenter", close);
    }
    const img = p.querySelector<HTMLImageElement>("img[data-subnav-image]");
    if (img) {
      p.querySelectorAll<HTMLElement>("[data-image]").forEach((it) => {
        on(it, "mouseenter", () => { img.src = it.dataset.image!; });
        on(it, "mouseleave", () => { img.src = img.dataset.src || img.src; });
      });
    }
    p.querySelectorAll<HTMLElement>("[data-subnav-close]").forEach((c) => on(c, "click", close));
  });
  on(window, "keydown", (e: KeyboardEvent) => { if (e.key === "Escape" && cur) close(); });

  sync();
  return {
    open: (id) => open(id),
    close,
    current: () => cur,
    kill() {
      clearTimeout(timer);
      offs.forEach((f) => f());
      cur = null;
      document.body.style.paddingRight = "";
      document.body.style.overflow = "";
      html.classList.remove("has-subnav-open", ...Object.keys(o.panels).map((id) => `has-subnav-${id}`));
    },
  };
}
