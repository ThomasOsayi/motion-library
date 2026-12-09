/* Pattern: hide-header (see PATTERNS.md). No dependencies.
   Fixed transparent header that slides up out of view when scrolling down past `after` px and slides
   back when scrolling up (transform .3s linear, like site-builder "disappear on scroll" headers).
   Uses a plain scroll listener (safe with Lenis on phones, see README Lessons).

   const kill = hideHeader(header, { after: 200, minDelta: 6 }); */

export function hideHeader(el: HTMLElement, o: { after?: number; minDelta?: number; cls?: string } = {}) {
  const after = o.after ?? 200;
  const delta = o.minDelta ?? 6;
  const cls = o.cls ?? "is-hidden";
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    if (Math.abs(y - last) < delta) return;
    el.classList.toggle(cls, y > last && y > after);
    el.classList.toggle("is-scrolled", y > 10);
    last = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  return () => removeEventListener("scroll", onScroll);
}
