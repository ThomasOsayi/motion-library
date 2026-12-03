"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Icon } from "./icons";
import { Card, PhoneScreen } from "./Phone";
import { Sketch } from "./Sketch";
import { BACKERS, FAQ, FOOT, GUIDE, HERO, HERO_SCREENS, PRE, QUOTES, SEC2, SEC4, SEC5, SEC6, SLIDES, TOUR, img } from "./content";
import { arrive, ba, close, leave, open, setView, wireScreens } from "./screen";
import { coverMap, quadMatrix, quadScale, type Pt } from "@/lib/patterns/quad";
import { makeDissolve } from "@/lib/patterns/dissolve";
import { makeConfetti } from "@/lib/patterns/confetti";
import { makeTyper } from "@/lib/patterns/typer";

gsap.registerPlugin(ScrollTrigger);

/* where the phone screen sits in hero.jpg (2000 x 1125): top-left, top-right, bottom-right, bottom-left */
const HERO_Q: [Pt, Pt, Pt, Pt] = [[1243.6, 179.3], [1562.3, 239.8], [1355.8, 1042], [1040.6, 962.1]];
/* screen inside hand.jpg (902 x 1433) */
const HAND_Q: [Pt, Pt, Pt, Pt] = [[234, 111], [706, 110], [706, 1081], [235, 1081]];

const Btn = ({ label, light, href = "#join", className = "" }: { label: string; light?: boolean; href?: string; className?: string }) => (
  <a href={href} className={`btn${light ? " is--light" : ""} ${className}`}>
    <span className="roll"><span>{label}</span><span aria-hidden="true">{label}</span></span>
    <i className="sq" />
  </a>
);

