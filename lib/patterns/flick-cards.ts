/* Pattern: flick-cards (see PATTERNS.md). Needs gsap.
   An endless hand of cards: the active card sits centred and flat, two neighbours each side lean out
   (offset, slight drop, tilt, shrink) and the rest wait hidden behind. Drag sideways and every card
   interpolates live toward its next slot; release past a threshold (or a quick flick) to commit with an
   elastic settle, otherwise it springs back. A click without movement on a side card brings it forward.

   const f = flickCards(group, items, { onChange: (i) => ... }); f.go(1) / f.go(-1) / f.kill()
   items: absolutely centred cards inside group. Sets data-flick-status (active, prev1, next1, prev2, next2, hidden). */

import gsap from "gsap";

type Slot = { x: number; y: number; rot: number; s: number; o: number; z: number };
export type FlickOpts = {
  slots?: Slot[];          // centre, +1, +2, beyond (mirrored for negatives); x/y in % of the card
  duration?: number;       // settle seconds (default .6)
  ease?: string;           // default elastic.out(1.2, 1)
  threshold?: number;      // fraction of group width to commit (default .1)
  start?: number;
  onChange?: (i: number, el: HTMLElement) => void;
  onDragState?: (s: "grab" | "grabbing") => void;
};

const DEF: Slot[] = [
  { x: 0, y: 0, rot: 0, s: 1, o: 1, z: 5 },
  { x: 25, y: 5, rot: 5, s: 0.9, o: 1, z: 4 },
  { x: 45, y: 7, rot: 10, s: 0.75, o: 1, z: 3 },
  { x: 55, y: 5, rot: 15, s: 0.6, o: 0, z: 2 },
];

export function flickCards(group: HTMLElement, items: HTMLElement[], o: FlickOpts = {}) {
  const S = o.slots ?? DEF, N = items.length;
  let cur = o.start ?? 0;
  const rel = (i: number, c: number) => { let d = i - c; if (d > N / 2) d -= N; else if (d < -N / 2) d += N; return d; };
  const slot = (d: number): Slot => {
    const a = Math.min(Math.abs(d), S.length - 1), sg = d < 0 ? -1 : 1, s = S[a];
    return { x: s.x * sg, y: s.y, rot: s.rot * sg, s: s.s, o: s.o, z: s.z };
  };
  const status = (d: number) => (d === 0 ? "active" : Math.abs(d) <= 2 ? `${d < 0 ? "prev" : "next"}${Math.abs(d)}` : "hidden");
  function render(c: number, animate: boolean) {
    items.forEach((el, i) => {
      const d = rel(i, c), p = slot(d);
      el.dataset.flickStatus = status(d);
      el.style.zIndex = String(p.z);
      const v = { xPercent: p.x, yPercent: p.y, rotation: p.rot, scale: p.s, opacity: p.o };
      if (animate) gsap.to(el, { ...v, duration: o.duration ?? 0.6, ease: o.ease ?? "elastic.out(1.2, 1)", overwrite: true });
      else gsap.set(el, v);
    });
    o.onChange?.(c, items[c]);
  }
  function go(step: number) { cur = (((cur + step) % N) + N) % N; render(cur, true); }
  function to(i: number) { cur = i; render(cur, true); }
  // drag
  let down = false, sx = 0, sy = 0, dx = 0, t0 = 0, moved = false, pid = -1;
  const W = () => group.offsetWidth || 1;
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sy = e.clientY; dx = 0; t0 = performance.now(); pid = e.pointerId;
    o.onDragState?.("grabbing");
  };
  const onMove = (e: PointerEvent) => {
    if (!down || e.pointerId !== pid) return;
    dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - sy)) { moved = true; try { group.setPointerCapture(pid); } catch {} }
    if (!moved) return;
    const t = Math.max(-1, Math.min(1, (dx / W()) * 2)), k = Math.abs(t);
    const nxt = (cur + (t > 0 ? -1 : 1) + N) % N;
    items.forEach((el, i) => {
      const a = slot(rel(i, cur)), b = slot(rel(i, nxt)), m = (f: keyof Slot) => a[f] + (b[f] - a[f]) * k;
      gsap.set(el, { xPercent: m("x"), yPercent: m("y"), rotation: m("rot"), scale: m("s"), opacity: m("o"), overwrite: true });
    });
  };
  const onUp = (e: PointerEvent) => {
    if (!down || e.pointerId !== pid) return;
    down = false; o.onDragState?.("grab");
    if (!moved) {
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-flick-status]");
      const i = card ? items.indexOf(card) : -1;
      if (i >= 0 && i !== cur) { e.preventDefault(); to(i); }
      return;
    }
    const v = dx / Math.max(1, performance.now() - t0);
    if (Math.abs(dx) > W() * (o.threshold ?? 0.1) || Math.abs(v) > 0.6) go(dx > 0 ? -1 : 1);
    else render(cur, true);
  };
  const block = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
  group.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  group.addEventListener("click", block, true);
  group.style.touchAction = "pan-y";
  render(cur, false);
  return {
    go, to, get index() { return cur; },
    kill() {
      group.removeEventListener("pointerdown", onDown); window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp);
      group.removeEventListener("click", block, true); gsap.killTweensOf(items);
    },
  };
}
