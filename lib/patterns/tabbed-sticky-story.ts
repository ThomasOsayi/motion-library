/* Pattern: tabbed-sticky-story (see PATTERNS.md). No dependencies, native scroll or Lenis.
   A tall section with a sticky stage: a short label, a row of tabs with a top rule, a stack of text blocks
   and a framed photo (sheared with a static clip-path polygon). Scroll progress through the section picks
   ONE block at a time (floor(progress * n)); the new block arrives with a short keyframe (opacity .15 and
   18px from the scroll direction, .38s) even if the visitor stops between steps, the photos cross-fade and
   the matching tab's rule turns solid. Clicking a tab scrolls to the middle of its window.

   <section data-story>                         height: 280svh while active (CSS, under .is-story)
     <div data-stage>                           position: sticky; top: var(--head); height: calc(100svh - var(--head))
       <button data-tab/>x3  <div data-item/>x3  <img data-plan/>x3
   const kill = tabbedStickyStory({ section, stage, items, images, tabs });

   CSS hooks: section.is-story, item.is-vu (visible), item.is-changing (play the arrive keyframe, reads
   --story-enter from the section), image.is-on, tab.is-on + aria-current. If a block does not fit the
   stage, or reduced motion is on, the pattern removes .is-story and everything reads as a normal stack. */

export type TabbedStoryOpts = {
  section: HTMLElement;
  stage: HTMLElement;
  items: HTMLElement[];
  images?: HTMLElement[];
  tabs?: HTMLElement[];
  /** the box the items must fit in (defaults to the items' parent) */
  zone?: HTMLElement;
  /** px the next block travels in from (sign follows scroll direction) */
  enter?: number;
  onChange?: (index: number, prev: number) => void;
};

export function tabbedStickyStory(o: TabbedStoryOpts) {
  const { section: sec, stage, items } = o;
  const imgs = o.images ?? [];
  const tabs = o.tabs ?? [];
  const zone = o.zone ?? (items[0]?.parentElement as HTMLElement);
  const enter = o.enter ?? 18;
  const n = items.length;
  const mr = matchMedia("(prefers-reduced-motion: reduce)");
  let active = false, current = -1, raf = 0;

  const choose = (i: number, animate: boolean) => {
    if (i === current) return;
    const prev = current;
    sec.style.setProperty("--story-enter", `${i < current ? -enter : enter}px`);
    current = i;
    items.forEach((it, k) => {
      it.classList.toggle("is-vu", k === i);
      it.classList.remove("is-changing");
      if (k === i && animate) { void it.offsetWidth; it.classList.add("is-changing"); }
      it.inert = k !== i;
    });
    imgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
    tabs.forEach((b, k) => {
      b.classList.toggle("is-on", k === i);
      if (k === i) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    o.onChange?.(i, prev);
  };

  const stickyTop = () => parseFloat(getComputedStyle(stage).top) || 0;
  const frame = () => {
    raf = 0;
    if (!active) return;
    const r = sec.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (stickyTop() - r.top) / Math.max(1, r.height - stage.offsetHeight)));
    choose(Math.min(n - 1, Math.floor(p * n)), current >= 0);
  };
  const request = () => { if (active && !raf) raf = requestAnimationFrame(frame); };

  const reset = () => {
    active = false; current = -1;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    sec.classList.remove("is-story");
    items.forEach((it) => { it.inert = false; it.classList.remove("is-changing", "is-vu"); });
    imgs.forEach((im, k) => im.classList.toggle("is-on", k === 0));
    removeEventListener("scroll", request);
  };
  const measure = () => {
    if (mr.matches) { reset(); return; }
    sec.classList.add("is-story");
    const fits = items.every((it) => it.scrollHeight <= zone.clientHeight + 2);
    if (!fits) { reset(); return; }
    if (!active) addEventListener("scroll", request, { passive: true });
    active = true;
    frame();
  };

  const clicks = tabs.map((b, i) => {
    const h = () => {
      if (!active) return;
      const r = sec.getBoundingClientRect();
      const dist = r.height - stage.offsetHeight;
      scrollTo({ top: scrollY + r.top - stickyTop() + dist * ((i + 0.5) / n), behavior: "smooth" });
    };
    b.addEventListener("click", h);
    return () => b.removeEventListener("click", h);
  });

  let alive = true;
  measure();
  addEventListener("resize", measure);
  mr.addEventListener?.("change", measure);
  document.fonts?.ready.then(() => { if (alive) measure(); });

  return () => {
    alive = false;
    reset();
    clicks.forEach((k) => k());
    removeEventListener("resize", measure);
    mr.removeEventListener?.("change", measure);
  };
}
