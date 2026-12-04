/* Pattern: marker-title (see PATTERNS.md). Needs gsap (SplitText, ScrollTrigger).
   Big display heading that arrives line by line: each visual line rises 25px from a slight tilt
   with a springy overshoot, then the words in <strong> (or <mark>) get a highlighter swipe from left
   to right, line after line. The highlight is a background gradient whose size is tweened, so it
   follows the text as it wraps. Lines re-split on resize and keep their revealed state.

   CSS needed on the marks: background-image: linear-gradient(to top, transparent 10%, PINK 10.01%,
   PINK 83%, transparent 83.01%); background-repeat: no-repeat; background-size: 0% 100%;

   const t = markerTitle(h2, { start: "top 85%" });   // scroll-triggered, once
   const t = markerTitle(h1, { paused: true }); t.play(); // manual (after an intro) */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export type MarkerOpts = {
  paused?: boolean; start?: string; y?: number; rotate?: number; stagger?: number; delay?: number;
  markDelay?: number; markDuration?: number; ease?: string; extra?: Element[];
};

export function markerTitle(el: HTMLElement, o: MarkerOpts = {}) {
  let revealed = false, lines: HTMLElement[] = [];
  const marks = () => [...el.querySelectorAll<HTMLElement>("strong, mark")];
  const hide = () => {
    gsap.set(lines, { opacity: 0, y: o.y ?? 25, rotation: o.rotate ?? 3, transformOrigin: "0% 100%" });
    gsap.set(marks(), { backgroundSize: "0% 100%" });
    if (o.extra) gsap.set(o.extra, { opacity: 0 });
  };
  const show = () => { gsap.set(lines, { opacity: 1, y: 0, rotation: 0 }); gsap.set(marks(), { backgroundSize: "100% 100%" }); if (o.extra) gsap.set(o.extra, { opacity: 1 }); };
  const split = SplitText.create(el, {
    type: "lines", linesClass: "mt-line", autoSplit: true,
    onSplit(self) { lines = self.lines as HTMLElement[]; if (revealed) show(); else hide(); },
  });
  let tl: gsap.core.Timeline | null = null;
  const play = () => {
    if (revealed) return tl;
    revealed = true;
    const st = o.stagger ?? 0.2;
    tl = gsap.timeline({ delay: o.delay ?? 0 });
    tl.to(lines, { opacity: 1, y: 0, rotation: 0, duration: 0.5, stagger: st, ease: o.ease ?? "back.out(2.2)" }, st)
      .to(marks(), { backgroundSize: "100% 100%", duration: o.markDuration ?? 0.5, stagger: 0.32, ease: "power1.inOut" }, o.markDelay ?? 0.8);
    if (o.extra) tl.to(o.extra, { opacity: 1, duration: 0.5, ease: "power1.inOut" }, 0.5);
    return tl;
  };
  let trig: ScrollTrigger | null = null;
  if (!o.paused) trig = ScrollTrigger.create({ trigger: el, start: o.start ?? "top 88%", once: true, onEnter: play });
  return {
    play,
    kill() { trig?.kill(); tl?.kill(); split.revert(); },
  };
}
