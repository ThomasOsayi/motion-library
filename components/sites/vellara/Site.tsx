"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeAgeGate, ageGatePassed } from "@/lib/patterns/age-gate";
import { makeLatheVessel, type LatheVessel } from "@/lib/patterns/lathe-vessel";
import { holdFill } from "@/lib/patterns/hold-fill";
import { paintBrush } from "./art";
import { Chrome, Gate, Loader, Main } from "./Sections";
import { PRODUCTS } from "./content";

gsap.registerPlugin(ScrollTrigger);

const GATE_KEY = "vellara-age-ok";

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
    let alive = true;
    history.scrollRestoration = "manual";
    if (params.has("gate")) { try { sessionStorage.removeItem(GATE_KEY); } catch { /* */ } }
    if (params.get("gate") === "0") { try { sessionStorage.setItem(GATE_KEY, "1"); } catch { /* */ } }

    /* ---------- smooth scroll (fine pointers only) ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.2, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    const scrollToEl = (t: HTMLElement) => {
      if (lenis) lenis.scrollTo(t, { duration: 1.8 });
      else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      e.preventDefault(); scrollToEl(t);
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    /* ---------- chrome tone, scroll thumb, active nav ---------- */
    const tones = $$("[data-tone]"), thumb = $("[data-sbar]"), navs = $$("[data-nav]"), collSec = $("[data-coll]");
    let lastTone = "";
    const chrome = () => {
      const y = 44;
      let tone = "dark";
      for (const s of tones) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) tone = s.dataset.tone!; }
      // the hero turns to paper as the clouds cover it
      if (tone === "dark" && heroCovered) tone = "paper";
      const t = tone === "red" ? "on-red" : tone === "paper" ? "on-paper" : "on-dark";
      if (t !== lastTone) { R.classList.remove("on-red", "on-paper", "on-dark"); R.classList.add(t); lastTone = t; }
      const max = document.documentElement.scrollHeight - innerHeight;
      thumb.style.setProperty("--sy", `${(max > 0 ? scrollY / max : 0) * (innerHeight - 100)}px`);
      const cr = collSec.getBoundingClientRect();
      const inColl = cr.top < innerHeight * .5;
      navs.forEach((n) => n.classList.toggle("is-active", (n.dataset.nav === "collection") === inColl));
    };
    let heroCovered = false;
    on("scroll", chrome, { passive: true });
    on("resize", chrome);
    chrome();

    /* ---------- audio: a soft generated drone, off by default ---------- */
    const audioBtn = $("[data-audio]");
    let ac: AudioContext | null = null, gain: GainNode | null = null;
    const toggleAudio = () => {
      const onNow = !audioBtn.classList.contains("is-on");
      audioBtn.classList.toggle("is-on", onNow); audioBtn.setAttribute("aria-pressed", String(onNow));
      if (!ac) {
        ac = new AudioContext(); gain = ac.createGain(); gain.gain.value = 0;
        const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
        [110, 164.8, 220.6].forEach((f, i) => { const o = ac!.createOscillator(); o.type = i ? "sine" : "triangle"; o.frequency.value = f; o.detune.value = (i - 1) * 6; o.connect(lp); o.start(); });
        lp.connect(gain); gain.connect(ac.destination);
      }
      ac.resume();
      gain!.gain.cancelScheduledValues(ac.currentTime);
      gain!.gain.linearRampToValueAtTime(onNow ? .05 : 0, ac.currentTime + .8);
    };
    audioBtn.addEventListener("click", toggleAudio);
    kills.push(() => { audioBtn.removeEventListener("click", toggleAudio); ac?.close(); });

    /* ---------- hero brush ---------- */
    const brush = $<HTMLCanvasElement>("[data-brush]");
    paintBrush(brush);
    let bw = innerWidth;
    on("resize", () => { if (innerWidth !== bw) { bw = innerWidth; paintBrush(brush); } });

    /* ---------- 3D: coupe + bottle ---------- */
    const coupeCv = $<HTMLCanvasElement>("[data-coupe]"), bottleCv = $<HTMLCanvasElement>("[data-bottle]");
    let coupe: LatheVessel | null = null, bottle: LatheVessel | null = null;
    try {
      coupe = makeLatheVessel(coupeCv, { kind: "coupe", liquid: PRODUCTS[0].liquid, rim: "#3d4245", tint: "#dfe3e4", fill: RM ? .9 : 0, reduced: RM, spin: .15, frame: .7, pointer: FINE });
      bottle = makeLatheVessel(bottleCv, { kind: "bottle", liquid: PRODUCTS[0].liquid, fill: .86, reduced: RM, spin: .3, pointer: FINE, frame: .95, label: { title: "VELLARA", sub: `VESPRO ${PRODUCTS[0].no}` } });
      bottle.setPose({ tiltZ: -.12 });
      kills.push(() => { coupe?.kill(); bottle?.kill(); });
    } catch { /* no WebGL: the page still reads */ }

    /* ---------- collection carousel ---------- */
    const titleEl = $("[data-coll-title]"), info = { no: $("[data-ci-no]"), abv: $("[data-ci-abv]"), vol: $("[data-ci-vol]") };
    const sidePrev = $("button.coll_side.l span"), sideNext = $("button.coll_side.r span");
    let cur = 0, busy = false;
    const charsHtml = (s: string) => `<span class="chs" aria-label="${s}">${[...s].map((c) => `<span class="ch" aria-hidden="true">${c === " " ? "&nbsp;" : c}</span>`).join("")}</span>`;
    const go = (dir: 1 | -1) => {
      if (busy) return; busy = true;
      cur = (cur + dir + PRODUCTS.length) % PRODUCTS.length;
      const p = PRODUCTS[cur], prev = PRODUCTS[(cur - 1 + PRODUCTS.length) % PRODUCTS.length], next = PRODUCTS[(cur + 1) % PRODUCTS.length];
      const swap = () => {
        titleEl.innerHTML = p.title.map((l) => `<span class="ln">${charsHtml(l)}</span>`).join("");
        sidePrev.innerHTML = prev.short; sideNext.innerHTML = next.short;
        info.no.textContent = p.no; info.abv.textContent = p.abv; info.vol.textContent = p.vol;
        bottle?.setLabel({ title: "VELLARA", sub: `VESPRO ${p.no}` });
      };
      bottle?.setLiquid(p.liquid, RM ? 0 : .7);
      coupe?.setLiquid(p.liquid, 0);
      if (RM) { swap(); busy = false; return; }
      const tl = gsap.timeline({ onComplete: () => { busy = false; } });
      tl.to($$(".ch", titleEl), { yPercent: -60 * dir, opacity: 0, duration: .35, ease: "power2.in", stagger: { each: .015, from: dir > 0 ? "start" : "end" } })
        .to(bottleState, { spin: bottleState.spin + Math.PI * 2 * dir, duration: 1.1, ease: "power3.inOut" }, 0)
        .add(swap)
        .from(() => $$(".ch", titleEl), { yPercent: 60 * dir, opacity: 0, duration: .55, ease: "power3.out", stagger: { each: .02, from: dir > 0 ? "start" : "end" } });
    };
    const bottleState = { y: 0, spin: 0, tilt: -.12, scale: 1 };
    const applyBottle = () => bottle?.setPose({ y: bottleState.y, rotY: bottleState.spin, tiltZ: bottleState.tilt, scale: bottleState.scale });
    if (!RM) gsap.ticker.add(applyBottle), kills.push(() => gsap.ticker.remove(applyBottle));
    $$("[data-coll-prev]").forEach((b) => { const f = () => go(-1); b.addEventListener("click", f); kills.push(() => b.removeEventListener("click", f)); });
    $$("[data-coll-next]").forEach((b) => { const f = () => go(1); b.addEventListener("click", f); kills.push(() => b.removeEventListener("click", f)); });
    on("keydown", (e) => {
      const r = collSec.getBoundingClientRect();
      if (r.top > innerHeight * .5 || r.bottom < innerHeight * .5) return;
      if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
    });
    // swipe on the bottle
    let sx0 = 0;
    const ts = (e: TouchEvent) => { sx0 = e.touches[0].clientX; };
    const te = (e: TouchEvent) => { const d = e.changedTouches[0].clientX - sx0; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); };
    const pin = $("[data-coll-pin]");
    pin.addEventListener("touchstart", ts, { passive: true }); pin.addEventListener("touchend", te);
    kills.push(() => { pin.removeEventListener("touchstart", ts); pin.removeEventListener("touchend", te); });

    /* ---------- hold & pour ---------- */
    let scrollFill = 0, heldFill = 0;
    const holdBtn = $("[data-hold]");
    const syncFill = () => coupe?.setFill(Math.max(scrollFill, heldFill));
    const hold = holdFill(holdBtn, { rate: .4, onProgress: (p) => { heldFill = .3 + p * .62; if (p > 0) syncFill(); } });
    kills.push(() => hold.kill());

    /* ---------- reduced motion: static page ---------- */
    const ldr = $("[data-ldr]"), gateEl = $("[data-gate]");
    if (RM) {
      R.classList.add("is-static");
      ldr.style.display = "none";
      hold.set(1);
      const g = makeAgeGate(gateEl, { key: GATE_KEY, reduced: true, onPass: () => lock(false) });
      if (!ageGatePassed(GATE_KEY)) { lock(true); g.show(); }
      kills.push(() => g.kill());
      return () => { alive = false; kills.forEach((k) => k()); };
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* hero: clouds rise and cover the night, the title lifts away */
      const heroT = $("[data-hero-t]"), cloud = $("[data-cloud]");
      gsap.set(cloud, { y: 0, yPercent: 82 });
      gsap.timeline({ scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "+=110%", pin: true, scrub: true, onUpdate: (s) => { heroCovered = s.progress > .82; } } })
        .fromTo(cloud, { yPercent: 82 }, { yPercent: 0, ease: "none", duration: 1, immediateRender: false }, 0)
        .to(heroT, { y: () => -innerHeight * .28, ease: "none", duration: .8 }, 0)
        .to(brush, { x: () => -innerWidth * .06, ease: "none", duration: 1 }, 0);

      /* serve card: rises over the red, the coupe pours with scroll */
      const card = $("[data-serve-card]");
      gsap.timeline({ scrollTrigger: { trigger: "[data-serve]", start: "top top", end: "+=150%", pin: true, scrub: true,
        onUpdate: (s) => { scrollFill = gsap.utils.clamp(0, .3, (s.progress - .45) * .6); syncFill(); } } })
        .fromTo(card, { y: () => innerHeight * .9 }, { y: 0, ease: "power2.out", duration: .45 }, 0)
        .fromTo(coupeCv, { opacity: 0, y: () => innerHeight * .4 }, { opacity: 1, y: 0, ease: "power2.out", duration: .4 }, .15)
        .fromTo(".serve_side", { opacity: 0 }, { opacity: 1, duration: .2 }, .3)
        .fromTo(holdBtn, { scale: 0 }, { scale: 1, ease: "back.out(2)", duration: .15 }, .5)
        .to({}, { duration: .4 });

      /* collection: the bottle rises out of frame spinning, the title types in behind it */
      gsap.timeline({ scrollTrigger: { trigger: collSec, start: "top top", end: "+=100%", pin: true, scrub: true } })
        .fromTo(bottleState, { y: -3.6, spin: -Math.PI * 1.5, tilt: .5, scale: .8 }, { y: 0, spin: 0, tilt: -.12, scale: 1, ease: "power2.out", duration: .7 }, 0)
        .fromTo(() => $$(".ch", titleEl), { opacity: 0, yPercent: 50 }, { opacity: 1, yPercent: 0, stagger: { each: .02, from: "center" }, duration: .3, ease: "power2.out" }, .2)
        .fromTo(".coll_side, .coll_info, .coll_arrows", { opacity: 0 }, { opacity: 1, duration: .2 }, .5)
        .to({}, { duration: .3 });

      /* non-pinning triggers after the pins */
      // story: panels and captions drift at their own speeds, photos parallax inside their frames
      $$("[data-page]").forEach((pg) => {
        $$("[data-speed]", pg).forEach((el) => {
          const sp = +(el.dataset.speed || 0); if (!sp) return;
          gsap.fromTo(el, { y: () => -sp * innerHeight * .22 }, { y: () => sp * innerHeight * .22, ease: "none", scrollTrigger: { trigger: pg, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
        });
        $$("[data-pn-in]", pg).forEach((el) => {
          if (el.parentElement!.classList.contains("is-art")) return;
          gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el.parentElement!, start: "top bottom", end: "bottom top", scrub: true } });
        });
        $$("[data-pn]", pg).forEach((el) => gsap.from(el, { opacity: 0, scale: .96, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
        $$("[data-cap]", pg).forEach((el) => gsap.from(el, { opacity: 0, x: -24, duration: .8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
      });
      const sun = R.querySelector("[data-sun]");
      if (sun) gsap.fromTo(sun, { scale: .7, transformOrigin: "500px 330px" }, { scale: 1.08, ease: "none", scrollTrigger: { trigger: ".p3", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo("[data-streaks] svg", { yPercent: -30 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: "[data-streaks]", start: "top bottom", end: "bottom bottom", scrub: true } });

      // red headline, taste copy, serves, retail
      const charsIn = (sel: string, trig: string) => gsap.from(`${sel} .ch`, { opacity: 0, yPercent: 60, duration: .8, ease: "power3.out", stagger: { each: .025, from: "center" }, scrollTrigger: { trigger: trig, start: "top 80%", once: true } });
      charsIn("[data-red-h]", "[data-red-h]");
      charsIn("[data-retail-h]", "[data-retail-h]");
      $$("[data-rv]").forEach((el) => gsap.from(el, { opacity: 0, y: 24, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
      gsap.from("[data-sv]", { opacity: 0, y: 60, duration: 1, ease: "power3.out", stagger: .12, scrollTrigger: { trigger: ".serves_grid", start: "top 85%", once: true } });

      kills.push(() => mm.revert());
    }, R);
    kills.push(() => ctx.revert());

    /* ---------- intro: loader, age gate, hero title ---------- */
    lock(true);
    const heroChars = $$(".hero .ch");
    gsap.set(heroChars, { opacity: 0, yPercent: 40 });
    gsap.set("[data-logo], [data-menu], .audio, .sbar", { opacity: 0 });
    const intro = () => {
      if (!alive) return;
      lock(false);
      ScrollTrigger.refresh();
      const tl = gsap.timeline();
      tl.to(heroChars, { opacity: 1, yPercent: 0, duration: 1.1, ease: "power3.out", stagger: { each: .035, from: "center" } }, .1)
        .fromTo("[data-menu]", { opacity: 0, scaleX: .2, transformOrigin: "30% 50%" }, { opacity: 1, scaleX: 1, duration: .8, ease: "power3.inOut" }, .4)
        .to("[data-logo], .audio, .sbar", { opacity: 1, duration: .8 }, .6)
        .from(".hero_cloud svg", { yPercent: 40, duration: 1.6, ease: "power3.out" }, .2);
    };
    const gate = makeAgeGate(gateEl, { key: GATE_KEY, onPass: intro });
    kills.push(() => gate.kill());
    const passed = ageGatePassed(GATE_KEY);
    const fill = $("[data-ldr-fill]");
    const lt = gsap.timeline();
    lt.to(fill, { strokeDashoffset: 0, duration: params.has("fast") ? .2 : 1.6, ease: "power2.inOut" })
      .to(ldr, { opacity: 0, duration: .5, ease: "power1.out", onComplete: () => { ldr.style.display = "none"; if (!passed) gate.show(); } }, "+=.2");
    kills.push(() => lt.kill());

    return () => { alive = false; kills.forEach((k) => k()); };
  }, []);

  return (
    <div className="vellara on-dark" ref={root}>
      <Loader />
      <Gate />
      <Chrome />
      <main><Main /></main>
    </div>
  );
}
