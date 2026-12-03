/* Pattern: arch-reveal (see PATTERNS.md). Needs gsap only for the timeline helper.
   An arch-shaped window (straight sides, semicircle top) that rises and grows until it is full bleed.
   Nothing is masked or clip-pathed: the window is a plain box with `border-radius: w/2 w/2 0 0` whose
   size and position are written every frame.

   Two ways to fill it:
   - "hole" mode (default): the box is transparent and paints the surround with its own spread shadow
     (`box-shadow: 0 0 0 200vmax <colour>`), so the live page underneath shows through the arch. Use it
     for a preloader curtain: put the box inside a fixed, overflow:hidden layer.
   - "frame" mode: pass `inner` (an image or layer). The box gets overflow:hidden and the inner layer is
     counter-offset every frame so it stays pinned to the viewport while the arch grows around it.

   States are { w, y } with w = arch width and y = top of the arch, both in px (use the vw()/vh() helpers).
   The arch always extends to the bottom of the layer, so once y < 0 and w > layer width it is full bleed.
   Optional `rings` are thin outline arches drawn `ringGap` px outside the window (decorative). */

import gsap from "gsap";

export type ArchState = { w: number; y: number };
export type ArchOpts = { inner?: HTMLElement | null; rings?: HTMLElement[]; ringGap?: number; layer?: HTMLElement | null };

export const vw = (n: number) => (innerWidth * n) / 100;
export const vh = (n: number) => (innerHeight * n) / 100;

export function makeArchWindow(box: HTMLElement, o: ArchOpts = {}) {
  const gap = o.ringGap ?? 20;
  const st: ArchState = { w: 0, y: 0 };
  Object.assign(box.style, { position: "absolute", boxSizing: "border-box" });
  if (o.inner) box.style.overflow = "hidden";
  function render() {
    const L = o.layer ?? box.offsetParent as HTMLElement | null;
    const W = L?.clientWidth ?? innerWidth, H = L?.clientHeight ?? innerHeight;
    const w = Math.max(0, st.w), r = w / 2, left = (W - w) / 2, top = st.y;
    const h = Math.max(H - top, r) + 2;
    const s = box.style;
    s.left = `${left}px`; s.top = `${top}px`; s.width = `${w}px`; s.height = `${h}px`;
    s.borderRadius = `${r}px ${r}px 0 0`;
    if (o.inner) {
      // counter-offset: keep the inner layer fixed to the layer's top-left while the box moves
      Object.assign(o.inner.style, { position: "absolute", left: `${-left}px`, top: `${-top}px`, width: `${W}px`, height: `${H}px` });
    }
    o.rings?.forEach((ring, i) => {
      const g = gap * (i + 1), rw = w + 2 * g, rr = rw / 2;
      Object.assign(ring.style, {
        position: "absolute", left: `${left - g}px`, top: `${top - g}px`, width: `${rw}px`, height: `${h + g + 2}px`,
        borderRadius: `${rr}px ${rr}px 0 0`, borderBottom: "0",
      });
    });
  }
  return {
    state: st,
    set(s: Partial<ArchState>) { Object.assign(st, s); render(); },
    render,
  };
}

/** Builds a timeline that walks the window through `states` (first one is set immediately).
    Play it as an intro, or hand it to ScrollTrigger ({ animation: tl, scrub: true }) to drive it by scroll.
    `states` may be functions so they re-measure on refresh. */
export function archTimeline(
  win: ReturnType<typeof makeArchWindow>,
  states: (ArchState | (() => ArchState))[],
  steps: { duration: number; ease?: string; position?: gsap.Position }[],
  tlVars: gsap.TimelineVars = {},
) {
  const get = (s: ArchState | (() => ArchState)) => (typeof s === "function" ? s() : s);
  win.set(get(states[0]));
  const tl = gsap.timeline(tlVars);
  steps.forEach((step, i) => {
    tl.to(win.state, {
      ...get(states[i + 1]),
      duration: step.duration,
      ease: step.ease ?? "power2.inOut",
      onUpdate: win.render,
    }, step.position);
  });
  return tl;
}
