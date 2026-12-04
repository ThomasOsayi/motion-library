"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { makeConfetti } from "@/lib/patterns/confetti";
import { rasterize } from "@/lib/patterns/svg-texture";
import { CHAPTERS, BOARDS, HOME, UI, coverSVG, coverLetters, type Lang } from "./content";
import { bubble, caption, grub, moko, pepa, svgDoc, type Fonts } from "./art";
import { makeEngine, type Engine } from "./engine";
import { makeTrack } from "./sound";
import { Chevron, FrogIcon, IconFull, IconLock, IconNext, IconPause, IconPlay, IconPrev, Logo, Vinyl, trackName } from "./ui";

type View = "boot" | "home" | "chapters" | "chapter";
const CAST = svgDoc(900, 620, grub(250, 600, 1.05, { blush: true, mouth: "grin", armL: -150, armR: 150 }) + pepa(690, 600, 1.15, { eyes: "happy", armL: -120, armR: 140 }) + moko(470, 610, 0.95, { shades: true, mic: true, armL: -20, mouth: "sing" }));

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState<Lang>("en");
  const [view, setView] = useState<View>("boot");
  const [album, setAlbum] = useState(0);
  const [chapter, setChapter] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [panelUI, setPanelUI] = useState({ on: false, prev: false, next: false });
  const [playing, setPlaying] = useState(false);
  const [cookies, setCookies] = useState(true);
  const [about, setAbout] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [lockedMsg, setLockedMsg] = useState(false);
  const api = useRef<{ read?: () => void; toChapters?: () => void; toHome?: () => void; openAlbum?: (i: number) => void; nextTrack?: () => void; engine?: Engine | null; track?: ReturnType<typeof makeTrack> }>({});
  const langRef = useRef(lang); langRef.current = lang;
  const viewRef = useRef(view); viewRef.current = view;

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...R.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = innerWidth < 700;
    const kills: (() => void)[] = [];
    let alive = true;
    /* ?slow=4 plays every GSAP transition 4x slower (for checking the transitions) */
    const slow = parseFloat(new URLSearchParams(location.search).get("slow") || "");
    if (slow > 0) { gsap.globalTimeline.timeScale(1 / slow); kills.push(() => gsap.globalTimeline.timeScale(1)); }
    document.documentElement.classList.add("mk-lock");
    kills.push(() => document.documentElement.classList.remove("mk-lock"));
    const setVh = () => R.style.setProperty("--vh", `${innerHeight / 100}px`);
    setVh(); window.addEventListener("resize", setVh); kills.push(() => window.removeEventListener("resize", setVh));

    const cs = getComputedStyle(R);
    const fam = (v: string, fb: string) => (cs.getPropertyValue(v).trim() || fb);
    const fonts: Fonts = { comic: fam("--mk-comic", "cursive"), fx: fam("--mk-fx", "Impact"), ui: fam("--mk-ui", "Arial"), logo: fam("--mk-logo", "Arial") };

    const track = makeTrack();
    api.current.track = track;
    kills.push(() => track.kill());

    /* ---------- static fallback (no WebGL or reduced motion) ---------- */
    if (RM || !hasWebGL()) {
      setFallback(true);
      gsap.set($("[data-pre]"), { autoAlpha: 0 });
      return () => kills.forEach((k) => k());
    }

    const canvas = $<HTMLCanvasElement>("[data-gl]");
    const bar = $("[data-pre-bar]"), inBar = $("[data-in-bar]"), tlBar = $("[data-tl-bar]");
    let progressTarget: "pre" | "in" = "pre";
    let lastBoard = -1, lastEnd = false;
    const setCursor = (c: string) => { R.dataset.cursor = c; };
    let engine: Engine | null = null;
    try {
      engine = makeEngine(canvas, {
        fonts, lang: langRef.current, phone,
        ev: {
          progress: (p) => {
            if (progressTarget === "pre") bar.style.strokeDashoffset = String(400 - 400 * p);
            else inBar.style.transform = `scaleX(${p})`;
          },
          album: (i) => setAlbum(i),
          openAlbum: (i) => openAlbum(i),
          board: (i, n, p) => {
            tlBar.style.transform = `scaleX(${Math.max(0, Math.min(1, p))})`;
            if (i !== lastBoard) { lastBoard = i; }
            const end = !!BOARDS[engine!.chapter]?.[i]?.cover;
            if (end !== lastEnd) { lastEnd = end; setAtEnd(end); }
          },
          panel: (on, prev, next) => setPanelUI({ on, prev, next }),
          nextTrack: () => nextTrack(),
          cursor: setCursor,
          homeHit: () => { /* bounce handled in engine */ },
        },
      });
    } catch { engine = null; }
    if (!engine) { setFallback(true); gsap.set($("[data-pre]"), { autoAlpha: 0 }); return () => kills.forEach((k) => k()); }
    api.current.engine = engine;
    kills.push(() => engine!.kill());
    const E = engine;

    /* ---------- preloader ---------- */
    const pre = $("[data-pre]"), frog = $("[data-pre-frog]"), wig = $("[data-wiggle]"), parts = $$("[data-part]");
    gsap.set(frog, { scale: 0, rotate: -120 });
    gsap.to(frog, { scale: 1, duration: 0.5, ease: "cubic.out" });
    gsap.to(frog, { rotate: 0, duration: 1.2, ease: "elastic.out(1, 0.4)" });
    gsap.set(parts, { scale: 0, transformOrigin: "50% 50%", transformBox: "fill-box" });
    let pi = -1;
    const pop = () => { pi = (pi + 1) % parts.length; parts.forEach((p, i) => gsap.to(p, { scale: i <= pi ? 1 : 0, duration: i <= pi ? 0.4 : 0.1, ease: i <= pi ? "back.out" : "power2.in" })); };
    const wiggle = gsap.timeline({ repeat: -1 }).set(wig, { rotate: -10, transformOrigin: "50% 50%" }).to(wig, { rotate: 10, duration: 0.4, ease: "linear", onComplete: pop }).to(wig, { rotate: -10, duration: 0.4, ease: "linear", onComplete: pop });
    const t0 = performance.now();

    /* ---------- logo letters ---------- */
    const letters = $$("[data-l]");
    const lettersIn = (d = 0) => gsap.fromTo(letters, { y: () => -30 - Math.random() * 30, rotate: () => (Math.random() - 0.5) * 60, autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, duration: 1, delay: d, stagger: { each: 0.06, from: "random" }, ease: "elastic.out(1, 0.5)" });
    let danceT = 0;
    const dance = () => {
      clearInterval(danceT);
      if (viewRef.current === "chapters" || track.playing) {
        danceT = window.setInterval(() => letters.forEach((l) => gsap.to(l, { y: (Math.random() - 0.5) * 10, x: (Math.random() - 0.5) * 6, rotate: (Math.random() - 0.5) * 16, scale: 0.85 + Math.random() * 0.3, duration: 0.25, ease: "back.out(3)" })), 300);
      } else gsap.to(letters, { y: 0, x: 0, rotate: 0, scale: 1, duration: 0.4 });
    };
    kills.push(() => clearInterval(danceT));

    /* ---------- home ui ---------- */
    const btn = $("[data-read]"), vinyl = $("[data-vinyl]"), vinylSpin = $("[data-vinyl-spin]");
    const spin = gsap.to(vinylSpin, { rotation: 360, duration: 10, ease: "linear", repeat: -1 });
    kills.push(() => spin.kill());
    const homeUIIn = () => {
      gsap.set(btn, { y: 50, scale: 0, autoAlpha: 0 });
      gsap.to(btn, { y: 0, duration: 1, delay: 1.2, ease: "elastic.out(1.5, 1)" });
      gsap.to(btn, { scale: 1, duration: 2, delay: 1.2, ease: "elastic.out(1.5, 1)" });
      gsap.to(btn, { autoAlpha: 1, duration: 1.2, delay: 1.2 });
      gsap.fromTo(vinyl, { scale: 0, rotation: 0 }, { scale: 1, rotation: 180, duration: 2, delay: 2, ease: "elastic.out(1, 1)" });
    };
    const placeVinyl = () => { vinyl.style.marginLeft = innerWidth / innerHeight > 1.13 ? "42vh" : "34vw"; };
    placeVinyl(); window.addEventListener("resize", placeVinyl); kills.push(() => window.removeEventListener("resize", placeVinyl));
    let vClicks = 0, vTimer = 0;
    const confetti = makeConfetti($<HTMLCanvasElement>("[data-confetti]"), { colors: ["#8fe07c", "#f08fc4", "#ffd23f", "#ff7a12", "#8183ff", "#feece3"], count: 160, size: 10 });
    vinyl.addEventListener("click", () => { vClicks++; clearTimeout(vTimer); vTimer = window.setTimeout(() => (vClicks = 0), 600); gsap.fromTo(vinyl, { scale: 0.9 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, .4)" }); if (vClicks >= 3) { vClicks = 0; confetti.burst(); E.homeBounce("left"); setTimeout(() => E.homeBounce("right"), 150); } });
    btn.addEventListener("mouseenter", () => { if (phone) return; gsap.to(btn, { scale: 1.1, duration: 1, ease: "elastic.out(1, 1)" }); E.setHomeHover(true); });
    btn.addEventListener("mouseleave", () => { if (phone) return; gsap.to(btn, { scale: 1, duration: 1, ease: "elastic.out(1, 1)" }); E.setHomeHover(false); });

    /* ---------- chapter loading overlay ---------- */
    const loadEl = $("[data-loading]"), loadTitle = $("[data-load-title]"), loadName = $("[data-load-name]");
    let busy = false;
    async function openAlbum(i: number) {
      if (busy) return;
      if (CHAPTERS[i].locked) { setLockedMsg(true); gsap.fromTo($("[data-cbtn]"), { rotate: -3 }, { rotate: 0, duration: 0.6, ease: "elastic.out(1, .3)" }); setTimeout(() => setLockedMsg(false), 1600); return; }
      busy = true; E.setBusy(true);
      loadName.textContent = trackName(i, langRef.current);
      loadTitle.textContent = UI.loading[langRef.current];
      gsap.to($("[data-cbtn]"), { scale: 0, duration: 0.2, ease: "power2.in" });
      await E.albumsOut();
      R.classList.add("is-loading");
      gsap.set(inBar, { scaleX: 0 }); progressTarget = "in";
      gsap.set(loadEl, { autoAlpha: 1 });
      gsap.fromTo([loadTitle, loadName], { yPercent: 100 }, { yPercent: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" });
      const tStart = performance.now();
      await E.loadChapter(i);
      const wait = Math.max(0, 1300 - (performance.now() - tStart));
      await new Promise((r) => setTimeout(r, wait));
      if (!alive) return;
      gsap.to([loadTitle, loadName], { yPercent: -100, duration: 0.4, stagger: 0.05, ease: "power2.in" });
      await new Promise((r) => setTimeout(r, 380));
      gsap.to(loadEl, { autoAlpha: 0, duration: 0.4 });
      R.classList.remove("is-loading");
      setChapter(i); setAtEnd(false); lastEnd = false; lastBoard = -1;
      setView("chapter");
      track.setChapter(i);
      E.toChapter();
      busy = false; E.setBusy(false);
    }
    async function nextTrack() {
      const i = E.chapter + 1;
      if (i >= CHAPTERS.length) return;
      if (CHAPTERS[i].locked) { await E.chapterExit(); setView("chapters"); dance(); await E.toChapters(i); return; }
      await E.chapterExit();
      await openAlbum(i);
    }
    async function read() {
      if (busy || viewRef.current !== "home") return;
      busy = true; E.setBusy(true);
      gsap.to(btn, { scale: 0, duration: 0.25, delay: 0.05, ease: "cubic.out", overwrite: true });
      gsap.to(vinyl, { scale: 0, duration: 0.3, ease: "back.in(2)" });
      await E.homeExit();
      setView("chapters");
      await E.toChapters(0, true);
      busy = false; E.setBusy(false);
    }
    async function toChapters() {
      if (busy) return;
      const v = viewRef.current;
      if (v === "home") return read();
      if (v === "chapters") return;
      busy = true; E.setBusy(true);
      await E.chapterExit();
      setView("chapters");
      await E.toChapters(E.chapter);
      busy = false; E.setBusy(false);
    }
    async function toHome() {
      if (busy || viewRef.current === "home") return;
      busy = true; E.setBusy(true);
      if (viewRef.current === "chapter") await E.chapterExit(); else await E.albumsOut();
      setView("home");
      E.toHome(); E.homeIntro(); homeUIIn(); lettersIn(0.2);
      busy = false; E.setBusy(false);
    }
    api.current = { ...api.current, read, toChapters, toHome, openAlbum, nextTrack };

    /* ---------- boot ---------- */
    (async () => {
      try { await Promise.race([Promise.all([fonts.comic, fonts.fx, fonts.ui, fonts.logo].map((f) => document.fonts.load(`400 40px ${f}`))), new Promise((r) => setTimeout(r, 2500))]); } catch { /* fall back to system fonts */ }
      await E.loadBase();
      const wait = Math.max(0, 900 - (performance.now() - t0));
      await new Promise((r) => setTimeout(r, wait));
      if (!alive) return;
      gsap.to(frog, { scale: 0, duration: 0.3, ease: "cubic.in", delay: 0.25 });
      gsap.to(pre, { autoAlpha: 0, duration: 0.4, delay: 0.45, onComplete: () => { wiggle.kill(); setCursor(""); } });
      setView("home");
      setTimeout(() => { if (!alive) return; E.homeIntro(); homeUIIn(); lettersIn(0.5); }, 350);
    })();

    /* ---------- timecode ---------- */
    const tc = setInterval(() => { $$("[data-tc]").forEach((el) => (el.textContent = fmt(track.elapsed()))); }, 250);
    kills.push(() => clearInterval(tc));
    (api.current as { dance?: () => void }).dance = dance;

    return () => { alive = false; kills.forEach((k) => k()); };
  }, []);

  /* dance letters when the view or playback changes */
  useEffect(() => { (api.current as { dance?: () => void }).dance?.(); }, [view, playing]);

  /* language: DOM copy re-renders; covers + bubbles are baked, so reload the textures that hold words */
  useEffect(() => { api.current.engine?.setLang(lang); document.documentElement.lang = lang; }, [lang]);

  const togglePlay = () => {
    const t = api.current.track; if (!t) return;
    if (t.playing) { t.pause(); setPlaying(false); } else { t.setChapter(view === "chapter" ? chapter : album); t.play(); setPlaying(true); }
  };
  const fullscreen = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(() => {}); };
  const ch = CHAPTERS[album];

  return (
    <div ref={root} className={`moko is-${view}${cookies ? "" : " cookies-hidden"}${fallback ? " is-fallback" : ""}`} data-cursor="wait">
      <canvas className="mk-gl" data-gl aria-label="Moko Mania interactive comic" />
      <canvas className="mk-confetti" data-confetti aria-hidden />
      <div className="mk-grain" aria-hidden />

      {/* header */}
      <header className="mk-head">
        <div className="mk-head__title">
          <a href="#" onClick={(e) => { e.preventDefault(); api.current.toHome?.(); }} aria-label="Moko Mania home"><Logo /></a>
          <span className="mk-head__tag">{UI.tag[lang]}</span>
        </div>
        <nav className="mk-head__links">
          <a href="#" className={`mk-link mk-link--chapters${view === "chapters" ? " is-active" : ""}`} onClick={(e) => { e.preventDefault(); api.current.toChapters?.(); }}><span>{UI.chapters[lang]}</span></a>
          <a href="#" className={`mk-link mk-link--about${about ? " is-active" : ""}`} onClick={(e) => { e.preventDefault(); setAbout((a) => !a); }}><span>{UI.about[lang]}</span></a>
        </nav>
      </header>

      {/* home */}
      <section className="mk-home" aria-hidden={view !== "home"}>
        <h1 className="mk-sr">Moko Mania</h1>
        <div className="mk-home__vinyl" data-vinyl role="button" aria-label="spin the record"><div data-vinyl-spin><Vinyl /></div></div>
        <div className="mk-home__btnwrap"><button className="mk-home__btn" data-read onClick={() => api.current.read?.()}>{UI.read[lang]}</button></div>
      </section>

      {/* chapters: album pill */}
      <section className="mk-chapters" aria-hidden={view !== "chapters"}>
        <div className={`mk-cbtn${ch.locked ? " is-locked" : ""}`} data-cbtn>
          <div className="mk-cbtn__box">
            {ch.locked ? <span className="mk-cbtn__lock"><IconLock /></span> :
              <button className="mk-cbtn__play" onClick={togglePlay} aria-label={playing ? "pause" : "play"}>{playing ? <IconPause /> : <IconPlay />}</button>}
            <button className="mk-cbtn__texts" onClick={() => api.current.openAlbum?.(album)}>
              <span className="mk-cbtn__title"><span key={album + lang} className="mk-roll">{trackName(album, lang)}</span></span>
              <span className="mk-cbtn__sub">{lockedMsg || ch.locked ? UI.locked[lang] : UI.vol[lang]}</span>
              <span className="mk-cbtn__tc" data-tc>00:00</span>
            </button>
            <span className="mk-cbtn__nav">
              <button className={album === 0 ? "is-off" : ""} onClick={() => api.current.engine?.albumNav(-1)} aria-label="previous chapter"><IconPrev /></button>
              <button className={album === CHAPTERS.length - 1 ? "is-off" : ""} onClick={() => api.current.engine?.albumNav(1)} aria-label="next chapter"><IconNext /></button>
            </span>
          </div>
        </div>
      </section>

      {/* chapter: timeline pill, panel arrows, tip */}
      <section className="mk-chapter" aria-hidden={view !== "chapter"}>
        <div className={`mk-tl${atEnd ? " is-end" : ""}`}>
          <div className="mk-tl__box">
            <div className="mk-tl__main">
              <img className="mk-tl__cover" alt="" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(coverSVG(chapter + 1, 120))}`} />
              <div className="mk-tl__texts">
                <span className="mk-tl__title">{trackName(chapter, lang)}</span>
                <div className="mk-tl__progress" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); api.current.engine?.boardGo((e.clientX - r.left) / r.width); }}><div className="mk-tl__bar" data-tl-bar /></div>
              </div>
              <span className="mk-tl__nav">
                <button onClick={() => api.current.engine?.boardNav(-1)} aria-label="previous page"><IconPrev /></button>
                <button onClick={() => api.current.engine?.boardNav(1)} aria-label="next page"><IconNext /></button>
              </span>
            </div>
            <button className="mk-tl__next" onClick={() => api.current.nextTrack?.()}>
              <span className="mk-tl__next-icon"><IconPlay /></span>
              <span className="mk-tl__next-texts">
                <span className="mk-tl__next-label">{UI.next[lang]}</span>
                <span className="mk-tl__marquee"><span>{`${chapter + 2 <= CHAPTERS.length ? trackName(chapter + 1, lang) : ""} _ `.repeat(4)}</span></span>
              </span>
            </button>
          </div>
        </div>
        <button className={`mk-arrow mk-arrow--l${panelUI.on && panelUI.prev ? " is-on" : ""}`} onClick={() => api.current.engine?.panelStep(-1)} aria-label="previous panel"><Chevron left /></button>
        <button className={`mk-arrow mk-arrow--r${panelUI.on && panelUI.next ? " is-on" : ""}`} onClick={() => api.current.engine?.panelStep(1)} aria-label="next panel"><Chevron /></button>
        <a className="mk-tip" href="#" onClick={(e) => { e.preventDefault(); setAbout(true); }}><span className="mk-tip__in"><span>{UI.support[lang]}</span><span className="mk-tip__clone">{UI.support[lang]}</span></span></a>
      </section>

      {/* chapter loading */}
      <div className="mk-loading" data-loading aria-live="polite">
        <div className="mk-loading__title"><span data-load-title>{UI.loading[lang]}</span></div>
        <div className="mk-loading__name"><span data-load-name /></div>
      </div>
      <div className="mk-inload"><div className="mk-inload__bar" data-in-bar /></div>

      {/* about */}
      <div className={`mk-about${about ? " is-open" : ""}`} aria-hidden={!about}>
        <button className="mk-about__close" onClick={() => setAbout(false)} aria-label="close">close</button>
        <p className="mk-about__kicker">{UI.about[lang]}</p>
        <h2 className="mk-about__title">{UI.aboutTitle[lang]}</h2>
        <p className="mk-about__text">{UI.aboutText[lang]}</p>
        <p className="mk-about__note">{UI.legal[lang]}</p>
        <img className="mk-about__cast" alt="Moko, Grub and Pepa" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(CAST)}`} />
      </div>

      {/* chrome */}
      <button className="mk-full" onClick={fullscreen} aria-label="fullscreen"><IconFull /></button>
      <div className="mk-lang">
        <button className={lang === "en" ? "is-active" : ""} onClick={() => setLang("en")}>EN</button><span>|</span>
        <button className={lang === "fr" ? "is-active" : ""} onClick={() => setLang("fr")}>FR</button>
      </div>
      <p className="mk-legal">{UI.legal[lang]}</p>
      {cookies && (
        <div className="mk-cookie">
          <div className="mk-cookie__in">
            <p>{UI.cookie[lang]}</p>
            <div className="mk-cookie__btns"><button className="accept" onClick={() => setCookies(false)}>{UI.accept[lang]}</button><button className="decline" onClick={() => setCookies(false)}>{UI.decline[lang]}</button></div>
          </div>
        </div>
      )}

      {/* preloader */}
      <div className="mk-pre" data-pre>
        <svg className="mk-pre__logo" viewBox="0 0 400 200" aria-hidden><text x="200" y="120" textAnchor="middle" fontSize="120" fontWeight="700">moko</text></svg>
        <div className="mk-pre__frogwrap" data-pre-frog><FrogIcon /></div>
        <svg className="mk-pre__line" width="311" height="6" viewBox="0 0 311 6" fill="none" aria-hidden><path d="M2 3h307" strokeWidth="1.5" strokeLinecap="round" /></svg>
        <svg className="mk-pre__line mk-pre__line--p" width="311" height="6" viewBox="0 0 311 6" fill="none" aria-hidden><path data-pre-bar d="M2 3h307" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </div>

      {fallback && <Fallback lang={lang} />}
    </div>
  );
}

