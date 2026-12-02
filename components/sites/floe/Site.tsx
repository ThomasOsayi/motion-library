"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { Engine as EngineT } from "./engine";
import Scramble from "./Scramble";
import { BRAND, GHOST, LINKS, MANIFESTO, PROJECTS } from "./content";

type UI = { section: number; copy: boolean; tags: boolean; carousel: boolean; ghost: boolean };
const TEX = ["snow_diff", "snow_nor", "snow_rough", "rock_diff", "rock_nor"];

function makeWind(ctx: AudioContext) {
  // brown noise through a wandering band-pass: a soft wind bed, generated, no audio files
  const len = ctx.sampleRate * 4;
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      d[i] = last * 3.2;
    }
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 420;
  bp.Q.value = 0.6;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 260;
  lfo.connect(lfoGain).connect(bp.frequency);
  const out = ctx.createGain();
  out.gain.value = 0;
  src.connect(bp).connect(out).connect(ctx.destination);
  src.start();
  lfo.start();
  return out;
}

export default function Site() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const engine = useRef<EngineT | null>(null);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [ui, setUi] = useState<UI>({ section: -1, copy: false, tags: false, carousel: false, ghost: false });
  const [sound, setSound] = useState(false);
  const [open, setOpen] = useState(-1);
  const [slide, setSlide] = useState(1);
  const audio = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const scroll = useRef({ target: 0, cur: 0 });
  const introT0 = useRef(Infinity);
  const openRef = useRef(-1);
  openRef.current = open;

  useEffect(() => {
    const el = canvas.current!;
    let disposed = false;
    let raf = 0;
    const params = new URLSearchParams(location.search);
    const startP = Number(params.get("p") || 0);
    const play = params.has("play");
    const skipIntro = params.has("p") || params.has("skip");
    scroll.current.target = scroll.current.cur = startP;

    const mgr = new THREE.LoadingManager();
    mgr.onProgress = (_u, n, total) => setLoaded(n / total);
    const loader = new THREE.TextureLoader(mgr);
    const tex: Record<string, THREE.Texture> = {};
    TEX.forEach((k) => {
      tex[k] = loader.load(`/floe/${k}.jpg`);
      if (k.endsWith("diff")) tex[k].colorSpace = THREE.SRGBColorSpace;
      tex[k].anisotropy = 4;
    });

    let last: UI = { section: -1, copy: false, tags: false, carousel: false, ghost: false };
    const labelEls = () => root.current?.querySelectorAll<HTMLElement>("[data-label]") ?? [];
    const tagLine = () => root.current?.querySelector<SVGPolylineElement>(".fl-tagline");

    mgr.onLoad = async () => {
      const { Engine } = await import("./engine");
      if (disposed) return;
      const e = new Engine(el, tex);
      engine.current = e;
      setLoaded(1);
      setTimeout(() => !disposed && e.warm(), 1200);
      setTimeout(() => {
        if (disposed) return;
        setReady(true);
        introT0.current = performance.now() - (skipIntro ? 9e3 : 0);
      }, 500);
      const frame = () => {
        const s = scroll.current;
        const intro = (performance.now() - introT0.current) / 1000;
        if (play && intro > 4) s.target += 0.0011;
        const lap = Math.floor(s.cur);
        s.cur += (s.target - s.cur) * 0.065;
        if (Math.abs(s.target - s.cur) < 1e-5) s.cur = s.target;
        // the film loops: past the mascot it wraps back to the igloo, which rebuilds
        if (Math.floor(s.cur) > lap) e.rebuild = 0;
        const p = s.cur - Math.floor(s.cur);
        e.update(p, Math.max(0, intro));
        // HUD bookkeeping: only touch React when a flag flips
        const next: UI = {
          section: e.section,
          copy: e.section === 0 && intro > 3.6 && p < 0.16 && e.rebuild > 0.9,
          tags: e.section === 0 && intro > 3.9 && p < 0.1,
          carousel: e.section === 3 && p > 0.915 && p < 0.955,
          ghost: e.section === 1 || (e.section === 3 && p > 0.9 && p < 0.96),
        };
        if (next.section !== last.section || next.copy !== last.copy || next.tags !== last.tags || next.carousel !== last.carousel || next.ghost !== last.ghost) {
          last = next;
          setUi(next);
        }
        const pts: string[] = [];
        root.current?.querySelectorAll<HTMLElement>(".fl-tag span").forEach((sp, k) => {
          const i = e.tagIdx[k];
          const txt = i === undefined ? "" : String(10 + ((i * 37) % 89));
          if (sp.textContent !== txt) sp.textContent = txt;
        });
        labelEls().forEach((node) => {
          const l = e.labels[node.dataset.label!];
          const on = !!l?.on;
          if (l) {
            node.style.transform = `translate3d(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px, 0)`;
            if (on && node.dataset.label!.startsWith("tag")) pts.push(`${l.x.toFixed(1)},${l.y.toFixed(1)}`);
          }
          if (node.dataset.on !== String(on)) node.dataset.on = String(on);
        });
        const tl = tagLine();
        if (tl) tl.setAttribute("points", pts.join(" "));
        if (audio.current) {
          const g = audio.current.gain.gain;
          g.setTargetAtTime(0.16 + e.white * 0.3, audio.current.ctx.currentTime, 0.2);
        }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    // virtual scroll: the page never scrolls, wheel / touch / keys drive progress
    const RANGE = 9000; // px of wheel travel for the whole film
    const can = () => performance.now() - introT0.current > 3600 && openRef.current < 0;
    const push = (dy: number) => {
      if (!can()) return;
      scroll.current.target = Math.max(Math.floor(scroll.current.cur), scroll.current.target + dy / RANGE);
    };
    const onWheel = (ev: WheelEvent) => {
      ev.preventDefault();
      push(ev.deltaMode === 1 ? ev.deltaY * 33 : ev.deltaY);
    };
    let ty = 0;
    const onTouchStart = (ev: TouchEvent) => (ty = ev.touches[0].clientY);
    const onTouchMove = (ev: TouchEvent) => {
      const y = ev.touches[0].clientY;
      push((ty - y) * 2.4);
      ty = y;
    };
    const onKey = (ev: KeyboardEvent) => {
      const map: Record<string, number> = { ArrowDown: 160, ArrowUp: -160, PageDown: 700, PageUp: -700, " ": 500, Home: -RANGE };
      if (ev.key === "Escape") setOpen(-1);
      if (map[ev.key] !== undefined) {
        ev.preventDefault();
        push(map[ev.key]);
      }
    };
    const onMove = (ev: PointerEvent) => {
      const e = engine.current;
      if (!e) return;
      e.pointer.set((ev.clientX / innerWidth) * 2 - 1, -(ev.clientY / innerHeight) * 2 + 1);
      e.pointerPx.set(ev.clientX, ev.clientY);
      e.pointerOn = true;
      el.style.cursor = e.pick(ev.clientX, ev.clientY) >= 0 ? "pointer" : "";
    };
    const onResize = () => engine.current?.resize();
    const onLeave = () => engine.current && (engine.current.pointerOn = false);
    document.documentElement.addEventListener("pointerleave", onLeave);
    addEventListener("blur", onLeave);
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("touchstart", onTouchStart, { passive: true });
    addEventListener("touchmove", onTouchMove, { passive: true });
    addEventListener("keydown", onKey);
    addEventListener("pointermove", onMove);
    addEventListener("resize", onResize);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      removeEventListener("wheel", onWheel);
      removeEventListener("touchstart", onTouchStart);
      removeEventListener("touchmove", onTouchMove);
      removeEventListener("keydown", onKey);
      removeEventListener("pointermove", onMove);
      removeEventListener("resize", onResize);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      removeEventListener("blur", onLeave);
      engine.current?.dispose();
      audio.current?.ctx.close();
    };
  }, []);

  const onCanvasClick = useCallback((ev: React.MouseEvent) => {
    const i = engine.current?.pick(ev.clientX, ev.clientY) ?? -1;
    if (i >= 0) setOpen(i);
  }, []);

  const toggleSound = () => {
    if (!audio.current) {
      const ctx = new AudioContext();
      audio.current = { ctx, gain: makeWind(ctx) };
    }
    const next = !sound;
    setSound(next);
    if (next) audio.current.ctx.resume();
    else audio.current.ctx.suspend();
  };

  const dots = 12;
  const filled = Math.round(loaded * dots);

  return (
    <div className="floe" ref={root} data-section={ui.section}>
      <canvas ref={canvas} className="fl-canvas" onClick={onCanvasClick} aria-label="Floe 3D scene" />

      <div className="fl-loader" data-done={ready}>
        <span>
          {"•".repeat(filled)}
          {"-".repeat(dots - filled)}
        </span>
      </div>

      <div className="fl-ghost" data-on={ui.ghost} aria-hidden="true">
        {GHOST.map((g, i) => (
          <span key={g} style={{ ["--i" as string]: i }}>
            <Scramble text={g} on={ui.ghost} delay={0.2 + i * 0.15} speed={0.6} />
          </span>
        ))}
      </div>

      <header className="fl-head" data-on={ready}>
        <a className="fl-logo" href="/" aria-label="Back to the Motion Library">
          {BRAND.toUpperCase()}
        </a>
        <div className="fl-copy" data-on={ui.copy}>
          <Scramble text="// Copyright © 2026" on={ui.copy} />
          <br />
          <br />
          <Scramble text={`${BRAND}, Inc.`} on={ui.copy} delay={0.15} />
          <br />
          <Scramble text="All Rights Reserved." on={ui.copy} delay={0.3} />
        </div>
      </header>

      <aside className="fl-manifesto" data-on={ui.copy}>
        <Scramble text="////// Manifesto" on={ui.copy} />
        <p>
          <Scramble text={MANIFESTO} on={ui.copy} delay={0.2} speed={2.2} />
        </p>
      </aside>
      <p className="fl-hint" data-on={ui.copy}>
        <Scramble text="Scroll down to" on={ui.copy} delay={0.4} />
        <br />
        <Scramble text="discover." on={ui.copy} delay={0.5} />
      </p>

      <svg className="fl-svg" aria-hidden="true">
        <polyline className="fl-tagline" data-on={ui.tags} points="" />
      </svg>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="fl-tag" data-label={`tag${i}`}>
          <span />
        </div>
      ))}

      {PROJECTS.map((pr, i) => (
        <div key={pr.name} className="fl-crys" data-label={`c${i}`} data-side={i % 2 ? "l" : "r"}>
          <i className="ln ln-a" />
          <div className="top">
            <Scramble text={pr.name.toUpperCase()} on={ui.section === 1} delay={0.1} />
            <small>
              <Scramble text={pr.code} on={ui.section === 1} delay={0.25} />
            </small>
          </div>
          <div className="bot">
            <span>◆ {pr.date}</span>
            <button type="button" onClick={() => setOpen(i)}>
              Click to explore
            </button>
          </div>
        </div>
      ))}

      <nav className="fl-carousel" data-on={ui.carousel} aria-label="Links">
        <button type="button" className="arr" aria-label="Previous" onClick={() => setSlide((s) => (s + LINKS.length - 1) % LINKS.length)}>
          <i />
        </button>
        <div className="track">
          {LINKS.map((l, i) => {
            const off = ((i - slide + LINKS.length + 2) % LINKS.length) - 2;
            return (
              <a key={l.label} href={l.href} className="item" data-off={off} style={{ ["--o" as string]: off }} tabIndex={off === 0 ? 0 : -1}>
                <Scramble text={l.label} on={ui.carousel && off === 0} speed={1.6} />
                {off !== 0 && <span className="dim">{l.label}</span>}
              </a>
            );
          })}
          <span className="br" aria-hidden="true" />
        </div>
        <button type="button" className="arr r" aria-label="Next" onClick={() => setSlide((s) => (s + 1) % LINKS.length)}>
          <i />
        </button>
      </nav>

      <button type="button" className="fl-sound" data-on={ready} onClick={toggleSound} aria-pressed={sound}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor" />
          {sound ? <path d="M11 5.5c1 .8 1 4.2 0 5M12.8 4c1.8 1.6 1.8 6.4 0 8" stroke="currentColor" fill="none" strokeWidth="1.2" /> : <path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" strokeWidth="1.2" />}
        </svg>
        Sound: {sound ? "On" : "Off"}
      </button>

      <div className="fl-modal" data-on={open >= 0} onClick={() => setOpen(-1)}>
        {open >= 0 && (
          <article onClick={(e) => e.stopPropagation()}>
            <header>
              <span>◆ {PROJECTS[open].date}</span>
              <span>{PROJECTS[open].code}</span>
            </header>
            <h2>
              <Scramble text={PROJECTS[open].name} on speed={1.4} />
            </h2>
            <p className="kind">{PROJECTS[open].kind}</p>
            <p>{PROJECTS[open].body}</p>
            <button type="button" onClick={() => setOpen(-1)}>
              [ Close ]
            </button>
          </article>
        )}
      </div>
    </div>
  );
}
