"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { makeCanStage, type CanStage } from "@/lib/patterns/can-stage";
import { portholeReveal } from "@/lib/patterns/porthole-reveal";
import { fillLoader } from "@/lib/patterns/fill-loader";
import { ringCursor } from "@/lib/patterns/ring-cursor";
import { pinSteps } from "@/lib/patterns/pin-steps";
import { skewMarquee } from "@/lib/patterns/skew-marquee";
import { FLAVORS, ACTIVES, TOTAL_MG, PILLS, STORY, PRESS, STOCKISTS, SOON, leadFirst } from "./content";
import { paintLabel, loadFonts, type Fonts } from "./label";
import Botany from "./Botany";

const fmt = (n: number) => n.toLocaleString("en-US");
const DIR = [1, -1, 1];
const NAV = [["Flavours", "#ll-flavors"], ["Inside", "#ll-inside"], ["Story", "#ll-story"], ["Stockists", "#ll-stockists"]];

function Bloom({ color, size, strong }: { color: string; size: string; strong?: boolean }) {
  const bg = strong
    ? `radial-gradient(circle, ${color} 0%, ${color}ee 18%, ${color}b3 35%, ${color}66 55%, ${color}26 75%, ${color}00 92%)`
    : `radial-gradient(circle, ${color} 0%, ${color}cc 20%, ${color}66 45%, ${color}1f 65%, ${color}00 80%)`;
  return <div className="ll-bloom" aria-hidden="true" style={{ width: size, height: size, background: bg, opacity: strong ? 0.92 : 0.85, filter: `blur(${strong ? 2 : 6}px)` }} />;
}
const Eyebrow = ({ n, sep = "/", children, cls = "" }: { n: string; sep?: string; children: string; cls?: string }) => (
  <div className={`ll-eyebrow ${cls}`}><span className="ll-eyebrow__n">{n}</span><span className="ll-eyebrow__sep">{sep}</span>{children}</div>
);
const Mark = ({ size = 22 }: { size?: number }) => (
  <span className="ll-mark" style={{ fontSize: size }}><span>LULL</span><span className="ll-mark__dot" /></span>
);

