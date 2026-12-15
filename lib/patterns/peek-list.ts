/* Pattern: text-peek-list (see PATTERNS.md). Needs gsap.
   A centred stack of huge serif words (trip types, services) where hovering one makes two photos peek out
   at its sides: each photo starts hidden, upright and 10 to 20% low, then fades in, tilts to a random
   -10..10deg and rises to a random -20..10% (.5s power2.out, .1s delay, the second .2s after the first);
   leaving plays it backwards at double speed. Your CSS dims the other words while the list is hovered.
   Fine pointers only; on touch the photos stay hidden.

   const kill = peekList(list, { item: ".row", left: ".pic--l", right: ".pic--r" }); */
import gsap from "gsap";

export type PeekListOpts = {
  item: string;
  left: string;
  right: string;
  duration?: number;      // default .5
  rotate?: [number, number];   // default [-10, 10]
  from?: [number, number];     // start yPercent range, default [10, 20]
  to?: [number, number];       // end yPercent range, default [-20, 10]
  ease?: string;          // default power2.out
};

export function peekList(root: HTMLElement, o: PeekListOpts) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const d = o.duration ?? 0.5;
  const [r0, r1] = o.rotate ?? [-10, 10];
  const [f0, f1] = o.from ?? [10, 20];
  const [t0, t1] = o.to ?? [-20, 10];
  const ease = o.ease ?? "power2.out";
  const offs: (() => void)[] = [];
  const tls: gsap.core.Timeline[] = [];
  root.querySelectorAll<HTMLElement>(o.item).forEach((it) => {
    const a = it.querySelector<HTMLElement>(o.left), b = it.querySelector<HTMLElement>(o.right);
    if (!a || !b) return;
    const from = gsap.utils.random(f0, f1, true), to = gsap.utils.random(t0, t1, true), rot = gsap.utils.random(r0, r1, true);
    gsap.set([a, b], { autoAlpha: 0, rotate: 0, yPercent: () => from() });
    const tl = gsap.timeline({ paused: true });
    tl.to(a, { autoAlpha: 1, rotate: () => rot(), yPercent: () => to(), duration: d, ease, delay: 0.1 });
    tl.to(b, { autoAlpha: 1, rotate: () => rot(), yPercent: () => to(), duration: d, ease }, "<+0.2");
    const en = () => { tl.timeScale(1).play(); };
    const lv = () => { tl.timeScale(2).reverse(); };
    it.addEventListener("mouseenter", en);
    it.addEventListener("mouseleave", lv);
    tls.push(tl);
    offs.push(() => { it.removeEventListener("mouseenter", en); it.removeEventListener("mouseleave", lv); });
  });
  return () => { offs.forEach((f) => f()); tls.forEach((t) => t.kill()); };
}
