/* Pattern: ring-lock (see PATTERNS.md). Needs gsap.
   A portrait cut into three concentric circular rings (outer disc, middle ring, inner disc) that turn
   one after the other like a combination lock, scrambling the face, then unwind back in place. A dashed
   marker ring hops to the size of the ring that is moving and turns with it. Each loop can swap to the
   next portrait ring by ring halfway through each turn (onSwap), so the face changes while scrambled.

   Markup: wrap > [data-ring="0|1|2"] (each a circle, overflow hidden, holding the same image(s) at the same
   scale, largest first) + [data-ring-marker]. Every ring holds one <img> per person (stacked).
   const r = ringLock(wrap, { onPerson: (i) => ... }); r.play() / r.pause() / r.kill() */

import gsap from "gsap";

export type RingLockOpts = {
  turn?: number;        // seconds per scramble turn (default .75)
  back?: number;        // seconds per unwind turn (default .45)
  hop?: number;         // seconds for the marker to change size (default .4)
  gap?: number;         // min degrees between the three angles (default 45)
  minAbs?: number;      // min |angle| (default 30)
  range?: number;       // max |angle| (default 180)
  hold?: number;        // pause before each loop (default 1)
  onPerson?: (i: number) => void;
  onIndicator?: (p: number) => void; // 0..1 countdown progress for a dial indicator
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);
export function pickAngles(gap = 45, minAbs = 30, range = 180): [number, number, number] {
  for (let k = 0; k < 200; k++) {
    const a = [0, 0, 0].map(() => (Math.random() < 0.5 ? -1 : 1) * rand(minAbs, range));
    if (Math.abs(a[0] - a[1]) >= gap && Math.abs(a[1] - a[2]) >= gap && Math.abs(a[0] - a[2]) >= gap) return a as [number, number, number];
  }
  return [range * 0.8, -range * 0.5, range * 0.3];
}

export function ringLock(wrap: HTMLElement, o: RingLockOpts = {}) {
  const rings = [0, 1, 2].map((i) => wrap.querySelector<HTMLElement>(`[data-ring="${i}"]`)!);
  const marker = wrap.querySelector<HTMLElement>("[data-ring-marker]");
  const imgs = rings.map((r) => [...r.querySelectorAll<HTMLElement>("img,[data-ring-img]")]);
  const people = Math.max(1, imgs[0].length);
  let person = 0;
  const T = o.turn ?? 0.75, B = o.back ?? 0.45, H = o.hop ?? 0.4;
  const show = (ring: number, p: number) => imgs[ring].forEach((im, k) => gsap.set(im, { autoAlpha: k === p ? 1 : 0 }));
  rings.forEach((_, i) => show(i, 0));
  gsap.set([...rings, marker].filter(Boolean), { transformOrigin: "50% 50%", rotation: 0 });
  const w0 = rings[0].offsetWidth || 1;
  const sc = (i: number) => (rings[i].offsetWidth || 1) / w0; // marker sized to the outer ring at scale 1
  const tl = gsap.timeline({ repeat: -1, paused: true, onRepeat: build });
  function build() {
    tl.clear();
    const [a, b, c] = pickAngles(o.gap ?? 45, o.minAbs ?? 30, o.range ?? 180);
    const ind = { p: 0 };
    if (o.onIndicator) tl.to(ind, { p: 1, duration: o.hold ?? 1, ease: "none", onUpdate: () => o.onIndicator!(ind.p) }, 0);
    tl.add("go", o.hold ?? 1);
    const next = (person + 1) % people;
    tl.call(() => { person = next; o.onPerson?.(person); }, undefined, "go");
    const seq: [number, number][] = [[2, c], [1, b], [0, a]];
    let first = true;
    seq.forEach(([i, ang]) => {
      if (marker) tl.to(marker, { scale: sc(i), duration: H, ease: "power3.inOut" }, first ? "go" : ">");
      first = false;
      tl.to(rings[i], { rotation: ang, duration: T, ease: "power3.inOut" }, ">");
      if (marker) tl.to(marker, { rotation: `+=${ang}`, duration: T, ease: "power3.inOut" }, "<");
      tl.call(() => show(i, next), undefined, `<+=${T * 0.37}`);
    });
    seq.forEach(([i, ang]) => {
      if (marker) tl.to(marker, { scale: sc(i), duration: H, ease: "power3.inOut" }, ">");
      tl.to(rings[i], { rotation: 0, duration: B, ease: "power3.inOut" }, ">");
      if (marker) tl.to(marker, { rotation: `+=${-ang}`, duration: B, ease: "power3.inOut" }, "<");
    });
    if (o.onIndicator) tl.to(ind, { p: 0, duration: B, ease: "none", onUpdate: () => o.onIndicator!(ind.p) }, "<");
    tl.to({}, { duration: 0.6 });
  }
  build();
  if (marker) gsap.set(marker, { scale: 1 });
  return {
    tl,
    play: () => tl.play(),
    pause: () => tl.pause(),
    kill: () => tl.kill(),
    get person() { return person; },
  };
}
