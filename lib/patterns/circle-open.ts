/* Pattern: circle-open (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A photo or film sits behind a small round window with a monogram over it. As the section scrolls,
   the window opens into the full frame, the monogram swells and fades, the heading above fades out,
   and on desktop the frame is carried down with the scroll so it holds still while the section
   scrolls away (no pin-spacer), letting the next section rise over it.
   On touch it plays once as a short timeline when the monogram reaches mid-screen.

   Markup: hold (static, 100vh tall) > frame (moves) > wrap (clipped, holds the media) + logo (centred).
   The clip is rebuilt from numbers every update (never a GSAP tween of a clip-path string, see README Lessons).
   Triggers measure the static hold, so a transform on the frame never skews start/end after a refresh.

   const kill = circleOpen({ hold, frame, wrap, logo, fade: [titleRow], from: 10 }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type CircleOpenOptions = {
  hold: HTMLElement; // static box the frame lives in (used for all trigger maths)
  frame: HTMLElement; // carried down with scroll on desktop
  wrap: HTMLElement; // clipped to the circle
  logo?: HTMLElement | null; // monogram over the circle: swells to `logoScale` and fades
  fade?: Element[]; // faded out as the circle opens (the heading above, say)
  from?: number; // starting radius in % on landscape screens (10)
  fromPortrait?: number; // starting radius in % on portrait screens (12)
  portraitOffset?: number; // px the circle centre sits below middle on portrait screens (20)
  logoScale?: number; // 1.2
  touch?: boolean; // force the play-once behaviour
  duration?: number; // touch play length in seconds (1.6)
};

export function circleOpen(o: CircleOpenOptions): () => void {
  const { hold, frame, wrap, logo } = o;
  const portrait = innerWidth <= innerHeight;
  const r0 = portrait ? o.fromPortrait ?? 12 : o.from ?? 10;
  const cy = portrait ? `calc(50% + ${o.portraitOffset ?? 20}px)` : "50%";
  const touch = o.touch ?? matchMedia("(hover: none)").matches;
  const state = { r: r0 };
  const paint = () => { wrap.style.clipPath = `circle(${state.r.toFixed(3)}% at 50% ${cy})`; };
  paint();

  const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
  tl.to(state, { r: 100, duration: 1, onUpdate: paint }, 0);
  if (logo) tl.fromTo(logo, { scale: 1, opacity: 1 }, { scale: o.logoScale ?? 1.2, opacity: 0, duration: 0.75 }, 0.25);
  if (o.fade?.length) tl.fromTo(o.fade, { opacity: 1 }, { opacity: 0, duration: 1 }, 0);

  const sts: ScrollTrigger[] = [];
  const half = () => (logo ? logo.offsetHeight / 2 : 0);
  if (touch) {
    const play = gsap.to(tl, { progress: 1, duration: o.duration ?? 1.6, ease: "power4.out", paused: true });
    sts.push(ScrollTrigger.create({ trigger: hold, start: () => `top ${half() + innerHeight * 0.5 - hold.offsetHeight * 0.5}px`, once: true, onEnter: () => play.play() }));
  } else {
    const carry = gsap.fromTo(frame, { y: 0 }, { y: () => hold.offsetHeight, ease: "none", paused: true });
    // frame holds still from "hold centred" until "hold bottom leaves the top"
    sts.push(ScrollTrigger.create({ trigger: hold, start: "center center", end: "bottom top", onUpdate: (s) => carry.progress(s.progress), onRefresh: (s) => carry.invalidate().progress(s.progress) }));
    // circle opens from "monogram top at mid-screen" to "monogram bottom (natural layout) at the top"
    sts.push(ScrollTrigger.create({
      trigger: hold,
      start: () => `top ${innerHeight * 0.5 - (hold.offsetHeight * 0.5 - half())}px`,
      end: () => `top ${-(hold.offsetHeight * 0.5 + half())}px`,
      onUpdate: (s) => tl.progress(s.progress),
    }));
  }

  return () => {
    sts.forEach((s) => s.kill());
    tl.kill();
    wrap.style.clipPath = "";
    gsap.set([frame, logo, ...(o.fade || [])].filter(Boolean) as Element[], { clearProps: "transform,opacity" });
  };
}
