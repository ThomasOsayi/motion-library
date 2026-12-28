/* Pattern: glitch-burst (see PATTERNS.md). No dependencies; the choreography is CSS.
   For about .72s the page "picks something up": the film grain flares into static, three faint tracking bands
   cut across the screen and one line jitters and splits into two colour channels. Every keyframe holds with
   steps(1), so it cuts rather than eases. JS only opens the window (adds a class on the root for 800ms) with a
   cooldown so hovering around the trigger never strobes. Reduced motion never fires.

   <div class="glitch"><i></i><i></i><i></i></div>     .is-glitching .glitch { display:block; animation: flash .72s steps(1) }
   const g = glitchBurst(root); g.fire(5000)  // cooldown in ms */

export function glitchBurst(root: HTMLElement, o: { className?: string; ms?: number } = {}) {
  const cls = o.className ?? "is-glitching";
  let t: ReturnType<typeof setTimeout> | 0 = 0, last = -Infinity;
  const fire = (cooldown = 5000) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || performance.now() - last < cooldown) return;
    last = performance.now();
    root.classList.add(cls);
    if (t) clearTimeout(t);
    t = setTimeout(() => root.classList.remove(cls), o.ms ?? 800);
  };
  return { fire, kill: () => { if (t) clearTimeout(t); root.classList.remove(cls); } };
}
