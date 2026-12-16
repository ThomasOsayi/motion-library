/* Pattern: colour-band-stack (see PATTERNS.md). No deps (CSS transitions do the motion).
   A full-screen stack of three colour bands (Contact / Pitch us / Casting), each a giant condensed word with an
   arrow on alternating sides. Hover: the resting arrow slides out of its side (.35s quad-out) while a second arrow
   slides in from the opposite side (.3s quad-in-out) and the word steps toward it. Click: the band opens
   (.5s quart-in-out) to show a second line and a button while the others fold to a sliver; clicking again, Escape
   or opening another band closes it. The module only toggles classes and measures heights:
   root.has-open, item.is-hover, item.is-open, and --band-content (px) on each item for the CSS.

   const kill = bandStack(root, { item: ".band" }); */
export function bandStack(root: HTMLElement, o: { item?: string; content?: string } = {}) {
  const items = Array.from(root.querySelectorAll<HTMLElement>(o.item ?? "[data-band]"));
  const measure = () => items.forEach((it) => {
    const c = it.querySelector<HTMLElement>(o.content ?? "[data-band-content]");
    if (!c) return;
    // measure at height:auto (scrollHeight misses content aligned to the end of a collapsed flex box)
    const { height, transition } = c.style;
    c.style.transition = "none"; c.style.height = "auto";
    it.style.setProperty("--band-content", `${c.getBoundingClientRect().height}px`);
    c.style.height = height; void c.offsetHeight; c.style.transition = transition;
  });
  const close = () => { items.forEach((i) => i.classList.remove("is-open")); root.classList.remove("has-open"); };
  const offs: (() => void)[] = [];
  items.forEach((it) => {
    const en = () => it.classList.add("is-hover");
    const le = () => { if (!it.classList.contains("is-open")) it.classList.remove("is-hover"); };
    const click = (e: Event) => {
      if ((e.target as HTMLElement).closest("button, a")) return; // the band's own button
      const was = it.classList.contains("is-open");
      close();
      if (!was) { measure(); it.classList.add("is-open", "is-hover"); root.classList.add("has-open"); }
      else if (!it.matches(":hover")) it.classList.remove("is-hover");
    };
    const key = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); click(e); } };
    it.addEventListener("mouseenter", en); it.addEventListener("mouseleave", le);
    it.addEventListener("click", click); it.addEventListener("keydown", key);
    offs.push(() => { it.removeEventListener("mouseenter", en); it.removeEventListener("mouseleave", le); it.removeEventListener("click", click); it.removeEventListener("keydown", key); });
  });
  const esc = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  addEventListener("keydown", esc); addEventListener("resize", measure);
  measure();
  return () => { offs.forEach((f) => f()); removeEventListener("keydown", esc); removeEventListener("resize", measure); };
}
