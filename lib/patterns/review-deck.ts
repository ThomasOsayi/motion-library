/* Pattern: review-deck (see PATTERNS.md). Needs gsap.
   A pile of quote cards seen three deep: each card behind sits one step further right and down (the
   step is the container's padding-right / padding-bottom divided by depth - 1), 2% smaller and turned
   to its own angle (2.5, -1.5, 1 deg). next() drops the front card out downward (yPercent 200, fade),
   moves the others one step forward and brings a new back card in from beyond the pile, all .75s on
   a cubic-bezier(.625,.05,0,1) curve; prev() drops the previous card in from above. The front card can
   be dragged with rubber-banding (tanh, 60% of its size); let go past 20% of its width or height to
   throw it, else it springs back (elastic). Autoplays every `interval` ms while `setActive(true)`, pauses
   on hover. Fewer cards than 2 x depth are cloned (aria-hidden) to fill the loop.

   <div class="cards" style="position:relative;padding:0 80px 80px 0">
     <article data-deck-card>...</article> ...   (cards: position:absolute; top:0; left:0; width:calc(100% - 80px))
   </div>
   const deck = reviewDeck(cards, { interval: 3000 }); deck.next(); deck.setActive(inView); deck.kill(); */

import gsap from "gsap";

export type ReviewDeckOpts = {
  depth?: number; min?: number; dur?: number; interval?: number;
  angles?: number[]; throwAt?: number; card?: string;
  onChange?: (index: number) => void;
};

/** cubic-bezier(x1,y1,x2,y2) as a gsap ease */
export function bezierEase(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (t: number) => ((ax * t + bx) * t + cx) * t;
  const Y = (t: number) => ((ay * t + by) * t + cy) * t;
  const dX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) { const d = dX(t); if (Math.abs(d) < 1e-6) break; t -= (X(t) - x) / d; }
    t = Math.min(1, Math.max(0, t));
    return Y(t);
  };
}

