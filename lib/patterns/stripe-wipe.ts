/* Pattern: media-stripe-wipe (see PATTERNS.md). Needs gsap.
   Hover-driven crossfade between full-bleed media layers that sit under a row of columns (collections, categories,
   services). Hovering column i wipes layer i in through a CSS mask cut into one stripe per column: each stripe fills
   from its own left edge to its right edge (right to left when moving to a column on the left), the stripes start one
   after another (delay .08 x k^1.6 s) and the later ones take longer (.5 + .6 x k / (n - 1) s), all on quart.out,
   while the incoming media settles from scale 1.08 (origin on the leading side) to 1 over 1s. The mask string is
   rebuilt from numbers on every update, never tweened as a string. When the wipe ends the old layers are hidden.

   const wipe = stripeWipe(layers, () => columns.map((c) => c.getBoundingClientRect()), box);
   columns.forEach((c, i) => c.addEventListener("mouseenter", () => wipe.to(i)));
   ... wipe.kill();
   Layers are absolutely stacked siblings; their first <img>/<video> child is the one that gets scaled. */

import gsap from "gsap";

const quartOut = (t: number) => 1 - Math.pow(1 - t, 4);

export type StripeWipeOpts = { scale?: number; delayStep?: number; delayPow?: number; base?: number; spread?: number; mediaDur?: number };

export function stripeWipe(layers: HTMLElement[], rects: () => DOMRect[], box: HTMLElement, o: StripeWipeOpts = {}) {
  const scale = o.scale ?? 1.08, step = o.delayStep ?? 0.08, pw = o.delayPow ?? 1.6, base = o.base ?? 0.5, spread = o.spread ?? 0.6;
  let active = 0;
  let z = 10;
  const tls = new Map<HTMLElement, gsap.core.Timeline>();
  const media = (l: HTMLElement) => l.querySelector<HTMLElement>("img, video, canvas");
  const setMask = (l: HTMLElement, v: string) => { l.style.maskImage = v; l.style.webkitMaskImage = v; };

  const show = (i: number) => {
    layers.forEach((l, k) => {
      l.style.opacity = k === i ? "1" : "0";
      l.style.zIndex = k === i ? "1" : "0";
      setMask(l, "");
      l.classList.toggle("is-active", k === i);
    });
    active = i;
  };
  show(0);

  const to = (t: number) => {
    if (t === active || !layers[t]) return;
    const fwd = t > active;
    const L = layers[t];
    tls.get(L)?.kill();
    const b = box.getBoundingClientRect(), W = b.width || 1;
    const rs = rects();
    const bars = rs.map((r, k) => {
      const s = k === 0 ? 0 : ((r.left - b.left) / W) * 100;
      const e = k === rs.length - 1 ? 100 : ((r.right - b.left) / W) * 100;
      return fwd ? { s, e } : { s: 100 - e, e: 100 - s };
    });
    const p = bars.map(() => ({ v: 0 }));
    const dir = fwd ? "90deg" : "270deg";
    const draw = () => {
      const stops = bars
        .map((bar, k) => ({ s: bar.s, str: `black ${bar.s}% ${bar.s + (bar.e - bar.s) * p[k].v}%, transparent ${bar.s + (bar.e - bar.s) * p[k].v}% ${bar.e}%` }))
        .sort((a, c) => a.s - c.s)
        .map((x) => x.str)
        .join(", ");
      setMask(L, `linear-gradient(${dir}, ${stops})`);
    };
    z += 1;
    L.classList.add("is-active");
    L.style.opacity = "1";
    L.style.zIndex = String(z);
    draw();
    const m = media(L);
    if (m) gsap.set(m, { scale, transformOrigin: fwd ? "left center" : "right center" });
    const tl = gsap.timeline({
      onUpdate: draw,
      onComplete: () => {
        tls.delete(L);
        if (active === t) { show(t); z = 10; }
      },
    });
    const order = fwd ? bars.map((_, k) => k) : bars.map((_, k) => bars.length - 1 - k);
    const n = order.length;
    order.forEach((bi, k) => {
      tl.to(p[bi], { v: 1, duration: base + spread * (n > 1 ? k / (n - 1) : 0), ease: quartOut }, k === 0 ? 0 : step * Math.pow(k, pw));
    });
    if (m) tl.to(m, { scale: 1, duration: o.mediaDur ?? 1, ease: quartOut }, 0);
    tls.set(L, tl);
    active = t;
  };

  return {
    to,
    get active() { return active; },
    kill() { tls.forEach((t) => t.kill()); tls.clear(); },
  };
}
