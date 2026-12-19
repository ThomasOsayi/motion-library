/* Pattern: scroll-theme-flip (see PATTERNS.md). No dependencies.
   Flips a whole page from its dark theme to a light one once the reader is past a share of the page
   (default 50% of the scrollable height), and back when they return. Pair it with CSS custom properties
   that the class redefines and a 400ms colour / background / border transition on the themed surfaces,
   so every section that paints with var(--bg) / var(--ink) changes together. A plain scroll listener
   (not a ScrollTrigger), so it keeps firing on phones and under pins.

   const kill = scrollThemeFlip(root, { threshold: .5, cls: "is-light" }); */

export function scrollThemeFlip(target: HTMLElement, o: { threshold?: number; cls?: string } = {}) {
  const th = o.threshold ?? 0.5, cls = o.cls ?? "is-light";
  const apply = () => {
    const d = document.documentElement;
    const max = d.scrollHeight - innerHeight || 1;
    target.classList.toggle(cls, scrollY / max >= th);
  };
  target.classList.remove(cls);
  apply();
  addEventListener("scroll", apply, { passive: true });
  addEventListener("resize", apply);
  return () => { removeEventListener("scroll", apply); removeEventListener("resize", apply); target.classList.remove(cls); };
}
