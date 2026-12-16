/* Pattern: text-word-ink (see PATTERNS.md). Needs gsap (SplitText).
   A paragraph whose words are inked one after another from a muted colour to the active one as a 0..1 progress
   advances (each word blends over one word-length of progress, so the front edge is soft). Use it on a scrubbed pin
   or a ScrollTrigger's progress.

   const ink = wordInk(el, { muted: "#e6efef", active: "#005453" });
   ink.set(p);   // 0..1
   ink.kill();   // reverts the split */

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export function wordInk(el: HTMLElement, o: { muted: string; active: string; mask?: boolean }) {
  const split = SplitText.create(el, { type: o.mask ? "lines, words" : "words", ...(o.mask ? { mask: "lines" as const } : {}) });
  const words = split.words as HTMLElement[];
  const mix = gsap.utils.interpolate(o.muted, o.active);
  let last = -1;
  const set = (p: number) => {
    p = Math.min(1, Math.max(0, p));
    if (Math.abs(p - last) < 1e-4) return;
    last = p;
    const head = p * words.length;
    for (let i = 0; i < words.length; i++) words[i].style.color = mix(Math.min(1, Math.max(0, head - i)));
  };
  set(0);
  return { set, split, words, kill: () => split.revert() };
}
