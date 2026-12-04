"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeLatheAssembly } from "@/lib/patterns/lathe-assembly";
import { makeScrubTicks } from "@/lib/patterns/scrub-ticks";
import { scrambleText } from "@/lib/patterns/scramble-text";
import { makeFace, type FaceState } from "./face";
import { FEATURES, MODULES, SPLIT, EDITOR } from "./content";
import { Editor, Features, Footer, GetStarted, Header, Hero, MobileMenu, ModLabels, Modules, SearchModal, Sponsors, SubNav, Toolbox, ToolboxActions } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

/* piecewise channel over scroll (in viewport heights), eased between keys */
type Key = [number, number];
const sm = (t: number) => t * t * (3 - 2 * t);
function track(keys: Key[]) {
  return (v: number) => {
    if (v <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [v1, a1] = keys[i];
      if (v <= v1) { const [v0, a0] = keys[i - 1]; return a0 + (a1 - a0) * sm((v - v0) / Math.max(1e-6, v1 - v0)); }
    }
    return keys[keys.length - 1][1];
  };
}
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const c = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return `#${((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1)}`;
};
const PAPER = "#dfdad3", DARK = "#1c1b1a";

/* ---------- the scroll score (desktop) ---------- */
const T = {
  cx: track([[0, .5], [1, .58], [1.24, .6], [1.26, .5], [6.1, .5], [6.5, .5], [15.4, .5], [16, .52], [17, .55], [17.9, .5], [19.6, .5], [20, .52], [20.6, .6], [21.2, .62]]),
  cy: track([[0, .55], [1, .45], [1.24, .45], [1.26, .5], [6.1, .5], [6.5, .5], [15.4, .5], [15.9, .5], [17, .5], [17.9, .5], [19.6, .5], [20, .56], [20.6, .1], [21.3, -.5]]),
  r: track([[0, .3], [1, .36], [1.24, .42], [1.26, .3], [2, .26], [5.3, .24], [6.1, .3], [6.5, .37], [15.4, .37], [15.6, .3], [16, .165], [17, .16], [17.7, .19], [18, .3], [19.6, .37], [20, .42], [20.6, .36], [21.2, .3]]),
  rx: track([[0, .36], [1, .9], [1.26, .5], [2, -.65], [3.6, -.3], [5.3, -.05], [6.1, -.05], [6.5, 0], [15.3, 0], [15.75, 1.35], [16.6, 1.3], [17.4, 1.0], [17.95, 0], [19.6, 0], [20, .65], [20.6, .55]]),
  ry: track([[0, .14], [1, .75], [1.26, .3], [2, -.85], [3.6, .25], [5.3, 1.35], [6.1, 1.05], [6.55, 0], [15.3, 0], [16, 0], [16.6, .25], [17.4, .7], [17.95, 0], [19.6, 0], [20, -.35], [20.6, -.25]]),
  rz: track([[0, 0], [1, -.3], [1.26, -.2], [2, .15], [3.6, 0], [5.3, 0], [6.5, 0], [17, 0], [17.4, .35], [17.95, 0], [19.6, 0], [20, .2]]),
  line: track([[2.22, 0], [2.32, 1], [5.2, 1], [5.3, 0], [15.78, 0], [15.86, 1], [17.72, 1], [17.82, 0]]),
  paper: track([[15.6, 0], [15.95, 1], [17.65, 1], [17.95, 0]]),
  vpPaper: track([[2.18, 0], [2.36, 1], [5.18, 1], [5.32, 0]]),
  explode: track([[16.05, 0], [16.8, 1], [17.35, 2.6], [17.7, 2.6], [17.95, 0]]),
  shards: track([[1.1, 0], [1.6, .55], [2.05, 1]]),
  ez: track([[1.25, 1], [2, 0], [5.3, 0], [6.1, 1]]),
  tbText: track([[1.9, 0], [2.45, 1], [5.55, 1], [6, 0]]),
  tbAct: track([[2.4, 0], [2.6, 1], [5.6, 1], [5.8, 0]]),
  labels: track([[2.55, 0], [3.0, 1], [4.95, 1], [5.2, 0]]),
  hero: track([[0, 1], [6.2, 1], [6.5, 0], [18.0, 0], [18.4, 1]]),
  inner: track([[0, 1], [.85, 1], [1.2, 0]]),
  dim: track([[0, 0], [6.2, 1], [6.6, 1], [7.0, .45], [7.4, 0], [15.0, 0], [15.3, 1], [17.9, 1], [18.2, .6], [18.5, 0]]),
  demoA: track([[6.95, 0], [7.3, 1], [15.0, 1], [15.25, 0]]),
  dots: track([[18.5, 0], [18.9, 1], [19.35, 0]]),
  heart: track([[19.05, 0], [19.6, 1]]),
};

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <E extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector(s) as E;
    const $$ = <E extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll(s)] as E[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    history.scrollRestoration = "manual";

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const goY = (y: number, d = 1.6) => { if (lenis) lenis.scrollTo(y, { duration: d }); else scrollTo({ top: y, behavior: RM ? "auto" : "smooth" }); };
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };

    /* ---------- stage ---------- */
    const canvas = $<HTMLCanvasElement>("[data-stage]");
    const face = makeFace();
    const eng = makeLatheAssembly(canvas, { face: face.canvas, paper: PAPER, ink: "#4f4a45" });
    kills.push(() => eng.kill());
    const fs: FaceState = { t: 0, ring: 0, hero: 1, inner: 0, demo: -1, demoA: 0, lit: 0, dim: 0, heart: 0, scrollP: 0, dots: 0 };

    /* snapshot of the drawing for the start card */
    (() => {
      const W = canvas.clientWidth, H = canvas.clientHeight, r = Math.min(W, H) * .28;
      eng.setLine(1, "#232220", "#9a948d"); eng.setExplode(0); eng.setShards(0);
      eng.setPose({ cx: W / 2, cy: H / 2, r, rx: -.85, ry: .95, rz: -.55, pivot: -1.25 });
      eng.render();
      const out = document.createElement("canvas"); out.width = 520; out.height = 340;
      const k = canvas.width / W;
      out.getContext("2d")!.drawImage(canvas, (W / 2 - r * 1.9) * k, (H / 2 - r * 1.25) * k, r * 3.8 * k, r * 2.5 * k, 0, 0, 520, 340);
      try { $<HTMLImageElement>("[data-start-img]").src = out.toDataURL("image/png"); } catch {}
      eng.setLine(0, PAPER, "#4f4a45");
    })();

    /* ---------- layout measurements ---------- */
    const edWrap = $("[data-ed]"), edWin = $("[data-ed-win]"), edVp = $("[data-ed-vp]");
    const edTime = $("[data-ed-time]"), edHead = $("[data-ed-head]"), edLines = $<SVGSVGElement>("[data-ed-lines]") as unknown as SVGSVGElement;
    const leftL = $$("[data-ed-left] li"), rightL = $$("[data-ed-right] li");
    const subnav = $("[data-subnav]"), cards = $$("[data-card]"), progress = $("[data-progress]");
    const paperL = $("[data-paper]"), tbText = $("[data-tb-text]"), tbAct = $("[data-tb-actions]");
    const modLabelsEl = $("[data-modlabels]");
    const bundle = $("[data-bundle]"), bars = $$("[data-chart] i");
    let W = innerWidth, H = innerHeight, MOB = W < 900;
    let vp0 = { x: 0, y: 0, w: 1, h: 1 }; // untransformed viewport rect (screen)
    const labelPos: { x: number; y: number; side: number }[] = [];
    const measure = () => {
      W = innerWidth; H = innerHeight; MOB = W < 900;
      R.style.setProperty("--vh", `${H}px`);
      eng.resize();
      edWin.style.transform = "none";
      const r = edVp.getBoundingClientRect();
      vp0 = { x: r.left, y: r.top, w: r.width, h: r.height };
      labelPos.length = 0;
      [...leftL.map((l) => [l, 1] as const), ...rightL.map((l) => [l, -1] as const)].forEach(([l, side]) => {
        const lr = l.getBoundingClientRect();
        labelPos.push({ x: side > 0 ? lr.right - r.left + 6 : lr.left - r.left - 6, y: lr.top + lr.height / 2 - r.top, side });
      });
      edLines.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
      edLines.innerHTML = labelPos.map(() => `<polyline fill="none" />`).join("");
    };
    measure();
    const labScr = [...leftL, ...rightL].map((l, i) => scrambleText(l, { duration: .7, delay: i * .05, chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" }));
    kills.push(() => labScr.forEach((s) => s.kill()));
    let labOn = false;
    const lineEls = () => [...edLines.querySelectorAll("polyline")] as SVGPolylineElement[];

    /* module KB labels follow the parts they leave with */
    modLabelsEl.innerHTML = SPLIT.map(([, c, kb]) => `<span><i style="background:${c}"></i>${kb.toFixed(2)} KB</span>`).join("");
    const modLabels = [...modLabelsEl.children] as HTMLElement[];

    /* ---------- progress ruler ---------- */
    const ticks = makeScrubTicks(progress, { scrollTo: (y) => goY(y, 1.4) });
    kills.push(() => ticks.kill());

    /* ---------- feature text reveals ---------- */
    $$("[data-feature]").forEach((sec) => {
      const scr = $$("[data-scr]", sec).map((e, i) => scrambleText(e, { duration: .8, delay: i * .12, chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" }));
      const st = ScrollTrigger.create({
        trigger: sec, start: "top 75%", end: "bottom 10%",
        onEnter: () => { sec.classList.add("is-on"); if (!RM) scr.forEach((s) => s.play()); },
        onEnterBack: () => sec.classList.add("is-on"),
        onLeaveBack: () => sec.classList.remove("is-on"),
      });
      kills.push(() => { st.kill(); scr.forEach((s) => s.kill()); });
    });
    // sponsor text rises with its section
    const spSt = ScrollTrigger.create({ trigger: ".kinetica .k-sponsors", start: "top 70%", onEnter: () => $(".k-sponsors").classList.add("is-on"), onLeaveBack: () => $(".k-sponsors").classList.remove("is-on") });
    kills.push(() => spSt.kill());

    /* ---------- get started: columns drift, the falling ones the other way ---------- */
    if (!RM) {
      $$("[data-col]").forEach((c) => {
        const fall = c.classList.contains("is-falling");
        const tw = gsap.fromTo(c, { yPercent: fall ? -22 : 4 }, { yPercent: fall ? 2 : -18, ease: "none", scrollTrigger: { trigger: ".kinetica .k-start", start: "top bottom", end: "bottom top", scrub: true } });
        kills.push(() => { tw.scrollTrigger?.kill(); tw.kill(); });
      });
      const tw = gsap.fromTo("[data-start-card]", { y: 120 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".kinetica .k-start", start: "top bottom", end: "bottom bottom", scrub: true } });
      kills.push(() => { tw.scrollTrigger?.kill(); tw.kill(); });
    }

    /* ---------- the frame loop ---------- */
    const total = MODULES.reduce((a, m) => a + m[2], 0);
    const keep = new Set(["Timer", "Animation", "Engine"]);
    const removable = MODULES.map((m, i) => [m, i] as const).filter(([m]) => !keep.has(m[0]));
    let introRing = RM ? 1 : 0, bodyOn = RM, t0 = performance.now(), lastV = -1, frozenT = 2.2;
    const footer = $(".k-footer");
    const frame = () => {
      const y = lenis ? lenis.scroll : scrollY;
      const v = y / H;
      const t = RM ? frozenT : (performance.now() - t0) / 1000;
      if (RM && Math.abs(v - lastV) < 1e-4) return;
      lastV = v;

      /* editor window */
      const edOn = v > 1.22 && v < 6.1;
      const ez = T.ez(v);
      let fr = { x: 0, y: 0, w: W, h: H };
      edWrap.style.visibility = edOn ? "visible" : "hidden";
      if (edOn) {
        const S = Math.max(W / vp0.w, H / vp0.h) * 1.03;
        const s = Math.exp(Math.log(S) * ez), k = (s - 1) / (S - 1 || 1);
        const cx0 = vp0.x + vp0.w / 2, cy0 = vp0.y + vp0.h / 2;
        const dx = (W / 2 - cx0) * k, dy = (H / 2 - cy0) * k;
        edWin.style.transformOrigin = `${cx0 - edWin.offsetLeft}px ${cy0 - edWin.offsetTop}px`;
        edWin.style.transform = `translate(${dx}px,${dy}px) scale(${s})`;
        fr = { x: cx0 + dx - vp0.w * s / 2, y: cy0 + dy - vp0.h * s / 2, w: vp0.w * s, h: vp0.h * s };
        const ms = Math.round(clamp((v - 2) / 3.3) * 2000);
        edTime.textContent = String(ms);
        edHead.style.left = `${2 + ms / 20.8}%`;
        // leader lines from the labels to the parts
        const la = T.labels(v);
        edVp.style.setProperty("--la", String(la));
        if (la > .3 !== labOn) { labOn = la > .3; if (labOn && !RM) labScr.forEach((s) => s.play()); }
        const anchors = [...EDITOR.leftParts, ...EDITOR.rightParts];
        lineEls().forEach((pl, i) => {
          const lp = labelPos[i]; if (!lp) return;
          const a = eng.project(anchors[i]);
          const ax = (a.x - fr.x) / s, ay = (a.y - fr.y) / s;
          const kx = lp.x + lp.side * 40;
          pl.setAttribute("points", `${lp.x},${lp.y} ${kx},${lp.y} ${ax},${ay}`);
          const len = 40 + Math.hypot(ax - kx, ay - lp.y);
          pl.style.strokeDasharray = `${len}`;
          pl.style.strokeDashoffset = `${len * (1 - clamp(la * 1.4 - i * .04))}`;
        });
      }
      tbText.style.opacity = String(T.tbText(v));
      tbText.style.transform = `translateY(${(1 - T.tbText(v)) * 20}px)`;
      const ta = T.tbAct(v);
      tbAct.style.opacity = String(ta); tbAct.style.transform = `translate(-50%, ${(1 - ta) * 40}px)`;
      tbAct.style.pointerEvents = ta > .5 ? "auto" : "none";

      /* paper (modular section) */
      const pa = T.paper(v);
      paperL.style.opacity = String(pa);
      R.classList.toggle("on-paper", pa > .5);

      /* engine */
      const mob = MOB;
      const norm = edOn ? fr.h : Math.min(H, W * (mob ? 1.15 : 1.25));
      let cx = T.cx(v), cy = T.cy(v), r = T.r(v);
      if (mob && !edOn) { cx = .5 + (cx - .5) * .35; if (v < .9) cy = .6; else if (v > 6.4 && v < 15.6) cy = .52; r *= v < .9 ? 1.02 : .96; }
      const ex = T.explode(v);
      eng.setPose({ cx: fr.x + fr.w * cx, cy: fr.y + fr.h * cy, r: norm * r, rx: T.rx(v) + (RM ? 0 : Math.sin(t * .5) * .02), ry: T.ry(v) + (RM ? 0 : Math.sin(t * .37) * .03), rz: T.rz(v), pivot: -1.25 });
      eng.setExplode(ex, SPLIT.map((s) => s[0]));
      eng.setShards(T.shards(v));
      const ln = T.line(v);
      eng.setLine(ln, edOn ? PAPER : PAPER);
      const hide = v > 21.4;
      canvas.style.visibility = hide ? "hidden" : "visible";
      eng.setBody(bodyOn);

      /* face */
      const d = clamp(v - 7 + (MOB ? .45 : 0), 0, 7.999), i = Math.floor(d), f = d - i;
      const sw = sm(clamp((f - .05) / .35));
      fs.t = t; fs.ring = introRing; fs.hero = T.hero(v); fs.inner = T.inner(v) * (bodyOn ? 1 : 0); fs.dim = T.dim(v);
      fs.demo = v < 7 ? 0 : Math.max(0, i - 1 + sw); fs.demoA = T.demoA(v);
      fs.lit = v < 7 ? 0 : i + sw; fs.heart = T.heart(v); fs.dots = Math.max(T.dots(v), bodyOn ? 0 : introRing);
      fs.scrollP = clamp((v - 8.95) / 1.25);
      if (!hide && ln < .5) { face.draw(fs); eng.faceDirty(); }

      /* modular: labels + bundle size */
      if (v > 15.8 && v < 19.5) {
        modLabels.forEach((el, k) => {
          const p = eng.project(SPLIT[k][0]);
          const a = clamp(ex * 3 - .3) * (1 - clamp((ex - 1.1) * 2));
          el.style.opacity = String(a * pa);
          el.style.transform = `translate(${p.x}px,${p.y}px)`;
        });
        const rem = clamp((v - 16.15) / 1.45) * removable.length;
        let size = total;
        removable.forEach(([m, idx], k) => { const g = clamp(rem - k); size -= m[2] * g; bars[idx].style.flexGrow = String(m[2] * (1 - g)); });
        bundle.textContent = size.toFixed(2);
      } else modLabels.forEach((el) => (el.style.opacity = "0"));

      /* sub-nav cards */
      let active = "";
      if (v > 6.95 && v < 15.2) active = FEATURES[clamp(Math.floor(v - 7 + .3), 0, 7)].id;
      else if (v > 15.95 && v < 19.35) active = "modules";
      else if (v >= 19.35) active = "sponsors";
      cards.forEach((c) => c.classList.toggle("is-on", c.dataset.card === active));
      const fTop = footer.offsetTop;
      subnav.classList.toggle("is-on", v > 6.45 && y + H < fTop + 40);
      ticks.set(y / Math.max(1, document.documentElement.scrollHeight - H));

      if (edOn) eng.render({ x: fr.x, y: fr.y, w: fr.w, h: fr.h, clear: mix(DARK, PAPER, T.vpPaper(v)) });
      else if (!hide) eng.render();
    };
    gsap.ticker.add(frame);
    kills.push(() => gsap.ticker.remove(frame));
    if (RM) { on("scroll", () => frame(), { passive: true }); }

    /* header hides on the way down, returns on the way up */
    let lastY = 0;
    on("scroll", () => {
      const y = scrollY;
      if (Math.abs(y - lastY) < 6) return;
      R.classList.toggle("hide-header", y > lastY && y > H * .3 && !R.classList.contains("menu-open"));
      lastY = y;
    }, { passive: true });

    let rz = 0;
    on("resize", () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { measure(); lastV = -1; ScrollTrigger.refresh(); }); });

    /* ---------- intro: ring draws in, dot grid, then the lens and the copy ---------- */
    const parts = { h: $$(".k-h1 .ln > span"), p: $("[data-hero-p]"), a: $$("[data-hero-a]"), hd: $("[data-header]") };
    if (RM || params.get("intro") === "0") {
      introRing = 1; bodyOn = true; R.classList.add("is-ready");
    } else {
      lock(true); scrollTo(0, 0);
      gsap.set(parts.h, { yPercent: 105 }); gsap.set([parts.p, ...parts.a, parts.hd], { opacity: 0 });
      const st = { ring: 0 };
      const tl = gsap.timeline({ delay: .35 });
      tl.to(st, { ring: 1, duration: 1.5, ease: "power2.inOut", onUpdate: () => { introRing = st.ring; } })
        .add(() => { bodyOn = true; R.classList.add("is-ready"); }, "+=.15")
        .fromTo(canvas, { scale: .96 }, { scale: 1, duration: 1.1, ease: "expo.out" }, "<")
        .to(parts.hd, { opacity: 1, duration: .6, ease: "power2.out" }, "<")
        .to(parts.h, { yPercent: 0, duration: 1, ease: "expo.out", stagger: .08 }, "<")
        .to(parts.p, { opacity: 1, duration: .8, ease: "power2.out" }, "<.25")
        .to(parts.a, { opacity: 1, duration: .8, ease: "power2.out", stagger: .1 }, "<.1")
        .add(() => lock(false), "<");
      kills.push(() => tl.kill());
    }

    /* ---------- clicks: copy, scroll-to, search, menu, newsletter ---------- */
    const menu = $("[data-menu]"), search = $("[data-search]"), sInput = $<HTMLInputElement>("[data-search-input]");
    const openSearch = (o: boolean) => { search.classList.toggle("is-open", o); search.setAttribute("aria-hidden", String(!o)); lock(o); if (o) setTimeout(() => sInput.focus(), 50); };
    const openMenu = (o: boolean) => { R.classList.toggle("menu-open", o); menu.setAttribute("aria-hidden", String(!o)); $("[data-menu-toggle]").setAttribute("aria-expanded", String(o)); lock(o); };
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const cp = el.closest<HTMLElement>("[data-copy]");
      if (cp) { navigator.clipboard?.writeText(cp.dataset.copy!).catch(() => {}); cp.classList.add("is-copied"); setTimeout(() => cp.classList.remove("is-copied"), 1400); return; }
      const g = el.closest<HTMLElement>("[data-goto]");
      if (g) { goY((g.dataset.goto === "toolbox" ? 2.5 : 7.5) * H); return; }
      if (el.closest("[data-search-open]")) { if (R.classList.contains("menu-open")) openMenu(false); openSearch(true); return; }
      if (el.closest("[data-search-close]") || el === search) { openSearch(false); return; }
      const fb = el.closest<HTMLElement>("[data-filter]");
      if (fb) {
        $$("[data-filter]").forEach((b) => b.classList.toggle("is-active", b === fb));
        $$("[data-search-results] a").forEach((a) => (a.style.display = fb.dataset.filter === "All" || a.dataset.crumb === fb.dataset.filter ? "" : "none"));
        return;
      }
      if (el.closest("[data-menu-toggle]")) { openMenu(!R.classList.contains("menu-open")); return; }
      if (el.closest("[data-menu-link]")) openMenu(false);
      const a = el.closest<HTMLAnchorElement>('a[href^="#"]');
      if (a && a.hash.length > 1) {
        const tEl = document.getElementById(a.hash.slice(1));
        if (tEl) { e.preventDefault(); goY(a.hash === "#features" ? 7.5 * H : tEl.offsetTop); }
      }
    };
    R.addEventListener("click", onClick); kills.push(() => R.removeEventListener("click", onClick));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(!search.classList.contains("is-open")); }
      if (e.key === "Escape") { openSearch(false); openMenu(false); }
    };
    on("keydown", onKey);
    const filterInput = () => { const q = sInput.value.toLowerCase(); $$("[data-search-results] a").forEach((a) => (a.style.display = !q || a.textContent!.toLowerCase().includes(q) ? "" : "none")); };
    sInput.addEventListener("input", filterInput); kills.push(() => sInput.removeEventListener("input", filterInput));
    const news = $<HTMLFormElement>("[data-news]");
    const onNews = (e: Event) => { e.preventDefault(); news.classList.add("is-sent"); const b = news.querySelector("button")!; b.textContent = "Subscribed"; };
    news.addEventListener("submit", onNews); kills.push(() => news.removeEventListener("submit", onNews));

    ScrollTrigger.refresh();
    return () => { kills.forEach((k) => k()); ScrollTrigger.getAll().forEach((s) => s.kill()); };
  }, []);

  return (
    <div className="kinetica" ref={root}>
      <div className="k-paper" data-paper aria-hidden="true" />
      <canvas className="k-stage" data-stage aria-hidden="true" />
      <Editor />
      <ModLabels />
      <Header />
      <main className="k-main">
        <Hero />
        <Toolbox />
        <Features />
        <Modules />
        <Sponsors />
        <GetStarted />
        <Footer />
      </main>
      <ToolboxActions />
      <SubNav />
      <MobileMenu />
      <SearchModal />
    </div>
  );
}
