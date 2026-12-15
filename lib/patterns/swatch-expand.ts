/* Pattern: scroll-swatch-expand (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A full-screen media block that first shows as a small rounded "swatch" card in the middle of the screen (by default
   320/1440 of the viewport wide at a 320:213 ratio, 10px radius) and, pinned, grows into the full viewport as you
   scroll (scrub, linear); the pin lasts `distance` x viewport height and its last part is a hold whose share is
   hold / innerHeight against a grow of 1 (1.75 screens and 400px in the reference), then it scrolls away. The block
   is pulled up by half the empty space so the small card sits right under the heading above it. The clip is an
   inset() rebuilt from numbers each update (never a tweened string). onReveal / onHide fire when it reaches and leaves
   full size, e.g. to fade in the columns on top.

   const kill = swatchExpand(el, { onReveal: () => el.classList.add("is-revealed"), onHide: () => el.classList.remove("is-revealed") });
   Desktop only in the reference; on phones use per-card clip reveals instead. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type SwatchExpandOpts = {
  cardWidth?: () => number; // px
  ratio?: number; // height / width of the card
  radius?: number;
  distance?: number; // pin length in viewport heights (grow + hold)
  hold?: number; // hold weight in px (share = hold / innerHeight against a grow of 1)
  onReveal?: () => void;
  onHide?: () => void;
};

export function swatchExpand(el: HTMLElement, o: SwatchExpandOpts = {}) {
  const cw = o.cardWidth ?? (() => (320 / 1440) * innerWidth);
  const ratio = o.ratio ?? 213 / 320;
  const rad = o.radius ?? 10;
  const dist = o.distance ?? 1.75;
  const hold = o.hold ?? 400;
  let revealed = false;

  const gap = () => Math.max(0, (innerHeight - cw() * ratio) / 2);
  const clip = (p: number) => {
    const w = cw(), h = w * ratio;
    const ix = Math.max(0, ((innerWidth - w) / 2 / innerWidth) * 100) * (1 - p);
    const iy = Math.max(0, ((innerHeight - h) / 2 / innerHeight) * 100) * (1 - p);
    return `inset(${iy.toFixed(3)}% ${ix.toFixed(3)}% round ${(rad * (1 - p)).toFixed(2)}px)`;
  };
  const apply = (p: number) => {
    el.style.clipPath = clip(p);
    if (p >= 1 && !revealed) { revealed = true; o.onReveal?.(); }
    else if (p < 1 && revealed) { revealed = false; o.onHide?.(); }
  };
  el.style.marginTop = `${-gap()}px`;
  apply(0);

  const st = ScrollTrigger.create({
    trigger: el,
    start: "top top",
    end: () => "+=" + dist * innerHeight,
    pin: true,
    invalidateOnRefresh: true,
    onRefreshInit: () => { el.style.marginTop = `${-gap()}px`; },
    onUpdate: (s) => {
      // like the reference timeline: a grow tween of duration 1 then a hold of hold / innerHeight, spread over the pin
      const grow = 1 / (1 + hold / innerHeight);
      apply(Math.min(1, s.progress / grow));
    },
  });
  return () => {
    st.kill();
    el.style.clipPath = "";
    el.style.marginTop = "";
  };
}
