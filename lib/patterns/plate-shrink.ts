/* Pattern: plate-shrink (see PATTERNS.md). No dependencies.
   The hand-off from a full-screen photo to a drawing sheet: a pinned stage whose photo starts edge to edge and, as
   the page scrolls, is inset into a framed plate (by default 15svh top, 33vw sides, 21svh bottom) while the photo
   itself eases in by 4.5%. Corner ticks and two hairline rules mark the plate, a title block fades up at 30% and a
   spec row (sheet, trade, location, status) at 56%, and at the end the plate lifts 14svh as the next section takes
   over. Progress is written to --q on the stage, so the CSS does the geometry (calc on the inset); nothing is
   tweened by a library, so the inset never snaps.

   Markup:
     <div data-ps>                                  (height: stage + runway, e.g. 100svh + 230svh)
       <div data-ps-stage>                          (sticky 100svh; --q drives the CSS)
         <figure data-ps-plate><img/></figure>      (clip-path: inset(calc(var(--q)*15svh) calc(var(--q)*33vw) ...))
         ...ticks, rules, title, spec
       </div>
     </div>
   const kill = plateShrink(el); */

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => t * t * (3 - 2 * t);

export function plateShrink(el: HTMLElement, o: { lift?: number; liftFrom?: number } = {}) {
  const stage = el.querySelector<HTMLElement>("[data-ps-stage]")!;
  const plate = el.querySelector<HTMLElement>("[data-ps-plate]");
  const lift = o.lift ?? 14, from = o.liftFrom ?? 0.86;
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
    const k = stage.offsetHeight, run = r.height - k - k;
    const w = run > 0 ? clamp((-r.top - k) / run) : r.top <= -k ? 1 : 0;
    stage.style.setProperty("--q", smooth(w).toFixed(4));
    if (plate) { const u = clamp((w - from) / (1 - from)); plate.style.transform = u > 0 ? `translate3d(0,${(-u * lift).toFixed(2)}svh,0)` : ""; }
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener("scroll", on, { passive: true }); addEventListener("resize", on, { passive: true }); update();
  return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
}
