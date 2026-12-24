/* Pattern: cursor-carousel (see PATTERNS.md). Needs gsap (+ CustomEase, bundled with gsap).
   A full-bleed photo slider drawn on one 2D canvas. A square preview of the NEXT photo rides the pointer
   (lerp .25 per tick) and only grows in while it fits fully inside the stage (hover scale lerp .2), so it
   pops in from a 64px point as you enter and collapses as you leave. A click grows that preview rect to the
   full frame (1s, cubic-bezier(.4,.4,0,1)) and it becomes the new background; the preview of the one after
   re-grows from nothing (.8s, .2s delay). Below `mobileBelow` the preview parks at the right edge, 80x96,
   and a tap advances. A small black "next" label can trail the pointer with a clip-path wipe.

   const kill = cursorCarousel(section, { images: ["/a.jpg", "/b.jpg"], label: labelEl, onIndex: (i) => {} });
*/

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

type Img = HTMLImageElement;
type Rect = { x: number; y: number; w: number; h: number };
export type CursorCarouselOpts = {
  images: string[];
  /** optional element shown as the cursor label ("next"); it gets position: fixed and is moved here */
  label?: HTMLElement | null;
  onIndex?: (i: number) => void;
  thumb?: number; // desktop preview size (px), default 214
  mobileBelow?: number; // default 1024
  reduced?: boolean;
};

