"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeGlowField, type GlowSpec } from "@/lib/patterns/glow-field";
import { steppedTitleSet, steppedTitleIn } from "@/lib/patterns/stepped-title";
import { makeCurtainMenu } from "@/lib/patterns/curtain-menu";
import Seal, { SealMark } from "./Seal";
import { U, IMG, ABOUT_COPY, CLASS_GROUPS, ALL_CLASSES, WORDS, NOTES, BIO, CONTACT, BOOK, TEACHER } from "./content";

gsap.registerPlugin(ScrollTrigger);

const pad2 = (n: number) => String(n).padStart(2, "0");

function ArrowDown({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 36" aria-hidden>
      <path d="M12 2 V33" />
      <path d="M3.5 24.5 C8 26 11 29.5 12 33.5 C13 29.5 16 26 20.5 24.5" />
    </svg>
  );
}

function ArrowSide({ dir }: { dir: "l" | "r" }) {
  return (
    <svg viewBox="0 0 40 24" aria-hidden style={dir === "l" ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M2 12 H37" />
      <path d="M26 2.5 C28 7 32 10.5 37.5 12 C32 13.5 28 17 26 21.5" />
    </svg>
  );
}

function Loc({ text }: { text: string }) {
  return (
    <div className="sh-loc">
      <div className="sh-loc-c"><i className="o" /><i className="p" /><i className="n" /></div>
      <div>{text}</div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [note, setNote] = useState(0);
  const [darkSide, setDarkSide] = useState<"l" | "r">("r");
  const firstSlide = useRef(true);
  const firstNote = useRef(true);

  const cur = ALL_CLASSES[slide];
  const group = CLASS_GROUPS.find((g) => g.id === cur.g)!;

  useEffect(() => {
    const R = root.current!;
    const q = <T extends HTMLElement = HTMLElement>(s: string) => R.querySelector(s) as T;
    const qa = <T extends HTMLElement = HTMLElement>(s: string) => [...R.querySelectorAll(s)] as T[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const skipIntro = RM || params.get("intro") === "0";
    let alive = true;
    const html = document.documentElement;
    const offs: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window | HTMLElement, ev: K | string, fn: (e: any) => void, opt?: AddEventListenerOptions) => {
      t.addEventListener(ev as string, fn, opt);
      offs.push(() => t.removeEventListener(ev as string, fn, opt));
    };

    /* smooth scroll */
    let lenis: Lenis | null = null;
    let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    /* hero glows: gold and smoke discs, breathing and drifting against the pointer */
    const glowSpecs = (): GlowSpec[] => {
      const w = innerWidth;
      const big = w >= 1440, mid = w <= 991, tiny = w <= 479;
      const f = (a: [number, number]): [number, number] => (mid ? [0, 0] : a); // pointer drift only on desktop, as the reference
      return [
        { color: "#c5af81", alpha: 0.9, size: mid ? "80vh" : big ? "50vw" : "60vw", pos: { left: tiny ? "0%" : "15%", top: mid ? "5%" : "7%" }, followX: f([-30, 70]), followY: f([-70, 30]), reach: 1 },
        { color: "#111111", alpha: 0.36, size: mid ? "60vh" : big ? "33.333vw" : "40vw", pos: { right: tiny ? "0%" : "20%", bottom: mid ? "0%" : "19%" }, followX: f([40, -60]), followY: f([60, -60]), pulse: { delay: 0.2 }, reach: 1 },
      ];
    };
    const hero = q(".sh-hero");
    const field = makeGlowField(hero, glowSpecs(), { smoothing: 0.96, rest: [0.4, 0.25], still: RM, className: "sh-glow-layer", pointerTarget: hero });
    const sizeGlows = () => field.update(glowSpecs());
    on(window, "resize", sizeGlows);

    /* menu */
    const menu = makeCurtainMenu({
      panel: q(".sh-menu"),
      rows: qa(".sh-menu-row"),
      extras: [q(".sh-menu-cta"), q(".sh-menu-links")],
      burger: {
        el: q(".sh-burger"),
        top: q(".sh-bl-top"),
        bottom: q(".sh-bl-bot"),
        ring: q(".sh-burger-ring"),
        crossWrap: q(".sh-burger-x"),
        crossTop: q(".sh-bx-top"),
        crossBottom: q(".sh-bx-bot"),
      },
      reduced: RM,
      onState: (open) => {
        R.classList.toggle("sh-menu-open", open);
        if (lenis) { if (open) lenis.stop(); else lenis.start(); }
      },
    });
    const burger = q(".sh-burger");
    on(burger, "click", (e: MouseEvent) => { e.preventDefault(); menu.toggle(); });
    if (FINE) {
      on(burger, "mouseenter", () => { if (!menu.isOpen) menu.hoverIn(); });
      on(burger, "mouseleave", () => { if (!menu.isOpen) menu.hoverOut(); });
    }
    on(window, "keydown", (e: KeyboardEvent) => { if (e.key === "Escape" && menu.isOpen) menu.close(); });

    /* in-page "page transition": dark curtain rises, we jump, it fades */
    const curtain = q(".sh-transition");
    const jumpTo = (hash: string) => {
      const el = hash === "#top" ? null : R.querySelector<HTMLElement>(hash);
      const go = () => {
        const top = el ? el.getBoundingClientRect().top + scrollY : 0;
        if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
        else window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
        ScrollTrigger.update();
      };
      if (menu.isOpen) menu.close();
      if (RM) { go(); return; }
      gsap.timeline()
        .set(curtain, { display: "block", yPercent: 101, opacity: 1 })
        .to(curtain, { yPercent: 0, duration: 1, ease: "quint.inOut" })
        .add(go)
        .to(curtain, { opacity: 0, duration: 0.4, delay: 0.4 })
        .set(curtain, { display: "none" });
    };
    on(R, "click", (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-jump]");
      if (!a) return;
      e.preventDefault();
      jumpTo(a.getAttribute("href") || "#top");
    });

    const ctx = gsap.context(() => {
      /* loader + hero page-in */
      const rows = qa(".sh-ht-row");
      const loader = q(".sh-loader");
      const nav = q(".sh-nav-in");
      if (skipIntro) {
        gsap.set(loader, { display: "none" });
      } else {
        html.style.overflow = "hidden";
        lenis?.stop();
        steppedTitleSet(rows);
        gsap.set([".sh-ht4", ".sh-ht5", ".sh-hero-cta", nav], { opacity: 0 });
        field.layer.style.opacity = "0";
        const ring = q<HTMLElement>(".sh-loader-full") as unknown as SVGCircleElement;
        const len = 2 * Math.PI * 94.5;
        gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
        const count = q(".sh-loader-count");
        const num = q(".sh-loader-num");
        const c = { v: 0 };
        const tl = gsap.timeline();
        tl.set(count, { y: "-0.5em", opacity: 0 })
          .set(".sh-loader-logo", { opacity: 0 })
          .to(count, { y: 0, opacity: 1, duration: 0.3, ease: "quart.out" }, 0)
          .to(".sh-loader-logo", { opacity: 1, duration: 0.3, ease: "quart.out" }, 0)
          .to(c, { v: 100, duration: 3, ease: "sine.inOut", onUpdate: () => { num.textContent = String(Math.round(c.v)); } }, 0)
          .to(ring, { strokeDashoffset: 0, duration: 3, ease: "sine.inOut" }, 0)
          .to(".sh-loader-mark", { rotation: 142, transformOrigin: "50% 52%", duration: 3 }, 0)
          .to([count, ".sh-loader-logo"], { opacity: 0, duration: 0.5, ease: "quart.out" }, 2.7)
          .to(count, { y: "-2em", duration: 0.5, ease: "quart.out" }, 2.7)
          .to(loader, { yPercent: -100, duration: 0.5, ease: "quart.out" }, 3.2)
          .set(loader, { display: "none" })
          .add(() => field.fadeIn(1), 2.2)
          .add(steppedTitleIn(rows), 2.2)
          .to([".sh-ht4", ".sh-hero-cta"], { opacity: 1, duration: 0.5 }, 2.9)
          .to(".sh-ht5", { opacity: 1, duration: 0.5 }, 3.2)
          .to(nav, { opacity: 1, duration: 0.5 }, 3.4)
          .add(() => { html.style.overflow = ""; lenis?.start(); }, 3.4);
      }

      if (RM) return;

      /* parallax, locomotive style: [data-speed] (>0 moves faster than the page) */
      qa("[data-speed]").forEach((el) => {
        const s = parseFloat(el.dataset.speed || "0");
        const isImg = el.tagName === "IMG";
        const from = isImg ? { yPercent: s * 5 } : { y: s * 45 };
        const to = isImg ? { yPercent: -s * 5 } : { y: -s * 45 };
        gsap.fromTo(el, from, { ...to, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 992px)", () => {
        /* class cards drift sideways as they pass (horizontal speed -4) */
        qa(".sh-cls-item-in").forEach((el) => {
          gsap.fromTo(el, { x: "-12vw" }, { x: "12vw", ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
        qa("[data-hx]").forEach((el) => {
          gsap.fromTo(el, { x: "3vw" }, { x: "-6vw", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });

      /* classes glow sphere: 0 -> .5 -> .5 -> 0 across the section */
      gsap.timeline({ scrollTrigger: { trigger: ".sh-cls", start: "top bottom", end: "bottom top", scrub: true } })
        .fromTo(".sh-cls-glow", { opacity: 0 }, { opacity: 0.5, duration: 10, ease: "none" })
        .to(".sh-cls-glow", { opacity: 0.5, duration: 50, ease: "none" })
        .to(".sh-cls-glow", { opacity: 0, duration: 30, ease: "none" })
        .to({}, { duration: 10 });

      /* offerings window: hairlines draw in */
      gsap.set(".sh-off .sh-vline", { scaleY: 0 });
      gsap.set(".sh-off .sh-hline", { scaleX: 0 });
      ScrollTrigger.create({
        trigger: ".sh-off", start: "top 95%", once: true,
        onEnter: () => {
          gsap.to(".sh-off .sh-vline", { scaleY: 1, duration: 3, ease: "quart.inOut" });
          gsap.to(".sh-off .sh-hline", { scaleX: 1, duration: 3, ease: "quart.inOut" });
        },
      });

      /* inspiration words: one at a time swells to full gold, then sinks back */
      const words = qa(".sh-word");
      const peakOff = [80, 81, 83, 85, 90, 95];
      const wt = gsap.timeline({ scrollTrigger: { trigger: ".sh-words", start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } });
      /* the column drifts so that the word in focus sits near the middle of the screen */
      const step = () => (words.length > 1 ? words[1].offsetTop - words[0].offsetTop : 0);
      const half = (words.length - 1) / 2;
      wt.fromTo(".sh-words-wrap", { y: () => (half + 0.6) * step() }, { y: () => half * step(), duration: 20, ease: "none", immediateRender: true }, 0)
        .to(".sh-words-wrap", { y: () => -half * step(), duration: 50, ease: "none" }, 20)
        .to(".sh-words-wrap", { y: () => -(half + 0.6) * step(), duration: 30, ease: "none" }, 70);
      words.forEach((w, i) => {
        const peak = 20 + i * 10;
        wt.fromTo(w, { opacity: i === 0 ? 0.05 : i === words.length - 1 ? 0.1 : 0, scale: 0.75 }, { opacity: 1, scale: 1.25, duration: 10, ease: "none", immediateRender: true }, peak - 10);
        if (i < words.length - 1) wt.to(w, { opacity: 0.05, duration: 10, ease: "none" }, peak);
        const end = peakOff[i] ?? 95;
        const outStart = Math.max(i < words.length - 1 ? peak + 10 : peak, end - 6);
        wt.to(w, { opacity: 0, scale: 0.75, duration: Math.max(1, end - outStart), ease: "none" }, outStart);
      });
      wt.to({}, { duration: 1 }, 99);

      /* footer: the gold hairline grows as the footer arrives */
      gsap.fromTo(".sh-vsep", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".sh-foot", start: "top bottom", end: "top 25%", scrub: true } });
    }, R);

    /* dark mode: page turns ink-black while a [data-dark] section fills the view */
    const darkOn = new Set<Element>();
    const darkSTs = qa("[data-dark]").map((el) =>
      ScrollTrigger.create({
        trigger: el, start: "top 75%", end: "bottom 25%",
        onToggle: (self) => { if (self.isActive) darkOn.add(el); else darkOn.delete(el); R.classList.toggle("sh-dark", darkOn.size > 0); },
      }),
    );

    /* fixed scroll-down arrow: on between the hero and the footer */
    const arrowST = ScrollTrigger.create({
      trigger: ".sh-about", start: "top 60%", endTrigger: ".sh-foot", end: "top 60%",
      onToggle: (self) => R.classList.toggle("sh-arrow-on", self.isActive),
    });
    on(q(".sh-scrolldown"), "click", () => {
      const y = scrollY + innerHeight * 0.9;
      if (lenis) lenis.scrollTo(y); else window.scrollTo({ top: y, behavior: "smooth" });
    });

    /* bio CTA: the stamp follows the pointer around its column */
    const ctaZone = q(".sh-bio-end-right");
    const cta = q(".sh-bio-cta");
    if (FINE && !RM) {
      const qx = gsap.quickTo(cta, "xPercent", { duration: 0.9, ease: "power3" });
      const qy = gsap.quickTo(cta, "yPercent", { duration: 0.9, ease: "power3" });
      on(ctaZone, "pointermove", (e: PointerEvent) => {
        const r = ctaZone.getBoundingClientRect();
        qx(-50 + 100 * ((e.clientX - r.left) / r.width));
        qy(-75 + 150 * ((e.clientY - r.top) / r.height));
      });
      on(ctaZone, "pointerleave", () => { qx(0); qy(0); });
    }

    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 600);
    document.fonts?.ready.then(() => { if (alive) refresh(); });

    return () => {
      alive = false;
      clearTimeout(t);
      offs.forEach((f) => f());
      darkSTs.forEach((s) => s.kill());
      arrowST.kill();
      menu.kill();
      ctx.revert();
      field.kill();
      cancelAnimationFrame(raf);
      lenis?.destroy();
      html.style.overflow = "";
      R.classList.remove("sh-dark", "sh-menu-open", "sh-arrow-on");
    };
  }, []);

  /* slide change in the offerings window */
  useEffect(() => {
    if (firstSlide.current) { firstSlide.current = false; return; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = root.current!.querySelectorAll(".sh-off-slide .sh-anim");
    gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "quart.out", stagger: 0.06 });
  }, [slide]);

  useEffect(() => {
    if (firstNote.current) { firstNote.current = false; return; }
    const el = root.current!.querySelector(".sh-note");
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out" });
  }, [note]);

  const nextNote = () => {
    const el = root.current!.querySelector(".sh-note");
    gsap.to(el, { opacity: 0, duration: 0.35, ease: "power1.in", onComplete: () => setNote((n) => (n + 1) % NOTES.length) });
  };

  const groupFirst = (id: string) => ALL_CLASSES.findIndex((c) => c.g === id);
  const n = NOTES[note];

  return (
    <div className="stillhour" ref={root}>
      {/* loader */}
      <div className="sh-loader" aria-hidden>
        <div className="sh-loader-count"><span className="sh-loader-num">0</span></div>
        <div className="sh-loader-logo">
          <svg viewBox="0 0 192 192">
            <g transform="translate(0 0) scale(2)"><SealMark className="sh-loader-mark" /></g>
            <circle className="sh-loader-empty" cx="96" cy="96" r="94.5" />
            <circle className="sh-loader-full" cx="96" cy="96" r="94.5" />
          </svg>
        </div>
      </div>

      <div className="sh-transition" aria-hidden><div className="sh-transition-content" /></div>

      {/* navigation */}
      <nav className="sh-nav">
        <div className="sh-nav-in">
          <a href="#top" data-jump className="sh-logo" aria-label="Still Hour, back to top"><Seal /></a>
          <button className="sh-burger" aria-label="Menu">
            <span className="sh-burger-x"><i className="sh-bx-top" /><i className="sh-bx-bot" /></span>
            <span className="sh-burger-ring" />
            <i className="sh-bl sh-bl-top" />
            <i className="sh-bl sh-bl-bot" />
          </button>
        </div>
        <div className="sh-menu">
          <div className="sh-menu-in">
            <div className="sh-menu-left">
              {[["About", "#about"], ["Classes", "#offerings"], ["Contact", "#contact"]].map(([t, h]) => (
                <div className="sh-menu-item" key={t}>
                  <a href={h} data-jump className="sh-gold">
                    <div className="sh-menu-row"><div className="sh-menu-mask"><div className="sh-xl st-word">{t}</div></div></div>
                  </a>
                </div>
              ))}
            </div>
            <div className="sh-menu-right">
              <div className="sh-menu-cta"><a href="#book" data-jump className="sh-btn sh-btn-alt">Book classes</a></div>
              <div className="sh-menu-links">
                <a href="#notes" data-jump className="sh-gold sh-link">Notes</a>
                <a href="#offerings" data-jump className="sh-gold sh-link">Schedule</a>
                <a href="#bio" data-jump className="sh-gold sh-link">Biography</a>
                <a href="#credits" data-jump className="sh-gold sh-link">Credits</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* hero */}
        <section className="sh-hero" id="top">
          <div className="sh-hero-layout">
            <h1 className="sh-sr">Still Hour Yoga by {TEACHER}</h1>
            <div className="sh-hero-titles" aria-hidden>
              <div className="sh-hero-row">
                <div className="sh-ht sh-ht1 sh-ht-row"><div className="sh-hmask"><div className="sh-xxl st-word">Still</div></div></div>
              </div>
              <div className="sh-hero-row">
                <div className="sh-ht sh-ht2 sh-ht-row"><div className="sh-hmask"><div className="sh-xxl st-word">Hour</div></div></div>
              </div>
              <div className="sh-hero-row">
                <div className="sh-ht sh-ht3 sh-ht-row"><div className="sh-hmask"><div className="sh-xxl st-word">Yoga</div></div></div>
                <div className="sh-ht sh-ht4"><p className="sh-tl">by</p></div>
                <div className="sh-ht sh-ht5"><p className="sh-tl"><a href="#bio" data-jump className="sh-ulink">{TEACHER}</a></p></div>
              </div>
            </div>
            <div className="sh-hero-cta"><a href="#about" data-jump className="sh-btn sh-hero-pill">Still Hour by Maya</a></div>
          </div>
        </section>

        {/* about */}
        <section className="sh-about" id="about">
          <div className="sh-pad"><div className="sh-cont">
            <h2 className="sh-xxl">About</h2>
            <div className="sh-about-layout">
              <div className="sh-about-left">
                <figure className="sh-about-img"><img src={U(IMG.about, 1100)} alt="A woman meditating cross-legged on a wooden deck in warm morning light" data-speed="2" /></figure>
              </div>
              <div className="sh-about-right">
                <div data-speed="-1">
                  <p className="sh-tl">{ABOUT_COPY[0]}<br /><br />{ABOUT_COPY[1]}</p>
                  <div className="sh-about-cta"><a href="#bio" data-jump className="sh-ulink">Read more</a></div>
                </div>
              </div>
            </div>
          </div></div>
        </section>

        {/* classes, dark */}
        <section className="sh-cls" id="classes" data-dark>
          <div className="sh-cls-title"><h2 className="sh-pill sh-pill-gold">Classes</h2></div>
          <div className="sh-cls-glow-wrap"><div className="sh-cls-glow" /></div>
          {CLASS_GROUPS.map((g) => (
            <div className="sh-cls-item" key={g.id}>
              <div className="sh-cls-item-in">
                <h3 className="sh-large sh-gold sh-upper">{g.title}</h3>
                <div className="sh-mt-m">
                  <div className="sh-rich">{g.body.map((p, i) => <p key={i}>{p}</p>)}</div>
                  <a href="#offerings" data-jump className="sh-ulink sh-gold" onClick={() => setSlide(groupFirst(g.id))}>Explore classes</a>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* offerings window */}
        <section className="sh-off" id="offerings">
          <div className="sh-off-intro">
            <div className="sh-off-glow" />
            <h2 className="sh-large sh-off-h">Still Hour<br />Offerings</h2>
            <div className="sh-marquee" aria-hidden>
              <i className="sh-mq-wipe" /><i className="sh-mq-wipe r" />
              <div className="sh-mq-track">
                {[0, 1].map((k) => (
                  <div className="sh-mq-comp" key={k}>{WORDS.map((w) => <span key={w}>{w}</span>)}</div>
                ))}
              </div>
            </div>
            <a href="#window" data-jump className="sh-off-down" aria-label="Scroll to classes"><ArrowDown /></a>
          </div>
          <div className="sh-off-cont" id="window">
            <span className="sh-hline sh-hline-top" />
            <div className="sh-off-layout">
              <div className="sh-off-side">
                <div className="sh-side-list">
                  <ul>
                    {ALL_CLASSES.map((c, i) => c.g === cur.g && (
                      <li key={c.n}><a href={`#${c.n}`} className={`sh-link${i === slide ? " is-active" : ""}`} onClick={(e) => { e.preventDefault(); setSlide(i); }}>{c.n}</a></li>
                    ))}
                  </ul>
                </div>
                <span className="sh-hline" />
                <div className="sh-side-cta"><a href="#book" data-jump className="sh-btn-expand">Book here</a></div>
              </div>
              <span className="sh-vline" />
              <div className="sh-off-main">
                <div className="sh-off-head">
                  <div className="sh-tabs">
                    {CLASS_GROUPS.map((g) => (
                      <button key={g.id} className={`sh-tab${g.id === cur.g ? " is-active" : ""}`} onClick={() => setSlide(groupFirst(g.id))}>
                        {g.tab}<sup>{g.classes.length}</sup>
                      </button>
                    ))}
                  </div>
                  <div className="sh-counter"><span>{pad2(slide + 1)}</span><i /><span>{pad2(ALL_CLASSES.length)}</span></div>
                </div>
                <div className="sh-off-slide">
                  <h2 className="sh-class-title sh-anim">{cur.n}</h2>
                  <div className="sh-class-desc sh-anim">
                    <p>{cur.d}</p>
                    <p className="sh-class-meta">{group.title}. Sample format, 60 to 75 minutes.</p>
                  </div>
                  <i className="sh-wiper" />
                </div>
                <span className="sh-hline" />
                <div className="sh-off-mcta"><a href="#book" data-jump className="sh-btn-expand">Book classes</a></div>
                <div className="sh-off-foot">
                  <div className="sh-off-nav">
                    <button className={`sh-prev${slide === 0 ? " is-last" : ""}`} aria-label="Previous class" onClick={() => setSlide((s) => Math.max(0, s - 1))}><ArrowSide dir="l" /></button>
                    <button className={`sh-next${slide === ALL_CLASSES.length - 1 ? " is-last" : ""}`} aria-label="Next class" onClick={() => setSlide((s) => Math.min(ALL_CLASSES.length - 1, s + 1))}><ArrowSide dir="r" /></button>
                  </div>
                  <a href="#words" data-jump className="sh-skip">Skip</a>
                </div>
              </div>
            </div>
            <span className="sh-hline sh-hline-bot" />
          </div>
        </section>

        {/* inspiration words, dark */}
        <section className="sh-words" id="words" data-dark>
          <div className="sh-words-sticky">
            <div className="sh-words-wrap">
              <div className="sh-words-list">{WORDS.map((w) => <h2 className="sh-word" key={w}>{w}</h2>)}</div>
            </div>
          </div>
        </section>

        {/* teaching notes (in place of testimonials) */}
        <section className="sh-notes" id="notes">
          <div className="sh-pad"><div className="sh-cont">
            <div className="sh-notes-title"><h2 className="sh-pill">Teaching notes</h2></div>
            <div className="sh-notes-box">
              <div className="sh-note">
                <blockquote className="sh-quote">{n.q}</blockquote>
                <div className="sh-note-body sh-rich">{n.body.map((p, i) => <p key={i}>{p}</p>)}</div>
                <div className="sh-note-sign">
                  <div className="sh-note-name">{n.who}</div>
                  <div className="sh-note-meta">{n.meta.map((m) => <div key={m}>{m}</div>)}</div>
                </div>
              </div>
              <button className="sh-reload" aria-label="Next note" onClick={nextNote}>
                <svg viewBox="0 0 32 32" aria-hidden><path d="M23.5 10.5 A9.5 9.5 0 1 0 25.4 17" /><path d="M24.5 5.5 V11 H19" /></svg>
              </button>
            </div>
          </div></div>
        </section>

        {/* biography */}
        <section className="sh-bio" id="bio">
          <i className="sh-bio-glow r" /><i className="sh-bio-glow l" />
          <div className="sh-bio-intro">
            <div className="sh-pad"><div className="sh-cont">
              <h2 className="sh-xxl" data-hx>{TEACHER}</h2>
              <div className="sh-bio-layout">
                <div className="sh-bio-left"><figure className="sh-bio-img"><img src={U(IMG.bio, 900)} alt="A woman seated cross-legged on a yoga mat in a bright room" data-speed="1.5" /></figure></div>
                <div className="sh-bio-right sh-rich">{BIO.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
              </div>
            </div></div>
          </div>
          <div className="sh-bio-career">
            <div className="sh-pad"><div className="sh-cont">
              <div className="sh-mw80"><blockquote className="sh-quote">{BIO.quote1}</blockquote></div>
              <div className="sh-career-layout">
                <div className="sh-career-left sh-rich">{BIO.career.map((p, i) => <p key={i}>{p}</p>)}</div>
                <div className="sh-career-right"><figure className="sh-bio-img"><img src={U(IMG.bowl, 900)} alt="Hands holding a brass singing bowl" data-speed="1" /></figure></div>
              </div>
            </div></div>
          </div>
          <div className="sh-bio-end">
            <div className="sh-pad"><div className="sh-cont">
              <div className="sh-mw80"><blockquote className="sh-quote">{BIO.quote2}</blockquote></div>
              <div className="sh-career-layout">
                <div className="sh-career-left sh-rich">{BIO.end.map((p, i) => <p key={i}>{p}</p>)}</div>
                <div className="sh-bio-end-right">
                  <a href="#offerings" data-jump className="sh-bio-cta">
                    <div className="sh-cta-circle">Explore<br />Maya&rsquo;s classes</div>
                    <div className="sh-cta-ring">
                      <svg viewBox="0 0 200 200" aria-hidden>
                        <defs><path id="sh-ring-path" d="M100 100 m-84 0 a84 84 0 1 1 168 0 a84 84 0 1 1 -168 0" /></defs>
                        <text><textPath href="#sh-ring-path" textLength="526">{BIO.ring}</textPath></text>
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
            </div></div>
          </div>
        </section>

        {/* contact */}
        <section className="sh-contact" id="contact">
          <i className="sh-contact-glow" />
          <div className="sh-pad"><div className="sh-cont">
            <div className="sh-contact-layout">
              <div>
                <h2 className="sh-contact-h">Get in touch with Still Hour.</h2>
                <div className="sh-mt-l">
                  <p>If you would like to book a class, a workshop or a private session, or simply see this week&rsquo;s sample timetable, you will find it all <a href="#book" data-jump><span className="sh-ulink">here</span></a>.</p>
                </div>
              </div>
              <div>
                <a href={`mailto:${CONTACT.email}`} className="sh-contact-email">{CONTACT.email}</a>
                <div className="sh-social">{CONTACT.links.map((l) => <a key={l} href="#contact" className="sh-link" onClick={(e) => e.preventDefault()}>{l}</a>)}</div>
                <Loc text={CONTACT.city} />
              </div>
            </div>
          </div></div>
        </section>

        {/* book, split light / dark */}
        <section className="sh-book" id="book">
          <div className="sh-book-bg"><i className={darkSide === "l" ? "is-dark" : ""} /><i className={darkSide === "r" ? "is-dark" : ""} /></div>
          <div className="sh-pad"><div className="sh-cont">
            <div className="sh-book-layout">
              <div className={`sh-book-col sh-book-studio${darkSide === "l" ? " is-dark" : ""}`} onMouseEnter={() => setDarkSide("l")}>
                <h2 className="sh-h1">{BOOK.studio.t}</h2>
                <div className="sh-book-desc"><p>{BOOK.studio.items.map((t) => <span key={t}>{t}<br /></span>)}</p></div>
                <div className="sh-flex-c"><Loc text={BOOK.studio.city} /></div>
                <div className="sh-book-cta"><a href="#contact" data-jump className="sh-btn sh-btn-alt">Book here</a></div>
              </div>
              <div className={`sh-book-col sh-book-private${darkSide === "r" ? " is-dark" : ""}`} onMouseEnter={() => setDarkSide("r")}>
                <h2 className="sh-h1">{BOOK.private.t}</h2>
                <div className="sh-book-desc"><p>{BOOK.private.items.map((t) => <span key={t}>{t}<br /></span>)}</p></div>
                <div className="sh-flex-c"><Loc text={BOOK.private.city} /></div>
                <div className="sh-book-cta"><a href="#contact" data-jump className="sh-btn sh-btn-alt">Book here</a></div>
              </div>
            </div>
          </div></div>
        </section>

        {/* footer */}
        <footer className="sh-foot" id="credits">
          <div className="sh-pad"><div className="sh-cont">
            <div className="sh-foot-layout">
              <div className="sh-vsep" />
              <div className="sh-foot-cta">
                <div className="sh-large">Let&rsquo;s get you started</div>
                <div className="sh-mt-m"><a href="#book" data-jump className="sh-btn sh-btn-alt">Book here</a></div>
              </div>
              <figure className="sh-foot-img"><img src={U(IMG.footer, 900)} alt="A silhouette in a low lunge against a pink sunset" data-speed="-1.5" /></figure>
              <div className="sh-foot-links">
                <a href="#about" data-jump className="sh-link">About</a>
                <a href="#offerings" data-jump className="sh-link">Classes</a>
                <a href="#notes" data-jump className="sh-link">Notes</a>
                <a href="#contact" data-jump className="sh-link">Contact</a>
              </div>
              <div className="sh-foot-logo"><svg viewBox="0 0 96 96" aria-hidden><circle className="sh-s-ring" cx="48" cy="48" r="47.25" /><SealMark /></svg></div>
            </div>
            <div className="sh-foot-bar">
              <span>&copy; Still Hour Yoga</span>
              <span className="sh-foot-note">Still Hour is a fictional studio. Design replica for study, photos from Unsplash. Classes, formats and times are samples.</span>
              <a href="#top" data-jump className="sh-foot-up" aria-label="Back to top"><ArrowDown /></a>
            </div>
          </div></div>
        </footer>
      </main>

      <button className="sh-scrolldown" aria-label="Scroll down"><ArrowDown /></button>
    </div>
  );
}
