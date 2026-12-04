"use client";
import { useEffect, useRef, useState } from "react";
import type { Engine, Frame } from "./engine";
import { makeAudio, type Audio } from "./audio";
import { BEATS, MENU, STAGES, TRACKS, type Beat } from "./content";
import { Static } from "./Static";

const WAVE_FLAT = "1.6,6 3.28,6 4.96,6 6.64,6 8.32,6 10,6 11.68,6 13.36,6 15.04,6 16.72,6 18.4,6";
function waveFrames() {
  const out: string[] = [];
  for (let k = 0; k < 12; k++) {
    const pts: string[] = [];
    for (let i = 0; i <= 10; i++) { const x = 1.6 + i * 1.68; const y = 6 + Math.sin(i * 0.62 + (k / 12) * Math.PI * 2) * 3; pts.push(`${x.toFixed(2)},${y.toFixed(2)}`); }
    out.push(pts.join(" "));
  }
  return out.join(";");
}

function BeatEl({ b }: { b: Beat }) {
  return (
    <div className={`np-beat pos-${b.pos} tone-${b.tone ?? "ink"}`} data-beat={b.id} aria-hidden="true">
      {b.lines.map((l, i) => (
        <div key={i} className={`np-line${l.italic ? " is-it" : ""}`} style={{ ["--s" as string]: l.size, ["--in" as string]: l.indent ?? 0 }}>
          {l.c && <span className="np-cap">{l.c}</span>}
          <span className="np-w">{l.w}</span>
        </div>
      ))}
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const audioRef = useRef<Audio | null>(null);
  const [mode, setMode] = useState<"gl" | "static" | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [joined, setJoined] = useState<"idle" | "loading" | "done">("idle");
  const [audioOn, setAudioOn] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const params = new URLSearchParams(location.search);
    let gl = false;
    try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; }
    setMobile(innerWidth <= 768);
    setMode((RM && params.get("motion") !== "1") || !gl || params.get("static") === "1" ? "static" : "gl");
  }, []);

  useEffect(() => {
    if (mode !== "gl") return;
    const R = root.current!, C = canvas.current!;
    const $ = <T extends Element = HTMLElement>(s: string) => R.querySelector(s) as T;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...R.querySelectorAll<T>(s)];
    const params = new URLSearchParams(location.search);
    const isMobile = innerWidth <= 768;
    let alive = true;
    const kills: (() => void)[] = [];
    const audio = makeAudio(); audioRef.current = audio;

    const beats = $$("[data-beat]").map((el) => ({ el, b: BEATS.find((x) => x.id === el.dataset.beat)! }));
    const status = $(".np-status"), hint = $(".np-hint"), scrollInd = $(".np-scroll"), xpVal = $(".np-xp-val"), xp = $(".np-xp");
    const trig = $(".np-next"), ring = $<SVGCircleElement>(".np-next circle"), track = $(".np-ruler-track"), word = $(".np-word"), frame = $(".np-frame");
    const bars = $$(".np-mtl-fill"), mtlCount = $(".np-mtl-count");
    const CIRC = 2 * Math.PI * 46;
    ring.style.strokeDasharray = String(CIRC);

    /* ruler ticks from the segment lengths */
    let span = 0;
    import("./engine").then(({ SEGS, TOTAL_VH }) => {
      if (!alive) return;
      const ticks: string[] = []; let acc = 0; const STEP = 12;
      const n = Math.round(TOTAL_VH / 10); span = n * STEP;
      SEGS.forEach((s) => {
        const major = Number.isInteger(s.stage);
        const lab = major ? STAGES[s.stage - 1]?.label : "";
        const count = Math.max(1, Math.round(s.vh / 10));
        for (let i = 0; i < count; i++) {
          const x = ((acc + (s.vh * i) / count) / TOTAL_VH) * span;
          ticks.push(`<div class="np-tick ${i === 0 && major ? "major" : "minor"}" style="left:${x.toFixed(1)}px"><span class="np-tl"></span>${i === 0 && major ? `<span class="np-tlab">${lab}</span>` : ""}</div>`);
        }
        acc += s.vh;
      });
      track.innerHTML = ticks.join("");
      track.style.width = span + "px";
    });

    let xpNow = 0, xpShown = 0, xpRaf = 0;
    const addXp = (n: number) => {
      xpNow += n; xp.classList.remove("is-ripple"); void xp.offsetWidth; xp.classList.add("is-ripple"); audio.sfx("xp");
      cancelAnimationFrame(xpRaf);
      const from = xpShown, t0 = performance.now();
      const step = (now: number) => { const k = Math.min(1, (now - t0) / 1400); xpShown = Math.round(from + (xpNow - from) * (1 - Math.pow(1 - k, 3))); xpVal.textContent = String(xpShown); if (k < 1) xpRaf = requestAnimationFrame(step); };
      xpRaf = requestAnimationFrame(step);
    };

    let lastTheme = "", lastStage = -1, scrolled = false, holdShown = false, lastPhase = "";
    const onFrame = (f: Frame) => {
      // phase classes
      if (f.phase !== lastPhase) {
        lastPhase = f.phase;
        R.dataset.phase = f.phase;
        if (f.phase === "draw") { status.textContent = "DRAW A ZERO"; status.parentElement!.classList.add("is-on"); hint.classList.add("is-on", "is-demo"); }
        if (f.phase === "melt") { status.parentElement!.classList.remove("is-on"); hint.classList.remove("is-on"); }
        if (f.phase === "story") { R.classList.add("is-story"); setTimeout(() => alive && !scrolled && scrollInd.classList.add("is-on"), 900); }
      }
      if (f.phase === "draw") hint.classList.toggle("is-dragging", f.drawing);
      if (f.phase !== "story") return;
      if (!scrolled && (f.p > 0.02 || f.seg > 0)) { scrolled = true; scrollInd.classList.remove("is-on"); }
      if (f.theme !== lastTheme) { lastTheme = f.theme; R.classList.toggle("nav-black", f.theme === "light"); }
      if (f.stage !== lastStage) { lastStage = f.stage; audio.stage(f.stage); R.dataset.stage = String(f.stage); if (f.stage === 5) R.classList.add("frame-open"); else R.classList.remove("frame-open"); }
      // story words
      for (const { el, b } of beats) {
        let on = f.stage === b.stage && f.p >= b.from && f.p <= b.to;
        if (b.id === "g12") on = (f.stage === 1.5 && f.p > 0.32) || (f.stage === 2 && f.p < 0.07);
        if (b.stage === 3 && f.stage === 3.5) on = b.to > 1 && f.p < 0.3;
        if (el.classList.contains("is-in") !== on) el.classList.toggle("is-in", on);
      }
      word.classList.toggle("is-in", f.stage === 4 && f.p > 0.13 && f.p < 0.3);
      // ruler
      if (span) {
        track.style.transform = `translateX(${(150 - f.global * span).toFixed(1)}px)`;
        const ix = f.global * span;
        for (const t of track.children as unknown as HTMLElement[]) {
          const d = Math.abs(parseFloat(t.style.left) - ix);
          const k = Math.max(0, 1 - d / 40);
          (t.firstElementChild as HTMLElement).style.transform = `scaleY(${(1 + k * 0.9).toFixed(3)})`;
        }
      }
      // phone timeline
      const sIdx = Math.floor(f.stage) - 1;
      bars.forEach((b, i) => { const v = i < sIdx ? 1 : i === sIdx && Number.isInteger(f.stage) ? f.p : i === sIdx ? 1 : 0; b.style.transform = `scaleX(${v.toFixed(3)})`; });
      if (mtlCount) { const c = Math.round(100 - f.global * 100); const txt = (c > 0 ? "-" : "") + c + " NP"; if (mtlCount.textContent !== txt) mtlCount.textContent = txt; }
      // hold
      const show = !!f.hold;
      if (show !== holdShown) { holdShown = show; trig.classList.toggle("is-on", show); if (!show) { audio.holding(false); } }
      if (f.hold) {
        trig.style.transform = `translate(${f.hold.x.toFixed(1)}px, ${f.hold.y.toFixed(1)}px)`;
        ring.style.strokeDashoffset = String(CIRC * (1 - f.holdProgress));
      }
      frame.classList.toggle("is-on", f.stage === 5);
    };

    const hooks = {
      frame: onFrame,
      xp: addXp,
      sfx: (n: string) => {
        if (n === "drawStart") { audio.start(); audio.drawing(true); return; }
        if (n === "drawEnd") { audio.drawing(false); return; }
        if (n === "zero") audio.drawing(false);
        audio.sfx(n);
      },
      phase: () => {},
    };

    /* fonts first so canvas textures use them */
    const fams = ["--np-serif", "--np-script", "--np-mono", "--np-disp", "--np-sans"].map((v) => getComputedStyle(R).getPropertyValue(v).trim());
    Promise.all(fams.flatMap((f) => [document.fonts.load(`400 40px ${f}`), document.fonts.load(`700 40px ${f}`), document.fonts.load(`italic 40px ${f}`)]).map((p) => p.catch(() => null)))
      .then(() => import("./engine"))
      .then(({ makeEngine }) => {
        if (!alive) return;
        const seg = params.get("seg");
        const eng = makeEngine(C, hooks, { mobile: isMobile, startAt: seg !== null ? parseFloat(seg) : undefined, skipLoader: params.get("skip") === "1", handTest: params.get("handtest") === "1" });
        engineRef.current = eng;
        const m = eng.map();
        if (m) m.onHolo = () => { setJoinOpen(true); audio.sfx("click"); };
        kills.push(() => eng.dispose());
      });

    /* hold button */
    const btn = $(".np-next-btn");
    const hd = (e: PointerEvent) => { e.preventDefault(); engineRef.current?.setHolding(true); trig.classList.add("is-holding"); audio.start(); audio.holding(true); };
    const hu = () => { engineRef.current?.setHolding(false); trig.classList.remove("is-holding"); audio.holding(false); };
    const kd = (e: KeyboardEvent) => { if ((e.key === " " || e.key === "Enter") && holdShown && !e.repeat) { e.preventDefault(); hd(e as unknown as PointerEvent); } };
    const ku = (e: KeyboardEvent) => { if (e.key === " " || e.key === "Enter") hu(); };
    btn.addEventListener("pointerdown", hd); window.addEventListener("pointerup", hu); window.addEventListener("pointercancel", hu);
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
    btn.addEventListener("contextmenu", (e) => e.preventDefault());
    kills.push(() => { btn.removeEventListener("pointerdown", hd); window.removeEventListener("pointerup", hu); window.removeEventListener("pointercancel", hu); window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); });

    /* any first gesture unlocks sound */
    const first = () => { audio.start(); audio.stage(0); window.removeEventListener("pointerdown", first); window.removeEventListener("keydown", first); };
    window.addEventListener("pointerdown", first); window.addEventListener("keydown", first);
    const onAudio = (e: Event) => setAudioOn((e as CustomEvent).detail);
    window.addEventListener("np:audio", onAudio);
    kills.push(() => { window.removeEventListener("pointerdown", first); window.removeEventListener("keydown", first); window.removeEventListener("np:audio", onAudio); });

    /* cursor dot inside the frost while drawing */
    const cur = $(".np-cursor");
    const pm = (e: PointerEvent) => { cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; };
    window.addEventListener("pointermove", pm);
    kills.push(() => window.removeEventListener("pointermove", pm));

    return () => { alive = false; cancelAnimationFrame(xpRaf); kills.forEach((k) => k()); audio.dispose(); engineRef.current = null; };
  }, [mode]);

  if (mode === "static") return <Static />;

  const navTo = (stage: number) => {
    const ov = root.current?.querySelector<HTMLElement>(".np-navov");
    if (!ov || !engineRef.current) return;
    ov.classList.add("is-on");
    setTimeout(() => { engineRef.current?.jumpTo(stage); setTimeout(() => ov.classList.remove("is-on"), 500); }, 600);
  };
  const joy = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget; const knob = el.firstElementChild as HTMLElement; el.setPointerCapture(e.pointerId);
    const r = el.getBoundingClientRect();
    const move = (ev: PointerEvent) => {
      let x = (ev.clientX - r.left - r.width / 2) / (r.width / 2), y = -(ev.clientY - r.top - r.height / 2) / (r.height / 2);
      const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
      knob.style.transform = `translate(${x * r.width * 0.28}px, ${-y * r.height * 0.28}px)`;
      engineRef.current?.map()?.joy(x, y);
    };
    const up = () => { knob.style.transform = ""; engineRef.current?.map()?.joy(0, 0); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    move(e.nativeEvent);
  };
  const map = () => engineRef.current?.map();

  return (
    <div ref={root} className="nullpoint" data-phase="loading">
      <div className="np-bg" aria-hidden="true" />
      <canvas ref={canvas} className="np-gl" role="img" aria-label="Nullpoint Academy interactive 3D story" />

      {/* draw-a-zero hint */}
      <div className="np-hint" aria-hidden="true">
        <div className="np-hint-stage"><div className="np-hint-ring" /><div className="np-hint-orbit"><span className="np-hint-handle" /></div></div>
      </div>
      <div className="np-statuswrap" aria-live="polite"><span className="np-status">LOADING</span></div>
      <div className="np-cursor" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="30" height="30"><path d="M11 15V7.5a2 2 0 0 1 4 0V14m0-1V5.5a2 2 0 0 1 4 0V14m0-1V7a2 2 0 0 1 4 0v7.5m0-4.5a2 2 0 0 1 4 0V19c0 5-3.5 9-9 9h-1.5c-3 0-5-1.5-6.5-4l-3.6-6.2a2 2 0 0 1 3.3-2.3L11 18" fill="#fff" stroke="#1d1d1d" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" /></svg>
      </div>

      {/* story words */}
      <div className="np-beats">
        {BEATS.map((b) => <BeatEl key={b.id} b={b} />)}
        <div className="np-word" aria-hidden="true">nullpoint</div>
      </div>

      {/* hold to continue */}
      <div className="np-next" aria-hidden="false">
        <div className="np-next-in">
          <div className="np-next-stroke" />
          <svg className="np-next-prog" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" /></svg>
          <button className="np-next-btn" aria-label="Hold to continue to the next stage"><span className="np-next-hit" /></button>
          <div className="np-next-label">TAP<br />HOLD</div>
        </div>
      </div>

      {/* HUD */}
      <div className="np-hud">
        <div className="np-left">
          <button className={`np-glass np-audio${audioOn ? " is-playing" : ""}`} aria-label="Toggle sound" aria-pressed={audioOn} onClick={() => setAudioOn(audioRef.current?.toggle() ?? false)}>
            <svg width="22" height="13" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <g className="np-wave"><polyline points={WAVE_FLAT}><animate attributeName="points" dur="1.2s" repeatCount="indefinite" values={waveFrames()} /></polyline></g>
            </svg>
          </button>
        </div>
        <div className="np-ruler">
          <div className="np-ruler-track" />
          <div className="np-ruler-ind" />
          <nav className="np-ruler-nav" aria-label="Stages">
            {STAGES.map((s, i) => (
              <button key={s.id} className="np-rnav" onClick={() => navTo(i + 1)}><span>{s.label}</span><i /></button>
            ))}
          </nav>
        </div>
        <div className="np-right">
          {mobile && (
            <div className="np-mtl" aria-hidden="true">
              <div className="np-mtl-bars">{STAGES.map((s) => <span key={s.id} className="np-mtl-bar"><i className="np-mtl-fill" /></span>)}</div>
              <span className="np-mtl-count">-100 NP</span>
            </div>
          )}
          <div className="np-glass np-xp" aria-label="Experience points">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c.6 4.3 3.7 7.4 8 8-4.3.6-7.4 3.7-8 8-.6-4.3-3.7-7.4-8-8C4.3 7.4 7.4 4.3 8 0z" fill="#f5c84a" /></svg>
            <span className="np-xp-val">0</span><span className="np-xp-lab">XP</span>
          </div>
        </div>
        <div className="np-glass np-scroll" aria-hidden="true"><span className="np-scroll-dot" /><span>SCROLL</span></div>
      </div>

      {/* stage 5: frame and map controls */}
      <div className="np-frame" aria-hidden={false}>
        <div className="np-joy" onPointerDown={joy} aria-label="Move the map"><span /></div>
        <div className="np-pad">
          <button className="np-pb up" aria-label="Zoom in" onClick={() => map()?.zoom(-6)}>+</button>
          <button className="np-pb l" aria-label="Pan left" onClick={() => map()?.pan(-5, 0)}><svg viewBox="0 0 10 10" width="10"><path d="M7 1 3 5l4 4" fill="currentColor" /></svg></button>
          <button className="np-pb r" aria-label="Pan right" onClick={() => map()?.pan(5, 0)}><svg viewBox="0 0 10 10" width="10"><path d="M3 1l4 4-4 4" fill="currentColor" /></svg></button>
          <button className="np-pb dn" aria-label="Zoom out" onClick={() => map()?.zoom(6)}>&minus;</button>
        </div>
        <p className="np-credit">Design replica of why.zero.university for study. Nullpoint Academy is fictional; all names, prices and copy are sample content.</p>
      </div>

      {/* bottom bar */}
      <div className="np-note" role="status"><span>Enrolment is open to everyone.</span><a href="#" onClick={(e) => { e.preventDefault(); setJoinOpen(true); }}>Start now</a></div>
      <div className={`np-track${menuOpen ? " is-menu" : ""}`}>
        <div className="np-menu-area" aria-hidden={!menuOpen}>
          {MENU.map((m) => (
            <a key={m.label} className="np-mi" href={m.href} onClick={(e) => { e.preventDefault(); setMenuOpen(false); if (m.label === "Join the cohort") setJoinOpen(true); }}>
              <span className="np-roll"><span>{m.label}</span><span className="dup">{m.label}</span></span>
            </a>
          ))}
          <p className="np-menu-note">Design replica of why.zero.university for study. Nullpoint Academy is fictional; all names, prices and copy are sample content.</p>
        </div>
        <div className="np-cluster">
          <button className="np-circle" aria-label="Nullpoint Academy home" onClick={() => navTo(1)}>
            <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><defs><radialGradient id="npg" cx=".35" cy=".3"><stop offset="0" stopColor="#7be8a0" /><stop offset="1" stopColor="#1a6e48" /></radialGradient></defs><circle cx="20" cy="20" r="19" fill="url(#npg)" /><ellipse cx="20" cy="20" rx="8.5" ry="11.5" fill="none" stroke="#e9fff1" strokeWidth="3" /><path d="M13 27 27 13" stroke="#e9fff1" strokeWidth="2.4" strokeLinecap="round" /></svg>
          </button>
          <div className={`np-pill${joinOpen ? " is-open" : ""}`} onClick={() => !joinOpen && setJoinOpen(true)} role="button" tabIndex={0} aria-label="Join the cohort">
            <span className="np-pill-label">Join the Cohort</span>
            <form className="np-pill-form" onSubmit={(e) => { e.preventDefault(); setJoined("loading"); setTimeout(() => setJoined("done"), 900); }}>
              <input type="email" required placeholder="you@email.com" aria-label="Email" tabIndex={joinOpen ? 0 : -1} />
              <button type="submit" disabled={joined !== "idle"}>{joined === "loading" ? <span className="np-spin" /> : joined === "done" ? "On the list" : "Join"}</button>
            </form>
          </div>
          <button className="np-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => { if (joinOpen) { setJoinOpen(false); return; } setMenuOpen((v) => !v); }}>
            <span className={`np-burger${menuOpen || joinOpen ? " is-x" : ""}`}><i /><i /></span>
          </button>
        </div>
      </div>

      <div className="np-navov" aria-hidden="true"><div className="np-navov-in"><span className="np-navov-spin" /><span className="np-navov-logo">0</span></div></div>
      <ul className="np-sr">{TRACKS.map((t) => <li key={t.t}>{t.t}: {t.d}</li>)}</ul>
    </div>
  );
}
