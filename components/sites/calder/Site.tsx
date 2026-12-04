"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeSplitTone } from "@/lib/patterns/split-tone";
import { makePhotoStack } from "@/lib/patterns/photo-stack";
import { makeStepList } from "@/lib/patterns/step-list";
import { makeCharSweep } from "@/lib/patterns/char-sweep";
import { makeTyper } from "@/lib/patterns/typer";
import { Header, Main, Overlays, Preloader } from "./Sections";
import { TEAM, TECH } from "./content";

gsap.registerPlugin(ScrollTrigger);

const EASE_MENU = "cubic-bezier(.6,.14,0,1)";

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const hdr = $("[data-hdr]");
    const isDesk = () => innerWidth >= 1024;
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    gsap.config({ nullTargetWarn: false });

    // desktop: every location opens in the footer
    const syncDetails = () => $$<HTMLDetailsElement>(".loc").forEach((d, i) => { d.open = isDesk() || i === 0; });
    syncDetails();

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    const goTo = (t: HTMLElement | number) => { if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else if (typeof t === "number") scrollTo({ top: t, behavior: RM ? "auto" : "smooth" }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" }); };

    /* ---------- overlays: menu, services dropdown, phone cards, book a call ---------- */
    let open: string | null = null;
    const menu = $("[data-menu]"), menuBox = $("[data-menu-box]"), sdrop = $("[data-sdrop]"), mph = $("[data-mph]"), book = $("[data-book]");
    const layer: Record<string, HTMLElement> = { menu, svc: sdrop, phones: mph, book };
    function show(name: string) {
      if (open === name) { hide(); return; }
      if (open) hide(true);
      open = name;
      const el = layer[name];
      el.classList.add("is-open"); el.setAttribute("aria-hidden", "false");
      lock(true);
      if (name === "menu") {
        R.classList.add("menu-open");
        gsap.killTweensOf([menuBox, ...$$("[data-mi]", menu)]);
        if (RM) { menuBox.style.height = "100%"; return; }
        gsap.fromTo(menuBox, { height: 0 }, { height: "100%", duration: 1, ease: EASE_MENU });
        gsap.fromTo($$("[data-mi]", menu), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.05, delay: 0.35 });
      }
    }
    function hide(instant = false) {
      if (!open) return;
      const el = layer[open];
      el.classList.remove("is-open"); el.setAttribute("aria-hidden", "true");
      if (open === "menu") {
        R.classList.remove("menu-open");
        gsap.killTweensOf(menuBox);
        if (RM || instant) menuBox.style.height = "0px";
        else gsap.to(menuBox, { height: 0, duration: 0.8, ease: EASE_MENU });
      }
      open = null;
      lock(false);
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const op = t.closest<HTMLElement>("[data-open]");
      if (op) { e.preventDefault(); show(op.dataset.open!); return; }
      const cl = t.closest<HTMLElement>("[data-close]");
      if (cl && open) {
        const a = cl.closest<HTMLAnchorElement>('a[href^="#"]');
        hide();
        if (a && a.hash.length > 1) { e.preventDefault(); const tg = document.getElementById(a.hash.slice(1)); if (tg) setTimeout(() => goTo(tg), 50); }
        return;
      }
      const mm = t.closest<HTMLElement>("[data-mm-svc]");
      if (mm) { mm.classList.toggle("is-open"); return; }
      const a = t.closest<HTMLAnchorElement>('a[href^="#"]');
      if (a) {
        e.preventDefault();
        if (a.hash.length < 2) return;
        const tg = document.getElementById(a.hash.slice(1));
        if (tg) goTo(a.hash === "#top" ? 0 : tg);
      }
    };
    R.addEventListener("click", onClick); kills.push(() => R.removeEventListener("click", onClick));
    on("keydown", (e) => { if (e.key === "Escape") hide(); });
    $$<HTMLFormElement>("[data-form]").forEach((f) => f.addEventListener("submit", () => f.classList.add("is-sent")));

    /* ---------- header: hides scrolling down, theme follows the zone under it ---------- */
    let lastY = 0, heroDark = false;
    const zones = $$("[data-zone]");
    function headerUpdate() {
      const y = lenis ? lenis.scroll : scrollY;
      if (!open) hdr.classList.toggle("is-hidden", y > 120 && y > lastY);
      lastY = y;
      const probe = 32;
      let z = "light";
      for (const el of zones) { const r = el.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) { z = el.dataset.zone!; break; } }
      if (z === "hero") z = heroDark ? "dark" : "hero";
      hdr.classList.toggle("is-hero", z === "hero");
      hdr.classList.toggle("is-light", z === "light");
      hdr.classList.toggle("is-dark", z === "dark");
    }
    if (lenis) lenis.on("scroll", headerUpdate); else on("scroll", headerUpdate, { passive: true });
    headerUpdate();

    /* ---------- testimonials: timed tabs ---------- */
    const tBtns = $$("[data-tq]"), tPanes = $$("[data-tqp]"), tN = $("[data-tq-n]");
    let tIdx = 0, tTimer = 0;
    function tGo(i: number) {
      tIdx = (i + tBtns.length) % tBtns.length;
      tBtns.forEach((b, k) => { b.classList.remove("is-on"); if (k === tIdx) { void b.offsetWidth; b.classList.add("is-on"); } });
      tPanes.forEach((p, k) => p.classList.toggle("is-on", k === tIdx));
      tN.textContent = String(tIdx + 1).padStart(2, "0");
      clearTimeout(tTimer);
      if (!RM) tTimer = window.setTimeout(() => tGo(tIdx + 1), 7000);
    }
    tBtns.forEach((b, i) => b.addEventListener("click", () => tGo(i)));
    $$("[data-tqs]").forEach((b) => b.addEventListener("click", () => tGo(tIdx + Number(b.dataset.tqs))));
    tGo(0);
    kills.push(() => clearTimeout(tTimer));

    /* ---------- tech carousel (phones) ---------- */
    const tmTrack = $("[data-tm-track]"), tmName = $("[data-tm-name]"), tmN = $("[data-tm-n]");
    let tm = 0;
    const tmGo = (i: number) => {
      tm = Math.max(0, Math.min(TECH.length - 1, i));
      const s = tmTrack.children[0] as HTMLElement, step = s.offsetWidth + parseFloat(getComputedStyle(tmTrack).columnGap || "0");
      tmTrack.style.transform = `translate3d(${-tm * step}px,0,0)`;
      tmName.textContent = TECH[tm].name; tmN.textContent = String(tm + 1).padStart(2, "0");
    };
    $$("[data-tm]").forEach((b) => b.addEventListener("click", () => tmGo(tm + Number(b.dataset.tm))));
    let tx0 = 0;
    tmTrack.addEventListener("touchstart", (e) => { tx0 = e.touches[0].clientX; }, { passive: true });
    tmTrack.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 40) tmGo(tm + (d < 0 ? 1 : -1)); });

    /* ---------- typer ---------- */
    const typedEl = $("[data-typed]");
    let typer: ReturnType<typeof makeTyper> | null = null;

    /* ---------- reduced motion: static page ---------- */
    if (RM) {
      R.classList.add("is-static");
      const tl = $$("[data-trow]");
      tl.forEach((r) => (r.style.opacity = "1"));
      return () => { hide(true); kills.forEach((k) => k()); };
    }

    lock(true);
    const ctx = gsap.context(() => {
      /* ---------- split tone headings (desktop) ---------- */
      const tones: ReturnType<typeof makeSplitTone>[] = [];
      const heroTitle = $("[data-hero-title]"), heroPanel = $("[data-hero-panel]");
      tones.push(makeSplitTone(heroTitle, heroPanel));
      const th1 = $("[data-th1]"), banner = $("[data-banner]");
      tones.push(makeSplitTone(th1, banner));
      const toneTick = () => { if (isDesk()) tones.forEach((t) => t.update()); };
      gsap.ticker.add(toneTick);
      kills.push(() => { gsap.ticker.remove(toneTick); tones.forEach((t) => t.destroy()); });
      document.fonts?.ready.then(() => { tones.forEach((t) => t.reset()); ScrollTrigger.refresh(); });

      /* ---------- preloader, then the hero comes in ---------- */
      const pre = $("[data-pre]"), arc = $("[data-pre-arc]"), mark = $("[data-pre-mark]");
      const lines = $$("[data-ln]", R); // both copies of the hero title
      const hin = $$("[data-hin]");
      gsap.set(lines, { yPercent: 115 });
      gsap.set(hin, { opacity: 0, y: 20 });
      gsap.set(hdr, { opacity: 0 });
      const media = $("[data-hero-media]");
      gsap.set(media, { scale: 1.12 });
      const reveal = () => {
        lock(false);
        const tl = gsap.timeline();
        tl.to(lines, { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.08 }, 0)
          .to(media, { scale: 1, duration: 2, ease: "expo.out" }, 0)
          .to(hin, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.06 }, 0.4)
          .to(hdr, { opacity: 1, duration: 0.8, ease: "power2.out" }, 0.5);
      };
      if (params.get("intro") === "0") { pre.style.display = "none"; reveal(); }
      else {
        const pt = gsap.timeline();
        gsap.set(arc, { strokeDasharray: "0 100", rotation: -90 });
        pt.to(arc, { strokeDasharray: "72 28", duration: 0.9, ease: "power2.inOut" }, 0.25)
          .to(arc, { rotation: 900, duration: 2.6, ease: "power1.inOut" }, 0.25)
          .to(arc, { strokeDasharray: "26 74", rotation: 900 + 360 + 7, duration: 0.9, ease: "power3.inOut" }, 2.2)
          .to(mark, { opacity: 1, duration: 0.6, ease: "power2.out" }, 2.9)
          .to(arc, { opacity: 0, duration: 0.4 }, 2.95);
        $$("[data-pre-t]").forEach((t, i) => {
          pt.to(t, { opacity: 0.4, duration: 0.4 }, 1.0 + i * 0.7).to(t, { opacity: 1, duration: 0.4 }, 1.35 + i * 0.7);
        });
        pt.to(pre, { yPercent: -100, duration: 1.1, ease: EASE_MENU }, 3.8)
          .add(reveal, 4.15)
          .set(pre, { display: "none" });
      }

      /* ---------- reveals ---------- */
      $$("[data-rv]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      /* ---------- goal: words fill in as you read ---------- */
      const fill = makeCharSweep($("[data-fill]"), { mode: "reveal", from: "#c9c7c7", lead: "#9a999b", rest: "#424346", width: 0.08 });
      ScrollTrigger.create({ trigger: "[data-goal-text]", start: "top 88%", end: "bottom 72%", scrub: true, onUpdate: (s) => fill.set(s.progress) });

      const mm = gsap.matchMedia();
      mm.add({ d: "(min-width: 1024px)", m: "(max-width: 1023px)" }, (c) => {
        const d = c.conditions!.d;
        const vw = () => innerWidth;
        const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);

        /* ---------- hero: panel widens, headline slides across the photo ---------- */
        const line = $("[data-hero-line]"), films = $$("[data-film]");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: d ? "[data-hero-pin]" : heroPanel, start: "top top", end: d ? "+=180%" : "+=130%", pin: true, scrub: true,
            onUpdate: (s) => { heroDark = d ? s.progress > 0.18 : true; },
          },
        });
        if (d) {
          tl.to(heroPanel, { width: "100%", duration: 0.8, ease: "power1.in" }, 0)
            .to("[data-hero-shade]", { opacity: 0.55, duration: 0.5 }, 0)
            .to([heroTitle, ...tones[0].ghost ? [tones[0].ghost] : []], { opacity: 0, duration: 0.1 }, 0.02)
            .to("[data-hero-fade]", { opacity: 0, duration: 0.08 }, 0);
        }
        tl.fromTo(line, { x: () => vw() }, { x: () => vw() - (d ? 2 : 1) * rem() - line.offsetWidth, duration: 0.8, ease: "power1.out" }, 0.02);
        films.forEach((f, i) => { if (i) tl.to(f, { opacity: 1, duration: 0.05 }, 0.2 + (i - 1) * 0.24); });
        tl.to(".hero_sci", { opacity: 0, duration: 0.06 }, 0.8).to("[data-hero-labels]", { opacity: 1, duration: 0.08 }, 0.84).to({}, { duration: 0.06 });

        /* ---------- goal portrait grows ---------- */
        if (d) gsap.to("[data-goal-photo]", { scale: 1.48, x: "-2.7rem", ease: "none", scrollTrigger: { trigger: ".goal_main", start: "top 10%", end: "bottom top", scrub: true } });

        /* ---------- goal dims as the dark services section slides over it ---------- */
        if (d) gsap.fromTo("[data-goal-dim]", { opacity: 0 }, { opacity: 0.5, ease: "none", scrollTrigger: { trigger: ".svc", start: "top bottom", end: "top top", scrub: true } });

        /* ---------- services: sticky photo film ---------- */
        if (d) {
          const titles = $$("[data-svc-title]"), panes = $$("[data-svc-pane]"), navs = $$("[data-svc-nav]");
          let prev = 0;
          const stack = makePhotoStack($("[data-stack]"), {
            onIndex: (i) => {
              titles.forEach((t, k) => { t.classList.toggle("is-on", k === i); t.classList.toggle("is-out", k < i); });
              if (i < prev) titles.forEach((t, k) => { if (k > i) t.classList.remove("is-out"); });
              prev = i;
              panes.forEach((p, k) => p.classList.toggle("is-on", k === i));
              navs.forEach((p, k) => p.classList.toggle("is-on", k === i));
            },
          });
          const n = stack.count - 1;
          ScrollTrigger.create({
            trigger: "[data-svc-pin]", start: "top top", end: () => `+=${innerHeight * 2.8}`, pin: true, scrub: true,
            onUpdate: (s) => stack.set(Math.min(n, Math.max(0, (s.progress * 1.1 - 0.05) * n))),
            onRefresh: () => stack.refresh(),
            snap: { snapTo: 1 / n, duration: { min: 0.3, max: 0.8 }, delay: 0.1, ease: "power2.inOut" },
          });
        }

        /* ---------- banner: photo drifts, the heading rises out of it ---------- */
        gsap.fromTo("[data-banner-media]", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: banner, start: "top bottom", end: "bottom top", scrub: true } });
        if (d) gsap.fromTo(th1, { y: () => -innerHeight * 0.34 }, { y: 0, ease: "none", scrollTrigger: { trigger: ".tech_head", start: "top bottom", end: "top 20%", scrub: true, invalidateOnRefresh: true } });

        /* ---------- technology list slider ---------- */
        if (d) {
          const steps = makeStepList({ list: $("[data-tlist]"), rows: $$("[data-trow]"), images: $$("[data-timg]"), counter: $("[data-tcount]") });
          const n = steps.count - 1;
          ScrollTrigger.create({
            trigger: "[data-tech-pin]", start: "top top", end: () => `+=${innerHeight * 2.4}`, pin: true, scrub: true,
            onUpdate: (s) => steps.set(s.progress * n),
            onRefresh: () => steps.refresh(),
            snap: { snapTo: 1 / n, duration: { min: 0.25, max: 0.7 }, delay: 0.1, ease: "power2.inOut" },
          });
        } else tmGo(tm);

        /* ---------- team ---------- */
        const startTyper = () => { if (!typer) typer = makeTyper(typedEl, TEAM.typed, { type: 45, hold: 2200, start: 300 }); };
        if (d) {
          gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-team-pin]", start: "top top", end: "+=75%", pin: true, scrub: true, onLeave: startTyper } })
            .to("[data-team-title]", { y: () => -innerHeight * 0.45, duration: 0.6 }, 0)
            .to("[data-team-media]", { yPercent: -14, duration: 1 }, 0)
            .to("[data-team-fade]", { opacity: 1, duration: 0.6 }, 0.2)
            .to("[data-team-people]", { y: () => -14 * rem(), duration: 0.5 }, 0.25)
            .to("[data-team-bio]", { opacity: 1, duration: 0.3 }, 0.45)
            .fromTo("[data-team-bot]", { opacity: 0, y: () => 3 * rem() }, { opacity: 1, y: 0, duration: 0.35, onStart: startTyper }, 0.6);
        } else ScrollTrigger.create({ trigger: "[data-team-bot]", start: "top 85%", once: true, onEnter: startTyper });

        /* ---------- why choose us ---------- */
        const rings = $$("[data-ring]"), words = $$("[data-w]");
        if (d) {
          gsap.set(rings, { strokeDasharray: 100, strokeDashoffset: 100 });
          gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-why-pin]", start: "top top", end: "+=35%", pin: true, scrub: true } })
            .to(rings, { strokeDashoffset: 0, duration: 0.7, stagger: 0.1 }, 0)
            .fromTo(rings[0], { x: 60 }, { x: -40, duration: 1 }, 0)
            .fromTo(rings[1], { x: -60 }, { x: 40, duration: 1 }, 0);
          gsap.from(words, { yPercent: 60, opacity: 0, duration: 1.3, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: "[data-why-pin]", start: "top 60%", toggleActions: "play none none reverse" } });
        } else gsap.from(words, { y: 40, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: "[data-why-pin]", start: "top 75%", once: true } });

        const bubs = $$("[data-bub]");
        const bowl = $("[data-bowl]");
        if (d) {
          gsap.set(bowl, { strokeDasharray: 100, strokeDashoffset: 100 });
          const drop = gsap.timeline({ paused: true })
            .to(bowl, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0)
            .from(bubs, { y: () => -innerHeight * 1.1, rotation: (i) => (i % 2 ? 40 : -40), duration: 1.5, ease: "bounce.out", stagger: { each: 0.12, from: "random" } }, 0.2);
          ScrollTrigger.create({ trigger: "[data-stats]", start: "top 55%", onEnter: () => drop.play(), onLeaveBack: () => drop.reverse() });
        } else gsap.from(bubs, { scale: 0.4, opacity: 0, duration: 1, ease: "back.out(1.6)", stagger: 0.08, scrollTrigger: { trigger: "[data-stats]", start: "top 80%", once: true } });

        /* ---------- pre-footer stays while the arched footer rises over it ---------- */
        ScrollTrigger.create({ trigger: "[data-pf]", start: "top top", end: "+=100%", pin: true, pinSpacing: false });
        gsap.fromTo("[data-arc-cap]", { scaleY: 1.5 }, { scaleY: 0.55, ease: "none", scrollTrigger: { trigger: ".ft", start: "top bottom", end: "top 30%", scrub: true } });
        gsap.fromTo("[data-pf-media]", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-pf]", start: "top bottom", end: "top top", scrub: true } });
        if (d) gsap.from("[data-pfl]", { yPercent: 50, opacity: 0, duration: 1.3, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: "[data-pf]", start: "top 45%", toggleActions: "play none none reverse" } });

        return () => { syncDetails(); };
      });
      kills.push(() => mm.revert());
    }, R);
    kills.push(() => ctx.revert());
    on("resize", () => syncDetails());

    return () => { hide(true); typer?.destroy(); kills.forEach((k) => k()); };
  }, []);

  return (
    <div className="calder" ref={root}>
      <Preloader />
      <Header />
      <Overlays />
      <Main />
    </div>
  );
}
