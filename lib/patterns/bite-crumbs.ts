/* Pattern: bite-crumbs (see PATTERNS.md). No dependencies.
   Round buttons and stickers that get "bitten" on hover: a mask with a scalloped bite out of one corner
   (an SVG mask in a data URI, so no clip-path tweening) while the element turns a few degrees, and a little
   burst of crumbs in the element's own colour springs out of the bite and falls with gravity on a single
   fixed canvas that only runs while crumbs are alive. Crumbs also fire on click/tap.

   const kill = biteCrumbs(root, { selector: "[data-bite]", rotate: 15, crumbs: 3 });
   // per element overrides: data-bite-rotate="10" data-bite-scale=".9" data-bite-color="#ffa7ee"

   Reduced motion: the bite still shows (it is a state, not motion) but no crumbs and no turn.
   Touch: hover is skipped, crumbs fire on tap. */

export type BiteCorner = "tr" | "tl" | "br" | "bl";
export type BiteMaskOpts = { corner?: BiteCorner; size?: number; bites?: number };
export type BiteCrumbsOpts = {
  selector?: string;
  /** degrees the element turns while bitten (CSS transition on transform) */
  rotate?: number;
  /** scale while bitten */
  scale?: number;
  /** crumbs per burst */
  crumbs?: number;
  /** seconds a crumb takes to fade out */
  life?: number;
  /** px per frame^2 at 60fps */
  gravity?: number;
  /** fixed crumb colour; default reads the element's background colour */
  color?: string;
  corner?: BiteCorner;
  /** bite radius as a share of the element (0..1) */
  biteSize?: number;
  transition?: string;
  zIndex?: number;
};

/** data-URI SVG usable as `mask-image`: an opaque square with a scalloped bite out of one corner. */
export function biteMaskUrl(o: BiteMaskOpts = {}) {
  const size = o.size ?? 0.27, n = o.bites ?? 3;
  // bite centres sit on a quarter circle round the chosen corner, like teeth marks
  const A = 100 * size * 1.2, r = 100 * size * 0.55;
  const c = o.corner ?? "tr";
  const place = (x: number, y: number) => [c === "tl" || c === "bl" ? 100 - x : x, c === "br" || c === "bl" ? 100 - y : y];
  const [kx, ky] = place(100, 0);
  // the corner itself goes, then n round tooth marks along the edge of the bite make it scalloped
  const circles = `<circle cx='${kx}' cy='${ky}' r='${A.toFixed(1)}' fill='black'/>` + Array.from({ length: n }, (_, i) => {
    const a = (Math.PI / 2) * ((i + 0.5) / n);
    const [x, y] = place(100 - Math.cos(a) * A, Math.sin(a) * A);
    return `<circle cx='${x.toFixed(1)}' cy='${y.toFixed(1)}' r='${(r * (i === 1 ? 1.1 : 0.9)).toFixed(1)}' fill='black'/>`;
  }).join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><defs><mask id='m'><rect width='100' height='100' fill='white'/>${circles}</mask></defs><rect width='100' height='100' fill='black' mask='url(%23m)'/></svg>`;
  return `url("data:image/svg+xml,${svg.replace(/"/g, "'").replace(/</g, "%3C").replace(/>/g, "%3E")}")`;
}

type Crumb = { x: number; y: number; r: number; vx: number; vy: number; rot: number; vr: number; a: number; c: string; k: number };

