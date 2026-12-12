/* Pattern: rise-panels (see PATTERNS.md). No dependencies.
   A row of full-height link panels where every panel but the first trails behind and rises into place as
   the row scrolls in, so the row assembles from left to right:
     i = clamp((row.bottom - innerHeight) * 100 / row.height, 0, 100)      // 100 = row bottom a full row below the fold
     panel k (k >= 1): translateY(max(0, i - lead[k]) %)                     // lead gives a panel a head start
   With the default lead [0, 25, 0] the middle panel settles first after the first, the last one last.
   Off under 1024px or with reduced motion, and a panel holding keyboard focus is never offset.

   const kill = risePanels(row, { lead: [0, 25, 0] });
   The row needs overflow: hidden so rising panels are clipped. */

export function risePanels(row: HTMLElement, o: { lead?: number[]; query?: string } = {}) {
  const lead = o.lead ?? [0, 25, 0];
  const mq = matchMedia(o.query ?? "(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
  let raf = 0;
  const frame = () => {
    raf = 0;
    const r = row.getBoundingClientRect();
    const i = Math.min(100, Math.max(0, ((r.bottom - innerHeight) * 100) / Math.max(1, r.height)));
    [...row.children].forEach((c, k) => {
      const el = c as HTMLElement;
      if (!mq.matches || k === 0 || el.contains(document.activeElement)) { el.style.removeProperty("transform"); return; }
      el.style.transform = `translateY(${Math.max(0, i - (lead[k] ?? 0)).toFixed(2)}%)`;
    });
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener("scroll", on, { passive: true });
  addEventListener("resize", on);
  mq.addEventListener("change", on);
  row.addEventListener("focusin", on);
  row.addEventListener("focusout", on);
  frame();
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", on); removeEventListener("resize", on);
    mq.removeEventListener("change", on);
    row.removeEventListener("focusin", on); row.removeEventListener("focusout", on);
    [...row.children].forEach((c) => (c as HTMLElement).style.removeProperty("transform"));
  };
}
