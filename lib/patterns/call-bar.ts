/* Pattern: call-bar (see PATTERNS.md). No dependencies.
   Phone-only sticky booking bar for local services: a slim strip pinned to the bottom of the screen with a
   one-line offer ("New clients · Assessment £80") over two text actions (Call | Book). It waits below the
   screen (translateY(110%)) and slides up once the visitor has scrolled past `threshold` of a viewport
   (0.7s cubic-bezier(.075,.82,.165,1)), and drops away again while `hidden()` is true (menu open, footer
   in view, a form focused). Pass `pad` to reserve its height at the bottom of the page so nothing is covered.

   <div class="bar"><p>New clients · Assessment £80</p><div><a href="tel:...">Call</a><a href="#book">Book</a></div></div>
   .bar { position: fixed; left: 0; right: 0; bottom: 0; transform: translateY(110%);
          transition: transform .7s cubic-bezier(.075,.82,.165,1); padding-bottom: env(safe-area-inset-bottom) }
   .bar.is-on { transform: none }   @media (min-width: 768px) { .bar { display: none } }

   const bar = callBar({ el, threshold: .6, hidden: () => menuOpen, pad: pageRoot });
   bar.update();   // call after state that `hidden()` reads changes
   bar.kill(); */

export type CallBarOpts = {
  el: HTMLElement;
  /** fraction of the viewport height to scroll before it shows (default .6) */
  threshold?: number;
  /** extra condition that forces it away */
  hidden?: () => boolean;
  /** element that gets padding-bottom equal to the bar height while the bar is displayed */
  pad?: HTMLElement;
  /** class toggled on el (default is-on) */
  onClass?: string;
};

export function callBar(o: CallBarOpts) {
  const cls = o.onClass ?? "is-on", th = o.threshold ?? 0.6;
  let ticking = false;
  const update = () => {
    ticking = false;
    const show = scrollY > innerHeight * th && !(o.hidden?.() ?? false);
    o.el.classList.toggle(cls, show);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  const pad = () => {
    if (!o.pad) return;
    const visible = getComputedStyle(o.el).display !== "none";
    o.pad.style.paddingBottom = visible ? `${o.el.offsetHeight}px` : "";
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", pad);
  update(); pad();
  return {
    update,
    kill() {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", pad);
      if (o.pad) o.pad.style.paddingBottom = "";
      o.el.classList.remove(cls);
    },
  };
}
