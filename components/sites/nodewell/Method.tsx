"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { phaseRail } from "@/lib/patterns/phase-rail";
import { DotBlob, Scramble, blobPath, reducedMotion } from "./Bits";
import { PHASES, RAIL } from "./content";

/* "coaster" particle sweep across the intro: black dots stream along a rising wave from the left edge to the
   right one for 6.5 s each time the rail comes into view */
function Sweep({ run }: { run: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, ctx = c?.getContext("2d");
    if (!c || !ctx || !run) return;
    const pr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
    c.width = w * pr; c.height = h * pr; ctx.setTransform(pr, 0, 0, pr, 0, 0);
    const N = w < 768 ? 1200 : 2600;
    const P = Array.from({ length: N }, () => ({
      t0: Math.random() * 1.4, sp: 0.24 + Math.random() * 0.1, off: (Math.random() + Math.random() + Math.random() - 1.5) * 0.11,
      ph: Math.random() * 6.28, s: 1 + Math.random() * 1.8, wob: Math.random() * 0.03,
    }));
    let raf = 0;
    const t0 = performance.now();
    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#000";
      for (const p of P) {
        const u = (t - p.t0) * p.sp;
        if (u < 0 || u > 1.25) continue;
        // a coaster track: rises from bottom left, loops over the middle and leaves top right
        const x = -0.1 + u * 1.2;
        const base = 0.78 - 0.55 * u + 0.16 * Math.sin(u * 7 + 0.6);
        const y = base + p.off * (0.6 + 0.8 * Math.sin(u * 3.1)) + Math.sin(t * 3 + p.ph) * p.wob;
        const a = Math.min(1, u * 6) * Math.min(1, (1.25 - u) * 4);
        ctx.globalAlpha = a * 0.85;
        ctx.fillRect(x * w, y * h, p.s, p.s);
      }
      ctx.globalAlpha = 1;
      if (t < 6.5) raf = requestAnimationFrame(draw); else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [run]);
  return <canvas ref={ref} className="nw-sweep" aria-hidden="true" />;
}

const CX = [20, 195, 370, 545, 720];
const ring = (cx: number) => blobPath(cx, 50, 9, 9, 9, 9);

/* fixed progress strip: track segments between five dots that fill as the rail travels, a spark head, and
   each dot turning into its phase letter (with its label) once the phase is reached */
function Progress({ p, phase }: { p: number; phase: number }) {
  const dots = useRef<(SVGPathElement | null)[]>([]);
  const letters = useRef<(SVGTextElement | null)[]>([]);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const prev = useRef(-1);
  const phaseRef = useRef(phase);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    phaseRef.current = phase;
    const was = prev.current;
    PHASES.forEach((_, i) => {
      const on = i <= phase;
      if (on === i <= was) return;
      const d = dots.current[i], l = letters.current[i], lb = labels.current[i];
      gsap.to(d, { scale: on ? 0 : 1, svgOrigin: `${CX[i]} 50`, duration: 0.7, ease: "power3.inOut", overwrite: "auto" });
      gsap.to(l, { scale: on ? 1 : 0.2, opacity: on ? 1 : 0, svgOrigin: `${CX[i]} 50`, duration: 0.7, ease: "power3.inOut", overwrite: "auto" });
      gsap.to(lb, { autoAlpha: on ? 1 : 0, y: on ? 0 : 4, duration: 0.45, delay: on ? 0.22 : 0, ease: "power2.out", overwrite: "auto" });
    });
    prev.current = phase;
  }, [phase]);
  useEffect(() => {
    // idle wobble on dots not reached yet
    if (reducedMotion() || !box.current) return;
    let call: gsap.core.Tween | null = null;
    const go = () => {
      const left = PHASES.map((_, i) => i).filter((i) => i > phaseRef.current);
      if (left.length) {
        const i = left[(Math.random() * left.length) | 0], d = dots.current[i];
        if (d) {
          const st = { t: 9, r: 9, b: 9, l: 9, k: 1 }, j = () => 9 * (1 + (Math.random() - 0.5) * 0.7);
          const draw = () => { d.setAttribute("d", blobPath(CX[i], 50, st.t, st.r, st.b, st.l)); };
          gsap.timeline({ onUpdate: draw })
            .to(st, { t: j(), r: j(), b: j(), l: j(), duration: 1.3, ease: "sine.inOut" })
            .to(st, { t: 9, r: 9, b: 9, l: 9, duration: 1.3, ease: "sine.inOut" });
        }
      }
      call = gsap.delayedCall(2.5 + 3 * Math.random(), go);
    };
    call = gsap.delayedCall(1.5 + 1.5 * Math.random(), go);
    return () => { call?.kill(); };
  }, []);
  const w = Math.max(0, Math.min(1, (p - 0.15) / 0.1));
  const k = Math.max(0, Math.min(1, (p - 0.25) / 0.67));
  const head = CX[0] + k * (CX[4] - CX[0]);
  const segs = CX.slice(0, -1).map((x, i) => ({ x1: x + 19, x2: CX[i + 1] - 19 }));
  return (
    <div ref={box} className="nw-prog" style={{ opacity: w, transform: `translateX(-50%) translateY(${(1 - w) * 14}px)` }}>
      <svg viewBox="0 0 740 100" role="img" aria-label="Routine progress">
        {segs.map((s, i) => <rect key={`b${i}`} x={s.x1} y={49.25} width={s.x2 - s.x1} height={1.5} className="nw-prog__bg" />)}
        {segs.map((s, i) => <rect key={`f${i}`} x={s.x1} y={49.25} width={Math.max(0, Math.min(Math.max(head, s.x1), s.x2) - s.x1)} height={1.5} className="nw-prog__fill" />)}
        {k > 0.005 && k < 0.995 && (
          <g>
            <rect x={head - Math.min(26, head - CX[0])} y={48.25} width={Math.min(26, head - CX[0])} height={3.5} rx={1} fill="url(#nw-spark)" />
            <circle cx={head} cy={50} r={2.4} className="nw-prog__head" />
          </g>
        )}
        <defs>
          <linearGradient id="nw-spark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--pr-fg)" stopOpacity="0" /><stop offset="100%" stopColor="var(--pr-fg)" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {PHASES.map((ph, i) => (
          <g key={ph.n} className={i === 4 ? "is-accent" : ""}>
            <path ref={(e) => { dots.current[i] = e; }} d={ring(CX[i])} className="nw-prog__dot" />
            <text ref={(e) => { letters.current[i] = e; }} x={CX[i]} y={50} className="nw-prog__letter" textAnchor="middle" dominantBaseline="central" style={{ opacity: 0 }}>{ph.letter}</text>
          </g>
        ))}
      </svg>
      <div className="nw-prog__labels">
        {PHASES.map((ph, i) => (
          <span key={ph.n} ref={(e) => { labels.current[i] = e; }} className={i === 4 ? "is-accent" : ""} style={{ left: `${(CX[i] / 740) * 100}%`, opacity: 0, visibility: "hidden" }}>{ph.name.toLowerCase()}</span>
        ))}
      </div>
    </div>
  );
}

