"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { makeDriftGallery, type DriftGallery, type DriftItem } from "@/lib/patterns/drift-gallery";
import { scrollSteps } from "@/lib/patterns/scroll-steps";
import { makeChapterDots } from "@/lib/patterns/chapter-dots";
import { ART, CH1_STEPS, CHAPTERS, IMG, type ArtKey } from "./content";
import { Chrome, Intro, Main } from "./Sections";
import { makeViz } from "./viz";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const io = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* the field: near works are framed and clickable, the rest drift far back as pale ghosts */
const NEAR: ArtKey[] = ["hare", "milkmaid", "pearl", "wave", "swing", "cezanne", "ruysch", "goldfinch", "temeraire", "rembrandt", "hokusai2", "peeters", "dancers", "ermine", "haystacks", "whistler"];
const FAR: ArtKey[] = ["hunters", "arnolfini", "ambassadors", "cypresses", "wanderer", "haywain", "blueboy", "grandejatte", "nightwatch", "degasabs", "bierstadt", "chardin", "leyster", "sargent", "ruisdael", "labille", "kauffman", "feature", "hals", "wave", "milkmaid", "swing", "pearl", "cezanne"];
const FRAMED = new Set<ArtKey>(["milkmaid", "rembrandt", "swing", "ruysch", "temeraire", "whistler", "ermine"]);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const SKIP = params.has("skip");
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { addEventListener(e, f, o); kills.push(() => removeEventListener(e, f, o)); };
    let alive = true;
    kills.push(() => { alive = false; });
    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    let W = innerWidth, H = innerHeight;
    const setVh = () => R.style.setProperty("--vh", `${H / 100}px`);
    setVh();
    const mobile = () => W <= 900;

    /* ---------- chrome: menu, panels, dots, card ---------- */
    const logo = $("[data-logo]"), menu = $("[data-menu]"), panels = $("[data-panels]"), dotsWrap = $("[data-dots-wrap]");
    const hint = $("[data-hint]"), card = $("[data-card]");
    if (!FINE) hint.querySelector("span")!.textContent = "Tap on an artwork to learn more.";
    let lenis: Lenis | null = null;
    const secs = $$("[data-sec]");
    const hero = $("[data-hero]");
    const chStarts = () => [hero, $("#ch2"), $("#ch3")].map((e) => e.getBoundingClientRect().top + scrollY);
    const goChapter = (i: number) => {
      const y = i === 0 ? $("#ch1").getBoundingClientRect().top + scrollY : chStarts()[i];
      if (lenis) lenis.scrollTo(y, { duration: 2.2 }); else scrollTo({ top: y, behavior: RM ? "auto" : "smooth" });
    };
    const dots = makeChapterDots($("[data-dots]"), CHAPTERS.length, { long: mobile() ? 18 : 24, dot: mobile() ? 3 : 4, faint: "rgba(128,128,128,.35)", labels: CHAPTERS.map((c) => c.title), onPick: goChapter });
    const chBars = $$("[data-chbar]");
    const setPanels = (open: boolean) => {
      panels.classList.toggle("is-open", open);
      panels.setAttribute("aria-hidden", String(!open));
      menu.setAttribute("aria-expanded", String(open));
      gsap.to([menu, dotsWrap], { autoAlpha: open ? 0 : 1, duration: 0.3 });
    };
    menu.addEventListener("click", () => setPanels(true));
    $$("[data-close]").forEach((b) => b.addEventListener("click", () => setPanels(false)));
    $$("[data-goto]").forEach((b) => b.addEventListener("click", () => { setPanels(false); goChapter(+b.dataset.goto!); }));
    on("keydown", (e) => { if (e.key === "Escape") { setPanels(false); card.classList.remove("is-on"); } });
    $("[data-card-x]").addEventListener("click", () => card.classList.remove("is-on"));
    $("[data-scrolldown]").addEventListener("click", (e) => { e.preventDefault(); goChapter(0); });

    // rotating word in the closing statement
    const rw = $$("[data-rot-w]");
    let ri = 0;
    const rotId = window.setInterval(() => {
      const a = rw[ri]; ri = (ri + 1) % rw.length; const b = rw[ri];
      a.classList.remove("is-on"); a.classList.add("is-out");
      b.classList.remove("is-out"); b.classList.add("is-on");
      window.setTimeout(() => a.classList.remove("is-out"), 750);
    }, 2200);
    kills.push(() => clearInterval(rotId));

    /* ---------- reduced motion: static readable page ---------- */
    if (RM) {
      R.classList.add("is-static");
      dots.set(0, 0);
      return () => kills.forEach((k) => k());
    }

    /* ---------- smooth scroll on fine pointers ---------- */
    if (FINE) {
      lenis = new Lenis({ duration: 1.2, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(raf); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { document.documentElement.style.overflow = v ? "hidden" : ""; if (lenis) (v ? lenis.stop() : lenis.start()); };
    kills.push(() => { document.documentElement.style.overflow = ""; });

    /* ---------- WebGL field + sculpture + sprite view ---------- */
    const canvas = $<HTMLCanvasElement>("[data-gl]");
    let g: DriftGallery | null = null;
    let viz: ReturnType<typeof makeViz> | null = null;
    let bust: THREE.Group | null = null;
    const bustMats: THREE.MeshStandardMaterial[] = [];
    const items: DriftItem[] = [
      ...NEAR.map((k) => ({ src: IMG(k), w: ART[k].w, h: ART[k].h, near: true, framed: FRAMED.has(k), meta: { key: k } })),
      ...FAR.map((k) => ({ src: IMG(k), w: ART[k].w, h: ART[k].h, near: false, meta: { key: k } })),
    ];
    try {
      g = makeDriftGallery({
        canvas, items, dprCap: 1.5, follow: 0.7, column: mobile() ? 4.2 : 3.2, clearCentre: mobile() ? 0.3 : 0.4, vertical: mobile(),
        frameColor: "#3a2a1c", seed: 5,
        onFrame: (dt) => {
          viz?.tick(dt);
          if (bust && g) {
            bust.rotation.y += dt * 0.25;
            bustMats.forEach((m) => (m.opacity = g!.alpha));
          }
        },
      });
      g.setIntro(SKIP ? 2 : 0);
      g.setAlpha(SKIP ? 1 : 0);
      viz = makeViz(g.scene, g.camera, "/halvorsen/atlas.jpg");
      const s = g.size;
      viz.resize(s.W, s.H, s.dist, Math.min(devicePixelRatio || 1, 1.5));
      // lights for the bust only (planes are unlit)
      g.scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8580, 2.2));
      const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(400, 600, 900); g.scene.add(key);
      new GLTFLoader().load("/halvorsen/bust/bust.gltf", (gltf) => {
        if (!alive || !g) return;
        const grp = new THREE.Group();
        const m = gltf.scene;
        m.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (mesh.isMesh) {
            const old = mesh.material as THREE.MeshStandardMaterial;
            const mat = new THREE.MeshStandardMaterial({ map: old.map, roughness: 0.7, metalness: 0, transparent: true, color: 0xf4f1ec });
            bustMats.push(mat);
            mesh.material = mat;
          }
        });
        m.position.set(-0.013, -0.23, -0.005);
        grp.add(m);
        const sc = (mobile() ? 300 : 520);
        grp.scale.setScalar(sc);
        bust = grp;
        g.register(grp, mobile() ? { x: W * 0.22, y: -H * 0.62, z: -60 } : { x: -W * 0.33, y: -H * 0.7, z: -80 });
      });
    } catch {
      R.classList.add("no-gl");
      g = null;
    }
    kills.push(() => { viz?.dispose(); g?.dispose(); });

    /* ---------- layout measurements ---------- */
    type Sec = { el: HTMLElement; id: string; top: number; h: number; bg: string };
    let S: Record<string, Sec> = {};
    const measure = () => {
      S = {};
      secs.forEach((el) => {
        const r = el.getBoundingClientRect();
        S[el.dataset.sec!] = { el, id: el.dataset.sec!, top: r.top + scrollY, h: el.offsetHeight, bg: el.dataset.bg || "#ffffff" };
      });
    };
    const prog = (id: string) => { const s = S[id]; return s ? clamp((scrollY - s.top) / Math.max(1, s.h - H)) : 0; };

    /* chapter 1 */
    const featBox = $("[data-feat-box]"), featImg = $("[data-feat-img]"), featCap = $("[data-feat-cap]");
    const setCh1 = scrollSteps($$("[data-step]", $("[data-ch1-steps]")), { fade: 0.13 });
    const setZ = scrollSteps($$("[data-zstep]"), { fade: 0.14, holdEnds: false });
    const tlLine = $("[data-tl-line]"), tlYear = $("[data-tl-year]"), tl = $("[data-tl]"), ledger = $("[data-ledger]"), dark = $("[data-dark]");
    const featAspect = ART.feature.w / ART.feature.h;
    const featRect = () => {
      const w = mobile() ? W - 64 : Math.min(W * 0.33, H * 0.55 * featAspect);
      const h = w / featAspect;
      return { x: (W - w) / 2, y: mobile() ? H * 0.17 : H * 0.09, w, h };
    };
    const box = (el: HTMLElement, r: { x: number; y: number; w: number; h: number }) => {
      el.style.left = `${r.x}px`; el.style.top = `${r.y}px`; el.style.width = `${r.w}px`; el.style.height = `${r.h}px`;
    };
    const mixRect = (a: { x: number; y: number; w: number; h: number }, b: typeof a, t: number) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });
    const full = () => ({ x: 0, y: 0, w: W, h: H });

    /* chapter 2 */
    const c2i = scrollSteps($$("[data-step]", $("[data-c2i-stage]")), { fade: 0.18, lead: 0.4, tail: 0.4, holdEnds: false });
    const pairs = $$("[data-sec^='pair']").map((sec) => ({
      id: sec.dataset.sec!,
      text: sec.querySelector<HTMLElement>("[data-pair-text]"),
      steps: sec.querySelector("[data-pair-texts]") ? scrollSteps($$("[data-step]", sec.querySelector<HTMLElement>("[data-pair-texts]")!), { fade: 0.18, holdEnds: false, lead: 0.3 }) : null,
      col: sec.querySelector<HTMLElement>("[data-pair-col]")!,
      a: sec.querySelector<HTMLElement>("[data-name-a]")!,
      b: sec.querySelector<HTMLElement>("[data-name-b]")!,
    }));
    const dlText = $("[data-dl-text]"), trio = $$("[data-trio-i]"), dpair = $("[data-dpair]");
    const owPainter = $("[data-ow-painter]"), owNames = $$("[data-ow-n]"), owBox = $("[data-ow-box]"), owCap = $("[data-ow-cap]"), owLast = $("[data-ow-last]");
    const owSeized = $("[data-ow-seized]"), owAfter = $("[data-ow-after]");
    const owAspect = ART.ruisdael.w / ART.ruisdael.h;
    const owRect = () => { const w = mobile() ? W - 40 : Math.min(W * 0.27, H * 0.5 * owAspect); const h = w / owAspect; return { x: (W - w) / 2, y: H * 0.5 - h / 2 + H * 0.02, w, h }; };

    /* chapter 3 */
    const ringL = $$("[data-ring-l]"), museums = $("[data-museums]");
    const ringSteps = scrollSteps($$("[data-step]", $("[data-ring-texts]")), { fade: 0.15, holdEnds: false, lead: 0.3 });
    const sphereSteps = scrollSteps($$("[data-step]", $("[data-sphere-texts]")), { fade: 0.15, holdEnds: false, lead: 0.4 });
    const squares = $("[data-squares]"), outroT = $("[data-outro]"), worldT = $("[data-world]");
    const placeLabels = () => {
      if (!viz) return;
      const { cx, cy, r } = viz.ring;
      ringL.forEach((l, i) => {
        const a = viz!.unitAngle(i), k = mobile() ? 1.42 : 1.34;
        l.style.left = `${cx + Math.cos(a) * r * k * (mobile() ? 0.95 : 1.12)}px`;
        l.style.top = `${cy + Math.sin(a) * r * k}px`;
      });
    };

    /* ---------- logo states ---------- */
    let logoState = "";
    const setLogo = (st: "center" | "top" | "left", d = 0.9) => {
      if (st === logoState) return;
      logoState = st;
      const lw = logo.offsetWidth, lh = logo.offsetHeight;
      const big = mobile() ? 1 : 1.33;
      const t = st === "center" ? { x: (W - lw) / 2, y: (H - lh) / 2, scale: big }
        : st === "top" ? { x: (W - lw) / 2, y: mobile() ? 12 : 22, scale: big }
        : { x: mobile() ? (W - lw) / 2 : 12, y: mobile() ? 12 : 10, scale: 1 };
      gsap.to(logo, { ...t, duration: d, ease: "power3.inOut", overwrite: true });
    };
    logo.style.transform = "none";
    gsap.set(logo, { x: (W - logo.offsetWidth) / 2, y: (H - logo.offsetHeight) / 2, scale: mobile() ? 1 : 1.33 });
    logoState = "center";

    /* ---------- the one scroll render ---------- */
    let introDone = SKIP || !g;
    let fieldTarget = 1, fieldA = SKIP ? 1 : 0, cur = "", darkOn = false, hintOn = false;
    const bgc = $("[data-bgc]");
    const render = () => {
      const y = scrollY;
      const mid = y + H * 0.5;
      // current section by viewport centre
      let now = "hero";
      for (const id in S) { const s = S[id]; if (mid >= s.top && mid < s.top + s.h) now = id; }
      if (now !== cur) { cur = now; bgc.style.backgroundColor = S[now]?.bg ?? "#fff"; }

      // chapter dots + panel bars
      const st = chStarts(), end = (S.final?.top ?? document.documentElement.scrollHeight) + H * 0.5;
      const bounds = [0, st[1], st[2], end];
      let ci = 0; for (let i = 0; i < 3; i++) if (mid >= bounds[i]) ci = i;
      const cp = clamp((mid - bounds[ci]) / (bounds[ci + 1] - bounds[ci]));
      dots.set(ci, cp);
      chBars.forEach((b, i) => (b.style.width = `${(i < ci ? 1 : i === ci ? cp : 0) * 100}%`));

      if (introDone) setLogo(y > 40 ? "left" : "top", 0.8);

      // ---- chapter 1 ----
      const p1 = prog("ch1");
      const sp = seg(p1, 0, 0.56);
      const act = setCh1(sp);
      const rest = featRect();
      tlYear.textContent = CH1_STEPS[Math.max(0, act)].year;
      const tw = tl.offsetWidth - tlYear.offsetWidth - 20;
      tlLine.style.width = `${16 + sp * (tw - 60)}px`;
      const zin = io(seg(p1, 0.57, 0.64)), zout = io(seg(p1, 0.95, 1));
      let r = mixRect(rest, full(), zin);
      if (zout > 0) { const small = { x: W * 0.3, y: H * 0.18, w: W * 0.4, h: (W * 0.4) / featAspect }; r = mixRect(full(), small, zout); }
      box(featBox, r);
      featBox.style.opacity = String(1 - seg(p1, 0.975, 1));
      featBox.style.setProperty("--shade", String(seg(p1, 0.6, 0.66) * (1 - seg(p1, 0.94, 0.96))));
      featImg.style.transform = `translate(-50%,-50%) scale(${1 + 0.12 * seg(p1, 0.8, 0.95)})`;
      const capA = 1 - seg(p1, 0.55, 0.585);
      featCap.style.top = `${rest.y + rest.h + 18}px`;
      featCap.style.opacity = String(capA);
      tl.style.opacity = String(capA);
      $("[data-ch1-steps]").style.opacity = String(capA);
      const lin = io(seg(p1, 0.64, 0.68)), lout = io(seg(p1, 0.78, 0.81));
      ledger.style.visibility = lin > 0 && lout < 1 ? "visible" : "hidden";
      ledger.style.transform = `translate3d(0, ${(1 - lin) * 110 + lout * 115}%, 0)`;
      ledger.classList.toggle("dim", p1 > 0.7);
      setZ(seg(p1, 0.64, 0.95));
      dark.style.visibility = p1 > 0.6 && p1 < 0.96 ? "visible" : "hidden";

      // ---- world title ----
      const pw = prog("world");
      worldT.style.opacity = String(seg(pw, 0.05, 0.3) - seg(pw, 0.75, 0.95));
      worldT.style.transform = `translate3d(0, ${(1 - seg(pw, 0, 0.3)) * 30 - seg(pw, 0.75, 1) * 30}px, 0)`;

      // ---- chapter 2 ----
      c2i(prog("c2i"));
      pairs.forEach((pp) => {
        const p = prog(pp.id);
        if (pp.text) {
          const a = seg(p, 0.02, 0.08) - seg(p, 0.22, 0.29);
          pp.text.style.opacity = String(a); pp.text.style.visibility = a > 0 ? "visible" : "hidden";
          pp.text.style.transform = `translate3d(0, ${(1 - seg(p, 0.02, 0.08)) * 24 - seg(p, 0.22, 0.29) * 24}px, 0)`;
        }
        if (pp.steps) pp.steps(seg(p, 0, 0.3));
        const colH = pp.col.offsetHeight;
        const y0 = H * 1.02, y1 = H * (mobile() ? 0.08 : 0.03), y2 = -(colH - H * 0.97);
        const yy = p < 0.45 ? lerp(y0, y1, io(seg(p, 0.27, 0.45))) : lerp(y1, y2, io(seg(p, 0.45, 0.92)));
        pp.col.style.transform = `translate3d(0, ${yy}px, 0)`;
        const k = io(seg(p, 0.45, 0.92));
        pp.a.style.transformOrigin = "50% 100%"; pp.b.style.transformOrigin = "50% 0%";
        pp.a.style.transform = `scale(${lerp(1, 0.3, k)})`;
        pp.b.style.transform = `scale(${lerp(0.3, 1, k)})`;
      });

      // dealers
      const pd = prog("dealers");
      const ta = seg(pd, 0.02, 0.08) - seg(pd, 0.17, 0.23);
      dlText.style.opacity = String(ta); dlText.style.visibility = ta > 0 ? "visible" : "hidden";
      const tin = io(seg(pd, 0.2, 0.38)), conv = io(seg(pd, 0.4, 0.56)), tfade = seg(pd, 0.58, 0.64);
      const offs = mobile() ? [[-0.3, -0.16], [0, 0], [0.3, 0.12]] : [[-0.2, -0.14], [0, 0.02], [0.19, 0.06]];
      trio.forEach((im, i) => {
        const [ox, oy] = offs[i];
        const f = 1 - conv * 0.55;
        im.style.transform = `translate(-50%,-50%) translate3d(${ox * W * f}px, ${oy * H * f + (1 - tin) * H * (0.75 + i * 0.12)}px, 0)`;
        im.style.opacity = String((1 - tfade) * (i === 1 ? 1 : 1 - conv * 0.3));
      });
      const dp = io(seg(pd, 0.62, 0.72));
      dpair.style.opacity = String(dp);
      dpair.style.transform = `translate(-50%, -50%) translate3d(0, ${(1 - dp) * 40}px, 0)`;

      // owners
      const po = prog("owners");
      const orest = owRect();
      const oin = io(seg(po, 0, 0.08)), ozoom = io(seg(po, 0.76, 0.84));
      const or = mixRect({ ...orest, y: orest.y + (1 - oin) * H * 0.7 }, full(), ozoom);
      box(owBox, or);
      owCap.style.top = `${or.y + or.h + 12}px`;
      owCap.style.opacity = String(1 - seg(po, 0.74, 0.78));
      owPainter.style.opacity = String(oin * (1 - seg(po, 0.16, 0.26)));
      owPainter.style.transform = `translate3d(0, ${-seg(po, 0.1, 0.28) * H * 0.3}px, 0) scale(${1 - 0.5 * seg(po, 0.1, 0.28)})`;
      owNames.forEach((n, i) => {
        const s0 = 0.1 + i * 0.055, t = seg(po, s0, s0 + 0.2);
        n.style.transform = `translate3d(0, ${lerp(H * 1.05, -H * 0.12, t)}px, 0)`;
        n.style.opacity = t > 0 && t < 1 ? "1" : "0";
      });
      const lt = io(seg(po, 0.5, 0.6));
      owLast.style.transform = `translate3d(0, ${lerp(H * 1.05, H * (mobile() ? 0.8 : 0.74), lt) - seg(po, 0.62, 0.7) * H * 0.2}px, 0)`;
      owLast.style.opacity = String(lt > 0 ? 1 - seg(po, 0.63, 0.68) : 0);
      owSeized.style.opacity = String(seg(po, 0.66, 0.7) - seg(po, 0.74, 0.77));
      owAfter.style.opacity = String(seg(po, 0.85, 0.9));
      owBox.style.setProperty("--shade", String(seg(po, 0.82, 0.88)));

      // ---- chapter 3 ----
      const pr = prog("ring"), ps = prog("sphere"), pu = prog("outro");
      const tr = ringSteps(seg(pr, 0.02, 1));
      const tpos = seg(pr, 0.02, 1) * 6.3 - 0.3;
      if (viz) {
        const v = viz.state;
        const ringIn = seg(pr, 0, 0.07);
        const dense = clamp((tpos - 3) * 1.4);
        const mus = clamp((tpos - 4) * 3);
        v.dense = io(dense) * (1 - seg(ps, 0, 0.15));
        v.ball = io(seg(ps, 0, 0.18));
        v.fade = mus * (1 - v.ball);
        v.x = mobile() ? 0 : 0.05 - 0.13 * mus * (1 - v.ball) + 0.12 * v.ball;
        v.alpha = cur === "ring" || cur === "sphere" ? Math.max(ringIn, v.ball) * (1 - (mobile() ? 0.8 : 0.45) * mus * (1 - v.ball)) : cur === "outro" ? 1 - seg(pu, 0, 0.12) : cur === "owners" ? 0 : ringIn;
        if (mobile()) v.x = 0;
        const la = ringIn * (1 - clamp((tpos - 3) * 2.5));
        ringL.forEach((l) => (l.style.opacity = String(la)));
        museums.style.opacity = String(mus * (1 - seg(pr, 0.97, 1)));
        placeLabels();
      }
      void tr;
      squares.style.opacity = String(seg(ps, 0, 0.12) * (1 - seg(pu, 0, 0.2)));
      sphereSteps(seg(ps, 0.1, 1));
      outroT.style.opacity = String(seg(pu, 0.2, 0.36) - seg(pu, 0.82, 0.97));

      // ---- field visibility + dark chrome ----
      const zoomDark = (cur === "ch1" && p1 > 0.6 && p1 < 0.955) || (cur === "owners" && po > 0.8);
      if (zoomDark !== darkOn) { darkOn = zoomDark; R.classList.toggle("on-dark", darkOn); }
      fieldTarget = cur === "hero" || cur === "world" || cur === "c2i" ? 1
        : cur === "ch1" ? (p1 < 0.6 || p1 > 0.955 ? 1 : 0)
        : cur === "outro" ? (pu > 0.08 ? 1 : 0) : 0;
      const wantHint = introDone && fieldTarget === 1 && (cur === "hero" || cur === "ch1") && !card.classList.contains("is-on") && !touched;
      if (wantHint !== hintOn) { hintOn = wantHint; hint.classList.toggle("is-on", hintOn); }
    };

    /* ---------- tick: smooth field alpha, scroll into the field ---------- */
    let touched = false;
    const tick = () => {
      if (!g) return;
      if (introDone) {
        fieldA += (fieldTarget - fieldA) * 0.07;
        if (Math.abs(fieldA - fieldTarget) < 0.002) fieldA = fieldTarget;
        g.setAlpha(fieldA);
      }
      g.setScroll(scrollY);
    };
    gsap.ticker.add(tick);
    kills.push(() => gsap.ticker.remove(tick));

    const onScroll = () => render();
    on("scroll", onScroll, { passive: true });

    /* ---------- picking (hover + click a floating work) ---------- */
    const show = (k: ArtKey) => {
      const a = ART[k];
      $<HTMLImageElement>("[data-card-img]").src = IMG(k);
      $("[data-card-t]").textContent = a.title;
      $("[data-card-a]").textContent = `${a.artist}, ${a.date}`;
      $("[data-card-c]").innerHTML = `${a.where}. <a href="${a.source}" target="_blank" rel="noreferrer">Public domain</a>, via Wikimedia Commons.`;
      card.classList.add("is-on");
      touched = true; render();
    };
    let hovering = false;
    on("pointermove", (e) => {
      if (!g || !FINE || !introDone) return;
      const it = (e.target as HTMLElement).closest("a,button,[data-card],[data-panels]") ? null : g.pick(e.clientX, e.clientY);
      g.hover(it);
      const hv = !!it;
      if (hv !== hovering) { hovering = hv; R.style.cursor = hv ? "pointer" : ""; }
    }, { passive: true });
    on("click", (e) => {
      if (!g || !introDone) return;
      if ((e.target as HTMLElement).closest("a,button,[data-card],[data-panels]")) return;
      const it = g.pick(e.clientX, e.clientY);
      if (it?.meta?.key) show(it.meta.key as ArtKey);
      else card.classList.remove("is-on");
    });

    /* ---------- resize ---------- */
    let lastW = W;
    const refresh = () => {
      W = innerWidth;
      if (W !== lastW || FINE) { H = innerHeight; setVh(); }
      lastW = W;
      g?.resize();
      if (g && viz) { const s = g.size; viz.resize(s.W, s.H, s.dist, Math.min(devicePixelRatio || 1, 1.5)); }
      measure();
      const ls = logoState; logoState = ""; setLogo((ls || "top") as "top", 0);
      render();
    };
    on("resize", refresh);
    measure();
    render();
    document.fonts?.ready.then(() => { if (alive) { measure(); render(); } });

    /* ---------- intro ---------- */
    const words = [$("[data-intro-a]"), $("[data-intro-b]")];
    const heroIn = $$(":scope > *", $("[data-hero-in]"));
    if (introDone) {
      gsap.set([logo, menu, dotsWrap], { opacity: 1 });
      setLogo("top", 0);
      gsap.set(heroIn, { opacity: 1 });
      render();
    } else {
      lock(true);
      gsap.set(heroIn, { opacity: 0, y: 30 });
      const st = { flow: 0 }, fa = { v: 0 }, wv = { v: 0 };
      const flowTick = () => { st.flow += 0.0016; g?.setFlow(st.flow); };
      gsap.ticker.add(flowTick);
      kills.push(() => gsap.ticker.remove(flowTick));
      const tl = gsap.timeline({ delay: 0.2 });
      tl.to(logo, { opacity: 1, duration: 0.8, ease: "power2.out" })
        .add(() => setLogo("top", 0.9), 1.4)
        .to([menu, dotsWrap], { opacity: 1, duration: 0.6 }, 1.9)
        .to(words, { opacity: 1, duration: 0.9, ease: "power2.out" }, 1.8)
        .to(fa, { v: 1, duration: 0.9, onUpdate: () => g?.setAlpha(fa.v) }, 1.7)
        .to(words, { opacity: 0, duration: 0.5, ease: "power2.in" }, 4.1)
        .to(wv, { v: 1, duration: 1.2, ease: "power2.inOut", onUpdate: () => g?.setIntro(wv.v) }, 4.1)
        .to(wv, { v: 2, duration: 1.9, ease: "power3.out", onUpdate: () => g?.setIntro(wv.v) }, 5.25)
        .to(heroIn, { opacity: 1, y: 0, duration: 1.1, stagger: 0.09, ease: "power3.out" }, 5.6)
        .add(() => { introDone = true; fieldA = 1; lock(false); render(); }, 6.2)
        .add(() => gsap.ticker.remove(flowTick), 7.2);
      kills.push(() => tl.kill());
    }

    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="halvorsen" ref={root}>
      <div className="hv-bgc" data-bgc aria-hidden="true" />
      <canvas className="hv-gl" data-gl aria-hidden="true" />
      <Intro />
      <Chrome />
      <Main />
    </div>
  );
}
