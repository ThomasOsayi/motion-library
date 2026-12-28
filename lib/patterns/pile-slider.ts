/* Pattern: pile-slider (see PATTERNS.md). No dependencies; you render the cards, it places them.
   A looping card pile in two slots: the current card on the left, the next on the right, and every later card
   stacked under the next one (and earlier cards hidden under the current), so stepping forward slides the
   right card over onto the left while a new one is revealed from the pile. Cards tilt alternately +2 / -2deg
   at 96% scale; the front pair gets a soft shadow. Moves run .55s on cubic-bezier(1,0,.35,1). Drag or swipe
   past 40px to step; one slot on phones.

   const p = pileSlider(track, cards, { gap: 20, perView: () => innerWidth < 768 ? 1 : 2, onChange: (i) => ... });
   p.next(); p.prev(); p.kill(); */

export function pileSlider(track: HTMLElement, cards: HTMLElement[], o: { gap?: number; perView?: () => number; onChange?: (i: number) => void; duration?: number } = {}) {
  const n = cards.length, gap = o.gap ?? 20, dur = o.duration ?? 550;
  const per = o.perView ?? (() => (innerWidth < 768 ? 1 : 2));
  let cur = 0;
  const place = (anim = true) => {
    const w = (track.clientWidth - gap * (per() - 1)) / per();
    cards.forEach((c, i) => {
      let d = (i - cur + n) % n;
      if (d > n / 2 + 1) d -= n; // cards just behind the current
      const slot = per() === 1 ? (d > 0 ? 0 : 0) : d >= 1 ? 1 : 0;
      c.style.width = `${w}px`;
      c.style.transition = anim ? `transform ${dur}ms cubic-bezier(1,0,.35,1), opacity ${dur}ms` : "none";
      c.style.transform = `translate3d(${slot * (w + gap)}px,0,0)`;
      c.style.zIndex = String(d === 0 ? n + 1 : d > 0 ? n - d : 0);
      c.style.opacity = per() === 1 ? (d === 0 || d === 1 ? "1" : "0") : d < 0 && d > -2 ? "1" : "1";
      c.classList.toggle("is-front", d === 0 || (per() > 1 && d === 1));
      c.classList.toggle("is-current", d === 0);
      c.classList.toggle("is-odd", i % 2 === 1);
    });
    o.onChange?.(cur);
  };
  const go = (k: number) => { cur = (cur + k + n) % n; place(); };
  let sx = 0, down = false;
  const pd = (e: PointerEvent) => { down = true; sx = e.clientX; };
  const pu = (e: PointerEvent) => { if (!down) return; down = false; const dx = e.clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); };
  track.addEventListener("pointerdown", pd); addEventListener("pointerup", pu);
  const onR = () => place(false);
  addEventListener("resize", onR);
  place(false);
  return { next: () => go(1), prev: () => go(-1), get index() { return cur; }, kill: () => { track.removeEventListener("pointerdown", pd); removeEventListener("pointerup", pu); removeEventListener("resize", onR); } };
}
