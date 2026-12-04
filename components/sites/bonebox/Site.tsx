"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import Lenis from "lenis";
import { makeBlockDither, blockOrder, MARK_B, REST_B } from "@/lib/patterns/block-dither";
import { makeBlockIntro } from "@/lib/patterns/block-intro";
import { makeScramble, type Scramble } from "@/lib/patterns/scramble-label";
import { makeFilm, CLIPS, FILM_LEN } from "./film";
import { Bar, CursorLabel, Header, Loader, Main, Reel, Stack, WorkButton } from "./Sections";
import { drawIcon, tileReveal } from "./motion";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

const ORDER = blockOrder(MARK_B, REST_B);
const DARK: [number, number, number] = [26, 28, 28], CREAM: [number, number, number] = [249, 244, 235];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const desk = () => innerWidth >= 1000;
    const params = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    let alive = true;
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const onEl = (el: EventTarget, e: string, f: EventListener, o?: AddEventListenerOptions) => { el.addEventListener(e, f, o); kills.push(() => el.removeEventListener(e, f, o)); };
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const setVh = () => R.style.setProperty("--vh", `${innerHeight}px`);
    setVh(); on("resize", setVh);

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    onEl(R, "click", ((e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      if (a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    }) as EventListener);

    /* ---------- scramble labels ---------- */
    const scr = new Map<HTMLElement, Scramble>();
    $$("[data-scr]").forEach((el) => { const s = makeScramble(el); scr.set(el, s); if (RM) s.show(); else s.clear(); });
    $$("[data-scr-hover]").forEach((el) => {
      const s = makeScramble(el, { duration: 0.15 }); s.show();
      const host = el.closest<HTMLElement>(".btn,.ccard,a,button") ?? el;
      if (FINE) onEl(host, "mouseenter", () => s.play());
    });
    kills.push(() => scr.forEach((s) => s.kill()));

    /* ---------- backdrop (WebGL pixel grid), film, services halftone ---------- */
    const glCanvas = $<HTMLCanvasElement>("[data-gl]");
    const bd = makeBlockDither(glCanvas, { bg: DARK, ink: [62, 64, 64], cursor: CREAM, order: ORDER, cursorOn: FINE && !RM, dprMax: desk() ? 2 : 1.5 });
    kills.push(() => bd.kill());
    const loadImg = (src: string) => new Promise<HTMLImageElement>((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(i); i.src = src; });
    const imgs = { eye: new Image(), ink: new Image(), water: new Image(), ink2: new Image() };
    const office = new Image();
    const film = makeFilm(800, 450, imgs, { hold: params.get("clip") ?? undefined });
    const hero = $("[data-sec=hero]"), services = $("[data-sec=services]");
    const heroLayer = bd.addLayer({ el: hero, source: film.canvas, mode: "color", live: true });
    bd.addLayer({ el: services, source: office, mode: "dither", gain: 0.62 });
    let filmT = 0, filmPlaying = true, reelOpen = false;
    const miniFilm = $<HTMLCanvasElement>("[data-mini-film]"), miniCtx = miniFilm.getContext("2d")!;
    const filmTick = (_t: number, dt: number) => {
      const r = hero.getBoundingClientRect();
      const heroOn = r.bottom > -innerHeight * 0.1;
      const miniOn = desk() && R.querySelector('[data-sitem="hero"].is-open') != null;
      if (!(heroOn || reelOpen || miniOn) || !filmPlaying) return;
      filmT += (RM ? 0 : dt / 1000);
      film.update(filmT);
      if (miniOn) miniCtx.drawImage(film.canvas, 250, 0, 300, 450, 0, 0, miniFilm.width, miniFilm.height);
      if (reelOpen) drawReel();
    };
    gsap.ticker.add(filmTick);
    kills.push(() => gsap.ticker.remove(filmTick));

    /* ---------- header: icon grid, message per section ---------- */
    const iconC = $<HTMLCanvasElement>("[data-icon]");
    let icon = "", iconKill: (() => void) | null = null;
    const setIcon = (name: string) => { if (name === icon) return; icon = name; iconKill?.(); iconKill = drawIcon(iconC, name, CREAM, !RM); };
    setIcon("mark");
    const msgEl = $("[data-msg]");
    const msg = makeScramble(msgEl, { duration: 0.15 });
    let curSec = "";
    const setSection = (el: HTMLElement) => {
      const key = el.dataset.sec!;
      if (key === curSec) return; curSec = key;
      const labels = (el.dataset.labels ?? "").split("|");
      msg.setText(labels[(Math.random() * labels.length) | 0], !RM);
      setIcon(el.dataset.ico ?? "mark");
      R.dataset.section = key;
      syncStack();
    };
    const secs = $$("[data-sec]");

    /* ---------- sticky items on the right (desktop) ---------- */
    const sitems = $$("[data-sitem]");
    const manual = new Map<HTMLElement, boolean>();
    function syncStack() {
      sitems.forEach((it) => {
        const isAct = it.dataset.sitem === curSec;
        const want = manual.has(it) ? manual.get(it)! : isAct;
        it.classList.toggle("is-open", want);
      });
    }
    sitems.forEach((it) => onEl($("[data-sitem-tog]", it), "click", () => { manual.set(it, !it.classList.contains("is-open")); syncStack(); }));
    const stackTick = () => {
      if (!desk()) return;
      let slot = 54; // under the contact card (stack sits 16px from the top)
      sitems.forEach((it) => {
        const sec = $(`[data-sec=${it.dataset.sitem}]`);
        const top = sec.getBoundingClientRect().top;
        const off = Math.max(0, top - 16 - slot);
        it.style.transform = `translate3d(0,${slot + off}px,0)`;
        it.classList.toggle("is-in", off < innerHeight);
        if (off < innerHeight) slot += it.offsetHeight + 4;
      });
    };
    gsap.ticker.add(stackTick); kills.push(() => gsap.ticker.remove(stackTick));
    // deck fan on hover
    const deck = $("[data-deck]");
    if (FINE) {
      const cards = $$(".deck-c", deck);
      onEl(deck, "mouseenter", () => cards.forEach((c, i) => gsap.to(c, { y: i === 0 ? 0 : -4 * i, scale: i === 0 ? 1.06 : 1 - 0.1 * i, duration: 0.65, ease: "expo.out" })));
      onEl(deck, "mouseleave", () => cards.forEach((c, i) => gsap.to(c, { y: 0, scale: 1 - 0.05 * i, duration: 0.65, ease: "expo.out" })));
    }

    /* ---------- sticky bar + clock ---------- */
    const bar = $("[data-bar]"), barLn = $("[data-bar-ln]");
    const barScr = $$("[data-scr]", bar).map((e) => scr.get(e)!).filter(Boolean);
    const C = Object.fromEntries($$("[data-c]", bar).map((e) => [e.dataset.c!, e]));
    const lisbon = () => {
      const d = new Date(), f = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(d);
      const g = (t: string) => f.find((p) => p.type === t)?.value ?? "00";
      return { h: g("hour"), m: g("minute"), s: g("second") };
    };
    let clockIv = 0, clockTl: gsap.core.Timeline | null = null;
    const clockSet = () => { const t = lisbon(); C.h.textContent = t.h; C.m.textContent = t.m; C.s.textContent = t.s; };
    const clockShow = () => {
      clockTl?.kill(); const t = lisbon();
      clockTl = gsap.timeline({ onComplete: () => { clearInterval(clockIv); clockIv = window.setInterval(clockSet, 1000); } });
      const seq = (el: HTMLElement, arr: string[], at: number) => arr.forEach((s, i) => clockTl!.call(() => { el.textContent = s; }, [], at + i * 0.01));
      clockTl.call(() => { C.bl.textContent = "["; }, [], 0).call(() => { C.ball.style.opacity = "1"; }, [], 0.01);
      seq(C.h, ["_", "_#", t.h[0] + "#", t.h], 0); clockTl.call(() => { C.c1.textContent = ":"; }, [], 0.05);
      seq(C.m, ["$", "$%", t.m[0] + "%", t.m], 0.06); clockTl.call(() => { C.c2.textContent = ":"; }, [], 0.1);
      seq(C.s, ["@", "@-", t.s[0] + "-", t.s], 0.1); clockTl.call(() => { C.br.textContent = "]"; }, [], 0.15);
    };
    const clockHide = () => { clockTl?.kill(); clearInterval(clockIv); ["bl", "h", "c1", "m", "c2", "s", "br"].forEach((k) => (C[k].textContent = "")); C.ball.style.opacity = "0"; };
    kills.push(() => { clearInterval(clockIv); clockTl?.kill(); });
    let barOn = false;
    const showBar = (v: boolean) => {
      if (v === barOn) return; barOn = v;
      gsap.to(bar, { opacity: v ? 1 : 0, duration: v ? 0.2 : 0.35, ease: "power2.out" });
      bar.style.pointerEvents = v ? "auto" : "none";
      gsap.to(barLn, { scaleX: v ? 1 : 0, transformOrigin: v ? "0% 50%" : "100% 50%", duration: 0.9, ease: "expo.out" });
      if (v) { barScr.forEach((s, i) => s.play(0.05 * i)); clockShow(); } else { barScr.forEach((s) => s.hide()); clockHide(); }
    };
    $$("[data-lang]").concat($$(".ft-lang")).forEach((b) => onEl(b, "click", () => R.classList.toggle("lang-pt")));

    /* ---------- cursor label ---------- */
    const cl = $("[data-cl]"), clS = makeScramble($("[data-cl-t]"), { duration: 0.15 });
    if (FINE && !RM) {
      const pos = { x: 0 };
      const xTo = gsap.quickTo(pos, "x", { duration: 0.45, ease: "expo.out", onUpdate: () => { const w = cl.offsetWidth; const over = Math.max(0, pos.x + w - innerWidth); gsap.set(cl, { x: pos.x, xPercent: (-100 * over) / Math.max(1, w) }); } });
      const yTo = gsap.quickTo(cl, "y", { duration: 0.45, ease: "expo.out" });
      on("pointermove", (e) => { if (e.pointerType === "mouse") { xTo(e.clientX); yTo(e.clientY); } });
      let cur: HTMLElement | null = null;
      on("pointerover", (e) => {
        const t = (e.target as HTMLElement).closest<HTMLElement>("[data-label]");
        if (t === cur) return; cur = t;
        if (t && t.dataset.label) { clS.setText(t.dataset.label); gsap.to(cl, { opacity: 1, duration: 0.05 }); }
        else { clS.hide(); gsap.to(cl, { opacity: 0, duration: 0.25, delay: 0.3 }); }
      });
    }

    /* ---------- menu (pill) ---------- */
    const pill = $("[data-pill]"), tog = $("[data-menu-tog]"), body = $("[data-menu-body]"), veil = $("[data-veil]");
    const navItems = $$("[data-nav-i]", pill), form = $<HTMLFormElement>("[data-form]"), btns = $("[data-menu-btns]"), fbtns = $("[data-form-btns]");
    let menuOpen = false, formOpen = false, step = 0;
    const togBars = $$("i", tog);
    const openMenu = (v: boolean, withForm = false) => {
      if (v === menuOpen && withForm === formOpen) return;
      menuOpen = v; pill.classList.toggle("is-open", v); tog.setAttribute("aria-expanded", String(v));
      lock(v);
      gsap.to(veil, { opacity: v ? 1 : 0, duration: 0.5, ease: "power2.out", onStart: () => { if (v) veil.style.visibility = "visible"; }, onComplete: () => { if (!v) veil.style.visibility = "hidden"; } });
      gsap.to(togBars[0], { y: v ? 5 : 0, duration: 0.35, ease: "power4.out" });
      gsap.to(togBars[2], { y: v ? -5 : 0, duration: 0.35, ease: "power4.out" });
      setForm(v && withForm);
      const h0 = body.offsetHeight;
      body.style.height = "auto"; const h1 = v ? body.scrollHeight : 0; body.style.height = `${h0}px`;
      gsap.to(body, { height: h1, duration: v ? 0.75 : 0.5, ease: v ? "expo.out" : "power3.inOut", onComplete: () => { if (v) body.style.height = "auto"; } });
      if (v) gsap.fromTo(navItems.filter((n) => n.offsetParent), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "expo.out", delay: 0.05 });
    };
    function setForm(v: boolean) {
      formOpen = v; pill.classList.toggle("is-form", v);
      if (v) { step = 0; form.reset(); pill.classList.remove("is-sent"); showStep(); }
    }
    const fields = $$("[data-pf]", form), pfLine = $("[data-pf-line]"), next = $("[data-pf-next]");
    function showStep() {
      fields.forEach((f, i) => f.classList.toggle("is-on", i <= step));
      gsap.to(pfLine, { scaleX: (step + 1) / (fields.length + 1), duration: 0.6, ease: "expo.out" });
      $(".btn-t", next).textContent = step >= fields.length - 1 ? "Submit" : "Next";
      const inp = fields[step]?.querySelector<HTMLInputElement>("input,textarea"); inp?.focus({ preventScroll: true });
      body.style.height = "auto";
    }
    onEl(next, "click", () => {
      if (pill.classList.contains("is-sent")) { openMenu(false); return; }
      const inp = fields[step].querySelector<HTMLInputElement>("input,textarea")!;
      if (!inp.checkValidity()) { fields[step].classList.add("is-err"); gsap.fromTo(fields[step], { x: -6 }, { x: 0, duration: 0.5, ease: "elastic.out(1,0.3)" }); return; }
      fields[step].classList.remove("is-err");
      if (step < fields.length - 1) { step++; showStep(); }
      else { pill.classList.add("is-sent"); gsap.to(pfLine, { scaleX: 1, duration: 0.6, ease: "expo.out" }); $(".btn-t", next).textContent = "Close"; }
    });
    onEl(form, "keydown", ((e: KeyboardEvent) => { if (e.key === "Enter" && !(e.target instanceof HTMLTextAreaElement)) { e.preventDefault(); next.click(); } }) as EventListener);
    onEl($("[data-pf-cancel]"), "click", () => openMenu(false));
    onEl(tog, "click", () => openMenu(!menuOpen));
    onEl($(".pill-msg"), "click", () => openMenu(!menuOpen));
    onEl(veil, "click", () => openMenu(false));
    on("keydown", (e) => { if (e.key === "Escape") { openMenu(false); closeReel(); } });
    $$("[data-close-menu]").forEach((a) => onEl(a, "click", () => openMenu(false)));
    $$("[data-form-open]").forEach((a) => onEl(a, "click", (e) => { e.preventDefault(); openMenu(true, true); }));
    void btns; void fbtns;
    // nav item hovers: backdrop, top line wipes in, pixel icon flickers
    navItems.forEach((n) => {
      const bk = $(".nav-bk", n), ln = $(".nav-ln", n), ico = n.querySelector<HTMLElement>("[data-navico]");
      let loop: gsap.core.Timeline | null = null;
      const enter = () => {
        gsap.to(bk, { opacity: 1, duration: 0.3, ease: "power2.out" });
        gsap.fromTo(ln, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.5, ease: "expo.out" });
        if (ico) {
          const a = $(".ni-a", ico), m = $(".ni-m", ico);
          gsap.fromTo($$("rect", m), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power4.out", stagger: { amount: 0.075, from: "random" } });
          loop?.kill();
          loop = gsap.timeline({ repeat: -1, repeatDelay: 0.6, delay: 0.3 }).set(m, { opacity: 0 }, 0).set(a, { opacity: 1 }, 0).set(a, { opacity: 0 }, 0.1).set(m, { opacity: 1 }, 0.1).set(m, { opacity: 0 }, 0.2).set(a, { opacity: 1 }, 0.2).set(a, { opacity: 0 }, 0.3).set(m, { opacity: 1 }, 0.3);
          ico.classList.add("on");
        }
      };
      const leave = () => {
        gsap.to(bk, { opacity: 0, duration: 0.4, ease: "power2.out" });
        gsap.to(ln, { scaleX: 0, transformOrigin: "100% 50%", duration: 0.4, ease: "expo.out" });
        if (ico) { loop?.kill(); gsap.set($(".ni-a", ico), { opacity: 0 }); gsap.to($$("rect", $(".ni-m", ico)), { opacity: 0, duration: 0.15, stagger: { amount: 0.075, from: "random" } }); ico.classList.remove("on"); }
      };
      if (FINE) { onEl(n, "mouseenter", enter); onEl(n, "mouseleave", leave); }
    });
    $$("[data-dd]").forEach((dd) => {
      const b = $("[data-dd-body]", dd), t = $("button", dd);
      onEl(t, "click", () => {
        const open = !dd.classList.contains("is-open"); dd.classList.toggle("is-open", open);
        gsap.to(b, { height: open ? "auto" : 0, duration: 0.6, ease: "expo.out" });
        if (open) gsap.fromTo($$(".nav-dot", b), { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.06, delay: 0.15 });
      });
    });

    /* ---------- reel modal ---------- */
    const reel = $("[data-reel]"), reelC = $<HTMLCanvasElement>("[data-reel-c]"), reelX = reelC.getContext("2d")!;
    const reelPr = $("[data-reel-pr]"), reelCur = $("[data-reel-cur]"), reelPP = $("[data-reel-pp]"), reelClip = $("[data-reel-clip]");
    $("[data-reel-dur]").textContent = `0:${String(Math.round(FILM_LEN)).padStart(2, "0")}`;
    function drawReel() {
      const w = reelC.width = Math.round(innerWidth * Math.min(devicePixelRatio, 1.5)), h = reelC.height = Math.round(innerHeight * Math.min(devicePixelRatio, 1.5));
      const s = Math.max(w / 800, h / 450); reelX.imageSmoothingEnabled = true;
      reelX.drawImage(film.canvas, (w - 800 * s) / 2, (h - 450 * s) / 2, 800 * s, 450 * s);
      const t = filmT % FILM_LEN;
      reelPr.style.transform = `scaleX(${t / FILM_LEN})`;
      reelCur.textContent = `[ 0:${String(Math.floor(t)).padStart(2, "0")} ]`;
      reelClip.textContent = film.clip.toUpperCase();
    }
    const openReel = () => { reelOpen = true; filmPlaying = true; reelPP.textContent = "PAUSE"; reel.setAttribute("aria-hidden", "false"); openMenu(false); lock(true); gsap.fromTo(reel, { opacity: 0, visibility: "visible" }, { opacity: 1, duration: 0.5, ease: "power2.out" }); };
    function closeReel() { if (!reelOpen) return; reelOpen = false; filmPlaying = true; reel.setAttribute("aria-hidden", "true"); lock(false); gsap.to(reel, { opacity: 0, duration: 0.4, ease: "power2.out", onComplete: () => { reel.style.visibility = "hidden"; } }); }
    $$("[data-reel-open]").forEach((b) => onEl(b, "click", (e) => { e.preventDefault(); openReel(); }));
    onEl($("[data-reel-close]"), "click", closeReel);
    onEl(reelPP, "click", () => { filmPlaying = !filmPlaying; reelPP.textContent = filmPlaying ? "PAUSE" : "PLAY"; if (!filmPlaying) drawReel(); });

    /* ---------- cases ---------- */
    const cases = $$("[data-case]");
    const caseApi = cases.map((c) => {
      const strip = $$("[data-slot-a]", c), slider = $$("[data-slot-b]", c), tiles = $$("[data-tile]", c);
      const desc = $("[data-desc]", c), content = $("[data-content]", c), cbtns = $("[data-case-btns]", c), gap = $("[data-gap]", c), view = makeScramble($("[data-view]", c), { duration: 0.05 });
      view.clear();
      let open = false, hovering = false, tl: gsap.core.Timeline | null = null;
      const toMobile = () => { tiles.forEach((t, i) => slider[i].appendChild(t)); c.classList.add("is-m"); view.show(); };
      const toDesk = () => { tiles.forEach((t, i) => strip[i].appendChild(t)); c.classList.remove("is-m", "is-open"); open = false; gsap.set([content, desc], { clearProps: "height" }); view.clear(); };
      const setOpen = (v: boolean) => {
        if (v === open || !desk()) return; open = v; c.classList.toggle("is-open", v); c.setAttribute("aria-expanded", String(v));
        const state = Flip.getState(tiles);
        tiles.forEach((t, i) => (v ? slider : strip)[i].appendChild(t));
        tl?.kill(); tl = gsap.timeline({ onUpdate: () => ScrollTrigger.update(), onComplete: () => ScrollTrigger.refresh() });
        if (v) {
          const dh = desc.scrollHeight; tl.fromTo(desc, { height: desc.offsetHeight }, { height: dh, duration: 1.05, ease: "power4.out" }, 0);
          tl.fromTo(content, { height: 0 }, { height: content.scrollHeight, duration: 1.05, ease: "power4.out", onComplete: () => { content.style.height = "auto"; } }, 0);
          tl.fromTo(cbtns, { opacity: 0 }, { opacity: 1, duration: 0.75, ease: "power4.out" }, 0);
          tl.fromTo($$(".split-l", desc).length ? $$(".split-l", desc) : [desc.firstElementChild!], { yPercent: 100 }, { yPercent: 0, duration: 0.85, ease: "expo.out", stagger: 0.03 }, 0.1);
          if (hovering) { gsap.to(gap, { width: 0, duration: 0.45, ease: "power4.out" }); view.hide(); }
        } else {
          tl.to(desc, { height: 0, duration: 0.95, ease: "expo.out" }, 0).to(content, { height: 0, duration: 0.95, ease: "expo.out" }, 0).to(cbtns, { opacity: 0, duration: 0.5 }, 0);
          if (hovering) { gsap.to(gap, { width: 6, duration: 0.45, ease: "power4.out" }); view.play(); }
        }
        Flip.from(state, { duration: v ? 0.95 : 0.75, ease: "expo.out", scale: true, stagger: v ? 0.1 : 0.08, absolute: false });
      };
      const enter = () => { hovering = true; if (!open && desk()) { gsap.to(gap, { width: 6, duration: 0.45, ease: "power4.out" }); view.play(); } };
      const leave = () => { hovering = false; if (!open && desk()) { gsap.to(gap, { width: 0, duration: 0.45, ease: "power4.out" }); view.hide(); } };
      if (FINE) { onEl(c, "mouseenter", enter); onEl(c, "mouseleave", leave); }
      onEl(c, "click", ((e: MouseEvent) => { if ((e.target as HTMLElement).closest("a,.case-slider")) return; setOpen(!open); }) as EventListener);
      onEl(c, "keydown", ((e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(!open); } }) as EventListener);
      return { c, toMobile, toDesk, tiles };
    });
    let mode = "";
    const layoutCases = () => { const m = desk() ? "d" : "m"; if (m === mode) return; mode = m; caseApi.forEach((a) => (m === "m" ? a.toMobile() : a.toDesk())); ScrollTrigger.refresh(); };
    layoutCases(); on("resize", layoutCases);
    // drag-to-scroll on open sliders
    $$("[data-content]").forEach((ct) => {
      let down = false, sx = 0, sl = 0, moved = false;
      onEl(ct, "pointerdown", ((e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = ct.scrollLeft; }) as EventListener);
      onEl(window, "pointermove", ((e: PointerEvent) => { if (!down) return; const d = e.clientX - sx; if (Math.abs(d) > 3) moved = true; ct.scrollLeft = sl - d; }) as EventListener);
      onEl(window, "pointerup", () => { down = false; });
      onEl(ct, "click", ((e: MouseEvent) => { if (moved) e.stopPropagation(); }) as EventListener, { capture: true });
    });
    // tiles reveal in pixel blocks as they arrive
    const revealed = new WeakSet<Element>();
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting || revealed.has(en.target)) return;
      revealed.add(en.target);
      const cv = en.target.querySelector<HTMLCanvasElement>(".tile-px");
      if (cv) { if (RM) cv.style.display = "none"; else kills.push(tileReveal(cv, ORDER, { delay: Math.random() * 0.25 })); }
    }), { rootMargin: "0px 0px -5% 0px" });
    $$("[data-tile]").forEach((t) => io.observe(t));
    kills.push(() => io.disconnect());

    /* ---------- WORK filter button ---------- */
    const work = $("[data-work]"), workBtn = $("[data-work-btn]"), pop = $("[data-work-pop]");
    gsap.set(workBtn, { opacity: 0, yPercent: 80, scale: 0.98 });
    const workVis = (v: boolean) => { work.classList.toggle("is-on", v); gsap.to(workBtn, { opacity: v ? 1 : 0, yPercent: v ? 0 : 80, scale: v ? 1 : 0.98, duration: 0.55, ease: "expo.out" }); if (!v) work.classList.remove("is-pop"); };
    onEl(workBtn, "click", () => { const v = !work.classList.contains("is-pop"); work.classList.toggle("is-pop", v); if (v) gsap.fromTo($$("button", pop), { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.4, ease: "expo.out" }); });
    $$("[data-filter]", pop).forEach((b) => onEl(b, "click", () => {
      const f = b.dataset.filter!;
      $$("[data-filter]", pop).forEach((x) => x.classList.toggle("on", x === b));
      cases.forEach((c) => {
        const show = f === "All" || (c.dataset.tags ?? "").split("|").includes(f);
        if (show === !c.classList.contains("is-hidden")) return;
        c.classList.toggle("is-hidden", !show);
        gsap.to(c, { height: show ? "auto" : 0, opacity: show ? 1 : 0, paddingTop: show ? "" : 0, paddingBottom: show ? "" : 0, duration: 0.7, ease: "expo.out", onComplete: () => { if (show) gsap.set(c, { clearProps: "height,paddingTop,paddingBottom" }); ScrollTrigger.refresh(); } });
      });
    }));

    /* ---------- services: mobile card scroller progress ---------- */
    const svc = $("[data-svcols]"), svbar = $("[data-svbar]");
    onEl(svc, "scroll", () => { const p = svc.scrollLeft / Math.max(1, svc.scrollWidth - svc.clientWidth); svbar.style.transform = `translateX(${p * (100 / 0.35 - 100)}%)`; }, { passive: true });

    /* ---------- logos marquee ---------- */
    const track = $("[data-marquee]");
    const mq = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1, paused: RM });
    kills.push(() => mq.kill());
    if (lenis) lenis.on("scroll", (l: Lenis) => { gsap.to(mq, { timeScale: 1 + Math.min(6, Math.abs(l.velocity) * 0.25), duration: 0.3, overwrite: true }); gsap.to(mq, { timeScale: 1, duration: 1.2, delay: 0.3 }); });

    /* ---------- text reveals ---------- */
    const reveals: { el: HTMLElement; lines: HTMLElement[] }[] = [];
    const splitAll = () => {
      reveals.length = 0;
      $$("[data-rv]").forEach((el) => {
        const prev = (el as HTMLElement & { _sp?: SplitText })._sp; prev?.revert();
        if (el.dataset.indent != null && !el.querySelector(".indent")) el.insertAdjacentHTML("afterbegin", '<span class="indent" aria-hidden="true"></span>');
        const sp = SplitText.create(el, { type: "lines", linesClass: "split-l", mask: "lines" });
        (el as HTMLElement & { _sp?: SplitText })._sp = sp;
        reveals.push({ el, lines: sp.lines as HTMLElement[] });
      });
      // descriptions in case rows
      $$("[data-desc-p]").forEach((el) => { const prev = (el as HTMLElement & { _sp?: SplitText })._sp; prev?.revert(); (el as HTMLElement & { _sp?: SplitText })._sp = SplitText.create(el, { type: "lines", linesClass: "split-l", mask: "lines" }); });
    };
    const revealLines = (lines: HTMLElement[], delay = 0) => {
      const n = lines.length;
      lines.forEach((l, i) => gsap.fromTo(l, { yPercent: 100, scale: 0.96, opacity: 0 }, { yPercent: 0, scale: 1, opacity: 1, duration: 0.85, ease: "expo.out", delay: delay + (i * (0.135 + 0.03 * n)) / (n > 1 ? n - 1 : 1) + 0.15 }));
    };

    /* ---------- section watchers (after the layout settles) ---------- */
    const startScroll = (introDelay: number) => {
      if (!alive) return;
      splitAll();
      reveals.forEach(({ el, lines }) => {
        if (RM) return;
        gsap.set(lines, { yPercent: 100, opacity: 0 });
        const inView = el.getBoundingClientRect().top < innerHeight;
        if (inView) revealLines(lines, introDelay);
        else ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => revealLines(lines) });
      });
      scr.forEach((s, el) => {
        if (RM || el.closest("[data-bar],[data-stack]")) return;
        const d = parseFloat(el.dataset.delay ?? "0");
        const inView = el.getBoundingClientRect().top < innerHeight;
        if (inView) s.play(introDelay + 0.27 + d);
        else ScrollTrigger.create({ trigger: el, start: "top 95%", once: true, onEnter: () => s.play(d) });
      });
      // stack labels type in as their item arrives
      $$("[data-stack] [data-scr]").forEach((el) => { const s = scr.get(el); if (s && !RM) s.play(introDelay + 0.4); });
      secs.forEach((s) => ScrollTrigger.create({ trigger: s, start: "top 50%", end: "bottom 50%", onToggle: (st) => { if (st.isActive) setSection(s); } }));
      setSection(secs[0]);
      const foot = $("[data-sec=footer]");
      // plain ticker check (a start:0/end:max ScrollTrigger can stall on phones with smooth scroll)
      const barTick = () => { const hb = hero.getBoundingClientRect().bottom, ft = foot.getBoundingClientRect().top; showBar(hb > innerHeight * 0.55 || ft < innerHeight * 0.5); };
      gsap.delayedCall(introDelay + 0.2, () => { if (alive) gsap.ticker.add(barTick); }); kills.push(() => gsap.ticker.remove(barTick));
      const list = $("[data-cases]");
      ScrollTrigger.create({ trigger: list, start: "top 80%", end: "bottom 80%", onToggle: (st) => workVis(st.isActive) });
      // parallax photos
      $$("[data-px]").forEach((w) => { if (!RM) gsap.fromTo($("img", w), { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: w, start: "top bottom", end: "bottom top", scrub: true } }); });
      ScrollTrigger.refresh();
    };

    /* ---------- load + intro ---------- */
    const loader = $("[data-loader]"), prog = $("[data-progress]");
    const chrome = $$("[data-head],[data-stack]");
    gsap.set(chrome, { opacity: 0 });
    gsap.set(bar, { opacity: 0 });
    const srcs: [HTMLImageElement, string][] = [[imgs.eye, "eye"], [imgs.ink, "ink"], [imgs.water, "water"], [imgs.ink2, "ink2"], [office, "office"]];
    let loaded = 0;
    const shown = { v: 0 };
    const bump = () => { loaded++; gsap.to(shown, { v: Math.round((loaded / (srcs.length + 1)) * 100), duration: 0.4, ease: "power2.out", onUpdate: () => { prog.textContent = String(Math.round(shown.v)); } }); };
    const loads = srcs.map(([im, n]) => new Promise<void>((res) => { im.onload = im.onerror = () => { bump(); res(); }; im.src = `/bonebox/${n}.jpg`; }));
    loads.push((document.fonts?.ready ?? Promise.resolve()).then(() => bump()));
    void loadImg;
    film.update(0);
    bd.start();
    const skip = RM || params.get("intro") === "0";
    if (skip) {
      loader.remove();
      heroLayer.setIntro({ scale: 1, grid: 1, reveal: 1 });
      gsap.set(chrome, { opacity: 1 });
      Promise.all(loads).then(() => startScroll(0));
    } else {
      lock(true);
      heroLayer.setIntro({ scale: 2, grid: 0 });
      const intro = makeBlockIntro($<HTMLCanvasElement>("[data-intro]"), { from: CREAM, to: DARK, order: ORDER });
      kills.push(() => intro.kill());
      if (intro.ok) loader.style.background = "transparent";
      Promise.all(loads).then(() => new Promise((r) => setTimeout(r, 350))).then(() => {
        if (!alive) return;
        gsap.to(shown, { v: 100, duration: 0.25, onUpdate: () => { prog.textContent = String(Math.round(shown.v)); } });
        gsap.to($(".bb-count"), { yPercent: -100, opacity: 0, ease: "power4.in", duration: 0.45, delay: 0.25 });
        const ID = 3.8; // intro length until the page shows
        const st = { scale: 2, grid: 0 };
        const upd = () => heroLayer.setIntro(st);
        gsap.to(st, { scale: 1, duration: 3.15, ease: "power4.out", delay: ID - 0.45, onUpdate: upd });
        gsap.to(st, { grid: 1, duration: 1.95, ease: "power3.in", delay: ID + 0.15, onUpdate: upd });
        gsap.to(chrome, { opacity: 1, duration: 0.6, ease: "power2.out", delay: ID + 0.2 });
        startScroll(ID);
        gsap.delayedCall(ID, () => lock(false));
        intro.play().then(() => { loader.remove(); intro.kill(); });
      });
    }

    return () => { alive = false; kills.forEach((k) => k()); iconKill?.(); msg.kill(); ScrollTrigger.getAll().forEach((s) => s.kill()); };
  }, []);

  return (
    <div className="bonebox" ref={root}>
      <canvas className="bb-gl" data-gl="" aria-hidden="true" />
      <Main />
      <div className="bb-veil" data-veil="" />
      <Bar />
      <WorkButton />
      <Stack />
      <Header />
      <CursorLabel />
      <Reel />
      <Loader />
    </div>
  );
}

export { CLIPS };
