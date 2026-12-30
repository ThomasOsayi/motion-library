/* Pattern: thumb-handoff (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Pinned service stage: one big photo in the middle, the previous service as a small thumb at its top-left and
   the next one as a small thumb at the bottom of the text column. Scrolling hands over: the big photo shrinks
   into the previous-thumb slot while the next thumb grows into the big slot (the photo inside stays cover-
   fitted), the older thumb shrinks away to nothing and the following one pops up in the next slot; the text
   column crossfades (old text rises out, new text rises in). Each step holds, then moves over `move` of its
   share of the scroll (power2.inOut), scrubbed with smoothing. Slots are invisible placeholder boxes measured
   with offsetLeft/offsetTop, so layout lives in CSS.

   Markup:
     <section data-th>                          (tall: e.g. (n * 70 + 100)vh)
       <div data-th-stage>                      (position: sticky; top: 0; height: 100vh; position context)
         <i data-th-slot="prev" /> <i data-th-slot="big" /> <i data-th-slot="next" />
         <figure data-th-img><img /></figure> x n   (absolute, overflow hidden)
         <div data-th-text> x n                 (stacked in one grid cell)
       </div>
     </section>
   const kill = thumbHandoff(section, { move: 0.6, scrub: 0.8, onStep: (i) => {} }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type ThumbHandoffOpts = { move?: number; scrub?: number; onStep?: (i: number) => void; textShift?: number };

type R = { x: number; y: number; w: number; h: number };

export function thumbHandoff(section: HTMLElement, o: ThumbHandoffOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const stage = section.querySelector<HTMLElement>("[data-th-stage]")!;
  const imgs = [...section.querySelectorAll<HTMLElement>("[data-th-img]")];
  const texts = [...section.querySelectorAll<HTMLElement>("[data-th-text]")];
  const slot = (n: string) => stage.querySelector<HTMLElement>(`[data-th-slot="${n}"]`)!;
  const n = imgs.length, move = o.move ?? 0.6, shift = o.textShift ?? 40;
  let S: Record<"prev" | "big" | "next", R>;
  const measure = () => {
    const m = (e: HTMLElement): R => ({ x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight });
    S = { prev: m(slot("prev")), big: m(slot("big")), next: m(slot("next")) };
  };
  const lerp = (a: R, b: R, t: number): R => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t, h: a.h + (b.h - a.h) * t });
  const shrinkTo = (r: R, t: number, anchor: "tl" | "br"): R => {
    const w = r.w * (1 - t), h = r.h * (1 - t);
    return anchor === "tl" ? { x: r.x, y: r.y, w, h } : { x: r.x + r.w - w, y: r.y + r.h - h, w, h };
  };
  const st = { t: 0 };
  let step = -1;
  const ez = gsap.parseEase("power2.inOut");

  const render = () => {
    const t = st.t;
    imgs.forEach((el, k) => {
      const d = k - t;
      let r: R;
      if (d >= 2) r = shrinkTo(S.next, 1, "tl");
      else if (d >= 1) r = shrinkTo(S.next, d - 1, "tl");
      else if (d >= 0) r = lerp(S.big, S.next, d);
      else if (d >= -1) r = lerp(S.big, S.prev, -d);
      else r = shrinkTo(S.prev, Math.min(1, -d - 1), "br");
      el.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
      el.style.width = `${r.w}px`; el.style.height = `${r.h}px`;
      el.style.visibility = r.w < 0.5 ? "hidden" : "visible";
      el.style.zIndex = String(d >= 0 && d < 1 ? 3 : 2);
    });
    texts.forEach((el, k) => {
      const d = k - t, a = Math.max(0, 1 - Math.abs(d) * 2);
      el.style.opacity = String(a);
      el.style.transform = `translate3d(0, ${d * shift}px, 0)`;
      el.style.pointerEvents = a > 0.5 ? "" : "none";
    });
    const s = Math.round(t);
    if (s !== step) { step = s; o.onStep?.(s); }
  };
  // map scroll progress to t with holds: each of the n-1 steps moves over `move` of its share
  const toT = (p: number) => {
    const x = p * (n - 1), i = Math.min(n - 2, Math.floor(x)), f = x - i;
    const hold = (1 - move) / 2;
    return i + ez(Math.min(1, Math.max(0, (f - hold) / move)));
  };
  const tw = gsap.quickTo(st, "t", { duration: o.scrub ?? 0.8, ease: "power3.out", onUpdate: render });
  measure();
  const trig = ScrollTrigger.create({
    trigger: section, start: "top top", end: "bottom bottom",
    onUpdate: (s) => tw(toT(s.progress)),
    onRefresh: (s) => { measure(); st.t = toT(s.progress); render(); },
  });
  st.t = toT(trig.progress); render();
  return () => { trig.kill(); gsap.killTweensOf(st); imgs.forEach((e) => e.removeAttribute("style")); texts.forEach((e) => e.removeAttribute("style")); };
}
