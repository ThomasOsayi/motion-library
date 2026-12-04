"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeRibbonSheets } from "@/lib/patterns/ribbon-sheets";
import { makeExtrudePart } from "@/lib/patterns/extrude-part";
import { stickyIndex } from "@/lib/patterns/sticky-index";
import { CHIPS } from "./content";
import { Dialogs, Header, Loader, Main } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power3.out";

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { addEventListener(e, f, o); kills.push(() => removeEventListener(e, f, o)); };
    const onEl = (el: Element, e: string, f: EventListener) => { el.addEventListener(e, f); kills.push(() => el.removeEventListener(e, f)); };
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const ctx = gsap.context(() => {}, R);
    kills.push(() => ctx.revert());

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (!RM && FINE) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    onEl(R, "click", (e) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      closeMenu(); closeDrop();
      const id = a.hash.slice(1), t = id === "top" ? 0 : document.getElementById(id);
      if (t === null) return;
      if (lenis) lenis.scrollTo(t as HTMLElement | number, { duration: 1.6 });
      else if (t === 0) scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
      else (t as HTMLElement).scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    });

    /* ---------- header: hides going down, returns going up; dims sibling links on hover ---------- */
    const header = $("[data-header]");
    let lastY = 0;
    const onHeadScroll = () => {
      const y = scrollY, d = y - lastY;
      header.classList.toggle("is-scrolled", y > 40);
      if (y < 120) header.classList.remove("is-hidden");
      else if (d > 2 && !header.classList.contains("is-drop") && !R.classList.contains("is-locked")) header.classList.add("is-hidden");
      else if (d < -6) header.classList.remove("is-hidden");
      else if (Math.abs(d) <= 2) return; // ignore sub-pixel settling, keep the reference point
      lastY = y;
    };
    on("scroll", onHeadScroll, { passive: true });

    /* dropdown */
    const drop = $("[data-drop]"), dropBtn = $("[data-drop-btn]");
    const openDrop = () => { drop.classList.add("is-open"); header.classList.add("is-drop"); dropBtn.setAttribute("aria-expanded", "true"); };
    const closeDrop = () => { drop.classList.remove("is-open"); header.classList.remove("is-drop"); dropBtn.setAttribute("aria-expanded", "false"); };
    if (FINE) { onEl(drop, "mouseenter", openDrop); onEl(drop, "mouseleave", closeDrop); }
    onEl(dropBtn, "click", () => (drop.classList.contains("is-open") ? closeDrop() : openDrop()));

    /* mobile menu */
    const menu = $("[data-menu]");
    const openMenu = () => {
      menu.classList.add("is-open"); menu.setAttribute("aria-hidden", "false"); lock(true);
      if (!RM) gsap.fromTo($$(".ts-menu-item, .ts-menu-cta", menu), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE, stagger: 0.05, delay: 0.1 });
    };
    function closeMenu() { if (!menu.classList.contains("is-open")) return; menu.classList.remove("is-open"); menu.setAttribute("aria-hidden", "true"); lock(false); }
    onEl($("[data-menu-open]"), "click", openMenu);
    onEl($("[data-menu-close]"), "click", closeMenu);
    const co = $("[data-menu-co]"), coBtn = $("[data-menu-co-btn]");
    onEl(coBtn, "click", () => { const o = co.classList.toggle("is-open"); coBtn.setAttribute("aria-expanded", String(o)); });

    /* contact panel */
    const contact = $("[data-contact]");
    const openContact = () => { closeMenu(); closeDrop(); contact.classList.add("is-open"); contact.setAttribute("aria-hidden", "false"); lock(true); };
    const closeContact = () => { contact.classList.remove("is-open"); contact.setAttribute("aria-hidden", "true"); lock(false); };
    $$("[data-contact-open]").forEach((b) => onEl(b, "click", openContact));
    $$("[data-contact-close]").forEach((b) => onEl(b, "click", closeContact));
    onEl($("[data-form]"), "submit", (e) => { e.preventDefault(); $("[data-form-note]").textContent = "Thanks. This is a demo, so nothing was sent."; });

    /* dialogs for the chips */
    const dialog = $("[data-dialog]");
    const openDialog = (id: string) => {
      $$("[data-dialog-card]").forEach((c) => c.classList.toggle("is-on", c.dataset.dialogCard === id));
      dialog.classList.add("is-open"); dialog.setAttribute("aria-hidden", "false"); lock(true);
    };
    const closeDialog = () => { dialog.classList.remove("is-open"); dialog.setAttribute("aria-hidden", "true"); lock(false); };
    $$("[data-dialog-close]").forEach((b) => onEl(b, "click", closeDialog));
    $$<HTMLButtonElement>(".ts-part-chip button").forEach((b, i) => onEl(b, "click", () => openDialog(CHIPS[i].id)));
    on("keydown", (e) => { if (e.key === "Escape") { closeDialog(); closeContact(); closeMenu(); closeDrop(); } });

    /* ---------- hero: generated brushed metal sheets ---------- */
    const heroCanvas = $<HTMLCanvasElement>("[data-hero-canvas]");
    let sheets: ReturnType<typeof makeRibbonSheets> | null = null;
    try { sheets = makeRibbonSheets(heroCanvas, { count: 7, reduced: RM, bg: "#0e0e0e", tint: [0.82, 0.82, 0.84] }); } catch { R.classList.add("no-gl"); }
    kills.push(() => sheets?.kill());

    /* ---------- part floating in the grid ---------- */
    const chipEls = $$("[data-chip-anchor]");
    let part: ReturnType<typeof makeExtrudePart> | null = null;
    try {
      part = makeExtrudePart($<HTMLCanvasElement>("[data-part-canvas]"), {
        reduced: RM,
        anchors: CHIPS.map((c) => ({ at: c.at, offset: c.off })),
        onAnchors: (pts) => pts.forEach((p, i) => { const el = chipEls[i]; if (el) el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`; }),
      });
    } catch { R.classList.add("no-gl"); }
    kills.push(() => part?.kill());

    /* ---------- reduced motion: static page ---------- */
    if (RM) {
      R.classList.add("is-static");
      $("[data-loader]").remove();
      part?.setProgress(1);
      $$("[data-q-card]").forEach((c, i) => c.classList.toggle("is-on", i === 0));
      return () => { alive = false; kills.forEach((k) => k()); };
    }

    /* ---------- loader: light screen with the spinning mark, cut to black, hero settles ---------- */
    lock(true);
    const loader = $("[data-loader]"), word = $("[data-scramble]", header);
    const scramble = (el: HTMLElement, text: string, dur = 0.9) => {
      const glyphs = "ABCDEFGHJKLMNOPRSTUVWXYZ0123456789/<>";
      const st = { p: 0 };
      return gsap.to(st, {
        p: 1, duration: dur, ease: "none",
        onUpdate: () => {
          const n = Math.floor(st.p * text.length);
          el.textContent = text.slice(0, n) + Array.from(text.slice(n), (c) => (c === " " ? " " : glyphs[(Math.random() * glyphs.length) | 0])).join("").slice(0, Math.max(0, Math.ceil((1 - st.p) * text.length)));
        },
        onComplete: () => { el.textContent = text; },
      });
    };
    const heroLines = $$(".ts-hero-title .ts-line > span");
    gsap.set(heroLines, { yPercent: 110 });
    gsap.set(["[data-hero-lead]", "[data-hero-down]", ".ts-nav-pill", ".ts-mnav"], { opacity: 0, y: 12 });
    word.textContent = "";
    const intro = gsap.timeline({ delay: 0.15, onComplete: () => { if (alive) { lock(false); loader.remove(); } } });
    intro
      .fromTo(".ts-loader-mark", { rotate: -90, opacity: 0, scale: 0.8 }, { rotate: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" })
      .to(".ts-loader-mark", { rotate: 180, duration: 0.8, ease: "power2.inOut" })
      .to("[data-loader-dark]", { opacity: 1, duration: 0.35, ease: "none" }, "-=0.25")
      .to(".ts-loader-mark", { opacity: 0, duration: 0.2 }, "<")
      .to(loader, { opacity: 0, duration: 0.6, ease: "none" })
      .add(() => { scramble(word, "TESSEL", 0.8); }, "<")
      .to(heroLines, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.08 }, "<0.1")
      .to(["[data-hero-lead]", ".ts-nav-pill", ".ts-mnav"], { opacity: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.06 }, "<0.2")
      .to("[data-hero-down]", { opacity: 1, y: 0, duration: 0.6, ease: EASE }, "<0.3");
    kills.push(() => intro.kill());

    /* hero: copy drifts, camera pushes in as the hero leaves */
    const heroTl = gsap.timeline({ scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true, onUpdate: (s) => sheets?.setProgress(s.progress) } });
    heroTl.to("[data-hero-title]", { yPercent: -35, ease: "none" }, 0).to("[data-hero-lead]", { yPercent: -60, ease: "none" }, 0);

    /* ---------- word fills (gray to ink, scrubbed) ---------- */
    $$("[data-wordfill]").forEach((p) => {
      const ws = $$(".ts-wf", p);
      const dark = !!p.closest(".ts-dark");
      const ink = dark ? "#f8f8f8" : "#080808", dim = dark ? "rgba(248,248,248,.26)" : "rgba(8,8,8,.22)", half = dark ? "rgba(248,248,248,.48)" : "rgba(8,8,8,.42)";
      ws.forEach((w) => (w.style.color = dim));
      const st = ScrollTrigger.create({
        trigger: p, start: "top 85%", end: dark ? "bottom 45%" : "bottom 55%", scrub: true,
        onUpdate: (s) => {
          const k = s.progress * (ws.length + 2);
          ws.forEach((w, i) => { const on = k > i + 1; w.style.color = on ? (w.classList.contains("is-dim") ? half : ink) : dim; });
        },
      });
      kills.push(() => st.kill());
    });

    /* ---------- generic reveals ---------- */
    $$("[data-reveal]").forEach((el) => {
      gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" } });
    });

    /* fibre diagrams draw in */
    $$(".ts-fibre").forEach((svg) => {
      const lines = $$<HTMLElement>(".ts-fibre-lines path", svg);
      gsap.fromTo(lines, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: { each: 0.025, from: "center" }, scrollTrigger: { trigger: svg, start: "top 80%" } });
    });

    /* comparison boxes start lopsided and even out (desktop) */
    const boxes = $$(".ts-dual-box");
    const mmBox = gsap.matchMedia();
    mmBox.add("(min-width: 768px)", () => {
      gsap.fromTo(boxes[0], { flexGrow: 0.34 }, { flexGrow: 1, ease: "none", scrollTrigger: { trigger: ".tessel .ts-dual-boxes", start: "top 95%", end: "top 30%", scrub: true } });
    });
    kills.push(() => mmBox.revert());

    /* comparison: the light ground greys out as the dark section arrives */
    gsap.fromTo("[data-dual-shade]", { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: "[data-dual]", start: "top top", end: "bottom 30%", scrub: true } });

    /* ---------- part: settles into the grid ---------- */
    ScrollTrigger.create({ trigger: "[data-part]", start: "top bottom", end: "bottom top", scrub: true, onUpdate: (s) => part?.setProgress(gsap.utils.clamp(0, 1, s.progress * 1.6)) });

    /* ---------- photo parallax ---------- */
    $$("[data-px] img").forEach((im) => gsap.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

    const mm = gsap.matchMedia();
    kills.push(() => mm.revert());

    /* ---------- production strip: title climbs, photos travel left ---------- */
    const tl = $("[data-tl]"), track = $("[data-tl-track]"), tlH = $("[data-tl-h]");
    const tlTl = gsap.timeline({ scrollTrigger: { trigger: tl, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } });
    tlTl
      .fromTo(tlH, { y: () => innerHeight * 0.36 }, { y: 0, ease: "power1.inOut", duration: 0.18 }, 0)
      .fromTo("[data-tl-rail]", { y: () => innerHeight * 0.22 }, { y: 0, ease: "power1.inOut", duration: 0.18 }, 0)
      .fromTo(track, { x: () => innerWidth * 0.04 }, { x: () => -(track.scrollWidth - innerWidth + innerWidth * 0.015 * 2), ease: "none", duration: 0.82 }, 0.18);
    // dot on each rule lights up as its item passes the left third
    const rules = $$(".ts-tl-rule", track);
    const stDots = ScrollTrigger.create({
      trigger: tl, start: "top top", end: "bottom bottom",
      onUpdate: () => rules.forEach((r) => r.classList.toggle("is-on", r.getBoundingClientRect().left < innerWidth * 0.66)),
    });
    kills.push(() => stDots.kill());

    /* ---------- customers: one card opens at a time, blue light rises ---------- */
    const cards = $$("[data-q-card]");
    const qi = stickyIndex({
      trigger: $("[data-q]"), items: cards, start: "top top", end: "bottom bottom", active: "is-on", prev: null, next: null,
      onProgress: (p) => { $("[data-q-bar]").style.transform = `scaleX(${p})`; },
    });
    kills.push(() => qi.kill());
    gsap.timeline({ scrollTrigger: { trigger: "[data-q]", start: "top bottom", end: "bottom bottom", scrub: true } })
      .fromTo("[data-q-glow]", { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", duration: 0.5 })
      .fromTo("[data-q-white]", { scale: 0 }, { scale: 1, ease: "power2.in", duration: 0.25 }, 0.75);

    /* ---------- film: the thumbnail grows into the frame ---------- */
    const film = $("[data-film]"), frame = $("[data-film-frame]");
    const fs = { p: 0 };
    const renderFilm = () => {
      const W = innerWidth, H = innerHeight, mob = W < 768;
      const tw = mob ? W * 0.34 : W * 0.19, th = tw * 0.62, m = mob ? 20 : 19;
      const fw = W - m * 2, fh = mob ? fw * 0.62 : H - 160;
      const p = fs.p, e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const w = tw + (fw - tw) * e, h = th + (fh - th) * e;
      const x0 = W - m - tw, y0 = H - m - th - (mob ? 60 : 0), x1 = m, y1 = (H - fh) / 2;
      Object.assign(frame.style, { width: `${w}px`, height: `${h}px`, left: `${x0 + (x1 - x0) * e}px`, top: `${y0 + (y1 - y0) * e}px` });
      $("[data-film-wide]").style.opacity = String(gsap.utils.clamp(0, 1, (e - 0.35) * 2));
    };
    renderFilm();
    gsap.to(fs, { p: 1, ease: "none", scrollTrigger: { trigger: film, start: "top top", end: "bottom bottom", scrub: true, onRefresh: renderFilm }, onUpdate: renderFilm });
    on("resize", renderFilm);
    gsap.fromTo("[data-film-chip]", { opacity: 1 }, { opacity: 0, ease: "none", scrollTrigger: { trigger: film, start: "top top", end: "30% top", scrub: true } });

    /* ---------- industries: card opens to full bleed, sectors step through ---------- */
    const ind = $("[data-ind]"), card = $("[data-ind-card]"), inner = $("[data-ind-inner]");
    const imgs = $$("[data-ind-img]"), tabs = $$("[data-ind-tab]"), nEl = $("[data-ind-n]");
    let cur = 0;
    const show = (i: number) => {
      if (i === cur) return; cur = i;
      imgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
      tabs.forEach((t, k) => t.classList.toggle("is-on", k === i));
      nEl.textContent = String(i + 1).padStart(2, "0");
    };
    const ic = { a: 0 };
    const renderInd = () => {
      const W = innerWidth, H = innerHeight, mob = W < 768;
      const insetX = (mob ? 0.08 : 0.11) * W * (1 - ic.a), insetT = (mob ? 0.2 : 0.2) * H * (1 - ic.a), insetB = 0;
      Object.assign(card.style, { left: `${insetX}px`, right: `${insetX}px`, top: `${insetT}px`, bottom: `${insetB}px` });
      Object.assign(inner.style, { left: `${-insetX}px`, top: `${-insetT}px`, width: `${W}px`, height: `${H}px` });
    };
    renderInd();
    on("resize", renderInd);
    gsap.timeline({ scrollTrigger: { trigger: ind, start: "top bottom", end: "top top", scrub: true, onRefresh: renderInd } })
      .to(ic, { a: 1, ease: "none", onUpdate: renderInd });
    const stInd = ScrollTrigger.create({ trigger: ind, start: "top top", end: "bottom bottom", onUpdate: (s) => show(Math.min(imgs.length - 1, Math.floor(s.progress * imgs.length * 0.999))) });
    kills.push(() => stInd.kill());
    tabs.forEach((t, i) => onEl(t, "click", () => {
      const y = stInd.start + ((i + 0.5) / imgs.length) * (stInd.end - stInd.start);
      if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: "smooth" });
    }));

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(() => { if (alive) refresh(); });
    on("load", refresh);

    return () => { alive = false; kills.forEach((k) => k()); };
  }, []);

  return (
    <div className="tessel" ref={root}>
      <Loader />
      <Header />
      <Main />
      <Dialogs />
    </div>
  );
}
