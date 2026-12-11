/* Pattern: blend-headings (see PATTERNS.md). No dependencies.
   A stack of tall "slides" (image on one side) whose headings do not scroll with them: each slide's heading
   lives in one fixed holder pinned to the bottom left of the screen with mix-blend-mode: exclusion, so white
   text reads black over a white page and turns into a negative wherever an image slides underneath it.
   While a slide is at least 60% on screen its heading is shown; headings play in from below when you scroll
   down onto a slide ("up": translateY(100px) to 0, .35s ease-out, caption first, title +.15s, button +.25s)
   and from above when you scroll back ("down"). When the section after the last slide comes into view the
   last heading drops out (.15s), and comes back when you scroll up again. Under the phone breakpoint the fixed
   holder is hidden and each slide shows its own inline heading instead (CSS only).

   const kill = blendHeadings({ slides: [...el.querySelectorAll(".slide")], headings: [...holder.children], next: nextSection });
   CSS hooks on each heading: .is-up, .is-down (play in), .is-hide-up, .is-hide-down (play out), hidden otherwise.
   Keyframes to copy are in the Quire stylesheet (app/sites/quire/quire.css, "blend headings"). */

export type BlendHeadingsOpts = {
  slides: HTMLElement[];
  headings: HTMLElement[];
  /** the section right after the slides (hides the last heading once it shows) */
  next?: HTMLElement | null;
  /** visible share of a slide that makes it active (reference: .6) */
  threshold?: number;
};

const STATES = ["is-up", "is-down", "is-hide-up", "is-hide-down"];

export function blendHeadings(o: BlendHeadingsOpts) {
  const th = o.threshold ?? 0.6;
  const { slides, headings } = o;
  let active = -1;
  const set = (i: number, cls: string | null) => {
    const h = headings[i]; if (!h) return;
    h.classList.remove(...STATES);
    if (cls) { void h.offsetWidth; h.classList.add(cls); h.style.display = ""; }
  };
  const reset = () => headings.forEach((h, i) => { if (i !== active) { h.classList.remove(...STATES); h.style.display = "none"; } });
  headings.forEach((h) => (h.style.display = "none"));

  const activate = (i: number, fromBelow: boolean) => {
    if (active === i) return;
    active = i; reset(); set(i, fromBelow ? "is-up" : "is-down");
  };
  const deactivate = (i: number, up: boolean) => {
    if (active !== i) return;
    set(i, up ? "is-hide-up" : "is-hide-down"); active = -1;
  };

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const i = slides.indexOf(e.target as HTMLElement);
      // A slide taller than the screen can never be 60% visible: fall back to "covers 60% of the screen".
      const share = Math.max(e.intersectionRatio, e.intersectionRect.height / innerHeight);
      if (share >= th) activate(i, e.boundingClientRect.top > 0);
      else if (active === i && e.boundingClientRect.top > 0) deactivate(i, true);
    }
  }, { threshold: [0, 0.05, 0.3, 0.6, 0.7, 1] });
  slides.forEach((s) => io.observe(s));

  let nextIo: IntersectionObserver | null = null;
  if (o.next) {
    nextIo = new IntersectionObserver(([e]) => {
      const last = slides.length - 1;
      if (e.isIntersecting && active === last) deactivate(last, false);
      else if (!e.isIntersecting && e.boundingClientRect.top > 0 && active === -1) {
        const r = slides[last].getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) activate(last, true);
      }
    });
    nextIo.observe(o.next);
  }
  return () => { io.disconnect(); nextIo?.disconnect(); headings.forEach((h) => { h.classList.remove(...STATES); h.style.display = ""; }); };
}
