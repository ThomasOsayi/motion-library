/* Pattern: footer-reveal (see PATTERNS.md). No dependencies.
   The page lifts off a footer that was waiting underneath: the footer is fixed to the bottom of the
   viewport behind the main content, a spacer of the same height keeps the scroll length, and the last
   section's rounded bottom corners slide up to uncover it. When the footer is taller than the viewport
   (phones, small laptops) it falls back to a normal static footer so nothing gets cut off.

   <main style="position:relative; z-index:2; background:#f8f8f2">...</main>
   <div data-spacer><footer>...</footer></div>
   const kill = footerReveal({ footer, spacer, zIndex: 1 });

   Main content needs its own background and a z-index above the footer. Works with Lenis and native scroll
   (pure CSS position, no scroll listener). */

export type FooterRevealOpts = {
  footer: HTMLElement;
  /** wrapper that keeps the scroll height while the footer is fixed */
  spacer: HTMLElement;
  zIndex?: number;
  /** keep a few px so the footer never fits only by rounding */
  margin?: number;
  /** class set on the spacer while the reveal is active */
  activeClass?: string;
};

export function footerReveal(o: FooterRevealOpts) {
  const { footer, spacer } = o;
  const cls = o.activeClass ?? "is-revealing";
  const set = () => {
    const h = footer.offsetHeight;
    if (h + (o.margin ?? 0) < innerHeight) {
      Object.assign(footer.style, { position: "fixed", left: "0", right: "0", bottom: "0", width: "100%", zIndex: String(o.zIndex ?? 1) });
      spacer.style.height = `${h}px`;
      spacer.classList.add(cls);
    } else {
      Object.assign(footer.style, { position: "", left: "", right: "", bottom: "", width: "", zIndex: "" });
      spacer.style.height = "";
      spacer.classList.remove(cls);
    }
  };
  set();
  const ro = new ResizeObserver(set);
  ro.observe(footer);
  addEventListener("resize", set);
  return () => {
    ro.disconnect();
    removeEventListener("resize", set);
    Object.assign(footer.style, { position: "", left: "", right: "", bottom: "", width: "", zIndex: "" });
    spacer.style.height = "";
    spacer.classList.remove(cls);
  };
}
