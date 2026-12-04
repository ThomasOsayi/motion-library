/* Pattern: scramble-text (see PATTERNS.md).
   Text that resolves out of random glyphs from left to right (or right to left), with block characters
   as a cursor at the front of the reveal. Keeps the element's width stable by working per character.

   const s = scrambleText(el, { duration: .9, chars: "░▒▓█", from: "left" }); s.play(); s.kill();
   scrambleTo(el, "NEW TEXT")  // one-shot change of text content

   No dependencies; one rAF loop per running instance. */

export type ScrambleOpts = { duration?: number; chars?: string; from?: "left" | "right"; delay?: number; cursor?: string; spread?: number };
const DEF = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function scrambleText(el: HTMLElement, o: ScrambleOpts = {}) {
  const final = el.dataset.text ?? el.textContent ?? "";
  el.dataset.text = final;
  const chars = o.chars ?? DEF, cursor = o.cursor ?? "░▒▓█";
  const dur = (o.duration ?? .9) * 1000, spread = o.spread ?? .35;
  let raf = 0, t0 = 0, delayT = 0;
  const frame = (now: number) => {
    const t = Math.min(1, (now - t0) / dur);
    const n = final.length;
    let out = "";
    for (let i = 0; i < n; i++) {
      const c = final[i];
      const k = o.from === "right" ? (n - 1 - i) / Math.max(1, n - 1) : i / Math.max(1, n - 1);
      const lt = (t - k * (1 - spread)) / spread;
      if (c === " " || c === "\n") { out += c; continue; }
      if (lt >= 1) out += c;
      else if (lt > .6) out += cursor[Math.floor(Math.random() * cursor.length)];
      else if (lt > 0) out += chars[Math.floor(Math.random() * chars.length)];
      else out += " ";
    }
    el.textContent = out;
    if (t < 1) raf = requestAnimationFrame(frame); else el.textContent = final;
  };
  return {
    play() {
      cancelAnimationFrame(raf); clearTimeout(delayT);
      delayT = window.setTimeout(() => { t0 = performance.now(); raf = requestAnimationFrame(frame); }, (o.delay ?? 0) * 1000);
    },
    reset() { cancelAnimationFrame(raf); clearTimeout(delayT); el.textContent = final; },
    kill() { cancelAnimationFrame(raf); clearTimeout(delayT); el.textContent = final; },
  };
}

export function scrambleTo(el: HTMLElement, text: string, o: ScrambleOpts = {}) {
  el.dataset.text = text;
  const s = scrambleText(el, o); s.play(); return s;
}
