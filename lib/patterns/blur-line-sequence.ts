/* Pattern: blur-line-sequence (see PATTERNS.md). Needs gsap + ScrollTrigger + SplitText.
   A pinned full-screen stage scrubbed over a long scroll (e.g. +=4000px). Each statement is split into lines that
   arrive out of depth (opacity 0, yPercent 50, z -200, rotateX 10, blur 18px -> sharp, 2 units, .08 stagger,
   power3.out) and leave the same way upwards (yPercent -50, z -300, rotateX -12, blur 14px, power3.in);
   a row of words can arrive in pairs from the middle outwards and leave from the outside in; a progress bar per
   statement fills and a counter in a circle steps 1, 2, 3.

   const kill = blurLineSequence({ root, pin, steps: [{ type: "lines", el }, { type: "words", groups: [[a,b],[c,d],[e,f]] }, ...],
                                    bars: [bar1, bar2, bar3], counter, end: "+=4000" });
*/

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

export type BlurStep = { type: "lines"; el: HTMLElement; bar?: HTMLElement; count?: number } | { type: "words"; groups: HTMLElement[][] };
export type BlurLineSequenceOpts = { root: HTMLElement; pin: HTMLElement; steps: BlurStep[]; counter?: HTMLElement; end?: string };

export function blurLineSequence(o: BlurLineSequenceOpts) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const splits: SplitText[] = [];
  const blurIn = "blur(18px)", blurOut = "blur(14px)";
  const master = gsap.timeline({ scrollTrigger: { trigger: o.root, start: "top top", end: o.end ?? "+=4000", scrub: true, pin: o.pin } });
  o.steps.forEach((s) => {
    if (s.type === "lines") {
      const sp = new SplitText(s.el, { type: "lines", linesClass: "bls-line" });
      splits.push(sp);
      gsap.set(s.el, { opacity: 1 });
      const box = s.el.parentElement!;
      master.to(box, { opacity: 1, y: 0, duration: 0.2, ease: "none" });
      if (s.count != null && o.counter) master.set(o.counter, { textContent: String(s.count) }, "<");
      master.fromTo(sp.lines, { opacity: 0, yPercent: 50, z: -200, rotateX: 10, filter: blurIn },
        { opacity: 1, yPercent: 0, z: 0, rotateX: 0, filter: "blur(0px)", duration: 2, stagger: 0.08, ease: "power3.out" }, "<");
      if (s.bar) master.fromTo(s.bar, { width: "0%" }, { width: "100%", ease: "none", duration: 2 }, "<");
      master.to(sp.lines, { opacity: 0, yPercent: -50, z: -300, rotateX: -12, filter: blurOut, duration: 2, stagger: 0.08, ease: "power3.in" }, ">0.5");
      master.to(box, { opacity: 0, y: -20, duration: 0.2, ease: "none" });
    } else {
      s.groups.forEach((g, i) => master.fromTo(g, { opacity: 0, y: 20, filter: blurIn }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.4, ease: "power3.out" }, i ? ">0.2" : ">"));
      [...s.groups].reverse().forEach((g, i) => master.to(g, { opacity: 0, y: -20, filter: blurOut, duration: 0.3, ease: "power3.in" }, i ? ">0.15" : ">"));
    }
  });
  return () => { master.scrollTrigger?.kill(); master.kill(); splits.forEach((s) => s.revert()); };
}