export function biteCrumbs(root: HTMLElement, o: BiteCrumbsOpts = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const mask = biteMaskUrl({ corner: o.corner, size: o.biteSize });
  const life = o.life ?? 1, grav = o.gravity ?? 0.249, per = o.crumbs ?? 3;
  const ease = o.transition ?? "transform .4s cubic-bezier(.28,.71,0,.98)";

  // one fixed canvas for every burst
  const cv = document.createElement("canvas");
  Object.assign(cv.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: String(o.zIndex ?? 10000) });
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d")!;
  let dpr = 1;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  size();
  addEventListener("resize", size);

  let crumbs: Crumb[] = [], raf = 0, last = 0;
  const blob = (c: Crumb) => {
    // lumpy crumb outline (four quadratic lobes)
    ctx.save();
    ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.scale(c.r * c.a, c.r * c.a);
    ctx.beginPath();
    ctx.moveTo(-0.76, -0.47);
    ctx.quadraticCurveTo(-0.5, -0.98, 0.62, -0.47);
    ctx.quadraticCurveTo(1.1, -0.18, 0.58, 0.47);
    ctx.quadraticCurveTo(0.25, 0.8, -0.76, 0.56);
    ctx.quadraticCurveTo(-1, 0.45, -0.76, -0.47);
    ctx.fillStyle = c.c; ctx.fill();
    ctx.restore();
  };
  const tick = (t: number) => {
    const dt = last ? Math.min(3, (t - last) / (1000 / 60)) : 1; last = t;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    crumbs = crumbs.filter((c) => c.a > 0 && c.y < innerHeight + 40);
    crumbs.forEach((c) => {
      c.a = Math.max(0, c.a - dt / (life * 60));
      c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
      c.vy += grav * c.k * dt; c.vx = Math.max(c.vx - (grav / 8) * dt, 0.6);
      blob(c);
    });
    if (crumbs.length) raf = requestAnimationFrame(tick);
    else { raf = 0; last = 0; }
  };
  const burst = (el: HTMLElement) => {
    if (RM) return;
    const b = el.getBoundingClientRect();
    const color = el.dataset.biteColor || o.color || getComputedStyle(el).backgroundColor || "#000";
    const pad = (b.width * 2) / 3, x = b.left + pad, y = b.top + b.height - pad, s = b.width;
    const min = s / 7, max = s / 4, k = Math.log(s / 48) + 1;
    for (let i = 0; i < per; i++) {
      crumbs.push({
        x: x + (i * min) / 2, y: y - (min * per) / 4 + (i * min) / 2, r: (Math.random() * (max - min) + min) / 2,
        vx: (Math.random() * 0.5 + 0.5) * 3 * (k / 2), vy: -(Math.random() * 0.5 + 0.5) * 4 * k,
        rot: Math.random() * Math.PI * 2, vr: (Math.random() * Math.PI * 2) / 60, a: 1, c: color, k,
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  };

  // event delegation, so elements rendered later (cart lines, new pages) bite too
  const sel = o.selector ?? "[data-bite]";
  const base = new WeakMap<HTMLElement, string>();
  const live = new Set<HTMLElement>();
  const find = (t: EventTarget | null) => {
    const el = t instanceof Element ? (t.closest(sel) as HTMLElement | null) : null;
    return el && root.contains(el) ? el : null;
  };
  const on = (el: HTMLElement) => {
    if (!base.has(el)) {
      base.set(el, el.style.transform);
      if (parseFloat(getComputedStyle(el).transitionDuration) === 0) el.style.transition = ease;
    }
    const rot = +(el.dataset.biteRotate ?? o.rotate ?? 15), sc = +(el.dataset.biteScale ?? o.scale ?? 1);
    el.style.setProperty("mask-image", mask); el.style.setProperty("-webkit-mask-image", mask);
    el.style.setProperty("mask-size", "100% 100%"); el.style.setProperty("-webkit-mask-size", "100% 100%");
    if (!RM) el.style.transform = `${base.get(el)} rotate(${rot}deg) scale(${sc})`.trim();
    live.add(el);
    burst(el);
  };
  const off = (el: HTMLElement) => {
    el.style.removeProperty("mask-image"); el.style.removeProperty("-webkit-mask-image");
    el.style.transform = base.get(el) ?? "";
    live.delete(el);
  };
  const over = (e: PointerEvent) => {
    if (!fine || e.pointerType !== "mouse") return;
    const el = find(e.target);
    if (el && !el.contains(e.relatedTarget as Node | null)) on(el);
  };
  const out = (e: PointerEvent) => {
    const el = find(e.target);
    if (el && !el.contains(e.relatedTarget as Node | null)) off(el);
  };
  const click = (e: MouseEvent) => { const el = find(e.target); if (el) burst(el); };
  root.addEventListener("pointerover", over);
  root.addEventListener("pointerout", out);
  root.addEventListener("click", click);
  const offs = [() => {
    root.removeEventListener("pointerover", over); root.removeEventListener("pointerout", out); root.removeEventListener("click", click);
    live.forEach(off);
  }];

  return () => {
    offs.forEach((f) => f());
    cancelAnimationFrame(raf);
    removeEventListener("resize", size);
    cv.remove();
  };
}
