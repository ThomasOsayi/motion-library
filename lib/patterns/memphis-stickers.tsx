"use client";

// memphis-stickers: an original set of 80s / 90s Memphis sticker shapes drawn as SVG (half ring, confetti ball, ring,
// lightning bolt, gradient pennant triangle, four point sparkle, half disc, zigzag, twin bars) with a hard offset
// shadow, plus the motion that makes them feel alive, after decathlonyestalgia.com:
//  - spin: "rounded" stickers turn continuously while in view at speed * .2 deg per 60fps frame, random start angle
//    and direction (data-spin="speed");
//  - parallax: any wrapper with data-par='{"y":"200%"}|{"y":"-200%"}' is scrubbed from the first to the second set of
//    gsap vars as its scope (closest [data-par-scope] or the parent section) crosses the screen (top bottom to bottom
//    top, data-par-start / data-par-end override), linear, no smoothing;
//  - flyIn: a hero set flies in from beyond the screen edge on the line from the screen centre through each sticker,
//    random -180..180deg turn, elastic.out(.6,.7) over 2s, random stagger .1s.
// Usage: <div className="x" data-par='..|..'><div data-spin="3"><Sticker kind="arc" color="#eaa0cd" /></div></div>
// then `const stop = stickerField(root, { reduced })` in an effect.

