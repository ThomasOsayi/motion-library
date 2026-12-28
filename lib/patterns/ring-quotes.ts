/* Pattern: ring-quotes (see PATTERNS.md). Needs gsap.
   Testimonial switcher: a column of round author photos, the active one ringed by a conic progress ring
   (--p from 0 to 100 over 10s, lilac on grey) that advances to the next quote when it closes; clicking an
   author jumps there. The quote swaps by fading the old one down 12px (.25s) and the new one up (.35s
   power2.out). Autoplay only on desktop (>= 992px), paused off screen and in hidden tabs; on phones the
   ring stays full on the active author and authors are tapped.

   const r = ringQuotes(authors, quotes, { onChange }); r.kill(); */

import gsap from "gsap";

export function ringQuotes(authors: HTMLElement[], quotes: HTMLElement[], o: { interval?: number; ring?: (a: HTMLElement) => HTMLElement; onChange?: (i: number) => void } = {}) {
  const ms = o.interval ?? 10000, ringOf = o.ring ?? ((a: HTMLElement) => a.querySelector<HTMLElement>("[data-ring]") ?? a);
  const desk = () => matchMedia("(min-width: 992px)").matches;
  let cur = 0, ring: gsap.core.Tween | null = null, inView = true;
  const show = (i: number, instant: boolean) => {
    const prev = quotes.find((q) => q.classList.contains("is-active"));
    const next = quotes[i];
    if (instant || !prev || prev === next) {
      quotes.forEach((q, k) => { q.classList.toggle("is-active", k === i); gsap.set(q, { display: k === i ? "block" : "none", opacity: k === i ? 1 : 0, y: k === i ? 0 : 12 }); });
      return;
    }
    gsap.timeline()
      .to(prev, { opacity: 0, y: 12, duration: 0.25, ease: "power2.out", onComplete: () => { prev.classList.remove("is-active"); gsap.set(prev, { display: "none" }); next.classList.add("is-active"); gsap.set(next, { display: "block" }); } })
      .fromTo(next, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
  };
  const startRing = () => {
    ring?.kill();
    authors.forEach((a, k) => ringOf(a).style.setProperty("--p", !desk() && k === cur ? "100" : "0"));
    if (!desk()) return;
    const st = { v: 0 }, el = ringOf(authors[cur]);
    ring = gsap.to(st, { v: 100, duration: ms / 1000, ease: "none", paused: !inView || document.hidden, onUpdate: () => el.style.setProperty("--p", st.v.toFixed(2)), onComplete: () => set(cur + 1) });
  };
  const set = (i: number, instant = false) => {
    cur = (i + authors.length) % authors.length;
    authors.forEach((a, k) => a.classList.toggle("is-active", k === cur));
    show(cur, instant); startRing(); o.onChange?.(cur);
  };
  const clicks = authors.map((a, i) => { const f = () => set(i); a.addEventListener("click", f); return () => a.removeEventListener("click", f); });
  const io = new IntersectionObserver(([e]) => { inView = !!e?.isIntersecting; if (inView && !document.hidden) ring?.resume(); else ring?.pause(); }, { threshold: 0.01 });
  io.observe(authors[0].closest("section") ?? authors[0]);
  const vis = () => (document.hidden ? ring?.pause() : inView && ring?.resume());
  document.addEventListener("visibilitychange", vis);
  set(0, true);
  return { set, kill: () => { ring?.kill(); io.disconnect(); clicks.forEach((k) => k()); document.removeEventListener("visibilitychange", vis); } };
}
