/* Pattern: confetti-pop (see PATTERNS.md). No dependencies.
   A small DOM confetti burst from one point: squares, dots and a few emoji fly out on an upward fan,
   overshoot to their spot at 55% of the flight, then drop 140px and fade (cubic-bezier(.15,.7,.3,1), 1.1 to 1.9s each).
   Each piece gets --x / --y / --r / --d custom properties; the keyframe is injected once. Used for a mascot
   reacting to a click, a "you're done" state or a footer character arriving.

   const pop = confettiPop(hostEl, { count: 34, colors: ["#C6E79E", "#183A33"], emoji: ["✨"] });
   pop();        // burst now
   pop(40);      // a bigger one

   The host needs position: relative (or absolute); the burst origin is `origin` (default 50% / 38%) of the host.
   Reduced motion: does nothing. */

export type ConfettiPopOpts = {
  count?: number;
  colors?: string[];
  emoji?: string[];
  /** spread of the fan in radians around straight up (default .9 of a half turn) */
  spread?: number;
  /** min / max distance in px */
  reach?: [number, number];
  origin?: [string, string];
  reduced?: boolean;
};

const CSS = `@keyframes cpop{0%{opacity:1;transform:translate(0,0) rotate(0) scale(.4)}55%{opacity:1;transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(1)}100%{opacity:0;transform:translate(calc(var(--x)*1.15),calc(var(--y) + 140px)) rotate(calc(var(--r)*1.6)) scale(.9)}}
.cpop{position:absolute;width:0;height:0;pointer-events:none;z-index:7}
.cpop i{position:absolute;left:0;top:0;display:block;font-style:normal;opacity:0;animation:cpop var(--d,1.4s) cubic-bezier(.15,.7,.3,1) forwards}
.cpop i.sq{width:8px;height:8px;border-radius:2px}
.cpop i.ci{width:7px;height:7px;border-radius:50%}
.cpop i.em{font-size:18px;line-height:1}`;

function inject() {
  if (typeof document === "undefined" || document.getElementById("cpop-css")) return;
  const s = document.createElement("style");
  s.id = "cpop-css"; s.textContent = CSS; document.head.appendChild(s);
}

export function confettiPop(host: HTMLElement, o: ConfettiPopOpts = {}) {
  inject();
  const box = document.createElement("span");
  box.className = "cpop"; box.setAttribute("aria-hidden", "true");
  box.style.left = o.origin?.[0] ?? "50%"; box.style.top = o.origin?.[1] ?? "38%";
  host.appendChild(box);
  const colors = o.colors ?? ["#C6E79E", "#AEDA7E", "#183A33", "#22483F", "#E6F3D4", "#F4B73E"];
  const emoji = o.emoji ?? ["✨", "🎉", "💚"];
  const spread = o.spread ?? 0.9, [r0, r1] = o.reach ?? [110, 280];
  let t = 0;
  const pop = (n = o.count ?? 34) => {
    if (o.reduced || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    box.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const e = document.createElement("i");
      const a = -Math.PI * ((1 - spread) / 2 + spread * Math.random()), r = r0 + Math.random() * (r1 - r0);
      if (i % 5 === 0 && emoji.length) { e.className = "em"; e.textContent = emoji[(Math.random() * emoji.length) | 0]; }
      else { e.className = Math.random() < 0.5 ? "sq" : "ci"; e.style.background = colors[(Math.random() * colors.length) | 0]; }
      e.style.setProperty("--x", `${(Math.cos(a) * r).toFixed(0)}px`);
      e.style.setProperty("--y", `${(Math.sin(a) * r).toFixed(0)}px`);
      e.style.setProperty("--r", `${((Math.random() * 2 - 1) * 540).toFixed(0)}deg`);
      e.style.setProperty("--d", `${(1.2 + Math.random() * 0.7).toFixed(2)}s`);
      e.style.animationDelay = `${(Math.random() * 0.12).toFixed(2)}s`;
      box.appendChild(e);
    }
    clearTimeout(t);
    t = window.setTimeout(() => { box.innerHTML = ""; }, 2400);
  };
  (pop as typeof pop & { destroy: () => void }).destroy = () => { clearTimeout(t); box.remove(); };
  return pop as typeof pop & { destroy: () => void };
}
