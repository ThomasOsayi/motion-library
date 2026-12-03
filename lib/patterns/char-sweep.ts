/* Pattern: char-sweep (see PATTERNS.md). Self-contained, no deps.
   Splits a heading into per-character spans (words kept unbreakable) and drives them from a 0..1
   progress value, so a scroll scrub can "type" a line in with a coloured leading edge.
   - mode "cycle": chars fade in left to right in `lead` colour, settle to `rest`, hold, then fade out
     (pow2 in / pow2 out), for captions that come and go over a scroll film.
   - mode "reveal": chars go from `from` colour through `lead` to `rest` and stay, for section titles.
   Colours are set inline; pair with a short CSS `transition: color .1s, opacity .1s` on the chars. */

export type SweepOpts = {
  mode?: "cycle" | "reveal";
  lead?: string; rest?: string; from?: string;
  inEnd?: number; // cycle: share of progress spent typing in (default .5)
  hold?: number; // cycle: share held before fading out (default .1)
  outSpeed?: number; // cycle: fade-out speed multiplier (default 2)
  width?: number; // reveal: how many chars wide the coloured leading edge is, as a share (default .12)
};

export function splitChars(el: HTMLElement) {
  if (el.dataset.split) return [...el.querySelectorAll<HTMLElement>(".cs-c")];
  // keep <br>s; split every text run into unbreakable word spans of char spans
  const parts: (string | null)[] = [...el.childNodes].map((n) => (n.nodeName === "BR" ? null : n.textContent ?? ""));
  el.setAttribute("aria-label", parts.map((p) => p ?? " ").join("").replace(/\s+/g, " ").trim());
  el.textContent = "";
  for (const part of parts) {
    if (part === null) { el.append(document.createElement("br")); continue; }
    for (const w of part.split(/(\s+)/)) {
      if (!w) continue;
      if (/^\s+$/.test(w)) { el.append(document.createTextNode(" ")); continue; }
      const ws = document.createElement("span"); ws.className = "cs-w"; ws.setAttribute("aria-hidden", "true");
      ws.style.display = "inline-block"; ws.style.whiteSpace = "nowrap";
      for (const ch of w) { const c = document.createElement("span"); c.className = "cs-c"; c.textContent = ch; ws.append(c); }
      el.append(ws);
    }
  }
  el.dataset.split = "1";
  return [...el.querySelectorAll<HTMLElement>(".cs-c")];
}

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const out2 = (t: number) => 1 - (1 - t) * (1 - t), in2 = (t: number) => t * t;

export function makeCharSweep(el: HTMLElement, o: SweepOpts = {}) {
  const chars = splitChars(el), L = chars.length || 1;
  const mode = o.mode ?? "cycle", lead = o.lead ?? "#abff02", rest = o.rest ?? "#fff", from = o.from ?? "#ddd";
  const inEnd = o.inEnd ?? 0.5, hold = o.hold ?? 0.1, outSpeed = o.outSpeed ?? 2, edge = o.width ?? 0.12;
  let last = -1;
  function set(p: number) {
    if (p === last) return; last = p;
    if (mode === "reveal") {
      // a band `edge` wide travels across the chars: behind it = rest, in it = lead, ahead = from
      const head = p * (1 + edge);
      chars.forEach((c, i) => {
        const k = i / L;
        c.style.color = k < head - edge ? rest : k < head ? lead : from;
      });
      return;
    }
    const a = clamp(p / inEnd), b = clamp(((p - inEnd - hold) / (1 - inEnd - hold)) * outSpeed);
    chars.forEach((c, i) => {
      const q0 = i / L, q1 = (i + 1) / L;
      const tin = clamp((a - q0) / (q1 - q0)), tout = clamp((b - q0) / (q1 - q0));
      c.style.opacity = String(out2(tin) * (1 - in2(tout)));
      c.style.color = tin < 1 ? lead : rest;
    });
  }
  set(0);
  return { set, chars };
}
