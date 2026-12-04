/* Pattern: fan-deck (see PATTERNS.md). Needs gsap (+ ScrollTrigger for pinFanDeck).
   A deck of cards stacked on one pivot (bottom centre of the card) that fans out like playing cards:
   neighbours rotate +-angle around the pivot along a circular arc, shrink a little and drop behind.
   Positions are continuous, so the deck can be scrubbed by scroll (pinFanDeck), dragged, or stepped.

   const deck = makeFanDeck(wrapper, slides, { angle: 60, scaleStep: 0.12, radius: 1.4, onIndex: i => ... });
   deck.goTo(2) / deck.render(1.5) / deck.layout() on resize / deck.kill()
   pinFanDeck(section, deck, { step: () => innerHeight * 0.6 }) pins the section, one step per card, snaps.
   bindFanDrag(deck, el) adds pointer swipe (horizontal) for phones or when not pinned.

   Slides get .is-active on the nearest card and a `--fan-d` CSS variable (0 active .. 1 one slot away)
   so CSS can dim the neighbours' text. Each slide's data-color (optional) is passed to onIndex. */

import gsap from "gsap";

export type FanOpts = {
  angle?: number;       // degrees per slot
  scaleStep?: number;   // scale lost per slot
  radius?: number;      // arc radius as a multiple of the card width (0 = rotate in place)
  maxSlot?: number;     // slots beyond this stack behind the outermost
  loop?: boolean;
  onIndex?: (i: number, slide: HTMLElement) => void;
};

export function makeFanDeck(wrapper: HTMLElement, slides: HTMLElement[], o: FanOpts = {}) {
  const angle = o.angle ?? 60, step = o.scaleStep ?? 0.12, R = o.radius ?? 1.4, MAX = o.maxSlot ?? 2;
  const N = slides.length;
  let pos = 0, idx = -1, w = 0;
  let tw: gsap.core.Tween | null = null;
  const st = { p: 0 };
  function layout() {
    w = slides[0]?.offsetWidth ?? 0;
    let h = 0;
    slides.forEach((s) => { h = Math.max(h, s.offsetHeight); });
    wrapper.style.height = `${h}px`;
    render(pos);
  }
  function slot(i: number, p: number) {
    if (!o.loop) return i - p;
    let s = (((i - p) % N) + N) % N;
    if (s > N / 2) s -= N;
    return s;
  }
  function render(p: number) {
    pos = p;
    slides.forEach((s, i) => {
      const k = Math.max(-MAX, Math.min(MAX, slot(i, p)));
      const a = Math.abs(k), rad = (k * angle * Math.PI) / 180;
      gsap.set(s, {
        rotation: k * angle, scale: Math.max(0.3, 1 - a * step),
        x: R > 0 ? R * w * Math.sin(rad) : 0, y: R > 0 ? R * w * (1 - Math.cos(rad)) : 0,
        transformOrigin: "50% 100%", zIndex: Math.round(10 + (MAX - a) * 10),
      });
      s.style.setProperty("--fan-d", String(Math.min(1, a)));
    });
    const n = Math.max(0, Math.min(N - 1, Math.round(o.loop ? ((p % N) + N) % N : p))) % N;
    if (n !== idx) {
      idx = n;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === n));
      o.onIndex?.(n, slides[n]);
    }
  }
  function goTo(i: number, dur = 0.7) {
    const to = o.loop ? i : Math.max(0, Math.min(N - 1, i));
    tw?.kill();
    st.p = pos;
    tw = gsap.to(st, { p: to, duration: dur, ease: "power2.inOut", onUpdate: () => render(st.p) });
  }
  layout();
  return {
    get index() { return idx; },
    get pos() { return pos; },
    count: N, render, goTo, layout,
    stop() { tw?.kill(); },
    kill() { tw?.kill(); gsap.set(slides, { clearProps: "transform,zIndex" }); wrapper.style.height = ""; },
  };
}

export type FanDeck = ReturnType<typeof makeFanDeck>;

/** Pins `section` and scrubs the deck one card per `step` px of scroll, snapping to cards. */
export function pinFanDeck(section: HTMLElement, deck: FanDeck, o: { step?: () => number; scrub?: boolean | number; start?: string } = {}) {
  const step = o.step ?? (() => innerHeight * 0.6);
  const proxy = { p: 0 };
  const tw = gsap.fromTo(proxy, { p: 0 }, {
    p: deck.count - 1, ease: "none", onUpdate: () => { deck.stop(); deck.render(proxy.p); },
    scrollTrigger: {
      trigger: section, pin: true, start: o.start ?? "top top", end: () => "+=" + step() * (deck.count - 1),
      scrub: o.scrub ?? true, invalidateOnRefresh: true,
      snap: { snapTo: 1 / (deck.count - 1), duration: { min: 0.3, max: 0.8 }, ease: "power2.inOut", delay: 0.1 },
    },
  });
  return {
    /** jump the page so the pinned deck shows card i (for dots / clicks while pinned) */
    scrollToIndex(i: number, scrollTo: (y: number) => void) {
      const s = tw.scrollTrigger!; scrollTo(s.start + (s.end - s.start) * (i / (deck.count - 1)));
    },
    kill() { tw.scrollTrigger?.kill(); tw.kill(); },
  };
}

/** Horizontal swipe / drag on `el` moves the deck; releases snap to the nearest card. */
export function bindFanDrag(deck: FanDeck, el: HTMLElement, pxPerCard = 220) {
  let x0 = 0, p0 = 0, down = false, moved = false;
  const dn = (e: PointerEvent) => { down = true; moved = false; x0 = e.clientX; p0 = deck.pos; deck.stop(); };
  const mv = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 6) moved = true;
    deck.render(Math.max(-0.3, Math.min(deck.count - 0.7, p0 - dx / pxPerCard)));
  };
  const up = () => { if (!down) return; down = false; deck.goTo(Math.round(deck.pos), 0.5); };
  const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); } };
  el.addEventListener("pointerdown", dn); window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
  el.addEventListener("click", click, true);
  el.style.touchAction = "pan-y";
  return () => {
    el.removeEventListener("pointerdown", dn); window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up);
    el.removeEventListener("click", click, true);
  };
}
