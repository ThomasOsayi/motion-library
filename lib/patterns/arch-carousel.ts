/* Pattern: arch-carousel (see PATTERNS.md). Needs gsap.
   Centred, endless photo carousel: the active slide sits in the middle and morphs (via CSS on
   .is-active, e.g. circle -> wide arch), neighbours peek in at the edges, slides further away wait
   off screen and wrap round without crossing the view. A caption card for the active slide can be
   swapped in onChange. Arrows, dots, keyboard and horizontal swipe / drag.

   const c = makeArchCarousel(stage, {
     slides: [...stage.querySelectorAll(".slide")],
     step: () => innerWidth < 768 ? innerWidth * 0.9 : 732,   // distance between slide centres (px)
     duration: 0.9, ease: "cubic-bezier" via CustomEase or any gsap ease string,
     onChange: (i) => {...},
   });
   c.next(); c.prev(); c.go(2); c.kill(); */

import gsap from "gsap";

export type ArchCarouselOpts = {
  slides: HTMLElement[];
  step: () => number;
  duration?: number;
  ease?: string;
  start?: number;
  onChange?: (i: number, prev: number) => void;
  swipeTarget?: HTMLElement;
};

export function makeArchCarousel(stage: HTMLElement, o: ArchCarouselOpts) {
  const n = o.slides.length, dur = o.duration ?? 0.9, ease = o.ease ?? "power2.inOut";
  let cur = o.start ?? 0;
  const offs = o.slides.map(() => 0);
  const off = (k: number, c: number) => { let d = (k - c) % n; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; };
  const place = (animate: boolean) => {
    const s = o.step();
    o.slides.forEach((el, k) => {
      const d = off(k, cur), jump = Math.abs(d - offs[k]) > 1;
      offs[k] = d;
      el.classList.toggle("is-active", d === 0);
      el.classList.toggle("is-near", Math.abs(d) === 1);
      el.setAttribute("aria-hidden", d === 0 ? "false" : "true");
      const vars = { x: d * s, xPercent: -50, zIndex: d === 0 ? 2 : 1 };
      if (!animate || jump) gsap.set(el, vars); else gsap.to(el, { ...vars, duration: dur, ease, overwrite: true });
    });
  };
  place(false);
  const go = (to: number) => {
    to = ((to % n) + n) % n;
    if (to === cur) return;
    const p = cur; cur = to; place(true); o.onChange?.(cur, p);
  };
  const next = () => go(cur + 1), prev = () => go(cur - 1);

  const t = o.swipeTarget ?? stage;
  let sx = 0, sy = 0, down = false, moved = false;
  const pd = (e: PointerEvent) => { down = true; moved = false; sx = e.clientX; sy = e.clientY; };
  const pm = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { down = false; moved = true; if (dx < 0) next(); else prev(); }
  };
  const pu = () => { down = false; };
  const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
  const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") next(); else if (e.key === "ArrowLeft") prev(); };
  t.style.touchAction = "pan-y";
  t.addEventListener("pointerdown", pd); t.addEventListener("pointermove", pm); addEventListener("pointerup", pu);
  t.addEventListener("click", clk, true); stage.addEventListener("keydown", key);
  t.addEventListener("dragstart", (e) => e.preventDefault());
  const rs = () => place(false);
  addEventListener("resize", rs);
  return {
    go, next, prev, get index() { return cur; },
    kill() {
      t.removeEventListener("pointerdown", pd); t.removeEventListener("pointermove", pm); removeEventListener("pointerup", pu);
      t.removeEventListener("click", clk, true); stage.removeEventListener("keydown", key); removeEventListener("resize", rs);
      o.slides.forEach((el) => gsap.killTweensOf(el));
    },
  };
}
