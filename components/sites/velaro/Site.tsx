"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeArchWindow, archTimeline, vw, vh } from "@/lib/patterns/arch-reveal";
import { spreadCurve } from "@/lib/patterns/curve-text";
import { attachSpin } from "@/lib/patterns/rotating-badge";
import { Chrome, Cookies, Main, Modals, Preloader } from "./Sections";
import { D, charRoll, ctn, line, linkHover, magnetic, makeEases, makeSlider, scrollReveals, slide, textA, textH, textP } from "./motion";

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
    makeEases();
    history.scrollRestoration = "manual";
    const setVh = () => R.style.setProperty("--vh", `${innerHeight}px`);
    setVh();
    let lastW = innerWidth;
    on("resize", () => { if (innerWidth !== lastW || FINE) { lastW = innerWidth; setVh(); } });

    /* ---------- reduced motion: static page ---------- */
    if (RM) {
      R.classList.add("is-static");
      $$("[data-rv],[data-part],[data-ft]").forEach((e) => (e.style.visibility = "visible"));
      $$('[data-s="slide"]').forEach((s, i) => { if (i === 0 || s.parentElement?.firstElementChild === s) s.style.display = s.classList.contains("gal-slide") ? "block" : "flex"; });
      wireModals(null);
      wireCookies(true);
      return () => kills.forEach((k) => k());
    }

    /* ---------- smooth scroll (fine pointers only) ---------- */
    let lenis: Lenis | null = null;
    if (FINE) {
      lenis = new Lenis({ duration: 1.2, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2 || a.dataset.open) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.6, easing: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) });
      else t.scrollIntoView({ behavior: "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    const mm = gsap.matchMedia();
    kills.push(() => mm.revert());
    let horiz: gsap.core.Tween | null = null;

    /* ---------- badge: idle spin, faster with scroll velocity ---------- */
    const spin = attachSpin($(".hlogo [data-badge-ring]"));
    kills.push(() => spin.kill());
    if (lenis) lenis.on("scroll", (l: Lenis) => spin.kick(l.velocity));
    else { let y0 = scrollY; on("scroll", () => { const d = scrollY - y0; y0 = scrollY; spin.kick(d / 3); }, { passive: true }); }

    /* ---------- theme of fixed chrome follows the zone under it ---------- */
    function themes() {
      const items = $$("[data-theme]"), zones = $$("[data-bg]");
      const cls = { color: "th-on-color", light: "th-on-light", dark: "th-on-dark" } as Record<string, string>;
      const sts: ScrollTrigger[] = [];
      items.forEach((it) => {
        const act = new Set<HTMLElement>();
        const apply = () => {
          const z = zones.filter((zz) => act.has(zz)).pop();
          const t = z?.dataset.bg ?? "light";
          Object.values(cls).forEach((c) => it.classList.remove(c));
          it.classList.add(cls[t]);
        };
        zones.forEach((z) => {
          const mid = () => { const r = it.getBoundingClientRect(); return r.top + r.height / 2; };
          sts.push(ScrollTrigger.create({
            trigger: z, start: () => `top top+=${mid()}`, end: () => `bottom top+=${mid()}`,
            onToggle: (s) => {
              const zr = z.getBoundingClientRect(), ir = it.getBoundingClientRect(), cx = ir.left + ir.width / 2;
              if (s.isActive && cx >= zr.left && cx <= zr.right && z.offsetParent) act.add(z); else act.delete(z);
              apply();
            },
          }));
        });
        it.classList.add("th-on-color");
      });
      return () => sts.forEach((s) => s.kill());
    }

    /* ---------- scroll bar + scroll hint ---------- */
    const sbar = $("[data-sbar]"), sLabel = $("[data-sbar-label]"), thumb = $("[data-sbar-thumb]");
    const stBar = ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => { sbar.style.setProperty("--pr", `${s.progress * 100}%`); sLabel.textContent = String(Math.round(s.progress * 100)).padStart(2, "0"); } });
    kills.push(() => stBar.kill());
    let drag = false;
    const tDown = (e: PointerEvent) => { drag = true; thumb.setPointerCapture(e.pointerId); thumb.style.cursor = "grabbing"; };
    const tMove = (e: PointerEvent) => {
      if (!drag) return;
      const r = sbar.getBoundingClientRect(), p = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)), max = document.documentElement.scrollHeight - innerHeight;
      if (lenis) lenis.scrollTo(p * max, { duration: 3.2 }); else scrollTo(0, p * max);
    };
    const tUp = () => { drag = false; thumb.style.cursor = ""; };
    thumb.addEventListener("pointerdown", tDown); thumb.addEventListener("pointermove", tMove); thumb.addEventListener("pointerup", tUp);
    kills.push(() => { thumb.removeEventListener("pointerdown", tDown); thumb.removeEventListener("pointermove", tMove); thumb.removeEventListener("pointerup", tUp); });

    /* ---------- hero: copy and photo drift up, then the photo pushes in ---------- */
    const heroArea = $("[data-hero]"), heroS = $("[data-hero-s]"), heroBg = $("[data-hero-bg]"), heroM = $("[data-hero-m]");
    mm.add({ d: "(min-width: 992px)", m: "(max-width: 991px)" }, (ctx) => {
      const d = ctx.conditions!.d;
      const tl = gsap.timeline({ scrollTrigger: { trigger: heroArea, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
      if (d) {
        tl.fromTo(heroS, { y: 0 }, { y: () => -(1.25 * heroBg.offsetHeight - innerHeight), ease: "vlE", duration: 0.6 })
          .fromTo(heroBg, { y: 0 }, { y: () => -(heroBg.offsetHeight - innerHeight), ease: "vlE", duration: 0.6 }, "<");
      }
      tl.fromTo(heroBg, { scale: 1 }, { scale: 2, transformOrigin: "50% 75%", ease: "vlIn", duration: 0.6 }, d ? "-=0.2" : ">");
    });
    // day / night tabs
    const tabs = $$("[data-hero-tab]"), heroImgs = $$("[data-hero-img]"), heroDiv = $("[data-hero-div]");
    let heroCur = 0, heroBusy = false;
    tabs.forEach((t) => t.addEventListener("click", () => {
      const to = +t.dataset.heroTab!;
      if (to === heroCur || heroBusy) return;
      heroBusy = true;
      const a = heroImgs[heroCur], b = heroImgs[to];
      heroCur = to;
      tabs.forEach((x, k) => x.classList.toggle("is-active", k === to));
      heroDiv.classList.toggle("is-night", to === 1);
      a.style.zIndex = "1"; b.style.zIndex = "2"; b.style.visibility = "visible";
      slide(b, "initial"); slide(b, "reveal", 0);
      gsap.delayedCall(D.l, () => { a.style.visibility = "hidden"; heroBusy = false; });
    }));
    // pins: pulsing rings, tips flip side near the right edge
    $$("[data-pin]").forEach((p) => {
      if (parseFloat(p.style.left) > 60) p.classList.add("is-left");
      const rings = $$(".pin_pulse", p);
      const tw = gsap.fromTo(rings, { opacity: 1, scale: 1 }, { opacity: 0, scale: 1.6, duration: D.l, ease: "vlIn", stagger: 0.2, repeat: -1 });
      kills.push(() => tw.kill());
    });

    /* ---------- three reasons: words fan out along the arch ---------- */
    const curves = $$<HTMLElement & SVGSVGElement>("[data-curve]");
    const stCurve = ScrollTrigger.create({
      trigger: ".velaro .s-intro", start: "top bottom", end: "bottom top", scrub: true,
      onUpdate: (s) => curves.forEach((c, k) => spreadCurve(c as unknown as SVGSVGElement, s.progress * (k ? 5 : 7.7))),
    });
    kills.push(() => stCurve.kill());

    /* ---------- sliders ---------- */
    $$("[data-slider]").forEach((s) => kills.push(makeSlider(s, { auto: +(s.dataset.auto || 6), keepAbs: s.classList.contains("int-gal") })));

    /* ---------- parallax photos ---------- */
    $$('[data-px="w"]').forEach((w) => {
      const im = $('[data-px="img"]', w); if (!im) return;
      gsap.fromTo(im, { yPercent: -11.5 }, { yPercent: 11.5, ease: "none", scrollTrigger: { trigger: w, start: "top bottom", end: "bottom top", scrub: 0.5 } });
    });

    /* ---------- location: horizontal track (desktop) ---------- */
    const locArea = $("[data-loc]"), track = $("[data-loc-track]");
    mm.add("(min-width: 992px)", () => {
      const fit = () => { locArea.style.height = `${track.scrollWidth}px`; };
      fit();
      horiz = gsap.to(track, {
        x: () => -(track.scrollWidth - locArea.offsetWidth), ease: "vlHor",
        scrollTrigger: { trigger: locArea, start: "2.5% top", end: "97.5% bottom", scrub: 0.25, invalidateOnRefresh: true, onRefreshInit: fit },
      });
      gsap.fromTo(".velaro .lit", { xPercent: gsap.utils.wrap([-5, 25, -15]) }, { xPercent: gsap.utils.wrap([5, -25, 25]), ease: "none", scrollTrigger: { trigger: locArea, start: "top top", end: "bottom bottom", scrub: 0.25 } });
      gsap.fromTo(".velaro .b-locintro", { xPercent: 0 }, { xPercent: -25, ease: "none", scrollTrigger: { trigger: locArea, start: "top top", end: "bottom bottom", scrub: 0.25 } });
      gsap.fromTo(".velaro .b-locpath", { yPercent: 0 }, { yPercent: 25, ease: "none", scrollTrigger: { trigger: locArea, start: "bottom bottom", end: "bottom top", scrub: 0.25 } });
      return () => { locArea.style.height = ""; horiz = null; };
    });
    // the concept panel scales in as the section arrives
    const info = $("[data-loc-info]"), infoS = $("[data-loc-info-s]");
    const infoP = $$('[data-part="p"]', info), infoC = $$('[data-part="ctn"]', info);
    gsap.set([...infoP, ...infoC], { visibility: "visible" });
    textP(infoP, "initial"); ctn(infoC, "initial");
    gsap.timeline({ scrollTrigger: { trigger: info, start: "top 30%", end: "bottom bottom", scrub: 0.5,
      onEnter: () => { textP(infoP, "reveal", 0.1); ctn(infoC, "reveal", 0.1); },
      onLeaveBack: () => { textP(infoP, "hide", 0); ctn(infoC, "hide", 0); } } })
      .fromTo(infoS, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, ease: "none" }, 0);
    gsap.fromTo(infoS, { yPercent: -20 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: info, start: "top bottom", end: "bottom bottom", scrub: true } });
    // the route map draws in from the left
    const route = $("[data-route]"), routeC = $(".route_c", route);
    const sizeRoute = () => { routeC.style.width = `${route.parentElement!.offsetWidth}px`; };
    sizeRoute();
    ScrollTrigger.addEventListener("refreshInit", sizeRoute);
    kills.push(() => ScrollTrigger.removeEventListener("refreshInit", sizeRoute));
    const pathScroll = $("[data-path-scroll]");
    mm.add("(max-width: 991px)", () => { pathScroll.scrollLeft = (pathScroll.scrollWidth - pathScroll.clientWidth) / 2; });

    /* ---------- aerial ---------- */
    gsap.from("[data-aer-zoom]", { scale: 1.15, transformOrigin: "50% 100%", ease: "vlE", scrollTrigger: { trigger: "[data-aerial]", start: "top bottom", end: "bottom bottom", scrub: 0.25 } });

    /* ---------- amenities: photo pushes in and fades as the next arch rises ---------- */
    const amenArea = $("[data-amen]");
    gsap.timeline({ scrollTrigger: { trigger: amenArea, start: "top top", end: "bottom bottom", scrub: true } })
      .fromTo("[data-amen-cms]", { scale: 1 }, { scale: 2, ease: "vlIn" })
      .fromTo("[data-amen-w]", { opacity: 1 }, { opacity: 0, ease: "vlIn" }, "<");
    const amTabs = $$("[data-tab]", amenArea), amSlides = $$("[data-tab-c]", amenArea), hi = $("[data-tab-hi]", amenArea);
    let amCur = 0, amBusy = false;
    const placeHi = () => { const t = amTabs[amCur]; gsap.set(hi, { y: t.offsetTop + (t.offsetHeight - hi.offsetHeight) / 2 }); };
    placeHi();
    amTabs.forEach((t, k) => t.addEventListener("click", () => {
      if (k === amCur || amBusy) return;
      amBusy = true;
      const a = amSlides[amCur], b = amSlides[k];
      amCur = k; placeHi();
      amTabs.forEach((x, j) => x.classList.toggle("is-active", j === k));
      a.style.zIndex = "0"; b.style.zIndex = "1"; b.classList.add("is-on");
      $$("[data-rv]", b).forEach((e) => (e.style.visibility = "visible"));
      textP($$('[data-t="p"]', b), "initial"); slide($$('[data-t="img"]', b), "initial");
      textP($$('[data-t="p"]', a), "hide", 0); slide($$('[data-t="img"]', b), "reveal", 0);
      gsap.delayedCall(D.m, () => textP($$('[data-t="p"]', b), "reveal", 0));
      gsap.delayedCall(D.l, () => { a.classList.remove("is-on"); amBusy = false; });
    }));

    /* ---------- architecture: two windows align, merge, then open to full bleed (desktop) ---------- */
    const archArea = $("[data-archi]"), archW = $("[data-archi-w]"), archH = $("[data-archi-h]"), archP = $$("[data-archi-p]"), archImg = $("[data-archi-img]");
    const fitH = () => { archH.style.fontSize = ""; const w = archH.parentElement!.clientWidth, cw = archH.scrollWidth; archH.style.fontSize = `${parseFloat(getComputedStyle(archH).fontSize) * (w / cw)}px`; };
    fitH(); document.fonts?.ready.then(fitH);
    ScrollTrigger.addEventListener("refreshInit", fitH);
    kills.push(() => ScrollTrigger.removeEventListener("refreshInit", fitH));
    gsap.set([archH, ...archP], { visibility: "visible" });
    textH(archH, "initial"); textP(archP, "initial");
    mm.add({ d: "(min-width: 992px)", m: "(max-width: 991px)" }, (ctx) => {
      const d = ctx.conditions!.d;
      const st = ScrollTrigger.create({ trigger: archArea, start: d ? "30% top" : "top 60%",
        onEnter: () => { textH(archH, "reveal", 0); textP(archP, "reveal", D.s); },
        onLeaveBack: () => { textH(archH, "hide", 0); textP(archP, "hide", 0); } });
      if (!d) return () => st.kill();
      const intro = $("[data-archi-intro]"), win = $("[data-archi-win]"), cl = $("[data-archi-cl]"), cr = $("[data-archi-cr]"), gut = $("[data-archi-gut]");
      const S = { ly0: 36.111, ly1: 99.074, ry0: 0.926, ry1: 63.889, g: 1.111 };
      const pc = (n: number) => `${n}%`;
      const render = () => {
        const top = Math.min(S.ly0, S.ry0), bot = Math.max(S.ly1, S.ry1);
        Object.assign(win.style, { left: "22.222%", width: "55.556%", top: pc(top), height: pc(bot - top) });
        Object.assign(cl.style, { left: "22.222%", width: pc(27.778 - S.g / 2), top: pc(top), height: pc(Math.max(0, S.ly0 - top)) });
        Object.assign(cr.style, { left: pc(50 + S.g / 2), width: pc(27.778 - S.g / 2), top: pc(S.ry1), height: pc(Math.max(0, bot - S.ry1)) });
        Object.assign(gut.style, { left: pc(50 - S.g / 2), width: pc(S.g), top: pc(top), height: pc(bot - top) });
      };
      render();
      const tl = gsap.timeline({ scrollTrigger: { trigger: intro, start: "top bottom", end: "200% top", scrub: true } })
        .to(S, { ly0: 18.519, ly1: 81.481, ry0: 18.519, ry1: 81.481, ease: "none", duration: 0.5, onUpdate: render })
        .to(S, { g: 0, ease: "none", duration: 0.1, onUpdate: render })
        .fromTo(intro, { scale: 1 }, { scale: 1.84, ease: "vlIO", duration: 0.4 })
        .to(".velaro .b-archl", { scale: 1.84, xPercent: -50, ease: "vlIO", duration: 0.4 }, "<")
        .to(".velaro .b-archr", { scale: 1.84, xPercent: 50, ease: "vlIO", duration: 0.4 }, "<")
        .fromTo(archW, { scale: 0.75, transformOrigin: "50% 0%" }, { scale: 1, ease: "vlIO", duration: 0.4 }, "<");
      const par = gsap.to(archImg, { yPercent: 16, ease: "none", scrollTrigger: { trigger: archArea, start: "55% top", end: "bottom top", scrub: true } });
      return () => { st.kill(); tl.scrollTrigger?.kill(); tl.kill(); par.scrollTrigger?.kill(); par.kill(); };
    });

    /* ---------- accordion ---------- */
    let openCard: HTMLElement | null = null;
    $$("[data-acc]").forEach((c) => {
      const body = $("[data-acc-c]", c);
      const close = () => { c.classList.remove("is-open"); gsap.to(body, { height: 0, duration: D.l, ease: "vlOut", overwrite: true, onComplete: () => ScrollTrigger.refresh() }); };
      (c as HTMLElement & { _close?: () => void })._close = close;
      $("button", c).addEventListener("click", () => {
        if (openCard && openCard !== c) (openCard as HTMLElement & { _close?: () => void })._close?.();
        if (openCard === c) { close(); openCard = null; return; }
        c.classList.add("is-open"); openCard = c;
        gsap.to(body, { height: "auto", duration: D.l, ease: "vlOut", overwrite: true, onComplete: () => ScrollTrigger.refresh() });
        textP($$(".ocard_desc", c), "reveal", 0.1);
      });
    });

    /* ---------- footer: the last photo shrinks into a frame, the footer settles in ---------- */
    const cta = $("[data-cta]"), clip = $("[data-cta-clip]"), cImg = $("[data-cta-img]"), foot = $("[data-foot]"), footS = $("[data-foot-s]");
    const ft = { h: $$('[data-ft="h"]', foot), p: $$('[data-ft="p"]', foot), c: $$('[data-ft="ctn"]', foot) };
    gsap.set([...ft.h, ...ft.p, ...ft.c], { visibility: "visible" });
    textH(ft.h, "initial"); textP(ft.p, "initial"); ctn(ft.c, "initial");
    const fs = { a: 0 };
    const renderClip = () => {
      const W = cta.clientWidth, H = cta.clientHeight, d = innerWidth >= 992, T = H * (d ? 0.08 : 0.04) * fs.a, L = W * (d ? 0.22 : 0.32) * fs.a;
      Object.assign(clip.style, { top: `${T}px`, bottom: `${T}px`, left: `${L}px`, right: `${L}px` });
      Object.assign(cImg.style, { left: `${-L}px`, top: `${-T}px`, width: `${W}px`, height: `${H}px` });
    };
    gsap.timeline({ scrollTrigger: { trigger: foot, start: "top 30%", end: "bottom bottom", scrub: 0.5, onRefresh: renderClip,
      onEnter: () => { textH(ft.h, "reveal", 0.1); textP(ft.p, "reveal", 0.1); ctn(ft.c, "reveal", 0.1); },
      onLeaveBack: () => { textH(ft.h, "hide", 0); textP(ft.p, "hide", 0); ctn(ft.c, "hide", 0); } } })
      .fromTo(fs, { a: 0 }, { a: 1, ease: "none", onUpdate: renderClip }, 0)
      .fromTo(footS, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, ease: "none" }, 0);
    gsap.to(".velaro .sdown", { opacity: 0, ease: "vlIO", scrollTrigger: { trigger: foot, start: "top bottom", end: "center bottom", scrub: true } });

    /* ---------- snap the full-screen sliders into place (desktop, smooth scroll only) ---------- */
    if (lenis) {
      const snaps = $$("[data-snap]");
      let t = 0;
      lenis.on("scroll", () => {
        clearTimeout(t);
        if (innerWidth < 992 || drag || R.classList.contains("is-locked")) return;
        t = window.setTimeout(() => {
          const H = innerHeight; let best: HTMLElement | null = null, bestR = 0;
          snaps.forEach((s) => { const r = s.getBoundingClientRect(); const v = (Math.min(r.bottom, H) - Math.max(r.top, 0)) / Math.min(s.offsetHeight, H); if (v > 0.5 && v > bestR) { bestR = v; best = s; } });
          if (best && Math.abs((best as HTMLElement).getBoundingClientRect().top) > 2) lenis!.scrollTo(best, { duration: D.l, easing: (x) => 1 - Math.pow(1 - x, 3) });
        }, 40);
      });
      kills.push(() => clearTimeout(t));
    }

    /* ---------- hovers ---------- */
    if (FINE) {
      $$("[data-magnetic]").forEach((m) => kills.push(magnetic(m)));
      $$('.roll[data-roll="chars"]').forEach((r) => kills.push(charRoll(r, (r.closest(".cbtn") as HTMLElement) || r)));
      document.fonts?.ready.then(() => $$("[data-ulink]").forEach((a) => kills.push(linkHover(a))));
    }

    wireModals(lenis);

    /* ---------- intro: plum curtain, arch window rises and opens onto the hero ---------- */
    let started = false;
    const start = () => {
      if (started) return; started = true;
      kills.push(themes());
      kills.push(scrollReveals(R, () => horiz));
      ScrollTrigger.refresh();
      wireCookies(false);
    };
    const pre = $("[data-pre]");
    const skip = params.get("intro") === "0";
    let visited = false;
    try { visited = !!sessionStorage.getItem("vl-visited"); sessionStorage.setItem("vl-visited", "1"); } catch {}
    if (skip) { pre.classList.add("is-done"); start(); }
    else {
      const short = visited || params.get("intro") === "short";
      const d = innerWidth >= 992;
      lock(true); scrollTo(0, 0);
      const hole = $("[data-pre-hole]"), rings = $$("[data-pre-ring]");
      const win = makeArchWindow(hole, { rings, ringGap: 25 * (innerWidth / (d ? 1600 : 416)), layer: pre });
      gsap.set(heroM, { scale: d ? 0.75 : 1.15, transformOrigin: "50% 0%" });
      const parts = { h: $$('[data-part="h"]', pre), a: $$('[data-part="a"]', pre), p: $$('[data-part="p"]', pre), c: $$('[data-part="ctn"]', pre), l: $$('[data-part="line"]', pre) };
      const tl = gsap.timeline();
      if (!short) {
        gsap.set([...parts.h, ...parts.a, ...parts.p, ...parts.c, ...parts.l], { visibility: "visible" });
        textH(parts.h, "initial"); textA(parts.a, "initial"); textP(parts.p, "initial"); ctn(parts.c, "initial"); line(parts.l, "initial");
        tl.add(() => { textH(parts.h, "reveal"); textA(parts.a, "reveal"); textP(parts.p, "reveal"); ctn(parts.c, "reveal", D.s); line(parts.l, "reveal"); })
          .to({}, { duration: D.l });
      } else gsap.set(".velaro .pre_ctn", { display: "none" });
      tl.fromTo(".velaro .pre_script", { opacity: 0 }, { opacity: 0.04, duration: D.l, ease: "vlOut" })
        .fromTo(".velaro .pre_decor", { opacity: 0 }, { opacity: 1, duration: D.l, ease: "vlOut" }, "<");
      if (!short) tl.fromTo("[data-pre-track]", { yPercent: -100 }, { yPercent: 0, duration: 4, ease: "vlLoad" });
      const T0 = short ? tl.duration() - D.l : tl.duration();
      const rise = 1.25 * D.l, dive = 2 * D.l, T1 = T0 + rise * 0.9;
      tl.add(archTimeline(win,
        [() => ({ w: vw(d ? 24 : 40), y: vh(104) }), () => ({ w: vw(d ? 36 : 50), y: vh(15) }), () => ({ w: vw(d ? 170 : 260), y: vh(-100) })],
        [{ duration: rise, ease: "vlIO" }, { duration: dive, ease: "vlDive", position: rise * 0.9 }]), T0);
      tl.to(".velaro .pre_logo, .velaro .pre_b", { opacity: 0, duration: D.s, ease: "vlIn" }, T0 + rise * 0.15);
      tl.to(".velaro .pre_c > .c1, .velaro .pre_t, .velaro .pre_bg", { opacity: 0, duration: D.m, ease: "vlIn" }, T1);
      tl.call(() => { gsap.fromTo(heroM, { scale: d ? 0.75 : 1.15 }, { scale: 1, duration: rise, ease: "vlIO" }); }, [], T1);
      tl.call(start, [], T1 + dive * 0.25);
      tl.call(() => { lock(false); pre.classList.add("is-done"); }, [], T1 + dive);
      kills.push(() => tl.kill());
    }

    let rz = 0;
    on("resize", () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => placeHi()); });

    return () => { kills.forEach((k) => k()); ScrollTrigger.getAll().forEach((s) => s.kill()); };

    /* ---------- modals (menu on phones, book a call everywhere) ---------- */
    function wireModals(len: Lenis | null) {
      const menu = $('[data-modal="menu"]'), call = $('[data-modal="call"]');
      const setLock = (v: boolean) => { R.classList.toggle("is-locked", v); if (len) (v ? len.stop() : len.start()); };
      const open = (m: HTMLElement) => { m.classList.add("is-open"); m.setAttribute("aria-hidden", "false"); setLock(true); if (m === menu) R.classList.add("menu-open"); };
      const close = (m: HTMLElement) => { m.classList.remove("is-open"); m.setAttribute("aria-hidden", "true"); if (m === menu) R.classList.remove("menu-open"); if (!menu.classList.contains("is-open") && !call.classList.contains("is-open")) setLock(false); };
      const onClick = (e: MouseEvent) => {
        const t = e.target as HTMLElement;
        const op = t.closest<HTMLElement>("[data-open]");
        if (op) {
          e.preventDefault();
          if (op.dataset.open === "menu") { if (menu.classList.contains("is-open")) close(menu); else open(menu); return; }
          if (menu.classList.contains("is-open")) close(menu);
          call.classList.remove("is-sent"); open(call); return;
        }
        const cl = t.closest<HTMLElement>("[data-close]");
        if (cl) { const m = cl.closest<HTMLElement>("[data-modal]"); if (m) { close(m); if (cl.tagName === "A" && m === menu) { /* let the anchor handler scroll */ } else e.preventDefault(); } }
      };
      R.addEventListener("click", onClick);
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { close(call); close(menu); } };
      window.addEventListener("keydown", onKey);
      const form = $<HTMLFormElement>("[data-form]");
      const onSubmit = (e: Event) => { e.preventDefault(); call.classList.add("is-sent"); };
      form.addEventListener("submit", onSubmit);
      kills.push(() => { R.removeEventListener("click", onClick); window.removeEventListener("keydown", onKey); form.removeEventListener("submit", onSubmit); });
    }

    /* ---------- cookie card ---------- */
    function wireCookies(instant: boolean) {
      const card = $("[data-cookies]");
      let seen: string | null = null;
      try { seen = localStorage.getItem("vl-cookies"); } catch {}
      if (seen || params.get("cookies") === "0") { card.style.display = "none"; return; }
      if (instant) gsap.set(card, { visibility: "visible" });
      else gsap.fromTo(card, { yPercent: 110, visibility: "visible" }, { yPercent: 0, duration: D.m, delay: 0.3 + D.l, ease: "vlOut" });
      card.querySelectorAll<HTMLElement>("[data-cookie]").forEach((b) => b.addEventListener("click", (e) => {
        e.preventDefault();
        try { localStorage.setItem("vl-cookies", b.dataset.cookie === "yes" ? "accepted" : "declined"); } catch {}
        gsap.to(card, { yPercent: 110, duration: D.m, ease: "vlIn", onComplete: () => { card.style.display = "none"; } });
      }));
    }
  }, []);

  return (
    <div className="velaro" ref={root}>
      <Preloader />
      <Chrome />
      <Main />
      <Cookies />
      <Modals />
    </div>
  );
}
