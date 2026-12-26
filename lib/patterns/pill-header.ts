/* Pattern: pill-header (see PATTERNS.md). No dependencies.
   Three scroll thresholds for a header that changes shape out of sight: past `small` (30px) it gets .is-small and
   slides up out of view (translateY(-100%)); past `mid` (200px) it gets .is-mid, the moment to restyle it (in the
   reference the big stacked logo shrinks and the column of links turns into a single navy pill bar); past `show`
   (550px) .is-show brings it back down already restyled. Scrolling back above the thresholds undoes them in reverse,
   so the large version is only ever seen at the very top. All the motion is a CSS transition on the header
   (500ms cubic-bezier(.34,.7,.27,1) in the reference). Plain scroll listener (safe with Lenis, see README Lessons).
   `media` limits it to wide screens; below it every class is removed.

   const kill = pillHeader(headerEl, { small: 30, mid: 200, show: 550, media: "(min-width: 1024px)" }); */

export type PillHeaderOpts = { small?: number; mid?: number; show?: number; media?: string; prefix?: string };

export function pillHeader(el: HTMLElement, o: PillHeaderOpts = {}) {
  const small = o.small ?? 30, mid = o.mid ?? 200, show = o.show ?? 550;
  const pre = o.prefix ?? "is-";
  const mq = o.media ? matchMedia(o.media) : null;
  const onScroll = () => {
    const on = !mq || mq.matches;
    const y = scrollY;
    el.classList.toggle(`${pre}small`, on && y >= small);
    el.classList.toggle(`${pre}mid`, on && y > mid);
    el.classList.toggle(`${pre}show`, on && y > show);
  };
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });
  mq?.addEventListener("change", onScroll);
  return () => { removeEventListener("scroll", onScroll); mq?.removeEventListener("change", onScroll); };
}
