/* Pattern: text-typer (see PATTERNS.md). Self-contained, no deps.
   Types a list of phrases into an element, pauses, backspaces only as far as the next phrase
   differs, and loops. Per-character timing is humanised (base to 1.5x base). */

export type TyperOpts = { type?: number; back?: number; hold?: number; start?: number; loop?: boolean };

export function makeTyper(el: HTMLElement, words: string[], o: TyperOpts = {}) {
  const ts = o.type ?? 55, bs = o.back ?? 30, hold = o.hold ?? 1800;
  let i = 0, n = 0, timer = 0, paused = false, stopped = false;
  const human = (ms: number) => ms + Math.round((Math.random() * ms) / 2);
  const show = () => { el.textContent = words[i].slice(0, n); };
  function typeOn() {
    if (stopped) return; if (paused) { timer = window.setTimeout(typeOn, 200); return; }
    if (n < words[i].length) { n++; show(); timer = window.setTimeout(typeOn, human(ts)); }
    else if (o.loop !== false || i < words.length - 1) timer = window.setTimeout(backOff, hold);
  }
  function backOff() {
    if (stopped) return; if (paused) { timer = window.setTimeout(backOff, 200); return; }
    const next = words[(i + 1) % words.length];
    const keep = next.startsWith(words[i].slice(0, n)) ? n : 0; // smart backspace
    if (n > keep && !(next.slice(0, n) === words[i].slice(0, n))) { n--; show(); timer = window.setTimeout(backOff, human(bs)); return; }
    i = (i + 1) % words.length; timer = window.setTimeout(typeOn, human(ts));
  }
  el.textContent = "";
  timer = window.setTimeout(typeOn, o.start ?? 500);
  return {
    pause: (p: boolean) => { paused = p; },
    destroy: () => { stopped = true; clearTimeout(timer); },
  };
}
