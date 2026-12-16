/* Pattern: loader-shape-merge (see PATTERNS.md). Needs gsap.
   White preloader: two captions sit in opposite corners (top left and bottom right) and glide to the centre line
   (1s expo.out) while a small rounded square and a dot wait in the middle; the square slides half the gap to the right,
   turns 90 degrees and rounds into a circle as the dot slides left (1s power3.out), the square fades and the dot swells
   past the screen corners (0.8s power4.in) in the brand colour, then the loader fades (0.35s). Returns the gsap timeline
   so the page can hang its hero intro on it (label "end").

   <div class="ld"><p class="ld-l">Left</p><p class="ld-r">Right</p><div class="ld-shapes"><i class="ld-sq"></i><i class="ld-dot"></i></div></div>
   const tl = shapeMergeLoader(loaderEl, { left, right, square, dot });
   tl.add(() => heroIn(), "end-=0.6"); */

import gsap from "gsap";

export type ShapeMergeParts = { left: HTMLElement; right: HTMLElement; square: HTMLElement; dot: HTMLElement };

export function shapeMergeLoader(loader: HTMLElement, p: ShapeMergeParts, o: { delay?: number; reduced?: boolean } = {}) {
  const tl = gsap.timeline({ delay: o.delay ?? 0.5, defaults: { ease: "expo.out", duration: 1 } });
  if (o.reduced) {
    tl.to(loader, { autoAlpha: 0, duration: 0.3 }).set(loader, { display: "none" }).addLabel("end");
    return tl;
  }
  tl.addLabel("texts")
    .to(p.left, { top: "50%", yPercent: -50 }, "texts")
    .to(p.right, { bottom: "50%", yPercent: 50 }, "texts");
  const a = p.square.getBoundingClientRect(), b = p.dot.getBoundingClientRect();
  const half = (b.left + b.width / 2 - (a.left + a.width / 2)) / 2;
  const cover = Math.ceil(Math.hypot(innerWidth, innerHeight) / (b.width || 30)) + 4;
  tl.addLabel("shapes", "texts+=0.45")
    .to(p.square, { x: half, rotation: 90, borderRadius: "50%", duration: 1, ease: "power3.out" }, "shapes")
    .to(p.dot, { x: -half, duration: 1, ease: "power3.out" }, "shapes")
    .to(p.square, { autoAlpha: 0, duration: 0.2 }, "shapes+=0.8")
    .to(p.dot, { scale: cover, duration: 0.8, ease: "power4.in" }, "<")
    .to(loader, { autoAlpha: 0, duration: 0.35, ease: "power2.out" })
    .set(loader, { display: "none" })
    .addLabel("end");
  return tl;
}
