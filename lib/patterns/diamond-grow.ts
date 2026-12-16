/* Pattern: mask-diamond-grow (see PATTERNS.md). No dependencies.
   A full-screen layer (film, canvas, photo) seen through a rounded-diamond CSS mask that starts as a small diamond
   peeking up from the bottom of the screen and grows past the corners until the layer is uncovered, driven by a 0..1
   progress (scroll scrub). Sizes follow the viewport: start = min(max(35vw, 400px), 55vh), end = 2.4 x (vw + vh),
   peek = 35vh below its resting point (70% down the screen).

   const d = diamondGrow(layer);      // sets the mask on the element
   d.set(p);                          // 0..1
   d.kill();                          // removes the mask */

const DIAMOND =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 851 810'%3E%3Cpath d='M380 30Q425-12 470 30L821 360Q866 405 821 450L470 780Q425 822 380 780L30 450Q-15 405 30 360Z' fill='%23fff'/%3E%3C/svg%3E\")";
const AR = 810 / 851;

export type DiamondGrowOpts = { start?: () => number; end?: () => number; peek?: () => number; at?: number };

export function diamondGrow(el: HTMLElement, o: DiamondGrowOpts = {}) {
  const start = o.start ?? (() => Math.min(Math.max(innerWidth * 0.35, 400), innerHeight * 0.55));
  const end = o.end ?? (() => (innerWidth + innerHeight) * 2.4);
  const peek = o.peek ?? (() => innerHeight * 0.35);
  const at = o.at ?? 70;
  const s = el.style as CSSStyleDeclaration & { webkitMaskImage: string; webkitMaskSize: string; webkitMaskPosition: string; webkitMaskRepeat: string };
  s.maskImage = s.webkitMaskImage = DIAMOND;
  s.maskRepeat = s.webkitMaskRepeat = "no-repeat";
  let last = 0;
  const set = (p: number) => {
    last = p = Math.min(1, Math.max(0, p));
    const size = start() + (end() - start()) * p;
    const off = peek() * (1 - p);
    s.maskSize = s.webkitMaskSize = `${size}px ${size * AR}px`;
    s.maskPosition = s.webkitMaskPosition = `center calc(${at}% + ${off}px)`;
  };
  const onResize = () => set(last);
  addEventListener("resize", onResize);
  set(0);
  return {
    set,
    kill() {
      removeEventListener("resize", onResize);
      s.maskImage = s.webkitMaskImage = s.maskSize = s.webkitMaskSize = s.maskPosition = s.webkitMaskPosition = "";
    },
  };
}