export default function Site({ fonts }: { fonts: Fonts }) {
  const R = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const stages = useRef<{ hero?: CanStage; fl?: CanStage; ins?: CanStage }>({});
  const pins = useRef<{ fl?: ReturnType<typeof pinSteps>; ins?: ReturnType<typeof pinSteps>; story?: ReturnType<typeof pinSteps> }>({});
  const insRot = useRef(0);
  const [mobile, setMobile] = useState(false);
  const [fi, setFi] = useState(0); const [fShown, setFShown] = useState(0);
  const [ii, setIi] = useState(0); const [iShown, setIShown] = useState(0);
  const [si, setSi] = useState(0); const [sShown, setSShown] = useState(0);
  const [msi, setMsi] = useState(0); const [msShown, setMsShown] = useState(0);
  const [mfi, setMfi] = useState(0); const [mii, setMii] = useState(0);
  const [snaps, setSnaps] = useState<string[]>([]);
  const [nav, setNav] = useState({ hidden: true, solid: false });
  const [menu, setMenu] = useState(false);
  const [cart, setCart] = useState(0); const [drawer, setDrawer] = useState(false); const [checkout, setCheckout] = useState(false);
  const [packs, setPacks] = useState([0, 0, 0]);
  const [openCity, setOpenCity] = useState(0);
  const [hoverCity, setHoverCity] = useState<number | null>(null);
  const [overList, setOverList] = useState(false);
  const [mail, setMail] = useState(""); const [mailMsg, setMailMsg] = useState("");
  const [spun, setSpun] = useState(false);

  const q = <T extends Element = HTMLElement>(s: string) => R.current!.querySelector<T>(s);
  const qa = <T extends Element = HTMLElement>(s: string) => Array.from(R.current!.querySelectorAll<T>(s));
  const go = (sel: string) => (e: React.MouseEvent) => {
    e.preventDefault(); setMenu(false);
    const t = sel === "#top" ? 0 : (document.querySelector(sel) as HTMLElement | null);
    if (lenisRef.current) lenisRef.current.scrollTo(t === 0 ? 0 : (t as HTMLElement), { duration: 1.2 });
    else if (t === 0) scrollTo({ top: 0, behavior: "smooth" }); else (t as HTMLElement)?.scrollIntoView({ behavior: "smooth" });
  };

  /* ---------------- mount: lenis, loader, stages, pins, reveals ---------------- */
  useEffect(() => {
    const root = R.current!;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mob = matchMedia("(max-width: 767px)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    setMobile(mob);
    root.dataset.mode = mob ? "mob" : "desk";
    if (reduce) root.dataset.reduce = "1";
    let alive = true;
    const kills: (() => void)[] = [];
    const splits: SplitText[] = [];
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo(0, 0);

    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis?.destroy(); lenisRef.current = null; });
    }

    /* cursor + magnetic nav links */
    kills.push(ringCursor(q(".ll-cursor")!));
    if (fine && !reduce) {
      qa(".ll-mag").forEach((el) => {
        const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power2.out" }), y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power2.out" });
        const mv = (e: PointerEvent) => { const r = el.getBoundingClientRect(); x((e.clientX - (r.left + r.width / 2)) * 0.3); y((e.clientY - (r.top + r.height / 2)) * 0.3); };
        const lv = () => { x(0); y(0); };
        el.addEventListener("pointermove", mv); el.addEventListener("pointerleave", lv);
        kills.push(() => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerleave", lv); });
      });
    }

    /* nav: hidden over the hero, frosted after 80px (plain scroll listener, see README lessons) */
    const onScroll = () => {
      const hero = document.getElementById("ll-hero");
      const over = !!hero && hero.getBoundingClientRect().bottom > 100;
      setNav((n) => (n.hidden === over && n.solid === scrollY > 80 ? n : { hidden: over, solid: scrollY > 80 }));
    };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    /* ---------- loader ---------- */
    const heroStart: (() => void)[] = [];
    const loader = fillLoader(q(".ll-loader")!, {
      reduced: reduce, desktop: !mob,
      target: () => q(".ll-hero__word"),
      lock: (on) => { if (on) { lenis?.stop(); document.documentElement.style.overflow = "hidden"; } else { document.documentElement.style.overflow = ""; lenis?.start(); } },
      onReveal: () => { heroStart.forEach((f) => f()); ScrollTrigger.refresh(); },
    });
    kills.push(() => loader.destroy());
    loader.progress(12);

    /* ---------- hero ---------- */
    const pointerFollow = { x: 0, y: 0, active: false };
    const pointerRot = { v: 0 };
    const lock = { v: 0 };
    const dolly = { v: 0 };
    let heroEnter = 0; // seconds since the can entrance started (0 = not started)
    if (!mob) {
      const ink = q(".ll-hero__ink")!, ring = q(".ll-hero__ring"), follow = q(".ll-hero__follow")!;
      const copy = q(".ll-hero__copy")!, items = qa(".ll-hero__copy [data-si]"), rule = q(".ll-hero__copy .ll-rule");
      const cover = q(".ll-hero__cover")!, hint = q(".ll-hero__hint")!, bloomWrap = q(".ll-hero__bloomwrap")!;
      if (!reduce && fine) {
        const ph = portholeReveal({ layer: ink, ring, radius: 170 });
        const rot = { active: false, rot: 0, snapped: false, rest: 0 };
        const off = { x: 0, y: 0 };
        ph.onMove = (e) => { rot.rot = (e.clientX / innerWidth - 0.5) * 2.2 * Math.PI; rot.active = true; rot.snapped = false; };
        ph.onFrame = (s) => {
          const L = lock.v;
          if (L > 0.98 && !rot.snapped) { rot.snapped = true; rot.active = false; ph.home(); }
          const k = (1 - Math.min(L / 0.6, 1)) ** 3;
          if (rot.active && L < 0.999) {
            pointerFollow.x = Math.max(-1, Math.min(1, (s.x / innerWidth) * 2 - 1)) * k;
            pointerFollow.y = Math.max(-1, Math.min(1, -((s.y / innerHeight) * 2 - 1))) * k;
            pointerFollow.active = true;
          } else pointerFollow.active = false;
          if (L < 0.3 && rot.active) rot.rest = Math.round(rot.rot / (2 * Math.PI)) * Math.PI * 2;
          pointerRot.v = rot.active ? rot.rot * k + rot.rest * (1 - k) : rot.rest;
          const tx = (s.x - innerWidth / 2) * 0.85 * k, ty = (s.y - innerHeight / 2) * 0.85 * k;
          off.x += (tx - off.x) * 0.06; off.y += (ty - off.y) * 0.06;
          follow.style.transform = `translate3d(${off.x}px, ${off.y}px, 0)`;
        };
        heroStart.push(() => { ph.enter(1.2, 0.15); });
        kills.push(() => ph.destroy());
        // pinned scroll: the window opens past the corners, the cover fades, the copy arrives
        gsap.set(items, { y: 26, opacity: 0 }); if (rule) gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: q("#ll-hero"), start: "top top", end: "+=120%", pin: true, pinSpacing: true, scrub: true, invalidateOnRefresh: true, refreshPriority: 3 },
        });
        tl.to(ph.state, { boost: () => 1.2 * Math.hypot(innerWidth, innerHeight), ease: "power2.in", duration: 0.55 }, 0)
          .to(lock, { v: 1, ease: "power1.inOut", duration: 0.6 }, 0)
          .to(cover, { opacity: 0, ease: "none", duration: 0.15 }, 0.48)
          .to(bloomWrap, { scale: 1.09, duration: 1, ease: "none" }, 0)
          .to(dolly, { v: 0.09, duration: 1, ease: "none" }, 0)
          .to(hint, { opacity: 0, duration: 0.15, ease: "power1.out" }, 0);
        const inTl = gsap.timeline({ paused: true });
        inTl.to(items, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power2.out" });
        if (rule) inTl.to(rule, { scaleX: 1, duration: 0.5 }, 0.2);
        let on = false;
        tl.eventCallback("onUpdate", () => {
          const p = tl.progress();
          if (!on && p > 0.58) { on = true; inTl.restart(); }
          else if (on && p < 0.35) {
            on = false;
            gsap.to(copy, { opacity: 0, duration: 0.25, ease: "power1.out", overwrite: "auto",
              onComplete: () => { inTl.pause(0); gsap.set(items, { y: 26, opacity: 0 }); if (rule) gsap.set(rule, { scaleX: 0 }); gsap.set(copy, { opacity: 1 }); } });
          }
        });
      } else {
        // touch laptops and reduced motion: a still porthole in the middle
        ink.style.clipPath = `circle(170px at 50% 48%)`;
        heroStart.push(() => {});
      }
      // letters of the wordmark (instant on desktop: the loader's word lands on them)
      gsap.set(qa(".ll-hero__word [data-l]"), { opacity: 0 });
      heroStart.push(() => gsap.set(qa(".ll-hero__word [data-l]"), { opacity: 1 }));
    } else {
      const letters = qa(".ll-hm__word [data-l]");
      gsap.set(letters, { opacity: 0, y: 40 });
      heroStart.push(() => gsap.to(letters, { opacity: 1, y: 0, duration: reduce ? 0 : 0.9, stagger: 0.05, ease: "power2.out" }));
    }
    heroStart.push(() => { heroEnter = performance.now() / 1000; });

    /* ---------- pins (created in page order) ---------- */
    const lenisGo = () => lenisRef.current;
    if (!mob && !reduce) {
      const n6 = 1 / 6;
      pins.current.fl = pinSteps(q(".ll-fl__pin")!, {
        steps: 3, screens: 3, snap: [0, 1 / 3, 2 / 3, 1], refreshPriority: 1,
        index: (t, e) => (e === 0 ? (t > 0.55 ? 2 : t > n6 + 0.05 ? 1 : 0) : e === 1 ? (t < n6 - 0.05 ? 0 : t > 0.55 ? 2 : 1) : t < n6 - 0.05 ? 0 : t < 0.45 ? 1 : 2),
        at: (i) => i / 3,
        onStep: (i) => setFi(i),
      });
      // four actives over four screens; each active owns a third of the travel around its snap point
      pins.current.ins = pinSteps(q("#ll-inside")!, {
        steps: 4, screens: 4, snap: [0, 1 / 3, 2 / 3, 1], at: (i) => i / 3,
        index: (p, e) => { const v = p * 3, n = Math.round(v); return Math.abs(v - e) < 0.56 ? e : Math.max(0, Math.min(3, n)); },
        onStep: (i) => setIi(i),
      });
      const c = STORY.chapters.length;
      const intro = q(".ll-st__intro")!, chap = q(".ll-st__chap")!, bar = q(".ll-st__bar i")!;
      pins.current.story = pinSteps(q(".ll-st__pin")!, {
        steps: c, screens: c - 0.4,
        snap: [0, ...Array.from({ length: c }, (_, t) => 0.1 + (t / (c - 1)) * 0.9)],
        at: (i) => 0.1 + (i / (c - 1)) * 0.9,
        index: (p, e) => {
          const n = Math.min(1, Math.max(0, (p - 0.1) / 0.9)), r = 1 / (c - 1);
          let t = e;
          while (t < c - 1 && n > (t + 0.5) * r + 0.05) t++;
          while (t > 0 && n < (t - 0.5) * r - 0.05) t--;
          return t;
        },
        onProgress: (p) => {
          const e = Math.min(1, Math.max(0, p / 0.08));
          intro.style.opacity = String(1 - e); intro.style.transform = `translateY(${-40 * e}px)`;
          chap.style.opacity = String(Math.min(1, Math.max(0, (p - 0.04) / 0.08)));
          bar.style.transform = `scaleY(${Math.min(1, Math.max(0, (p - 0.1) / 0.9))})`;
        },
        onStep: (i) => setSi(i),
      });
    }
    // mobile story: sticky 440svh, five steps, picture wipes up with the step progress
    if (mob && !reduce) {
      const box = q(".ll-stm__track")!;
      let step = 0;
      const paint = (F: number, n: number) => {
        const fig = qa(".ll-stm__fig")[n];
        if (fig) {
          const a = Math.min(1, F / 0.42), b = Math.min(1, F / 0.55);
          fig.style.clipPath = `inset(0% 0% ${(1 - a) * 92}% 0%)`; fig.style.opacity = String(0.4 + 0.6 * a);
          const img = fig.querySelector("img"); if (img) img.style.transform = `scale(${1.12 - 0.12 * b})`;
        }
        const words = qa(".ll-stm__text [data-w]");
        const t = Math.min(1, Math.max(0, (F - 0.3) / 0.55)), r = words.length;
        words.forEach((w, e) => { w.style.opacity = String(Math.min(1, Math.max(0.24, t * (r + 3) - e))); });
      };
      const st = ScrollTrigger.create({
        trigger: box, start: "top top", end: "bottom bottom",
        onUpdate: (s) => {
          const t = s.progress, n = Math.min(4, Math.floor(5 * t));
          const F = Math.min(1, Math.max(0, 5 * t - n));
          if (n !== step) { step = n; setMsi(n); }
          paint(F, n);
        },
      });
      kills.push(() => st.kill());
      (window as unknown as { __llPaint?: (F: number, n: number) => void }).__llPaint = paint;
    }

    /* ---------- reveals (after the webfonts, so SplitText measures the real lines) ---------- */
    const reveals = () => {
    const rise = (el: Element | null, type: "lines" | "chars" | "words", o: gsap.TweenVars & { start?: string; trigger?: Element | null } = {}) => {
      if (!el) return;
      if (reduce) { gsap.set(el, { opacity: 1 }); return; }
      const { start = "top 85%", trigger, ...v } = o;
      const sp = new SplitText(el, { type: type === "chars" ? "words,chars" : type, mask: type === "chars" ? "words" : type });
      splits.push(sp);
      gsap.set(el, { opacity: 1 });
      const parts = type === "chars" ? sp.chars : type === "words" ? sp.words : sp.lines;
      gsap.fromTo(parts, { yPercent: 115 }, { yPercent: 0, duration: type === "chars" ? 0.8 : 0.9, ease: "power2.out", stagger: type === "chars" ? 0.02 : 0.09, ...v, scrollTrigger: { trigger: trigger ?? el, start, once: true } });
    };
    const fadeUp = (el: Element | Element[] | null, y: number, o: gsap.TweenVars & { start?: string; trigger?: Element | null } = {}) => {
      if (!el || (Array.isArray(el) && !el.length)) return;
      if (reduce) { gsap.set(el, { opacity: 1, y: 0 }); return; }
      const { start = "top 85%", trigger, ...v } = o;
      gsap.fromTo(el, { y, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", ...v, scrollTrigger: { trigger: trigger ?? (Array.isArray(el) ? el[0] : el), start, toggleActions: "play none none none" } });
    };
    const scrubWords = (el: Element, dim: number, start: string, end: string) => {
      if (reduce) return;
      const sp = new SplitText(el, { type: "words" }); splits.push(sp);
      gsap.set(sp.words, { opacity: dim });
      gsap.to(sp.words, { opacity: 1, ease: "none", duration: 1, stagger: 0.35, scrollTrigger: { trigger: el, start, end, scrub: true } });
    };

    // flavours
    if (!mob) {
      const sec = q("#ll-flavors")!;
      fadeUp(q(".ll-fl__eyebrow"), 14, { duration: 0.6, ease: "power2.out", start: "top 80%", trigger: sec });
      rise(q(".ll-fl__title"), "chars", { stagger: 0.022, start: "top 80%", trigger: sec });
      fadeUp([q(".ll-fl__stage")!, q(".ll-fl__cans")!], 70, { duration: 1, ease: "power2.out", stagger: 0.12, start: "top 55%", trigger: sec });
    } else {
      fadeUp(q(".ll-flm__eyebrow"), 20, { duration: 0.7 });
      rise(q(".ll-flm__title"), "lines");
      fadeUp(q(".ll-flm__hint"), 20, { duration: 0.7, delay: 0.2 });
      fadeUp(q(".ll-flm__rail"), 30, { duration: 0.8 });
      qa(".ll-flm__moments .ll-flm__moment").forEach((m) => scrubWords(m, 0.18, "top 88%", "top 52%"));
    }
    // inside title
    {
      const t = q(".ll-in__title");
      if (t && !reduce) {
        if (mob) fadeUp(t, 22, { duration: 0.9, ease: "power2.out", start: "top 75%", trigger: q("#ll-inside") });
        else {
          const sp = new SplitText(t, { type: "chars" }); splits.push(sp); gsap.set(t, { opacity: 1 });
          gsap.fromTo(sp.chars, { yPercent: 22, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "power2.out", stagger: 0.022, scrollTrigger: { trigger: q("#ll-inside"), start: "top 75%", once: true } });
        }
      } else if (t) gsap.set(t, { opacity: 1 });
    }
    // story intro
    {
      const sec = q("#ll-story")!;
      const head = mob ? q(".ll-stm__intro") : q(".ll-st__intro");
      if (head) {
        fadeUp(head.querySelector(".ll-eyebrow"), 32, { duration: 0.9, start: "top 75%", trigger: sec });
        rise(head.querySelector("h2"), "chars", { stagger: 0.016, start: "top 75%", trigger: sec });
        if (mob) scrubWords(head.querySelector("p")!, 0.24, "top 82%", "top 34%");
      }
    }
    // press
    {
      const sec = q("#ll-press")!;
      fadeUp(q(".ll-press .ll-eyebrow"), 20, { duration: 0.7, start: "top 80%", trigger: sec });
      rise(q(".ll-press__title"), "lines", { start: "top 80%", trigger: sec });
      qa(".ll-quote").forEach((f, t) => {
        rise(f.querySelector("blockquote"), "lines", { duration: 0.85, stagger: 0.09, delay: 0.12 * t, start: "top 85%", trigger: f });
        fadeUp(f.querySelector("figcaption"), 12, { duration: 0.6, ease: "power2.out", delay: 0.45 + 0.12 * t, start: "top 85%", trigger: f });
      });
      kills.push(skewMarquee(q(".ll-press__band")!, qa(".ll-press__track")));
    }
    // shop
    {
      const sec = q("#ll-shop")!, k = mob ? 0.7 : 1;
      fadeUp(q(".ll-shop__eyebrow"), 40, { start: "top 80%", trigger: sec });
      rise(q(".ll-shop__title"), "lines", { start: "top 80%", trigger: sec });
      qa(".ll-city").forEach((c, t) => {
        fadeUp(c, 60, { delay: 0.15 * t * k });
        fadeUp(Array.from(c.querySelectorAll("[data-row]")), 12, { duration: 0.5, ease: "power2.out", stagger: 0.06 * k, delay: 0.15 * t * k + 0.25, trigger: c });
      });
      fadeUp(q(".ll-soon"), 20, { delay: 0.45 * k, start: "top 90%" });
      const rules = qa(".ll-direct__rule");
      if (!reduce && rules.length) gsap.fromTo(rules, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: rules[0], start: "top 88%" } });
      fadeUp(q(".ll-direct__label"), 0, { duration: 0.6, delay: 0.15, start: "top 88%" });
      qa(".ll-card").forEach((c, t) => {
        if (reduce) return;
        gsap.fromTo(c, { y: 80, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", delay: 0.2 * t * k, scrollTrigger: { trigger: c, start: "top 85%" } });
      });
      if (mob) rise(q(".ll-mshop__title"), "chars", { stagger: 0.03 });
    }
    rise(q(".ll-foot__title"), "lines");

    };
    document.fonts.ready.then(() => { if (alive) { reveals(); ScrollTrigger.refresh(); } });

    /* ---------- stages (async: fonts, labels, WebGL) ---------- */
    (async () => {
      await loadFonts(fonts);
      if (!alive) return;
      loader.progress(38);
      const labels = FLAVORS.map((f) => paintLabel(f, fonts));
      loader.progress(58);
      await new Promise((r) => requestAnimationFrame(r));
      if (!alive) return;

      // snapshots for the shop cards, the phone cards and the stockist preview
      try {
        const cv = document.createElement("canvas"); cv.width = 480; cv.height = 640;
        cv.style.cssText = "position:fixed;left:-9999px;top:0;width:480px;height:640px";
        document.body.appendChild(cv);
        const snap = makeCanStage(cv, { labels, manual: true, camera: [0, 0.3, 7.2], fov: 26, canHeight: 2.95, shadow: { y: -1.6, opacity: 0.22, scale: 1.5 } });
        const urls = FLAVORS.map((_, i) => snap.snapshot(i, 480, 640, { rotY: -0.22, rotX: 0.1 }));
        snap.destroy(); cv.remove();
        if (alive) setSnaps(urls);
      } catch { /* no WebGL: cards fall back to the CSS can */ }
      loader.progress(76);

      const tiltPointer = { x: 0, y: 0 };
      const pm = (e: PointerEvent) => { tiltPointer.x = (e.clientX / innerWidth) * 2 - 1; tiltPointer.y = -((e.clientY / innerHeight) * 2 - 1); };
      addEventListener("pointermove", pm, { passive: true });
      kills.push(() => removeEventListener("pointermove", pm));

      try {
        // hero can
        const hcv = q<HTMLCanvasElement>(mob ? ".ll-hm__can canvas" : ".ll-hero__can")!;
        const hero = makeCanStage(hcv, mob
          ? { labels: [labels[0]], camera: [0, 1.1, 8.4], fov: 30, canHeight: 2.6, maxDpr: 1.5 }
          : { labels: [labels[0]], camera: [0, 1.1, 8.4], fov: 30, canHeight: 2.2, maxDpr: 1.5 });
        stages.current.hero = hero;
        const P = hero.poses[0]; Object.assign(P, { opacity: 0 });
        const g = { tilt: 0, px: 0, py: 0, wz: 0, x: 0, y: 0, idle: 0, sc: 1, drag: 0, dragging: false };
        if (mob) {
          // drag to spin on phones
          let sx = 0, base = 0;
          const down = (e: PointerEvent) => { g.dragging = true; sx = e.clientX; base = g.drag; setSpun(true); };
          const mv = (e: PointerEvent) => { if (g.dragging) g.drag = base + (e.clientX - sx) * 0.012; };
          const up = () => { g.dragging = false; };
          hcv.addEventListener("pointerdown", down); addEventListener("pointermove", mv); addEventListener("pointerup", up);
          kills.push(() => { hcv.removeEventListener("pointerdown", down); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); });
        }
        hero.onFrame = (dt) => {
          if (!heroEnter) return;
          const h = performance.now() / 1000 - heroEnter;
          if (h < 1.6 && !reduce) {
            const e = h / 1.6, t = 1 - Math.pow(1 - e, 4), n = e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
            Object.assign(P, { y: 4 * (1 - t), rotX: (35 * Math.PI / 180) * (1 - t), rotY: -(Math.PI / 180) * 540 * (1 - n), rotZ: 0, scale: 0.8 + 0.2 * t, opacity: t });
            return;
          }
          P.opacity = 1;
          const L = lock.v;
          let a: number;
          if (mob) { g.idle += 0.08 * dt; a = g.idle + g.drag; }
          else { g.drag += (pointerRot.v - g.drag) * (0.055 + 0.1 * L); a = g.drag; }
          g.px += (0.15 * tiltPointer.x - g.px) * 0.05; g.py += (0.08 * tiltPointer.y - g.py) * 0.05;
          const prevX = g.x, F = 0.09 + L * 0.09;
          g.x += ((pointerFollow.active ? 2.5 * pointerFollow.x : 0) - g.x) * F;
          g.y += ((pointerFollow.active ? 1.6 * pointerFollow.y : 0) - g.y) * F;
          const lean = Math.max(-0.22, Math.min(0.22, -(0.016 * ((1 / Math.max(dt, 0.001)) * (1.4 * (g.x - prevX)))))) * (pointerFollow.active ? 1 - L : 0);
          g.wz += (lean - g.wz) * 0.075;
          const t2 = h - 1.6;
          Object.assign(P, {
            rotY: a + (reduce ? 0 : g.px) + (g.x / 2.5) * 0.22, rotX: reduce ? 0 : g.py, rotZ: g.wz,
            x: g.x, y: (reduce ? 0 : 0.06 * Math.sin((2 * Math.PI / 6) * t2)) + g.y, scale: 1 + dolly.v,
          });
        };
        if (reduce) heroEnter = 1;

        if (!mob) {
          // flavour cans: one stage, three cans that trade places
          const fl = makeCanStage(q<HTMLCanvasElement>(".ll-fl__canvas")!, { labels, camera: [0, 0.3, 7.6], fov: 26, canHeight: 2.55, shadow: false });
          stages.current.fl = fl;
          fl.poses.forEach((p, i) => Object.assign(p, { x: i === 0 ? 0 : 3 * DIR[i], scale: i === 0 ? 1 : 0.94, opacity: i === 0 ? 1 : 0, rotX: 0.16 }));
          const flg = { px: 0, py: 0 };
          fl.onFrame = () => { flg.px += (0.06 * tiltPointer.x - flg.px) * 0.05; fl.poses.forEach((p) => { p.rotY = flg.px; }); };
        }
        // inside can: turns a quarter per active
        const icv = q<HTMLCanvasElement>(mob ? ".ll-in__can--m canvas" : ".ll-in__can--d canvas")!;
        const ins = makeCanStage(icv, { labels: [labels[0]], camera: [0, 0.4, 7.2], fov: 28, canHeight: 2.2, shadow: { y: -1.4, opacity: 0.32 } });
        stages.current.ins = ins;
        const ig = { r: 0, px: 0, py: 0 };
        ins.onFrame = () => {
          ig.r += (insRot.current - ig.r) * 0.06;
          ig.px += ((reduce ? 0 : 0.15 * tiltPointer.x) - ig.px) * 0.05; ig.py += ((reduce ? 0 : 0.08 * tiltPointer.y) - ig.py) * 0.05;
          Object.assign(ins.poses[0], { rotY: ig.r + ig.px, rotX: 0.2 + ig.py });
        };
      } catch { root.dataset.nogl = "1"; }
      loader.progress(100);
    })();

    // blooms breathe
    if (!reduce) qa(".ll-bloom").forEach((b) => kills.push(() => gsap.to(b, { scale: 1.05, opacity: 1, duration: 2, yoyo: true, repeat: -1, ease: "sine.inOut" }).kill()));
    // scroll hint dot
    if (!reduce) {
      const d = q(".ll-hint__dot");
      if (d) { const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 }); tl.set(d, { y: 0, opacity: 0 }).to(d, { opacity: 1, duration: 0.25, ease: "power1.out" }).to(d, { y: 19, duration: 1, ease: "power2.inOut" }, 0.1).to(d, { opacity: 0, duration: 0.3, ease: "power1.in" }, 0.85); kills.push(() => tl.kill()); }
    }
    // botany sway
    if (!reduce) qa(".ll-in__bot").forEach((b) => { const t = gsap.fromTo(b, { rotation: -3.5, transformOrigin: "50% 50%" }, { rotation: 3.5, duration: 5, yoyo: true, repeat: -1, ease: "sine.inOut" }); kills.push(() => t.kill()); });

    const onResize = () => { const m = matchMedia("(max-width: 767px)").matches; if (m !== mob) location.reload(); };
    addEventListener("resize", onResize); kills.push(() => removeEventListener("resize", onResize));

    return () => {
      alive = false;
      kills.forEach((k) => k());
      Object.values(pins.current).forEach((p) => p?.kill()); pins.current = {};
      Object.values(stages.current).forEach((s) => s?.destroy()); stages.current = {};
      splits.forEach((s) => s.revert());
      ScrollTrigger.getAll().forEach((t) => t.kill());
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- flavours (desktop): step change ---------------- */
  const flPrev = useRef(0);
  useEffect(() => {
    const e = flPrev.current; if (e === fi || !R.current) return; flPrev.current = fi;
    const up = fi > e, n = DIR[fi];
    const st = stages.current.fl;
    if (st) st.poses.forEach((p, t) => {
      if (t === fi) gsap.fromTo(p, { x: 3 * n, y: 0.12, rotZ: -0.16 * n, scale: 0.94, opacity: 0 }, { x: 0, y: 0, rotZ: 0, scale: 1, opacity: 1, duration: 0.85, ease: "power2.out", delay: 0.1, overwrite: "auto" });
      else gsap.to(p, { x: -2.2 * n, y: -0.1, rotZ: 0.14 * n, scale: 0.94, opacity: 0, duration: 0.45, ease: "power2.in", overwrite: "auto" });
    });
    const r = R.current;
    r.querySelectorAll(".ll-fl__bloom").forEach((b, t) => gsap.to(b, { opacity: t === fi ? 1 : 0, duration: 0.7, ease: "power2.inOut", overwrite: "auto" }));
    r.querySelectorAll(".ll-fl__tint").forEach((b, t) => gsap.to(b, { opacity: t === fi ? 1 : 0, duration: 0.8, ease: "power2.inOut", overwrite: "auto" }));
    r.querySelectorAll(".ll-fl__ghost").forEach((b, t) => gsap.to(b, { opacity: t === fi ? 1 : 0, y: t === fi ? 0 : up ? -40 : 40, duration: 0.8, ease: "power2.inOut", overwrite: "auto", force3D: true }));
    const panel = r.querySelector(".ll-fl__stage");
    if (panel) gsap.to(panel, { y: -26, opacity: 0, duration: 0.25, ease: "power3.in", overwrite: "auto", onComplete: () => setFShown(fi) });
  }, [fi]);
  const flFirst = useRef(true);
  useEffect(() => {
    if (flFirst.current) { flFirst.current = false; return; }
    const panel = R.current?.querySelector(".ll-fl__stage"); if (!panel) return;
    gsap.fromTo(panel, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
    gsap.fromTo(panel.querySelectorAll("[data-si]"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power2.out", stagger: 0.05, delay: 0.05 });
  }, [fShown]);

  /* ---------------- inside: step change ---------------- */
  useEffect(() => {
    insRot.current = (Math.PI / 2) * ii;
    const halo = R.current?.querySelector(".ll-in__halo");
    if (halo) gsap.to(halo, { backgroundColor: ACTIVES[ii].halo, duration: 0.5, ease: "power2.inOut", overwrite: "auto" });
    if (ii === iShown) return;
    const els = R.current ? Array.from(R.current.querySelectorAll(".ll-in__left, .ll-in__sci, .ll-in__right")) : [];
    if (!els.length || reduced()) { setIShown(ii); return; }
    gsap.to(els, { opacity: 0, y: -26, duration: 0.22, ease: "power3.in", overwrite: "auto", onComplete: () => setIShown(ii) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ii]);
  useEffect(() => {
    const r = R.current; if (!r || mobile) return;
    const red = reduced();
    const els = Array.from(r.querySelectorAll(".ll-in__left, .ll-in__sci, .ll-in__right"));
    const A = ACTIVES[iShown];
    let sp: SplitText | null = null;
    if (!red) {
      gsap.fromTo(els, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.45, delay: 0.1, ease: "power3.out", stagger: 0.05, overwrite: "auto" });
      const name = r.querySelector(".ll-in__name");
      if (name) {
        sp = new SplitText(name, { type: "chars" });
        gsap.fromTo(sp.chars, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, ease: "power2.out", stagger: 0.028, delay: 0.12, overwrite: "auto" });
      }
      const halo = r.querySelector(".ll-in__halo");
      if (halo) gsap.fromTo(halo, { scale: 1.45 }, { scale: 1.6, duration: 0.9, ease: "power2.out", overwrite: "auto" });
      gsap.fromTo(r.querySelectorAll(".ll-in__bot [data-bot]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut", stagger: 0.08, delay: 0.15, overwrite: "auto" });
    } else gsap.set(els, { opacity: 1, y: 0 });
    const bar = r.querySelector(".ll-in__dosebar i"), num = r.querySelector(".ll-in__dose b");
    if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: A.mg / TOTAL_MG, duration: red ? 0 : 0.8, delay: red ? 0 : 0.25, ease: "power2.inOut", overwrite: "auto" });
    if (num) { const o = { v: 0 }; gsap.to(o, { v: A.mg, duration: red ? 0 : 0.8, delay: red ? 0 : 0.25, ease: "power2.out", overwrite: "auto", onUpdate: () => { num.textContent = String(Math.round(o.v)); } }); }
    return () => { sp?.revert(); };
  }, [iShown, mobile]);
  const nameEnter = () => {
    const r = R.current!; const halo = r.querySelector(".ll-in__halo");
    if (halo) gsap.to(halo, { opacity: 0.7, scale: 1.75, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    gsap.fromTo(r.querySelectorAll(".ll-in__bot [data-bot]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "power1.inOut", stagger: 0.06, overwrite: "auto" });
  };
  const nameLeave = () => { const halo = R.current!.querySelector(".ll-in__halo"); if (halo) gsap.to(halo, { opacity: 0.5, scale: 1.6, duration: 0.7, ease: "power2.inOut", overwrite: "auto" }); };

  /* ---------------- story (desktop): chapter change ---------------- */
  const stPrev = useRef(0);
  useEffect(() => {
    const e = stPrev.current; if (e === si || !R.current) return; stPrev.current = si;
    const up = si > e, r = R.current;
    r.querySelectorAll(".ll-st__fig").forEach((f, n) => {
      if (n === si) gsap.fromTo(f, { scale: up ? 0.86 : 1.14, opacity: 0, y: up ? 46 : -46 }, { scale: 1, opacity: 1, y: 0, duration: 0.9, ease: "power2.out", delay: 0.08, overwrite: "auto", force3D: true });
      else gsap.to(f, { scale: n < si ? 1.14 : 0.86, opacity: 0, y: n < si ? -46 : 46, duration: 0.6, ease: "power2.in", overwrite: "auto", force3D: true });
    });
    r.querySelectorAll(".ll-st__ghost").forEach((g, n) => gsap.to(g, { opacity: n === si ? 1 : 0, y: n === si ? 0 : up ? -60 : 60, duration: 0.9, ease: "power2.inOut", overwrite: "auto", force3D: true }));
    const t = r.querySelector(".ll-st__text");
    if (t) gsap.to(t, { y: -24, opacity: 0, duration: 0.22, ease: "power3.in", overwrite: "auto", onComplete: () => setSShown(si) });
  }, [si]);
  const stFirst = useRef(true);
  useEffect(() => {
    if (stFirst.current) { stFirst.current = false; return; }
    const t = R.current?.querySelector(".ll-st__text"); if (!t) return;
    gsap.fromTo(t, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" });
    gsap.fromTo(t.querySelectorAll("[data-si]"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power2.out", stagger: 0.05, delay: 0.05, overwrite: "auto" });
  }, [sShown]);

  /* ---------------- story (phones): step change ---------------- */
  const msPrev = useRef(0);
  useEffect(() => {
    const e = msPrev.current; if (e === msi || !R.current) return; msPrev.current = msi;
    const d = msi > e ? 1 : -1, r = R.current;
    r.querySelectorAll(".ll-stm__ghost").forEach((g, n) => {
      if (n === msi) gsap.fromTo(g, { opacity: 0, yPercent: 7 * d }, { opacity: 1, yPercent: 0, duration: 0.6, ease: "power2.out", overwrite: "auto" });
      else gsap.to(g, { opacity: 0, duration: 0.4, ease: "power2.in", overwrite: "auto" });
    });
    r.querySelectorAll(".ll-stm__fig").forEach((f, n) => { if (n !== msi) gsap.to(f, { opacity: 0, duration: 0.3, ease: "power2.in", overwrite: "auto" }); });
    gsap.to(r.querySelectorAll(".ll-stm__text > *"), { opacity: 0, y: -12, duration: 0.16, ease: "power2.in", overwrite: "auto", onComplete: () => setMsShown(msi) });
  }, [msi]);
  useEffect(() => {
    const r = R.current; if (!r || !mobile) return;
    const kids = r.querySelectorAll(".ll-stm__text > *");
    gsap.fromTo(kids, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.05, overwrite: "auto" });
    const h = r.querySelector(".ll-stm__text h3");
    let sp: SplitText | null = null;
    if (h && !reduced()) { sp = new SplitText(h, { type: "words", mask: "words" }); gsap.fromTo(sp.words, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power2.out", stagger: 0.013 }); }
    (window as unknown as { __llPaint?: (F: number, n: number) => void }).__llPaint?.(0, msShown);
    return () => { sp?.revert(); };
  }, [msShown, mobile]);

  /* ---------------- phone decks (flavours, actives) ---------------- */
  const deck = (sel: string, setter: (i: number) => void) => () => {
    const el = R.current?.querySelector<HTMLElement>(sel); if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, d = Infinity;
    kids.forEach((k, i) => { const x = Math.abs(k.offsetLeft + k.offsetWidth / 2 - mid); if (x < d) { d = x; best = i; } });
    setter(best);
  };
  const deckTo = (sel: string, i: number) => {
    const el = R.current?.querySelector<HTMLElement>(sel); const k = el?.children[i] as HTMLElement | undefined;
    if (el && k) el.scrollTo({ left: k.offsetLeft - (el.clientWidth - k.offsetWidth) / 2, behavior: "smooth" });
  };
  const cardIn = (art: Element | null | undefined, name: Element | null | undefined, items: string, o: { stagger: number; dur: number; y: number }) => {
    if (!art || !name) return null;
    if (reduced()) { gsap.set([name, ...art.querySelectorAll(items)], { opacity: 1 }); return null; }
    const sp = new SplitText(name, { type: "words,chars", mask: "words" });
    gsap.set(name, { opacity: 1 });
    gsap.fromTo(sp.chars, { yPercent: 108 }, { yPercent: 0, duration: o.dur, ease: "power2.out", stagger: o.stagger, overwrite: "auto" });
    gsap.fromTo(art.querySelectorAll(items), { opacity: 0, y: o.y }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.05, delay: 0.1, overwrite: "auto" });
    return sp;
  };
  useEffect(() => {
    if (!mobile) return;
    const r = R.current!;
    const arts = r.querySelectorAll(".ll-flm__card");
    arts.forEach((a, i) => { if (i !== mfi) gsap.to([a.querySelector("h3"), ...a.querySelectorAll("[data-ci]")], { opacity: 0, duration: 0.12, overwrite: "auto" }); });
    r.querySelectorAll(".ll-flm__tint").forEach((t, i) => gsap.to(t, { opacity: i === mfi ? 1 : 0, duration: 0.8, ease: "power2.inOut", overwrite: "auto" }));
    let sp: SplitText | null = null;
    const st = ScrollTrigger.create({ trigger: r.querySelector(".ll-flm__rail"), start: "top 85%", once: true,
      onEnter: () => { sp = cardIn(arts[mfi], arts[mfi]?.querySelector("h3"), "[data-ci]", { stagger: 0.03, dur: 0.55, y: 12 }); } });
    return () => { st.kill(); sp?.revert(); };
  }, [mfi, mobile]);
  useEffect(() => {
    if (!mobile) return;
    const r = R.current!;
    insRot.current = (Math.PI / 2) * mii;
    r.querySelectorAll(".ll-in__halo").forEach((halo) => gsap.to(halo, { backgroundColor: ACTIVES[mii].halo, duration: 0.5, overwrite: "auto" }));
    const arts = r.querySelectorAll(".ll-inm__card");
    arts.forEach((a, i) => { if (i !== mii) gsap.to([a.querySelector("h3"), ...a.querySelectorAll("[data-di]")], { opacity: 0, duration: 0.12, overwrite: "auto" }); });
    let sp: SplitText | null = null;
    const st = ScrollTrigger.create({ trigger: r.querySelector(".ll-inm__rail"), start: "top 85%", once: true,
      onEnter: () => {
        sp = cardIn(arts[mii], arts[mii]?.querySelector("h3"), "[data-di]", { stagger: 0.02, dur: 0.5, y: 14 });
        const bar = arts[mii]?.querySelector(".ll-in__dosebar i");
        if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: ACTIVES[mii].mg / TOTAL_MG, duration: 0.7, ease: "power2.out" });
      } });
    return () => { st.kill(); sp?.revert(); };
  }, [mii, mobile]);

  /* ---------------- stockist preview follows the pointer ---------------- */
  useEffect(() => {
    const list = R.current?.querySelector<HTMLElement>(".ll-cities"), pv = R.current?.querySelector<HTMLElement>(".ll-preview");
    if (!list || !pv || !matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(pv, "x", { duration: 0.5, ease: "power2.out" }), y = gsap.quickTo(pv, "y", { duration: 0.5, ease: "power2.out" });
    const mv = (e: PointerEvent) => { x(e.clientX + 26); y(e.clientY - 200); };
    list.addEventListener("pointermove", mv, { passive: true });
    return () => list.removeEventListener("pointermove", mv);
  }, []);
  useEffect(() => {
    const pv = R.current?.querySelector(".ll-preview"); if (!pv) return;
    const on = overList && hoverCity !== null && snaps.length > 0;
    gsap.to(pv, { opacity: on ? 1 : 0, scale: on ? 1 : 0.92, duration: 0.4, ease: "power2.out", overwrite: "auto" });
  }, [overList, hoverCity, snaps]);

  /* ---------------- shop ---------------- */
  const badge = useRef<HTMLSpanElement>(null);
  const add = () => { setCart((c) => c + 1); setDrawer(true); };
  useEffect(() => { if (cart && badge.current) gsap.fromTo(badge.current, { scale: 1.4 }, { scale: 1, duration: 0.35, ease: "power2.out" }); }, [cart]);
  useEffect(() => {
    const l = lenisRef.current; const lockIt = drawer || checkout || menu;
    if (lockIt) l?.stop(); else l?.start();
  }, [drawer, checkout, menu]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setDrawer(false); setCheckout(false); setMenu(false); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);
  const signUp = (e: FormEvent) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(mail)) { setMailMsg("That email looks incomplete."); return; } setMail(""); setMailMsg("Noted. This is a sample form, so nothing was sent."); };

  const F = FLAVORS[fShown], A = ACTIVES[iShown], C = STORY.chapters[sShown], MC = STORY.chapters[msShown];
  const letters = (t: string, accent: string) => Array.from(t).map((ch, i) => <span key={i} data-l="" style={ch === "." ? { color: accent } : undefined}>{ch}</span>);
  const goFl = (i: number) => (pins.current.fl ? pins.current.fl.go(i, lenisRef.current) : setFi(i));
  const goIn = (i: number) => (pins.current.ins ? pins.current.ins.go(i, lenisRef.current) : setIi(i));
  const goSt = (i: number) => (pins.current.story ? pins.current.story.go(i, lenisRef.current, 1.2) : setSi(i));
  const CanImg = ({ i, alt }: { i: number; alt: string }) => (snaps[i]
    ? <img src={snaps[i]} alt={alt} className="ll-canimg" draggable={false} />
    : <span className="ll-canimg ll-canimg--css" style={{ "--c": FLAVORS[i].bloom } as CSSProperties} aria-label={alt}><b>{FLAVORS[i].sku}</b></span>);

  return (
    <div className="lull" ref={R}>
      {/* loader */}
      <div className="ll-loader" role="status" aria-live="polite" aria-label="Loading">
        <div className="ll-loader__pills" aria-hidden="true">
          {PILLS.map((p) => (
            <span key={p.text} data-pop="" className={`ll-pill ${p.ink ? "ll-pill--ink" : ""}`}
              style={{ "--x": p.x, "--y": p.y, "--s": `${p.size}px`, "--mx": p.m.x, "--my": p.m.y, "--ms": `${p.m.size}px` } as CSSProperties}>
              <i />{p.text}
            </span>
          ))}
        </div>
        <div className="ll-loader__mid"><div data-word="" className="ll-loader__word" aria-hidden="true"><span data-fill="">LULL</span><span data-dot="" className="ll-loader__dot" /></div></div>
        <span data-count="" className="ll-loader__count" aria-hidden="true">000</span>
      </div>

      <div className="ll-cursor" aria-hidden="true"><div className="rc-ring"><span className="rc-label">Drag</span></div><div className="rc-dot" /></div>
      <div className="ll-grain" aria-hidden="true" />

      {/* nav */}
      <nav className={`ll-nav ${nav.hidden && !mobile && !menu ? "is-hidden" : ""} ${nav.solid || mobile ? "is-solid" : ""} ${nav.solid ? "is-line" : ""}`}>
        <div className="ll-nav__in">
          <a href="#top" className="ll-nav__logo" onClick={go("#top")} aria-label="LULL. Back to top"><Mark /></a>
          <ul className="ll-nav__links">
            {NAV.map(([l, h]) => <li key={h}><span className="ll-mag"><a href={h} className="ll-uline" onClick={go(h)}>{l}</a></span></li>)}
          </ul>
          <div className="ll-nav__right">
            <span className="ll-mag ll-nav__shopwrap"><a href="#ll-shop" className="ll-nav__shop" onClick={go("#ll-shop")}>Shop <span>→</span></a></span>
            <button type="button" className="ll-nav__cart" onClick={() => setDrawer(true)} aria-label={`Open cart, ${cart} ${cart === 1 ? "item" : "items"}`}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8 H18 L17 20 H7 Z" /><path d="M9 8 V6 a3 3 0 0 1 6 0 V8" /></svg>
              {cart > 0 && <span ref={badge} className="ll-nav__badge">{cart}</span>}
            </button>
            <button type="button" className="ll-nav__burger" onClick={() => setMenu(true)} aria-label="Open menu"><span /><span /><span /></button>
          </div>
        </div>
      </nav>
      <div className={`ll-menu ${menu ? "is-open" : ""}`} aria-hidden={!menu}>
        <button type="button" className="ll-menu__close" onClick={() => setMenu(false)} aria-label="Close menu">
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5 5 L19 19 M19 5 L5 19" /></svg>
        </button>
        <div className="ll-menu__links">
          {NAV.map(([l, h]) => <a key={h} href={h} onClick={go(h)}>{l}</a>)}
          <a href="#ll-shop" onClick={go("#ll-shop")} className="ll-menu__shop">Shop <span>→</span></a>
        </div>
      </div>

      <main id="top">
        {/* ---------------- hero ---------------- */}
        <section id="ll-hero" className="ll-hero">
          <div className="ll-hero__desk">
            <div className="ll-hero__ink">
              <div className="ll-hero__bloomwrap"><div className="ll-hero__follow"><Bloom color={FLAVORS[0].bloom} size="60vh" /></div></div>
              <canvas className="ll-hero__can" />
              <div className="ll-hero__copy">
                <div data-si=""><Eyebrow n="01" cls="ll-eyebrow--bone">The formula</Eyebrow></div>
                <h2 data-si="" className="ll-hero__h2">Calm, steady focus, with no caffeine at all.</h2>
                <div className="ll-rule" style={{ background: FLAVORS[0].bloom }} />
                <p data-si="" className="ll-hero__p">Four botanical actives at measured doses, brewed and canned in Hobart and opened wherever the work happens to be.</p>
                <div data-si="" className="ll-hero__stats"><span><b>{fmt(TOTAL_MG)}</b> mg active blend</span><span className="ll-dim">·</span><span><b>0</b> mg caffeine</span></div>
              </div>
            </div>
            <div className="ll-hero__cover">
              <div className="ll-hero__wordbox"><h1 className="ll-hero__word" aria-label="LULL.">{letters("LULL.", FLAVORS[0].bloom)}</h1></div>
              <div className="ll-hero__bottom">
                <p className="ll-hero__tag">Slow down.<br />Think clearly.</p>
                <div className="ll-hero__hint"><div className="ll-hint"><span className="ll-hint__t">Scroll</span><span className="ll-hint__pill"><span className="ll-hint__dot" /></span></div></div>
                <p className="ll-hero__meta">Botanical, not caffeine<br />Hobart, Tasmania</p>
              </div>
            </div>
            <div className="ll-hero__ring" aria-hidden="true" />
          </div>

          <div className="ll-hm">
            <div className="ll-hm__top">
              <h1 className="ll-hm__word" aria-label="LULL.">{letters("LULL.", FLAVORS[0].bloom)}</h1>
              <p className="ll-hm__tag">Slow down. Think clearly.</p>
            </div>
            <div className="ll-hm__can" data-cursor-label="Drag"><div className="ll-hm__bloom"><Bloom color={FLAVORS[0].bloom} size="64vh" /></div><canvas /></div>
            <div className="ll-hm__bottom">
              <p>Botanical, not caffeine<br />Hobart, Tasmania</p>
              <p className={spun ? "is-gone" : ""}>Drag to spin</p>
            </div>
            <div className="ll-hm__copy">
              <Eyebrow n="01" cls="ll-eyebrow--bone">The formula</Eyebrow>
              <h2 className="ll-hm__h2">Calm, steady focus, with no caffeine at all.</h2>
              <div className="ll-rule" style={{ background: FLAVORS[0].bloom }} />
              <p className="ll-hm__p">Four botanical actives at measured doses, brewed and canned in Hobart and opened wherever the work happens to be.</p>
              <div className="ll-hero__stats"><span><b>{fmt(TOTAL_MG)}</b> mg active blend</span><span className="ll-dim">·</span><span><b>0</b> mg caffeine</span></div>
            </div>
          </div>
        </section>

        {/* ---------------- flavours ---------------- */}
        <section id="ll-flavors" className="ll-fl">
          <div className="ll-fl__pin">
            {FLAVORS.map((f, n) => <div key={f.id} className="ll-fl__tint" aria-hidden="true" style={{ opacity: n === 0 ? 1 : 0, background: `radial-gradient(72% 85% at 66% 52%, ${f.bloom}30 0%, ${f.bloom}14 42%, transparent 72%)` }} />)}
            <div className="ll-fl__head ll-wrap">
              <div className="ll-fl__row">
                <div className="ll-fl__eyebrow"><Eyebrow n="02">Three flavours</Eyebrow></div>
                <div className="ll-fl__count">{fi + 1} / 3</div>
              </div>
              <h2 className="ll-fl__title" aria-label="Three formulations.">Three formulations.</h2>
            </div>
            <div className="ll-fl__body ll-wrap">
              <div className="ll-fl__grid">
                <div className="ll-fl__stagewrap">
                  <div className="ll-fl__stage">
                    <div data-si="" className="ll-fl__sku"><span className="ll-fl__num">{F.number}</span><span>{F.descriptor}</span></div>
                    <h3 data-si="" className="ll-fl__name">{F.name}<span style={{ color: F.bloom }}>.</span></h3>
                    <p data-si="" className="ll-fl__pair">{F.pair}</p>
                    <p data-si="" className="ll-fl__pitch">{F.pitch}</p>
                    <div data-si="" className="ll-rule" style={{ background: F.bloom }} />
                    <ul data-si="" className="ll-spec">
                      {leadFirst(F).map((a) => (
                        <li key={a.id} className={a.id === F.lead ? "is-lead" : ""}>
                          <span className="ll-spec__mg">{a.mg}<small>mg</small></span><span>{a.name}</span>{a.id === F.lead && <em>Lead</em>}
                        </li>
                      ))}
                    </ul>
                    <div data-si="" className="ll-total"><span>Active blend</span><b>{fmt(TOTAL_MG)}<small>mg</small></b></div>
                  </div>
                </div>
                <div className="ll-fl__right">
                  {FLAVORS.map((f, n) => <span key={f.id} className="ll-fl__ghost" aria-hidden="true" style={{ opacity: n === 0 ? 1 : 0 }}>{f.sku}</span>)}
                  <div className="ll-fl__cans">
                    {FLAVORS.map((f, n) => <div key={f.id} className="ll-fl__bloom" aria-hidden="true" style={{ opacity: n === 0 ? 1 : 0 }}><Bloom color={f.bloom} size="58vh" strong /></div>)}
                    <canvas className="ll-fl__canvas" />
                  </div>
                </div>
              </div>
            </div>
            <div className="ll-fl__foot ll-wrap">
              <div className="ll-pager">{FLAVORS.map((f, n) => <button type="button" key={f.id} className={n === fi ? "is-on" : ""} onClick={() => goFl(n)} aria-label={`Go to ${f.name}`}>{f.sku}</button>)}</div>
            </div>
          </div>

          <div className="ll-flm">
            {FLAVORS.map((f, n) => <div key={f.id} className="ll-flm__tint" aria-hidden="true" style={{ opacity: n === 0 ? 1 : 0, background: `radial-gradient(90% 70% at 50% 40%, ${f.bloom}33 0%, ${f.bloom}14 46%, transparent 78%)` }} />)}
            <div className="ll-flm__head">
              <div className="ll-flm__eyebrow"><Eyebrow n="02">Three flavours</Eyebrow></div>
              <h2 className="ll-flm__title">Three formulations.</h2>
              <p className="ll-flm__hint">Swipe to taste</p>
            </div>
            <div className="ll-flm__rail" onScroll={deck(".ll-flm__rail", setMfi)}>
              {FLAVORS.map((f, n) => (
                <article key={f.id} className="ll-flm__card">
                  <div className="ll-flm__media"><div className="ll-flm__bloom"><Bloom color={f.bloom} size="72%" strong /></div><CanImg i={n} alt={`${f.number} ${f.name} can`} /></div>
                  <div data-ci="" className="ll-flm__sku"><b>{f.number}</b><span>{f.descriptor}</span></div>
                  <h3 className="ll-flm__name">{f.name}<span style={{ color: f.bloom }}>.</span></h3>
                  <p data-ci="" className="ll-flm__pair">{f.pair}</p>
                  <div data-ci="" className="ll-flm__tag">{f.moment}</div>
                  <p data-ci="" className="ll-flm__pitch">{f.pitch}</p>
                  <div data-ci="" className="ll-flm__rule" />
                  <ul data-ci="" className="ll-spec ll-spec--sm">
                    {leadFirst(f).map((a) => <li key={a.id} className={a.id === f.lead ? "is-lead" : ""}><span className="ll-spec__mg">{a.mg}<small>mg</small></span><span>{a.name}</span>{a.id === f.lead && <em>Lead</em>}</li>)}
                  </ul>
                  <div data-ci="" className="ll-total ll-total--sm"><span>Active blend</span><b>{fmt(TOTAL_MG)}<small>mg</small></b></div>
                </article>
              ))}
            </div>
            <div className="ll-pager ll-pager--c">{FLAVORS.map((f, n) => <button type="button" key={f.id} className={n === mfi ? "is-on" : ""} onClick={() => deckTo(".ll-flm__rail", n)} aria-label={`Go to ${f.name}`}>{f.sku}</button>)}</div>
            <div className="ll-flm__moments">{FLAVORS.map((f) => <p key={f.id} className="ll-flm__moment">{f.moment}</p>)}</div>
          </div>
        </section>

        {/* ---------------- inside ---------------- */}
        <section id="ll-inside" className="ll-in">
          <div className="ll-in__head">
            <Eyebrow n="03" sep="·" cls="ll-eyebrow--bone ll-eyebrow--wide">Botanical actives</Eyebrow>
            <h2 className="ll-in__title">Inside.</h2>
            <div className="ll-in__pills">
              {ACTIVES.map((a, n) => <button type="button" key={a.id} className={n === ii ? "is-on" : ""} onClick={() => goIn(n)}>{a.pill}</button>)}
            </div>
          </div>
          <div className="ll-in__mid">
            <div className="ll-in__grid">
              <div className="ll-in__leftcol">
                <div className="ll-in__left" onPointerEnter={nameEnter} onPointerLeave={nameLeave}>
                  <h3 className="ll-in__name" key={iShown} aria-label={A.pill}>{A.lines.map((l, i) => <span key={i}>{l}</span>)}</h3>
                </div>
                <div className="ll-in__sci"><span className="ll-in__bot"><Botany stage={iShown} /></span><p>{A.latin}</p></div>
              </div>
              <div className="ll-in__can ll-in__can--d">
                <div className="ll-in__halo" aria-hidden="true" />
                <canvas />
              </div>
              <div className="ll-in__right">
                <div className="ll-in__counter">{A.counter}</div>
                <p className="ll-in__text">{A.text}</p>
                <div className="ll-in__facts">
                  <div className="ll-fact"><span>Source</span><b>{A.source}</b></div>
                  <div className="ll-fact"><span>Role</span><b>{A.role}</b></div>
                  <div className="ll-fact ll-in__dose"><div className="ll-fact__row"><span>Dose</span><span className="ll-in__dosev"><b>0</b><small>mg of {fmt(TOTAL_MG)}</small></span></div><div className="ll-in__dosebar"><i /></div></div>
                </div>
              </div>
            </div>
          </div>
          <div className="ll-inm">
            <div className="ll-in__can ll-in__can--m"><div className="ll-in__halo" aria-hidden="true" /><canvas /></div>
            <div className="ll-inm__rail" onScroll={deck(".ll-inm__rail", setMii)}>
              {ACTIVES.map((a) => (
                <article key={a.id} className="ll-inm__card">
                  <div className="ll-inm__top"><h3 aria-label={a.pill}>{a.pill}</h3><span>{a.counter}</span></div>
                  <p data-di="" className="ll-inm__sci">{a.latin}</p>
                  <p data-di="" className="ll-inm__text">{a.text}</p>
                  <div data-di="" className="ll-in__facts">
                    <div className="ll-fact"><span>Source</span><b>{a.source}</b></div>
                    <div className="ll-fact"><span>Role</span><b>{a.role}</b></div>
                    <div className="ll-fact"><div className="ll-fact__row"><span>Dose</span><span className="ll-in__dosev"><b>{a.mg}</b><small>mg of {fmt(TOTAL_MG)}</small></span></div><div className="ll-in__dosebar"><i /></div></div>
                  </div>
                </article>
              ))}
            </div>
            <div className="ll-pager ll-pager--c ll-pager--bone">{ACTIVES.map((a, n) => <button type="button" key={a.id} className={n === mii ? "is-on" : ""} onClick={() => deckTo(".ll-inm__rail", n)} aria-label={`Go to ${a.pill}`}>{String(n + 1).padStart(2, "0")}</button>)}</div>
          </div>
          <div className="ll-in__foot">Four botanical actives. Measured doses. Nothing else.</div>
        </section>

        {/* ---------------- story ---------------- */}
        <section id="ll-story" className="ll-st">
          <div className="ll-stm__intro">
            <Eyebrow n="04" cls="ll-eyebrow--story">Story</Eyebrow>
            <h2 className="ll-st__h2">{STORY.title}</h2>
            <p className="ll-st__p">{STORY.intro}</p>
          </div>
          <div className="ll-st__pin">
            <div className="ll-st__intro">
              <Eyebrow n="04" cls="ll-eyebrow--story">Story</Eyebrow>
              <h2 className="ll-st__h2">{STORY.title}</h2>
              <p className="ll-st__p">{STORY.intro}</p>
              <div className="ll-st__scroll"><span>Scroll</span><i /></div>
            </div>
            <div className="ll-st__chap">
              {STORY.chapters.map((c, n) => <span key={c.year} className="ll-st__ghost" aria-hidden="true" style={{ opacity: n === 0 ? 1 : 0 }}>{c.year.slice(2)}</span>)}
              {STORY.chapters.map((c, n) => (
                <div key={c.year} className="ll-st__figwrap" style={{ opacity: 1 }}>
                  <div className="ll-st__fig" style={{ opacity: n === 0 ? 1 : 0 }}>
                    <figure><img src={c.img} alt="" loading={n === 0 ? "eager" : "lazy"} /></figure>
                    <div className="ll-st__cap"><i />{c.caption}</div>
                  </div>
                </div>
              ))}
              <div className="ll-st__left">
                <div className="ll-st__text">
                  <div data-si="" className="ll-st__k">Chapter {String(sShown + 1).padStart(2, "0")}<span className="ll-dim">·</span><b>{C.year}</b></div>
                  <h3 data-si="" className="ll-st__h3">{C.title}</h3>
                  <div data-si="" className="ll-rule ll-rule--alp" />
                  <p data-si="" className="ll-st__t">{C.text}</p>
                </div>
              </div>
              <div className="ll-st__years">
                <span className="ll-st__bar"><i /></span>
                <ul>{STORY.chapters.map((c, n) => <li key={c.year}><button type="button" className={n === si ? "is-on" : ""} onClick={() => goSt(n)}>{c.year}</button></li>)}</ul>
              </div>
            </div>
          </div>
          <div className="ll-stm__track">
            <div className="ll-stm__sticky">
              {STORY.chapters.map((c, n) => <span key={c.year} className="ll-stm__ghost" aria-hidden="true" style={{ opacity: n === 0 ? 1 : 0 }}>{c.year.slice(2)}</span>)}
              {STORY.chapters.map((c, n) => <div key={c.year} className="ll-stm__fig" style={{ opacity: n === 0 ? 0.4 : 0 }}><img src={c.img} alt="" loading="lazy" /></div>)}
              <div className="ll-stm__text">
                <div className="ll-st__k">Chapter {String(msShown + 1).padStart(2, "0")}<span className="ll-dim">·</span><b>{MC.year}</b></div>
                <h3 className="ll-st__h3" key={`h${msShown}`}>{MC.title}</h3>
                <p className="ll-stm__p" key={`p${msShown}`}>{MC.text.split(" ").map((w, i) => <span key={i} data-w="">{w} </span>)}</p>
              </div>
              <div className="ll-stm__years">{STORY.chapters.map((c, n) => <span key={c.year} className={n === msi ? "is-on" : ""}>{c.year}</span>)}</div>
            </div>
          </div>
        </section>

        {/* ---------------- press ---------------- */}
        <section id="ll-press" className="ll-press">
          <div className="ll-wrap">
            <Eyebrow n="05" cls="ll-eyebrow--bone">Press, sample notes</Eyebrow>
            <h2 className="ll-press__title">{PRESS.title}</h2>
          </div>
          <div className="ll-wrap ll-press__grid">
            {PRESS.quotes.map((p) => (
              <figure key={p.by} className="ll-quote">
                <blockquote>&ldquo;{p.q}&rdquo;</blockquote>
                <figcaption>{p.by} <span>(sample)</span></figcaption>
              </figure>
            ))}
          </div>
          <div className="ll-press__band" aria-hidden="true">
            {[0, 1].map((r) => (
              <div key={r} className={`ll-press__track ${r ? "ll-press__track--2" : ""}`}>
                {[0, 1].map((k) => <div key={k} className="ll-press__set">{PRESS.names.map((n) => <span key={n} className="ll-press__name">{n}<i /></span>)}</div>)}
              </div>
            ))}
          </div>
          <p className="ll-sr">Sample publications: {PRESS.names.join(", ")}.</p>
        </section>

        {/* ---------------- shop ---------------- */}
        <section id="ll-shop" className="ll-shop">
          <div className="ll-shop__in">
            <div className="ll-shop__eyebrow"><Eyebrow n="06">Where to find it</Eyebrow></div>
            <h2 className="ll-shop__title">Find LULL. on a shelf, or order direct.</h2>
            <div id="ll-stockists" className="ll-cities" onPointerEnter={() => setOverList(true)} onPointerLeave={() => { setOverList(false); setHoverCity(null); }}>
              {STOCKISTS.map((c, n) => (
                <div key={c.city} className={`ll-city ${openCity === n ? "is-open" : ""}`} onPointerEnter={() => setHoverCity(n)}>
                  <button type="button" className="ll-city__head" onClick={() => setOpenCity(openCity === n ? -1 : n)} aria-expanded={openCity === n}>
                    <h3>{c.city}</h3>
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M6 9 L12 15 L18 9" /></svg>
                  </button>
                  <div className="ll-city__rule" />
                  <ul className="ll-city__list">
                    {c.shops.map(([name, addr]) => (
                      <li key={name} data-row="" className="ll-row">
                        <span className="ll-row__fill" />
                        <div className="ll-row__in"><span className="ll-row__txt"><b>{name}</b><span>{addr}</span></span><span className="ll-row__arr">→</span></div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="ll-shop__note">Sample stockists. These shops are invented for the replica.</p>
            <div className="ll-soon">
              <div className="ll-soon__k">Coming soon</div>
              <div className="ll-soon__list">{SOON.map((s, i) => <span key={s}>{i > 0 && <i>·</i>}{s}</span>)}</div>
            </div>
            <div className="ll-direct"><div className="ll-direct__rule ll-direct__rule--l" /><span className="ll-direct__label">Or order direct</span><div className="ll-direct__rule ll-direct__rule--r" /></div>
            <div className="ll-cards">
              {FLAVORS.map((f, n) => (
                <article key={f.id} className="ll-card">
                  <div className="ll-card__media"><div className="ll-card__glow" style={{ background: `radial-gradient(circle, ${f.bloom}88 0%, ${f.bloom}00 70%)` }} /><CanImg i={n} alt={`${f.number} ${f.name} can`} /></div>
                  <div className="ll-card__title"><b>{f.number}</b><span className="ll-dim">·</span><span className="ll-card__name">{f.name}</span></div>
                  <p className="ll-card__pair">{f.pair}</p>
                  <p className="ll-card__line">{f.line}</p>
                  <div className="ll-card__grow" />
                  <div className="ll-card__packs">{["4-pack", "12-pack"].map((p, k) => <button type="button" key={p} className={packs[n] === k ? "is-on" : ""} onClick={() => setPacks((a) => a.map((v, j) => (j === n ? k : v)))}>{p}</button>)}</div>
                  <div className="ll-card__price"><b>${packs[n] ? f.price * 3 - 6 : f.price}</b><span>AUD</span></div>
                  <p className="ll-card__save">Subscribe and save 15%</p>
                  <button type="button" className="ll-card__add" onClick={add} aria-label="Add to cart">Add to cart</button>
                  <button type="button" className="ll-card__sub" onClick={() => setCheckout(true)}>Subscribe instead <span>→</span></button>
                </article>
              ))}
            </div>
            <div className="ll-mshop">
              <div className="ll-mshop__k">The range</div>
              <h3 className="ll-mshop__title">Order direct.</h3>
              <div className="ll-mshop__row">
                {FLAVORS.map((f, n) => (
                  <button type="button" key={f.id} className="ll-mshop__item" onClick={() => setCheckout(true)}>
                    <span className="ll-mshop__media" style={{ background: `radial-gradient(circle at 50% 45%, ${f.bloom}66 0%, ${f.bloom}00 70%)` }}><CanImg i={n} alt={`${f.name} can`} /></span>
                    <span className="ll-mshop__name">{f.name}</span><span className="ll-mshop__price">${f.price}</span>
                    <span className="ll-mshop__view">View <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5 L16 12 L9 19" /></svg></span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="ll-preview" aria-hidden="true">
            {STOCKISTS.map((c, n) => (
              <div key={c.city} className="ll-preview__item" style={{ opacity: hoverCity === n ? 1 : 0 }}>
                <div className="ll-preview__bloom"><Bloom color={FLAVORS[n].bloom} size="150%" strong /></div>
                {snaps[n] && <img src={snaps[n]} alt="" />}
                <span>Pouring in {c.city}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- footer ---------------- */}
        <footer className="ll-foot">
          <div className="ll-foot__in">
            <div className="ll-foot__top">
              <div>
                <div className="ll-foot__k">Newsletter</div>
                <h2 className="ll-foot__title">Hear first when we pour in your city.</h2>
              </div>
              <div className="ll-foot__formcol">
                <form className="ll-foot__form" onSubmit={signUp} noValidate>
                  <label htmlFor="ll-mail" className="ll-sr">Email address</label>
                  <input id="ll-mail" type="email" placeholder="Email address" value={mail} onChange={(e) => setMail(e.target.value)} />
                  <button type="submit">Sign up</button>
                </form>
                <p className="ll-foot__msg" aria-live="polite">{mailMsg}</p>
              </div>
            </div>
            <div className="ll-foot__cols">
              <div className="ll-foot__brand"><Mark size={22} /><p>A botanical blend for calm, steady focus. Caffeine-free.</p></div>
              <div className="ll-foot__col"><div className="ll-foot__k">Site</div><ul>{[...NAV, ["Shop", "#ll-shop"]].map(([l, h]) => <li key={h}><a href={h} onClick={go(h)}>{l}</a></li>)}</ul></div>
              <div className="ll-foot__col ll-foot__col--legal"><div className="ll-foot__k">Legal</div><ul><li><a href="#top" onClick={go("#top")}>Privacy</a></li><li><a href="#top" onClick={go("#top")}>Terms</a></li></ul></div>
            </div>
            <div className="ll-foot__base"><span>© 2026 LULL. Drinks Co. (fictional)</span><span>Brewed in Hobart, Tasmania.</span></div>
            <p className="ll-foot__note">Design replica of drinkstill.nz, rebuilt for the Motion Library with an invented brand. Products, actives, doses, stockists, press notes and prices are samples, not real offers or health advice. Photography from Unsplash.</p>
          </div>
        </footer>
      </main>

      {/* cart drawer and sample checkout */}
      <div className={`ll-veil ${drawer ? "is-on" : ""}`} onClick={() => setDrawer(false)} aria-hidden="true" />
      <aside className={`ll-drawer ${drawer ? "is-open" : ""}`} aria-label="Cart" aria-hidden={!drawer}>
        <div className="ll-drawer__head"><h2>Cart <span>{cart}</span></h2><button type="button" onClick={() => setDrawer(false)} aria-label="Close cart"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5 5 L19 19 M19 5 L5 19" /></svg></button></div>
        <div className="ll-drawer__body">
          {cart === 0 ? (<><p className="ll-drawer__big">Your cart is empty.</p><p className="ll-drawer__small">Calm focus, by the case.</p></>)
            : (<><p className="ll-drawer__big">{cart} {cart === 1 ? "pack" : "packs"} in the cart.</p><p className="ll-drawer__small">This is a sample shop, nothing is sold.</p></>)}
          <div className="ll-drawer__btns">
            {cart > 0 && <button type="button" className="ll-btn" onClick={() => { setDrawer(false); setCheckout(true); }}>Checkout</button>}
            <button type="button" className="ll-drawer__cont" onClick={() => setDrawer(false)}>Continue</button>
          </div>
        </div>
      </aside>
      <div className={`ll-modal ${checkout ? "is-on" : ""}`} aria-hidden={!checkout} onClick={(e) => { if (e.target === e.currentTarget) setCheckout(false); }}>
        <div className="ll-modal__box" role="dialog" aria-label="Sample checkout">
          <button type="button" className="ll-modal__x" onClick={() => setCheckout(false)} aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5 5 L19 19 M19 5 L5 19" /></svg></button>
          <p className="ll-modal__k">Online ordering</p>
          <h3>A sample shop, for now.</h3>
          <p className="ll-modal__t">LULL. is an invented brand for a design replica, so nothing can be bought here. The form below shows the flow and sends nothing.</p>
          <form onSubmit={(e) => { e.preventDefault(); setCheckout(false); }}>
            <input aria-label="Email address" placeholder="Email address" type="email" />
            <button type="submit" className="ll-btn">Notify me</button>
          </form>
          <button type="button" className="ll-modal__link" onClick={(e) => { setCheckout(false); go("#ll-stockists")(e); }}>Find a stockist near you</button>
        </div>
      </div>
    </div>
  );
}