import { useId, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type StickerKind = "arc" | "ball" | "ring" | "bolt" | "tri" | "spark" | "half" | "zig" | "bars";

type StickerProps = {
  kind: StickerKind;
  color?: string;
  /** second colour: gradient end for tri, second bar for bars */
  color2?: string;
  /** confetti dashes inside arc / ball / ring (default true) */
  confetti?: boolean;
  shadow?: string;
  ink?: string;
  /** shadow offset in viewBox units (the box is 100 wide) */
  offset?: [number, number];
  className?: string;
  style?: CSSProperties;
};

const SHAPES: Record<StickerKind, { vb: string; d: string; fillable: boolean }> = {
  arc: { vb: "0 0 100 56", d: "M4 6 A46 46 0 0 0 96 6 L74 6 A24 24 0 0 1 26 6 Z", fillable: true },
  ball: { vb: "0 0 100 100", d: "M50 6 A44 44 0 1 1 49.99 6 Z", fillable: true },
  ring: { vb: "0 0 100 100", d: "M50 6 A44 44 0 1 1 49.99 6 Z M50 30 A20 20 0 1 0 50.01 30 Z", fillable: true },
  bolt: { vb: "0 0 100 100", d: "M40 4 L78 30 L58 36 L86 62 L66 66 L96 96 L30 64 L50 60 L18 38 L38 32 L6 10 Z", fillable: false },
  tri: { vb: "0 0 100 100", d: "M10 8 L92 30 L22 94 Z", fillable: false },
  spark: { vb: "0 0 100 100", d: "M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2 Z", fillable: false },
  half: { vb: "0 0 100 56", d: "M4 6 A46 46 0 0 0 96 6 Z", fillable: false },
  zig: { vb: "0 0 100 60", d: "M2 30 L18 14 L34 30 L50 14 L66 30 L82 14 L98 30 L98 46 L82 30 L66 46 L50 30 L34 46 L18 30 L2 46 Z", fillable: false },
  bars: { vb: "0 0 100 100", d: "M8 28 L28 8 L92 72 L72 92 Z", fillable: false },
};

export function Sticker({ kind, color = "#eaa0cd", color2, confetti = true, shadow = "#000", ink = "#000", offset = [-4, 6], className, style }: StickerProps) {
  const id = useId().replace(/:/g, "");
  const s = SHAPES[kind];
  const [ox, oy] = offset;
  const pat = `${id}p`;
  const grad = `${id}g`;
  const fill = kind === "tri" ? `url(#${grad})` : s.fillable && confetti ? `url(#${pat})` : color;
  const [, , vw, vh] = s.vb.split(" ").map(Number);
  const pad = 8;
  const vb = `${-pad} ${-pad} ${vw + pad * 2} ${vh + pad * 2}`;
  return (
    <svg viewBox={vb} className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        {s.fillable && confetti && (
          <pattern id={pat} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
            <rect width="18" height="18" fill={color} />
            <path d="M2 3 L8 5 M12 2 L13 9 M4 12 L6 17 M11 13 L17 12" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
          </pattern>
        )}
        {kind === "tri" && (
          <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={color} />
            <stop offset="1" stopColor={color2 || "#f09341"} />
          </linearGradient>
        )}
      </defs>
      {kind !== "spark" && <path d={s.d} transform={`translate(${ox} ${oy})`} fill={shadow} fillRule="evenodd" />}
      {kind === "bars" ? (
        <>
          <path d={s.d} transform={`translate(${ox} ${oy}) translate(14 -14)`} fill={shadow} />
          <path d={s.d} fill={color} stroke={ink} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path d={s.d} transform="translate(14 -14)" fill={color2 || "#00966e"} stroke={ink} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </>
      ) : (
        <path d={s.d} fill={kind === "spark" ? color : fill} fillRule="evenodd" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}

type FieldOpts = { reduced?: boolean; spinScale?: number };

/** Wire spin (data-spin) and scroll parallax (data-par) for every sticker under root. Returns a cleanup. */
export function stickerField(root: HTMLElement, { reduced = false, spinScale = 0.2 }: FieldOpts = {}) {
  const cleanups: (() => void)[] = [];
  const ctx = gsap.context(() => {
    // parallax wrappers
    root.querySelectorAll<HTMLElement>("[data-par]").forEach((el) => {
      if (reduced) return;
      const [a, b] = (el.dataset.par || "").split("|");
      if (!a || !b) return;
      const scope = (el.closest("[data-par-scope]") as HTMLElement) || (el.closest("section") as HTMLElement) || el.parentElement!;
      gsap.fromTo(el, JSON.parse(a), {
        ...JSON.parse(b), ease: "none",
        scrollTrigger: { trigger: scope, start: el.dataset.parStart || "top bottom", end: el.dataset.parEnd || "bottom top", scrub: true },
      });
    });
  }, root);
  cleanups.push(() => ctx.revert());

  // spinning stickers, only while on screen
  const spinners = Array.from(root.querySelectorAll<HTMLElement>("[data-spin]"));
  if (!reduced && spinners.length) {
    const live = new Set<HTMLElement>();
    const state = new Map<HTMLElement, { rot: number; dir: number; speed: number; set: (v: number) => void }>();
    spinners.forEach((el) => {
      const sp = parseFloat(el.dataset.spin || "1");
      state.set(el, { rot: Math.random() * 360, dir: Math.random() < 0.5 ? -1 : 1, speed: (isNaN(sp) ? 1 : sp) * spinScale, set: gsap.quickSetter(el, "rotation", "deg") as (v: number) => void });
      state.get(el)!.set(state.get(el)!.rot);
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? live.add(e.target as HTMLElement) : live.delete(e.target as HTMLElement))), { rootMargin: "100px 0px" });
    spinners.forEach((el) => io.observe(el));
    const tick = (_t: number, dt: number) => {
      const f = dt / 16.6667;
      live.forEach((el) => { const s = state.get(el)!; s.rot += s.speed * s.dir * f; s.set(s.rot); });
    };
    gsap.ticker.add(tick);
    cleanups.push(() => { gsap.ticker.remove(tick); io.disconnect(); });
  }
  return () => cleanups.forEach((c) => c());
}

/** Fly stickers in from beyond the screen edge (hero intro). Pass the inner elements (not the parallax wrappers). */
export function stickerFlyIn(els: HTMLElement[], { delay = 1, duration = 2, reduced = false } = {}) {
  if (reduced || !els.length) return gsap.timeline();
  const cx = innerWidth / 2, cy = innerHeight / 2;
  els.forEach((el) => {
    const r = (el.parentElement || el).getBoundingClientRect();
    const a = Math.atan2(r.top + r.height / 2 - cy, r.left + r.width / 2 - cx);
    gsap.set(el, { x: Math.cos(a) * innerWidth, y: Math.sin(a) * innerHeight, rotate: -180 + Math.random() * 360, opacity: 1 });
  });
  return gsap.timeline().to(els, { x: 0, y: 0, rotate: 0, duration, delay, ease: "elastic.out(0.6,0.7)", stagger: { from: "random", each: 0.1 } });
}
