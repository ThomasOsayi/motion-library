"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { attachTiltLines } from "@/lib/patterns/tilt-lines";
import { attachSkewEdges } from "@/lib/patterns/skew-edges";
import { attachLayerZoom, layersFromDepth } from "@/lib/patterns/layer-zoom";
import { Chrome, Footer, Franchise, Hero, Loader, Products, Start, Steps, Support } from "./Sections";
import { FRANCHISE, STEPS } from "./content";
import { makeAmbience } from "./sound";

gsap.registerPlugin(ScrollTrigger);

const c01 = (v: number) => Math.max(0, Math.min(1, v));
const map = (v: number, a: number, b: number, x: number, y: number) => x + (y - x) * c01((v - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector(s) as T;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll(s)] as T[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const setVh = () => R.style.setProperty("--vh", `${innerHeight}px`);
    setVh();
    let lastW = innerWidth;
    on("resize", () => { if (innerWidth !== lastW || FINE) { lastW = innerWidth; setVh(); } });

    wireMenu();
    wireFilm();
    wireSound();
    wireTabs();

    if (RM) {
      R.classList.add("is-static", "is-ready");
      $("[data-ld]").style.display = "none";
      $$<HTMLElement>("[data-sup-i]").forEach((e) => e.classList.add("is-on"));
      return () => kills.forEach((k) => k());
    }

    history.scrollRestoration = "manual";
    let lenis: Lenis | null = null;
    if (FINE) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const scrollToEl = (t: HTMLElement) => { if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: "smooth" }); };
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      e.preventDefault(); scrollToEl(t);
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    const ctx = gsap.context(() => {
      /* ---------- hero: layered street drifts apart and pushes in ---------- */
      const hero = $("[data-hero]");
      const zoom = attachLayerZoom({ trigger: hero, layers: layersFromDepth($$("[data-scene] .lw"), { lag: 0.34, push: 0.16, origin: "50% 88%" }), scrub: true });
      kills.push(() => zoom.kill());
      gsap.to("[data-hero-title]", { yPercent: -40, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-down]", { opacity: 0, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "20% top", scrub: true } });
      $("[data-down]").addEventListener("click", () => scrollToEl($("[data-prod]")));
      ScrollTrigger.create({ trigger: hero, start: "55% top", end: "max", onEnter: () => R.classList.add("is-past"), onLeaveBack: () => R.classList.remove("is-past"), onRefresh: (s) => R.classList.toggle("is-past", s.progress > 0) });

      /* ---------- products: tilted headline, cup rises and sticks, products pop out ---------- */
      kills.push(attachTiltLines($$("[data-tl]")));
      const cup = $("[data-cup]");
      gsap.fromTo(cup, { y: () => innerHeight * 0.45, scale: 0.72 }, { y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: "[data-cupzone]", start: "top bottom", end: "top 35%", scrub: true, invalidateOnRefresh: true } });
      const items = $$("[data-item]");
      gsap.set(items, { yPercent: 40, scale: 0.4, opacity: 0 });
      const pop = gsap.timeline({ repeat: -1, paused: true });
      items.forEach((it) => {
        pop.to(it, { yPercent: -95, scale: 1, opacity: 1, rotation: gsap.utils.random(-8, 8), duration: 0.55, ease: "back.out(1.6)" })
          .to(it, { yPercent: -105, duration: 0.7, ease: "sine.inOut" })
          .to(it, { yPercent: 40, scale: 0.4, opacity: 0, rotation: 0, duration: 0.35, ease: "power2.in" });
      });
      ScrollTrigger.create({ trigger: "[data-prod]", start: "top 70%", end: "bottom top", onToggle: (s) => (s.isActive && innerWidth < 821 ? pop.play() : pop.pause()) });
      kills.push(() => pop.kill());
      gsap.fromTo(".nook .p-chip", { xPercent: 0, yPercent: 0, rotation: 10, scale: 0.9 }, { xPercent: -95, yPercent: 60, rotation: -10, scale: 1.15, ease: "none", scrollTrigger: { trigger: "[data-prod]", start: "top bottom", end: "bottom top", scrub: true } });

      /* ---------- franchising: sloped edges, swinging lines, pin badge counts up, 3D photo ---------- */
      const fr = $("[data-fr]");
      kills.push(attachSkewEdges(fr, {}));
      const pin = $("[data-pin]"), pinN = $("[data-pin-n]");
      kills.push(attachTiltLines($$("[data-fl]"), {
        onProgress: (p, _el, i) => {
          if (i !== 1) return;
          pinN.textContent = String(Math.floor(map(p, 0.2, 0.6, 0, FRANCHISE.shops)));
          if (innerWidth < 821) { pin.style.transform = ""; pin.style.opacity = "1"; return; }
          pin.style.opacity = String(map(p, 0.15, 0.35, 0, 1));
          pin.style.transform = `translate(${map(p, 0, 1, 60, -40)}px, ${map(p, 0, 1, 40, -60)}px) rotate(${map(p, 0, 1, 14, -10)}deg) scale(${map(p, 0.15, 0.45, 0.3, 1)})`;
        },
      }));
      const photo = $("[data-photo]"), photoI = $("[data-photo-i]");
      gsap.matchMedia().add("(min-width: 821px)", () => {
        const st = ScrollTrigger.create({
          trigger: photo, start: "top bottom", endTrigger: "[data-list]", end: "top top",
          onUpdate: (s) => renderPhoto(s.progress), onRefresh: (s) => renderPhoto(s.progress),
        });
        return () => { st.kill(); photoI.style.transform = ""; photoI.style.opacity = ""; };
      });
      function renderPhoto(p: number) {
        const y = map(p, 0, 1, 120, -60), z = Math.min(40, map(p, 0, 0.6, -260, 40)), ry = Math.max(0, map(p, 0, 0.5, 16, 0)), rx = map(p, 0, 0.5, 9, 0), rz = map(p, 0, 0.5, -3, 0);
        const s = map(p, 0.35, 1, 0.9, 1.12);
        photoI.style.opacity = String(map(p, 0, 0.25, 0, 1));
        photoI.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${s.toFixed(3)})`;
      }
      gsap.set($$("[data-li]"), { opacity: 0, yPercent: 40 });
      gsap.set($$("[data-btns] .btn"), { opacity: 0, yPercent: 60 });
      ScrollTrigger.create({ trigger: "[data-list]", start: "top 85%", once: true, onEnter: () => {
        gsap.to($$("[data-li]"), { opacity: 1, yPercent: 0, duration: 0.6, stagger: 0.15, ease: "expo.out" });
        gsap.to($$("[data-btns] .btn"), { opacity: 1, yPercent: 0, duration: 0.6, stagger: 0.15, delay: 0.4, ease: "expo.out" });
      } });

      /* ---------- steps: title, money drifts, sticky stage scrolls through three panels ---------- */
      kills.push(attachTiltLines($$("[data-sl]")));
      gsap.fromTo(".nook .st-bill", { xPercent: -20, yPercent: 0, rotation: 18, scale: 1 }, { xPercent: 160, yPercent: 120, rotation: -14, scale: 0.8, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top bottom", end: "top -60%", scrub: true } });
      gsap.fromTo(".nook .st-coin", { yPercent: 200, rotation: -30 }, { yPercent: -260, rotation: 60, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top bottom", end: "top -60%", scrub: true } });
      const track = $("[data-track]"), lis = $$("[data-step]"), days = $("[data-days]"), daysN = $("[data-days-n]"), bld = $("[data-build]");
      let cur = -1;
      const renderSteps = (p: number) => {
        const s = p * 3, i = Math.min(2, Math.floor(s)), f = s - i;
        const o = Math.min(2, i + (i < 2 ? smooth(c01((f - 0.72) / 0.28)) : 0));
        track.style.transform = `translate3d(0, ${(-o * 100).toFixed(3)}%, 0)`;
        const act = Math.min(2, Math.round(o));
        if (act !== cur) { cur = act; lis.forEach((l, k) => l.classList.toggle("is-on", k === act)); }
        const f3 = c01(s - 2);
        const left = Math.max(1, Math.round(30 - (f3 / 0.75) * 29));
        if (f3 > 0.82) { days.classList.add("is-ready"); days.innerHTML = `<b>${STEPS.ready}</b>`; }
        else { if (days.classList.contains("is-ready")) { days.classList.remove("is-ready"); days.innerHTML = `<b data-days-n>${left}</b> ${STEPS.days}`; } const n = days.querySelector("b"); if (n) n.textContent = String(left); }
        bld.dataset.build = String(Math.min(4, Math.floor((f3 / 0.8) * 5)));
      };
      void daysN;
      const stSt = ScrollTrigger.create({ trigger: "[data-st-wrap]", start: "top top", end: "bottom bottom", onUpdate: (s) => renderSteps(s.progress), onRefresh: (s) => renderSteps(s.progress) });
      kills.push(() => stSt.kill());
      lis.forEach((l, k) => l.addEventListener("click", () => {
        const st = stSt; const y = st.start + (st.end - st.start) * ((k + 0.35) / 3);
        if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: "smooth" });
      }));

      /* ---------- start now ---------- */
      gsap.fromTo($$("[data-snl]"), { yPercent: 60, opacity: 0, rotateX: -40 }, { yPercent: 0, opacity: 1, rotateX: 0, duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: "[data-start]", start: "top 65%", toggleActions: "play none none reverse" } });

      /* ---------- support: sunset stage, four items take turns ---------- */
      const supItems = $$("[data-sup-i]");
      let supCur = -1;
      const showSup = (k: number, instant = false) => {
        if (k === supCur) return;
        const prev = supItems[supCur]; supCur = k;
        if (prev) {
          prev.classList.remove("is-on");
          gsap.to(prev.querySelector(".sup-text"), { opacity: 0, y: -40, rotateX: -28, filter: "blur(6px)", duration: instant ? 0 : 0.6, ease: "power2.in", overwrite: true });
          gsap.to(prev.querySelectorAll(".m"), { opacity: 0, scale: 0.6, filter: "blur(14px)", duration: instant ? 0 : 0.6, stagger: 0.06, ease: "power2.in", overwrite: true });
        }
        const it = supItems[k]; if (!it) return;
        it.classList.add("is-on");
        gsap.fromTo(it.querySelector(".sup-text"), { opacity: 0, y: 60, rotateX: 32, filter: "blur(6px)" }, { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", duration: instant ? 0 : 1.1, delay: instant ? 0 : 0.25, ease: "expo.out", overwrite: true });
        gsap.fromTo(it.querySelectorAll(".m"), { opacity: 0, scale: 1.5, filter: "blur(15px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: instant ? 0 : 1.2, delay: instant ? 0 : 0.2, stagger: 0.15, ease: "expo.out", overwrite: true, clearProps: "filter" });
      };
      gsap.set($$(".nook .sup-text, .nook .sup-item .m"), { opacity: 0 });
      gsap.matchMedia().add({ d: "(min-width: 821px)", m: "(max-width: 820px)" }, (c) => {
        if (c.conditions!.d) {
          const st = ScrollTrigger.create({ trigger: "[data-sup-wrap]", start: "top top", end: "bottom bottom",
            onUpdate: (s) => showSup(Math.min(3, Math.floor(s.progress * 4 * 0.999 + 0.0001))),
            onLeaveBack: () => showSup(0) });
          ScrollTrigger.create({ trigger: "[data-sup-wrap]", start: "top 60%", once: true, onEnter: () => showSup(0) });
          return () => st.kill();
        }
        ScrollTrigger.create({ trigger: "[data-sup-wrap]", start: "top 70%", once: true, onEnter: () => showSup(0) });
        const prev = () => showSup((supCur + 3) % 4), next = () => showSup((supCur + 1) % 4);
        const pb = $("[data-sup-prev]"), nb = $("[data-sup-next]");
        pb.addEventListener("click", prev); nb.addEventListener("click", next);
        return () => { pb.removeEventListener("click", prev); nb.removeEventListener("click", next); };
      });
      // idle float on media
      $$(".nook .sup-item .m").forEach((m, k) => gsap.to(m, { y: k % 2 ? 12 : -12, rotation: k % 2 ? 3 : -3, duration: 2.4 + (k % 3) * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1 }));

      /* ---------- footer scene settles ---------- */
      gsap.fromTo(".nook .ft-scene", { scale: 1.12, yPercent: 6 }, { scale: 1, yPercent: 0, ease: "none", transformOrigin: "50% 100%", scrollTrigger: { trigger: "[data-ft]", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    kills.push(() => ctx.revert());

    /* ---------- loader: orange curtain, logo, curtain drops and the street settles ---------- */
    const ld = $("[data-ld]"), ldc = $("[data-ld-c]");
    let visited = false;
    try { visited = !!sessionStorage.getItem("nk-visited"); sessionStorage.setItem("nk-visited", "1"); } catch {}
    const skip = params.get("intro") === "0";
    const reveal = () => {
      R.classList.add("is-ready");
      const tl = gsap.timeline();
      const layers = $$("[data-scene] .lw");
      tl.fromTo(layers, { scale: (i: number) => 1.14 - i * 0.02, yPercent: (i: number) => (i === 3 ? 22 : 0) }, { scale: 1, yPercent: 0, duration: 1.9, ease: "expo.out", stagger: 0.05, clearProps: "scale" }, 0)
        .fromTo(".nook .hl-i", { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.09, ease: "expo.out" }, 0.25)
        .fromTo(".nook .ch > *", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out", clearProps: "transform,opacity" }, 0.45)
        .fromTo(".nook .film", { xPercent: 120 }, { xPercent: 0, duration: 1.1, ease: "expo.out", clearProps: "transform" }, 0.7)
        .fromTo(".nook .h-down", { scale: 0 }, { scale: 1, duration: 0.8, ease: "back.out(2)", clearProps: "transform" }, 0.9);
      kills.push(() => tl.kill());
    };
    if (skip) { ld.style.display = "none"; reveal(); ScrollTrigger.refresh(); }
    else {
      R.classList.add("is-locked"); lenis?.stop(); scrollTo(0, 0);
      const tl = gsap.timeline({ onComplete: () => { ld.style.display = "none"; R.classList.remove("is-locked"); lenis?.start(); ScrollTrigger.refresh(); } });
      tl.fromTo(ldc, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: visited ? 0.3 : 0.6, ease: "expo.out", delay: 0.15 })
        .to({}, { duration: visited ? 0.15 : 0.7 })
        .to(ld, { yPercent: 100, duration: 0.9, ease: "power2.inOut" })
        .add(reveal, "-=0.75");
      kills.push(() => tl.kill());
    }

    return () => { kills.forEach((k) => k()); };

    /* ---------- menu pill ---------- */
    function wireMenu() {
      const m = $("[data-menu]"), tg = $("[data-menu-tg]"), pos = $("[data-menu-pos]"), links = $$("[data-menu-a]");
      const place = (a: HTMLElement) => { pos.style.transform = `translateY(${a.offsetTop + a.offsetHeight / 2 - 4}px)`; };
      const set = (v: boolean) => { m.classList.toggle("is-open", v); tg.setAttribute("aria-expanded", String(v)); if (v) place(links.find((l) => l.classList.contains("is-on")) || links[0]); };
      tg.addEventListener("click", () => set(!m.classList.contains("is-open")));
      links.forEach((a) => {
        a.addEventListener("mouseenter", () => place(a));
        a.addEventListener("click", () => { links.forEach((l) => l.classList.toggle("is-on", l === a)); set(false); });
      });
      m.addEventListener("mouseleave", () => { const a = links.find((l) => l.classList.contains("is-on")); if (a) place(a); });
      const onDoc = (e: MouseEvent) => { if (!m.contains(e.target as Node)) set(false); };
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") set(false); };
      document.addEventListener("click", onDoc); window.addEventListener("keydown", onKey);
      kills.push(() => { document.removeEventListener("click", onDoc); window.removeEventListener("keydown", onKey); });
    }

    /* ---------- film modal ---------- */
    function wireFilm() {
      const fm = $("[data-film]");
      const open = () => { fm.classList.add("is-open"); fm.setAttribute("aria-hidden", "false"); };
      const close = () => { fm.classList.remove("is-open"); fm.setAttribute("aria-hidden", "true"); };
      $("[data-film-open]").addEventListener("click", open);
      $$("[data-film-close]").forEach((b) => b.addEventListener("click", close));
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
      window.addEventListener("keydown", onKey); kills.push(() => window.removeEventListener("keydown", onKey));
    }

    /* ---------- ambient street sound (off by default) ---------- */
    function wireSound() {
      const b = $("[data-sound]");
      let amb: ReturnType<typeof makeAmbience> | null = null;
      b.addEventListener("click", () => {
        const onNow = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(onNow));
        if (onNow) { amb = amb ?? makeAmbience(); amb.start(); } else amb?.stop();
      });
      kills.push(() => amb?.close());
    }

    /* ---------- pack tabs ---------- */
    function wireTabs() {
      const fmt = $$("[data-fmt]"), packs = $$("[data-pack]"), arts = $$("[data-fmt-art]"), price = $("[data-price]");
      fmt.forEach((b, k) => b.addEventListener("click", () => { fmt.forEach((x) => x.classList.toggle("is-on", x === b)); arts.forEach((a, j) => a.classList.toggle("is-off", j !== k)); }));
      packs.forEach((b, k) => b.addEventListener("click", () => {
        packs.forEach((x) => x.classList.toggle("is-on", x === b));
        price.textContent = STEPS.packs[k].price;
        gsap.fromTo(price, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out" });
      }));
    }
  }, []);

  return (
    <div className="nook" ref={root}>
      <Loader />
      <Chrome />
      <main>
        <Hero />
        <Products />
        <Franchise />
        <Steps />
        <Start />
        <Support />
      </main>
      <Footer />
    </div>
  );
}
