/* Pattern: hero-header-state (see PATTERNS.md). No dependencies.
   Shop-style sticky header that sits transparent with light ink over a full-screen hero, turns opaque
   (page background, dark ink) once the page has scrolled past `opaqueAfter` (default: one viewport, i.e. the
   hero), slides up out of view while scrolling down by more than `slack` px per event and comes back on any
   scroll up. Pair it with CSS such as:

     .hdr { position: sticky; top: 0; transition: transform .28s ease, background-color .28s ease, color .28s ease; }
     .hdr:not(.is-opaque) { background: transparent; color: #fff; }
     .hdr:not(.is-opaque):hover, .hdr:focus-within { background: #fff; color: #000; }   // hover turns it white
     .hdr.is-hidden { transform: translateY(-100%); }

   const kill = heroHeaderState(headerEl, { opaqueAfter: () => innerHeight }); */

export type HeroHeaderOpts = {
  opaqueAfter?: number | (() => number); // scrollY past which the header goes opaque (one viewport)
  slack?: number;                          // ignore scroll deltas this small (2)
  opaqueClass?: string;                    // "is-opaque"
  hiddenClass?: string;                    // "is-hidden"
  isLocked?: () => boolean;                // skip hiding while a menu or drawer is open
};

export function heroHeaderState(el: HTMLElement, o: HeroHeaderOpts = {}) {
  const slack = o.slack ?? 2;
  const opq = o.opaqueClass ?? "is-opaque";
  const hid = o.hiddenClass ?? "is-hidden";
  const limit = () => (typeof o.opaqueAfter === "function" ? o.opaqueAfter() : o.opaqueAfter ?? innerHeight);
  let last = scrollY;
  const update = () => {
    const y = scrollY;
    const d = y - last;
    el.classList.toggle(opq, y > limit());
    if (o.isLocked?.()) { last = y; return; }
    if (y > slack && d > slack) el.classList.add(hid);
    else if (Math.abs(d) > slack) el.classList.remove(hid);
    last = y;
  };
  update();
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
}