/* ---------------------------------------------------------------- static fallback */
function Fallback({ lang }: { lang: Lang }) {
  const [imgs, setImgs] = useState<Record<string, string>>({});
  useEffect(() => {
    let alive = true;
    const R = document.querySelector(".moko") as HTMLElement;
    const cs = getComputedStyle(R);
    const fonts: Fonts = { comic: cs.getPropertyValue("--mk-comic").trim() || "cursive", fx: cs.getPropertyValue("--mk-fx").trim() || "Impact", ui: cs.getPropertyValue("--mk-ui").trim() || "Arial", logo: "Arial" };
    (async () => {
      const out: Record<string, string> = {};
      const jobs: Promise<void>[] = [];
      HOME.forEach((L, i) => jobs.push(rasterize({ w: L.w * 50, h: L.h * 50, svg: L.svg(L.w * 50, L.h * 50) }).then((c) => { out[`h${i}`] = c.toDataURL(); })));
      CHAPTERS.forEach((c, i) => jobs.push(rasterize({ w: 500, h: 500, svg: coverSVG(c.n, 500), draw: (ctx, w) => coverLetters(ctx, w, c.n, fonts, lang) }).then((cv) => { out[`c${i}`] = cv.toDataURL("image/jpeg", 0.85); })));
      BOARDS[0].forEach((b, bi) => b.panels.forEach((p, pi) => {
        p.layers.forEach((L, li) => { const W = Math.round((L.w ?? 1) * p.w * 700), H = Math.round((L.h ?? 1) * p.h * 700); jobs.push(rasterize({ w: W, h: H, svg: L.svg?.(W, H), draw: L.draw ? (ctx, w, h) => L.draw!(ctx, w, h, fonts, lang) : undefined }).then((c) => { out[`b${bi}p${pi}l${li}`] = c.toDataURL(); })); });
        (p.bubbles || []).forEach((bb, k) => { const W = Math.round(bb.w * p.w * 700), H = Math.round(bb.h * p.h * 700); jobs.push(rasterize({ w: W, h: H, draw: (ctx, w, h) => bb.cap ? caption(ctx, w, h, bb.text[lang], fonts) : bubble(ctx, w, h, bb.text[lang], fonts, { tail: bb.tail, box: bb.box }) }).then((c) => { out[`b${bi}p${pi}b${k}`] = c.toDataURL(); })); });
      }));
      await Promise.all(jobs);
      if (alive) setImgs(out);
    })();
    return () => { alive = false; };
  }, [lang]);
  return (
    <div className="mk-static">
      <div className="mk-static__hero">
        <div className="mk-static__window">
          {HOME.map((L, i) => imgs[`h${i}`] && <img key={i} alt="" src={imgs[`h${i}`]} style={{ left: `${50 + ((L.x ?? 0) - L.w / 2) * 9}%`, top: `${55 - ((L.y ?? 0) + L.h / 2) * 14}%`, width: `${L.w * 9}%`, height: `${L.h * 14}%` }} />)}
        </div>
      </div>
      <h2 className="mk-static__h">{UI.chapters[lang]}</h2>
      <div className="mk-static__covers">{CHAPTERS.map((c, i) => <figure key={i}>{imgs[`c${i}`] && <img alt="" src={imgs[`c${i}`]} />}<figcaption>{trackName(i, lang)}{c.locked ? ` . ${UI.locked[lang]}` : ""}</figcaption></figure>)}</div>
      <div className="mk-static__boards">
        {BOARDS[0].filter((b) => !b.cover).map((b, bi) => (
          <div className="mk-static__board" key={bi}>
            {b.panels.map((p, pi) => (
              <div key={pi} className={`mk-static__panel${p.frame === "polaroid" ? " is-pol" : ""}`} style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, width: `${p.w * 100}%`, height: `${p.h * 100}%`, background: p.bg, transform: p.rot ? `rotate(${p.rot}deg)` : undefined }}>
                {p.layers.map((L, li) => imgs[`b${bi}p${pi}l${li}`] && <img key={li} alt="" src={imgs[`b${bi}p${pi}l${li}`]} style={{ left: `${(L.x ?? 0) * 100}%`, top: `${(L.y ?? 0) * 100}%`, width: `${(L.w ?? 1) * 100}%`, height: `${(L.h ?? 1) * 100}%` }} />)}
                {(p.bubbles || []).map((bb, k) => imgs[`b${bi}p${pi}b${k}`] && <img key={`b${k}`} className="is-bubble" alt={bb.text[lang]} src={imgs[`b${bi}p${pi}b${k}`]} style={{ left: `${bb.x * 100}%`, top: `${bb.y * 100}%`, width: `${bb.w * 100}%`, height: `${bb.h * 100}%` }} />)}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mk-static__note">{UI.legal[lang]}</p>
    </div>
  );
}
