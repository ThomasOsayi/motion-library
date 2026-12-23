/* Pattern: text-line-rise (see PATTERNS.md). Needs gsap.
   Headings and paragraphs are split into their visual lines (measured from word boxes, so it follows
   the real wrap); each line sits in an overflow-hidden mask and rises from 100% with a fade, staggered
   left to right, the first time the block's top passes `enter` of the viewport height. Lines are
   rebuilt on resize until the block has played. Uses a plain scroll listener (Lenis-safe).
   Reduced motion or `disabled`: the text is left untouched.

   <h2 data-rise>Care that feels like home</h2>
   const kill = lineRise(root, { selector: "[data-rise]", duration: 1.2, ease: "power3.inOut", amount: 0.2, enter: 0.95 }); */

import gsap from "gsap";

export type LineRiseOpts = {
  selector?: string; duration?: number; ease?: string;
  /** total stagger spread across the lines, seconds */ amount?: number;
  /** fraction of the viewport height the block's top must pass */ enter?: number;
  /** skip the effect (e.g. on phones, like the reference) */ disabled?: boolean;
  lineClass?: string;
  /** start offset in % of the line height (default 100) */ from?: number;
  /** clip each line in an overflow mask (default true) */ mask?: boolean;
  /** stagger per line in seconds (overrides `amount`) */ each?: number;
  /** delay before the first line, seconds */ delay?: number;
};

export function lineRise(root: HTMLElement, o: LineRiseOpts = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (RM || o.disabled) return () => {};
  const els = [...root.querySelectorAll<HTMLElement>(o.selector ?? "[data-rise]")];
  const orig = new Map<HTMLElement, string>();
  const played = new Set<HTMLElement>();
  const tweens: gsap.core.Tween[] = [];
  const cls = o.lineClass ?? "lr-line";

  const split = (el: HTMLElement) => {
    if (!orig.has(el)) orig.set(el, el.innerHTML);
    el.innerHTML = orig.get(el)!;
    // wrap every word (keeping inline tags such as <b>) in a span to read its line
    const words: HTMLElement[] = [];
    const walk = (n: Node) => {
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const parts = (c.textContent || "").split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            const s = document.createElement("span"); s.textContent = p; s.style.display = "inline-block"; words.push(s); frag.appendChild(s);
          });
          c.parentNode!.replaceChild(frag, c);
        } else if (c.nodeType === 1 && (c as HTMLElement).tagName !== "BR") walk(c);
      });
    };
    walk(el);
    const rows: HTMLElement[][] = [];
    let lastTop = -1e9;
    words.forEach((w) => { const t = w.offsetTop; if (Math.abs(t - lastTop) > 3) { rows.push([]); lastTop = t; } rows[rows.length - 1].push(w); });
    // rebuild: one masked line per row, words keep their wrapping parents' markup via outerHTML of a clone path
    const html = rows.map((r) => {
      const inner = r.map((w) => {
        let h = w.textContent || ""; let p = w.parentElement;
        while (p && p !== el) { const tag = p.tagName.toLowerCase(); h = `<${tag}${p.className ? ` class="${p.className}"` : ""}>${h}</${tag}>`; p = p.parentElement; }
        return h;
      }).join(" ");
      return `<span class="${cls}" style="display:block;${o.mask === false ? "" : "overflow:hidden;"}padding-bottom:0.08em;margin-bottom:-0.08em"><span class="${cls}-in" style="display:block">${inner}</span></span>`;
    }).join("");
    el.innerHTML = html;
    if (!played.has(el)) gsap.set(el.querySelectorAll(`.${cls}-in`), { yPercent: o.from ?? 100, opacity: 0 });
  };

  const play = (el: HTMLElement) => {
    played.add(el);
    const lines = el.querySelectorAll(`.${cls}-in`);
    tweens.push(gsap.to(lines, { yPercent: 0, opacity: 1, duration: o.duration ?? 1.2, ease: o.ease ?? "power3.inOut", delay: o.delay ?? 0, stagger: o.each != null ? o.each : { amount: o.amount ?? 0.2 } }));
  };

  const check = () => {
    const wh = innerHeight;
    els.forEach((el) => { if (!played.has(el) && el.getBoundingClientRect().top < wh * (o.enter ?? 0.95)) play(el); });
  };
  const build = () => { els.forEach((el) => { if (!played.has(el)) split(el); }); check(); };
  let rt = 0;
  const onResize = () => { clearTimeout(rt); rt = window.setTimeout(build, 150); };
  let alive = true;
  const go = () => build();
  if (document.fonts?.ready) document.fonts.ready.then(() => { if (alive) go(); }); else go();
  addEventListener("scroll", check, { passive: true });
  addEventListener("resize", onResize);
  return () => {
    alive = false; clearTimeout(rt);
    removeEventListener("scroll", check); removeEventListener("resize", onResize);
    tweens.forEach((t) => t.kill());
    orig.forEach((h, el) => { el.innerHTML = h; });
  };
}
