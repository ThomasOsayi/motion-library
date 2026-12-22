/* Pattern: gimmick-rain (see PATTERNS.md). No dependencies.
   Click a button and a flock of little objects (rockets, carrots, pillows, any SVG or emoji markup) shoots up
   from the bottom of a container and out of the top, each at its own size (.4 to 1), column (0 to 100% in 10%
   steps), delay (0 to 1.25s) and speed (.5 to 1.5s, ease-in), while wobbling side to side (xPercent -25 to 25,
   rotate +-1..5deg, .8s yoyo). After 2.75s everything is removed; a second click while it runs is ignored.

   const rain = gimmickRain(fixedOverlayEl);
   button.onclick = () => rain([rocketSvg, rocketSvg], { count: 60 });

   The container needs position fixed or relative with overflow hidden; give it pointer-events: none.
   Reduced motion: a handful of pieces fade in place instead. */

const CSS = `.gr-p{position:absolute;bottom:0;width:var(--s);will-change:transform;animation:gr-up var(--sp) cubic-bezier(.55,.085,.68,.53) var(--dl) both}
.gr-p>i{display:block;animation:gr-wob .8s ease-in-out var(--dl) infinite alternate}
.gr-p svg,.gr-p img{display:block;width:100%;height:auto}
@keyframes gr-up{from{transform:translate(-50%,var(--h))}to{transform:translate(-50%,-110%)}}
@keyframes gr-wob{from{transform:translateX(-25%) rotate(var(--r))}to{transform:translateX(25%) rotate(calc(var(--r)*-1))}}
@keyframes gr-fade{0%,100%{opacity:0}30%,70%{opacity:1}}`;

function inject() {
  if (typeof document === "undefined" || document.getElementById("gr-css")) return;
  const s = document.createElement("style"); s.id = "gr-css"; s.textContent = CSS; document.head.appendChild(s);
}

export function gimmickRain(container: HTMLElement) {
  inject();
  let running = false;
  const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;
  return (types: string[], o: { count?: number; size?: number } = {}) => {
    if (running || !types.length) return;
    running = true;
    const n = reduced ? 8 : o.count ?? 60;
    const base = o.size ?? 74;
    const h = container.offsetHeight;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div");
      p.className = "gr-p";
      p.style.left = `${rnd(0, 10)}0%`;
      p.style.setProperty("--s", `${Math.round(base * (Math.random() * 0.6 + 0.4))}px`);
      p.style.setProperty("--dl", `${(rnd(0, 1250) / 1000).toFixed(3)}s`);
      p.style.setProperty("--sp", `${(rnd(500, 1500) / 1000).toFixed(3)}s`);
      p.style.setProperty("--h", `${h}px`);
      p.style.setProperty("--r", `${rnd(1, 5)}deg`);
      if (reduced) { p.style.animation = "gr-fade 1.6s ease both"; p.style.bottom = `${rnd(10, 80)}%`; p.style.transform = "translateX(-50%)"; }
      const inner = document.createElement("i");
      inner.innerHTML = types[Math.floor(Math.random() * types.length)];
      p.appendChild(inner);
      frag.appendChild(p);
    }
    container.appendChild(frag);
    window.setTimeout(() => { container.querySelectorAll(".gr-p").forEach((e) => e.remove()); running = false; }, 2750);
  };
}
