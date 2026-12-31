// extrude-tagline: a poster headline whose letters rise out of the baseline with a coloured "thickness" trailing
// behind each one, after decathlonyestalgia.com. Each char (or word on phones) rises yPercent 100 -> 0 while fading
// in over .1s; a copy of it in the thickness colour sits behind and starts 20% lower, rising on the same 1s power2.out
// curve, so for an instant every letter reads as an extruded block before the copy hides behind it. .05s per char
// (.1s per word). On enter it plays from the start; scrolled back above the start it reverses at 3x speed.
// Needs gsap + SplitText. Set the thickness colour with the `color` option or CSS on `.xt-thick`.

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Opts = {
  /** split into chars (desktop) or words (phones) */
  byChars?: boolean;
  /** thickness colour (else inherit from CSS .xt-thick) */
  color?: string;
  /** ScrollTrigger start, default "top 70%" */
  start?: string;
  delay?: number;
  reduced?: boolean;
};

export function extrudeTagline(el: HTMLElement, { byChars = true, color, start = "top 70%", delay = 0, reduced = false }: Opts = {}) {
  const split = new SplitText(el, { type: byChars ? "chars,words" : "words", wordsClass: "xt-w", charsClass: "xt-c" });
  const items = (byChars ? split.chars : split.words) as HTMLElement[];
  const thick: HTMLElement[] = items.map((it) => {
    it.style.position = "relative";
    it.style.zIndex = "1";
    it.style.transformStyle = "preserve-3d";
    const s = document.createElement("span");
    s.className = "xt-thick";
    s.setAttribute("aria-hidden", "true");
    s.textContent = it.textContent;
    Object.assign(s.style, { position: "absolute", left: "0", top: "0", zIndex: "-1", pointerEvents: "none" } as CSSStyleDeclaration);
    if (color) s.style.color = color;
    it.appendChild(s);
    return s;
  });
  if (reduced) return () => split.revert();
  const st = byChars ? 0.05 : 0.1;
  gsap.set(items, { opacity: 0, yPercent: 100 });
  gsap.set(thick, { yPercent: 20 });
  const tl = gsap.timeline({ paused: true, delay })
    .to(items, { yPercent: 0, duration: 1, ease: "power2.out", stagger: st }, 0)
    .to(items, { opacity: 1, duration: 0.1, ease: "power2.out", stagger: st }, 0)
    .to(thick, { yPercent: 0, duration: 1, ease: "power2.out", stagger: st }, 0);
  const play = () => { tl.timeScale(1); tl.play(0); };
  const back = () => { tl.timeScale(3); tl.reverse(); };
  // reverse only when scrolled back above the start, so sticky headlines stay up while content passes over them
  const trig = ScrollTrigger.create({ trigger: el, start, onEnter: play, onLeaveBack: back });
  return () => { trig.kill(); tl.kill(); split.revert(); };
}
