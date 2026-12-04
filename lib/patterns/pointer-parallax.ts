/* Pattern: pointer-parallax (see PATTERNS.md). No deps.
   Layered collage that leans with the cursor: every child with data-depth="N" moves up to N px
   (x) and N * yRatio px (y) away from the pointer, with its own eased lag, so near layers drift
   more than far ones. Optional idle float (data-float="px") gives cut-out figures a slow bob.
   Runs only while the container is on screen; touch devices get the idle float only.

   <div data-parallax><img data-depth="6" .../><img data-depth="28" data-float="6" .../></div>
   const kill = pointerParallax(el, { ease: 0.06, yRatio: 0.6 }); */

export type ParallaxOpts = { ease?: number; yRatio?: number; invert?: boolean; root?: HTMLElement | Window };

const shared = { x: 0, y: 0, bound: false };
function bindPointer() {
  if (shared.bound || typeof window === "undefined") return;
  shared.bound = true;
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    shared.x = (e.clientX / innerWidth) * 2 - 1; shared.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
}
export function pointerState() { bindPointer(); return shared; }

export function pointerParallax(box: HTMLElement, o: ParallaxOpts = {}) {
  bindPointer();
  const items = [...box.querySelectorAll<HTMLElement>("[data-depth]")].map((el, i) => ({
    el, d: parseFloat(el.dataset.depth || "0"), f: parseFloat(el.dataset.float || "0"), x: 0, y: 0, ph: i * 1.7,
    k: (o.ease ?? 0.06) * (1 - Math.min(0.5, parseFloat(el.dataset.depth || "0") / 120)),
  }));
  const s = o.invert ? -1 : 1, yr = o.yRatio ?? 0.6;
  let raf = 0, vis = false;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const t = now / 1000;
    for (const it of items) {
      it.x += (shared.x * it.d * s - it.x) * it.k; it.y += (shared.y * it.d * yr * s - it.y) * it.k;
      const fy = it.f ? Math.sin(t * 0.9 + it.ph) * it.f : 0;
      it.el.style.transform = `translate3d(${it.x.toFixed(2)}px, ${(it.y + fy).toFixed(2)}px, 0)`;
    }
  };
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !vis) { vis = true; raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting && vis) { vis = false; cancelAnimationFrame(raf); }
  });
  io.observe(box);
  return () => { io.disconnect(); cancelAnimationFrame(raf); };
}