function quoteWords(q: string) {
  const words = q.split(/\s+/), n = words.length;
  return words.map((w, i) => (
    <span key={i}>
      <span className="w" style={{ ["--wd" as string]: `${Math.min(28 * i, ((i + 1) / n) * 550)}ms` }}>{w}</span>{i < n - 1 ? " " : ""}
    </span>
  ));
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)");
    const FINE = matchMedia("(hover: hover) and (pointer: fine)");
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window, e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { t.addEventListener(e, f, o); kills.push(() => t.removeEventListener(e, f, o)); };

    kills.push(wireScreens(R));

    /* ---------- smooth scroll (fine pointers only) ---------- */
    let lenis: Lenis | null = null;
    if (!RM.matches && FINE.matches) {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      e.preventDefault();
      const top = t.getBoundingClientRect().top, off = top < 0 ? -100 : 0;
      if (lenis) lenis.scrollTo(t, { offset: off, duration: Math.min(0.5 + Math.abs(top + off) / 5000, 1.6), easing: (x) => (1 - Math.cos(Math.PI * x)) / 2 });
      else t.scrollIntoView({ behavior: RM.matches ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    /* ---------- hero: photo, phone in the photo, stack/tuck, defocus, tour ---------- */
    const hero = $("[data-hero]"), stage = $("[data-stage]"), hp = $("[data-hp]"), hpWrap = $(".hp-wrap"), hpScreen = $(".hp-screen");
    const photo = $<HTMLImageElement>(".stage-photo");
    const loaded = () => stage.classList.add("is-loaded");
    if (photo.complete) loaded(); else photo.addEventListener("load", loaded, { once: true });
    function heroLayout() {
      const W = hero.clientWidth, H = innerHeight, rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const mob = W <= 479;
      hero.classList.toggle("is-mob", mob);
      hero.classList.remove("is-stack");
      let boxH = hero.offsetHeight, px = 0.5, py = 0.5;
      if (mob) {
        const pad = 6.8 * rem + 1.056 * W;
        hero.style.setProperty("--stage-pad", `${pad}px`);
        boxH = pad;
      } else {
        // try the side-by-side layout; stack the photo above the copy if the copy would run into the phone
        const tuck = coverMap(W, Math.max(H, hero.offsetHeight), 2000, 1125);
        const minX = Math.min(...HERO_Q.map((p) => tuck.map(p)[0]));
        const rg = document.createRange();
        const right = Math.max(...$$(".hero-top h1, .hero-para, .backer").map((e) => { rg.selectNodeContents(e); return rg.getBoundingClientRect().right; }));
        if (W / H <= 1.1 || right + 24 > minX) {
          hero.classList.add("is-stack");
          const sh = (W * 1125) / 2000;
          hero.style.setProperty("--stage-h", `${sh}px`); hero.style.setProperty("--stage-pad", `${sh + 1.5 * rem}px`);
          boxH = sh;
        }
        hero.classList.toggle("is-tuck-low", !hero.classList.contains("is-stack") && W < 1280);
        if (!hero.classList.contains("is-stack")) boxH = hero.offsetHeight;
      }
      // place the photo by hand (not object-fit) so phones can zoom in on the phone
      let cs = Math.max(W / 2000, boxH / 1125), tx = (W - 2000 * cs) * px, ty = (boxH - 1125 * cs) * py;
      if (mob) {
        // phones: the phone fills the top of the hero, the photo fades out under the headline
        cs = Math.max((0.8 * boxH) / 863, W / 1300);
        tx = Math.min(0, Math.max(W - 2000 * cs, W * 0.52 - 1300 * cs)); ty = Math.min(0, 0.53 * boxH - 610 * cs);
        hero.style.setProperty("--stage-h", `${ty + 1125 * cs}px`);
      }
      [photo, ...$$<HTMLImageElement>(".stage-d")].forEach((im) => Object.assign(im.style, { left: `${tx}px`, top: `${ty}px`, width: `${2000 * cs}px`, height: `${1125 * cs}px` }));
      const map = (p: Pt): Pt => [tx + p[0] * cs, ty + p[1] * cs];
      const q = HERO_Q.map(map) as [Pt, Pt, Pt, Pt];
      const u = quadScale(393, 852, q);
      hp.style.setProperty("--u", `${u}px`);
      hp.style.transform = quadMatrix(393 * u, 852 * u, q);
    }
    heroLayout();
    document.fonts?.ready.then(heroLayout);
    let rz = 0; on(window, "resize", () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { heroLayout(); handLayout(); fitWord(); }); });

    const phone = $("[data-phone]", hpScreen);
    const [card0, card1] = $$(":scope > [data-screen]", phone);
    const byName = (c: HTMLElement, n: string) => $$("[data-hotspot]", c).find((h) => h.querySelector("[aria-label]")?.getAttribute("aria-label")?.startsWith(n + ","));
    let tour: gsap.core.Timeline | null = null, hovering = false, waiting = false, inView = true, defocused = false, armed = false;
    const tourOk = () => !!tour && !(hovering || waiting || !inView || defocused || document.hidden);
    const sync = () => { const go = tourOk(); tour?.paused(!go); stage.toggleAttribute("data-tour", go); };
    const home = () => { const d = card0.querySelector<HTMLElement>("[data-hotspot][data-default]"); if (card0.inert) setView(phone, 0); else if (d && !d.classList.contains("is--open")) open(d, { auto: true }); };
    function buildTour() {
      tour?.kill(); tour = null; sync();
      if (!armed) return;
      if (!hovering) home();
      if (RM.matches || innerWidth <= 479) return;
      const tl = gsap.timeline({ paused: true, repeat: -1 });
      let a = 0;
      const at = (d: number, f: () => void) => { a += d; tl.call(f, [], a); };
      const show = (c: HTMLElement, name: string, d = 4.2) => { const h = byName(c, name); if (!h) return; at(d, () => close(c)); at(0.9, () => (c as HTMLElement & { dataset: DOMStringMap }).dataset.hotspots === "off" || open(h, { auto: true })); };
      const g = { v: 39 };
      const sweep = (d: number, v: number, dur: number, ease = "sine.inOut") => { a += d; tl.to(g, { v, duration: dur, ease, onUpdate: () => ba(phone).to(g.v, 0, 0) }, a); a += dur; };
      tl.call(() => { hpScreen.dataset.armed = ""; }, [], 3);
      show(card0, TOUR.first, 4.5);
      at(4.2, () => close(card0));
      const imgs = $$<HTMLImageElement>("img", card1);
      tl.call(() => {
        if (imgs.every((i) => i.complete && i.naturalWidth)) return;
        waiting = true; sync();
        Promise.race([Promise.all(imgs.map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 8000))]).then(() => { waiting = false; sync(); });
      }, [], a + 0.1);
      at(1, () => { ba(phone).cancel(); ba(phone).to(39); setView(phone, 1, { lag: 0.55 }); });
      sweep(2.8, 100, 2.8); sweep(1, 0, 4.4); sweep(1.2, 35, 2.2, "power2.inOut");
      show(card1, TOUR.ba[0], 0); show(card1, TOUR.ba[1]);
      at(4.2, () => close(card1));
      at(1, () => setView(phone, 0, { index: -1 }));
      show(card0, TOUR.last, 0.3);
      tl.set({}, {}, a);
      tour = tl; sync();
    }
    const arm = () => { armed = true; buildTour(); defocus(st.progress ?? 0); };
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(arm, { timeout: 3000 }) : setTimeout(arm, 1000));
    if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
    let leaveT = 0, resetT = 0;
    hpScreen.addEventListener("pointerenter", () => { hpScreen.dataset.armed = ""; clearTimeout(leaveT); clearTimeout(resetT); hovering = true; sync(); });
    hpScreen.addEventListener("pointerleave", () => {
      clearTimeout(leaveT);
      leaveT = window.setTimeout(() => { const c = $$<HTMLElement>(":scope > [data-screen]:not([inert])", phone)[0]; const d = c?.querySelector<HTMLElement>("[data-hotspot][data-default]"); if (d && !c.querySelector("[data-hotspot].is--open")) open(d, { auto: true }); }, 400);
      resetT = window.setTimeout(() => { hovering = false; if (tour) { tour.pause(0); home(); } sync(); }, 4000);
    });
    hpScreen.addEventListener("mousedown", (e) => e.preventDefault());
    const io0 = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); });
    io0.observe(hpScreen); kills.push(() => io0.disconnect());
    on(window, "visibilitychange" as keyof WindowEventMap, () => sync());
    const layers = $$(".stage-d");
    function defocus(p: number) {
      const t = RM.matches ? 0 : 1 - (1 - Math.min(1, p / 0.6)) ** 2;
      [[0, 0.2], [0.2, 0.5], [0.5, 1]].forEach(([a, b], i) => layers[i]?.style.setProperty("--a", String(Math.min(1, Math.max(0, (t - a) / (b - a))))));
      hpWrap.style.filter = t > 0.01 ? `blur(${(t * 7).toFixed(2)}px)` : "";
      if (defocused !== t > 0) { defocused = t > 0; if (defocused && tour) { tour.pause(0); home(); } sync(); }
    }
    const st = ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", onUpdate: (s) => defocus(s.progress) });
    kills.push(() => { st.kill(); tour?.kill(); });

    /* ---------- nav ---------- */
    const nav = $(".nav"), cta = $(".nav-cta");
    let lastY = 0, vis = true;
    function navUpdate() {
      const r = hero.getBoundingClientRect(), s = Math.max(0, -r.top);
      nav.classList.toggle("is--active", r.bottom <= nav.offsetHeight);
      if (s <= 8) vis = true; else if (s > lastY + 8) vis = false; else if (s < lastY - 8) vis = true;
      nav.classList.toggle("is--visible", vis); nav.inert = !vis;
      if (Math.abs(s - lastY) > 8) lastY = s;
    }
    on(window, "scroll", navUpdate, { passive: true }); navUpdate();
    const st2 = ScrollTrigger.create({ trigger: ".hr .s2", start: "top top", onEnter: () => cta.classList.add("is--on"), onLeaveBack: () => cta.classList.remove("is--on") });
    kills.push(() => st2.kill());

    /* ---------- reveals ---------- */
    const mm = gsap.matchMedia();
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 992px)" }, (ctx) => {
      const y = ctx.conditions!.desktop ? 28 : 16;
      const vis = (e: Element) => (e as HTMLElement).getClientRects().length > 0;
      [[".s2", ".s2-head, .s2-card"], [".s3", ".s3-quotes, .s3-tabs"], [".s4", ".s4-head"], [".s5", ".s5-head"], [".s6", ".s6-head, .post"], [".pre", ".pre-l > *"]].forEach(([sec, sel]) => {
        const list = sel.split(",").flatMap((s) => $$(`${sec} ${s.trim()}`)).filter(vis).filter((e) => e.getBoundingClientRect().bottom > 0);
        list.forEach((e, i) => gsap.from(e, { y, autoAlpha: 0, duration: 0.85, ease: "power3.out", delay: Math.min(0.09 * i, 0.27), clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: e, start: "top 92%", once: true } }));
      });
      $$(".s6-cmts .cmts, .s6-dev").forEach((e) => gsap.from(e, { y: 16, autoAlpha: 0, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: e, start: "top 92%", once: true } }));
      const media = $$(".vt-media");
      gsap.set(media, { opacity: 0, y: 40 });
      ScrollTrigger.batch(media, { start: "top 85%", once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.08, overwrite: true, clearProps: "transform,opacity" }) });
      if (ctx.conditions!.desktop) gsap.fromTo(".hr .hand", { yPercent: 16 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".hr .pre", start: "top 90%", end: "top 15%", scrub: 0.8 } });
    });
    kills.push(() => mm.revert());

    /* ---------- section 2: typed prompt, mobile accordion ---------- */
    const typer = makeTyper($(".ill2-in .typed"), SEC2.typed, { type: 55, back: 30, hold: 1800, start: 500 });
    kills.push(typer.destroy);
    $$(".s2-card h3").forEach((h) => h.addEventListener("click", () => {
      if (innerWidth > 991) return;
      const c = h.closest(".s2-card")!; const was = c.classList.contains("is--active");
      $$(".s2-card").forEach((x) => x.classList.remove("is--active")); if (!was) c.classList.add("is--active");
    }));

    /* ---------- section 3: quotes on a 6s timer with a sweeping ring ---------- */
    const qs = $$(".s3-q"), tabs = $$<HTMLButtonElement>(".s3-tab"), s3 = $(".s3");
    let qi = 0, qT = 0, s3In = false;
    function qShow(i: number, restart = true) {
      qi = (i + qs.length) % qs.length;
      qs.forEach((q, k) => { q.classList.toggle("is-on", k === qi); q.setAttribute("aria-hidden", String(k !== qi)); });
      tabs.forEach((t, k) => { t.classList.toggle("is-on", k === qi); t.setAttribute("aria-selected", String(k === qi)); });
      if (innerWidth <= 991) { const m = $(".s3-tabs"), t = tabs[qi]; m.scrollTo({ left: Math.max(0, t.offsetLeft + t.offsetWidth / 2 - m.clientWidth / 2), behavior: "smooth" }); }
      if (restart) qRun();
    }
    function qRun() {
      clearTimeout(qT);
      $$(".s3-ring").forEach((r) => r.classList.remove("is-run"));
      if (!s3In || document.hidden) return;
      const ring = tabs[qi].querySelector(".s3-ring")!; void (ring as HTMLElement).offsetWidth; ring.classList.add("is-run");
      qT = window.setTimeout(() => qShow(qi + 1), 6000);
    }
    tabs.forEach((t, k) => t.addEventListener("click", () => qShow(k)));
    $(".s3-arrow.prev").addEventListener("click", () => qShow(qi - 1));
    $(".s3-arrow.next").addEventListener("click", () => qShow(qi + 1));
    const io3 = new IntersectionObserver(([e]) => { s3In = e.isIntersecting; if (s3In) qRun(); else clearTimeout(qT); });
    io3.observe(s3); kills.push(() => { io3.disconnect(); clearTimeout(qT); });
    qShow(0, false);

    /* sketches draw themselves on */
    function drawOn(svg: SVGElement, dur: number) {
      const paths = [...svg.querySelectorAll("path")];
      if (RM.matches) return;
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      return () => gsap.to(paths, { strokeDashoffset: 0, duration: dur, ease: "power1.inOut", stagger: { each: dur / paths.length / 2.2 } });
    }
    const draw3 = drawOn(R.querySelector<SVGElement>(".s3 .sketch")!, 1.6);
    if (draw3) { const s = ScrollTrigger.create({ trigger: s3, start: "top 35%", once: true, onEnter: draw3 }); kills.push(() => s.kill()); }
    const drawF = drawOn(R.querySelector<SVGElement>(".foot .sketch")!, 1.8);
    if (drawF) { const s = ScrollTrigger.create({ trigger: ".hr .foot", start: "top 55%", once: true, onEnter: drawF }); kills.push(() => s.kill()); }

    /* ---------- section 4: organic dissolve behind the catalog ---------- */
    const s4 = $(".s4");
    if (!RM.matches) {
      const cv = $<HTMLCanvasElement>(".s4-bg canvas");
      const fx = makeDissolve(cv, { frames: [{ color: "#ffffff" }, { color: "#f6f3ee" }], dir: "down", scale: 15, spread: 0.5, edge: 1.5, maxDpr: 1 });
      if (fx) {
        const menu = $(".s3-tabs");
        const upd = () => {
          const r = s4.getBoundingClientRect(), rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const cap = Math.max(0, 0.85 - (14.375 * rem) / r.height / 1.53);
          const c = -menu.getBoundingClientRect().bottom;
          const d = Math.min(Math.max(c / (0.7 * r.height), 0), 1);
          fx.set((1 - Math.pow(1 - d, 1.5)) * cap * fx.segments);
        };
        on(window, "scroll", upd, { passive: true }); on(window, "resize", () => { fx.resize(); upd(); }); upd();
        kills.push(fx.destroy);
      }
    }

    /* ---------- section 4: phone catalog (coverflow) ---------- */
    const cat = $("[data-catalog]");
    const slides = $$(".slide", cat), N = slides.length;
    const parts = slides.map((s) => ({ s, inn: $(".slide-in", s), card: $(".slide-card", s), b: $(".bokeh", s), b2: $(".bokeh img + img", s), scr: $("[data-screen]", s) }));
    const front = $(".phone-front", cat), fTitle = $("[data-phone-title-el]", front), fTabs = $(".hr-ph-tabs", front), fTrack = $(".hr-ph-tabs-track", front);
    const fTabEls = $$(".hr-tab", fTrack);
    let pos = 0, active = -1, anim = 0, intro: number[] = slides.map(() => (RM.matches ? 1 : 0)), introDone = RM.matches;
    const cw = () => parts[0].s.offsetWidth;
    const gap = () => (cw() * 208) / 267;
    const wrapK = (k: number) => ((((k + N / 2) % N) + N) % N) - N / 2;
    function render() {
      const W = cw(), S = gap(), fine = FINE.matches;
      parts.forEach((p, i) => {
        const k = wrapK(i - pos);
        let pr = -k; if (Math.abs(pr - Math.round(pr)) < 0.01) pr = Math.round(pr);
        const a = Math.abs(pr), r = Math.min(a, 3);
        const o = r <= 1 ? 1 - 0.2 * r : 0.8 - 0.1 * (r - 1);
        const l = r <= 1 ? 0 : r <= 2 ? 3 * (r - 1) : 3 + 7 * (r - 2);
        const d = fine ? Math.max(0, Math.min(1, 2 * (r - 1.5))) : 0, u2 = fine ? Math.max(0, r - 2) : 0;
        p.s.style.transform = `translateX(${k * S * intro[i]}px)`;
        p.s.style.opacity = String(Math.max(0, Math.min(1, 4 - a)) * (k === 0 || introDone ? 1 : Math.min(1, intro[i] * 1.6)));
        p.s.style.zIndex = String(100 - Math.round(10 * Math.min(a, 9)));
        p.inn.style.transform = r ? `scale(${o})` : "none";
        const t = pr ? `rotateY(${20 * Math.max(-1, Math.min(1, pr))}deg) translateX(${(Math.sign(pr) * l * W) / 16.7}px)` : "none";
        p.card.style.transform = t; p.card.style.opacity = String(+(1 - d * d).toFixed(3));
        p.b.style.transform = t; p.b.style.opacity = String(+d.toFixed(3)); p.b2.style.opacity = String(+Math.min(1, u2).toFixed(3));
      });
    }
    const bez = (x: number) => { // CSS "ease" = cubic-bezier(.25,.1,.25,1)
      let t = x; for (let i = 0; i < 6; i++) { const cx = 3 * 0.25 * t * (1 - t) ** 2 + 3 * 0.25 * t * t * (1 - t) + t ** 3; const dx = 3 * 0.25 * (1 - t) ** 2 + 6 * (0.25 - 0.25) * t * (1 - t) + 3 * (1 - 0.25) * t * t; if (Math.abs(dx) < 1e-6) break; t -= (cx - x) / dx; t = Math.max(0, Math.min(1, t)); }
      return 3 * 0.1 * t * (1 - t) ** 2 + 3 * 1 * t * t * (1 - t) + t ** 3;
    };
    let settleT = 0;
    function goTo(target: number, ms = RM.matches ? 0 : 650) {
      cancelAnimationFrame(anim); clearTimeout(settleT);
      const from = pos, t0 = performance.now();
      const idx = ((Math.round(target) % N) + N) % N;
      if (idx !== active) leaveActive();
      if (!ms) { pos = target; render(); return settle(idx); }
      const step = (now: number) => {
        const x = Math.min(1, (now - t0) / ms); pos = from + (target - from) * bez(x); render();
        if (x < 1) anim = requestAnimationFrame(step); else { pos = ((Math.round(target) % N) + N) % N; render(); }
      };
      anim = requestAnimationFrame(step);
      titleTo(idx);
      settleT = window.setTimeout(() => settle(idx), Math.round(0.55 * ms) + 120);
    }
    let shownTitle = SLIDES[0].title, lastIdx = 0, titleTl: gsap.core.Timeline | null = null;
    function titleTo(idx: number) {
      const sl = SLIDES[idx];
      fTabEls.forEach((t, i) => { const onT = t.dataset.tab === sl.tab; t.classList.toggle("is--on", onT); if (onT) tabScroll(i); });
      if (sl.title === shownTitle) return;
      const dir = (((idx - lastIdx) % N) + N) % N > N / 2 ? -1 : 1;
      shownTitle = sl.title; lastIdx = idx; titleTl?.kill();
      if (RM.matches) { fTitle.textContent = sl.title; return; }
      titleTl = gsap.timeline()
        .to(fTitle, { yPercent: -40 * dir, autoAlpha: 0, duration: 0.16, ease: "power2.in" })
        .call(() => { fTitle.textContent = sl.title; })
        .fromTo(fTitle, { yPercent: 40 * dir, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.38, ease: "power3.out", immediateRender: false, clearProps: "transform,opacity,visibility" });
    }
    function tabScroll(i: number) {
      const W = fTabs.clientWidth, el = fTabEls[i], first = fTabEls[0].offsetLeft, lastEl = fTabEls[fTabEls.length - 1];
      let x = 0;
      if (el.offsetLeft + el.offsetWidth > W - first) x = Math.max(W - lastEl.offsetLeft - lastEl.offsetWidth - first, first - el.offsetLeft);
      fTrack.style.transform = `translateX(${x}px)`; fTabs.toggleAttribute("data-end", x < 0);
    }
    function leaveActive() {
      if (active < 0) return;
      const p = parts[active]; p.s.classList.remove("is--active", "is--live");
      leave(p.scr as never);
      active = -1;
    }
    let catIn = false;
    function settle(idx: number) {
      if (active === idx) return;
      leaveActive(); active = idx;
      const p = parts[idx]; p.s.classList.add("is--active"); (p.scr as HTMLElement).inert = false;
      $$(".cat-pag button").forEach((b, i) => b.classList.toggle("is-on", i === idx));
      if (!introDone || !catIn) return;
      p.s.classList.add("is--live");
      if (p.scr.matches("[data-splitter]")) { arrive(p.scr as never); ba(cat).play(p.scr); }
      else if (p.scr.querySelector("[data-hotspot]")) arrive(p.scr as never);
    }
    parts.forEach((p, i) => { if (i) { (p.scr as HTMLElement).inert = true; } });
    render(); titleTo(0); settle(0);
    // drag / swipe
    let drag: { x: number; y: number; p0: number; t: number; moved: boolean; id: number } | null = null;
    cat.addEventListener("pointerdown", (e) => {
      if ((e.target as HTMLElement).closest("[data-splitter-handle], .cat-btn, .cat-pag, .hr-ph-tabs") || e.button > 0) return;
      cancelAnimationFrame(anim); drag = { x: e.clientX, y: e.clientY, p0: pos, t: performance.now(), moved: false, id: e.pointerId };
    });
    cat.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved) { if (Math.abs(dx) < 6 || Math.abs(dy) > Math.abs(dx)) { if (Math.abs(dy) > 10) drag = null; return; } drag.moved = true; cat.classList.add("is--dragged"); cat.setPointerCapture(e.pointerId); leaveActive(); }
      pos = drag.p0 - dx / gap(); render();
    });
    const end = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      if (!d.moved) return;
      const dx = e.clientX - d.x, dt = performance.now() - d.t, base = Math.round(d.p0);
      let t = Math.round(pos);
      if (dt < 250 && Math.abs(dx) > 20) t = base + (dx < 0 ? 1 : -1);
      else if (Math.abs(pos - base) > 0.3 && t === base) t = base + Math.sign(pos - base);
      goTo(t);
      setTimeout(() => cat.classList.remove("is--dragged"), 0);
    };
    cat.addEventListener("pointerup", end); cat.addEventListener("pointercancel", end);
    cat.addEventListener("click", (e) => {
      const s = (e.target as HTMLElement).closest<HTMLElement>(".slide");
      if (!s || cat.classList.contains("is--dragged") || s.classList.contains("is--active")) return;
      const i = slides.indexOf(s); goTo(pos + wrapK(i - pos));
    });
    $(".cat-btn.prev", cat).addEventListener("click", () => goTo(Math.round(pos) - 1));
    $(".cat-btn.next", cat).addEventListener("click", () => goTo(Math.round(pos) + 1));
    $$(".cat-pag button").forEach((b, i) => b.addEventListener("click", () => goTo(pos + wrapK(i - pos))));
    cat.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") goTo(Math.round(pos) - 1); if (e.key === "ArrowRight") goTo(Math.round(pos) + 1); });
    fTabs.addEventListener("click", (e) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>(".hr-tab"); if (!t) return;
      let best = -1, bd = 99;
      SLIDES.forEach((s, i) => { if (s.tab === t.dataset.tab) { const d = Math.abs(wrapK(i - pos)); if (d < bd) { bd = d; best = i; } } });
      if (best >= 0 && best !== active) goTo(pos + wrapK(best - pos));
    });
    // fan-out intro when the phone scrolls in
    const catIO = new IntersectionObserver(([e]) => {
      catIn = e.intersectionRatio >= 0.25;
      if (catIn && introDone && active >= 0) { const a = active; active = -1; settle(a); }
    }, { threshold: 0.25 });
    catIO.observe(cat); kills.push(() => catIO.disconnect());
    if (!RM.matches) {
      const stI = ScrollTrigger.create({
        trigger: cat, start: "top 80%", once: true, onEnter: () => {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => { introDone = true; render(); const a = active; active = -1; settle(a); } });
          tl.from(cat, { y: innerWidth > 991 ? 28 : 16, autoAlpha: 0, duration: 0.85, clearProps: "transform,opacity,visibility" }, 0);
          parts.forEach((p, i) => {
            const k = Math.round(Math.abs(wrapK(i - pos))); if (!k || k > 3) { intro[i] = 1; return; }
            const o = { v: 0 };
            tl.to(o, { v: 1, duration: 1.1, ease: "expo.out", onUpdate: () => { intro[i] = o.v; render(); } }, 0.12 + 0.06 * (k - 1));
          });
          tl.from($$(".cat-btn, .cat-pag"), { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.09, clearProps: "transform,opacity,visibility" }, 0.3);
          tl.timeScale(innerWidth > 991 ? 1 : 1.25);
          const skip = () => tl.progress(1);
          cat.addEventListener("pointerdown", skip, { once: true });
        },
      });
      kills.push(() => stI.kill());
    } else { introDone = true; }
    on(window, "resize", () => render());

    /* ---------- section 5: testimonial rail ---------- */
    const rail = $(".rail"), vts = $$(".vt");
    const ratio = new Map<Element, number>();
    let cur: HTMLElement | null = null, chosen: HTMLElement | null = null, loud = false;
    function quoteH(c: HTMLElement, openQ: boolean) {
      const q = $(".vt-quote", c);
      if (openQ) { const h0 = q.getBoundingClientRect().height; q.style.height = "auto"; const h1 = q.getBoundingClientRect().height; q.style.height = h0 + "px"; if (h1 > h0 + 1) gsap.to(q, { height: h1, duration: 0.42, ease: "power3.out", overwrite: true }); }
      else gsap.to(q, { height: "2.8em", duration: 0.3, ease: "power2.inOut", overwrite: true });
    }
    function activate(c: HTMLElement | null) {
      if (c === cur) return;
      if (cur) { cur.classList.remove("is--active", "is--loud"); quoteH(cur, false); }
      cur = c; if (!c) return;
      c.classList.add("is--active"); c.classList.toggle("is--loud", loud && c === chosen); quoteH(c, true);
    }
    function pick() {
      if (RM.matches || document.hidden) return;
      if (chosen && (ratio.get(chosen) || 0) < 0.6) chosen = null;
      let best = chosen;
      if (!best) vts.forEach((c) => { const r = ratio.get(c) || 0; if (r >= 0.6 && (!best || r > (ratio.get(best) || 0) + 0.01)) best = c; });
      activate(best);
    }
    const io5 = new IntersectionObserver((es) => { es.forEach((e) => ratio.set(e.target, e.isIntersecting ? e.intersectionRatio : 0)); pick(); }, { threshold: [0, 0.25, 0.5, 0.6, 0.75, 0.9, 1] });
    vts.forEach((c) => io5.observe(c)); kills.push(() => io5.disconnect());
    vts.forEach((c) => $(".vt-play", c).addEventListener("click", () => {
      if (cur === c && loud && chosen === c) { loud = false; c.classList.remove("is--loud"); return; }
      loud = true; chosen = c; if (cur === c) c.classList.add("is--loud"); else activate(c);
    }));
    // mouse drag with inertia
    let rd: { x: number; last: number; s: number; v: number; moved: boolean } | null = null, rv = 0;
    rail.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button || rail.scrollWidth - rail.clientWidth <= 2) return; cancelAnimationFrame(rv); rd = { x: e.clientX, last: e.clientX, s: rail.scrollLeft, v: 0, moved: false }; });
    rail.addEventListener("pointermove", (e) => {
      if (!rd) return; const dx = e.clientX - rd.x;
      if (!rd.moved) { if (Math.abs(dx) <= 5) return; rd.moved = true; rail.classList.add("is--dragging"); rail.setPointerCapture(e.pointerId); }
      rd.v = e.clientX - rd.last; rd.last = e.clientX; rail.scrollLeft = rd.s - dx;
    });
    const rEnd = () => {
      if (!rd) return; const d = rd; rd = null;
      if (!d.moved) return;
      let v = d.v;
      const glide = () => { v *= 0.93; const max = rail.scrollWidth - rail.clientWidth, n = rail.scrollLeft - v; if (Math.abs(v) < 0.4 || n <= 0 || n >= max) { rail.scrollLeft = Math.max(0, Math.min(max, n)); rail.classList.remove("is--dragging"); return; } rail.scrollLeft = n; rv = requestAnimationFrame(glide); };
      if (RM.matches || Math.abs(v) < 1) rail.classList.remove("is--dragging"); else glide();
    };
    rail.addEventListener("pointerup", rEnd); rail.addEventListener("pointercancel", rEnd);

    /* ---------- section 6: mute toggles, mobile pager ---------- */
    $$(".post-mute").forEach((b) => b.addEventListener("click", () => {
      const p = b.closest(".post")!, was = p.classList.contains("is--loud");
      $$(".post").forEach((x) => x.classList.remove("is--loud")); if (!was) p.classList.add("is--loud");
    }));
    const track = $(".s6-track"), devC = $$(".s6-dev .cmts");
    track.addEventListener("scroll", () => {
      const i = Math.round(track.scrollLeft / ((track.firstElementChild as HTMLElement).offsetWidth + 12));
      devC.forEach((c, k) => c.classList.toggle("is--active", k === i));
    }, { passive: true });

    /* ---------- FAQ ---------- */
    const fqs = $$<HTMLButtonElement>(".faq-q");
    fqs.forEach((b) => b.addEventListener("click", () => {
      const openIt = b.getAttribute("aria-expanded") !== "true";
      fqs.forEach((x) => { const o = x === b && openIt; x.setAttribute("aria-expanded", String(o)); const a = document.getElementById(x.getAttribute("aria-controls")!); if (a) { a.classList.toggle("is-open", o); a.inert = !o; } });
    }));

    /* ---------- prefooter: live screen inside the hand photo ---------- */
    const hand = $(".hand"), handScr = $(".hand-scr");
    function handLayout() {
      const w = hand.clientWidth, h = hand.clientHeight; if (!w) return;
      const q = HAND_Q.map(([x, y]) => [(x / 902) * w, (y / 1433) * h]) as [Pt, Pt, Pt, Pt];
      const u = quadScale(393, 852, q);
      handScr.style.setProperty("--u", `${u}px`); handScr.style.transform = quadMatrix(393 * u, 852 * u, q);
    }
    handLayout();

    /* ---------- footer wordmark fills the width ---------- */
    const word = $(".foot-word"), wordT = $(".foot-word .t");
    function fitWord() {
      const avail = word.clientWidth - ($(".foot-word sup").offsetWidth + 14);
      wordT.style.fontSize = "100px"; const w = wordT.scrollWidth;
      wordT.style.fontSize = `${Math.max(48, (100 * avail) / w)}px`;
    }
    fitWord(); document.fonts?.ready.then(fitWord);

    /* ---------- guide popup ---------- */
    const dlg = $<HTMLDialogElement>(".guide"), conf = makeConfetti($<HTMLCanvasElement>(".guide-conf"));
    const KEY = "hr_guide";
    let store: { dismissed?: number; submitted?: string } = {};
    try { store = JSON.parse(localStorage.getItem(KEY) || "null") || {}; } catch { /* private mode */ }
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* ignore */ } };
    const param = new URLSearchParams(location.search).get("guide");
    const gTrack = $(".guide-track"), dots = $$<HTMLButtonElement>(".guide-dot");
    let gi = 0, auto = 0, touched = false, gTimer = 0;
    const dotsSet = () => dots.forEach((d, i) => d.setAttribute("aria-current", String(i === gi)));
    const gGo = (i: number, user = false) => { if (user) { touched = true; clearInterval(auto); } gi = (i + dots.length) % dots.length; dotsSet(); gTrack.scrollTo({ left: gi * gTrack.clientWidth, behavior: RM.matches ? "instant" : "smooth" }); };
    dots.forEach((d, i) => d.addEventListener("click", () => gGo(i, true)));
    gTrack.addEventListener("scroll", () => { const i = Math.round(gTrack.scrollLeft / gTrack.clientWidth); if (i !== gi) { gi = i; dotsSet(); } }, { passive: true });
    ["pointerdown", "wheel"].forEach((ev) => gTrack.addEventListener(ev, () => { touched = true; clearInterval(auto); }, { passive: true }));
    const state = (s: "1" | "2") => {
      $$(".guide-state", dlg).forEach((x) => x.classList.toggle("is-active", x.dataset.state === s));
      dlg.classList.toggle("is-done", s === "2");
      clearInterval(auto);
      if (s === "1" && !RM.matches && !touched) auto = window.setInterval(() => !document.hidden && gGo(gi + 1), 3000);
      if (s === "2") { $(".guide-conf").classList.remove("is-fading"); requestAnimationFrame(() => { conf.burst(); }); $<HTMLElement>(".guide-state.is-active .guide-title", dlg).focus({ preventScroll: true }); }
    };
    function gOpen() {
      if (dlg.open) return; clearTimeout(gTimer); removeEventListener("scroll", gScroll);
      if (document.querySelector(".hr .vm[open]")) return;
      state("1"); dlg.showModal(); $<HTMLElement>("#hr-guide-t1").focus({ preventScroll: true });
    }
    function gClose() {
      if (!dlg.open || dlg.classList.contains("is-closing")) return;
      if (RM.matches) return dlg.close();
      dlg.classList.add("is-closing"); setTimeout(() => { dlg.classList.remove("is-closing"); dlg.close(); }, 200);
    }
    function gScroll() { const m = document.documentElement.scrollHeight - innerHeight; if (m > 0 && scrollY / m >= 0.4) gOpen(); }
    dlg.addEventListener("close", () => { $(".guide-conf").classList.add("is-fading"); setTimeout(conf.stop, 340); clearInterval(auto); if (!store.submitted) { store.dismissed = Date.now(); save(); } });
    dlg.addEventListener("cancel", (e) => { e.preventDefault(); gClose(); });
    $(".guide-close", dlg).addEventListener("click", gClose);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) gClose(); });
    const recent = store.dismissed && Date.now() - store.dismissed < 6048e5;
    if (param === "1") gOpen();
    else if (param !== "0" && !store.submitted && !recent) { gTimer = window.setTimeout(gOpen, 8000); addEventListener("scroll", gScroll, { passive: true }); }
    kills.push(() => { clearTimeout(gTimer); removeEventListener("scroll", gScroll); clearInterval(auto); });
    const form = $<HTMLFormElement>(".guide-form"), email = $<HTMLInputElement>(".guide-in"), hint = $(".guide-hint");
    email.addEventListener("input", () => { hint.classList.remove("is-visible"); email.removeAttribute("aria-invalid"); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { hint.classList.add("is-visible"); email.setAttribute("aria-invalid", "true"); email.focus(); return; }
      const b = $<HTMLButtonElement>(".btn", form); b.setAttribute("aria-disabled", "true");
      setTimeout(() => {
        b.removeAttribute("aria-disabled"); store.submitted = v.toLowerCase(); delete store.dismissed; save();
        $(".guide-email", dlg).textContent = v;
        const pop = $(".guide-pop", dlg), h0 = pop.getBoundingClientRect().height;
        state("2");
        if (!RM.matches) { const h1 = pop.getBoundingClientRect().height; pop.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 330, easing: "cubic-bezier(.2,.8,.2,1)" }); }
      }, 650);
    });

    /* ---------- video modal (a sample "film": a slow photo sequence) ---------- */
    const vm = $<HTMLDialogElement>(".vm"), vImgs = $$<HTMLImageElement>("img", vm), vCap = $(".vm-cap span", vm);
    const caps = ["Snap the room you have.", "Pick a feeling, not a catalogue.", "Every piece is real and in stock.", "One order. One person to text."];
    let vT = 0, vi = 0;
    const vShow = (i: number) => { vi = i % vImgs.length; vImgs.forEach((im, k) => im.classList.toggle("on", k === vi)); vCap.textContent = caps[vi]; };
    $(".teaser").addEventListener("click", () => { vm.showModal(); vShow(0); vT = window.setInterval(() => vShow(vi + 1), 7000); });
    const vClose = () => { clearInterval(vT); vm.close(); };
    $(".vm-close", vm).addEventListener("click", vClose);
    vm.addEventListener("click", (e) => { if (e.target === vm) vClose(); });
    vm.addEventListener("close", () => clearInterval(vT));
    // teaser hover: play button grows, triangle slides through
    if (FINE.matches && !RM.matches) {
      const t = $(".teaser"), pl = $(".teaser-play", t), tri = $(".teaser-tri", t), lab = $(".teaser-label", t);
      const tl = gsap.timeline({ paused: true, defaults: { duration: 0.45, ease: "power3.out" } }).to(pl, { scale: 1.18 }, 0).to(lab, { x: 4 }, 0);
      t.addEventListener("pointerenter", () => { tl.play(); gsap.timeline({ defaults: { overwrite: "auto" } }).to(tri, { x: 18, opacity: 0, duration: 0.16, ease: "power2.in" }).fromTo(tri, { x: -18 }, { x: 0, opacity: 1, duration: 0.35, ease: "power3.out", immediateRender: false }); });
      t.addEventListener("pointerleave", () => tl.reverse());
    }

    document.fonts?.ready.then(() => document.readyState === "complete" && ScrollTrigger.refresh());
    return () => { kills.forEach((k) => k()); ScrollTrigger.getAll().forEach((s) => s.kill()); };
  }, []);

  return (
    <div className="hr" ref={root}>
      <div className="nav is--visible">
        <div className="hr-pad"><div className="hr-wrap">
          <nav className="nav-flex">
            <a href="#top" className="nav-logo wordmark" aria-label="Homeroom home">homeroom<sup>TM</sup></a>
            <a href="#join" className="btn nav-cta"><span className="lg">Redesign my room</span><span className="sm">Get started</span><i className="sq" /></a>
          </nav>
        </div></div>
      </div>

      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="hero" data-hero>
          <div className="stage" data-stage>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="stage-photo" src={img("hero.jpg")} alt="A phone leaning on a rust linen sofa, showing the Homeroom app" fetchPriority="high" />
            <img className="stage-d" src={img("hero-d1.jpg")} alt="" aria-hidden="true" />
            <img className="stage-d" src={img("hero-d2.jpg")} alt="" aria-hidden="true" />
            <img className="stage-d" src={img("hero-d3.jpg")} alt="" aria-hidden="true" />
            <div className="scrim" />
            <div className="hp" data-hp>
              <div className="hp-wrap">
                <i className="hp-shadow" /><i className="hp-edge" /><i className="hp-body" />
                <div className="hp-screen">
                  <PhoneScreen title="Warm Modernist" screens={HERO_SCREENS} views cardY={177} />
                  <i className="hp-glass" />
                </div>
              </div>
            </div>
          </div>
          <a href="#top" className="hero-logo wordmark" aria-label="Homeroom">homeroom<sup>TM</sup></a>
          <div className="hr-pad"><div className="hr-wrap">
            <div className="hero-content">
              <div className="hero-top">
                <div>
                  <h1 className="h96">{HERO.title[0]}<br />{HERO.title[1]}</h1>
                  <p className="hero-para">{HERO.para}</p>
                </div>
                <div><Btn label={HERO.cta} light /></div>
              </div>
              <div className="hero-bot">
                <p>{HERO.backers}</p>
                <div className="backers">
                  {BACKERS.map((b) => <span key={b.name} className={`backer ${b.style}`}>{b.name}</span>)}
                </div>
                <button type="button" className="teaser" aria-label="Play the Homeroom tour">
                  <span className="teaser-thumb"><img src={img("teaser.jpg")} alt="" /><span className="teaser-play"><i className="teaser-tri" /></span></span>
                  <span className="teaser-label">{HERO.teaser}</span>
                </button>
              </div>
            </div>
          </div></div>
        </section>

        <div className="over">
          {/* ---------- what you get ---------- */}
          <section className="s2" id="join">
            <div className="hr-pad"><div className="hr-wrap">
              <div className="s2-head"><h2 className="h56">{SEC2.title[0]}<br />{SEC2.title[1]}</h2></div>
              <div className="s2-grid">
                {SEC2.cards.map((c, i) => (
                  <div key={i} className={`s2-card${i === 0 ? " is--active" : ""}`}>
                    <div className="s2-body"><div>
                      <div className="s2-ill">
                        {i === 0 && <><i className="ill1-back" /><div className="ill1"><img src={img("card1.jpg")} alt="" loading="lazy" /><i className="ill1-corners" /><span className="ill1-scan"><Icon n="scan" /></span><span className="ill1-pill"><i /><Icon n="spark" /></span></div></>}
                        {i === 1 && <div className="ill2"><img src={img("card2.jpg")} alt="" loading="lazy" /><span className="ill2-tag">Ember Haven</span><span className="ill2-in"><span className="typed" /><i className="cur" /><b><Icon n="next" sw={2.2} /></b></span></div>}
                        {i === 2 && <div className="ill3"><div className="ill3-c a"><img src={img("p-lamp.jpg")} alt="" loading="lazy" /><i /></div><div className="ill3-c b"><img src={img("p-armchair.jpg")} alt="" loading="lazy" /><i /><Icon n="arrow" /></div><span className="ill3-add"><Icon n="bag" sw={1.8} /></span></div>}
                      </div>
                      <p>{c.body}</p>
                    </div></div>
                    <h3 className="h32">{c.title}<Icon n="chevd" className="s2-acc" /></h3>
                  </div>
                ))}
              </div>
            </div></div>
          </section>

          {/* ---------- quotes ---------- */}
          <section className="s3" aria-roledescription="carousel" aria-label="What people say">
            <Sketch />
            <div className="hr-pad"><div className="hr-wrap s3-in">
              <svg className="s3-mark" viewBox="0 0 20 14" fill="currentColor" aria-hidden="true"><path d="M0 14V8.2C0 3.6 2.3.9 6.4 0l.8 1.8C5 2.6 3.8 4.3 3.7 6.6H7.5V14H0Zm11 0V8.2C11 3.6 13.3.9 17.4 0l.8 1.8c-2.2.8-3.4 2.5-3.5 4.8h3.8V14H11Z" /></svg>
              <div className="s3-quotes">
                {QUOTES.map((q, i) => <p key={i} className={`s3-q${i === 0 ? " is-on" : ""}`}>&quot;{quoteWords(q.quote)}&quot;</p>)}
              </div>
              <button type="button" className="s3-arrow prev" aria-label="Previous quote"><Icon n="prev" sw={1.8} /></button>
              <button type="button" className="s3-arrow next" aria-label="Next quote"><Icon n="next" sw={1.8} /></button>
              <div className="s3-tabs" role="tablist">
                {QUOTES.map((q, i) => (
                  <button key={i} type="button" role="tab" className={`s3-tab${i === 0 ? " is-on" : ""}`}>
                    <span className="s3-ring" />
                    <span className="s3-tab-in">
                      <img className="s3-av" src={q.av} alt="" loading="lazy" />
                      <span className="s3-who">
                        <span className="s3-name">{q.name}</span>
                        <span className="s3-role">{q.role}</span>
                        <span className="s3-tags">{q.tags.map((t) => <span key={t.t} className="s3-tag"><i style={{ background: t.c }}>{t.l}</i>{t.t}</span>)}</span>
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="s3-note">Sample quotes from fictional people, written for this design replica.</p>
            </div></div>
          </section>
        </div>

        {/* ---------- catalog ---------- */}
        <section className="s4">
          <div className="s4-bg"><canvas /></div>
          <div className="hr-pad"><div className="hr-wrap">
            <div className="s4-head">
              <h2 className="h56">{SEC4.title[0]}<br />{SEC4.title[1]}</h2>
              <p>{SEC4.body}</p>
            </div>
          </div></div>
          <div className="cat" data-catalog data-ba-scope tabIndex={-1} aria-roledescription="carousel" aria-label="Room concepts">
            <div className="cat-track">
              {SLIDES.map((s, i) => (
                <div key={i} className={`slide${i === 0 ? " is--active" : ""}`} aria-label={`${i + 1} of ${SLIDES.length}, ${s.title}`}>
                  <div className="slide-in">
                    <div className="slide-card"><Card s={s.screen} /></div>
                    <div className="bokeh" aria-hidden="true"><img src={img(`${s.blur}-b1.jpg`)} alt="" loading="lazy" /><img src={img(`${s.blur}-b2.jpg`)} alt="" loading="lazy" /></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="phone-front" aria-hidden="false">
              <i className="bezel" />
              <div className="scr">
                <i className="mask" />
                <PhoneScreen title={SLIDES[0].title} tabOn={SLIDES[0].tab} cardY={177} />
              </div>
            </div>
            <button type="button" className="cat-btn prev" aria-label="Previous concept"><Icon n="prev" sw={1.8} /></button>
            <button type="button" className="cat-btn next" aria-label="Next concept"><Icon n="next" sw={1.8} /></button>
          </div>
          <div className="cat-pag">{SLIDES.map((s, i) => <button key={i} type="button" className={i === 0 ? "is-on" : ""} aria-label={`Show concept ${i + 1}`} />)}</div>
        </section>

        {/* ---------- testimonials ---------- */}
        <section className="s5">
          <div className="hr-pad"><div className="hr-wrap">
            <div className="s5-head">
              <h2 className="h56">{SEC5.title[0]}<br />{SEC5.title[1]}<sup>*</sup></h2>
              <p className="s5-sub">{SEC5.sub}</p>
              <p className="s5-note">*{SEC5.note}</p>
            </div>
            <ul className="rail">
              {SEC5.cards.map((c) => (
                <li key={c.name} className="vt">
                  <div className="vt-media">
                    <img src={c.img} alt={`${c.name}, a member (stock photo)`} loading="lazy" />
                    <i className="vt-scrim" />
                    <div className="vt-top"><img className="vt-av" src={c.av} alt="" loading="lazy" /><span className="vt-name">{c.name}</span></div>
                    <span className="vt-eq" aria-hidden="true"><i /><i /><i /></span>
                    <p className="vt-quote">{c.quote}</p>
                    <span className="vt-sound"><Icon n="mute" className="mute" /><Icon n="loud" className="loud" /></span>
                    <button type="button" className="vt-play" aria-label={`Play ${c.name}'s story with sound`} aria-pressed="false" />
                  </div>
                </li>
              ))}
            </ul>
          </div></div>
        </section>

        {/* ---------- community ---------- */}
        <section className="s6">
          <div className="hr-pad"><div className="hr-wrap">
            <div className="s6-head">
              <span className="ig-tag"><span className="ig-pop" aria-hidden="true">🎉</span>{SEC6.followers}</span>
              <h2 className="h56">{SEC6.title}</h2>
              <a href="#top" className="ig-btn">{SEC6.handle}<Icon n="arrow" /></a>
            </div>
            <div className="s6-grid">
              {SEC6.posts.map((p, i) => <Post key={i} p={p} mid={i === 1} />)}
            </div>
            <div className="s6-cmts">
              {SEC6.comments.map((col, i) => <Comments key={i} col={col} mid={i === 1} />)}
            </div>
            <div className="s6-dev">
              <div className="s6-track">{SEC6.posts.map((p, i) => <Post key={i} p={p} />)}</div>
              {SEC6.comments.map((col, i) => <Comments key={i} col={col} active={i === 0} />)}
            </div>
            <p className="s6-note">{SEC6.note}</p>
          </div></div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="faq" aria-labelledby="hr-faq">
          <div className="hr-pad"><div className="hr-wrap faq-grid">
            <h2 id="hr-faq" className="h76">Frequently<br />asked questions</h2>
            <div className="faq-list">
              {FAQ.map(([q, a], i) => (
                <div key={i} className="faq-item">
                  <button type="button" className="faq-q" aria-expanded="false" aria-controls={`hr-fa-${i}`}>{q}<Icon n="plus" sw={1.4} /></button>
                  <div className="faq-a" id={`hr-fa-${i}`} inert><div><p>{a}</p></div></div>
                </div>
              ))}
            </div>
          </div></div>
        </section>

        {/* ---------- prefooter ---------- */}
        <section className="pre">
          <div className="pre-l">
            <p className="pre-tag">{PRE.tag}</p>
            <h2 className="h76">{PRE.title[0]}<br />{PRE.title[1]}</h2>
            <p className="lines">{PRE.lines.map((l) => <span key={l}>{l}<br /></span>)}</p>
            <div><Btn label={PRE.cta} /></div>
            <div className="pre-stores">
              <a href="#top" className="store"><Icon n="apple" /><span>Get it for<b>iPhone</b></span></a>
              <a href="#top" className="store"><Icon n="droid" /><span>Get it for<b>Android</b></span></a>
            </div>
          </div>
          <div className="pre-r">
            <div className="hand">
              <img src={img("hand.jpg")} alt="A hand holding a phone with the Homeroom app open" loading="lazy" />
              <div className="hand-scr">
                <PhoneScreen title="Warm Modernist" screens={[HERO_SCREENS[0]]} cardY={165} shell="hand"
                  extra={<div className="hand-more"><img src={img("room9.jpg")} alt="" loading="lazy" /><p>More inspiration</p><Icon n="chevd" /></div>} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="foot">
        <Sketch />
        <div className="foot-in">
          <p className="foot-word" aria-label="homeroom"><span className="t">homeroom</span><sup>TM</sup></p>
          <div className="foot-row">
            <nav className="foot-nav">{FOOT.nav.map((n) => <a key={n} href="#top">{n}</a>)}</nav>
            <ul className="foot-soc">{["ig", "fb", "pin", "tt", "x"].map((n) => <li key={n}><a href="#top" aria-label={n}><Icon n={n} /></a></li>)}</ul>
          </div>
          <div className="foot-legal-row">
            <p className="foot-copy">{FOOT.copy}</p>
            <nav className="foot-legal">{FOOT.legal.map((n) => <a key={n} href="#top">{n}</a>)}</nav>
          </div>
        </div>
        <p className="fnote">Homeroom is a fictional brand. Layout and motion are a study of an award-winning site, rebuilt from scratch with stock photography. <a href="/">Motion Library</a></p>
      </footer>

      {/* ---------- guide popup ---------- */}
      <dialog className="guide" aria-labelledby="hr-guide-t1">
        <div className="guide-pop">
          <canvas className="guide-conf" />
          <button type="button" className="guide-close" aria-label="Close"><Icon n="close" sw={1.8} /></button>
          <section className="guide-state is-active" data-state="1">
            <div className="guide-car">
              <div className="guide-track" tabIndex={0} aria-label="Guide preview">
                {[0, 2].map((k) => (
                  <div key={k} className="guide-slide">
                    <div className="gpg">
                      {GUIDE.pages.slice(k, k + 2).map((p) => (
                        <div key={p.big} className="pg"><img src={p.img} alt="" loading="lazy" /><em>FIELD GUIDE · 0{k + 1}</em><b>{p.big}</b><small>{p.small}</small></div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="guide-slide"><div className="gpg"><div className="pg"><img src={GUIDE.pages[3].img} alt="" loading="lazy" /><em>FIELD GUIDE · 05</em><b>{GUIDE.pages[3].big}</b><small>{GUIDE.pages[3].small}</small></div><div className="pg"><img src={GUIDE.pages[0].img} alt="" loading="lazy" /><em>FIELD GUIDE · 06</em><b>Dim after dark.</b><small>Lamps over ceiling lights</small></div></div></div>
              </div>
              <div className="guide-dots">{[0, 1, 2].map((i) => <button key={i} type="button" className="guide-dot" aria-current={i === 0} aria-label={`Preview ${i + 1}`} />)}</div>
            </div>
            <h2 id="hr-guide-t1" className="guide-title" tabIndex={-1}>{GUIDE.title[0]}<br />{GUIDE.title[1]}</h2>
            <p className="guide-lede">{GUIDE.lede}</p>
            <form className="guide-form" noValidate>
              <label className="sr" htmlFor="hr-guide-email">Email address</label>
              <input id="hr-guide-email" className="guide-in" type="email" placeholder="Email address" autoComplete="email" />
              <p className="guide-hint" role="alert"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="10" cy="10" r="7.25" /><path d="M10 6.5v4M10 13.25v.25" /></svg><span>Please enter a valid email address.</span></p>
              <button type="submit" className="btn"><span className="roll"><span>{GUIDE.cta}</span><span aria-hidden="true">{GUIDE.cta}</span></span><i className="sq" /></button>
            </form>
            <p className="guide-legal">{GUIDE.legal}</p>
          </section>
          <section className="guide-state" data-state="2">
            <div className="guide-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5 10 17 19 7.5" /></svg></div>
            <h2 className="guide-title" tabIndex={-1}>{GUIDE.done}</h2>
            <p className="guide-lede">{GUIDE.doneLede}</p>
            <a className="guide-file" href="#top"><img src={GUIDE.pages[1].img} alt="" /><span><b>{GUIDE.file}</b><small>PDF · 9 MB · for <span className="guide-email" /></small></span></a>
            <h3 className="guide-offer">{GUIDE.offer}</h3>
            <p className="guide-lede">{GUIDE.offerLines.map((l) => <span key={l}>{l}</span>)}</p>
            <div style={{ marginTop: "1.4rem" }}><Btn label="Try it now" className="" /></div>
          </section>
        </div>
      </dialog>

      {/* ---------- video modal ---------- */}
      <dialog className="vm" aria-label="Homeroom tour">
        <div className="vm-in">
          {["room1.jpg", "room7.jpg", "room11.jpg", "room4.jpg"].map((f) => <img key={f} src={img(f)} alt="" loading="lazy" />)}
          <p className="vm-cap"><span /><small>SAMPLE FILM · DESIGN REPLICA</small></p>
          <button type="button" className="vm-close" aria-label="Close video"><Icon n="close" sw={2} /></button>
          <i className="vm-bar" />
        </div>
      </dialog>
    </div>
  );
}

function Post({ p, mid }: { p: (typeof SEC6.posts)[number]; mid?: boolean }) {
  return (
    <div className={`post${mid ? " is--mid" : ""}`}>
      <div className="post-media">
        <img src={p.img} alt="" loading="lazy" />
        <span className="post-user"><i>h</i>homeroom.home</span>
        <p className={`post-cap${p.mono ? " mono" : ""}`}>{p.cap.join("\n")}</p>
        <button type="button" className="post-mute" aria-label="Toggle sound"><Icon n="mute" className="mute" /><Icon n="loud" className="loud" /></button>
      </div>
    </div>
  );
}

function Comments({ col, mid, active }: { col: [string, string, string][]; mid?: boolean; active?: boolean }) {
  return (
    <div className={`cmts${mid ? " is--mid" : ""}${active ? " is--active" : ""}`}>
      {col.map(([t, h, a]) => (
        <div key={h} className="cmt"><p>{t}</p><span className="cmt-who"><img src={a} alt="" loading="lazy" />{h}</span></div>
      ))}
    </div>
  );
}

