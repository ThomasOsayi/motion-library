/* Pattern: roster-place-portrait (see PATTERNS.md). Needs gsap.
   A roster list scrolls past a fixed "place" (a box inside a pinned title). Whichever row's centre is nearest the
   place's centre becomes active: its portrait is cloned into the place and wiped in from the bottom with a crooked
   five-point edge (each vertex its own duration and ease, played at timeScale 3, about .7s), while the previous
   portrait wipes out upwards the same way and is removed. Rows get .is-active. Pair with sceneSnap points so the
   scroll settles with a row centred on the place.

   The portrait element needs this clip-path (vertex variables default to 100%):
   polygon(0 var(--y1,100%), 27.7% var(--y2,100%), 65% var(--y25,100%), 92.7% var(--y3,100%), 100% var(--y4,100%),
           100% var(--y5,100%), 92.7% var(--y6,100%), 65% var(--y65,100%), 27.7% var(--y7,100%), 0 var(--y8,100%))

   const r = rosterPlace({ rows, place, host, portrait: (i) => rows[i].querySelector("figure")! });
   addEventListener("scroll", r.update); */
import gsap from "gsap";

const IN = [
  { v: "--y4", d: 1.1, delay: 0.9, e: "quart.inOut" },
  { v: "--y3", d: 1.35, delay: 0.65, e: "quart.inOut" },
  { v: "--y2", d: 2, delay: 0, e: "quad.inOut" },
  { v: "--y1", d: 1.75, delay: 0.25, e: "quad.inOut" },
  { v: "--y25", d: 1.6, delay: 0.4, e: "quart.inOut" },
];
const OUT = [
  { v: "--y5", d: 1.1, delay: 0.9, e: "quart.inOut" },
  { v: "--y6", d: 1.35, delay: 0.65, e: "quart.inOut" },
  { v: "--y7", d: 2, delay: 0, e: "quad.inOut" },
  { v: "--y8", d: 1.75, delay: 0.25, e: "quad.inOut" },
  { v: "--y65", d: 1.6, delay: 0.4, e: "quart.inOut" },
];

export function rosterPlace(o: {
  rows: HTMLElement[];
  place: HTMLElement;              // the box whose centre picks the active row
  host: HTMLElement;               // where portrait clones are appended (sized like the place)
  portrait: (i: number) => HTMLElement;
  timeScale?: number;              // default 3
  maxDistance?: number;            // px; beyond this no row is active (default: one row height * 1.5)
  onChange?: (i: number | null) => void;
}) {
  let active: number | null = null;
  let current: HTMLElement | null = null;
  const ts = o.timeScale ?? 3;

  const hide = () => {
    if (!current) return;
    const el = current; current = null;
    const tl = gsap.timeline({ paused: true, onComplete: () => el.remove() });
    for (const p of OUT) tl.fromTo(el, { [p.v]: "100%" }, { [p.v]: "0%", duration: p.d, delay: p.delay, ease: p.e }, 0);
    gsap.delayedCall(0.1, () => tl.timeScale(ts).play());
  };
  const show = (i: number) => {
    hide();
    const el = o.portrait(i).cloneNode(true) as HTMLElement;
    el.classList.add("is-placed");
    o.host.appendChild(el);
    current = el;
    const tl = gsap.timeline({ paused: true });
    for (const p of IN) tl.fromTo(el, { [p.v]: "100%" }, { [p.v]: "0%", duration: p.d, delay: p.delay, ease: p.e }, 0);
    tl.timeScale(ts).play();
  };
  const update = () => {
    const pr = o.place.getBoundingClientRect();
    const cy = pr.top + pr.height / 2;
    let best: number | null = null, bd = Infinity;
    o.rows.forEach((r, i) => {
      const b = r.getBoundingClientRect();
      const d = Math.abs(b.top + b.height / 2 - cy);
      if (d < bd) { bd = d; best = i; }
    });
    const lim = o.maxDistance ?? (o.rows[0]?.offsetHeight ?? 20) * 1.5;
    if (bd > lim) best = null;
    set(best);
  };
  /** Drive it directly instead (for example from a scrubbed ScrollTrigger's progress). */
  const set = (best: number | null) => {
    if (best === active) return;
    active = best;
    o.rows.forEach((r, i) => r.classList.toggle("is-active", i === best));
    if (best === null) hide(); else show(best);
    o.onChange?.(best);
  };
  /** Scroll positions (window scroll) that centre each row on the place. */
  const points = () => {
    const pr = o.place.getBoundingClientRect();
    const cy = pr.top + pr.height / 2;
    return o.rows.map((r) => { const b = r.getBoundingClientRect(); return scrollY + (b.top + b.height / 2 - cy); });
  };
  return { update, set, points, kill: () => { current?.remove(); current = null; } };
}
