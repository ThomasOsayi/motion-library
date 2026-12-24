/* Pattern: text-char-blink (see PATTERNS.md). Needs gsap.
   Copy that switches on character by character: every char sits at opacity 0 and flips to 1 with a
   steps(1) tween (no fade), staggered in reading order, so a line looks typed out by a terminal.
   Words stay wrapped in nowrap spans so lines never break mid word.

   const chars = splitChars(el);
   charBlink(chars, { stagger: 0.03 });        // play now, returns the tween
   charHide(chars);                           // snap them all off again

   Defaults from the reference: duration .3, stagger .03 (titles) or .01 (paragraphs), ease steps(1). */

import gsap from "gsap";

export function splitChars(el: HTMLElement): HTMLElement[] {
  if (el.dataset.split === "1") return Array.from(el.querySelectorAll<HTMLElement>(".cb-c"));
  const text = el.textContent ?? "";
  el.textContent = "";
  el.setAttribute("aria-label", text.trim());
  const out: HTMLElement[] = [];
  text.split(/(\s+)/).forEach((part) => {
    if (!part) return;
    if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(" ")); return; }
    const w = document.createElement("span");
    w.className = "cb-w";
    w.setAttribute("aria-hidden", "true");
    w.style.whiteSpace = "nowrap";
    for (const ch of part) {
      const c = document.createElement("span");
      c.className = "cb-c";
      c.textContent = ch;
      w.appendChild(c);
      out.push(c);
    }
    el.appendChild(w);
  });
  el.dataset.split = "1";
  return out;
}

export type CharBlinkOpts = { stagger?: number; duration?: number; delay?: number };

export function charBlink(chars: HTMLElement[] | NodeListOf<HTMLElement>, o: CharBlinkOpts = {}) {
  return gsap.fromTo(
    chars,
    { opacity: 0 },
    { opacity: 1, duration: o.duration ?? 0.3, stagger: o.stagger ?? 0.03, ease: "steps(1)", delay: o.delay ?? 0, overwrite: true },
  );
}

export function charHide(chars: HTMLElement[] | NodeListOf<HTMLElement>) {
  gsap.killTweensOf(chars);
  gsap.set(chars, { opacity: 0 });
}

/** Blink each element in when it scrolls into view (once). Returns a cleanup. */
export function charBlinkOnView(els: HTMLElement[], o: CharBlinkOpts & { threshold?: number; reduced?: boolean } = {}) {
  const map = new Map<Element, HTMLElement[]>();
  els.forEach((el) => {
    const c = splitChars(el);
    map.set(el, c);
    if (!o.reduced) gsap.set(c, { opacity: 0 });
  });
  if (o.reduced) return () => {};
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      charBlink(map.get(e.target)!, o);
    });
  }, { threshold: o.threshold ?? 0.2 });
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
