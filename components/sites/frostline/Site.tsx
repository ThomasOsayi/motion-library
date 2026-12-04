"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { makeLineMesh, type LineMesh } from "@/lib/patterns/line-mesh";
import { chamferPanels } from "@/lib/patterns/chamfer-panel";
import { Cookies, Header, Main } from "./Sections";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    history.scrollRestoration = "manual";

    /* ---------- notched glass panels ---------- */
    kills.push(chamferPanels(R, { fill: "rgba(255,255,255,.05)", edgeOpacity: 0.15 }));

    /* ---------- header: capsule mega menu, mobile sheet, inverse over light ---------- */
    const hdr = $("[data-header]");
    const desk = matchMedia("(min-width: 768px)");
    const toggles = $$("[data-nav-toggle]");
    const collapse = () => { hdr.classList.remove("-expand"); toggles.forEach((t) => t.setAttribute("aria-expanded", "false")); };
    const expand = (id: string) => { hdr.classList.add("-expand"); toggles.forEach((t) => t.setAttribute("aria-expanded", String(t.dataset.navToggle === id))); };
    toggles.forEach((t) => {
      const id = t.dataset.navToggle!;
      t.addEventListener("mouseenter", () => desk.matches && expand(id));
      t.addEventListener("focus", () => desk.matches && expand(id));
      t.addEventListener("click", () => { if (!desk.matches) return; if (hdr.classList.contains("-expand") && t.getAttribute("aria-expanded") === "true") collapse(); else expand(id); });
    });
    const strip = $("[data-strip]"), navs = $("[data-navs]");
    [strip, navs].forEach((el) => el.addEventListener("mouseleave", (e) => {
      if (!desk.matches) return;
      const to = e.relatedTarget as Node | null;
      if (to && (strip.contains(to) || navs.contains(to))) return;
      collapse();
    }));
    $("[data-backdrop]").addEventListener("click", collapse);
    $$("[data-nav-group]").forEach((g) => {
      const b = g.querySelector<HTMLElement>(".nav-toggle")!;
      b.addEventListener("click", () => { if (desk.matches) return; const a = g.classList.toggle("-active"); b.setAttribute("aria-expanded", String(a)); });
    });
    const menuBtn = $("[data-menu-toggle]");
    let lenis: Lenis | null = null;
    const setOpen = (v: boolean) => {
      hdr.classList.toggle("-open", v); menuBtn.setAttribute("aria-expanded", String(v));
      document.documentElement.classList.toggle("fl-locked", v);
      if (lenis) (v ? lenis.stop() : lenis.start());
    };
    menuBtn.addEventListener("click", () => setOpen(!hdr.classList.contains("-open")));
    $$(".navs .nav-item, .navs .cta").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { collapse(); if (hdr.classList.contains("-open")) { setOpen(false); menuBtn.focus(); } } };
    document.addEventListener("keydown", onKey); kills.push(() => document.removeEventListener("keydown", onKey));
    const onMq = () => { collapse(); setOpen(false); $$("[data-nav-group]").forEach((g) => g.classList.remove("-active")); };
    desk.addEventListener("change", onMq); kills.push(() => desk.removeEventListener("change", onMq));
    // inverse chrome while its midline is over a light section
    {
      const inv = $$("[data-inverse]"), set = new Set<Element>();
      let io: IntersectionObserver | null = null;
      const build = () => {
        io?.disconnect(); set.clear();
        const logo = hdr.querySelector<HTMLElement>(".hdr-logo")!, r = (strip.offsetParent ? strip : logo).getBoundingClientRect();
        const mid = r.top + r.height / 2;
        io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? set.add(e.target) : set.delete(e.target))); hdr.classList.toggle("-inverse", set.size > 0); },
          { rootMargin: `${-mid}px 0px ${-(innerHeight - mid - 1)}px 0px`, threshold: 0 });
        inv.forEach((el) => io!.observe(el));
      };
      build(); on("resize", build); kills.push(() => io?.disconnect());
    }

    /* ---------- WebGL line sculptures ---------- */
    const meshes: LineMesh[] = [];
    const mob = innerWidth < 768;
    // ?tune={"wave":{...},"cube":{...},"ring":{...}} overrides the line-mesh options (testing aid)
    let tune: Record<string, object> = {};
    try { tune = JSON.parse(new URLSearchParams(location.search).get("tune") || "{}"); } catch {}
    const wave = makeLineMesh($("[data-hero-wave]"), { shape: "ribbon", lines: mob ? 160 : 260, segments: mob ? 180 : 260, opacity: 0.45, distance: 6.2, scale: 1.6, amp: 1.2, ridge: 1.0, width: 1.9, rotation: [0.25, -0.15, -0.08], lean: 0.12, still: RM, offsetY: -0.1, ...tune.wave });
    const cube = makeLineMesh($("[data-show-cube]"), { shape: "cube", lines: mob ? 160 : 240, segments: mob ? 140 : 200, opacity: 0.5, distance: 6.4, scale: 1.15, width: 1.6, spin: 0.06, lean: 0.1, still: RM, dpr: 1, ...tune.cube });
    const ring = makeLineMesh($("[data-how-ring]"), { shape: "ring", lines: 90, segments: 220, opacity: 0.45, distance: 5.2, scale: 0.72, rotation: [0.28, 0.3, -0.42], lean: 0.08, still: RM, palette: ["#fff7a7", "#f48445", "#ff4fa3", "#5a66ee", "#91bdff", "#dc36c3", "#f85c3a"], ...tune.ring });
    meshes.push(wave, cube, ring);
    kills.push(() => meshes.forEach((m) => m.kill()));
    if (FINE && !RM) on("pointermove", (e) => { const x = (e.clientX / innerWidth) * 2 - 1, y = (e.clientY / innerHeight) * 2 - 1; meshes.forEach((m) => m.setPointer(x, y)); }, { passive: true });

    /* ---------- footer auras follow the pointer ---------- */
    if (FINE && !RM) {
      const f = $("[data-foot]"), bg = $("[data-foot-bg]"), art = $("[data-foot-art]"), warm = $("[data-aura-warm]"), cool = $("[data-aura-cool]");
      let nx = 0, ny = 0, sx = 0, sy = 0, tx = 0, ty = 0, wx = 0, wy = 0, cx = 0, cy = 0, raf = 0;
      const step = () => {
        sx += (nx - sx) * 0.08; sy += (ny - sy) * 0.08; wx += (tx - wx) * 0.16; wy += (ty - wy) * 0.16; cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
        art.style.transform = `translate3d(${(-sx * 12).toFixed(2)}px, ${(-sy * 10).toFixed(2)}px, 0) scale(1.06)`;
        warm.style.transform = `translate3d(${wx.toFixed(1)}px, ${wy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        cool.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        const busy = Math.abs(nx - sx) > 0.001 || Math.abs(ny - sy) > 0.001 || Math.abs(tx - wx) > 0.15 || Math.abs(ty - wy) > 0.15 || Math.abs(tx - cx) > 0.15 || Math.abs(ty - cy) > 0.15;
        raf = busy ? requestAnimationFrame(step) : 0;
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
      const mv = (e: PointerEvent) => { const r = f.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; nx = (tx / r.width - 0.5) * 2; ny = (ty / r.height - 0.5) * 2; bg.classList.add("-active"); kick(); };
      const lv = () => { nx = 0; ny = 0; bg.classList.remove("-active"); kick(); };
      f.addEventListener("pointermove", mv); f.addEventListener("pointerleave", lv);
      kills.push(() => { f.removeEventListener("pointermove", mv); f.removeEventListener("pointerleave", lv); cancelAnimationFrame(raf); });
    }

    if (RM) {
      R.classList.add("is-static");
      return () => kills.forEach((k) => k());
    }

    /* ---------- smooth scroll ---------- */
    if (FINE) {
      lenis = new Lenis({ duration: 1.5 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      document.documentElement.classList.add("lenis");
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); document.documentElement.classList.remove("lenis"); });
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView({ behavior: "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* hero: copy fades as the demo rises; wave drifts with parallax */
      const top = $("[data-hero-top]"), demo = $("[data-hero-demo]");
      const demoY = () => demo.getBoundingClientRect().top + scrollY;
      gsap.fromTo(top, { opacity: 1 }, { opacity: 0, ease: "none", scrollTrigger: { start: () => Math.max(40, demoY() - innerHeight * 0.7), end: () => demoY() - innerHeight * 0.2, scrub: true, invalidateOnRefresh: true } });
      $$("[data-parallax]").forEach((el) => gsap.fromTo(el, { y: "30%" }, { y: "-30%", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } }));

      /* suite showcase: cube backdrop, crossfading statements, cards fan out */
      const show = $("[data-show]");
      mm.add("(min-width: 768px)", () => {
        const bg = $("[data-show-bg]"), bgin = $("[data-show-bgin]");
        const t1 = gsap.timeline({ scrollTrigger: { trigger: show, start: "top top", end: "bottom bottom", scrub: true, onUpdate: (s) => cube.setProgress(s.progress) } });
        t1.fromTo(bg, { autoAlpha: 0 }, { autoAlpha: 0.5, ease: "none", duration: 0.3 }).fromTo(bgin, { scale: 1 }, { scale: 0.65, ease: "none", duration: 1 }, 0);
        const secs = $$("[data-show-sec]");
        const t2 = gsap.timeline({ scrollTrigger: { trigger: $("[data-show-top]"), start: "top top", end: "bottom bottom", scrub: true } });
        t2.fromTo(secs[0], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 })
          .to(secs[0], { autoAlpha: 0, scale: 0.95, duration: 0.3 }, "+=0.1")
          .fromTo(secs[1], { autoAlpha: 0, scale: 1.05 }, { autoAlpha: 1, scale: 1, duration: 0.2 }, "-=0.1")
          .to(secs[1], { autoAlpha: 0, scale: 0.95, duration: 0.3 }, "+=0.1");
        gsap.fromTo($("[data-hero]"), { autoAlpha: 1 }, { autoAlpha: 0, ease: "none", scrollTrigger: { trigger: $("[data-hero]"), start: "bottom 92%", end: "bottom 75%", scrub: true } });
        const items = $$("[data-sitem]");
        const t3 = gsap.timeline({ scrollTrigger: { trigger: $("[data-show-bottom]"), start: "top top", end: "bottom bottom", scrub: true } });
        t3.from(items, { x: 0, duration: 1, ease: "none" }, 0);
        items.forEach((it, i) => {
          t3.from(it.querySelector("[data-sitem-box]"), { autoAlpha: 0, duration: 0.2, ease: "none" }, 0.2);
          if (i > 1) t3.from(it, { autoAlpha: 0, duration: 0.3, ease: "none" }, 0);
          const logo = it.querySelector("[data-sitem-logo]");
          if (logo) t3.fromTo(logo, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.15, ease: "none" }, 0.05);
        });
        return () => { gsap.set([bg, bgin, ...secs, ...items, $("[data-hero]")], { clearProps: "all" }); };
      });

      /* AI phishing: the track slides sideways while pinned */
      mm.add("(min-width: 768px)", () => {
        const sec = $("[data-feat]"), track = $("[data-track]");
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        const tw = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
        return () => tw.kill();
      });

      /* reveals (created after the pin) */
      const chars = (el: HTMLElement, start = "top 88%", delay = 0) => {
        const sp = SplitText.create(el, { type: "words,chars", aria: el.matches("h1,h2,h3") ? "auto" : "none" });
        const len = (el.innerText ?? "").length;
        const tl = gsap.timeline({ paused: true, delay });
        tl.fromTo(sp.chars, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: { amount: len < 8 ? 0.2 : 0.5 }, ease: "power2.in" });
        if (start === "now") tl.play(); else ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => tl.play() });
      };
      $$("[data-hero] h1, [data-hero] [data-caption]").forEach((el) => chars(el, "now", 0.15));
      $$("[data-caption]").filter((el) => !el.closest("[data-hero]") && !el.closest("[data-show]")).forEach((el) => chars(el, "top 90%"));
      $$("h2[data-chars]").filter((el) => !el.closest("[data-show]")).forEach((el) => chars(el));
      $$("[data-up]").filter((el) => !el.closest("[data-show]")).forEach((el) => {
        const hero = !!el.closest("[data-hero]");
        gsap.fromTo(el, { autoAlpha: 0, y: hero ? "2rem" : "3rem" }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out", delay: hero ? 0.5 : 0, scrollTrigger: hero ? undefined : { trigger: el, start: "top 88%", once: true } });
      });
      $$("[data-stagger]").forEach((el) => gsap.fromTo([...el.children], { autoAlpha: 0, y: "2.4rem" }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 85%", once: true } }));
      $$("[data-divider]").forEach((el) => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
      $$("[data-fq]").forEach((el) => gsap.fromTo(el, { autoAlpha: 0, y: "1.6rem" }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
      // audit tiles' bars grow in
      $$("[data-bar]").forEach((el) => gsap.from(el, { scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
    }, R);
    kills.push(() => ctx.revert());

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    kills.push(() => clearTimeout(t));
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="frostline" ref={root}>
      <Header />
      <Main />
      <Cookies />
    </div>
  );
}
