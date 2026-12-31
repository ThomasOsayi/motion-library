// swing-carousel: an endless deck of tall cards that swing through the centre one at a time, after the lookbook of
// decathlonyestalgia.com. Every card owns one unit of a looping playhead and the next card starts `spacing` (.2) later;
// across its unit a card travels x 80vw -> 0 -> -80vw (120vw on phones; power1.in then power1.out), grows .75 -> 1 ->
// .75, turns from -30 to 7 to 30deg (15deg on phones, mirrored on odd cards), fades in over the first 30% and out over
// the last 30%, and is lifted above its neighbours near the centre. The playhead eases to its target (.4s power3);
// dragging the track moves it by (startX - x) * .001 * dragRatio and it snaps to the nearest card on release;
// prev / next snap one card. onActive fires with the card index whenever the snapped card changes.

import gsap from "gsap";

type Opts = {
  cards: HTMLElement[];
  /** element that takes the drag */
  track: HTMLElement;
  /** element that gets .is-dragging while pressed */
  root?: HTMLElement;
  spacing?: number;
  dragRatio?: number;
  mobile?: boolean;
  reduced?: boolean;
  onActive?: (i: number) => void;
};

export function swingCarousel({ cards, track, root = track, spacing = 0.2, dragRatio = 0.5, mobile = false, reduced = false, onActive }: Opts) {
  const n = cards.length;
  const loop = n * spacing;
  const wrap = gsap.utils.wrap(0, loop);
  const snap = gsap.utils.snap(spacing);
  const inE = gsap.parseEase("power1.in");
  const outE = gsap.parseEase("power1.out");
  const span = mobile ? 120 : 80;
  const tilt = mobile ? 15 : 30;
  const ph = { offset: 0 };
  let target = 0;
  let active = -1;

  const render = () => {
    const t = wrap(ph.offset);
    cards.forEach((c, i) => {
      // local progress of card i: .5 when the playhead sits on it
      let u = t - i * spacing + 0.5;
      u = ((u % loop) + loop) % loop;
      if (u > 1) { c.style.visibility = "hidden"; return; }
      c.style.visibility = "visible";
      const first = u < 0.5;
      const k = first ? inE(u / 0.5) : outE((u - 0.5) / 0.5);
      const x = first ? span * (1 - k) : -span * k;
      const sc = first ? 0.75 + 0.25 * k : 1 - 0.25 * k;
      const even = i % 2 === 0;
      const r0 = even ? -tilt : tilt, r1 = even ? 7 : -7, r2 = even ? tilt : -tilt;
      const rot = first ? r0 + (r1 - r0) * k : r1 + (r2 - r1) * k;
      const op = u < 0.3 ? inE(u / 0.3) : u > 0.7 ? 1 - outE((u - 0.7) / 0.3) : 1;
      c.style.transform = `translate3d(${x}vw,0,0) rotate(${rot}deg) scale(${sc})`;
      c.style.opacity = String(op);
      c.style.zIndex = String(100 - Math.round(Math.abs(u - 0.5) * 200));
      c.style.setProperty("--rel", String(1 - Math.abs(u - 0.5) * 2));
    });
  };
  const indexOf = (o: number) => ((Math.round(wrap(snap(o)) / spacing) % n) + n) % n;
  const go = (o: number, quick = false) => {
    target = o;
    gsap.to(ph, { offset: o, duration: quick || reduced ? 0 : 0.4, ease: "power3", overwrite: true, onUpdate: render });
    const a = indexOf(o);
    if (a !== active) { active = a; onActive?.(a); }
  };
  render();
  go(0, true);

  let down = false, sx = 0, start = 0, moved = false;
  const onDown = (e: PointerEvent) => {
    down = true; moved = false; sx = e.clientX; start = target;
    root.classList.add("is-dragging");
  };
  const onMove = (e: PointerEvent) => {
    if (!down) return;
    if (Math.abs(e.clientX - sx) > 3) moved = true;
    go(start + (sx - e.clientX) * 0.001 * dragRatio);
  };
  const onUp = () => {
    if (!down) return;
    down = false;
    root.classList.remove("is-dragging");
    if (moved) go(snap(target));
  };
  track.addEventListener("pointerdown", onDown);
  addEventListener("pointermove", onMove);
  addEventListener("pointerup", onUp);
  addEventListener("pointercancel", onUp);

  return {
    next: () => go(Math.ceil(target / spacing + 1e-6) * spacing),
    prev: () => go(Math.floor(target / spacing - 1e-6) * spacing),
    destroy: () => {
      gsap.killTweensOf(ph);
      track.removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
    },
  };
}
