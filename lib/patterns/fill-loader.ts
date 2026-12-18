/* Pattern: fill-loader (see PATTERNS.md). Needs gsap.
   Preloader for a product launch: a wordmark whose letters fill left to right with the load progress
   (background-clip text with a hard ink / 12% ink stop), a 000 to 100 counter in the corner (each step
   tweened .4s + 1.2s per 100%, power2.out), and a loop of spec pills that pop in around it (.45s back.out(1.6)
   from scale .55, y 10, +-3.5deg and an 8px blur, float up 6px, leave blurred at 1.4s; .42s apart, repeat).
   When the progress is full and the minimum time has passed, the accent dot drops in (.45s power2.out from
   -.6em), then after .4s the wordmark flies onto the hero headline (FLIP to its rect, .9s power3.inOut) and the
   loader fades for .35s; phones scale the word to 1.6 and fade instead. Scroll is locked while it runs.

   const ld = fillLoader(rootEl, { target: () => document.querySelector(".hero h1"), onReveal: () => startHero() });
   ld.progress(40); ... ld.progress(100);
   ld.destroy();

   Markup: root > [data-pop] pills, [data-word] wrapper > [data-fill] text + [data-dot], [data-count]. */

import gsap from "gsap";

export type FillLoaderOpts = {
  target?: () => HTMLElement | null;
  ink?: string;
  track?: string;
  /** earliest reveal, ms after start */
  minTime?: number;
  /** reveal anyway after this many ms */
  maxTime?: number;
  onReveal?: () => void;
  onDone?: () => void;
  lock?: (on: boolean) => void;
  reduced?: boolean;
  desktop?: boolean;
};

export function fillLoader(root: HTMLElement, o: FillLoaderOpts = {}) {
  const ink = o.ink ?? "#1b1c1e", track = o.track ?? "rgba(27,28,30,0.12)";
  const word = root.querySelector<HTMLElement>("[data-word]")!;
  const fill = root.querySelector<HTMLElement>("[data-fill]")!;
  const dot = root.querySelector<HTMLElement>("[data-dot]");
  const count = root.querySelector<HTMLElement>("[data-count]");
  const pills = Array.from(root.querySelectorAll<HTMLElement>("[data-pop]"));
  const shown = { val: 0 };
  let target = 0, full = false, timeOk = false, revealed = false, ctr: gsap.core.Tween | null = null;
  const paint = () => {
    const v = shown.val;
    fill.style.backgroundImage = o.reduced ? `linear-gradient(90deg, ${ink} 0%, ${ink} 100%)` : `linear-gradient(90deg, ${ink} 0%, ${ink} ${v}%, ${track} ${v}%)`;
    if (count) count.textContent = String(Math.round(v)).padStart(3, "0");
  };
  paint();

  const block = (e: Event) => { e.preventDefault(); e.stopPropagation(); };
  o.lock?.(true);
  addEventListener("wheel", block, { passive: false, capture: true });
  addEventListener("touchmove", block, { passive: false, capture: true });
  const unlock = () => {
    removeEventListener("wheel", block, true); removeEventListener("touchmove", block, true);
    o.lock?.(false);
  };

  const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.3, delay: 0.5, paused: !!o.reduced });
  gsap.set(pills, { opacity: 0, scale: 0.55 });
  pills.forEach((p, n) => {
    const r = 0.42 * n;
    loop.fromTo(p, { opacity: 0, scale: 0.55, y: 10, rotation: n % 2 === 0 ? -3.5 : 3.5, filter: "blur(8px)" },
      { opacity: 1, scale: 1, y: 0, rotation: 0, filter: "blur(0px)", duration: 0.45, ease: "back.out(1.6)", force3D: true }, r)
      .to(p, { y: -6, duration: 0.95, ease: "sine.inOut", force3D: true }, r + 0.45)
      .to(p, { opacity: 0, y: -18, scale: 0.94, filter: "blur(5px)", duration: 0.32, ease: "power2.in", force3D: true }, r + 1.4);
  });

  const reveal = () => {
    if (revealed) return; revealed = true;
    if (o.reduced) {
      unlock(); o.onReveal?.();
      gsap.to(root, { opacity: 0, duration: 0.6, ease: "power2.out", onComplete: done });
      return;
    }
    const tl = gsap.timeline({ onComplete: done });
    if (dot) tl.fromTo(dot, { y: "-0.6em", opacity: 0 }, { y: "0em", opacity: 1, duration: 0.45, ease: "power2.out" });
    tl.to({}, { duration: 0.4 });
    tl.call(() => { unlock(); o.onReveal?.(); });
    const t = o.target?.();
    const desk = o.desktop ?? matchMedia("(min-width: 768px)").matches;
    if (t && desk) {
      tl.call(() => {
        const a = word.getBoundingClientRect(), b = t.getBoundingClientRect();
        gsap.set(word, { transformOrigin: "50% 50%" });
        gsap.to(word, {
          x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2),
          scale: b.width / a.width, duration: 0.9, ease: "power3.inOut",
        });
      });
      tl.to({}, { duration: 0.9 });
      tl.to(root, { opacity: 0, duration: 0.35, ease: "power1.out" }, "-=0.35");
    } else {
      tl.to(word, { scale: 1.6, duration: 0.55, ease: "power2.in" });
      tl.to(root, { opacity: 0, duration: 0.5, ease: "power1.inOut" }, "<");
    }
  };
  const done = () => { loop.kill(); root.style.display = "none"; o.onDone?.(); };
  const maybe = () => { if (full && timeOk) reveal(); };
  const t1 = setTimeout(() => { timeOk = true; maybe(); }, o.reduced ? 400 : o.minTime ?? 2200);
  const t2 = setTimeout(() => { timeOk = full = true; reveal(); }, o.maxTime ?? 9000);

  return {
    progress(p: number) {
      const v = Math.min(100, Math.max(0, p));
      if (v <= target) return;
      target = v;
      ctr?.kill();
      ctr = gsap.to(shown, { val: v, duration: 0.4 + ((v - shown.val) / 100) * 1.2, ease: "power2.out", onUpdate: paint,
        onComplete: () => { if (v >= 100) { full = true; maybe(); } } });
    },
    reveal,
    destroy() { clearTimeout(t1); clearTimeout(t2); loop.kill(); ctr?.kill(); unlock(); gsap.killTweensOf([word, root, dot]); },
  };
}
