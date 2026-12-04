"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { scatterGather } from "@/lib/patterns/scatter-gather";
import { wedgeReveal } from "@/lib/patterns/wedge-reveal";
import { makeCoinDrop } from "@/lib/patterns/coin-drop";
import { CookieBar, Header, Main, Notice } from "./Sections";
import { SWAP } from "./content";

gsap.registerPlugin(ScrollTrigger);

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
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const store = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} } };

    let lenis: Lenis | null = null;
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };

    /* ---------- header: transparent over the hero top, solid red bar once scrolled ---------- */
    const hd = $("[data-hd]");
    const onScroll = () => hd.classList.toggle("is-solid", scrollY > 8);
    onScroll(); on("scroll", onScroll, { passive: true });

    /* ---------- menu: full-screen red sheet, rows rise in ---------- */
    const menu = $("[data-menu]"), mBtn = $("[data-menu-btn]");
    const setMenu = (open: boolean) => {
      R.classList.toggle("menu-open", open);
      menu.setAttribute("aria-hidden", String(!open)); mBtn.setAttribute("aria-expanded", String(open));
      mBtn.setAttribute("aria-label", open ? "Close menu" : "Menu");
      lock(open);
      if (open && !RM) gsap.fromTo($$("[data-mn-row], .mn_top", menu), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "expo.out", stagger: 0.03, delay: 0.1, overwrite: true });
    };
    const onMenuClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-menu-btn]")) { setMenu(!R.classList.contains("menu-open")); return; }
      if (t.closest("[data-menu-close]")) setMenu(false);
    };
    R.addEventListener("click", onMenuClick); kills.push(() => R.removeEventListener("click", onMenuClick));
    on("keydown", (e) => { if (e.key === "Escape" && R.classList.contains("menu-open")) setMenu(false); });

    /* ---------- regulatory-style notice (here: a replica notice), then the cookie bar ---------- */
    const notice = $("[data-notice]"), cookie = $("[data-cookie]");
    const skip = params.get("notice") === "0";
    const showCookie = () => { if (!store.get("kova-cookie") && !skip) cookie.classList.add("is-on"); };
    if (skip || store.get("kova-notice")) { notice.remove(); showCookie(); }
    else {
      lock(true);
      gsap.delayedCall(RM ? 0 : 1.6, () => notice.classList.add("is-on"));
      $$("[data-notice-close]", notice).forEach((b) => b.addEventListener("click", () => {
        store.set("kova-notice", "1");
        notice.classList.remove("is-on"); notice.classList.add("is-off");
        lock(false); setTimeout(() => { notice.remove(); showCookie(); }, 450);
      }));
    }
    $("[data-cookie-ok]").addEventListener("click", () => { store.set("kova-cookie", "1"); cookie.classList.remove("is-on"); });

    /* ---------- converter (sample rate) ---------- */
    const swIn = $<HTMLInputElement>("[data-sw-in]"), swOut = $("[data-sw-out]");
    const conv = () => { const v = parseFloat(swIn.value.replace(",", ".")) || 0; swOut.textContent = (v * SWAP.rate).toFixed(2).replace(".", ","); };
    swIn.addEventListener("input", conv); kills.push(() => swIn.removeEventListener("input", conv));

    const coins = makeCoinDrop($("[data-sw-pile]"), $$("[data-tok]"), { gravity: 2400, interval: 38, bounce: 0.2 });
    kills.push(() => coins.kill());

    if (RM) {
      R.classList.add("is-static");
      requestAnimationFrame(() => coins.settle());
      return () => kills.forEach((k) => k());
    }

    /* ---------- smooth scroll (fine pointers) ---------- */
    if (FINE) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
      if (R.classList.contains("is-locked")) lenis.stop();
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    const ctx = gsap.context(() => {
      /* ---------- intro: hero letters rise, store outlines fill, the discs drift in ---------- */
      const intro = gsap.timeline({ delay: 0.15 });
      intro.fromTo(".kova .hero_h .ch", { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.022 })
        .fromTo(".kova [data-hero-fade]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.25)
        .fromTo(".kova .hero .store", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.35)
        .fromTo(".kova [data-discs]", { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out" }, 0.9)
        .fromTo(".kova [data-disc]", { y: (i) => 120 + i * 40 }, { y: 0, duration: 2.2, ease: "expo.out", stagger: 0.08 }, 0.9);

      /* idle float + scroll parallax for the discs */
      $$("[data-disc] > i").forEach((d, i) => {
        gsap.to(d, { y: i % 2 ? 26 : -22, rotate: i % 2 ? 4 : -3, duration: 3.6 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
      gsap.to("[data-disc]", { yPercent: (i) => -40 - i * 18, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".kova .hero_c", { y: () => innerHeight * 0.18, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });

      /* ---------- unify: cards float up around the headline, gather into a stack, leave ---------- */
      kills.push(scatterGather({ wrap: $("[data-uni]"), stage: $("[data-uni-stage]"), items: $$("[data-uni-item]"), title: $("[data-uni-title]"), rise: 1.05, spread: 1.7, stackY: -0.2, exitY: -1.1, titleScale: 0.7, start: "top 70%", end: "bottom bottom" }));

      /* ---------- verbs: words arrive one by one and the stack recentres ---------- */
      const words = $$("[data-vb-w]"), list = $(".kova .vb_list");
      const lh = () => words[0].offsetHeight;
      gsap.timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { trigger: "[data-vb]", start: "top bottom", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } })
        .fromTo(words[0], { y: () => innerHeight * 0.6, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0)
        .fromTo(list, { y: () => lh() }, { y: () => lh() / 2, duration: 1, ease: "power2.inOut" }, 1.4)
        .fromTo(words[1], { y: () => innerHeight * 0.5, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 1.2)
        .to(list, { y: 0, duration: 1, ease: "power2.inOut" }, 2.6)
        .fromTo(words[2], { y: () => innerHeight * 0.5, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 2.4)
        .to({}, { duration: 0.8 });

      /* ---------- app: accounts collapse into a stack, the stack becomes the app, features cycle ---------- */
      const accs = $$(".kova .ap_acc"), feats = $$("[data-ap-feat]"), steps = $$("[data-ap-step]");
      const stepsBox = $("[data-ap-steps]");
      const gap = () => accs[0].offsetHeight + 10;
      gsap.set(feats, { autoAlpha: 0 });
      const ap = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: {
        trigger: "[data-ap]", start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true,
        onUpdate: (s) => {
          const k = s.progress < 0.36 ? -1 : Math.min(4, Math.floor((s.progress - 0.36) / 0.128));
          steps.forEach((st, i) => st.classList.toggle("is-on", i === k || (k < 0 && i === 0)));
          stepsBox.classList.toggle("is-in", s.progress > 0.04);
        } } });
      ap.fromTo(accs, { y: (i) => i * gap() }, { y: (i) => -40 + i * 7, scale: (i) => 1 - i * 0.045, duration: 1.2 }, 0.3)
        .fromTo("[data-ap-t1]", { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: 0.5 }, 0.5)
        .fromTo("[data-ap-t2]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, 0.8)
        .to(accs, { y: (i) => -40 + i * 7 - 60, opacity: 0, duration: 0.6, stagger: 0.04 }, 2.0)
        .fromTo("[data-ap-screen]", { opacity: 0, scale: 0.72, y: 60 }, { opacity: 1, scale: 1, y: 0, duration: 0.9 }, 2.0)
        .to("[data-ap-t2]", { opacity: 0, y: -30, duration: 0.5 }, 2.1)
        .fromTo("[data-ap-scroll]", { y: 0 }, { y: () => -($("[data-ap-scroll]").offsetHeight - $("[data-ap-screen]").offsetHeight) * 0.9, duration: 6, ease: "none" }, 3.0);
      feats.forEach((f, i) => {
        const t = 2.8 + i * 1.55;
        ap.fromTo(f, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, t);
        ap.fromTo(f.querySelector(".ap_rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.out" }, t);
        if (i < feats.length - 1) ap.to(f, { autoAlpha: 0, y: -40, duration: 0.45, ease: "power2.in" }, t + 1.15);
      });
      ap.to({}, { duration: 0.6 });

      /* ---------- one app: the phone rises through the section, the screen moves on ---------- */
      gsap.fromTo("[data-oa-ph]", { yPercent: 22 }, { yPercent: -14, ease: "none", scrollTrigger: { trigger: "[data-oa]", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo("[data-oa-ring]", { scale: 1.08, rotate: -6 }, { scale: 1, rotate: 4, ease: "none", scrollTrigger: { trigger: "[data-oa]", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo("[data-oa-home]", { yPercent: 100 }, { yPercent: 0, ease: "power2.inOut", scrollTrigger: { trigger: "[data-oa]", start: "55% center", end: "95% center", scrub: true } });

      /* ---------- card: the 3D card scene grows to full width and the card tilts ---------- */
      gsap.fromTo("[data-cd-media]", { scale: 0.76 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-cd-media]", start: "top bottom", end: "center center", scrub: true } });
      gsap.fromTo("[data-card-tilt]", { rotate: -52, y: 40 }, { rotate: -38, y: -20, ease: "none", scrollTrigger: { trigger: "[data-cd-media]", start: "top bottom", end: "bottom top", scrub: true } });

      /* ---------- tokens rain into the exchange section ---------- */
      ScrollTrigger.create({ trigger: "[data-sw]", start: "top 55%", once: true, onEnter: () => coins.start() });

      /* ---------- reviews: background drifts ---------- */
      gsap.fromTo(".kova [data-rv-bg] img", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: "[data-rv-sec]", start: "top bottom", end: "bottom top", scrub: true } });

      /* ---------- crowd: a white wedge rises and flips the headline from white-on-red to red-on-white ---------- */
      kills.push(wedgeReveal({ trigger: $("[data-cr]"), layer: $("[data-cr-top]"), start: "top 35%", end: "bottom bottom", slope: 0.3, overshoot: 0.06 }));

      /* ---------- footer wordmark rises ---------- */
      gsap.fromTo("[data-ft-mark] svg", { yPercent: 35 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: "[data-ft-mark]", start: "top bottom", end: "bottom bottom", scrub: true } });

      /* ---------- simple heading reveals ---------- */
      $$("[data-rv]").forEach((h) => gsap.fromTo(h, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } }));
    }, R);
    kills.push(() => ctx.revert());

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    let lastW = innerWidth;
    on("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; ScrollTrigger.refresh(); } });

    return () => { kills.forEach((k) => k()); };
  }, []);

  return (
    <div className="kova" ref={root}>
      <Header />
      <Main />
      <CookieBar />
      <Notice />
    </div>
  );
}
