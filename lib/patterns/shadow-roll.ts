/* Pattern: text-shadow-roll (see PATTERNS.md). Needs gsap + SplitText.
   Text that rolls like a slot machine without cloning any DOM: every char (or line) is given N stacked copies
   of itself as text-shadows, one line-height apart below it, inside a clip box (`clip-path: inset(0)` or
   overflow hidden). Moving the glyph up by N line-heights scrolls the copies through the box and lands on
   an identical copy, so the text reads the same before and after.

   - rollHover(target, textEl): the hover roll of the reference's buttons. Chars move -8 lines with
     expo.inOut over .8 s, staggered .013 s from random; leaving plays it back 2.25x faster.
   - rollLines(items, { columns: 3 }): the feature list intro. Each item is split into lines that get
     8 + 3 * row copies and roll from +1 line to -(copies) lines, 1.15 + .2 * row seconds with a .032 * row s
     delay, so lower rows spin longer and the grid settles from the top down. Runs once when it enters.
   - rollOnce(textEl): a single roll of a label's chars when it scrolls into view.

   All helpers measure the line height in px (no `lh` units needed) and return a cleanup function. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const lineHeight = (el: HTMLElement) => {
  const cs = getComputedStyle(el);
  const lh = parseFloat(cs.lineHeight);
  return Number.isFinite(lh) ? lh : parseFloat(cs.fontSize) * 1.2;
};

const shadows = (n: number, lh: number) =>
  Array.from({ length: n }, (_, i) => `0 ${((i + 1) * lh).toFixed(2)}px currentColor`).join(",");

export type RollHoverOpts = {
  copies?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  /** playback speed of the roll back when the pointer leaves */
  backSpeed?: number;
  /** extra timeline to play alongside (an icon redraw, say) */
  extra?: (tl: gsap.core.Timeline) => void;
};

export function rollHover(target: HTMLElement, textEl: HTMLElement, o: RollHoverOpts = {}) {
  gsap.registerPlugin(SplitText);
  const n = o.copies ?? 8;
  const split = new SplitText(textEl, { type: "chars", tag: "span" });
  const lh = lineHeight(textEl);
  textEl.style.clipPath = "inset(0)";
  gsap.set(split.chars, { display: "inline-block", textShadow: shadows(n, lh) });
  const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
  tl.to(
    split.chars,
    { y: -n * lh, ease: o.ease ?? "expo.inOut", duration: o.duration ?? 0.8, stagger: { each: o.stagger ?? 0.013, from: "random" } },
    0,
  );
  o.extra?.(tl);
  const on = () => tl.timeScale(1).play();
  const off = () => tl.timeScale(o.backSpeed ?? 2.25).reverse();
  const focusOn = () => target.matches(":focus-visible") && on();
  target.addEventListener("pointerenter", on);
  target.addEventListener("pointerleave", off);
  target.addEventListener("focusin", focusOn);
  target.addEventListener("focusout", off);
  return () => {
    target.removeEventListener("pointerenter", on);
    target.removeEventListener("pointerleave", off);
    target.removeEventListener("focusin", focusOn);
    target.removeEventListener("focusout", off);
    tl.kill();
    split.revert();
    textEl.style.clipPath = "";
  };
}

export type RollLinesOpts = {
  /** columns the items are laid out in (rows are counted down each column) */
  columns?: number;
  /** element whose arrival starts the roll (default: the first item's parent) */
  trigger?: Element;
  start?: string;
  ease?: string;
  base?: number;
  perRow?: number;
};

export function rollLines(items: HTMLElement[], o: RollLinesOpts = {}) {
  gsap.registerPlugin(SplitText, ScrollTrigger);
  const cols = o.columns ?? 1;
  const perCol = Math.ceil(items.length / cols);
  const splits: SplitText[] = [];
  const tl = gsap.timeline({
    paused: true,
  });
  items.forEach((el, i) => {
    const row = cols > 1 ? i % perCol : i;
    const n = (o.base ?? 8) + (o.perRow ?? 3) * row;
    const s = new SplitText(el, { type: "lines", linesClass: "roll-line" });
    splits.push(s);
    const lh = lineHeight(el);
    el.style.overflow = "hidden";
    s.lines.forEach((ln) => {
      (ln as HTMLElement).style.display = "block";
      (ln as HTMLElement).style.textShadow = shadows(n, lh);
    });
    tl.fromTo(
      s.lines,
      { y: lh },
      { y: -n * lh, duration: 1.15 + 0.2 * row, delay: 0.032 * row, ease: o.ease ?? "expo.inOut" },
      0,
    );
  });
  const st = ScrollTrigger.create({
    trigger: o.trigger ?? items[0]?.parentElement ?? items[0],
    start: o.start ?? "top bottom",
    once: true,
    onEnter: () => tl.play(),
  });
  return () => {
    st.kill();
    tl.kill();
    splits.forEach((s) => s.revert());
    items.forEach((el) => (el.style.overflow = ""));
  };
}

export function rollOnce(textEl: HTMLElement, o: { start?: string; copies?: number; delay?: number } = {}) {
  gsap.registerPlugin(SplitText, ScrollTrigger);
  const n = o.copies ?? 8;
  const split = new SplitText(textEl, { type: "chars", tag: "span" });
  const lh = lineHeight(textEl);
  textEl.style.clipPath = "inset(0)";
  gsap.set(split.chars, { display: "inline-block", textShadow: shadows(n, lh), y: 0 });
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(
    split.chars,
    { y: 0 },
    { y: -n * lh, duration: 1.2, ease: "expo.inOut", stagger: { each: 0.02, from: "random" }, delay: o.delay ?? 0 },
  );
  const st = ScrollTrigger.create({ trigger: textEl, start: o.start ?? "top 90%", once: true, onEnter: () => tl.play() });
  return () => {
    st.kill();
    tl.kill();
    split.revert();
    textEl.style.clipPath = "";
  };
}
