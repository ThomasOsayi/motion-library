"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { CARS, IMAGES, MARQUES, SERVICES, STEPS, img } from "./content";

const TAGLINE = "Bespoke vehicles built on character, intent, and identity. Not simply modified.";
const COPPER = "rgb(204,75,55)";
const FG = "#f2f1ed";
const DIM = "rgba(242,241,237,0.18)";

/* ---------- small pieces ---------- */

function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 42 26" fill="currentColor" aria-hidden="true">
      <path d="M0 26 L9 0 H15 L6 26 Z" />
      <path d="M27 26 L36 0 H42 L33 26 Z" />
      <path d="M10 15 H32 L30.4 19.5 H8.4 Z" />
    </svg>
  );
}

function Logo({ word = true }: { word?: boolean }) {
  return (
    <span className="logo">
      <Mark />
      {word && (
        <span className="logo-word" aria-label="Halden">
          {"HALDEN".split("").map((c, i) => (
            <span className="lw" key={i} aria-hidden="true">{c}</span>
          ))}
        </span>
      )}
    </span>
  );
}

function Socials() {
  return (
    <div className="socials" aria-label="Social links">
      <a href="#" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3.3 6.8H5v8.4h2.3V9.8ZM6.2 6a1.3 1.3 0 1 0 0 2.7 1.3 1.3 0 0 0 0-2.7Zm12.8 7.4c0-2.3-1.2-3.8-3.3-3.8-1.1 0-1.9.6-2.2 1.2V9.8h-2.2v8.4h2.3v-4.4c0-1.1.4-1.9 1.4-1.9s1.4.8 1.4 2v4.3H19v-4.8Z" /></svg>
      </a>
      <a href="#" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" /></svg>
      </a>
      <a href="#" aria-label="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 12 2Z" /></svg>
      </a>
    </div>
  );
}

function Btn({ children, href = "#contact" }: { children: React.ReactNode; href?: string }) {
  return (
    <a className="btn" href={href}>
      <span>{children}</span>
    </a>
  );
}

