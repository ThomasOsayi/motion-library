"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { revealCircles } from "@/lib/patterns/notch-card";
import { stickyIndex } from "@/lib/patterns/sticky-index";
import { Chrome, Cookies, Footer, Main } from "./Sections";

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
    const phone = () => innerWidth <= 767;
    history.scrollRestoration = "manual";
    if (!location.hash) scrollTo(0, 0);

    /* ---------- cookie bar ---------- */
    const cookie = $("[data-cookie]");
    let seen = false;
    try { seen = sessionStorage.getItem("hl-cookie") === "1"; } catch { /* storage blocked */ }
    if (seen || params.get("cookies") === "0") cookie.remove();
    else {
      requestAnimationFrame(() => cookie.classList.add("is-in"));
      $$("[data-cookie-ok]", cookie).forEach((b) => b.addEventListener("click", () => {
        try { sessionStorage.setItem("hl-cookie", "1"); } catch { /* ignore */ }
        cookie.classList.remove("is-in"); cookie.classList.add("is-out");
        setTimeout(() => cookie.remove(), 500);
      }));
    }

    /* ---------- phone menu ---------- */
    const mnav = $("[data-mnav]"), mbtn = $("[data-mnav-btn]");
    const toggleMenu = (v?: boolean) => {
      const open = v ?? !mnav.classList.contains("is-open");
      mnav.classList.toggle("is-open", open);
      mbtn.setAttribute("aria-expanded", String(open));
      mbtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    mbtn.addEventListener("click", () => toggleMenu());
    $$(".mnav_panel a", mnav).forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

    /* ---------- footer accordion (phone) ---------- */
    $$("[data-acc-btn]").forEach((b) => b.addEventListener("click", () => { if (phone()) b.parentElement!.classList.toggle("is-open"); }));

    /* ---------- phone insights scroller dots ---------- */
    const tilesEl = $("[data-tiles]"), dots = $$("span", $("[data-ins-dots]"));
    const onTiles = () => {
      const w = tilesEl.firstElementChild ? (tilesEl.firstElementChild as HTMLElement).offsetWidth + 10 : 1;
      const i = Math.round(tilesEl.scrollLeft / w);
      dots.forEach((d, k) => d.classList.toggle("is-on", k === i));
    };
    tilesEl.addEventListener("scroll", onTiles, { passive: true });
    kills.push(() => tilesEl.removeEventListener("scroll", onTiles));

    /* ---------- ticker speed: 80px per second like the reference ---------- */
    const setTicks = () => $$("[data-tick]").forEach((t) => {
      const l = t.firstElementChild as HTMLElement;
      t.style.setProperty("--dur", `${Math.max(12, l.offsetWidth / (phone() ? 40 : 80))}s`);
      t.classList.add("is-on");
    });
    setTicks();

    /* ---------- the "why" circles: index by scroll, CSS does the colour ---------- */
    const whyRight = $("[data-why-right]"), whyText = $("[data-why-text]");
    const whyItems = $$("li", $("[data-why-list]"));
    const whySec = $("[data-why]");
    const sizeWhy = () => {
      whySec.style.setProperty("--cw", `${whyItems[0].offsetWidth}px`);
      whySec.style.setProperty("--rh", `${whyRight.offsetHeight}px`);
    };
    sizeWhy();
    on("resize", sizeWhy);
    let stWhy: ScrollTrigger | null = null;
    const buildWhy = () => {
      stWhy?.kill();
      stWhy = stickyIndex({
        trigger: whyRight, items: whyItems, prev: null, next: null,
        start: () => (phone() ? "40% top" : "top top"), end: () => (phone() ? "90% bottom" : "bottom bottom"),
      });
    };
    buildWhy();
    // the sticky heading fades once the circle column has scrolled past the panel
    const whyFade = () => {
      const b = whyRight.getBoundingClientRect().bottom - innerHeight;
      whyText.classList.toggle("is-out", b < 0);
      whyText.classList.toggle("is-out-fast", b < -innerHeight / 2);
    };
    on("scroll", whyFade, { passive: true });

    /* ---------- principles card: caption swaps by scroll, white circle grows in the first tenth ---------- */
    const prWrap = $("[data-pr-wrap]"), prCircle = $("[data-pr-circle]");
    const stPr = stickyIndex({ trigger: prWrap, items: $$("[data-pr-item]"), start: "top top", end: "bottom bottom" });
    kills.push(() => { stWhy?.kill(); stPr.kill(); });

    if (RM) {
      R.classList.add("is-static");
      gsap.set(prCircle, { scale: 1.8 });
      kills.push(() => ScrollTrigger.getAll().forEach((s) => s.kill()));
      return () => kills.forEach((k) => k());
    }

    /* ---------- smooth scroll (fine pointers) ---------- */
    let lenis: Lenis | null = null;
    if (FINE) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      lenis.on("scroll", whyFade);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='#']");
      if (!a) return;
      e.preventDefault();
      const id = a.hash.slice(1);
      const t = id ? document.getElementById(id) : null;
      if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    /* ---------- intro: the hero card is yellow until the photo fades in ---------- */
    const photo = $<HTMLImageElement>("[data-hero-photo]"), heroText = $("[data-hero-text]");
    gsap.set(photo, { opacity: 0 });
    gsap.set($$(".hero_ti > *", heroText), { opacity: 0, y: 14 });
    const intro = () => {
      gsap.to(photo, { opacity: 1, duration: 1.1, ease: "power2.inOut" });
      gsap.to($$(".hero_ti > *", heroText), { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.35 });
    };
    if (photo.complete && photo.naturalWidth) setTimeout(intro, 250); else { photo.addEventListener("load", intro, { once: true }); photo.addEventListener("error", intro, { once: true }); }

    /* ---------- notch circles: hero corner, insight tiles ---------- */
    kills.push(revealCircles($$("[data-tile]"), { threshold: 0.9 }));
    const heroCorners = $$("[data-hero] [data-notch-card]");
    heroCorners.forEach((c) => gsap.set($("[data-notch-circle]", c), { scale: 0 }));
    const heroIO = new IntersectionObserver((es) => es.forEach((e) => {
      const c = $("[data-notch-circle]", e.target);
      if (e.isIntersecting && e.intersectionRatio > 0.85) gsap.to(c, { scale: 1, duration: 1, ease: "circ.inOut", delay: 0.6, overwrite: true });
      else if (!e.isIntersecting || e.intersectionRatio < 0.2) gsap.to(c, { scale: 0, duration: 0.3, ease: "circ.inOut", overwrite: true });
    }), { threshold: [0, 0.2, 0.9] });
    heroCorners.forEach((c) => heroIO.observe(c));
    kills.push(() => heroIO.disconnect());

    /* ---------- logo: yellow over the hero photo, black after; hover swaps ---------- */
    const logo = $("[data-logo]");
    const stLogo = ScrollTrigger.create({
      trigger: "[data-hero-img]", start: -1, end: () => `bottom top+=${logo.offsetTop + logo.offsetHeight / 2}`,
      toggleClass: { targets: logo, className: "is-yellow" },
    });

    /* ---------- principles circle ---------- */
    gsap.set(prCircle, { scale: 0 });
    const stPrC = ScrollTrigger.create({
      trigger: prWrap, start: "20% top", end: "bottom bottom",
      onUpdate: (s) => gsap.set(prCircle, { scale: s.progress <= 0.1 ? (s.progress / 0.1) * 1.8 : 1.8 }),
      onLeaveBack: () => gsap.set(prCircle, { scale: 0 }),
    });

    /* ---------- insight tiles slide in from the left, copy fades after ---------- */
    const tiles = $$("[data-tile]");
    gsap.set(tiles, { opacity: 0, x: -100 });
    gsap.set($$("[data-tile-c]"), { opacity: 0 });
    const stTiles = ScrollTrigger.create({
      trigger: "[data-tiles]", start: "top 50%", once: true,
      onEnter: () => {
        gsap.to(tiles, { opacity: 1, x: 0, duration: 0.5, stagger: 0.2, ease: "power4.inOut" });
        gsap.to($$("[data-tile-c]"), { opacity: 1, duration: 1, stagger: 0.2, delay: 0.3, ease: "power4.inOut" });
      },
    });

    /* ---------- photos: media image grows from 0.9 as it enters ---------- */
    const grow = $$("[data-grow]").map((el) => gsap.fromTo(el, { scale: 0.9, opacity: 0 }, {
      scale: 1, opacity: 1, ease: "power1.inOut",
      scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true },
    }));

    /* ---------- two-column blocks fade up once ---------- */
    const rv = $$("[data-rv]").map((el) => gsap.from(el, {
      opacity: 0, y: 30, duration: 1, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    }));

    /* ---------- round CTA on touch: the circle pops out as the button crosses 75% of the screen ---------- */
    const rd = $("[data-cta-round]");
    let rdT = 0;
    const stRd = ScrollTrigger.create({
      trigger: rd, start: "center 75%", end: "center 75%",
      onEnter: () => { if (FINE) return; rd.classList.add("hover"); clearTimeout(rdT); rdT = window.setTimeout(() => rd.classList.remove("hover"), 1200); },
    });

    on("resize", () => { setTicks(); });
    ScrollTrigger.refresh();
    const onLoad = () => ScrollTrigger.refresh();
    on("load", onLoad);

    kills.push(() => {
      [stLogo, stPrC, stTiles, stRd].forEach((s) => s.kill());
      grow.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
      rv.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
      clearTimeout(rdT);
    });
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="halberg" ref={root}>
      <Chrome />
      <Main />
      <Footer />
      <Cookies />
    </div>
  );
}
