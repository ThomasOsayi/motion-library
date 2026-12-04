"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import { chapterScroll } from "@/lib/patterns/chapter-scroll";
import { makeDotCursor } from "@/lib/patterns/dot-cursor";
import { CHAPTERS } from "./content";
import { makeGallery, type Gallery } from "./gallery";
import { makeSound } from "./sound";
import { ChapterTitles, Dots, Header, Intro, Single, StaticWatch } from "./Sections";

gsap.registerPlugin(CustomEase);

const DARK_ROOMS = new Set(["hoops", "night"]);

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [single, setSingle] = useState(1);
  const singleRef = useRef<(i: number) => void>(() => {});
  singleRef.current = setSingle;
  const [noGL, setNoGL] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...R.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = innerWidth < 768;
    const kills: (() => void)[] = [];
    let alive = true;
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const click = (sel: string, f: (e: MouseEvent, el: HTMLElement) => void) => {
      const h = (e: MouseEvent) => { const el = (e.target as HTMLElement).closest<HTMLElement>(sel); if (el && R.contains(el)) f(e, el); };
      R.addEventListener("click", h); kills.push(() => R.removeEventListener("click", h));
    };
    document.documentElement.classList.add("or-lock");
    kills.push(() => document.documentElement.classList.remove("or-lock"));
    if (RM) R.classList.add("is-rm");
    const EASE_OPEN = CustomEase.create("orOpen", ".26,1,.48,1");

    /* ---------- refs ---------- */
    const veil = $("[data-veil]"), loader = $("[data-loader]"), head = $("[data-head]");
    const dotsNav = $("[data-dots]"), np = $("[data-np]");
    const dots = $$("[data-dot]");
    const titles = $$("[data-ch]");
    const singleEl = $("[data-single]"), scroller = $("[data-scroller]"), bar = $("[data-bar]"), pill = $("[data-pill]");
    const intro = $("[data-intro]");
    const setVeil = (a: number, color = "#f6f1ea") => { veil.style.background = color; veil.style.opacity = String(a); };

    /* ---------- sound ---------- */
    const sound = makeSound();
    kills.push(() => sound.kill());
    const soundBtn = $("[data-sound]");
    let userChoseSound = false;
    const paintSound = () => { soundBtn.classList.toggle("is-muted", sound.muted); soundBtn.setAttribute("aria-pressed", String(!sound.muted)); };
    click("[data-sound]", () => { userChoseSound = true; sound.setMuted(!sound.muted); paintSound(); });
    const firstGesture = (e: Event) => {
      if (userChoseSound || (e.target as HTMLElement).closest?.("[data-sound]")) return;
      userChoseSound = true; sound.setMuted(false); paintSound();
    };
    if (!RM) { R.addEventListener("click", firstGesture, { once: true }); kills.push(() => R.removeEventListener("click", firstGesture)); }
    on("blur", () => sound.blur(true)); on("focus", () => sound.blur(false));

    /* ---------- cursor ---------- */
    const cursor = makeDotCursor(R, { color: "#ffffff", dark: "#0d0d0d", font: "var(--or-ui), sans-serif", zIndex: 40 });
    cursor.setLabel("Scroll");
    kills.push(() => cursor.kill());

    /* ---------- gallery (or the static fallback) ---------- */
    const gl = hasWebGL();
    let gallery: Gallery | null = null;
    if (gl) {
      try { gallery = makeGallery($<HTMLCanvasElement>("[data-gl]"), { chapters: CHAPTERS, reduced: RM, phone }); }
      catch { gallery = null; }
    }
    if (!gallery) { setNoGL(true); R.classList.add("is-static"); }
    const staticHands = () => {
      const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
      $$("[data-sw-h]").forEach((e) => e.setAttribute("transform", `rotate(${h * 30})`));
      $$("[data-sw-m]").forEach((e) => e.setAttribute("transform", `rotate(${m * 6})`));
      $$("[data-sw-s]").forEach((e) => e.setAttribute("transform", `rotate(${s * 6})`));
    };
    if (!gallery) { staticHands(); const iv = window.setInterval(staticHands, 1000); kills.push(() => clearInterval(iv)); }
    kills.push(() => gallery?.kill());

    const onResize = () => gallery?.resize();
    on("resize", onResize);
    const onVis = () => gallery?.pause(document.hidden);
    document.addEventListener("visibilitychange", onVis); kills.push(() => document.removeEventListener("visibilitychange", onVis));
    on("pointermove", (e) => { if (e.pointerType === "mouse") gallery?.setPointer((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1)); });

    /* ---------- chapter UI ---------- */
    const showStatic = (i: number) => { R.dataset.room = String(i); };
    const theme = (i: number) => (i === 0 ? "light" : DARK_ROOMS.has(CHAPTERS[i - 1].room) ? "night" : "day");
    const paintChrome = (i: number) => {
      const t = theme(i);
      dotsNav.classList.toggle("is-hidden", i === 0);
      np.classList.toggle("is-hidden", i === 0);
      dotsNav.classList.toggle("is-light", t === "night");
      np.classList.toggle("is-dark", t === "day");
      dots.forEach((d, k) => { d.classList.toggle("is-active", k + 1 === i); d.setAttribute("aria-current", k + 1 === i ? "true" : "false"); });
      ($("[data-prev]") as HTMLButtonElement).disabled = i <= 1;
      ($("[data-nextb]") as HTMLButtonElement).disabled = i >= CHAPTERS.length;
      R.dataset.room = String(i);
    };
    const titleIn = (i: number, delay = 0) => {
      if (i === 0) return introIn(delay);
      const el = titles[i - 1]; if (!el) return;
      el.setAttribute("aria-hidden", "false"); el.classList.add("is-active");
      const chars = el.querySelectorAll(".or-char"), cta = el.querySelector(".or-cta")!, span = cta.querySelector("span")!;
      (cta as HTMLElement).tabIndex = 0;
      gsap.killTweensOf([chars, cta, span]);
      if (RM) { gsap.set(chars, { autoAlpha: 1, scale: 1 }); gsap.set([cta, span], { autoAlpha: 1, scale: 1 }); return; }
      gsap.fromTo(chars, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power2.out", stagger: 0.025, delay });
      gsap.set(cta, { autoAlpha: 1, "--u": 0 });
      gsap.fromTo(span, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power2.out", delay: delay + 0.35 });
      gsap.to(cta, { "--u": 1, duration: 0.6, ease: "power2.out", delay: delay + 0.45 });
    };
    const titleOut = (i: number) => {
      if (i === 0) return introOut();
      const el = titles[i - 1]; if (!el) return;
      el.setAttribute("aria-hidden", "true"); el.classList.remove("is-active");
      const cta = el.querySelector<HTMLElement>(".or-cta")!; cta.tabIndex = -1;
      gsap.killTweensOf([el.querySelectorAll(".or-char"), cta, cta.querySelector("span")]);
      gsap.to(el.querySelectorAll(".or-char"), { autoAlpha: 0, duration: RM ? 0 : 0.3, ease: "none", stagger: RM ? 0 : 0.01 });
      gsap.to(cta, { autoAlpha: 0, duration: RM ? 0 : 0.25 });
    };
    const introEls = [$("[data-event]"), $("[data-event-sub]"), $("[data-scroll-label]"), $("[data-scroll-btn]"), $("[data-scroll-cta]")];
    function introIn(delay = 0) {
      intro.classList.add("is-active");
      const chars = $$("[data-event] .or-char");
      if (RM) { gsap.set([...introEls, ...chars], { autoAlpha: 1, y: 0 }); return; }
      gsap.fromTo(chars, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.4, ease: "power3.out", stagger: 0.04, delay });
      gsap.set(introEls[0], { autoAlpha: 1 });
      gsap.fromTo(introEls.slice(1), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, ease: "none", stagger: 0.15, delay: delay + 0.8 });
    }
    function introOut() {
      intro.classList.remove("is-active");
      gsap.to(introEls, { autoAlpha: 0, duration: RM ? 0 : 0.4, ease: "none" });
    }

    /* ---------- transitions ---------- */
    let busy = false;
    const veilColor = (i: number) => (i > 0 && CHAPTERS[i - 1].room === "night" ? "#0b0b0d" : i > 0 && CHAPTERS[i - 1].room === "hoops" ? "#4a2e1d" : "#f6f1ea");
    const transition = (to: number, from: number, dir: 1 | -1) => new Promise<void>((done) => {
      busy = true;
      titleOut(from);
      sound.whoosh();
      if (RM || !gallery) {
        const tl = gsap.timeline({ onComplete: () => { busy = false; done(); } });
        tl.to(veil, { opacity: 1, duration: RM ? 0.25 : 0.5, onStart: () => setVeil(0, veilColor(to)) })
          .add(() => { gallery?.show(to); showStatic(to); paintChrome(to); })
          .to(veil, { opacity: 0, duration: RM ? 0.25 : 0.5 })
          .add(() => titleIn(to), "-=0.2");
        return;
      }
      const d = gallery.dolly;
      const tl = gsap.timeline({ onComplete: () => { busy = false; } });
      setVeil(0, veilColor(to));
      tl.to(d, { z: dir > 0 ? -6 : 5, fov: dir > 0 ? 52 : 34, duration: 1.05, ease: "power2.in" }, 0)
        .to(veil, { opacity: 1, duration: 0.45, ease: "power1.in" }, 0.6)
        .add(() => { gallery!.show(to); paintChrome(to); d.z = dir > 0 ? 6 : -4; d.fov = dir > 0 ? 34 : 50; }, 1.05)
        .to(veil, { opacity: 0, duration: 0.9, ease: "power1.out" }, 1.1)
        .to(d, { z: 0, fov: 40, duration: 1.7, ease: "power3.out" }, 1.05)
        .add(() => titleIn(to), 1.55)
        .add(() => done(), 2.1);
    });

    const nav = chapterScroll(R, {
      count: CHAPTERS.length + 1,
      lockMs: 3200,
      onChange: (to, from, dir) => { void transition(to, from, dir).then(() => nav.unlock()); },
    });
    kills.push(() => nav.kill());
    click("[data-next-intro]", () => nav.next());
    click("[data-nextb]", () => nav.next());
    click("[data-prev]", () => nav.prev());
    click("[data-dot]", (_, el) => nav.go(+el.dataset.dot!));
    click("[data-home]", (e) => { e.preventDefault(); if (isOpen) closeSingle(() => nav.go(0)); else nav.go(0); });

    /* ---------- Discover: the white product view ---------- */
    let isOpen = false, lenis: Lenis | null = null, stillsFor = -1;
    const stillCache = new Map<number, string[]>();
    const fillStills = (i: number) => {
      if (!gallery) return;
      let s = stillCache.get(i);
      if (!s) { s = gallery.stills(i, phone ? [480, 600] : [720, 900]); stillCache.set(i, s); }
      $$<HTMLImageElement>("[data-still]").forEach((im) => { const k = +im.dataset.still!; if (s![k]) im.src = s![k]; });
      stillsFor = i;
    };
    const parallax = $$("[data-speed]");
    const reveals = () => $$("[data-single] [data-reveal], [data-single] figure");
    let io: IntersectionObserver | null = null;
    const onScroll = () => {
      const y = scroller.scrollTop, max = scroller.scrollHeight - scroller.clientHeight;
      gallery?.setProductScroll(y / innerHeight);
      bar.style.transform = `scaleY(${max > 0 ? y / max : 0})`;
      if (!RM) parallax.forEach((p) => { const r = p.getBoundingClientRect(); const c = r.top + r.height / 2 - innerHeight / 2; p.style.transform = `translate3d(0,${(c * +p.dataset.speed!).toFixed(1)}px,0)`; });
      head.dataset.theme = "dark";
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => scroller.removeEventListener("scroll", onScroll));

    const openSingle = (i: number) => {
      if (isOpen || busy || i < 1) return;
      isOpen = true; busy = true;
      nav.enable(false);
      singleRef.current(i);
      sound.bell(); sound.whoosh(); sound.setPad("low");
      const tl = gsap.timeline({ onComplete: () => { busy = false; } });
      setVeil(0, "#ffffff");
      tl.to(veil, { opacity: 1, duration: RM ? 0.2 : 0.6, ease: "power1.in" })
        .add(() => {
          titleOut(i);
          gallery?.setProduct(true);
          if (gallery) gallery.productAnim.k = 0;
          R.classList.add("is-single");
          singleEl.setAttribute("aria-hidden", "false");
          head.dataset.theme = "dark"; cursor.setTheme("dark"); cursor.setLabel("");
          scroller.scrollTop = 0; onScroll();
          ($("[data-close]") as HTMLButtonElement).tabIndex = 0;
          requestAnimationFrame(() => { if (alive && isOpen) { fillStills(i); } });
          if (!RM && matchMedia("(hover: hover) and (pointer: fine)").matches) {
            lenis = new Lenis({ wrapper: scroller, content: $("[data-scroller-in]"), duration: 1.15, smoothWheel: true });
            const tick = (t: number) => lenis?.raf(t * 1000);
            gsap.ticker.add(tick); (lenis as unknown as { _tick: typeof tick })._tick = tick;
          }
          io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io?.unobserve(e.target); } }), { root: scroller, threshold: 0.12 });
          reveals().forEach((el) => (RM ? el.classList.add("is-in") : io!.observe(el)));
        })
        .to(veil, { opacity: 0, duration: RM ? 0.2 : 0.7, ease: "power1.out" })
        .add(() => { pill.classList.add("is-active"); }, "-=0.5");
      if (gallery) tl.to(gallery.productAnim, { k: 1, duration: RM ? 0.01 : 2.5, ease: EASE_OPEN }, RM ? 0.2 : 0.6);
    };
    const closeSingle = (after?: () => void) => {
      if (!isOpen || busy) return;
      busy = true;
      sound.whoosh(); sound.setPad("full");
      pill.classList.remove("is-active");
      const tl = gsap.timeline({ onComplete: () => { busy = false; isOpen = false; nav.enable(true); nav.unlock(); if (after) after(); } });
      setVeil(0, "#ffffff");
      tl.to(veil, { opacity: 1, duration: RM ? 0.2 : 0.6, ease: "power1.in" })
        .add(() => {
          if (lenis) { gsap.ticker.remove((lenis as unknown as { _tick: (t: number) => void })._tick); lenis.destroy(); lenis = null; }
          io?.disconnect(); io = null;
          reveals().forEach((el) => el.classList.remove("is-in"));
          R.classList.remove("is-single");
          singleEl.setAttribute("aria-hidden", "true");
          ($("[data-close]") as HTMLButtonElement).tabIndex = -1;
          gallery?.setProduct(false);
          head.dataset.theme = "light"; cursor.setTheme("light"); cursor.setLabel("Scroll");
          setVeil(1, veilColor(nav.index));
        })
        .to(veil, { opacity: 0, duration: RM ? 0.2 : 0.9, ease: "power1.out" })
        .add(() => { if (!after) titleIn(nav.index); }, "-=0.5");
    };
    click("[data-discover]", (_, el) => openSingle(+el.dataset.discover!));
    click("[data-close]", () => closeSingle());
    click("[data-pill]", () => closeSingle());
    click("[data-single-next]", () => {
      const nx = nav.index >= CHAPTERS.length ? 1 : nav.index + 1;
      closeSingle(() => { nav.go(nx); });
    });
    on("keydown", (e) => { if (e.key === "Escape" && isOpen) closeSingle(); });

    // drag to turn the watch in the product view
    let drag: number | null = null;
    const spinEl = () => R.querySelector<HTMLElement>("[data-spin]");
    const pd = (e: PointerEvent) => { if (isOpen && spinEl()?.contains(e.target as Node)) drag = e.clientX; };
    const pm = (e: PointerEvent) => { if (drag === null) return; gallery?.nudgeSpin((e.clientX - drag) * 0.0016); drag = e.clientX; };
    const pu = () => { drag = null; };
    on("pointerdown", pd); on("pointermove", pm); on("pointerup", pu);

    /* ---------- loader then intro ---------- */
    const logoBig = $("[data-intro-logo]");
    const presents = $("[data-presents]");
    gsap.set([logoBig, presents], { autoAlpha: 0 });
    gsap.set(introEls, { autoAlpha: 0 });
    paintChrome(0);
    const begin = () => {
      if (!alive) return;
      gallery?.start();
      const tl = gsap.timeline();
      tl.to(loader, { autoAlpha: 0, duration: RM ? 0.2 : 1.4, ease: "power1.inOut" })
        .add(() => head.classList.add("is-on"), 0.3)
        .to(logoBig, { autoAlpha: 1, duration: RM ? 0.2 : 1.6, ease: "none" }, RM ? 0 : 0.5)
        .to(presents, { autoAlpha: 1, duration: RM ? 0.2 : 1.2, ease: "none" }, RM ? 0 : 1.1)
        .add(() => introIn(0), RM ? 0 : 0.9);
    };
    const t0 = window.setTimeout(begin, RM ? 50 : 900);
    kills.push(() => clearTimeout(t0));

    return () => { alive = false; kills.forEach((k) => k()); gsap.killTweensOf("*"); };
  }, []);

  const c = CHAPTERS[single - 1] ?? CHAPTERS[0];
  const next = CHAPTERS[single % CHAPTERS.length];

  return (
    <div className="orrery" ref={root} data-room="0" id="top">
      <canvas className="or-gl" data-gl aria-hidden="true" />
      {noGL && (
        <div className="or-static" aria-hidden="true">
          {CHAPTERS.map((ch, i) => (
            <div key={ch.key} className="or-static-room" data-static={i + 1} style={{ background: `radial-gradient(circle at 50% 42%, ${ch.wall}, ${ch.bg})` }}>
              <StaticWatch w={ch.watch} />
            </div>
          ))}
        </div>
      )}
      <div className="or-vig" aria-hidden="true" />
      <Intro />
      <ChapterTitles />
      <Dots />
      <section className="or-single" data-single aria-hidden="true" aria-label={`${c.title.join(" ")}, details`}>
        <div className="or-scroller" data-scroller>
          <div data-scroller-in><Single c={c} next={next} /></div>
        </div>
        <div className="sg-bar" aria-hidden="true"><i data-bar /></div>
        <button className="sg-pill" data-pill data-cursor-label="Back">
          <span className="sg-pill-bg" /><span className="sg-pill-l" /><span className="sg-pill-r" />
          <span className="sg-pill-t">{c.single.cta}</span>
        </button>
      </section>
      <Header />
      <div className="or-veil" data-veil aria-hidden="true" />
      <div className="or-loader" data-loader aria-hidden="true"><span>Loading the gallery</span></div>
    </div>
  );
}
