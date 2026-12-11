/* Pattern: lazy-wipe (see PATTERNS.md). No dependencies.
   Shop-theme image entrance: when a picture first comes near the screen its <img> plays a 1s linear keyframe
   in which a slanted wedge opens from the left edge (clip-path polygon 0 -> 20%/5% at 30% -> full) while the
   picture slides 20px to the right; under 600px it is a plain .15s fade. CSS keyframes (never a GSAP tween of
   clip-path strings), so it costs nothing after it ends.

   const kill = lazyWipe(root.querySelectorAll("[data-wipe]"));     // adds .is-in once
   CSS (scope it under your root class):
     [data-wipe] img { opacity: 0; transform: translateX(-20px); }
     [data-wipe].is-in img { opacity: 1; animation: lazy-wipe 1s linear forwards; }
     @keyframes lazy-wipe {
       0%   { clip-path: polygon(0 0, 0 0, 0 100%, 0 100%); transform: translateX(-20px); }
       30%  { clip-path: polygon(0 0, 20% 0, 5% 100%, 0 100%); transform: translateX(-20px); }
       100% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); transform: translateX(0); }
     }
     @media (max-width: 599px) { [data-wipe] img { transform: none; transition: opacity .15s linear; } [data-wipe].is-in img { animation: none; } }
     @media (prefers-reduced-motion: reduce) { [data-wipe] img { opacity: 1; transform: none; animation: none !important; } } */

export function lazyWipe(els: Iterable<Element>, o: { rootMargin?: string } = {}) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }, { rootMargin: o.rootMargin ?? "0px 0px -5% 0px" });
  for (const el of els) io.observe(el);
  return () => io.disconnect();
}
