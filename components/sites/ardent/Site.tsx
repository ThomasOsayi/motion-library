"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import { splitChars, charBlink, charHide } from "@/lib/patterns/char-blink";
import { cursorCarousel } from "@/lib/patterns/cursor-carousel";
import { focusList } from "@/lib/patterns/focus-list";
import { BRAND, LOGO, NAV, SLIDES, STATEMENT, GALLERY, MARQUES, SERVICES, FOOT } from "./content";

gsap.registerPlugin(ScrollTrigger, CustomEase);

const SLIDE_MS = 10; // seconds per hero slide (progress square draws over this)

function Logo({ className }: { className?: string }) {
  return (
    <div className={`ad-logo ${className ?? ""}`} aria-label="Ardent">
      {LOGO.map((l, i) => (
        <span key={i} className="ad-logo-l"><span>{l}</span></span>
      ))}
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [menu, setMenu] = useState(false);
  const [navHover, setNavHover] = useState(-1);
  const [marque, setMarque] = useState(0);
  const ready = useRef(false);
  const first = useRef(true);
  const reducedRef = useRef(false);
  const lenisRef = useRef<Lenis | null>(null);
  const progress = useRef<gsap.core.Tween | null>(null);
  const paused = useRef(false);

  // ---- page set-up: Lenis, intro, statement, gallery, marques, footer ----
  useEffect(() => {
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    reducedRef.current = reduced;
    const kills: (() => void)[] = [];
    const ease2 = CustomEase.create("adOut", ".2, 0, 0, 1");

    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, autoRaf: true });
      lenis.on("scroll", ScrollTrigger.update);
      lenisRef.current = lenis;
      kills.push(() => { lenis?.destroy(); lenisRef.current = null; });
    }

    const page = el.querySelector<HTMLElement>(".ad-page")!;
    const intro = el.querySelector<HTMLElement>(".ad-intro")!;
    const hLinks = el.querySelectorAll<HTMLElement>(".ad-hlink");
    const burger = el.querySelectorAll<HTMLElement>(".ad-burger i");
    const heroTitles = Array.from(el.querySelectorAll<HTMLElement>(".ad-slide-title")).map(splitChars);
    const heroCopy = Array.from(el.querySelectorAll<HTMLElement>(".ad-slide-meta p, .ad-slide-meta a")).map(splitChars);
    void heroTitles; void heroCopy;

    // intro: black curtain with the wordmark rising letter by letter, then curtain and page swap places
    const params = new URLSearchParams(location.search);
    const skip = reduced || params.get("intro") === "0";
    if (skip) {
      intro.style.display = "none";
      ready.current = true;
      setSlide((s) => s); // trigger the first slide text
      el.classList.add("is-ready");
    } else {
      document.documentElement.classList.add("ad-lock");
      lenis?.stop();
      const vh = innerHeight;
      const tl = gsap.timeline();
      gsap.set(page, { y: "100vh" });
      tl.set(hLinks, { y: 0.4 * vh - 0.5 * (hLinks[0]?.getBoundingClientRect().height ?? 14) });
      tl.set(intro.querySelector(".ad-logo"), { opacity: 1 });
      tl.fromTo(intro.querySelectorAll(".ad-logo-l > span"), { y: 170 }, { y: -106, duration: 1.2, ease: "expo.out", stagger: 0.05, delay: 0.2 });
      const m = { duration: 1, ease: "expo.inOut" };
      tl.to(intro.querySelector(".ad-logo"), { y: "-60vh", ...m }, 2);
      tl.to(intro, { backgroundColor: "rgba(0,0,0,0)", duration: 0.01 }, 2.99);
      tl.to(hLinks, { y: 0, ...m }, 2);
      tl.to(page, { y: "0vh", ...m }, 2);
      tl.fromTo(burger, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", ...m, stagger: 0.1 }, 2);
      tl.add(() => { ready.current = true; el.classList.add("is-ready"); setSlide((s) => s + 0); window.dispatchEvent(new Event("ad-ready")); }, "-=0.45");
      tl.set(intro, { display: "none" });
      tl.set(page, { clearProps: "transform" });
      tl.add(() => {
        document.documentElement.classList.remove("ad-lock");
        lenis?.start();
        ScrollTrigger.refresh();
      });
      kills.push(() => { tl.kill(); document.documentElement.classList.remove("ad-lock"); });
    }

    // hero parallax: the slides drift down at .3 of the scroll (desktop only)
    const hero = el.querySelector<HTMLElement>(".ad-hero")!;
    const slidesWrap = el.querySelector<HTMLElement>(".ad-slides")!;
    const onScroll = () => {
      if (reduced || innerWidth < 1024) { slidesWrap.style.transform = ""; return; }
      const y = (scrollY - hero.offsetTop) * 0.3;
      slidesWrap.style.transform = `translate3d(0, ${Math.max(0, y)}px, 0)`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    // statement and services copy: chars switch on as each block arrives
    const blinkEls = Array.from(el.querySelectorAll<HTMLElement>("[data-blink]"));
    const blinkMap = new Map<Element, HTMLElement[]>();
    blinkEls.forEach((b) => { const c = splitChars(b); blinkMap.set(b, c); if (!reduced) gsap.set(c, { opacity: 0 }); });
    if (!reduced) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const st = Number((e.target as HTMLElement).dataset.blink) || 0.01;
        charBlink(blinkMap.get(e.target)!, { stagger: st });
      }), { threshold: 0.15 });
      blinkEls.forEach((b) => io.observe(b));
      kills.push(() => io.disconnect());
    }

    // gallery: canvas slider with a preview of the next photo riding the cursor
    kills.push(cursorCarousel(el.querySelector<HTMLElement>(".ad-gallery")!, {
      images: GALLERY, label: el.querySelector<HTMLElement>(".ad-cursor"), reduced,
    }));

    // marques: the name crossing the middle is at full ink, the tile beside it crossfades
    kills.push(focusList(el.querySelector<HTMLElement>(".ad-marques-list")!, { onChange: (i) => setMarque(i) }));

    // footer: appears once the page is within 400px of its end (fixed underneath, revealed as main lifts)
    const foot = el.querySelector<HTMLElement>(".ad-foot")!;
    const footChars = Array.from(foot.querySelectorAll<HTMLElement>("[data-fblink]")).map(splitChars).flat();
    const footLogo = foot.querySelectorAll<HTMLElement>(".ad-logo-l > span");
    let footOn = false;
    const setFoot = (v: boolean) => {
      if (v === footOn) return; footOn = v;
      if (reduced) return;
      if (v) {
        charBlink(footChars, { stagger: 0.01, delay: 0.4 });
        gsap.fromTo(footLogo, { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.05, overwrite: true });
      } else {
        charHide(footChars);
        gsap.to(footLogo, { yPercent: 110, duration: 0.4, ease: "expo.in", overwrite: true });
      }
    };
    if (!reduced) { gsap.set(footChars, { opacity: 0 }); gsap.set(footLogo, { yPercent: 110 }); }
    const footCheck = () => {
      const limit = document.documentElement.scrollHeight - innerHeight;
      if (innerWidth >= 1024) setFoot(scrollY > limit - innerHeight + 400);
    };
    addEventListener("scroll", footCheck, { passive: true });
    kills.push(() => removeEventListener("scroll", footCheck));
    const fio = new IntersectionObserver(([e]) => { if (innerWidth < 1024) setFoot(e.isIntersecting); }, { threshold: 0 });
    fio.observe(foot);
    kills.push(() => fio.disconnect());

    void ease2;
    return () => kills.forEach((k) => k());
  }, []);

  // ---- hero slides: wipe in from the right with a counter-moving inner, chars blink on ----
  useEffect(() => {
    const el = root.current!;
    const reduced = reducedRef.current;
    const ease = CustomEase.get("adOut") || CustomEase.create("adOut", ".2, 0, 0, 1");
    const slides = el.querySelectorAll<HTMLElement>(".ad-slide");
    const texts = el.querySelectorAll<HTMLElement>(".ad-slide-text");
    const tls: gsap.core.Timeline[] = [];
    slides.forEach((s, i) => {
      const inner = s.firstElementChild as HTMLElement;
      const d = first.current || reduced ? 0 : 1.2;
      const tl = gsap.timeline({ defaults: { duration: d, ease } });
      if (i === slide) { tl.fromTo(s, { xPercent: 100 }, { xPercent: 0 }); tl.fromTo(inner, { xPercent: -70 }, { xPercent: 0 }, 0); s.style.zIndex = "2"; }
      else if (!first.current || i !== 0) { tl.to(s, { xPercent: -100 }); tl.to(inner, { xPercent: 70 }, 0); s.style.zIndex = "1"; }
      tls.push(tl);
    });
    const run = () => {
      texts.forEach((t, i) => {
        const title = Array.from(t.querySelectorAll<HTMLElement>(".ad-slide-title .cb-c"));
        const meta = Array.from(t.querySelectorAll<HTMLElement>(".ad-slide-meta .cb-c"));
        if (i === slide) {
          gsap.set(t, { autoAlpha: 1 });
          if (reduced) { gsap.set([...title, ...meta], { opacity: 1 }); return; }
          const at = first.current ? 0.6 : 0.9;
          gsap.set([...title, ...meta], { opacity: 0 });
          charBlink(title, { stagger: 0.03, delay: at });
          charBlink(meta, { stagger: 0.01, delay: at + 0.2 });
        } else gsap.to(t, { autoAlpha: 0, duration: 0.3, ease: "expo.out" });
      });
      first.current = false;
    };
    let onReady: (() => void) | null = null;
    if (ready.current) run();
    else { onReady = () => run(); addEventListener("ad-ready", onReady, { once: true }); }

    // progress square: draws round the active thumbnail over 10s, then moves on; hover pauses it
    const rects = el.querySelectorAll<SVGRectElement>(".ad-thumb rect.p");
    rects.forEach((r, i) => { if (i !== slide) gsap.set(r, { strokeDashoffset: 256 }); });
    progress.current?.kill();
    if (!reduced) {
      progress.current = gsap.fromTo(rects[slide], { strokeDashoffset: 256 }, {
        strokeDashoffset: 0, duration: SLIDE_MS, ease: "none", paused: paused.current,
        onComplete: () => setSlide((s) => (s + 1) % SLIDES.length),
      });
    }
    return () => { tls.forEach((t) => t.kill()); if (onReady) removeEventListener("ad-ready", onReady); };
  }, [slide]);

  // ---- menu: white sheet wipes down, big links blink on ----
  useEffect(() => {
    const el = root.current!;
    const sheet = el.querySelector<HTMLElement>(".ad-menu")!;
    const links = Array.from(sheet.querySelectorAll<HTMLElement>(".ad-menu-link")).map(splitChars).flat();
    const L = lenisRef.current;
    if (menu) {
      L?.stop();
      gsap.set(sheet, { visibility: "visible" });
      gsap.fromTo(sheet, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" });
      gsap.set(links, { opacity: 0 });
      charBlink(links, { stagger: 0.02, delay: 0.4 });
    } else if (sheet.style.visibility === "visible") {
      L?.start();
      gsap.to(sheet, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "expo.inOut", onComplete: () => { gsap.set(sheet, { visibility: "hidden" }); } });
    }
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [menu]);

  const hoverThumb = (v: boolean) => {
    paused.current = v;
    if (!progress.current) return;
    if (v) progress.current.pause(); else progress.current.play();
  };

  return (
    <div className="ardent" ref={root}>
      <div className="ad-intro" aria-hidden="true">
        <div className="ad-grid ad-intro-in"><Logo /></div>
      </div>

      <header className="ad-header ad-grid">
        <a className="ad-hlink ad-mono ad-h-brand" href="#top">{BRAND}</a>
        <span className="ad-hlink ad-mono ad-h-group">
          <span className="ad-roll"><span>Automotive Group</span><span>Since 1994</span></span>
        </span>
        <a className="ad-h-mark" href="#top" aria-label="Ardent home"><Logo /></a>
        <nav className="ad-hlink ad-mono ad-h-nav" onPointerLeave={() => setNavHover(-1)}>
          {NAV.map((n, i) => (
            <a key={n} href={i === 3 ? "#contact" : i === 1 ? "#marques" : "#services"} onPointerEnter={() => setNavHover(i)}
              className={navHover !== -1 && navHover !== i ? "is-dim" : ""}>{n}</a>
          ))}
          <span className="ad-h-dot" style={{ transform: `translateY(${Math.max(0, navHover) * 1.25}em)`, opacity: navHover === -1 ? 0 : 1 }} />
        </nav>
      </header>
      <div className="ad-contact ad-mono"><a href="#contact">Contact</a></div>
      <button className={`ad-burger ${menu ? "is-open" : ""}`} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
        <span><i /><i /></span>
      </button>

      <section className="ad-menu ad-grid" aria-hidden={!menu}>
        <div className="ad-menu-links">
          {NAV.map((n, i) => (
            <a key={n} className="ad-menu-link" href={i === 3 ? "#contact" : i === 1 ? "#marques" : "#services"} onClick={() => setMenu(false)}>{n}</a>
          ))}
        </div>
        <div className="ad-menu-side"><div className="ad-menu-photo"><img src="/ardent/m10.jpg" alt="" /></div></div>
        <div className="ad-menu-mark"><Logo /></div>
        <a className="ad-menu-handle ad-mono" href="#contact">{FOOT.handle}</a>
      </section>

      <main className="ad-page" id="top">
        {/* hero: image slides with progress thumbnails */}
        <section className="ad-hero ad-grid">
          <div className="ad-slides">
            {SLIDES.map((s, i) => (
              <div className="ad-slide" key={i} style={{ transform: i === 0 ? undefined : "translateX(100%)" }}>
                <div className="ad-slide-in"><img src={s.img} alt="" /></div>
              </div>
            ))}
          </div>
          <div className="ad-slide-texts">
            {SLIDES.map((s, i) => (
              <div className="ad-slide-text ad-grid" key={i}>
                <div className="ad-slide-h"><h1 className="ad-slide-title">{s.title}</h1></div>
                <div className="ad-slide-meta ad-mono">
                  <p>{s.copy}</p>
                  <a href="#services" className="ad-dotlink">{s.link}</a>
                </div>
              </div>
            ))}
          </div>
          <div className="ad-thumbs">
            {SLIDES.map((s, i) => (
              <button key={i} className={`ad-thumb ${i === slide ? "is-on" : ""}`} aria-label={`Go to slide: ${s.title}`}
                onClick={() => setSlide(i)} onPointerEnter={() => hoverThumb(true)} onPointerLeave={() => hoverThumb(false)}>
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <rect x="0" y="0" width="64" height="64" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
                  <rect className="p" x="0" y="0" width="64" height="64" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="256" strokeDashoffset="256" />
                </svg>
                <img src={s.img} alt="" />
              </button>
            ))}
          </div>
        </section>

        {/* certification statement */}
        <section className="ad-statement">
          <div className="ad-mono ad-statement-label" data-blink="0.03">{STATEMENT.label.join(" ")}</div>
          <h2 className="ad-large" data-blink="0.004">{STATEMENT.text}</h2>
        </section>

        {/* gallery: click for the next photo */}
        <section className="ad-gallery" aria-label="Workshop gallery, click for the next photo" />

        {/* marques */}
        <section className="ad-marques" id="marques">
          <div className="ad-marques-head ad-grid">
            <div className="ad-mono ad-mq-label">{MARQUES.label}</div>
            <p className="ad-mono ad-mq-side">{MARQUES.side}</p>
          </div>
          <div className="ad-marques-body ad-grid">
            <div className="ad-marques-list">
              {MARQUES.list.map((m, i) => (
                <a key={m.name} href="#services" data-focus={i} className="ad-mq">{m.name}</a>
              ))}
            </div>
            <div className="ad-mq-tilecol">
              <div className="ad-mq-tile">
                {MARQUES.list.map((m, i) => (
                  <img key={m.name} src={m.img} alt="" className={i === marque ? "is-on" : ""} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* services on black */}
        <section className="ad-services" id="services">
          <div className="ad-grid ad-sv-top">
            <div className="ad-mono ad-sv-label" data-blink="0.03">{SERVICES.label}</div>
            <h2 className="ad-large ad-sv-text" data-blink="0.004">{SERVICES.text}</h2>
          </div>
          <div className="ad-grid ad-sv-list">
            <div className="ad-sv-title"><div className="ad-mono">{SERVICES.title}</div></div>
            <div className="ad-sv-rows">
              {SERVICES.list.map((s, i) => (
                <div className="ad-sv-row" key={s}>
                  <span className="ad-mono">{String(i + 1).padStart(2, "0")}</span>
                  <p>{s}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="ad-foot ad-mono" id="contact">
        <div className="ad-foot-in">
          <div className="ad-grid ad-foot-top">
            <div className="ad-ft-brand" data-fblink>{BRAND}</div>
            <div className="ad-ft-blurb">{FOOT.blurb.map((b) => <p key={b} data-fblink>{b}</p>)}</div>
            <div className="ad-ft-right">
              <nav className="ad-ft-nav">{NAV.map((n) => <a key={n} href="#top" data-fblink>{n}</a>)}</nav>
              <form className="ad-ft-news" onSubmit={(e) => e.preventDefault()}>
                <input aria-label="Email address" placeholder="Enter your email" type="email" />
                <button type="submit">Sign up</button>
              </form>
            </div>
          </div>
          <div className="ad-foot-logo"><Logo /></div>
          <div className="ad-grid ad-foot-bot">
            <a className="ad-ft-handle" href="#top" data-fblink>{FOOT.handle}</a>
            <div className="ad-ft-legal">
              {FOOT.legal.map((l) => <a key={l} href="#top" data-fblink>{l}</a>)}
              <span data-fblink>{FOOT.note}</span>
            </div>
            <div className="ad-ft-blocks">
              {FOOT.blocks.map((b) => (
                <div key={b.title}>
                  <div className="ad-ft-bt" data-fblink>{b.title}</div>
                  {b.lines.map((l) => <div key={l} data-fblink>{l}</div>)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <div className="ad-cursor ad-mono" aria-hidden="true"><div>Next</div></div>
    </div>
  );
}
