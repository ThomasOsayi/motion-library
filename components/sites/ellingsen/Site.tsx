"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { letterHandoff } from "@/lib/patterns/letter-handoff";
import { countWipeLoader, stripReveal } from "@/lib/patterns/count-wipe-loader";
import {
  U, NAME, HEADER_LINES, NOTE, ABOUT_IMG, ABOUT_TEXT, CATEGORIES, LOADER_LABELS, LOADER_IMGS,
} from "./content";

/* ---------- small drawn pieces (all original) ---------- */
const Cross = ({ className = "el-cross" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 10 10" fill="none" aria-hidden>
    <path d="M5 0.8v8.4M0.8 5h8.4" stroke="currentColor" />
  </svg>
);
// chevron pointing right plus a shaft (the shaft shows only when the arrow is "focused")
const Arrow = () => (
  <svg className="el-arw-svg" viewBox="0 0 11 11" fill="none" aria-hidden>
    <path d="M5.5 1.5L9.5 5.5L5.5 9.5" stroke="currentColor" />
    <path d="M1 5.5H9.3" stroke="currentColor" />
  </svg>
);

const pad = (n: number) => String(n).padStart(2, "0");
const thumbOf = (i: number) => CATEGORIES[i].cases[0].img;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const PHONE = () => innerWidth <= 600;
    const S = () => innerWidth / (PHONE() ? 375 : 1440);
    const q = <T extends HTMLElement = HTMLElement>(sel: string, el: ParentNode = R) => el.querySelector(sel) as T;
    const qa = <T extends HTMLElement = HTMLElement>(sel: string, el: ParentNode = R) => Array.from(el.querySelectorAll(sel)) as T[];
    const kills: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement | Window, ev: K, fn: (e: HTMLElementEventMap[K]) => void, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn as EventListener, opts);
      kills.push(() => el.removeEventListener(ev, fn as EventListener, opts));
    };
    let alive = true;
    const LOADER = !RM && params.get("intro") !== "0";
    let loading = LOADER;
    let overlayOpen = false;
    const F = CATEGORIES.length;
    let L = 0; // active category
    let inNext = false;
    let navActive = false;

    /* ---------- island ---------- */
    const nav = q(".el-nav");
    const overlay = q(".el-overlay");
    const island = q(".el-island");
    const shape = q(".el-shape");
    const ncats = q(".el-ncats");
    const imgsWrap = q(".el-nimgs");
    const sliderWrap = q(".el-nslider");
    const thumbs = qa(".el-nslider .el-nthumb");
    const projectWrap = q(".el-nproject");
    const projectThumb = q(".el-nproject .el-nthumb");
    const projectImg = q<HTMLImageElement>(".el-nproject img");
    const indicator = q(".el-indicator");
    const prev = q(".el-arw.is-prev");
    const next = q(".el-arw.is-next");
    const nextSvg = q(".el-arw.is-next .el-arw-svg");
    const nextShaft = nextSvg.lastElementChild as SVGElement;
    const circles = qa(".el-arw-circle");
    const skipEl = q(".el-skip");
    const skipTitle = q(".el-skip-title");
    type Mode = "active" | "slider" | "project" | "next" | "about";
    const T: Record<Mode, { box: HTMLElement; rows: HTMLElement[] }> = {} as never;
    (["active", "slider", "project", "next", "about"] as Mode[]).forEach((m) => {
      const box = q(`.el-t-${m}`);
      T[m] = { box, rows: qa(".el-label > div, .el-ttl > div", box) };
    });
    const setText = (m: Mode, title: string, label?: string) => {
      const t = T[m];
      t.rows[t.rows.length - 1].textContent = title;
      if (label && t.rows.length > 1) t.rows[0].textContent = label;
    };
    // roll a title to new text: old row leaves up, a new row comes in from below
    const roll = (m: Mode, text: string, dur = 0.5) => {
      const row = T[m].rows[T[m].rows.length - 1];
      if (row.textContent === text) return;
      if (!dur) { row.textContent = text; return; }
      const parent = row.parentElement!;
      const n = document.createElement("div");
      n.className = "el-roll";
      n.textContent = text;
      parent.appendChild(n);
      gsap.fromTo(n, { yPercent: 100 }, { yPercent: 0, duration: dur });
      gsap.to(row, { yPercent: -100, duration: dur, onComplete: () => { row.textContent = text; gsap.set(row, { yPercent: 0 }); n.remove(); } });
    };

    const thumbsTo = (kind: "active" | "slider" | "open", dur = 0.5) => {
      const s = S();
      const xs = kind === "slider" ? [16, 8, 0, -8] : [20, 10, 0, -10];
      gsap.killTweensOf(thumbs);
      for (let k = 0; k < 4; k++) {
        const el = thumbs[(L + k) % F];
        gsap.to(el, { x: s * xs[k], zIndex: 4 - k, autoAlpha: k === 3 ? 0 : 1, scale: kind === "active" ? 29 / 40 : 1, duration: dur });
      }
    };
    const shapeTo = (focus: boolean, dur = 0.5) => {
      const s = S();
      const w = PHONE() ? (focus ? 289 : 222) : focus ? 289 : 222;
      const h = focus ? 68 : 53;
      gsap.to(shape, { width: s * w, height: s * h, borderRadius: s * h, duration: dur, autoRound: false });
    };
    const arrowsTo = (state: "default" | "slider" | "focus" | "indicator", dur = 0.5) => {
      const s = S();
      if (state === "default") {
        gsap.to([prev, next], { scale: 29 / 32, duration: dur });
        gsap.to(prev, { autoAlpha: 0, x: s * 26, duration: dur });
        gsap.to(next, { autoAlpha: 1, x: -s * 26, duration: dur });
        gsap.to(nextSvg, { x: 0, y: -s * 2, rotate: 90, duration: dur });
        gsap.to(nextShaft, { autoAlpha: 0, duration: dur });
        gsap.to(circles, { backgroundColor: "rgba(255,255,255,0.1)", duration: dur });
      } else if (state === "slider") {
        gsap.to([prev, next], { x: 0, scale: 1, autoAlpha: 1, duration: dur });
        gsap.to(nextSvg, { x: -s * 3, y: 0, rotate: 0, duration: dur });
        gsap.to(nextShaft, { autoAlpha: 0, duration: dur });
        gsap.to(circles, { backgroundColor: "rgba(255,255,255,0.1)", duration: dur });
      } else if (state === "focus") {
        gsap.to(next, { scale: 32 / 29, x: 0, autoAlpha: 1, duration: dur });
        gsap.to(nextSvg, { x: 0, y: 0, rotate: 0, duration: dur });
        gsap.to(nextShaft, { autoAlpha: 1, duration: dur });
        gsap.to(circles[1], { backgroundColor: "rgba(255,255,255,0)", duration: dur });
      } else {
        gsap.to(next, { x: 0, autoAlpha: 0, scale: 40 / 32, duration: dur });
      }
    };
    const indicatorTo = (show: boolean, dur = 0.5) => {
      const s = S();
      if (show) gsap.to(indicator, { x: 0, scale: 1, autoAlpha: 1, duration: dur });
      else gsap.to(indicator, { x: -s * 26, autoAlpha: 0, scale: 29 / 40, duration: dur });
    };

    let mode: Mode = "active";
    const setMode = (m: Mode, dur = 0.5, force = false) => {
      const was = mode;
      if (m === was && !force) return;
      mode = m;
      const s = S();
      const proj = m === "project" || m === "about";
      gsap.to(imgsWrap, { x: s * (m === "active" ? 31 : m === "slider" ? 45 : 0), duration: dur });
      gsap.to(sliderWrap, { autoAlpha: proj ? 0 : 1, duration: dur });
      gsap.to(projectWrap, { autoAlpha: proj ? 1 : 0, duration: dur });
      gsap.to(projectThumb, { x: 0, scale: 1, duration: dur });
      thumbsTo(m === "active" ? "active" : m === "slider" ? "slider" : "open", dur);
      if (was !== m) {
        const out = T[was];
        gsap.to(out.rows, { yPercent: -100, duration: dur, onComplete: () => { if (mode !== was) gsap.set(out.box, { autoAlpha: 0 }); } });
      }
      const inn = T[m];
      gsap.set(inn.box, { autoAlpha: 1 });
      gsap.fromTo(inn.rows, { yPercent: was === m ? 0 : 100 }, { yPercent: 0, duration: dur });
      shapeTo(m !== "active", dur);
      arrowsTo(m === "active" ? "default" : m === "slider" ? "slider" : m === "next" ? "indicator" : "focus", dur);
      if (m === "next") indicatorTo(true, dur);
      else if (was === "next") indicatorTo(false, dur);
      R.classList.toggle("is-slider", m === "slider");
    };

    const fillTexts = (dur = 0.5) => {
      setText("active", CATEGORIES[L].title);
      roll("slider", CATEGORIES[L].title, mode === "slider" ? dur : 0);
      setText("next", CATEGORIES[(L + 1) % F].title, "Next Category");
    };
    setText("slider", CATEGORIES[0].title, "Category");
    setText("about", NAME, "About");
    fillTexts(0);

    /* ---------- cursor (fine pointers) ---------- */
    const cursor = q(".el-cursor");
    const cin = q(".el-cin");
    let cursorOn = false;
    const mouse = [innerWidth / 2, innerHeight / 2];
    const cpos = [innerWidth / 2, innerHeight / 2];
    const cursorTick = () => {
      cpos[0] += (mouse[0] - cpos[0]) * 0.1;
      cpos[1] += (mouse[1] - cpos[1]) * 0.1;
      cursor.style.transform = `translate3d(${cpos[0]}px, ${cpos[1]}px, 0)`;
    };
    if (FINE) {
      on(window, "mousemove", (e) => { mouse[0] = e.clientX; mouse[1] = e.clientY; });
      gsap.ticker.add(cursorTick);
      kills.push(() => gsap.ticker.remove(cursorTick));
    }
    const showCursor = () => { cursorOn = true; gsap.to(cin, { scale: 1 }); };
    const hideCursor = () => { cursorOn = false; gsap.to(cin, { scale: 0 }); };

    /* ---------- categories carousel ---------- */
    const catEls = qa(".el-cat");
    const carousel = letterHandoff({
      root: q(".el-cats"),
      categories: catEls.map((el) => ({
        chars: qa(".el-title .el-char", el),
        count: q(".el-nr", el),
        list: q(".el-cases", el),
        items: qa(".el-case", el),
      })),
      hidden: LOADER,
      wheelDivisor: PHONE() ? 1 : 2,
      letterOnly: PHONE,
      blocked: () => overlayOpen || loading,
      onIndex: (i) => {
        catEls.forEach((el, k) => el.classList.toggle("is-active", k === i));
        L = i;
        fillTexts();
        if (mode === "slider") thumbsTo("slider");
        else thumbsTo(mode === "active" ? "active" : "open");
        R.classList.add("is-sliding");
        gsap.delayedCall(navActive ? 1 : 2, () => R.classList.remove("is-sliding"));
      },
      onNext: (v) => {
        inNext = v;
        R.classList.toggle("is-next", v);
        if (v) { hideCursor(); setMode("next"); }
        else if (mode === "next") setMode("active");
      },
      onProgress: (p) => { indicator.textContent = String(p); },
      onScrolling: (s) => {
        R.classList.toggle("is-scrolling", s);
        if (s && cursorOn) { hideCursor(); if (mode === "project") setMode("active"); }
      },
    });
    kills.push(() => carousel.destroy());

    /* ---------- island interactions ---------- */
    const closeSlider = () => {
      if (!navActive) return;
      navActive = false;
      overlay.classList.remove("is-active");
      carousel.leaveSlider();
      setMode(inNext ? "next" : "active");
    };
    on(island, "click", () => {
      if (loading || overlayOpen || navActive) return;
      if (inNext) { carousel.jumpNext(); return; }
      if (mode !== "active") return;
      navActive = true;
      overlay.classList.add("is-active");
      carousel.enterSlider();
      setMode("slider");
    });
    if (FINE) on(island, "mouseleave", closeSlider);
    on(overlay, "click", closeSlider);
    on(overlay, "touchmove", closeSlider, { passive: true });
    [prev, next].forEach((el, k) => {
      on(el, "click", () => {
        if (loading || !navActive) return;
        const c = el.querySelector(".el-arw-circle")!;
        gsap.killTweensOf(c);
        gsap.to(c, { scale: 1, ease: "power3.in", duration: 0.1 });
        gsap.to(c, { scale: 1.2, ease: "power3.out", delay: 0.1, duration: 0.4 });
        carousel.slide(k === 0 ? -1 : 1);
      });
      if (FINE) {
        on(el, "mouseenter", () => gsap.to(el.querySelector(".el-arw-circle"), { scale: 1.2 }));
        on(el, "mouseleave", () => gsap.to(el.querySelector(".el-arw-circle"), { scale: 1 }));
      }
    });

    /* ---------- cards: hover shows the project in the island, click opens the case view ---------- */
    const view = q(".el-view");
    const viewBg = q(".el-view-bg");
    const viewMedia = q(".el-view-media");
    const viewImg = q<HTMLImageElement>(".el-view-media img");
    const viewRows = qa(".el-view-text > div > *");
    let viewFrom: HTMLElement | null = null;
    let dragStart = [0, 0];
    on(q(".el-cats"), "mousedown", (e) => { dragStart = [e.clientX, e.clientY]; });
    on(q(".el-cats"), "touchstart", (e) => { dragStart = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
    qa<HTMLAnchorElement>(".el-cover").forEach((a) => {
      const ci = Number(a.dataset.cat);
      const k = Number(a.dataset.case);
      const c = CATEGORIES[ci].cases[k];
      if (FINE) {
        on(a, "mouseenter", () => {
          if (loading || inNext || navActive || carousel.isSliding()) return;
          showCursor();
          projectImg.src = U(c.img, 120);
          setText("project", c.title, "View Project");
          setMode("project");
        });
        on(a, "mouseleave", () => {
          if (loading || inNext || navActive) return;
          hideCursor();
          if (mode === "project") setMode("active");
        });
      }
      on(a, "click", (e) => {
        e.preventDefault();
        if (Math.hypot(e.clientX - dragStart[0], e.clientY - dragStart[1]) > 6) return;
        if (loading || overlayOpen || carousel.isSliding() || R.classList.contains("is-scrolling")) return;
        openCase(a, ci, k);
      });
    });
    const openCase = (a: HTMLElement, ci: number, k: number) => {
      const c = CATEGORIES[ci].cases[k];
      overlayOpen = true;
      hideCursor();
      if (mode !== "active") setMode("active");
      viewFrom = a;
      viewImg.src = U(c.img, 1600);
      viewRows[0].textContent = `Sample project, ${CATEGORIES[ci].title}, ${c.year}`;
      viewRows[1].textContent = c.title;
      const r = a.getBoundingClientRect();
      gsap.set(view, { autoAlpha: 1 });
      gsap.to(nav, { autoAlpha: 0, duration: 0.5 });
      gsap.fromTo(viewBg, { opacity: 0 }, { opacity: 1, duration: 0.6 });
      gsap.fromTo(viewMedia, { left: r.left, top: r.top, width: r.width, height: r.height },
        { left: 0, top: 0, width: innerWidth, height: innerHeight, duration: RM ? 0 : 1, ease: "power3.inOut", onComplete: () => { gsap.set(viewMedia, { clearProps: "left,top,width,height" }); } });
      gsap.fromTo(viewRows, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.08, delay: RM ? 0 : 0.6, ease: "power3.out" });
      gsap.fromTo(q(".el-view .el-close"), { scale: 0 }, { scale: 1, duration: 0.5, delay: 0.5 });
    };
    const closeCase = () => {
      const r = viewFrom?.getBoundingClientRect();
      gsap.to(viewRows, { yPercent: 110, duration: 0.5, ease: "power3.in" });
      gsap.to(q(".el-view .el-close"), { scale: 0, duration: 0.4 });
      if (r && !RM) gsap.to(viewMedia, { left: r.left, top: r.top, width: r.width, height: r.height, duration: 1, ease: "power3.inOut", delay: 0.2 });
      gsap.to(viewBg, { opacity: 0, duration: 0.6, delay: 0.5 });
      gsap.to(nav, { autoAlpha: 1, duration: 0.5, delay: 0.8 });
      gsap.to(view, { autoAlpha: 0, duration: 0.3, delay: RM ? 0 : 1.2, onComplete: () => { overlayOpen = false; gsap.set(viewMedia, { clearProps: "all" }); } });
    };
    on(q(".el-view .el-close"), "click", closeCase);

    /* ---------- header: name link hover hands the island to an About state; (Info) / click opens the info view ---------- */
    const about = q(".el-about");
    const arrow = q(".el-arrow");
    const link = q(".el-link");
    let modeBeforeAbout: Mode = "active";
    if (FINE) {
      on(link, "mouseenter", () => {
        if (loading || overlayOpen) return;
        gsap.to(arrow, { rotate: 45 });
        modeBeforeAbout = mode === "about" ? modeBeforeAbout : mode;
        projectImg.src = U(ABOUT_IMG, 120);
        setMode("about");
      });
      on(link, "mouseleave", () => {
        gsap.to(arrow, { rotate: 0 });
        if (mode === "about") setMode(inNext ? "next" : modeBeforeAbout === "project" ? "active" : modeBeforeAbout);
      });
    }
    const openAbout = () => {
      if (loading || overlayOpen) return;
      overlayOpen = true;
      if (mode === "about") setMode(inNext ? "next" : "active");
      gsap.to(nav, { autoAlpha: 0, duration: 0.5 });
      gsap.fromTo(about, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 });
      gsap.fromTo(qa(".el-about > *:not(.el-close)"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08, delay: 0.2, ease: "power3.out" });
    };
    const closeAbout = () => {
      gsap.to(about, { autoAlpha: 0, duration: 0.5, onComplete: () => { overlayOpen = false; } });
      gsap.to(nav, { autoAlpha: 1, duration: 0.5, delay: 0.3 });
    };
    on(link, "click", openAbout);
    on(q(".el-info"), "click", openAbout);
    on(q(".el-about .el-close"), "click", closeAbout);
    qa(".el-close").forEach((b) => {
      if (FINE) on(b, "mouseenter", () => gsap.fromTo(q(".el-cross", b), { rotate: -45 }, { rotate: 135, duration: 1, ease: "power3.out" }));
      on(b, "click", () => {
        const c = q(".el-close-circle", b);
        gsap.timeline().to(c, { scale: 0.8, duration: 0.2, ease: "power3.in" }).to(c, { scale: 1, duration: 0.3, ease: "power3.out" });
      });
    });
    on(window, "keydown", (e) => {
      if (e.key !== "Escape") return;
      if (overlayOpen && gsap.getProperty(view, "autoAlpha") === 1) closeCase();
      else if (overlayOpen) closeAbout();
      else closeSlider();
    });

    /* ---------- intro: hand over from the loader to the page ---------- */
    const reveal = q(".el-reveal");
    const catsInner = q(".el-cats");
    const headerLines = qa(".el-hline");
    const loaderEl = q(".el-loader");
    const islandRest = (dur: number) => {
      gsap.set(ncats, { autoAlpha: 1 });
      gsap.set(T.active.box, { autoAlpha: 1 });
      gsap.set(imgsWrap, { x: S() * 31 });
      thumbsTo("active", 0);
      shapeTo(false, dur);
      gsap.set(shape, { autoAlpha: 1, scale: 1 });
      arrowsTo("default", 0);
      gsap.set(next, { autoAlpha: 1 });
    };
    const handover = () => {
      if (!alive) return;
      gsap.set(loaderEl, { zIndex: 1 });
      gsap.delayedCall(1, () => { loading = false; gsap.set(loaderEl, { display: "none" }); R.classList.remove("is-intro"); });
      gsap.fromTo(headerLines, { yPercent: 100 }, { yPercent: 0, stagger: 0.1, delay: 0.7, duration: 1 });
      // skip pill leaves
      gsap.set(skipEl, { pointerEvents: "none" });
      gsap.to(skipTitle, { yPercent: -100 });
      // arrows + shape
      const s = S();
      gsap.set([prev, next], { scale: 29 / 32 });
      gsap.set(nextSvg, { y: -s * 2, rotate: 90 });
      gsap.set(nextShaft, { autoAlpha: 0 });
      gsap.fromTo(next, { autoAlpha: 0, x: -s * 110 }, { autoAlpha: 1, x: -s * 26, duration: 1, ease: "power3.inOut" });
      shapeTo(false);
      // categories reveal from a bottom strip (box resize, no clip-path tweens)
      gsap.set(reveal, { autoAlpha: 1 });
      stripReveal(reveal, catsInner, { inset: PHONE() ? 100 / 375 : 375 / 1440 });
      carousel.intro();
      // island content
      gsap.set(imgsWrap, { x: s * 31 });
      thumbsTo("active", 0);
      gsap.set(T.active.box, { autoAlpha: 1 });
      gsap.to(ncats, { autoAlpha: 1, duration: 1, ease: "power3.inOut" });
      gsap.fromTo(sliderWrap, { autoAlpha: 0, x: s * 85 }, { autoAlpha: 1, x: 0, duration: 1, ease: "power3.inOut" });
      gsap.fromTo(T.active.rows, { yPercent: 300 }, { yPercent: 0, duration: 1, ease: "power3.inOut" });
    };

    let loader: ReturnType<typeof countWipeLoader> | null = null;
    if (LOADER) {
      R.classList.add("is-intro");
      gsap.set(headerLines, { yPercent: 100 });
      // preload what the first screens need: loader photos, the first category, island thumbs
      const srcs = [
        ...LOADER_IMGS.map((id) => U(id, 1600)),
        ...CATEGORIES[0].cases.map((c) => U(c.img, 900)),
        ...CATEGORIES.map((_, i) => U(thumbOf(i), 120)),
      ];
      let loaded = 0;
      srcs.forEach((src) => { const im = new Image(); im.onload = im.onerror = () => { loaded++; }; im.src = src; });
      const safety = gsap.delayedCall(8, () => { loaded = srcs.length; });
      kills.push(() => safety.kill());
      loader = countWipeLoader({
        labels: qa(".el-llabel"),
        digits: qa(".el-digit"),
        wordChars: qa(".el-ltitle .el-char"),
        word: q(".el-ltitle"),
        boxes: qa(".el-limage"),
        imgs: qa(".el-limg img"),
        inset: PHONE() ? 100 / 375 : 375 / 1440,
        progress: () => (loaded / srcs.length) * 99,
        done: () => loaded >= srcs.length,
        onPhotos: () => {
          const s = S();
          gsap.set(skipEl, { pointerEvents: "all" });
          gsap.fromTo(skipTitle, { yPercent: 100, autoAlpha: 1 }, { yPercent: 0, duration: 1, ease: "power3.inOut" });
          gsap.fromTo(shape, { scale: 0, autoAlpha: 0, width: s * 53, height: s * 53, borderRadius: s * 53 }, { scale: 1, autoAlpha: 1, width: s * 80, duration: 1, autoRound: false });
        },
        onReveal: handover,
      });
      on(skipEl, "click", () => { gsap.set(skipEl, { pointerEvents: "none" }); gsap.to(skipTitle, { yPercent: -100 }); loader?.skip(); });
      kills.push(() => loader?.destroy());
    } else {
      // reduced motion or ?intro=0: settled state
      loading = false;
      gsap.set(loaderEl, { display: "none" });
      gsap.set(reveal, { autoAlpha: 1 });
      islandRest(0);
    }

    const onResize = () => { setMode(mode, 0, true); gsap.set(imgsWrap, { x: S() * (mode === "active" ? 31 : mode === "slider" ? 45 : 0) }); };
    on(window, "resize", onResize);

    return () => {
      alive = false;
      kills.forEach((k) => k());
      gsap.killTweensOf("*");
    };
  }, []);

  return (
    <div className="ellingsen" ref={root}>
      <header className="el-header">
        <button className="el-info" type="button">(Info)</button>
        <div className="el-htitle">
          {HEADER_LINES.map((l, i) => (
            <div className="el-parent" key={i}>
              <div className="el-hline">
                {l.link && (
                  <a className="el-link" role="button" tabIndex={0}>
                    {l.link} <span className="el-arrow">↗</span>
                  </a>
                )}
                {l.rest}
              </div>
            </div>
          ))}
        </div>
      </header>

      <div className="el-reveal">
        <div className="el-cats">
          {CATEGORIES.map((cat, ci) => (
            <div className={`el-cat${ci === 0 ? " is-active" : ""}`} key={cat.title}>
              <div className={`el-heading is-${cat.title.toLowerCase()}`}>
                <h2 className="el-title" aria-label={cat.title}>
                  {cat.title.split("").map((ch, k) => (
                    <span className="el-char" key={k} aria-hidden>{ch}</span>
                  ))}
                </h2>
                <div className="el-count"><div className="el-nr">({pad(cat.cases.length)})</div></div>
              </div>
              <ul className={`el-cases is-${cat.layout}`}>
                {cat.cases.map((c, k) => (
                  <li className="el-case" key={c.img}>
                    <a className="el-cover" href="#" data-cat={ci} data-case={k} tabIndex={-1} aria-label={`${c.title} (sample project)`}>
                      <div className="el-ctitle">{c.title}</div>
                      <img className="el-img" src={U(c.img, 900)} alt="" loading={ci === 0 ? "eager" : "lazy"} draggable={false} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="el-note">{NOTE}</p>

      <nav className="el-nav" aria-label="Categories">
        <div className="el-overlay" />
        <div className="el-island">
          <div className="el-pages">
            <div className="el-skip"><div className="el-skip-text"><div className="el-skip-title">Skip</div></div></div>
            <div className="el-ncats">
              <div className="el-nimgs">
                <div className="el-nslider">
                  {CATEGORIES.map((c, i) => (
                    <div className="el-nthumb" key={c.title}><img src={U(thumbOf(i), 120)} alt="" /></div>
                  ))}
                </div>
                <div className="el-nproject"><div className="el-nthumb"><img src={U(thumbOf(0), 120)} alt="" /></div></div>
              </div>
              <div className="el-ntext">
                <div className="el-t el-t-active"><div className="el-ttl"><div /></div></div>
                <div className="el-t el-t-slider"><div className="el-label"><div /></div><div className="el-ttl"><div /></div></div>
                <div className="el-t el-t-project"><div className="el-label"><div /></div><div className="el-ttl"><div /></div></div>
                <div className="el-t el-t-next"><div className="el-label"><div /></div><div className="el-ttl"><div /></div></div>
                <div className="el-t el-t-about"><div className="el-label"><div /></div><div className="el-ttl"><div /></div></div>
              </div>
            </div>
          </div>
          <div className="el-ui">
            <div className="el-indicator">0</div>
            <div className="el-arrows">
              <div className="el-arw is-prev" aria-label="Previous category"><div className="el-arw-flip"><Arrow /></div><div className="el-arw-circle" /></div>
              <div className="el-arw is-next" aria-label="Next category"><Arrow /><div className="el-arw-circle" /></div>
            </div>
            <div className="el-shape" />
          </div>
        </div>
        <div className="el-box" />
      </nav>

      <div className="el-cursor" aria-hidden><div className="el-cin"><Cross /></div></div>

      <div className="el-view" aria-hidden>
        <div className="el-view-bg" />
        <div className="el-view-media"><img alt="" /></div>
        <div className="el-view-text">
          <div><p className="el-view-label" /></div>
          <div><h3 className="el-view-title" /></div>
        </div>
        <button className="el-close" type="button" aria-label="Close"><Cross /><span className="el-close-circle" /></button>
      </div>

      <div className="el-about" aria-hidden>
        <div className="el-about-img"><img src={U(ABOUT_IMG, 700)} alt="" /></div>
        <h3 className="el-about-name">{NAME}</h3>
        <p className="el-about-text">{ABOUT_TEXT}</p>
        <p className="el-about-note">{NOTE}</p>
        <button className="el-close" type="button" aria-label="Close"><Cross /><span className="el-close-circle" /></button>
      </div>

      <div className="el-loader">
        <div className="el-limages">
          {LOADER_IMGS.map((id) => (
            <div className="el-limage" key={id}><div className="el-limg"><img src={U(id, 1600)} alt="" /></div></div>
          ))}
        </div>
        <div className="el-ltitle" aria-label={NAME}>
          {"Ellingsen".split("").map((ch, k) => <span className="el-char" key={k} aria-hidden>{ch}</span>)}
        </div>
        <ul className="el-lcats">
          {LOADER_LABELS.map((l) => <li className="el-lcat" key={l}><div className="el-llabel">{l}</div></li>)}
        </ul>
        <div className="el-pct">
          <div className="el-digit"><div>0</div><div>0</div></div>
          <div className="el-digit"><div>0</div><div>0</div></div>
        </div>
      </div>
    </div>
  );
}
