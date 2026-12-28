/* Pattern: fog-bank (see PATTERNS.md). No dependencies.
   Low, windblown mist made of one pre-rendered cloud bitmap (a soft RGBA PNG/WebP, no SVG filters) on three
   wisp layers that drift on long, offset CSS keyframes (40s / 56s mirrored / 70s, alternate). Only transforms
   animate, the bank is masked top and bottom so it never shows an edge, and a bank only runs while it is near
   the screen and the tab is visible. Variants: ambient (sits at the foot of a hero or panel), seam (straddles the
   top edge of a section so sections melt into each other) and crossing (a full-height bank whose opacity you
   drive while a pinned track changes scenes). Phones drop the third wisp and the crossing bank.

   <div class="fog-bank fog-bank--ambient"><span class="fog-wisp"></span><span class="fog-wisp"></span><span class="fog-wisp"></span></div>
   .fog-bank { position:absolute; left:0; right:0; z-index:-1; overflow:clip; pointer-events:none; contain:layout paint;
     mask-image:linear-gradient(transparent, #000 24%, #000 70%, transparent) }
   .fog-wisp { position:absolute; inset:-8% -28%; background:url(fog.webp) center/100% 100% no-repeat; opacity:.53;
     animation:fog-drift 40s -19s ease-in-out infinite alternate; animation-play-state:paused }
   .fog-in-view .fog-wisp { animation-play-state:running }   .fog-paused .fog-wisp { animation-play-state:paused }

   const kill = fogBanks(root);   // observes every .fog-bank inside root */

export function fogBanks(root: HTMLElement, o: { margin?: string; pausedClass?: string; inViewClass?: string } = {}) {
  const banks = [...root.querySelectorAll<HTMLElement>(".fog-bank")];
  const inView = o.inViewClass ?? "fog-in-view", paused = o.pausedClass ?? "fog-paused";
  let io: IntersectionObserver | null = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle(inView, e.isIntersecting)), { rootMargin: o.margin ?? "80px" });
    banks.forEach((b) => io!.observe(b));
  } else banks.forEach((b) => b.classList.add(inView));
  const vis = () => root.classList.toggle(paused, document.hidden);
  vis();
  document.addEventListener("visibilitychange", vis);
  return () => { io?.disconnect(); document.removeEventListener("visibilitychange", vis); };
}
