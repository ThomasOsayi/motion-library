/* Pattern: catalogue-grid (see PATTERNS.md). No dependencies.
   A numbered gallery catalogue on a fixed-column grid: every card has the same height, wide pieces span two or
   three columns, and empty spacer cells are dropped in so the rows read as loosely hung rather than packed.
   `packCatalogue` decides spans and spacers (seeded, so the layout is stable); `revealCatalogue` wipes each
   picture up out of its frame the first time it enters view (two counter-moving transforms, no clip-path tween).

   const cells = packCatalogue(items, { cols: 5, span: (it) => it.wide ? 2 : 1, seed: 7 });
   // render cells: { kind: "item", item, span } | { kind: "spacer" }; spacers get display:none under your breakpoint
   const off = revealCatalogue(root, { selector: "[data-reveal]", inner: "[data-reveal-inner]" }); */

export type CatalogueCell<T> = { kind: "item"; item: T; span: number } | { kind: "spacer"; span: 1 };

export function packCatalogue<T>(items: T[], o: { cols: number; span: (it: T, i: number) => number; seed?: number; spacerChance?: number }) {
  let s = (o.seed ?? 7) >>> 0 || 7;
  const rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1000) / 1000; };
  const chance = o.spacerChance ?? 0.28;
  const cells: CatalogueCell<T>[] = [];
  let used = 0;
  let spacersInRow = 0;
  items.forEach((it, i) => {
    const span = Math.min(o.cols, Math.max(1, o.span(it, i)));
    if (used + span > o.cols) { while (used < o.cols) { cells.push({ kind: "spacer", span: 1 }); used++; } used = 0; spacersInRow = 0; }
    if (spacersInRow === 0 && o.cols - used - span >= 1 && rnd() < chance) { cells.push({ kind: "spacer", span: 1 }); used++; spacersInRow++; }
    cells.push({ kind: "item", item: it, span });
    used += span;
    if (used === o.cols) { used = 0; spacersInRow = 0; }
  });
  while (used > 0 && used < o.cols) { cells.push({ kind: "spacer", span: 1 }); used++; }
  return cells;
}

export function revealCatalogue(root: HTMLElement, o: { selector?: string; inner?: string; duration?: number; ease?: string; stagger?: number } = {}) {
  const sel = o.selector ?? "[data-reveal]";
  const innerSel = o.inner ?? "[data-reveal-inner]";
  const dur = o.duration ?? 1200;
  const ease = o.ease ?? "cubic-bezier(.16,1,.3,1)";
  const boxes = Array.from(root.querySelectorAll<HTMLElement>(sel));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const prep = (b: HTMLElement) => {
    const inner = b.querySelector<HTMLElement>(innerSel);
    b.style.transform = "translate3d(0,101%,0)";
    if (inner) inner.style.transform = "translate3d(0,-101%,0)";
  };
  boxes.forEach(prep);
  const io = new IntersectionObserver((entries) => {
    let k = 0;
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const b = ((e.target as HTMLElement & { __rv?: HTMLElement }).__rv ?? e.target) as HTMLElement;
      const inner = b.querySelector<HTMLElement>(innerSel);
      const d = (k++ % 5) * (o.stagger ?? 70);
      const t = `transform ${dur}ms ${ease} ${d}ms`;
      b.style.transition = t; b.style.transform = "translate3d(0,0,0)";
      if (inner) { inner.style.transition = t; inner.style.transform = "translate3d(0,0,0)"; }
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -6% 0px" });
  // watch each box's parent frame: the box itself starts translated outside its overflow-hidden frame
  boxes.forEach((b) => { const f = (b.parentElement ?? b) as HTMLElement & { __rv?: HTMLElement }; f.__rv = b; io.observe(f); });
  return () => io.disconnect();
}
