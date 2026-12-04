/* Pattern: blur-words (see PATTERNS.md). No dependencies.
   A paragraph starts as blurred words and sharpens one word at a time when it scrolls into view:
   in reading order ("order", like a line being typed into focus) or in random order ("random", like a
   photo developing). Inline elements (icons, flags, links) are kept; an element marked
   [data-blur-last] fades in after the last word.

   const bw = blurWords(el, { mode: "order", interval: 110, blur: 8 });
   bw.reveal();   // force it now (e.g. reduced motion: pass { instant: true } instead)
   bw.kill();     // stop timers and observers (text stays split) */

export type BlurWordsOpts = {
  mode?: "order" | "random";
  /** ms between two words */
  interval?: number;
  /** px of blur on hidden words */
  blur?: number;
  /** also fade words from this opacity (1 = blur only) */
  fromOpacity?: number;
  /** IntersectionObserver threshold */
  threshold?: number;
  /** css transition for each word */
  transition?: string;
  /** show everything immediately (reduced motion) */
  instant?: boolean;
  onDone?: () => void;
};

export function blurWords(el: HTMLElement, o: BlurWordsOpts = {}) {
  const blur = o.blur ?? 8, op = o.fromOpacity ?? 1, interval = o.interval ?? 110;
  const tr = o.transition ?? "filter .3s cubic-bezier(.6,0,.3,1), opacity .3s cubic-bezier(.6,0,.3,1)";
  const words: HTMLElement[] = [];
  const walk = (n: Node) => {
    [...n.childNodes].forEach((c) => {
      if (c.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (c.textContent ?? "").split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/\S/.test(part)) {
            const s = document.createElement("span");
            s.textContent = part;
            s.style.display = "inline-block";
            words.push(s);
            frag.appendChild(s);
          } else frag.appendChild(document.createTextNode(part));
        });
        n.replaceChild(frag, c);
      } else if (c.nodeType === Node.ELEMENT_NODE && !(c as HTMLElement).hasAttribute("data-blur-last")) walk(c);
    });
  };
  if (!el.dataset.blurSplit) { walk(el); el.dataset.blurSplit = "1"; }
  const last = el.querySelector<HTMLElement>("[data-blur-last]");
  const hide = (w: HTMLElement) => { w.style.filter = `blur(${blur}px)`; if (op < 1) w.style.opacity = String(op); };
  const show = (w: HTMLElement) => { w.style.filter = "blur(0px)"; w.style.opacity = "1"; };
  let timer = 0, done = false;
  const finish = () => {
    done = true;
    if (last) { last.style.transition = "opacity .8s cubic-bezier(.6,0,.3,1), filter .8s cubic-bezier(.6,0,.3,1)"; show(last); }
    o.onDone?.();
  };
  if (o.instant) {
    words.forEach(show); if (last) show(last); done = true;
    return { reveal() {}, kill() {}, words };
  }
  words.forEach((w) => { w.style.transition = tr; hide(w); });
  if (last) hide(last);

  const reveal = () => {
    if (done || timer) return;
    const left = words.slice();
    timer = window.setInterval(() => {
      if (!left.length) { clearInterval(timer); timer = 0; window.setTimeout(finish, 100); return; }
      const i = o.mode === "random" ? Math.floor(Math.random() * left.length) : 0;
      show(left.splice(i, 1)[0]);
    }, interval);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { reveal(); io.disconnect(); } }), { threshold: o.threshold ?? 0.1 });
  io.observe(el);
  return {
    reveal,
    words,
    kill() { io.disconnect(); if (timer) clearInterval(timer); timer = 0; },
  };
}