/** Splits text into word-wrapped character spans for the copper sweep reveal. */
function Sweep({ text, as: Tag = "h2", className = "" }: { text: string; as?: "h2" | "h3"; className?: string }) {
  return (
    <Tag className={`sweep ${className}`} aria-label={text}>
      {text.split(" ").map((w, wi, arr) => (
        <span className="sw-word" key={wi} aria-hidden="true">
          {w.split("").map((c, ci) => (
            <span className="sw" key={ci}>{c}</span>
          ))}
          {wi < arr.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span className={`wd ${className}`} key={i}>{w}{" "}</span>
      ))}
    </>
  );
}

function Letters({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h2 className={`letters ${className}`} data-reveal="letters" aria-label={text}>
      {text.split("").map((c, i) => (
        <span className="ch" key={i} aria-hidden="true">{c === " " ? " " : c}</span>
      ))}
    </h2>
  );
}

/** Scrubbed copper sweep: chars go dim -> copper -> white as the trigger scrolls through. */
function sweepTween(chars: Element[] | NodeListOf<Element>, st: ScrollTrigger.Vars) {
  const list = gsap.utils.toArray<HTMLElement>(chars);
  gsap.set(list, { color: DIM });
  const tl = gsap.timeline({ scrollTrigger: { scrub: true, ...st } });
  const each = 1 / Math.max(list.length, 1);
  tl.to(list, { color: COPPER, duration: each * 3, stagger: each, ease: "none" }, 0).to(
    list,
    { color: FG, duration: each * 3, stagger: each, ease: "none" },
    each * 3
  );
  return tl;
}

/* ---------- reveal boxes ----------
   A resizing overflow:hidden box whose inner layer is counter-offset so content stays put.
   Used instead of animated clip-path: Chrome can mis-paint clip-path on large sticky
   layers mid-scroll, while plain layout changes always repaint correctly. */
type Box = { t: number; r: number; b: number; l: number };
function makeBox(win: HTMLElement, start: Box) {
  const inner = win.querySelector<HTMLElement>(".bx-inner");
  const p = { ...start };
  const apply = () => {
    const host = win.parentElement;
    if (!host || !inner) return;
    const W = host.clientWidth;
    const H = host.clientHeight;
    const L = (p.l / 100) * W, T = (p.t / 100) * H, R = (p.r / 100) * W, B = (p.b / 100) * H;
    win.style.left = `${L}px`;
    win.style.top = `${T}px`;
    win.style.width = `${Math.max(0, W - L - R)}px`;
    win.style.height = `${Math.max(0, H - T - B)}px`;
    inner.style.left = `${-L}px`;
    inner.style.top = `${-T}px`;
    inner.style.width = `${W}px`;
    inner.style.height = `${H}px`;
  };
  apply();
  return { p, apply };
}

/* ---------- page ---------- */

export default function Site() {
  const [entered, setEntered] = useState(false);
  const [gateReady, setGateReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const [step, setStep] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Lenis + ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.stop();
    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      headerRef.current?.classList.toggle("is-scrolled", l.scroll > 80);
    });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.scrollTo(0, 0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Intro gate: the tagline is revealed by the visitor's own scrolling
  useEffect(() => {
    if (entered) return;
    const words = gsap.utils.toArray<HTMLElement>(".gate .word");
    const bar = document.querySelector<HTMLElement>(".gate-progress i");
    const N = words.length;
    let target = 0;
    let cur = 0;
    let raf = 0;
    let done = false;
    let lastTouch = 0;
    const push = (d: number) => {
      target = Math.min(1, Math.max(0, target + d));
    };
    const onWheel = (e: WheelEvent) => push(e.deltaY / 2200);
    const onTouchStart = (e: TouchEvent) => (lastTouch = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0].clientY;
      push((lastTouch - y) / 900);
      lastTouch = y;
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) push(0.12);
    };
    const loop = () => {
      cur += (target - cur) * 0.09;
      words.forEach((w, i) => {
        const t = Math.min(1, Math.max(0, cur * (N + 1.5) - i));
        w.style.opacity = String(t);
        w.style.filter = `blur(${(1 - t) * 9}px)`;
      });
      if (bar) bar.style.transform = `scaleX(${cur})`;
      if (!done && cur > 0.985) {
        done = true;
        setGateReady(true);
      }
      raf = requestAnimationFrame(loop);
    };
    gsap.fromTo(".gate .logo", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power3.out" });
    gsap.set(headerRef.current, { autoAlpha: 0 });
    gsap.set(".hero-car", { filter: "brightness(0)" });
    gsap.set(".hero-title .wd, .manifesto .wd", { opacity: 0, filter: "blur(12px)", y: 14 });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [entered]);

  const enter = useCallback(() => {
    gsap
      .timeline({
        onComplete: () => {
          setEntered(true);
          lenisRef.current?.start();
          ScrollTrigger.refresh();
        },
      })
      .to(".gate-actions", { opacity: 0, duration: 0.5 })
      .to(headerRef.current, { autoAlpha: 1, duration: 0.8 }, 0)
      .fromTo(".header .lw", { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.07 }, 0.4)
      .to(".gate .logo", { opacity: 0, duration: 0.3 }, 0.4)
      .to(".gate .word", { opacity: 0, filter: "blur(10px)", duration: 0.5, stagger: 0.07, ease: "power1.in" }, 0.6)
      .to(".gate-progress", { opacity: 0, duration: 0.4 }, 0.6)
      .set(".gate", { pointerEvents: "none" })
      .to(".gate", { opacity: 0, duration: 0.4 })
      .to(".hero-car", { filter: "brightness(1)", duration: 3.2, stagger: 0.15, ease: "power2.inOut", clearProps: "filter" }, "-=0.2");
  }, []);

  // Scroll-driven choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      /* HERO: title -> push into centre car -> cabin -> manifesto -> approach window */
      const boxes: { apply: () => void }[] = [];
      const damage = document.querySelector<HTMLElement>(".repaint");
      let flip = false;
      const win = makeBox(document.querySelector<HTMLElement>(".approach-win")!, { t: 50, r: 50, b: 50, l: 50 });
      boxes.push(win);
      const h = gsap.timeline({
        scrollTrigger: { trigger: ".hero-wrap", start: "top top", end: "bottom bottom", scrub: 0.8 },
        defaults: { ease: "none" },
        // Some Windows GPU drivers mis-place Chromium's partial-repaint region (bottom-left
        // anchored), leaving stale pixels elsewhere. Nudging a full-screen layer every frame
        // forces a whole-viewport repaint while this sequence animates.
        onUpdate: () => {
          flip = !flip;
          if (damage) damage.style.opacity = flip ? "0.999" : "1";
        },
      });
      h.to(".hero-title .wd", { opacity: 1, filter: "blur(0px)", y: 0, stagger: 0.12, duration: 0.5, ease: "power2.out" }, 0)
        .to(".hero-cars", { yPercent: 8, scale: 1.06, duration: 1.4 }, 0)
        .fromTo(".hero-lede", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 0.7)
        .to(".hero-title .wd", { opacity: 0, filter: "blur(14px)", stagger: 0.08, duration: 0.45, ease: "power1.in" }, 1.75)
        .to(".hero-lede", { opacity: 0, filter: "blur(8px)", duration: 0.5 }, 1.75)
        .to(".hero-car.l", { xPercent: -140, opacity: 0, duration: 2, ease: "power2.in" }, 1.8)
        .to(".hero-car.r", { xPercent: 140, opacity: 0, duration: 2, ease: "power2.in" }, 1.8)
        .to(".hero-car.c", { scale: 4.2, duration: 2.2, ease: "power3.in" }, 1.8)
        .fromTo(".hero-cabin", { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" }, 3.5)
        .to(".hero-car.c", { opacity: 0, duration: 0.5 }, 3.9)
        .to(".manifesto .wd", { opacity: 1, filter: "blur(0px)", y: 0, stagger: 0.1, duration: 0.5, ease: "power2.out" }, 4.4)
        .to(".hero-cabin", { opacity: 0, duration: 1 }, 5.3)
        .fromTo(win.p, { t: 50, r: 50, b: 50, l: 50 }, { t: 41, r: 39, b: 41, l: 39, duration: 0.5, ease: "power2.out", onUpdate: win.apply, immediateRender: false }, 6.1)
        .fromTo(win.p, { t: 41, r: 39, b: 41, l: 39 }, { t: 0, r: 0, b: 0, l: 0, duration: 3.2, ease: "sine.inOut", onUpdate: win.apply, immediateRender: false }, 6.6)
        .fromTo(".approach-img", { scale: 1.35 }, { scale: 1, duration: 3.2, ease: "sine.inOut" }, 6.6)
        .to(".manifesto", { opacity: 0, filter: "blur(8px)", duration: 1.2 }, 6.8)
        .to({}, { duration: 1.4 });

      /* Generic reveals */
      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.from(el, { opacity: 0, y: 24, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="letters"]').forEach((el) => {
        gsap.from(el.querySelectorAll(".ch"), {
          yPercent: 110,
          opacity: 0,
          duration: 1,
          stagger: 0.035,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        gsap.from(el.querySelectorAll(".line > span"), {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      /* STEPS: sticky frame left, text scrolls right, next image grows from centre */
      const blocks = gsap.utils.toArray<HTMLElement>(".step");
      const frames = gsap.utils.toArray<HTMLElement>(".steps-img");
      blocks.forEach((b, i) => {
        ScrollTrigger.create({ trigger: b, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setStep(i) });
        sweepTween(b.querySelectorAll(".sw"), { trigger: b, start: "top 80%", end: "top 30%" });
        if (i > 0) {
          const bx = makeBox(frames[i], { t: 50, r: 50, b: 50, l: 50 });
          boxes.push(bx);
          gsap.fromTo(
            bx.p,
            { t: 50, r: 50, b: 50, l: 50 },
            { t: 0, r: 0, b: 0, l: 0, ease: "none", onUpdate: bx.apply, scrollTrigger: { trigger: b, start: "top 95%", end: "top 25%", scrub: true } }
          );
          gsap.fromTo(
            frames[i].querySelector("img"),
            { scale: 1.4 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: b, start: "top 95%", end: "top 25%", scrub: true } }
          );
        }
      });

      /* STATEMENT */
      sweepTween(document.querySelectorAll(".statement .sw"), { trigger: ".statement", start: "top 75%", end: "bottom 70%" });
      gsap.fromTo(
        ".statement-card",
        { yPercent: 35 },
        { yPercent: -35, ease: "none", scrollTrigger: { trigger: ".statement", start: "top bottom", end: "bottom top", scrub: true } }
      );

      /* SERVICES: split screen, sticky media wipes up */
      const sblocks = gsap.utils.toArray<HTMLElement>(".svc");
      const simgs = gsap.utils.toArray<HTMLElement>(".svc-img");
      sblocks.forEach((b, i) => {
        sweepTween(b.querySelectorAll(".sw"), { trigger: b, start: "top 80%", end: "top 30%" });
        if (i > 0 && simgs[i]) {
          const bx = makeBox(simgs[i], { t: 100, r: 0, b: 0, l: 0 });
          boxes.push(bx);
          gsap.fromTo(
            bx.p,
            { t: 100, r: 0, b: 0, l: 0 },
            { t: 0, r: 0, b: 0, l: 0, ease: "none", onUpdate: bx.apply, scrollTrigger: { trigger: b, start: "top bottom", end: "top top", scrub: true } }
          );
          gsap.fromTo(
            simgs[i].querySelector("img"),
            { scale: 1.25, yPercent: 8 },
            { scale: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "top top", scrub: true } }
          );
        }
      });

      /* ORDINARY -> car drives through -> ENDS HERE */
      const o = gsap.timeline({
        scrollTrigger: { trigger: ".ord", start: "top top", end: "bottom bottom", scrub: 0.6 },
        defaults: { ease: "none" },
      });
      gsap.set(".ord-word .sw, .ord-end .sw", { color: DIM });
      o.to(".ord-word .sw", { color: COPPER, stagger: 0.04, duration: 0.1 }, 0)
        .to(".ord-word .sw", { color: FG, stagger: 0.04, duration: 0.1 }, 0.08)
        .fromTo(".ord-car", { y: () => window.innerHeight * 1.05 }, { y: () => -window.innerHeight * 1.45, duration: 1 }, 0.25)
        .to(".ord-word", { opacity: 0, duration: 0.05 }, 0.55)
        .to(".ord-end", { opacity: 1, duration: 0.05 }, 0.6)
        .to(".ord-end .sw", { color: COPPER, stagger: 0.03, duration: 0.08 }, 0.62)
        .to(".ord-end .sw", { color: FG, stagger: 0.03, duration: 0.08 }, 0.68)
        .fromTo(".ord-end p", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.1 }, 0.78);

      /* Panels parallax */
      gsap.utils.toArray<HTMLElement>(".panel-img").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -10 },
          { yPercent: 10, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });

      /* Footer */
      gsap.fromTo(
        ".foot-cars",
        { yPercent: 30, opacity: 0.3 },
        { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".footer", start: "top 90%", end: "bottom bottom", scrub: true } }
      );
      sweepTween(document.querySelectorAll(".foot-title .sw"), { trigger: ".footer", start: "top 70%", end: "top 20%" });

      ScrollTrigger.addEventListener("refresh", () => boxes.forEach((b) => b.apply()));

      // Auto-play (?play=1): skip the gate and loop the approach-window transition slowly,
      // driven by real page scrolling, so it can be observed on any machine without input.
      if (new URLSearchParams(location.search).has("play")) {
        const go = () => {
          const st = h.scrollTrigger;
          if (!st) return;
          const span = st.end - st.start;
          const a0 = st.start + span * (5.9 / 11.4);
          const a1 = st.start + span * (9.9 / 11.4);
          const t0 = performance.now();
          const step = (t: number) => {
            const k = ((t - t0) / 16000) % 1;
            const y = a0 + (a1 - a0) * (k < 0.85 ? k / 0.85 : 1);
            lenisRef.current?.scrollTo(y, { immediate: true, force: true });
            requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        };
        setTimeout(() => {
          document.querySelector<HTMLButtonElement>(".gate-btns button")?.click();
          setTimeout(go, 5500);
        }, 800);
      }

      // Debug readout (?debug=1): live values that drive the approach window
      if (new URLSearchParams(location.search).has("debug")) {
        const el = document.createElement("pre");
        el.style.cssText = "position:fixed;left:8px;bottom:24px;z-index:9999;background:#000c;color:#0f0;font:12px/1.4 monospace;padding:8px;margin:0;pointer-events:none;white-space:pre";
        document.body.appendChild(el);
        const w = document.querySelector<HTMLElement>(".approach-win")!;
        const tick = () => {
          const r = w.getBoundingClientRect();
          const host = w.parentElement!;
          const st = h.scrollTrigger;
          el.textContent = [
            `build 4 | ${navigator.userAgent.match(/(Edg|Chrome)\/[\d.]+/g)?.join(" ")}`,
            `viewport ${innerWidth}x${innerHeight} dpr ${devicePixelRatio} scrollY ${Math.round(scrollY)}`,
            `host ${host.clientWidth}x${host.clientHeight} top ${Math.round(host.getBoundingClientRect().top)}`,
            `p t${win.p.t.toFixed(1)} r${win.p.r.toFixed(1)} b${win.p.b.toFixed(1)} l${win.p.l.toFixed(1)}`,
            `style ${w.style.left} ${w.style.top} ${w.style.width} ${w.style.height}`,
            `rect L${Math.round(r.left)} T${Math.round(r.top)} W${Math.round(r.width)} H${Math.round(r.height)}`,
            `tl ${h.progress().toFixed(3)} st ${st ? st.progress.toFixed(3) : "-"} ${st ? Math.round(st.start) + "-" + Math.round(st.end) : ""}`,
          ].join("\n");
          requestAnimationFrame(tick);
        };
        tick();
      }

      /* Page progress */
      gsap.fromTo(
        ".progress i",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true } }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!entered) return;
    if (menu) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [menu, entered]);

  const toTop = () => lenisRef.current?.scrollTo(0, { duration: 2.4 });

  return (
    <div ref={root} className={`site atelier ${entered ? "is-entered" : ""}`}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="carbon" aria-hidden="true"><div className="carbon-sheen" /></div>

      {/* Intro gate */}
      {!entered && (
        <div className="gate" role="dialog" aria-label="Enter site">
          <div className="gate-top"><Logo word={false} /></div>
          <p className="gate-tagline">
            {TAGLINE.split(" ").map((w, i) => (
              <span className="word" key={i}>{w} </span>
            ))}
          </p>
          <div className={`gate-actions ${gateReady ? "ready" : ""}`}>
            <div className="gate-btns">
              <button onClick={enter} tabIndex={gateReady ? 0 : -1}>Accept &amp; Enter</button>
              <button onClick={enter} tabIndex={gateReady ? 0 : -1}>Decline &amp; Enter</button>
            </div>
            <p className="gate-note">This demo sets no analytics cookies. Either choice enters the site.</p>
          </div>
          <div className="gate-progress"><i /></div>
          <p className="gate-hint" aria-hidden="true">Scroll</p>
        </div>
      )}

      {/* Header */}
      <header className="header" ref={headerRef}>
        <Socials />
        <a href="#" className="header-logo" aria-label="Halden home" onClick={(e) => { e.preventDefault(); toTop(); }}>
          <Logo />
        </a>
        <button className="nav-btn" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="menu">
          <span>Navigate</span>
          <i className="burger"><b /><b /></i>
        </button>
      </header>

      {/* Menu */}
      <div id="menu" className={`menu ${menu ? "open" : ""}`} aria-hidden={!menu}>
        <div className="menu-bg" aria-hidden="true"><span /><span /><span /></div>
        <div className="menu-top">
          <Socials />
          <Logo />
          <button className="menu-close" onClick={() => setMenu(false)}>
            <span>Close</span>
            <svg viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.4"><path d="M1 1l12 12M13 1L1 13" /></svg>
          </button>
        </div>
        <nav className="menu-links">
          {["Builds", "Stock", "Contact"].map((l, i) => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ transitionDelay: `${menu ? 0.25 + i * 0.08 : 0}s` }} onClick={() => setMenu(false)}>
              <span>{l}</span>
            </a>
          ))}
        </nav>
        <div className="menu-sub"><a href="#">Legal</a><a href="#">Cookie settings</a></div>
        <div className="menu-foot"><span>© 2026 Halden Atelier</span><span>Fictional demo build</span></div>
      </div>

      <main id="main">
        {/* HERO sequence */}
        <section className="hero-wrap">
          <div className="hero-sticky">
            <div className="repaint" aria-hidden="true" />
            <div className="hero-cabin">
              <img src={img(IMAGES.cabin, 2200)} alt="" />
            </div>
            <h1 className="hero-title serif"><Words text="For Those Who" /><br /><Words text="Refuse Ordinary" /></h1>
            <div className="hero-cars">
              <img className="hero-car l" src={CARS.left} alt="Dark SUV, front view" />
              <img className="hero-car c" src={CARS.center} alt="White performance hatch, front view" />
              <img className="hero-car r" src={CARS.right} alt="Black coupe with red accents, front view" />
            </div>
            <p className="hero-lede">A private automotive atelier for bespoke styling, performance and craft.</p>
            <div className="manifesto">
              <h2 className="serif"><Words text="We Don’t Modify Cars" /><br /><Words text="We Build Them For You" /></h2>
            </div>
            <div className="approach-win">
             <div className="bx-inner">
              <img className="approach-img" src={img(IMAGES.approach, 2400)} alt="" />
              <div className="approach-shade" />
              <h2 className="serif approach-title">Our<br />Approach To<br />Every Build</h2>
              <div className="approach-copy">
                <p>Every decision is deliberate. Every detail answers to your taste, your lifestyle and your standards.</p>
                <Btn>Start your project</Btn>
              </div>
              <div className="marquee" aria-hidden="true">
                <div className="marquee-track">
                  {[...MARQUES, ...MARQUES].map((m, i) => (
                    <span key={i} className={`mq mq-${m.style}`}>{m.name}</span>
                  ))}
                </div>
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* STEPS */}
        <section className="steps">
          <div className="steps-bg" aria-hidden="true">
            <div className="steps-bg-sticky">
              {STEPS.map((s, i) => (
                <div key={s.title} className="steps-bg-layer" data-active={i === step}>
                  <img src={img(s.image, 48)} alt="" />
                </div>
              ))}
            </div>
          </div>
          <div className="steps-cols">
            <div className="steps-left">
              <div className="steps-sticky">
                <div className="steps-frame">
                  {STEPS.map((s) => (
                    <div key={s.title} className="steps-img">
                      <div className="bx-inner"><img src={img(s.image, 1400)} alt={s.title} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="steps-right">
              {STEPS.map((s, i) => (
                <div key={s.title} className="step">
                  <div className="count"><span>{String(i + 1).padStart(2, "0")}</span> / {String(STEPS.length).padStart(2, "0")}</div>
                  <Sweep as="h3" className="serif h2" text={s.title} />
                  <p>{s.body}</p>
                  <Btn>Start your project</Btn>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="statement">
          <div className="statement-main">
            <Sweep className="serif statement-text" text="A car should speak before it moves. Every line, every material, every finish is chosen." />
            <div className="statement-side" data-reveal="fade">
              <p>
                Our services are shaped with intent, from exterior styling and interior refinement to performance,
                detailing and bespoke finishes. Each one sharpens the car’s character without overpowering it.
              </p>
              <Btn>Start your project</Btn>
            </div>
          </div>
          <div className="statement-card"><img src={img(IMAGES.statement, 1000)} alt="Wheel detail on a dark car" /></div>
        </section>

        {/* SERVICES */}
        <section className="svcs">
          <div className="svcs-text">
            {SERVICES.map((s) => (
              <div key={s.title} className="svc">
                <img className="svc-inline" src={img(s.image, 900)} alt="" />
                <div className="eyebrow">Service</div>
                <Sweep as="h3" className="serif h2" text={s.title} />
                <p>{s.body}</p>
                <Btn>Start your project</Btn>
              </div>
            ))}
          </div>
          <div className="svcs-media">
            <div className="svcs-sticky">
              {SERVICES.map((s) => (
                <div key={s.title} className="svc-img">
                  <div className="bx-inner"><img src={img(s.image, 1600)} alt={s.title} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ORDINARY / ENDS HERE */}
        <section className="ord">
          <div className="ord-sticky">
            <Sweep className="serif ord-word" text="Ordinary" />
            <div className="ord-end">
              <Sweep className="serif" text="Ends Here" />
              <p>Complete expressions of taste, intent and individuality, shaped through detail, restraint and presence.</p>
            </div>
            <img className="ord-car" src={CARS.top} alt="Red car seen from above" />
          </div>
        </section>

        {/* BUILDS */}
        <section className="panel" id="builds">
          <img className="panel-img" src={img(IMAGES.builds, 2400)} alt="Red sports car headlight detail" />
          <div className="panel-shade" />
          <div className="panel-copy">
            <Letters className="serif h2" text="Previous Builds" />
            <p data-reveal="fade">A collection of past commissions, shaped by craft, character and the people behind the wheel.</p>
            <div data-reveal="fade"><Btn href="#builds">Explore builds</Btn></div>
          </div>
        </section>

        {/* STOCK */}
        <section className="panel" id="stock">
          <img className="panel-img" src={img(IMAGES.stock, 2400)} alt="Line of performance cars parked at night" />
          <div className="panel-shade" />
          <div className="panel-copy">
            <Letters className="serif h2" text="Available Stock" />
            <p data-reveal="fade">Finished builds ready for a new owner. Refined with intent, engineered with purpose.</p>
            <div data-reveal="fade"><Btn href="#stock">Browse stock</Btn></div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer" id="contact">
          <div className="foot-top">
            <div className="eyebrow" data-reveal="fade">Are you ready to</div>
            <Sweep className="serif foot-title" text="Refuse" />
            <h2 className="serif foot-title dim">Ordinary</h2>
          </div>
          <div className="foot-cars" aria-hidden="true">
            <img src={CARS.left} alt="" />
            <img src={CARS.center} alt="" />
            <img src={CARS.right} alt="" />
          </div>
          <div className="foot-bar">
            <span>© 2026 Halden Atelier. Fictional demo.</span>
            <button className="btn" onClick={toTop}><span>Back to top</span></button>
            <span>Photography via Unsplash</span>
          </div>
        </footer>
      </main>

      <div className="progress" aria-hidden="true"><i /></div>
    </div>
  );
}
