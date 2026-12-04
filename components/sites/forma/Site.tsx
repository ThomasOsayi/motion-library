"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { rollMarquee } from "@/lib/patterns/roll-marquee";
import { stepPlaque } from "@/lib/patterns/step-plaque";
import { scatterStack } from "@/lib/patterns/scatter-stack";
import { App, Classes, Club, Cookies, Hero, Intro, Join, Loader, Nav, Words } from "./Sections";
import { makeBeat } from "./sound";

gsap.registerPlugin(ScrollTrigger);

const CK = "forma-consent";

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    let alive = true;
    kills.push(() => { alive = false; });
    const listen = (el: EventTarget, ev: string, f: EventListener) => { el.addEventListener(ev, f); kills.push(() => el.removeEventListener(ev, f)); };
    const ls = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const setVh = () => R.style.setProperty("--vh", `${innerHeight}px`);
    setVh();
    let lastW = innerWidth;
    on("resize", () => { if (innerWidth !== lastW || FINE) { lastW = innerWidth; setVh(); } });

    /* ---------- plaques (always, they are layout) ---------- */
    $$("[data-plaque]").forEach((p) => kills.push(stepPlaque(p, { fill: p.dataset.plaque === "d" ? "#000000" : "#ffe000", radius: innerWidth < 821 ? 12 : 24, padX: innerWidth < 821 ? 16 : 34, padY: innerWidth < 821 ? 4 : 8 })));

    /* ---------- fixed chrome: menu, sound, cookies ---------- */
    const nav = $("[data-nav]"), menu = $("[data-menu]"), scrim = $("[data-scrim]"), burger = $<HTMLButtonElement>("[data-burger]");
    let lenis: Lenis | null = null;
    let menuOpen = false;
    const setMenu = (v: boolean) => {
      menuOpen = v;
      nav.classList.toggle("is-open", v);
      burger.setAttribute("aria-expanded", String(v));
      burger.setAttribute("aria-label", v ? "Close menu" : "Open menu");
      const inner = $(".menu-in", menu);
      gsap.to(menu, { height: v ? inner.offsetHeight : 0, duration: RM ? 0 : 0.6, ease: "expo.inOut" });
      gsap.to(scrim, { autoAlpha: v ? 1 : 0, duration: RM ? 0 : 0.5 });
      if (v && !RM) gsap.fromTo($$("[data-mi]", menu), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: -0.04, delay: 0.15, ease: "power3.out" });
      if (lenis) (v ? lenis.stop() : lenis.start());
    };
    listen(burger, "click", () => setMenu(!menuOpen));
    listen(scrim, "click", () => setMenu(false));
    $$("a", menu).forEach((a) => listen(a, "click", () => setMenu(false)));
    on("keydown", (e) => { if (e.key === "Escape" && menuOpen) setMenu(false); });

    const soundBtn = $<HTMLButtonElement>("[data-sound]");
    const beat = makeBeat();
    kills.push(() => beat.stop());
    listen(soundBtn, "click", () => {
      const v = soundBtn.getAttribute("aria-pressed") !== "true";
      soundBtn.setAttribute("aria-pressed", String(v));
      nav.classList.toggle("is-sound", v);
      if (v) beat.start(); else beat.stop();
    });

    const cookie = $("[data-cookie]");
    const showCookie = () => {
      if (!alive || ls.get(CK)) return;
      cookie.hidden = false;
      if (!RM) gsap.fromTo(cookie, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
    };
    $$("[data-ck]", cookie).forEach((b) => listen(b, "click", () => {
      ls.set(CK, b.dataset.ck!);
      gsap.to(cookie, { opacity: 0, y: 20, duration: RM ? 0 : 0.35, onComplete: () => { cookie.hidden = true; } });
    }));

    /* ---------- pill colour follows the zone under it ---------- */
    const zones = $$("[data-pill]");
    const pillTheme = () => {
      const y = innerHeight - 42;
      let t = "d";
      for (const z of zones) { const r = z.getBoundingClientRect(); if (r.top <= y && r.bottom > y) t = z.dataset.pill!; }
      if (R.querySelector("[data-words-stage].is-photo") && t === "d") {
        const s = $("[data-words-stage]").getBoundingClientRect(); if (s.top <= y && s.bottom > y) t = "y";
      }
      nav.classList.toggle("on-dark", t === "y");
    };

    /* ---------- hero slider + marquees ---------- */
    const marquees = $$("[data-marquee]").map((t) => ({ t, slide: t.closest<HTMLElement>("[data-slide]")!, m: rollMarquee(t, { speed: innerWidth < 821 ? 34 : 70, direction: (+t.dataset.marquee! as 1 | -1), every: [1.2, 2.8], run: [3, 6] }) }));
    kills.push(() => marquees.forEach((x) => x.m.kill()));
    const slides = $$("[data-slide]"), progs = $$("[data-prog]");
    let cur = 0, slideTimer: gsap.core.Tween | null = null, progTw: gsap.core.Tween | null = null;
    const SLIDE_T = 6.5;
    const syncMarquees = () => marquees.forEach((x) => (+x.slide.dataset.slide! === cur ? x.m.play() : x.m.pause()));
    const runProg = () => {
      progTw?.kill();
      progs.forEach((p, i) => gsap.set($("i", p), { scaleX: i < cur ? 1 : 0 }));
      if (RM) { gsap.set($("i", progs[cur]), { scaleX: 1 }); return; }
      progTw = gsap.fromTo($("i", progs[cur]), { scaleX: 0 }, { scaleX: 1, duration: SLIDE_T, ease: "none" });
      slideTimer?.kill();
      slideTimer = gsap.delayedCall(SLIDE_T, () => goSlide((cur + 1) % slides.length));
    };
    const goSlide = (to: number) => {
      if (to === cur) return;
      const a = slides[cur], b = slides[to];
      cur = to;
      slides.forEach((s) => (s.style.zIndex = s === b ? "3" : s === a ? "2" : "1"));
      b.classList.add("is-on");
      syncMarquees();
      if (!RM) {
        const bands = $$("[data-sl-band],[data-sl-band2]", b);
        gsap.fromTo(bands, { "--bh": 0 }, { "--bh": 1, duration: 1, ease: "expo.inOut" });
        gsap.fromTo($$("[data-sl-bg]", b), { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" });
        gsap.fromTo($$(".callout,.burst,.sl-note,.split-copy", b), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.55, stagger: 0.08, ease: "power3.out" });
        gsap.delayedCall(1.2, () => { if (slides[cur] !== a) a.classList.remove("is-on"); });
      } else a.classList.remove("is-on");
      runProg();
    };
    progs.forEach((p, i) => listen(p, "click", () => goSlide(i)));
    kills.push(() => { slideTimer?.kill(); progTw?.kill(); });
    syncMarquees();

    /* ---------- stretched words: viewBox = ink bounds of the text ---------- */
    const fitWords = () => {
      const cv = document.createElement("canvas").getContext("2d")!;
      $$<SVGSVGElement>("[data-fit]").forEach((svg) => {
        const t = svg.querySelector("text")!, cs = getComputedStyle(t);
        cv.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
        const m = cv.measureText(t.textContent ?? "");
        t.setAttribute("font-size", "100");
        svg.setAttribute("viewBox", `${(-m.actualBoundingBoxLeft).toFixed(2)} ${(-m.actualBoundingBoxAscent).toFixed(2)} ${(m.actualBoundingBoxLeft + m.actualBoundingBoxRight).toFixed(2)} ${(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent).toFixed(2)}`);
      });
    };
    fitWords();
    document.fonts?.ready.then(() => { if (alive) fitWords(); });

    /* ---------- reduced motion: static page ---------- */
    if (RM) {
      R.classList.add("is-static");
      $("[data-loader]").remove();
      runProg();
      showCookie();
      const onS = () => pillTheme(); on("scroll", onS, { passive: true }); pillTheme();
      return () => kills.forEach((k) => k());
    }

    /* ---------- smooth scroll (fine pointers only) ---------- */
    if (FINE) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
      const onAnchor = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a || a.hash.length < 2) return;
        const t = a.hash === "#top" ? 0 : document.getElementById(a.hash.slice(1)); if (t === null) return;
        e.preventDefault();
        lenis!.start(); lenis!.scrollTo(t, { duration: 1.6 });
      };
      R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };

    /* ---------- loader: a dark line opens to fill the screen, then the hero comes up ---------- */
    lock(true);
    const ld = $("[data-loader]"), ldBand = $("[data-ld-band]");
    const heroImg = $<HTMLImageElement>("[data-slide='0'] img");
    const ready = new Promise<void>((res) => { if (heroImg.complete) res(); else { heroImg.addEventListener("load", () => res(), { once: true }); heroImg.addEventListener("error", () => res(), { once: true }); } setTimeout(res, 2500); });
    const s0 = slides[0];
    gsap.set($$("[data-sl-band]", s0), { "--bh": 0 });
    gsap.set($$(".callout,.burst,.sl-note", s0), { opacity: 0 });
    gsap.set($$("[data-sl-bg]", s0), { opacity: 0 });
    let introTl: gsap.core.Timeline | null = null;
    ready.then(() => {
      if (!alive) return;
      introTl = gsap.timeline({ delay: 0.5 })
        .fromTo(ldBand, { height: 0 }, { height: 3, duration: 0.35, ease: "power2.out" })
        .to(ldBand, { height: "100%", duration: 1.05, ease: "expo.inOut" }, "+=0.15")
        .to($$("[data-sl-bg]", s0), { opacity: 1, duration: 0.9, ease: "power1.out" }, "+=0.05")
        .set(ld, { autoAlpha: 0 }, "<")
        .to($$("[data-sl-band]", s0), { "--bh": 1, duration: 1, ease: "expo.inOut" }, "-=0.45")
        .to($$(".callout,.burst,.sl-note", s0), { opacity: 1, duration: 0.6, stagger: 0.08 }, "-=0.4")
        .add(() => { lock(false); runProg(); ScrollTrigger.refresh(); }, "-=0.6")
        .add(() => showCookie(), "+=0.4");
    });
    kills.push(() => introTl?.kill());

    /* ---------- scroll scenes ---------- */
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add({ d: "(min-width: 821px)", m: "(max-width: 820px)" }, (c) => {
        const D = c.conditions!.d;
        const H = () => innerHeight, W = () => innerWidth;

        // club: photos scattered on a grid fly into one stack behind the wordmark
        const stage = $("[data-club-stage]"), word = $("[data-club-word]");
        const ctl = gsap.timeline({ scrollTrigger: { trigger: stage, start: "top top", end: () => `+=${H() * (D ? 3 : 2.4)}`, pin: true, scrub: true, invalidateOnRefresh: true } });
        scatterStack({ items: $$("[data-gp]"), target: $("[data-slot]"), timeline: ctl, at: 0, duration: 0.72, tilt: 8, spread: 0.5 });
        ctl.fromTo(word, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.18, ease: "power2.out" }, 0)
          .fromTo(".brush-club .brush-m", { width: 0 }, { width: "100%", duration: 0.12, ease: "none" }, 0.58)
          .fromTo("[data-streak]", { scaleX: 0 }, { scaleX: 1, duration: 0.1, ease: "power2.out" }, 0.66)
          .fromTo("[data-ctas] .pill", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.03 }, 0.68)
          .to({}, { duration: 0.12 });
        // the wordmark rolls to its copy when it lands and again later
        const rollWord = (el: HTMLElement) => gsap.fromTo($$(":scope > span", el), { yPercent: 0 }, { yPercent: -100, duration: 0.9, ease: "power3.inOut", overwrite: true });
        ScrollTrigger.create({ trigger: stage, start: "top top", end: () => `+=${H() * 1.6}`, onLeave: () => rollWord($("[data-cw]", word)), onEnterBack: () => rollWord($("[data-cw]", word)) });

        // words: FITNESS fills the screen, STRONG pushes it up, zooms, and the photos open up behind it
        const ws = $("[data-words-stage]"), fit = $("[data-w-fit]"), str = $("[data-w-str]");
        const reveal = $("[data-reveal]"), frames = $$("[data-frame]");
        const wtl = gsap.timeline({ scrollTrigger: { trigger: ws, start: "top top", end: () => `+=${H() * (D ? 5 : 4)}`, pin: true, scrub: true, invalidateOnRefresh: true,
          onUpdate: (s) => ws.classList.toggle("is-photo", s.progress > 0.42) } });
        const fs = D ? 0.94 : 0.5, fs2 = D ? 0.42 : 0.3;
        gsap.set(fit, { scaleY: fs, y: () => H() * (D ? 0.03 : 0.25), transformOrigin: "50% 0%" });
        gsap.set(str, { scaleY: 0.5, y: () => H(), transformOrigin: "50% 0%" });
        wtl.to(".brush-go .brush-m", { width: "100%", duration: 0.05, ease: "none" }, 0.02)
          .to(fit, { scaleY: fs2, y: () => H() * (D ? 0.02 : 0.12), duration: 0.16, ease: "power1.inOut" }, 0.1)
          .to(str, { scaleY: D ? 0.52 : 0.34, y: () => H() * (D ? 0.46 : 0.44), duration: 0.16, ease: "power1.inOut" }, 0.1)
          .to(".brush-go", { opacity: 0, duration: 0.04 }, 0.12)
          .to(".brush-get .brush-m", { width: "100%", duration: 0.05, ease: "none" }, 0.2)
          .to(fit, { y: () => -H() * 0.6, duration: 0.12, ease: "power1.in" }, 0.27)
          .to(str, { scaleY: D ? 0.95 : 0.7, y: () => H() * (D ? 0.03 : 0.15), duration: 0.12, ease: "power1.inOut" }, 0.27)
          .to(".brush-get", { opacity: 0, duration: 0.03 }, 0.33)
          .to("[data-w-str] svg", { scale: D ? 9 : 12, transformOrigin: "52% 55%", duration: 0.12, ease: "power2.in" }, 0.36)
          .fromTo(reveal, { width: 0 }, { width: () => W() * 1.6, duration: 0.12, ease: "power2.inOut" }, 0.4)
          .set(str, { autoAlpha: 0 }, 0.53);
        frames.slice(1).forEach((f, i) => wtl.fromTo(f, { height: "0%" }, { height: "100%", duration: 0.08, ease: "power1.inOut" }, 0.56 + i * 0.1));
        wtl.to({}, { duration: 0.04 });
        // plates drift and spin through the whole scene
        const plates: [string, number, number, number, number][] = D
          ? [[".pl-a", 0.9, -0.5, -200, 0.25], [".pl-b", 1.2, -0.4, 260, 0.75], [".pl-c", 1.6, -0.9, -320, 0.5]]
          : [[".pl-a", 0.9, -0.4, -200, 0.1], [".pl-b", 1.3, -0.4, 260, 0.6], [".pl-c", 1.8, -0.8, -320, 0.35]];
        plates.forEach(([s, y0, y1, r]) => wtl.fromTo(`[data-words-stage] ${s}`, { y: () => H() * y0, rotation: 0 }, { y: () => H() * y1, rotation: r, ease: "none", duration: 1 }, 0));

        // classes: cards travel past the sticky title at their own speeds
        $$("[data-ccard]").forEach((card) => {
          gsap.fromTo(card, { y: () => H() * +card.dataset.speed! * 0.6 }, { y: () => -H() * +card.dataset.speed! * 0.6, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
        });
        const clT = $("[data-cl-title]");
        ScrollTrigger.create({ trigger: clT, start: "top 70%", end: "bottom 10%", onEnter: () => rollWord($("[data-cw]", clT)), onEnterBack: () => rollWord($("[data-cw]", clT)) });

        // app: phone rises, cords draw
        gsap.fromTo("[data-phone]", { y: () => H() * 0.25, rotation: 4 }, { y: 0, rotation: -7, ease: "none", scrollTrigger: { trigger: ".app", start: "top bottom", end: "center center", scrub: true } });
        $$("[data-line]").forEach((l) => {
          const p = l as unknown as SVGPathElement, len = p.getTotalLength();
          gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".app", start: "top 80%", end: "center 40%", scrub: true } });
        });
      });

      // waves draw with scroll
      $$("[data-wave]").forEach((w) => {
        const p = w as unknown as SVGPathElement, len = p.getTotalLength();
        gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: p.closest("section"), start: "top 85%", end: "bottom 40%", scrub: true } });
      });
      // plaques pop in, brushes paint
      $$(".plaque-wrap").forEach((p) => {
        gsap.timeline({ scrollTrigger: { trigger: p, start: "top 78%", toggleActions: "play none none reverse" } })
          .fromTo(p.querySelector(".plaque"), { scale: 0.86, opacity: 0, rotation: -3 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.8, ease: "back.out(1.6)" })
          .fromTo(p.querySelectorAll(".pl-line"), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }, 0.1)
          .fromTo(p.querySelector(".brush-m"), { width: 0 }, { width: "100%", duration: 0.7, ease: "power2.inOut" }, 0.55);
      });
      $$("[data-rv]").forEach((el) => gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" } }));
      gsap.fromTo("[data-amen]", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "[data-amen]", start: "top 85%", toggleActions: "play none none reverse" } });
      gsap.fromTo("[data-sc]", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, stagger: 0.09, ease: "back.out(1.4)", scrollTrigger: { trigger: ".social", start: "top 85%", toggleActions: "play none none reverse" } });
    }, R);
    kills.push(() => ctx.revert());

    const stTheme = ScrollTrigger.create({ start: 0, end: "max", onUpdate: pillTheme, onRefresh: pillTheme });
    kills.push(() => stTheme.kill());
    pillTheme();
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });

    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="forma" ref={root} id="top">
      <Loader />
      <main>
        <Hero />
        <Intro />
        <Club />
        <Words />
        <Classes />
        <App />
        <Join />
      </main>
      <Nav />
      <Cookies />
    </div>
  );
}
