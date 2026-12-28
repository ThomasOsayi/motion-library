/* Pattern: decode-facts (see PATTERNS.md). No dependencies.
   A strip of figures and labels that arrives scrambled and locks in glyph by glyph when it scrolls into view:
   figures first (a glyph every 45ms, resolving 480ms + 190ms per glyph later, cycling every ~90ms), labels close
   behind (220ms + 24ms per glyph, resolving 560ms + 44ms per glyph, cycling every ~60ms), each fact 150ms after
   the last. Every glyph sits in a box fixed to its final width so nothing shifts while it cycles; digits cycle
   digits, letters cycle letters. A visually hidden twin keeps the text readable to assistive tech, the original
   markup returns once the last glyph lands, and the strip re-arms after leaving the screen so it decodes again.

   <div class="facts"><div><strong>60</strong><span>Minutes of mystery</span></div>...</div>
   .facts.is-armed .dc-char { opacity:0 }  .facts.is-armed .dc-char.is-live { opacity:.5 }
   .facts.is-armed .dc-char.is-set { opacity:1; animation: lock .6s ease-out }
   const kill = decodeFacts(strip, { items: ":scope > div", parts: "strong, :scope > span" }); */

type Char = { el: HTMLElement; final: string; set: string; showAt: number; resolveAt: number; cadence: number; flipAt?: number; done?: boolean };
const SETS = { digit: "0123456789", letter: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", other: "0123456789#%" };
const setFor = (c: string) => (/\d/.test(c) ? SETS.digit : /[a-z]/i.test(c) ? SETS.letter : SETS.other);

export function decodeFacts(strip: HTMLElement, o: { items?: string; parts?: string; figureTag?: string; ready?: () => boolean } = {}) {
  if (!("IntersectionObserver" in window)) return () => {};
  const itemsSel = o.items ?? ":scope > div", partsSel = o.parts ?? "strong, :scope > span", fig = (o.figureTag ?? "STRONG").toUpperCase();
  let chars: Char[] = [], restore: [HTMLElement, string][] = [], armed = false, decoding = false, rearm = false, alive = true, raf = 0;
  const arm = () => {
    chars = []; restore = [];
    strip.querySelectorAll<HTMLElement>(itemsSel).forEach((item, k) => {
      const base = k * 150;
      item.querySelectorAll<HTMLElement>(partsSel).forEach((el) => {
        restore.push([el, el.innerHTML]);
        const figure = el.tagName === fig;
        let i = 0;
        const wrap = (node: Node) => [...node.childNodes].forEach((ch) => {
          if (ch.nodeType === 1) { wrap(ch); return; }
          if (ch.nodeType !== 3 || !ch.textContent?.trim()) return;
          const frag = document.createDocumentFragment();
          const twin = document.createElement("i"); twin.className = "dc-sr"; twin.textContent = ch.textContent; frag.appendChild(twin);
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement("i"); w.className = "dc-word"; w.setAttribute("aria-hidden", "true");
            [...part].forEach((c) => {
              const b = document.createElement("i"); b.className = "dc-char"; b.textContent = c; w.appendChild(b);
              chars.push(figure
                ? { el: b, final: c, set: setFor(c), showAt: base + i * 45, resolveAt: base + 480 + i * 190 + Math.random() * 70, cadence: 90 }
                : { el: b, final: c, set: setFor(c), showAt: base + 220 + i * 24, resolveAt: base + 560 + i * 44 + Math.random() * 60, cadence: 60 });
              i++;
            });
            frag.appendChild(w);
          });
          (ch as ChildNode).replaceWith(frag);
        });
        wrap(el);
      });
    });
    strip.classList.remove("is-decoded"); strip.classList.add("is-armed"); armed = true;
  };
  const decode = () => {
    const widths = chars.map((c) => c.el.getBoundingClientRect().width);
    chars.forEach((c, i) => { c.el.style.width = `${widths[i]}px`; });
    strip.classList.add("is-decoding");
    const t0 = performance.now();
    chars.forEach((c) => { c.showAt += t0; c.resolveAt += t0; c.flipAt = c.showAt; });
    const frame = (now: number) => {
      if (!alive) return;
      let pending = false;
      for (const c of chars) {
        if (c.done) continue;
        pending = true;
        if (now < c.showAt) continue;
        if (now >= c.resolveAt) { c.el.textContent = c.final; c.el.classList.add("is-set"); c.done = true; continue; }
        if (now >= (c.flipAt ?? 0)) { c.el.textContent = c.set[Math.floor(Math.random() * c.set.length)]; c.el.classList.add("is-live"); c.flipAt = now + c.cadence * (0.7 + Math.random() * 0.6); }
      }
      if (pending) raf = requestAnimationFrame(frame);
      else setTimeout(() => {
        if (!alive) return;
        restore.forEach(([el, h]) => { el.innerHTML = h; });
        strip.classList.replace("is-decoding", "is-decoded");
        decoding = false;
        if (rearm) { rearm = false; arm(); }
      }, 700);
    };
    raf = requestAnimationFrame(frame);
  };
  const begin = () => {
    armed = false; decoding = true;
    const go = () => { if (!alive) return; if (o.ready && !o.ready()) { setTimeout(go, 120); return; } (document.fonts?.ready ?? Promise.resolve()).then(() => alive && decode()); };
    go();
  };
  arm();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { if (armed && e.intersectionRatio >= 0.3) begin(); }
    else if (decoding) rearm = true;
    else if (!armed) arm();
  }), { threshold: [0, 0.3] });
  io.observe(strip);
  return () => {
    alive = false; io.disconnect(); cancelAnimationFrame(raf);
    restore.forEach(([el, h]) => { el.innerHTML = h; });
    strip.classList.remove("is-armed", "is-decoding", "is-decoded");
  };
}
