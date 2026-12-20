"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { scrollVars, scrollToEl } from "@/lib/patterns/scroll-vars";
import { PhotoTiles, photoTilesCss, DEFAULT_TILE_TIMING } from "@/lib/patterns/photo-tiles";
import {
  Logo, Stroke, Tape, Chev, Play, ChipRise, ChipBolt, IcoCharge, IcoClock, IcoWeather, IcoDollar,
  CellPic, HouseIco, BoltIco, DollarIco, TowerIco, Rule, Strip, Stars, CellDrawing, HouseDay, HouseNight, Neighbourhood,
} from "./art";
import { NAV, STRESS, BP, HOW, SAY, SAY_POS, SPECS, FAQ, FOOT, PRESS, UTILITIES } from "./content";

const v = (o: Record<string, string | number>) => o as CSSProperties;

// Runway timeline (progress units over the 620svh opening), from the reference's film constants.
const T = {
  wd: 0.0339, strokeWd: 0.0542, softA: 0.0339, softD: 0.0542, chromeA: 0.0542, chromeD: 0.0474, heroA: 0.0881, heroD: 0.0542,
  scaleD: 0.1423, stressOutA: 0.5524, stressOutASm: 0.535, stressOutD: 0.0581, heroOut: 0.1355, heroBack: 0.1152,
  wordStart: 0.0881, wordStagger: 0.0149, chips: [0.3184, 0.3319],
};
const CHAPTERS = [
  { dark: [0, 1] as [number, number] }, {}, { dark: [0.55, 1] as [number, number] },
  { sel: ".al-meet" }, { sel: ".al-bp" }, { sel: ".al-wit", dark: [0.34, 0.8] as [number, number] }, { sel: ".al-how" },
  { sel: ".al-fact", dark: [0.17, 0.45] as [number, number] }, { sel: ".al-crew" }, { sel: ".al-pricing" },
  { sel: ".al-say", dark: [0, 1] as [number, number] }, { sel: ".al-specs" }, { sel: ".al-faq" }, { sel: ".al-nf", dark: [0, 1] as [number, number] },
];
// Guided tour beats for "Learn more" (selector, progress inside it, dwell ms, speed in screens per second).
const TOUR: { sel?: string; p: number; dwell: number; speed?: number }[] = [
  { p: 0.3184, dwell: 1100, speed: 0.5 }, { p: 1, dwell: 1500, speed: 0.5 }, { sel: ".al-meet", p: 0.88, dwell: 1800, speed: 0.5 },
  { sel: ".al-bp", p: 0.125, dwell: 900, speed: 0.5 }, { sel: ".al-bp", p: 0.375, dwell: 900, speed: 0.45 }, { sel: ".al-bp", p: 0.625, dwell: 900, speed: 0.45 },
  { sel: ".al-bp", p: 0.875, dwell: 1000, speed: 0.45 }, { sel: ".al-wit-catch", p: 0.5, dwell: 900 }, { sel: ".al-wit-catch", p: 0.93, dwell: 1300, speed: 0.4 },
  { sel: ".al-how", p: 0.06, dwell: 500 }, { sel: ".al-how", p: 0.98, dwell: 1400, speed: 0.34 }, { sel: ".al-fact", p: 0.5, dwell: 1600, speed: 0.5 },
  { sel: ".al-crew", p: 0.5, dwell: 1000 }, { sel: ".al-pricing", p: 0.5, dwell: 1200 }, { sel: ".al-say", p: 0.45, dwell: 2600, speed: 0.5 },
  { sel: ".al-specs", p: 0.3, dwell: 1100 }, { sel: ".al-faq", p: 0.3, dwell: 1100 }, { sel: ".al-nf", p: 1, dwell: 0, speed: 0.4 },
];

const MEET_WORDS: (string | { ico: string })[] = [
  "that", "automatically", "powers", "your", "home", { ico: "house" }, "when", "the", "lights", "go", "out", { ico: "bolt" },
  ",", "and", "saves", "you", "money", { ico: "dollar" }, ",", "all", "while", "steadying", "our", "grid", { ico: "tower" }, ".",
];

