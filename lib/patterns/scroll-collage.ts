/* Pattern: scroll-collage (see PATTERNS.md). Needs gsap (ticker only).
   Photos scattered around a giant wordmark, each with its own speed: while the section is on screen
   every item travels up by `scroll * speed` on top of the normal scroll (speed 0 = moves with the page,
   0.33 = a third faster). Optional intro: the wordmark letters rise into place with a long expo.inOut.

   const kill = scrollCollage(section, { items: ".img", letters: ".letter", intro: { delay: 2.5 } });
   Speeds come from `data-speed` on each item (0.2 means 1/5). Works with Lenis or native scroll. */

import gsap from "gsap";

export type ScrollCollageOptions = {
  items?: string; // selector of the moving items ("[data-speed]")
  letters?: string; // selector of the wordmark letters, for the intro rise
  intro?: false | { delay?: number; duration?: number; stagger?: number; from?: number }; // from = start offset in vw (20)
  scroll?: () => number; // scroll position source (window.scrollY)
};

export function scrollCollage(section: HTMLElement, o: ScrollCollageOptions = {}): () => void {
  const items = Array.from(section.querySelectorAll<HTMLElement>(o.items || "[data-speed]"));
  const speeds = items.map((el) => parseFloat(el.dataset.speed || "0") || 0);
  const getY = o.scroll || (() => window.scrollY);
  let last = -1;
  const tick = () => {
    const r = section.getBoundingClientRect();
    if (r.bottom < -innerHeight * 0.5 || r.top > innerHeight) return; // off screen: leave as is
    const y = Math.max(0, getY() - (section.offsetTop || 0));
    if (y === last) return;
    last = y;
    items.forEach((el, i) => { if (speeds[i]) el.style.transform = `translate3d(0, ${(-y * speeds[i]).toFixed(2)}px, 0)`; });
  };
  gsap.ticker.add(tick);
  tick();

  let intro: gsap.core.Tween | null = null;
  if (o.letters && o.intro) {
    const letters = section.querySelectorAll<HTMLElement>(o.letters);
    const from = o.intro.from ?? 20;
    intro = gsap.fromTo(letters, { y: () => (innerWidth * from) / 100 }, {
      y: 0, delay: o.intro.delay ?? 0, duration: o.intro.duration ?? 3, stagger: o.intro.stagger ?? 0.05, ease: "expo.inOut",
    });
  }

  return () => {
    gsap.ticker.remove(tick);
    intro?.kill();
    items.forEach((el) => { el.style.transform = ""; });
  };
}
