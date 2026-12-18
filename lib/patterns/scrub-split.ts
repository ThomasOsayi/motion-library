/* Pattern: scrub-split (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Webflow-IX3-style split text, scrubbed by scroll: the element is split into chars or words (words stay
   unbreakable, <br> kept, optional overflow mask per piece) and each piece rises from yPercent `from`
   with opacity 0 over a scroll window (default "top bottom" to "bottom 90%", scrub .8), staggered by a
   total `amount` (or `each`) in timeline units. `loadSplit` plays the same split once on load with a delay.

   const kill = scrubSplit(h2, { type: "chars", from: 100, duration: .15, amount: .1 });
   const kill2 = loadSplit(h1, { type: "chars", from: -100, delay: .8, each: .05, duration: .4, mask: true }); */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type SplitType = "chars" | "words";

/** Splits text nodes in place and returns the pieces to animate. Safe to call twice (re-uses the split). */
export function splitText(el: HTMLElement, type: SplitType, mask = false): HTMLElement[] {
  const done = el.querySelectorAll<HTMLElement>(":scope [data-ss-piece]");
  if (done.length) return [...done];
  if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", (el.textContent || "").replace(/\s+/g, " ").trim());
  const pieces: HTMLElement[] = [];
  const wrap = (txt: string) => {
    const s = document.createElement("span");
    s.textContent = txt;
    s.dataset.ssPiece = "";
    s.style.display = "inline-block";
    s.setAttribute("aria-hidden", "true");
    pieces.push(s);
    if (!mask) return s;
    const m = document.createElement("span");
    m.style.cssText = "display:inline-block;overflow:clip;vertical-align:top;padding:.12em .04em .14em;margin:-.12em -.04em -.14em";
    m.setAttribute("aria-hidden", "true");
    m.appendChild(s);
    return m;
  };
  const walk = (node: Node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 1) { if ((n as Element).tagName !== "BR") walk(n); return; }
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      (n.textContent || "").split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); return; }
        if (type === "words") { frag.appendChild(wrap(w)); return; }
        const word = document.createElement("span");
        word.style.cssText = "display:inline-block;white-space:nowrap";
        word.setAttribute("aria-hidden", "true");
        Array.from(w).forEach((ch) => word.appendChild(wrap(ch)));
        frag.appendChild(word);
      });
      n.parentNode!.replaceChild(frag, n);
    });
  };
  walk(el);
  return pieces;
}

export type ScrubSplitOpts = {
  type?: SplitType; mask?: boolean; from?: number; duration?: number; amount?: number; each?: number;
  start?: string; end?: string; scrub?: number | boolean; trigger?: Element; ease?: string; reduced?: boolean;
};

export function scrubSplit(el: HTMLElement, o: ScrubSplitOpts = {}) {
  const pieces = splitText(el, o.type ?? "chars", o.mask);
  if (o.reduced) return () => {};
  const stagger = o.each != null ? { each: o.each } : { amount: o.amount ?? 0.1 };
  const tw = gsap.fromTo(pieces, { yPercent: o.from ?? 100, opacity: 0 }, {
    yPercent: 0, opacity: 1, duration: o.duration ?? 0.15, ease: o.ease ?? "none", stagger,
    scrollTrigger: { trigger: o.trigger ?? el, start: o.start ?? "top bottom", end: o.end ?? "bottom 90%", scrub: o.scrub ?? 0.8 },
  });
  return () => { tw.scrollTrigger?.kill(); tw.kill(); };
}

export type LoadSplitOpts = { type?: SplitType; mask?: boolean; from?: number; delay?: number; each?: number; duration?: number; ease?: string; skew?: number; reduced?: boolean };

export function loadSplit(el: HTMLElement, o: LoadSplitOpts = {}) {
  const pieces = splitText(el, o.type ?? "chars", o.mask);
  if (o.reduced) return () => {};
  const tw = gsap.fromTo(pieces, { yPercent: o.from ?? -100, opacity: 0, skewX: o.skew ?? 0 }, {
    yPercent: 0, opacity: 1, skewX: 0, duration: o.duration ?? 0.4, delay: o.delay ?? 0, ease: o.ease ?? "circ.out", stagger: { each: o.each ?? 0.05 },
  });
  return () => tw.kill();
}