export function reviewDeck(box: HTMLElement, o: ReviewDeckOpts = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const P = o.depth ?? 3, MIN = o.min ?? 6, D = o.dur ?? 0.75;
  const ANG = o.angles ?? [2.5, -1.5, 1];
  const ease = bezierEase(0.625, 0.05, 0, 1);
  const sel = o.card ?? "[data-deck-card]";
  let cards = [...box.querySelectorAll<HTMLElement>(sel)];
  const clones: HTMLElement[] = [];
  if (cards.length && cards.length < MIN) {
    const base = [...cards];
    while (cards.length < MIN) base.forEach((c) => { if (cards.length >= MIN) return; const k = c.cloneNode(true) as HTMLElement; k.setAttribute("aria-hidden", "true"); box.appendChild(k); cards.push(k); clones.push(k); });
  }
  const N = cards.length;
  let cur = 0, busy = false, active = false, timer: number | null = null;
  const step = () => { const s = getComputedStyle(box); return { x: (parseFloat(s.paddingRight) || 0) / (P - 1), y: (parseFloat(s.paddingBottom) || 0) / (P - 1) }; };
  const ang = (i: number) => ANG[Math.min(i, ANG.length - 1)];

  function layout() {
    const { x, y } = step();
    cards.forEach((c) => { c.classList.remove("is-front"); gsap.set(c, { opacity: 0, pointerEvents: "none", zIndex: 0, x: 0, y: 0, xPercent: 0, yPercent: 0 }); });
    for (let i = 0; i < P; i++) {
      const c = cards[(cur + i) % N];
      gsap.set(c, { x: x * i, y: y * i, scale: 1 - i * 0.02, rotation: ang(i), zIndex: 999 - i, opacity: 1 });
      if (i === 0) { c.classList.add("is-front"); gsap.set(c, { pointerEvents: "auto" }); }
    }
    o.onChange?.(cur % (N - clones.length || N));
  }

  function next() {
    if (busy || !N) return;
    if (RM) { cur = (cur + 1) % N; layout(); return; }
    busy = true;
    const { x, y } = step();
    const tl = gsap.timeline({ onComplete: () => { cur = (cur + 1) % N; busy = false; layout(); } });
    tl.to(cards[cur], { yPercent: 200, opacity: 0, duration: D, ease }, 0);
    for (let i = 1; i < P; i++) { const k = i - 1; tl.to(cards[(cur + i) % N], { x: x * k, y: y * k, scale: 1 - k * 0.02, rotation: ang(k), zIndex: 999 - k, duration: D, ease }, 0); }
    const back = cards[(cur + P) % N], f = P - 1;
    gsap.set(back, { x: x * (P + 1), y: y * (P + 1), scale: 1 - (P + 1) * 0.02, rotation: ang(f), opacity: 0, zIndex: 999 - f, yPercent: 0 });
    tl.to(back, { x: x * f, y: y * f, scale: 1 - f * 0.02, opacity: 1, duration: D, ease }, 0.1);
  }

  function prev() {
    if (busy || !N) return;
    if (RM) { cur = (cur - 1 + N) % N; layout(); return; }
    busy = true;
    const { x, y } = step();
    const tl = gsap.timeline({ onComplete: () => { cur = (cur - 1 + N) % N; busy = false; layout(); } });
    const inc = cards[(cur - 1 + N) % N];
    gsap.set(inc, { yPercent: -200, opacity: 0, x: 0, y: 0, scale: 1, rotation: ang(0), zIndex: 1000 });
    tl.to(inc, { yPercent: 0, opacity: 1, duration: D, ease }, 0);
    for (let i = 0; i < P; i++) {
      const c = cards[(cur + i) % N], k = i + 1;
      if (k >= P) tl.to(c, { opacity: 0, x: x * k, y: y * k, scale: 1 - k * 0.02, duration: D, ease }, 0);
      else tl.to(c, { x: x * k, y: y * k, scale: 1 - k * 0.02, rotation: ang(k), zIndex: 999 - k, duration: D, ease }, 0);
    }
  }

  // drag the front card
  const band = (v: number, m: number) => Math.sign(v) * m * Math.tanh(Math.abs(v) / m);
  let drag: { id: number; x0: number; y0: number; c: HTMLElement; dx: number; dy: number } | null = null;
  const down = (e: PointerEvent) => {
    if (!active || busy || RM) return;
    const c = (e.target as HTMLElement).closest<HTMLElement>(".is-front");
    if (!c || !box.contains(c)) return;
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, c, dx: 0, dy: 0 };
    c.setPointerCapture(e.pointerId);
    stop();
  };
  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const r = drag.c.getBoundingClientRect();
    drag.dx = e.clientX - drag.x0; drag.dy = e.clientY - drag.y0;
    gsap.set(drag.c, { x: band(drag.dx, r.width * 0.6), y: band(drag.dy, r.height * 0.6) });
  };
  const up = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { c, dx, dy } = drag; drag = null;
    const r = c.getBoundingClientRect(), t = (o.throwAt ?? 20) / 100;
    if (Math.abs(dx) / r.width > t || Math.abs(dy) / r.height > t) next();
    else gsap.to(c, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.7)" });
    start();
  };
  box.addEventListener("pointerdown", down);
  box.addEventListener("pointermove", move);
  box.addEventListener("pointerup", up);
  box.addEventListener("pointercancel", up);

  const start = () => { stop(); if (active && (o.interval ?? 3000) > 0) timer = window.setInterval(next, o.interval ?? 3000); };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const enter = () => stop();
  const leave = () => start();
  box.addEventListener("mouseenter", enter);
  box.addEventListener("mouseleave", leave);
  const onResize = () => { if (!busy) layout(); };
  addEventListener("resize", onResize);
  layout();

  return {
    next: () => { next(); start(); },
    prev: () => { prev(); start(); },
    setActive(v: boolean) { active = v; v ? start() : stop(); },
    kill() {
      stop();
      removeEventListener("resize", onResize);
      box.removeEventListener("pointerdown", down); box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up); box.removeEventListener("pointercancel", up);
      box.removeEventListener("mouseenter", enter); box.removeEventListener("mouseleave", leave);
      gsap.killTweensOf(cards);
      clones.forEach((c) => c.remove());
    },
  };
}
