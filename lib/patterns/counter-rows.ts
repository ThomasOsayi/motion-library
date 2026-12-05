/* Pattern: counter-rows (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Two (or more) rows of mixed-size photos, wider than the screen, slide in opposite directions as the
   section crosses the viewport: each row travels exactly its overflow, so its ends never show. Photos
   sit at scale 1.2 inside their frames and drift sideways for a second, slower parallax layer.

   const kill = counterRows(section, { rows: ".lm-row", photo: "img" }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type CounterRowsOptions = {
  rows?: string; // selector of each row (".row")
  photo?: string; // selector of the parallaxing image inside a frame ("img")
  scale?: number; // image scale inside its frame (1.2)
  drift?: number; // image xPercent range, -drift to +drift (10)
  firstDir?: 1 | -1; // direction of the first row (-1 = moves left)
};

export function counterRows(section: HTMLElement, o: CounterRowsOptions = {}): () => void {
  const rows = Array.from(section.querySelectorAll<HTMLElement>(o.rows || ".row"));
  const first = o.firstDir ?? -1;
  const tweens: gsap.core.Tween[] = [];
  rows.forEach((row, i) => {
    const dir = i % 2 ? -first : first;
    // row sits left-aligned when moving left and right-aligned when moving right, so it never shows an end
    const over = () => Math.max(0, row.scrollWidth - section.clientWidth);
    tweens.push(gsap.fromTo(row, { x: () => (dir < 0 ? 0 : -over()) }, {
      x: () => (dir < 0 ? -over() : 0), ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    }));
  });
  const imgs = section.querySelectorAll<HTMLElement>(o.photo || "img");
  gsap.set(imgs, { scale: o.scale ?? 1.2 });
  const d = o.drift ?? 10;
  tweens.push(gsap.fromTo(imgs, { xPercent: -d }, {
    xPercent: d, ease: "none",
    scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
  }));
  return () => {
    tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    gsap.set([...rows, ...Array.from(imgs)], { clearProps: "transform" });
  };
}
