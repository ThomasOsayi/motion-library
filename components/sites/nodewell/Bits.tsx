"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export const reducedMotion = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* a closed four-arc blob around (50,50) from four radii (top, right, bottom, left) */
const K = 0.5522847498;
export function blobPath(cx: number, cy: number, t: number, r: number, b: number, l: number) {
  return `M ${cx - l} ${cy} C ${cx - l} ${cy - K * t}, ${cx - K * l} ${cy - t}, ${cx} ${cy - t} C ${cx + K * r} ${cy - t}, ${cx + r} ${cy - K * t}, ${cx + r} ${cy} ` +
    `C ${cx + r} ${cy + K * b}, ${cx + K * r} ${cy + b}, ${cx} ${cy + b} C ${cx - K * l} ${cy + b}, ${cx - l} ${cy + K * b}, ${cx - l} ${cy} Z`;
}

/** The full stop after big words: a .18em dot that now and then swells into a wobbling blob and settles. */
export function DotBlob({ accent = false }: { accent?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  useEffect(() => {
    const s = svg.current, p = path.current;
    if (!s || !p || reducedMotion()) return;
    const st = { t: 32, r: 32, b: 32, l: 32, k: 1 };
    const draw = () => { p.setAttribute("d", blobPath(50, 50, st.t, st.r, st.b, st.l)); p.setAttribute("transform", `translate(50 50) scale(${st.k}) translate(-50 -50)`); };
    let call: gsap.core.Tween | null = null, tl: gsap.core.Timeline | null = null;
    const wob = () => {
      const j = () => 32 * (1 + (Math.random() - 0.5) * 0.7);
      tl = gsap.timeline({ onUpdate: draw })
        .to(st, { t: j(), r: j(), b: j(), l: j(), k: 1.4, duration: 1.5, ease: "sine.inOut" })
        .to(st, { t: 32, r: 32, b: 32, l: 32, k: 1, duration: 1.5, ease: "sine.inOut" });
      call = gsap.delayedCall(2.5 + 3 * Math.random(), wob);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!call) call = gsap.delayedCall(0.5 + 1.8 * Math.random(), wob); }
      else { call?.kill(); call = null; }
    });
    io.observe(s);
    return () => { io.disconnect(); call?.kill(); tl?.kill(); };
  }, []);
  return (
    <svg ref={svg} className={`nw-dot${accent ? " is-accent" : ""}`} viewBox="0 0 100 100" aria-hidden="true">
      <path ref={path} d={blobPath(50, 50, 32, 32, 32, 32)} />
    </svg>
  );
}

const POOL = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&+=<>/あかさたなはまやらわ가나다라마";
/** Scramble text: every glyph cycles random characters `cycles` times (cycleMs apart), resolving with a
 *  per-character stagger. Plays when it scrolls into view (once) or when `play` changes. */
export function Scramble({ text, cycles = 8, cycleMs = 50, stagger = 20, className, play }: { text: string; cycles?: number; cycleMs?: number; stagger?: number; className?: string; play?: number }) {
  const el = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const e = el.current;
    if (!e || reducedMotion()) return;
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { setN((v) => v + 1); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(e);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const e = el.current;
    if (!e || (!n && !play) || reducedMotion()) return;
    const chars = Array.from(text);
    const out = chars.map((c) => (c === " " ? " " : POOL[(Math.random() * POOL.length) | 0]));
    const timers: number[] = [];
    let raf = 0;
    const paint = () => { raf = 0; e.textContent = out.join(""); };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    chars.forEach((c, i) => {
      if (c === " ") return;
      for (let k = 0; k < cycles; k++) timers.push(window.setTimeout(() => { out[i] = POOL[(Math.random() * POOL.length) | 0]; queue(); }, i * stagger + k * cycleMs));
      timers.push(window.setTimeout(() => { out[i] = c; queue(); }, i * stagger + cycles * cycleMs));
    });
    queue();
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(raf); e.textContent = text; };
  }, [n, play, text, cycles, cycleMs, stagger]);
  return <span ref={el} className={className} aria-label={text}>{text}</span>;
}

/** Ambient dot cloud: a few thousand points on a slowly turning flattened sphere, depth sets their alpha. */
export function DotCloud({ count = 2600, className }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const pts: number[] = [];
    for (let i = 0; i < count; i++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = Math.cbrt(Math.random()) * (0.86 + Math.random() * 0.14);
      const s = Math.sqrt(1 - u * u);
      pts.push(r * s * Math.cos(th), r * u, r * s * Math.sin(th), 0.4 + Math.random() * 0.9);
    }
    let w = 0, h = 0, raf = 0, on = false, a = 0, last = 0;
    const size = () => { const pr = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * pr; c.height = h * pr; ctx.setTransform(pr, 0, 0, pr, 0, 0); };
    const draw = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      a += dt * 0.12;
      ctx.clearRect(0, 0, w, h);
      const ca = Math.cos(a), sa = Math.sin(a), rx = w * 0.36, ry = h * 0.42;
      for (let i = 0; i < pts.length; i += 4) {
        const x = pts[i] * ca + pts[i + 2] * sa, z = -pts[i] * sa + pts[i + 2] * ca, y = pts[i + 1];
        const f = (z + 1) / 2;
        ctx.fillStyle = `rgba(240,240,248,${(0.12 + 0.6 * f).toFixed(3)})`;
        const s = pts[i + 3] * (0.7 + 0.6 * f);
        ctx.fillRect(w / 2 + x * rx - s / 2, h / 2 + y * ry - s / 2, s, s);
      }
      if (on) raf = requestAnimationFrame(draw);
    };
    size();
    const ro = new ResizeObserver(() => { size(); if (!on) draw(performance.now()); });
    ro.observe(c);
    const still = reducedMotion();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on && !still) { on = true; last = 0; raf = requestAnimationFrame(draw); }
      else if (!e.isIntersecting) { on = false; cancelAnimationFrame(raf); }
    });
    io.observe(c);
    draw(0);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, [count]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

/** Live clock for a time zone, hh:mm, ticking every 15 s. */
export function Clock({ tz }: { tz: string }) {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return <span className="nw-clock">{t}</span>;
}
