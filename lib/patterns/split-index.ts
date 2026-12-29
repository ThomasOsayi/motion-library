/* Pattern: split-index (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A centred index of "name  detail" rows (restaurants and cuisines, artists and cities) where each row arrives
   split: the name slides in from x -100% and the detail from x +100%, both scrubbed (scrub 1) while the row climbs
   from 90% to 50% of the viewport, so the rows low on screen sit pulled apart and close up as they rise. Hover
   underlines the name (2px, offset 2px, colour fades in over .4s) and tints the detail with the row's --tri colour
   (CSS side). Skip for reduced motion.

   const kill = splitIndex(rows, ".name", ".detail"); kill(); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type SplitIndexOptions = { start?: string; end?: string; scrub?: number | boolean; from?: string };

export function splitIndex(rows: HTMLElement[], nameSel: string, detailSel: string, o: SplitIndexOptions = {}) {
  const st = { start: o.start ?? "top 90%", end: o.end ?? "top 50%", scrub: o.scrub ?? 1 };
  const d = o.from ?? "100%";
  const tw: gsap.core.Tween[] = [];
  rows.forEach((r) => {
    const n = r.querySelector(nameSel), t = r.querySelector(detailSel);
    if (n) tw.push(gsap.from(n, { x: `-${d}`, ease: "power1.out", scrollTrigger: { trigger: n, ...st } }));
    if (t) tw.push(gsap.from(t, { x: d, ease: "power1.out", scrollTrigger: { trigger: t, ...st } }));
  });
  return () => tw.forEach((t) => { t.scrollTrigger?.kill(); t.revert(); });
}
