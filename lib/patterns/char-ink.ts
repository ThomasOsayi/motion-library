/* Pattern: char-ink (see PATTERNS.md). Needs gsap ScrollTrigger; reuses splitChars from char-sweep.
   Splits copy into characters and switches them on one by one as a scrubbed scroll range is crossed
   (gsap-style .set stagger, so each char flips, it does not fade). Style the switch in CSS:
   - ink: `.ci-c { color: rgba(0,0,0,.1); transition: none } .ci-c.on { color: #000 }` for paragraphs
     that ink in from a 10% tint as you read down a section
   - rise: `.ci-c { opacity:0; transform: translateY(115px); transition: all .5s } .ci-c.on { opacity:1; transform:none }`
     for a big statement whose letters jump up in order
   Returns a cleanup. With `reduced`, every char is switched on at once. */
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitChars } from "./char-sweep";

export type CharInkOpts = { trigger?: Element; start?: string; end?: string; reduced?: boolean; scroller?: Element };

export function charInk(el: HTMLElement, o: CharInkOpts = {}) {
  const chars = splitChars(el);
  chars.forEach((c) => c.classList.add("ci-c"));
  if (o.reduced) { chars.forEach((c) => c.classList.add("on")); return () => {}; }
  let shown = -1;
  const set = (p: number) => {
    const n = Math.round(p * chars.length);
    if (n === shown) return;
    shown = n;
    chars.forEach((c, i) => c.classList.toggle("on", i < n));
  };
  const st = ScrollTrigger.create({
    trigger: o.trigger ?? el, start: o.start ?? "top 90%", end: o.end ?? "+=50%", scroller: o.scroller,
    onUpdate: (s) => set(s.progress), onRefresh: (s) => set(s.progress),
  });
  return () => st.kill();
}