export default function Site() {
  const root = useRef<HTMLElement>(null);
  const [seasons, setSeasons] = useState(false);
  const [menu, setMenu] = useState<number | null>(null);
  const [sheet, setSheet] = useState(false);
  const [film, setFilm] = useState({ playing: true, shot: 0, t: 0 });
  const [util, setUtil] = useState("");
  const [utilOpen, setUtilOpen] = useState(false);
  const tourRef = useRef<() => void>(() => {});

  useEffect(() => {
    const el = root.current!;
    const kill = scrollVars(el, {
      runway: el.querySelector<HTMLElement>(".al-runway"), heroOutAt: T.heroOut, heroBackAt: T.heroBack,
      rail: el.querySelector<HTMLElement>(".al-rail"), chapters: CHAPTERS, runwayEdges: [0, T.heroOut, T.stressOutA, 1],
    });
    // soft scroll-snap through the four feature steps on desktop fine pointers
    const bp = el.querySelector<HTMLElement>(".al-bp")!;
    const snapOff = matchMedia("(max-width: 767.9px), (max-height: 720px), (pointer: coarse)");
    let touring = false;
    const snap = () => {
      if (!el.classList.contains("x")) return;
      const top = bp.getBoundingClientRect().top + scrollY;
      const a = top - innerHeight - 2, b = top + bp.offsetHeight - innerHeight + 2;
      const on = !snapOff.matches && !touring && scrollY >= a && scrollY <= b;
      document.documentElement.classList.toggle("al-snap", on);
    };
    addEventListener("scroll", snap, { passive: true });

    // guided tour
    let raf = 0, alive = true;
    const target = (b: (typeof TOUR)[number]) => {
      const vh = innerHeight;
      if (!b.sel) {
        const r = el.querySelector<HTMLElement>(".al-runway")!;
        const t = r.getBoundingClientRect().top + scrollY;
        return t + b.p * (r.offsetHeight - vh);
      }
      const s = el.querySelector<HTMLElement>(b.sel);
      if (!s) return null;
      const t = s.getBoundingClientRect().top + scrollY, h = s.offsetHeight - vh;
      return Math.max(0, Math.min(h > 0 ? t + b.p * h : t + h / 2, document.documentElement.scrollHeight - vh));
    };
    const stop = () => {
      touring = false; cancelAnimationFrame(raf);
      ["wheel", "touchstart", "pointerdown", "keydown"].forEach((t) => removeEventListener(t, stop));
    };
    const start = () => {
      if (!el.classList.contains("x") || touring) return;
      touring = true; snap();
      let i = 0; while (i < TOUR.length && (target(TOUR[i]) ?? 0) <= scrollY + 4) i++;
      let leg: { from: number; to: number; t0: number; dur: number } | null = null, holdUntil = 0;
      const next = (now: number) => {
        if (i >= TOUR.length) return stop();
        const b = TOUR[i++], to = target(b);
        if (to == null) return next(now);
        const d = Math.abs(to - scrollY), sp = (b.speed ?? 0.55) * innerHeight;
        leg = { from: scrollY, to, t0: now, dur: Math.min(9000, Math.max(650, (d / sp) * 1000)) };
        holdUntil = b.dwell;
      };
      const tick = (now: number) => {
        if (!alive || !touring) return;
        if (!leg) next(now);
        if (leg) {
          const k = Math.min(1, (now - leg.t0) / leg.dur);
          scrollTo({ top: leg.from + (leg.to - leg.from) * (0.5 - 0.5 * Math.cos(Math.PI * k)), behavior: "instant" as ScrollBehavior });
          if (k >= 1) { const dwell = holdUntil; leg = null; if (dwell) { const t = now + dwell; const wait = (n: number) => { if (!touring) return; if (n < t) raf = requestAnimationFrame(wait); else raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(wait); return; } }
        }
        if (touring) raf = requestAnimationFrame(tick);
      };
      setTimeout(() => ["wheel", "touchstart", "pointerdown", "keydown"].forEach((t) => addEventListener(t, stop, { passive: true })), 50);
      raf = requestAnimationFrame(tick);
    };
    tourRef.current = start;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "p" && !e.metaKey && !e.ctrlKey && !/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName)) start();
    };
    addEventListener("keydown", onKey);
    const closeMenu = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest(".al-nav")) setMenu(null); };
    addEventListener("pointerdown", closeMenu);
    return () => {
      alive = false; stop(); kill();
      removeEventListener("scroll", snap); removeEventListener("keydown", onKey); removeEventListener("pointerdown", closeMenu);
      document.documentElement.classList.remove("al-snap");
    };
  }, []);

  // factory film: three stills crossfade on a 12s loop with a progress ring
  useEffect(() => {
    if (!film.playing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setFilm((f) => {
      const t = f.t + 0.1;
      if (t >= 12) return { ...f, t: 0, shot: 0 };
      return { ...f, t, shot: Math.min(2, Math.floor(t / 4)) };
    }), 100);
    return () => clearInterval(id);
  }, [film.playing]);

  const learn = (e: React.MouseEvent) => {
    if (!root.current?.classList.contains("x")) return;
    e.preventDefault(); tourRef.current();
  };
  const goto = (sel: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToEl(root.current!.querySelector(sel)); };

  const runwayVars = v({
    "--wd": T.wd, "--stroke-wd": T.strokeWd, "--soft-a": T.softA, "--soft-d": T.softD, "--chrome-a": T.chromeA, "--chrome-d": T.chromeD,
    "--hero-a": T.heroA, "--hero-d": T.heroD, "--scale-d": T.scaleD, "--stress-out-a": T.stressOutA, "--stress-out-a-sm": T.stressOutASm, "--stress-out-d": T.stressOutD,
  });
  let meetIdx = 0;

  return (
    <main ref={root} className="ampleaf" style={runwayVars}>
      <div className="al-dots" aria-hidden="true" />
      <div className="al-grain" aria-hidden="true" />

      {/* chapter rail */}
      <div className="al-rail" aria-hidden="true" style={v({ "--rail-exit": CHAPTERS.length - 0.9 })}>
        {CHAPTERS.map((_, i) => <span key={i} className="al-rail-slot" style={v({ "--i": i })}><span className="al-rail-pill" /></span>)}
      </div>

      {/* nav */}
      <header className={`al-nav ${menu !== null ? "is-open" : ""}`}>
        <div className="al-nav-bar">
          <a href="#" className="al-nav-logo" aria-label="Ampleaf Power home" onClick={goto(".al-runway")}><Logo /></a>
          <ul className="al-nav-links">
            {NAV.map((n, i) => (
              <li key={n.label}>
                {n.cols ? (
                  <button className={`al-nav-link ${menu === i ? "on" : ""}`} aria-expanded={menu === i} onClick={() => setMenu(menu === i ? null : i)}>
                    {n.label}<Chev className="al-nav-chev" />
                  </button>
                ) : <a className="al-nav-link" href="#">{n.label}</a>}
              </li>
            ))}
          </ul>
          <div className="al-nav-cta">
            <a className="al-btn al-btn-ghost al-btn-sm" href="#">Sign in</a>
            <a className="al-btn al-btn-sm" href="#" onClick={goto(".al-pricing")}>Get the Cell</a>
          </div>
          <button className="al-burger" aria-label="Menu" aria-expanded={sheet} onClick={() => setSheet(!sheet)}><span /><span /><span /></button>
        </div>
        {NAV.map((n, i) => n.cols && (
          <div key={n.label} className={`al-mega ${menu === i ? "on" : ""}`} aria-hidden={menu !== i}>
            {n.cols.map((c) => (
              <div key={c.head} className="al-mega-col">
                <p className="al-eyebrow">{c.head}</p>
                <ul>{c.rows.map(([t, d]) => <li key={t}><a href="#" tabIndex={menu === i ? 0 : -1}><strong>{t}</strong><span>{d}</span></a></li>)}</ul>
              </div>
            ))}
          </div>
        ))}
        <div className={`al-sheet ${sheet ? "on" : ""}`}>
          {NAV.map((n) => (
            <details key={n.label} className="al-sheet-row">
              <summary>{n.label}{n.cols && <Chev />}</summary>
              {n.cols?.map((c) => <ul key={c.head}>{c.rows.map(([t]) => <li key={t}><a href="#">{t}</a></li>)}</ul>)}
            </details>
          ))}
          <div className="al-sheet-cta"><a className="al-btn al-btn-ghost" href="#">Sign in</a><a className="al-btn" href="#">Get the Cell</a></div>
        </div>
      </header>

      {/* runway: hero, stress statement, photo tiles */}
      <section className="al-runway">
        <div className="al-frame" data-screen>
          <div className={`al-stage al-stage-hero ${seasons ? "seasons" : ""}`}>
            <div className="al-hero-media">
              <picture><source media="(max-width: 767px)" srcSet="/ampleaf/hero-m.jpg" /><img className="al-hero-poster" src="/ampleaf/hero.jpg" alt="A family home with a garden and solar panels in the afternoon sun" /></picture>
              <img className="al-hero-winter" src="/ampleaf/winter-hero.jpg" alt="" />
              <img className="al-hero-soft" src="/ampleaf/hero-soft.jpg" alt="" />
            </div>
            <div className="al-hero-scrim" />
            <div className="al-hero-content">
              <button className="al-hero-tape" onClick={() => setSeasons(!seasons)} aria-pressed={seasons} aria-label="Show the Cell in every season"><Tape word="Meet" /></button>
              <div className="al-hero-mask"><h1 className="al-hero-title">Ampleaf Cell</h1></div>
              <p className="al-hero-sub"><span>Built for every season</span></p>
              <a className="al-btn al-hero-cta" href="#meet" onClick={learn}>Learn more</a>
            </div>
            <a className="al-hero-card" href="#works" onClick={goto(".al-fact")} aria-label="Watch Ampleaf Works in action">
              <img src="/ampleaf/works-1.jpg" alt="" /><Play className="al-hero-play" />
            </a>
          </div>

          <div className="al-stage al-stage-stress">
            <div className="al-stmt">
              <h2 className="al-stmt-head">
                <span className="al-uphrase">
                  {STRESS.a.split(" ").map((w, i) => <span key={i}><span className="al-word" style={v({ "--ws": (T.wordStart + i * T.wordStagger).toFixed(4) })}>{w}</span>{" "}</span>)}
                  <Stroke className="al-stroke" style={v({ "--ws": 0.103 })} />
                </span>
                <br />
                {STRESS.b.split(" ").map((w, i) => <span key={i}><span className="al-word" style={v({ "--ws": (T.wordStart + (i + 4) * T.wordStagger).toFixed(4) })}>{w}</span>{i < 4 ? " " : ""}</span>)}
              </h2>
              <ul className="al-chips">
                <li className="al-chip" style={v({ "--chip-tint": "var(--al-orange-5)", "--chip-ink": "var(--al-orange-90)", "--ws": T.chips[0], "--wsa": T.chips[1] })}>
                  <span className="al-chip-icon"><ChipRise /></span><span className="al-chip-pill">{STRESS.chips[0]}</span>
                </li>
                <li className="al-chip" style={v({ "--chip-tint": "var(--al-yellow-5)", "--chip-ink": "var(--al-yellow-80)", "--ws": T.chips[1], "--wsa": 0.3454 })}>
                  <span className="al-chip-icon"><ChipBolt /></span><span className="al-chip-pill">{STRESS.chips[1]}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="al-stage al-stage-grid">
            <style>{photoTilesCss(".ampleaf.x .al-stage-grid")}</style>
            <PhotoTiles src="/ampleaf/tiles.jpg" alt="A pale garden wall with climbing plants, where the Ampleaf Cell is installed" timing={DEFAULT_TILE_TIMING}>
              <h2 className="al-grid-title"><span className="al-grid-meet">Meet</span>Ampleaf Cell<sup className="al-tm">TM</sup></h2>
              <p className="al-grid-sub" style={v({ "--ws": 0.9 })}>Assembled in Arizona.</p>
            </PhotoTiles>
          </div>
        </div>
      </section>

      {/* meet sentence */}
      <section className="al-meet" id="meet" data-scrub="runway" data-scrub-sm="travel" data-cue="0.72" data-cue-sm="0.36">
        <div className="al-meet-screen" data-screen>
          <div className="al-meet-inner">
            <h2 className="al-meet-head">
              <span className="al-meet-line al-green" data-reveal>
                {["A", "desert-tough", "home", "battery"].map((w, i) => <span key={i}><span className="al-meet-w" style={v({ "--cd": `${0.05 + i * 0.08}s` })}>{w}</span>{" "}</span>)}
                <CellPic className="al-meet-pic" />
              </span>{" "}
              {MEET_WORDS.map((w, i) => {
                if (typeof w === "string") {
                  const ws = 0.14 + Math.min(meetIdx, 18) * 0.02; meetIdx++;
                  return <span key={i}>{w === "," || w === "." ? "" : " "}<span className="al-meet-w" style={v({ "--ws": ws.toFixed(4) })}>{w}</span></span>;
                }
                const ws = 0.14 + Math.max(0, meetIdx - 1) * 0.02;
                const I = { house: HouseIco, bolt: BoltIco, dollar: DollarIco, tower: TowerIco }[w.ico]!;
                return <span key={i} className="al-meet-mark"> <span className="al-meet-ico-wrap al-meet-w-ico" style={v({ "--ws": ws.toFixed(4) })}><I className={`al-meet-ico al-ico-${w.ico}`} /></span></span>;
              })}
            </h2>
            <div className="al-meet-sub" style={v({ "--ws": 0.52 })}>
              <p className="al-meet-bold">Ampleaf designs, builds, installs and services every Ampleaf Cell.</p>
              <p className="al-meet-muted">Sample service area: Arizona and Colorado.</p>
            </div>
            <div className="al-meet-cta">
              <a className="al-btn" href="#" onClick={goto(".al-pricing")}>See your pricing</a>
              <a className="al-meet-more" href="#">Not in your area? <span>Tell us where to go next ›</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* better power: four steps with an orange progress rail */}
      <section className="al-bp" data-scrub="runway" data-steps="4" style={v({ "--n": 4 })}>
        <span className="al-bp-stop al-bp-stop-back" /><span className="al-bp-stop al-bp-stop-seam" />
        {[0.125, 0.375, 0.625, 0.875].map((at) => <span key={at} className="al-bp-stop" style={v({ "--at": at })} />)}
        <span className="al-bp-stop al-bp-stop-on" />
        <div className="al-bp-screen" data-screen>
          <div className="al-bp-grid">
            <div className="al-bp-card">
              {["cell", "install", "winter", "price"].map((s, i) => (
                <img key={s} className="al-bp-img" data-shot={s} style={i ? v({ "--wb": i * 0.25 }) : undefined} src={`/ampleaf/bp-${s}.jpg`}
                  alt={["A hand sliding a green battery module out of a cabinet", "An electrician in a hard hat working on a wall panel", "A white farmhouse with a porch in winter", "An installer wiring a home's electrical panel"][i]} />
              ))}
            </div>
            <div className="al-bp-copy">
              <h2 className="al-bp-head" data-reveal><span className="al-bp-mark">Better power<Stroke className="al-bp-stroke" /></span><br />starts with the Cell:</h2>
              <ol className="al-bp-list" data-reveal>
                {BP.map((b, i) => {
                  const Ico = [IcoCharge, IcoClock, IcoWeather, IcoDollar][i];
                  return (
                    <li key={b.title} className="al-bp-step" style={v({ "--i": i })}>
                      <span className="al-bp-seg" />
                      <span className="al-bp-ico"><Ico /></span>
                      <div className="al-bp-text">
                        <h3 className="al-bp-title">{b.title}</h3>
                        <div className="al-bp-clip"><p className="al-bp-body">{b.body[0]}{b.body[1] && <strong>{b.body[1]}</strong>}{b.body[2]}</p></div>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <div className="al-bp-cta">
                <a className="al-btn" href="#" onClick={goto(".al-pricing")}>See your pricing</a>
                <a className="al-btn al-btn-ghost" href="#" onClick={goto(".al-how")}>Get started</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* grid on / off */}
      <section className="al-wit">
        <div className="al-wit-catch" data-scrub="runway" data-flip="0.58" data-cue="0.08">
          <div className="al-wit-scene" data-screen>
            <div className="al-wit-clear" />
            <div className="al-wit-frame">
              <div className="al-wit-cols">
                <div className="al-wit-card">
                  <div className="al-wit-img al-day"><HouseDay /></div>
                  <div className="al-wit-img al-night"><HouseNight /></div>
                  <label className="al-wit-toggle">
                    <input type="checkbox" className="al-wit-switch" defaultChecked aria-label="Grid power" />
                    <span className="al-wit-label">Grid</span>
                    <span className="al-wit-track"><span className="al-wit-word al-on">On</span><span className="al-wit-word al-off">Off</span><span className="al-wit-knob" /></span>
                  </label>
                </div>
                <div className="al-wit-copy">
                  <div className="al-day">
                    <h2 className="al-wit-head">When the grid is up and running:</h2>
                    <p className="al-wit-body">Ampleaf earns by supporting the grid, not by charging you more. During demand spikes your battery helps steady the neighbourhood grid, which keeps prices down and the lights on.</p>
                  </div>
                  <div className="al-night">
                    <h2 className="al-wit-head">When the grid goes down:</h2>
                    <p className="al-wit-body">Your Ampleaf Cell takes over automatically within seconds and runs the whole home for days.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="al-wit-press">
              <p className="al-wit-press-label">Sample press mentions (invented outlets)</p>
              <div className="al-wit-press-window">
                <div className="al-wit-press-track">
                  {[0, 1, 2].map((k) => (
                    <ul key={k} className="al-wit-press-row" aria-hidden={k > 0}>
                      {PRESS.map((p, i) => <li key={p} className={`al-press al-press-${i}`}>{p}</li>)}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* how to sign up */}
      <section className="al-how" data-wide data-scrub="runway" data-scrub-sm="travel">
        <div className="al-how-screen" data-screen>
          <div className="al-how-inner">
            <h2 className="al-how-head">How to sign up:</h2>
            <ol className="al-how-list">
              {HOW.map((h, i) => (
                <li key={h.t} className={`al-how-step al-how-step-${i + 1}`}>
                  <Rule className="al-how-rule al-sw" />
                  <span className="al-how-chip al-sw">{i + 1}</span>
                  <h3 className="al-how-title al-sw">{h.t}</h3>
                  <p className="al-how-body al-sw">{h.b}</p>
                </li>
              ))}
            </ol>
            <div className="al-how-cta al-sw"><a className="al-btn" href="#" onClick={goto(".al-pricing")}>See your pricing</a></div>
          </div>
        </div>
      </section>

      {/* factory film */}
      <section className="al-fact" id="works" data-scrub="runway" data-cue="0.18">
        <div className="al-fact-screen" data-screen>
          <div className="al-fact-box">
            <div className="al-fact-media" style={v({ "--film": film.t / 12 })}>
              {[1, 2, 3].map((n, i) => <img key={n} className={film.shot === i ? "on" : ""} src={`/ampleaf/works-${n}.jpg`} alt={i === 0 ? "Robot arms on an assembly line inside the Ampleaf Works (stock photo)" : ""} />)}
            </div>
          </div>
          <div className="al-fact-controls">
            <button className="al-fact-pill" aria-pressed={film.playing} onClick={() => setFilm((f) => ({ ...f, playing: !f.playing }))}>
              <svg viewBox="0 0 18 18" className="al-fact-pill-ico" aria-hidden="true">{film.playing ? <path d="M5 3h3v12H5zM10 3h3v12h-3z" fill="currentColor" /> : <path d="M5 3v12l10-6z" fill="currentColor" />}</svg>
              See Ampleaf Works in action
            </button>
            <button className="al-fact-round" aria-label="Replay" onClick={() => setFilm({ playing: true, shot: 0, t: 0 })}>
              <svg viewBox="0 0 36 36" className="al-fact-ring" style={v({ "--prog": film.t / 12 })}><circle cx="18" cy="18" r="15.9" pathLength={100} className="bg" /><circle cx="18" cy="18" r="15.9" pathLength={100} className="fg" /></svg>
              <svg viewBox="0 0 20 20" className="al-fact-ico"><path d="M4 10a6 6 0 1 0 2-4.5M4 3v3.5h3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
            <button className="al-fact-round al-fact-fs" aria-label="Full screen" onClick={(e) => (e.currentTarget.closest(".al-fact-screen")?.querySelector(".al-fact-box") as HTMLElement)?.requestFullscreen?.().catch(() => {})}>
              <svg viewBox="0 0 20 20" className="al-fact-ico"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* crew collage */}
      <section className="al-crew" data-scrub="travel">
        <div className="al-crew-screen">
          <h2 className="al-crew-head">Built by a crew of <span className="al-crew-mark">world-class<Stroke className="al-crew-stroke al-sw" /></span> engineers.</h2>
          <div className="al-crew-stage">
            <div className="al-crew-collage">
              <div className="al-crew-piece al-crew-shop"><div className="al-crew-art al-polaroid"><img src="/ampleaf/crew-shop.jpg" alt="Assembly benches inside a bright workshop" /></div></div>
              <div className="al-crew-piece al-crew-robots"><div className="al-crew-art al-polaroid"><img src="/ampleaf/crew-robots.jpg" alt="Orange robot arms on a production line" /></div></div>
              <div className="al-crew-piece al-crew-tape-a"><div className="al-crew-art"><Strip /></div></div>
              <div className="al-crew-piece al-crew-group"><div className="al-crew-art al-polaroid"><img src="/ampleaf/crew-group.jpg" alt="Engineers in safety glasses around a machine" /></div></div>
              <div className="al-crew-piece al-crew-bench"><div className="al-crew-art al-polaroid"><img src="/ampleaf/crew-bench.jpg" alt="Three engineers reviewing data on a laptop" /></div></div>
              <div className="al-crew-piece al-crew-cell"><div className="al-crew-art al-polaroid"><img src="/ampleaf/crew-cell.jpg" alt="A green battery module sliding out of its cabinet" /></div></div>
              <div className="al-crew-piece al-crew-tape-b"><div className="al-crew-art"><Strip /></div></div>
            </div>
          </div>
          <div className="al-crew-cta al-sw"><a className="al-btn" href="#">Join our team</a></div>
        </div>
      </section>

      {/* pricing gate */}
      <section className="al-pricing">
        <div className={`al-price-plan ${util ? "on" : ""}`} aria-hidden={!util}>
          <div className="al-price-left">
            <span className="al-price-tag">{util || "Your utility"}</span>
            <h3>Energy + Backup</h3>
            <ul>{["Reliable backup for the whole home", "Battery installed for far less than a generator (sample)", "Fixed monthly rate, locked at renewal (sample)"].map((t) => <li key={t}><span className="al-tick" />{t}</li>)}</ul>
            <p className="al-price-num"><span>$</span>149<small>/mo, sample price</small></p>
            <div className="al-price-cta"><a className="al-btn al-btn-ghost" href="#">Learn more</a><a className="al-btn" href="#">Get started</a></div>
          </div>
          <div className="al-price-right">
            <h2>Whole-home backup with your energy plan</h2>
            {[["Fixed, low electricity rates", "A fixed all-in rate, locked in now and at renewal. Your rate appears with your quote."], ["A 40 kWh whole-home battery", "Pricing appears when your quote is ready."], ["Backup that kicks in automatically", "When the grid goes down, the battery takes over within seconds."], ["We earn from the grid, not from you", "Your battery helps steady the grid at peak times, which is how rates stay low."]].map(([a, b]) => (
              <div key={a} className="al-price-row"><strong>{a}</strong><span>{b}</span></div>
            ))}
          </div>
        </div>
        <div className={`al-price-gate ${util ? "off" : ""}`}>
          <div className="al-price-card" data-reveal>
            <IcoDollarRound />
            <h2>Backup at a price households can afford</h2>
            <p>Pick your utility provider to see the plans and pricing available in your area.</p>
            <div className="al-select">
              <button className="al-select-btn" aria-expanded={utilOpen} onClick={() => setUtilOpen(!utilOpen)}>Who is your utility provider?<Chev /></button>
              {utilOpen && <ul className="al-select-list">{UTILITIES.map((u) => <li key={u}><button onClick={() => { setUtil(u); setUtilOpen(false); }}>{u}</button></li>)}</ul>}
            </div>
          </div>
        </div>
        {util && <button className="al-price-reset" onClick={() => setUtil("")}>Change utility</button>}
      </section>

      {/* what members are saying */}
      <section className="al-say" data-scrub="runway" data-scrub-sm="travel" data-wide>
        <div className="al-say-screen" data-screen>
          <div className="al-say-inner">
            <h2 className="al-say-head" data-reveal><span className="al-say-h1">What members</span> <span className="al-say-h2">are saying</span></h2>
            <ul className="al-say-deck" data-gather="0 -6">
              {SAY.map((s, i) => {
                const p = SAY_POS[i];
                return (
                  <li key={s.name} className={`al-say-card ${s.photo ? "al-say-photo" : ""}`} data-gather-item
                    style={v({ "--i": i, "--ws": p.ws, "--wd": p.wd, "--xs": p.xs, "--xd": p.xd, "--dx": p.dx, "--dy": p.dy, "--r0": p.r0, "--r1": p.r1, "--jx": p.jx, "--cw": p.cw, "--cx": p.cx, "--cy": p.cy })}>
                    {s.photo && <div className="al-say-pic"><img src={s.photo} alt="" /></div>}
                    <blockquote className="al-say-quote">
                      <span className="al-say-stars"><Stars /></span>
                      <p className="al-say-text">{s.text}</p>
                      <footer className="al-say-by"><span className="al-say-tag">Sample</span><cite className="al-say-name">{s.name}</cite></footer>
                    </blockquote>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* specs */}
      <section className="al-specs">
        <div className="al-specs-inner">
          <div className="al-specs-copy">
            <h2 className="al-specs-head" data-reveal><span className="al-mark">Ampleaf Cell specs<Stroke className="al-mark-stroke" /></span></h2>
            {SPECS.map((g) => (
              <div key={g.group} className="al-specs-group" data-reveal>
                <h3>{g.group}</h3>
                <dl>{g.rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
              </div>
            ))}
          </div>
          <div className="al-specs-art" data-reveal><CellDrawing dims /></div>
        </div>
      </section>

      {/* faq */}
      <section className="al-faq">
        <div className="al-faq-inner">
          <div className="al-faq-title">
            <Tape word="Got questions?" className="al-faq-tape" />
            <h2 className="al-faq-head"><span className="al-mark">We&apos;ve got answers<Stroke className="al-mark-stroke" /></span></h2>
          </div>
          <div className="al-faq-list">
            {FAQ.map(([q, a], i) => (
              <details key={q} className="al-faq-row" open={i === 0}>
                <summary className="al-faq-q"><span>{q}</span><Chev className="al-faq-chev" /></summary>
                <p className="al-faq-a">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* night falls */}
      <section className="al-nf" data-scrub="runway" data-cue="0.78">
        <div className="al-nf-screen" data-screen>
          <div className="al-nf-stage">
            {[["#338da2"], ["#286b80", 0.16, 0.0837], ["#215368", 0.227, 0.0871], ["#1d4355", 0.2966, 0.0688], ["#152b41", 0.3517, 0.0989], ["#132438", 0.4308, 0.0556], ["#122136", 0.4753, 0.0509], ["#112034", 0.516, 0.0408], ["#111e32", 0.5486, 0.033], ["#101d31", 0.575, 0.0438]].map(([c, ws, wd], i) => (
              <div key={i} className="al-nf-layer" data-fade={i ? "" : undefined} style={v({ "--sky": c as string, ...(ws ? { "--ws": ws, "--wd": wd } : {}) })} />
            ))}
            <div className="al-nf-fit"><Neighbourhood /></div>
            <div className="al-nf-dim" />
            <div className="al-nf-scrim" />
          </div>
          <div className="al-nf-copy">
            <h2 className="al-nf-head">
              <span className="al-nf-line">{"When the grid goes down,".split(" ").map((w, i) => <span key={i}><span className="al-nf-word" style={v({ "--ws": (0.05 + i * 0.032).toFixed(3), "--wd": 0.075 })}>{w}</span> </span>)}</span>
              <span className="al-nf-line">{"your home doesn't.".split(" ").map((w, i) => <span key={i}><span className="al-nf-word" style={v({ "--ws": (0.34 + i * 0.032).toFixed(3), "--wd": 0.075 })}>{w}</span> </span>)}</span>
            </h2>
            <div className="al-nf-payoff">
              <h2 className="al-nf-payoff-head">Say hello to affordable &amp; reliable power</h2>
              <p className="al-nf-payoff-sub">Ampleaf serves a sample area in Arizona and Colorado. Find out if we cover your street in under a minute.</p>
              <a className="al-btn al-nf-btn" href="#" onClick={goto(".al-pricing")}>Get started</a>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="al-footer">
        <div className="al-foot-top">
          <div className="al-foot-cols">
            {FOOT.map((c) => <div key={c.h}><p className="al-foot-h">{c.h}</p><ul>{c.l.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul></div>)}
          </div>
          <div className="al-foot-badges"><span>App (sample)</span><span>Android (sample)</span></div>
        </div>
        <div className="al-foot-mid">
          <address>1200 N Sample Ave, Suite 40<br />Tucson, AZ 85700 (sample)</address>
          <div><p className="al-foot-b">Prospective members:</p><p>(555) 010-0140<br />hello@ampleaf.example</p></div>
          <div><p className="al-foot-b">Energy for business:</p><p>(555) 010-0190<br />business@ampleaf.example</p></div>
          <div><p className="al-foot-b">Existing members:</p><p>Chat with us from the Ampleaf app (sample)</p></div>
        </div>
        <div className="al-foot-word" aria-hidden="true">ampleaf</div>
        <div className="al-foot-legal">
          <p><strong>Ampleaf Power is a fictional company.</strong> This page is a design replica made for the Motion Library, after the layout and motion of basepowercompany.com/core. Every product figure, price, plan, quote, press mention, address and phone number on it is a sample.</p>
          <p>Product availability, configurations and pricing would vary by state in a real offer. Savings are illustrative only.</p>
          <p className="al-foot-links"><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Report an outage (sample)</a> · <a href="/">Back to the library</a></p>
        </div>
        <p className="al-foot-made">Built in Tucson, AZ (sample)</p>
      </footer>
    </main>
  );
}

function IcoDollarRound() {
  return (
    <svg viewBox="0 0 40 40" className="al-price-ico" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="none" stroke="var(--al-orange-60)" strokeWidth="2" />
      <path d="M20 10v20M24.5 14.5c-.7-1.5-2.3-2.3-4.5-2.3-2.6 0-4.3 1.3-4.3 3.3 0 4.6 9.2 2.6 9.2 7.4 0 2-1.9 3.4-4.8 3.4-2.3 0-4.1-1-4.8-2.8" fill="none" stroke="var(--al-orange-60)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
