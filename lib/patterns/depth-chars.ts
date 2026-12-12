/* Pattern: depth-chars (see PATTERNS.md). Needs gsap.
   Scroll-scrubbed headlines in 3D, written on a 0..100 "percent" timeline so a long sticky section reads like
   a storyboard:
   - splitChars(el): wraps each word in an unbreakable span and each character in span.char (data-word on
     each char, italics and other inline tags kept), inside a perspective: 900px wrapper.
   - pct(tl): pct(start, end) returns [duration, position] on a timeline whose total length is 100.
   - charsIn(tl, chars, start, end, share): chars fall into place from y -10px, z 25px, rotationX 10deg and
     opacity 0 (power3.out); each char takes `share` of the window, the stagger spreads over the rest.
   - charsOut(tl, chars, start, end, dir): chars swing away round their outer edge (rotationY 90 * dir,
     z -250, blur 8px, expo.in, opacity sine.in), one after another from the outside in.
   Use with a ScrollTrigger { scrub: true } timeline. Reduced motion: skip the calls, text stays put. */

import gsap from "gsap";

export function splitChars(el: HTMLElement, wordClass = "") {
  if (el.dataset.split) return [...el.querySelectorAll<HTMLElement>(".char")];
  el.dataset.split = "1";
  const label = el.textContent?.replace(/\s+/g, " ").trim() ?? "";
  const wrap = document.createElement("span");
  wrap.style.display = "inline";
  wrap.setAttribute("aria-hidden", "true");
  const chars: HTMLElement[] = [];
  const walk = (node: Node, out: HTMLElement, styleTag?: string) => {
    node.childNodes.forEach((n) => {
      if (n.nodeType === 3) {
        const parts = (n.textContent ?? "").split(/(\s+)/);
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { out.appendChild(document.createTextNode(" ")); return; }
          const word = document.createElement("span");
          word.className = `word ${wordClass}`.trim();
          word.style.display = "inline-block";
          word.style.whiteSpace = "nowrap";
          if (styleTag) word.dataset.style = styleTag;
          for (const ch of p) {
            const c = document.createElement("span");
            c.className = "char";
            c.style.display = "inline-block";
            c.style.whiteSpace = "pre";
            c.dataset.word = p.replace(/[^\w-]/g, "").toLowerCase();
            c.textContent = ch;
            word.appendChild(c); chars.push(c);
          }
          out.appendChild(word);
        });
      } else if (n.nodeType === 1) {
        const tag = (n as HTMLElement).tagName.toLowerCase();
        if (tag === "br") { out.appendChild(document.createElement("br")); return; }
        // [data-keep] elements (badges, icons) are moved over untouched
        if ((n as HTMLElement).hasAttribute("data-keep")) { out.appendChild(n.cloneNode(true)); return; }
        const clone = document.createElement(tag);
        clone.className = (n as HTMLElement).className;
        out.appendChild(clone);
        walk(n, clone, tag);
      }
    });
  };
  walk(el, wrap);
  el.textContent = "";
  el.setAttribute("aria-label", label);
  const persp = document.createElement("span");
  persp.style.display = "block";
  persp.style.perspective = "900px";
  persp.appendChild(wrap);
  el.appendChild(persp);
  return chars;
}

export const pct = (_tl: gsap.core.Timeline) => (start: number, end: number) => [end - start, start] as const;

export function charsIn(tl: gsap.core.Timeline, chars: Element[], start: number, end: number, share = 1 / 3) {
  const d = end - start;
  tl.fromTo(chars, { opacity: 0, y: -10, z: 25, rotationX: 10 },
    { opacity: 1, y: 0, z: 0, rotationX: 0, ease: "power3.out", duration: d * share, stagger: { amount: d * (1 - share) } }, start);
  return tl;
}

export function charsOut(tl: gsap.core.Timeline, chars: Element[], start: number, end: number, dir: 1 | -1 = -1) {
  const d = end - start;
  const each = d / Math.max(chars.length * 4, 1);
  const from = dir < 0 ? "start" : "end";
  tl.fromTo(chars, { transformOrigin: dir < 0 ? "100% 50%" : "0% 50%", rotationY: 0, z: 0, filter: "blur(0px)" },
    { rotationY: 90 * dir, z: -250, filter: "blur(8px)", ease: "expo.in", duration: d / 2, stagger: { each, from } }, start);
  tl.fromTo(chars, { opacity: 1 }, { opacity: 0, ease: "sine.in", duration: d / 2, stagger: { each, from } }, start);
  return tl;
}