function drawCover(ctx: CanvasRenderingContext2D, img: Img, x: number, y: number, w: number, h: number) {
  if (!img.naturalWidth || w <= 0 || h <= 0) return;
  const ir = img.naturalWidth / img.naturalHeight, r = w / h;
  let sw, sh, sx, sy;
  if (ir > r) { sh = img.naturalHeight; sw = sh * r; sx = (img.naturalWidth - sw) / 2; sy = 0; }
  else { sw = img.naturalWidth; sh = sw / r; sx = 0; sy = (img.naturalHeight - sh) / 2; }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

export function cursorCarousel(stage: HTMLElement, o: CursorCarouselOpts) {
  const ease = CustomEase.create("cursorCarousel", "0.4, 0.4, 0, 1");
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  stage.prepend(canvas);
  const ctx = canvas.getContext("2d")!;
  const imgs: Img[] = o.images.map((src) => { const i = new Image(); i.decoding = "async"; i.src = src; return i; });
  const below = o.mobileBelow ?? 1024;
  const s = {
    index: 0, vw: 0, vh: 0, bg: imgs[0] as Img, thumb: imgs[1 % imgs.length] as Img,
    trans: [] as { img: Img; r: Rect }[],
    pos: null as null | { x: number; y: number }, raw: null as null | { x: number; y: number },
    bw: o.thumb ?? 214, bh: o.thumb ?? 214, scale: 1, hover: 0, mobile: false, over: false,
  };
  let grow: gsap.core.Tween | null = null;

  const draw = () => {
    ctx.clearRect(0, 0, s.vw, s.vh);
    drawCover(ctx, s.bg, 0, 0, s.vw, s.vh);
    for (const t of s.trans) drawCover(ctx, t.img, t.r.x, t.r.y, t.r.w, t.r.h);
    if (s.pos) {
      const w = s.bw * s.scale * s.hover, h = s.bh * s.scale * s.hover;
      if (w > 0.5 && h > 0.5) {
        const l = 1 - s.hover; // collapse towards a 64px point as it leaves
        drawCover(ctx, s.thumb, s.pos.x + s.bw / 2 - (s.bw - 64) * 0.5 * l - w / 2, s.pos.y + s.bh / 2 - (s.bh - 64) * 0.5 * l - h / 2, w, h);
      }
    }
  };

  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    s.vw = stage.offsetWidth; s.vh = stage.offsetHeight;
    canvas.width = s.vw * dpr; canvas.height = s.vh * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    s.mobile = innerWidth < below;
    if (s.mobile) { s.bw = 80; s.bh = 96; s.pos = { x: s.vw - 100, y: s.vh / 2 - 48 }; s.hover = 1; }
    else { s.bw = s.bh = o.thumb ?? 214; }
    draw();
  };

  const tick = () => {
    if (!s.mobile && s.raw) {
      if (s.pos) { s.pos.x += (s.raw.x - s.pos.x) * 0.25; s.pos.y += (s.raw.y - s.pos.y) * 0.25; }
      else s.pos = { ...s.raw };
      const p = s.pos;
      const inside = s.over && p.x >= 0 && p.x + s.bw <= s.vw && p.y >= 0 && p.y + s.bh <= s.vh;
      s.hover += ((inside ? 1 : 0) - s.hover) * 0.2;
    }
    draw();
  };

  const next = () => {
    const ni = (s.index + 1) % imgs.length;
    const img = imgs[ni];
    if (grow) { grow.kill(); grow = null; }
    const p = s.pos ?? { x: s.vw / 2 - s.bw / 2, y: s.vh / 2 - s.bh / 2 };
    const w = s.bw * s.scale * (o.reduced ? 1 : s.hover), h = s.bh * s.scale * (o.reduced ? 1 : s.hover);
    const r: Rect = { x: p.x + s.bw / 2 - w / 2, y: p.y + s.bh / 2 - h / 2, w, h };
    const t = { img, r };
    s.index = ni;
    s.thumb = imgs[(ni + 1) % imgs.length];
    s.scale = 0;
    o.onIndex?.(ni);
    if (o.reduced) { s.bg = img; s.scale = 1; draw(); return; }
    s.trans.push(t);
    gsap.to(r, { x: 0, y: 0, w: s.vw, h: s.vh, duration: 1, ease, onComplete: () => { s.bg = img; s.trans = s.trans.filter((x) => x !== t); } });
    grow = gsap.to(s, { scale: 1, duration: 0.8, delay: 0.2, ease, onComplete: () => { grow = null; } });
  };

  // label: wipes in with clip-path over the stage, slides to the other side of the pointer near the edges
  const label = o.label;
  const lab = { x: 0, y: 0, ox: 0, oy: 0, shown: false };
  if (label) {
    label.style.cssText += ";position:fixed;left:0;top:0;pointer-events:none;z-index:60";
    (label.firstElementChild as HTMLElement | null)?.style.setProperty("clip-path", "inset(0 100% 0 0)");
  }
  const showLabel = (v: boolean) => {
    if (!label || lab.shown === v) return; lab.shown = v;
    gsap.to(label.firstElementChild, { clipPath: v ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)", duration: 0.3, ease: "expo.out" });
  };
  const labelTick = () => {
    if (!label || !lab.shown) return;
    const r = label.getBoundingClientRect();
    lab.ox += ((innerWidth - r.width - 20 < lab.x ? r.width : 0) - lab.ox) * 0.07;
    lab.oy += ((innerHeight - r.height - 20 < lab.y ? r.height : 0) - lab.oy) * 0.07;
    label.style.transform = `translate3d(${lab.x - lab.ox}px, ${lab.y - lab.oy}px, 0)`;
  };

  const move = (e: PointerEvent) => {
    lab.x = e.clientX; lab.y = e.clientY;
    if (s.mobile) return;
    const r = stage.getBoundingClientRect();
    s.raw = { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const enter = () => { s.over = true; if (!s.mobile) showLabel(true); };
  const leave = () => { s.over = false; showLabel(false); };

  resize();
  imgs.forEach((i) => { i.onload = draw; });
  const ro = new ResizeObserver(resize); ro.observe(stage);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerenter", enter);
  stage.addEventListener("pointerleave", leave);
  stage.addEventListener("click", next);
  // only tick while the stage is on screen
  let on = false;
  const loop = () => { tick(); labelTick(); };
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; gsap.ticker.add(loop); }
    else if (!e.isIntersecting && on) { on = false; gsap.ticker.remove(loop); showLabel(false); }
  });
  io.observe(stage);
  return () => {
    io.disconnect(); ro.disconnect(); gsap.ticker.remove(loop); grow?.kill();
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerenter", enter);
    stage.removeEventListener("pointerleave", leave);
    stage.removeEventListener("click", next);
    canvas.remove();
  };
}