function Slide({ i }: { i: number }) {
  const ph = PHASES[i];
  const name = ph.name.charAt(0) + ph.name.slice(1).toLowerCase();
  return (
    <article data-pr="slide" className="nw-slide" aria-label={`${ph.n} · ${name}`}>
      <span className="nw-slide__ghost" aria-hidden="true">{ph.n}</span>
      <div className="nw-slide__body">
        <h3 className="nw-slide__name" style={{ fontSize: `clamp(38px, ${(102 / ph.name.length).toFixed(1)}vw, ${Math.round(934 / ph.name.length)}px)` }}>
          <span data-pr="name">{name}</span><DotBlob accent={i === 4} />
        </h3>
        <div className="nw-slide__rule" aria-hidden="true" />
        <p data-pr="tagline" className="nw-slide__tag">{ph.tagline}</p>
        <ul className="nw-slide__list">
          {ph.bullets.map((b) => <li key={b} data-pr="bullet"><i aria-hidden="true" /><span>{b}</span></li>)}
        </ul>
      </div>
    </article>
  );
}

export default function Method({ onLight }: { onLight?: (light: boolean) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [phase, setPhase] = useState(-1);
  const [sweep, setSweep] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const r = rail.current, w = wrap.current;
    if (!r || !w) return;
    if (reducedMotion()) { setStill(true); return; }
    let lastP = -1, lastPh = -2;
    const kill = phaseRail(r, {
      colorHost: w,
      onProgress: (pp, ph) => {
        if (Math.abs(pp - lastP) > 0.0015) { lastP = pp; setP(pp); }
        if (ph !== lastPh) { lastPh = ph; setPhase(ph); }
        onLight?.(pp < 0.72);
      },
    });
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setSweep((v) => v + 1);
    }, { threshold: 0.1 });
    io.observe(r);
    return () => { kill(); io.disconnect(); };
  }, [onLight]);

  if (still) {
    return (
      <div ref={wrap} className="nw-method is-still" id="routine">
        <div ref={rail} className="nw-rail nw-rail--still">
          <div className="nw-rail__head">
            <h2 className="nw-h-l">{RAIL.title}.</h2>
            <p>five steps, one routine</p>
          </div>
          <div className="nw-track nw-track--still">{PHASES.map((_, i) => <Slide key={i} i={i} />)}</div>
        </div>
      </div>
    );
  }
  return (
    <div ref={wrap} className="nw-method" id="routine">
      <div ref={rail} className="nw-rail" data-method-rail>
        {sweep > 0 && <Sweep run={sweep} key={sweep} />}
        <div data-pr="intro" className="nw-intro">
          <span className="nw-label">[ <Scramble text={RAIL.label} /> ]</span>
          <h2 className="nw-h-xl">{RAIL.title}<DotBlob /></h2>
          <p className="nw-intro__lead">{RAIL.lead}</p>
          <p className="nw-intro__list">{RAIL.list} · <span>{RAIL.last}</span></p>
        </div>
        <div data-pr="track" className="nw-track">{PHASES.map((_, i) => <Slide key={i} i={i} />)}</div>
        <Progress p={p} phase={phase} />
      </div>
    </div>
  );
}
