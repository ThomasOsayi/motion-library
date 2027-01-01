/* Pattern: arc-marquee (see PATTERNS.md). Needs gsap.
   A giant line of text that loops forever along a shallow arc (an SVG textPath), like a banner bent over the
   top of a hill. Sits well above a section edge that curves the same way (a huge circle peeking up). The text
   keeps the host element's font, size, colour and letter spacing; a spacer (dash, dot, star) sits between
   repeats and can take its own colour. The loop only runs while the host is on screen and stops for
   prefers-reduced-motion. Rebuilds on resize and once web fonts are ready.

   <a class="arc" data-arc><span data-arc-text>Get in touch</span></a>
   const kill = arcMarquee(host, host.querySelector("[data-arc-text]")!, { speed: 2, bend: 6, spacer: "-" });

   speed: roughly px per second / 100 at a 2000px wide screen (scaled down on narrow screens).
   bend: 0 (flat line) to 10 (strongest curve). */

import gsap from "gsap";

export type ArcMarqueeOpts = {
  speed?: number;
  bend?: number;
  spacer?: string;
  spacerColor?: string;
  pad?: number;           // non-breaking spaces each side of the spacer
};

const NS = "http://www.w3.org/2000/svg";

export function arcMarquee(host: HTMLElement, text: HTMLElement, o: ArcMarqueeOpts = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svg = document.createElementNS(NS, "svg");
  const g = document.createElementNS(NS, "g");
  const path = document.createElementNS(NS, "path");
  const t = document.createElementNS(NS, "text");
  const tp = document.createElementNS(NS, "textPath");
  const id = "arc-" + Math.random().toString(36).slice(2, 9);
  path.setAttribute("id", id); path.setAttribute("fill", "none");
  tp.setAttribute("href", "#" + id);
  t.appendChild(tp); g.append(path, t); svg.appendChild(g);
  svg.setAttribute("aria-hidden", "true");
  Object.assign(svg.style, { position: "absolute", top: "0", overflow: "visible", pointerEvents: "none" });
  host.style.position = host.style.position || "relative";
  host.appendChild(svg);
  text.style.opacity = "0";

  let tw: gsap.core.Tween | null = null, visible = true, raf = 0;
  const canvas = document.createElement("canvas").getContext("2d");
  const measure = (s: string, font: string, ls: number) => {
    if (!canvas) return s.length * 20;
    canvas.font = font;
    return canvas.measureText(s.replace(/\u00a0/g, " ")).width + Math.max(0, [...s].length - 1) * ls;
  };

  function build() {
    const label = (text.textContent || "").trim();
    if (!label) return;
    const cs = getComputedStyle(text);
    const fs = parseFloat(cs.fontSize) || 16;
    const ls = cs.letterSpacing === "normal" ? 0 : parseFloat(cs.letterSpacing) || 0;
    for (const [k, v] of [["font-family", cs.fontFamily], ["font-size", cs.fontSize], ["font-weight", cs.fontWeight], ["fill", cs.color], ["letter-spacing", `${ls}px`]]) t.setAttribute(k, v);
    const W = Math.max(host.clientWidth, 1), H = Math.max(host.clientHeight || text.offsetHeight, 1);
    const over = fs * 2, w = W + over * 2;
    svg.setAttribute("width", `${w}`); svg.setAttribute("height", `${H}`);
    svg.setAttribute("viewBox", `0 0 ${w} ${H}`);
    svg.style.left = `${-over}px`; svg.style.width = `${w}px`; svg.style.height = `${H}px`;
    // the arc: a circle whose radius shrinks as bend grows; sagitta = how far the ends drop
    const bend = Math.min(10, Math.max(0, o.bend ?? 6)) / 10, half = w / 2;
    const r = bend <= 0.0001 ? half * 200 : half * (1.01 + (1 - bend) ** 2 * 17);
    const sag = r - Math.sqrt(Math.max(r * r - half * half, 0));
    path.setAttribute("d", `M 0 ${sag} A ${r} ${r} 0 0 1 ${w} ${sag}`);
    g.setAttribute("transform", `translate(0 ${fs})`);

    const pad = "\u00a0".repeat(o.pad ?? 1), sp = o.spacer ?? "\u2022";
    const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    let unit = measure(label + pad + sp + pad, font, ls);
    const reps = Math.min(400, Math.max(6, Math.ceil(Math.max(path.getTotalLength() * 4, W * 8) / unit) + 6));
    tp.textContent = "";
    for (let i = 0; i < reps; i++) {
      const a = document.createElementNS(NS, "tspan"); a.textContent = label + pad;
      const b = document.createElementNS(NS, "tspan"); b.textContent = sp; if (o.spacerColor) b.setAttribute("fill", o.spacerColor);
      const c = document.createElementNS(NS, "tspan"); c.textContent = pad;
      tp.append(a, b, c);
    }
    const real = tp.getComputedTextLength?.();
    if (real && isFinite(real)) unit = real / reps;
    tw?.kill(); tw = null;
    if (RM) return;
    const pxs = Math.max(100 * (o.speed ?? 4) * (0.5 + 0.5 * Math.min(1, Math.max(0, (innerWidth - 250) / 1750))), 1);
    const p = { x: 0 };
    tw = gsap.to(p, { x: unit, duration: unit / pxs, ease: "none", repeat: -1, onUpdate: () => tp.setAttribute("startOffset", `${-(p.x % unit)}px`) });
    if (!visible) tw.pause();
  }
  const rebuild = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(build); };
  build();
  document.fonts?.ready.then(rebuild).catch(() => {});
  const ro = new ResizeObserver(rebuild); ro.observe(host);
  const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (tw) visible ? tw.play() : tw.pause(); });
  io.observe(host);
  return () => { ro.disconnect(); io.disconnect(); tw?.kill(); cancelAnimationFrame(raf); svg.remove(); text.style.opacity = ""; };
}
