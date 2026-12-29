/* Pattern: column-accordion (see PATTERNS.md). No dependencies.
   Numbered column slider for quotes or team bios: one open panel holds the content and every other item is
   a thin grey column showing only its number; prev / next sit as two tall stacked buttons on the left.
   Stepping (or clicking a column) moves `.is-active`, and CSS animates flex-grow (open 1, closed 0 with a
   fixed basis, .3s ease-in-out) while the open panel's content fades in after the width settles. Wraps at
   both ends. On phones the closed columns can be hidden with CSS so it becomes a one-up slider with a
   01 / 06 counter (`[data-ca-count]` gets the padded index).

   const ca = columnAccordion(root, { onChange: (i) => {} });  ca.go(2);  ca.destroy(); */

export type ColumnAccordionOpts = { item?: string; prev?: string; next?: string; start?: number; onChange?: (i: number) => void };

export function columnAccordion(root: HTMLElement, o: ColumnAccordionOpts = {}) {
  const items = [...root.querySelectorAll<HTMLElement>(o.item ?? "[data-ca-item]")];
  const prev = root.querySelector<HTMLElement>(o.prev ?? "[data-ca-prev]");
  const next = root.querySelector<HTMLElement>(o.next ?? "[data-ca-next]");
  const counts = [...root.querySelectorAll<HTMLElement>("[data-ca-count]")];
  const pad = (n: number) => String(n).padStart(2, "0");
  let cur = -1;
  const go = (i: number) => {
    const n = items.length; i = ((i % n) + n) % n;
    if (i === cur) return;
    cur = i;
    items.forEach((el, k) => { el.classList.toggle("is-active", k === i); el.setAttribute("aria-expanded", String(k === i)); });
    counts.forEach((c) => (c.textContent = pad(i + 1)));
    o.onChange?.(i);
  };
  const onPrev = () => go(cur - 1), onNext = () => go(cur + 1);
  const clicks = items.map((el, k) => { const f = () => { if (k !== cur) go(k); }; el.addEventListener("click", f); return f; });
  prev?.addEventListener("click", onPrev); next?.addEventListener("click", onNext);
  go(o.start ?? 0);
  return {
    go, get index() { return cur; },
    destroy: () => { prev?.removeEventListener("click", onPrev); next?.removeEventListener("click", onNext); items.forEach((el, k) => el.removeEventListener("click", clicks[k])); },
  };
}
