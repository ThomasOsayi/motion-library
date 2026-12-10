/* Pattern: sticker-wheel (see PATTERNS.md). Needs gsap.
   A giant circle (450vw on desktop, 640vw on phones) that carries one viewport-sized "step" of
   illustrations every 45 degrees around its rim; only the step at the top is on screen. Changing flavour
   turns the whole wheel one step: it eases 15 degrees toward the next step (.4s power2.in) and then lands on
   it with a loose elastic (1.2s elastic.out(.34,.26)), so the old scene swings out to one side while the new
   one swings in from the other. The step on screen gets `is-on` (use it to run idle loops only there).

   Markup: <div class="wheel"><div class="step" style="--i:0"><div class="child">...</div></div>...</div>
   CSS: .wheel{position:fixed;width:450vw;height:450vw;left:calc(50% - 225vw);top:0}
        .step{position:absolute;inset:0;transform:rotate(calc(var(--i) * 45deg))}
        .child{width:100vw;height:100vh;margin:0 auto}

   const w = stickerWheel(wheelEl, { start: 3 }); w.turn(+1); w.step; w.destroy(); */

import gsap from "gsap";

export type StickerWheelOpts = { start?: number; angle?: number; reduced?: boolean; onStep?: (step: number) => void };

export function stickerWheel(wheel: HTMLElement, o: StickerWheelOpts = {}) {
  const steps = [...wheel.children] as HTMLElement[];
  const n = steps.length;
  const A = o.angle ?? 360 / n;
  let step = o.start ?? 0;
  let rot = -A * step;
  const mod = (v: number) => ((v % n) + n) % n;
  gsap.set(wheel, { rotation: rot });
  const mark = () => steps.forEach((s, i) => s.classList.toggle("is-on", i === mod(step)));
  mark();
  let tl: gsap.core.Timeline | null = null;
  const turn = (dir: 1 | -1) => {
    step += dir;
    rot -= A * dir;
    mark();
    o.onStep?.(mod(step));
    tl?.kill();
    if (o.reduced) { gsap.set(wheel, { rotation: rot }); return; }
    tl = gsap.timeline()
      .to(wheel, { rotation: rot + (A * 2 / 3) * dir, ease: "power2.in", duration: 0.4 })
      .to(wheel, { rotation: rot, ease: "elastic.out(0.34, 0.26)", duration: 1.2 });
  };
  return {
    turn,
    get step() { return mod(step); },
    current: () => steps[mod(step)],
    destroy() { tl?.kill(); },
  };
}
