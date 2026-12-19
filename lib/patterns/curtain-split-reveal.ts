/* Pattern: curtain-split-reveal (see PATTERNS.md). No dependencies.
   Images (or any block) hidden behind two background-coloured halves that part from the centre when the
   block is 40% in view, while the picture settles from scale 1.03 to 1 (900ms, cubic-bezier(.22,1,.36,1)).
   This module only adds `is-revealed` once; the look lives in CSS:
     .x-curtain { position: relative; overflow: hidden; }
     .x-curtain::before, .x-curtain::after { content: ""; position: absolute; top: 0; bottom: 0; width: 50%; z-index: 2;
       background: var(--bg); transition: transform 900ms cubic-bezier(.22,1,.36,1); pointer-events: none; }
     .x-curtain::before { left: 0; transform-origin: left center; }  .x-curtain::after { right: 0; transform-origin: right center; }
     .x-curtain.is-revealed::before, .x-curtain.is-revealed::after { transform: scaleX(0); }
     .x-curtain img { transform: scale(1.03); transition: transform 900ms cubic-bezier(.22,1,.36,1); }
     .x-curtain.is-revealed img { transform: scale(1); }

   const kill = curtainReveal(root.querySelectorAll(".x-curtain"), { threshold: .4 }); */

export function curtainReveal(els: Iterable<Element>, o: { threshold?: number; cls?: string; reduced?: boolean } = {}) {
  const cls = o.cls ?? "is-revealed";
  const list = [...els];
  if (o.reduced || typeof IntersectionObserver === "undefined") { list.forEach((e) => e.classList.add(cls)); return () => {}; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(cls); io.unobserve(e.target); } });
  }, { threshold: o.threshold ?? 0.4 });
  list.forEach((e) => io.observe(e));
  return () => io.disconnect();
}
