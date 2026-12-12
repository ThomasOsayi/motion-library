"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { windowShade } from "@/lib/patterns/window-shade";
import { splitChars, charsIn, charsOut } from "@/lib/patterns/depth-chars";
import { stickyTrack } from "@/lib/patterns/sticky-track";
import { Device, Icon, Phases, Mark, Burst, Petal, paintGrass } from "./art";
import { NAV, ADDON, HERO, INTRO, WAKE, LEARN, APPS, VISION, OUTDOOR, LIGHTS, EXPLORE, REVIEWS, PRESS, BENEFIT, GLANCE, FOOTER } from "./content";

const CREAM = [250, 245, 242], PEACH = [250, 187, 143], AMBER = [255, 161, 0];
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

function OrderButton({ className = "", children = "Order now" }: { className?: string; children?: React.ReactNode }) {
  return <a href="#order" className={`lm-order ${className}`} onClick={(e) => e.preventDefault()}>{children}</a>;
}

function Newsletter({ dark, place, show }: { dark: boolean; place: "hero" | "fixed"; show: boolean }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className={`lm-news lm-news--${place} ${show ? "is-in" : ""} ${dark ? "is-dark" : ""} ${open ? "is-open" : ""}`}>
      <div className="lm-news-box" style={{ maxHeight: open ? 412 : 90 }}>
        <div className="lm-news-pad">
          <div className="lm-news-closed">
            <button className="lm-news-tg" onClick={() => setOpen(true)} tabIndex={open ? -1 : 0}>
              <p className="lm-news-t">Newsletter</p>
              <p className="lm-news-s">Get updates · No spam</p>
            </button>
          </div>
          <div className="lm-news-opened">
            <button className="lm-news-tg" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <p className="lm-news-t">Newsletter</p>
              <p className="lm-news-d">Occasional notes on new releases, guides and reading lists. No spam.</p>
            </button>
            <form className="lm-news-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <input type="email" required placeholder="E-MAIL" aria-label="Email" tabIndex={open ? 0 : -1} />
              <button type="submit" tabIndex={open ? 0 : -1}>{sent ? "Thanks" : "Subscribe"}</button>
            </form>
          </div>
          <button className="lm-news-x" aria-label="Close newsletter popup" onClick={(e) => { (e.currentTarget.closest(".lm-news") as HTMLElement).classList.add("is-gone"); try { sessionStorage.setItem("lumen-news", "1"); } catch {} }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      <button className="lm-news-chev" aria-label={open ? "Collapse newsletter" : "Expand newsletter"} onClick={() => setOpen(!open)}>
        <svg width="12" height="8" viewBox="0 0 12 8" style={{ transform: open ? "rotate(180deg)" : "" }}><path d="M1 6.5l5-5 5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [dark, setDark] = useState(false);
  const [addon, setAddon] = useState(true);
  const [newsIn, setNewsIn] = useState(false);
  const [newsPlace, setNewsPlace] = useState<"hero" | "fixed">("hero");
  const [menu, setMenu] = useState(false);
  const [film, setFilm] = useState(false);
  const [rm, setRm] = useState(false);

  useEffect(() => {
    const R = root.current!;
    gsap.registerPlugin(ScrollTrigger);
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRm(RM);
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...R.querySelectorAll<T>(s)];
    const kills: (() => void)[] = [];
    let alive = true;

    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    /* smooth scroll */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); gsap.ticker.lagSmoothing(500, 33); lenis!.destroy(); });
    }
    (R as HTMLDivElement & { lenis?: Lenis | null }).lenis = lenis;

    /* grass in the hero, painted once (and on resize) */
    const grass = $<HTMLCanvasElement>(".lm-grass");
    paintGrass(grass);
    let gt = 0;
    const onRs = () => { clearTimeout(gt); gt = window.setTimeout(() => alive && paintGrass(grass), 200); };
    addEventListener("resize", onRs);
    kills.push(() => removeEventListener("resize", onRs));

    /* window light on the wall + the wall colour (cream, then sunset peach, then amber) */
    const wall = $(".lm-wall");
    const tint = { day: 0, night: 0 };
    const paintWall = () => { wall.style.backgroundColor = `rgb(${mix(mix(CREAM, PEACH, tint.day), AMBER, tint.night).join(",")})`; };
    paintWall();
    const shade = windowShade($<HTMLCanvasElement>(".lm-shade"), { reduced: RM, angle: -34, slats: 9, strength: 0.17 });
    kills.push(shade.kill);

    /* newsletter: in by 500ms; on phones only after 300px of scroll */
    let newsT = 0;
    let dismissed = false;
    try { dismissed = sessionStorage.getItem("lumen-news") === "1"; } catch {}
    if (!dismissed) {
      if (innerWidth >= 1024) newsT = window.setTimeout(() => setNewsIn(true), 500);
      else {
        const once = () => { if (scrollY > 300) { removeEventListener("scroll", once); newsT = window.setTimeout(() => setNewsIn(true), 500); } };
        addEventListener("scroll", once, { passive: true });
        kills.push(() => removeEventListener("scroll", once));
      }
    }
    kills.push(() => clearTimeout(newsT));

    /* header state: dark over the night sections, addon at the top and from Explore to the footer */
    let lightsDark = false;
    const explore = $("#explore"), footer = $(".lm-footer");
    const onScroll = () => {
      const vh = innerHeight, y = scrollY;
      const e = explore.getBoundingClientRect(), f = footer.getBoundingClientRect();
      const inDark = lightsDark || e.top <= 40;
      setDark(inDark);
      const between = e.top <= vh && f.top > 0.1 * vh;
      setAddon(between || y <= vh * 0.75);
      setNewsPlace(y > vh * 1.1 || innerWidth < 1024 ? "fixed" : "hero");
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    const mm = gsap.matchMedia();
    if (!RM) {
      /* hero: the tablet on the grass turns a little and changes finish as the hero scrolls (desktop) */
      mm.add("(min-width: 1024px)", () => {
        const dev = $(".lm-hero .lm-device");
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".lm-hero", start: "top top", end: "bottom bottom", scrub: true } });
        tl.fromTo(dev, { rotation: 13, scale: 1, xPercent: 0, "--lm-body": "#e8e2d6", "--lm-screen": "#dcd6c9", "--lm-ink": "#38362f" },
          { rotation: 9, scale: 1.07, xPercent: 4, "--lm-body": "#4c76b2", "--lm-screen": "#f2a019", "--lm-ink": "#4a3006", duration: 1 });
        tl.fromTo(".lm-hero .lm-petal--a", { rotation: -20, x: 0 }, { rotation: 8, x: 30, duration: 1 }, 0);
        tl.fromTo(".lm-hero .lm-petal--b", { rotation: 30, y: 0 }, { rotation: 50, y: -40, duration: 1 }, 0);
      });

      /* intro statement: two lines of 3D characters on a 0..100 scroll timeline */
      const first = $(".lm-intro-a"), second = $(".lm-intro-b");
      const ca = splitChars(first), cb = splitChars(second);
      let pinged = false;
      let ping: gsap.core.Timeline | null = null;
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".lm-intro", start: "top top", end: "bottom bottom", scrub: true,
        onUpdate: (s) => { const on = s.progress >= 0.35; if (on !== pinged && ping) { pinged = on; if (on) ping.play(); else ping.reverse(); } } } });
      tl.set(".lm-intro-stage", { visibility: "visible" }, 0);
      charsIn(tl, ca, 15, 35, 2 / 6);
      tl.to(first, { opacity: 0, duration: 10 }, 41);
      charsIn(tl, cb, 50, 70, 4 / 6);
      tl.to(second, { opacity: 0, duration: 10 }, 76);
      tl.to({}, { duration: 100 - tl.duration() }, tl.duration());
      // the last word turns red and a notification dot pops up when the first line is complete
      ping = gsap.timeline({ paused: true })
        .to(first.querySelectorAll(`.char[data-word="${INTRO.alert}"]`), { color: "#ff6f6f", duration: 0.2 })
        .fromTo(".lm-notif", { y: 0, opacity: 0 }, { y: -5, opacity: 1, ease: "power2.out", duration: 0.2 }, "<")
        .to(".lm-notif", { y: 0, ease: "power2.in", duration: 0.1 });

      /* horizontal run (desktop) with the sunset tint over the outdoor features */
      mm.add("(min-width: 1024px)", () => {
        const feats = $("#lm-outside");
        const t = stickyTrack($(".lm-hwrap"), $(".lm-track"), {
          gap: 20, minWidth: 1024,
          onProgress: () => {
            const r = feats.getBoundingClientRect();
            // tint goes up while the features panel crosses from the right edge to the left half
            const p = Math.min(1, Math.max(0, (innerWidth * 1.2 - r.left) / (innerWidth * 1.4)));
            tint.day = gsap.parseEase("power1.inOut")(p);
            paintWall();
          },
        });
        ScrollTrigger.refresh();
        return () => { t.kill(); tint.day = 0; paintWall(); };
      });
      mm.add("(max-width: 1023px)", () => {
        const st = ScrollTrigger.create({ trigger: "#lm-outside", start: "top bottom", end: "bottom center", scrub: true,
          onUpdate: (s) => { tint.day = s.progress; paintWall(); } });
        return () => st.kill();
      });

      /* lights out: amber wall, then the amber screen pulls back into a glowing tablet, aside slides in */
      mm.add({ desk: "(min-width: 1024px)", phone: "(max-width: 1023px)" }, (ctx) => {
        const desk = ctx.conditions!.desk;
        const stage = $(".lm-lights-stage"), tab = $(".lm-glow"), screen = $(".lm-glow-screen");
        const ta = splitChars($(".lm-lights-a")), tb = splitChars($(".lm-lights-b"));
        const aside = $$(".lm-aside > *");
        const coverScale = () => {
          const r = screen.getBoundingClientRect();
          const s = Number(gsap.getProperty(tab, "scale")) || 1;
          return Math.max(innerWidth / (r.width / s), innerHeight / (r.height / s)) * 1.08;
        };
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
          trigger: ".lm-lights", start: desk ? "top bottom" : "top 60%", end: "bottom bottom", scrub: true, invalidateOnRefresh: true,
        } });
        // the fixed stage stays up until the next section has covered it
        const vis = ScrollTrigger.create({ trigger: ".lm-lights", start: desk ? "top bottom" : "top 60%", end: "bottom top",
          onToggle: (s) => { stage.style.visibility = s.isActive ? "visible" : "hidden"; } });
        const st = tl.scrollTrigger!;
        tl.fromTo(tint, { night: 0 }, { night: 1, duration: 20, ease: "power1.inOut", onUpdate: paintWall }, 0);
        charsIn(tl, ta, 9, 27, 4 / 6);
        charsIn(tl, tb, 23, 40, 0.5);
        tl.fromTo(".lm-shade", { opacity: 1 }, { opacity: 0, duration: 12 }, 30);
        tl.fromTo([".lm-lights-a", ".lm-lights-b"], { color: "#ffffff" }, { color: "#000000", duration: 10, ease: "power1.inOut" }, 40);
        tl.fromTo(tab, { opacity: 0 }, { opacity: 1, duration: 10 }, 40);
        tl.fromTo(tab, { scale: () => coverScale() }, { scale: 1, duration: 15, ease: "power2.inOut", immediateRender: true }, 50);
        tl.fromTo(".lm-lights-bg", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 50);
        tl.fromTo(".lm-lights-title", { z: 100 }, { z: 0, duration: 15, ease: "power2.inOut" }, 50);
        tl.to(".lm-lights-title", { opacity: 0, duration: 7.5, ease: "power2.inOut" }, 65);
        if (desk) tl.fromTo(tab, { x: 0 }, { x: () => -$(".lm-aside").offsetWidth * 0.74, duration: 22.5, ease: "power2.inOut" }, 70);
        else tl.fromTo(tab, { y: 0 }, { y: () => -innerHeight * 0.24, scale: 0.62, duration: 22.5, ease: "power2.inOut" }, 70);
        tl.fromTo(aside, { x: desk ? 120 : 0, y: desk ? 0 : 40 }, { x: 0, y: 0, duration: 15, stagger: 5, ease: "power2.inOut" }, 70);
        tl.fromTo(aside, { opacity: 0 }, { opacity: 1, duration: 10, stagger: 2.5, ease: "power2.out" }, 85);
        tl.to({}, { duration: Math.max(0, 100 - tl.duration()) }, tl.duration());
        // header turns dark at 42%, tilt follows the pointer once the tablet has pulled back
        const tilt = { f: 0 };
        tl.fromTo(tilt, { f: 0 }, { f: 1, duration: 15 }, 50).to(tilt, { f: 0, duration: 22.5 }, 70);
        const onTick = () => { const d = st.progress > 0.42 && vis.isActive; if (d !== lightsDark) { lightsDark = d; onScroll(); } };
        const onMove = (e: PointerEvent) => {
          const x = (e.clientX - innerWidth / 2) / innerWidth, y = (e.clientY - innerHeight / 2) / innerHeight;
          gsap.to(".lm-glow-in", { rotationX: -y * 4.5 * tilt.f * 2, rotationY: x * 4.5 * tilt.f * 2, duration: 0.6, ease: "power2.out", overwrite: true });
        };
        gsap.ticker.add(onTick);
        addEventListener("pointermove", onMove);
        return () => { vis.kill(); gsap.ticker.remove(onTick); removeEventListener("pointermove", onMove); lightsDark = false; };
      });

      /* testimonials: cards rise at their own depth, then the title splits and its letters swing away (desktop) */
      mm.add("(min-width: 1024px)", () => {
        const ta = splitChars($(".lm-say-a")), tb = splitChars($(".lm-say-b"));
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".lm-cards", start: "top bottom", end: "bottom top", scrub: true } });
        $$(".lm-card").forEach((c) => {
          const f = Number(c.dataset.factor) || 1;
          tl.fromTo(c, { yPercent: 100 * f, z: 100 * (f - 1) }, { yPercent: -100 * f, duration: 100 }, 0);
        });
        charsOut(tl, ta, 62.5, 70, -1);
        charsOut(tl, tb, 62.5, 70, 1);
        tl.fromTo(".lm-say-a", { x: 0 }, { x: -600, duration: 35, ease: "power2.in" }, 55);
        tl.fromTo(".lm-say-b", { x: 0 }, { x: 600, duration: 35, ease: "power2.in" }, 55);
      });
    }

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setFilm(false); setMenu(false); } };
    addEventListener("keydown", onKey);
    kills.push(() => removeEventListener("keydown", onKey));

    // fonts can change line breaks: measure again once they are in
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());

    return () => { alive = false; mm.revert(); ScrollTrigger.getAll().forEach((s) => s.kill()); kills.forEach((k) => k()); };
  }, []);

  /* the film: scroll back to the top first (as the reference), then open */
  const openFilm = () => {
    const lenis = (root.current as HTMLDivElement & { lenis?: Lenis | null })?.lenis;
    if (lenis && scrollY > innerHeight) lenis.scrollTo(0, { duration: 0.7, onComplete: () => setFilm(true) });
    else setFilm(true);
  };
  useEffect(() => {
    const lenis = (root.current as HTMLDivElement & { lenis?: Lenis | null })?.lenis;
    if (film || menu) lenis?.stop(); else lenis?.start();
  }, [film, menu]);

  return (
    <div className={`lumen ${rm ? "lm-rm" : ""}`} ref={root} id="top">
      <div className="lm-wall" aria-hidden="true" />
      <canvas className="lm-shade" aria-hidden="true" />

      {/* header */}
      <header className={`lm-header ${dark ? "is-dark" : ""}`}>
        <a className="lm-logo" href="#top" aria-label="Lumen home"><Mark /></a>
        <div className="lm-navwrap">
          <nav className={`lm-nav ${addon ? "has-addon" : ""}`} aria-label="Main">
            <ul className="lm-nav-ul">
              {NAV.map((n) => <li key={n.label}><a href={n.href} className={n.current ? "is-current" : ""}>{n.label}</a></li>)}
              <li><OrderButton className="lm-order--nav">{HERO.cta}</OrderButton></li>
            </ul>
            <div className="lm-addon" aria-hidden={!addon}>
              <div className="lm-addon-in">
                <p className="lm-addon-t">{ADDON.title}</p>
                <p className="lm-addon-s">{ADDON.line}</p>
                <a className="lm-addon-s lm-addon-l" href="#explore">{ADDON.link}</a>
              </div>
            </div>
          </nav>
          <a className={`lm-badge ${addon ? "is-in" : ""}`} href="#explore" aria-label="Field Kit sample bundle">
            <svg viewBox="0 0 120 120">
              <defs><path id="lmBadgeP" d="M60 60m-44 0a44 44 0 1188 0a44 44 0 11-88 0" /></defs>
              <circle cx="60" cy="60" r="58" fill="#f5d17a" />
              <circle cx="60" cy="60" r="52" fill="none" stroke="#c48f1c" strokeWidth="1" />
              <text fontSize="10.5" fontWeight="600" letterSpacing="2.2" fill="#9c6a0c"><textPath href="#lmBadgeP">{ADDON.badge}</textPath></text>
              <text x="60" y="58" textAnchor="middle" fontSize="19" fontWeight="500" fill="#7d5208">lumen</text>
              <text x="60" y="76" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="2" fill="#7d5208">KIT</text>
            </svg>
          </a>
        </div>
        <div className="lm-mbar">
          <OrderButton className="lm-order--mbar">{HERO.cta}</OrderButton>
          <button className="lm-burger" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={`lm-menu ${menu ? "is-open" : ""}`} aria-hidden={!menu}>
        <button className="lm-menu-scrim" aria-label="Close menu" onClick={() => setMenu(false)} tabIndex={-1} />
        <div className="lm-menu-panel">
          <ul>{NAV.map((n) => <li key={n.label}><a href={n.href} onClick={() => setMenu(false)}>{n.label}</a></li>)}</ul>
          <form className="lm-news-form lm-menu-form" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="E-MAIL" aria-label="Email" /><button type="submit">Subscribe</button></form>
          <OrderButton className="lm-order--lg">{HERO.cta}</OrderButton>
        </div>
      </div>

      <Newsletter dark={dark} place="fixed" show={newsIn && newsPlace === "fixed"} />

      <main>
        {/* hero */}
        <section className="lm-hero">
          <div className="lm-hero-sticky">
            <div className="lm-hero-card">
              <canvas className="lm-grass" aria-hidden="true" />
              <Petal className="lm-petal lm-petal--a" />
              <Petal className="lm-petal lm-petal--b" color="#e3a083" />
              <Device className="lm-hero-device" drawing="flower" />
              <div className="lm-hero-row">
                <div className="lm-hero-copy">
                  <div>
                    <h1 className="lm-title lm-hero-h">{HERO.title[0]} <span className="nw">{HERO.title[1]}</span></h1>
                    <p className="lm-hero-p">{HERO.sub}</p>
                  </div>
                  <button className="lm-video" onClick={openFilm} aria-label={HERO.film}>
                    <span className="lm-video-in">
                      <img src="/lumen/park.jpg" alt="" />
                      <span className="lm-video-veil" />
                      <svg className="lm-video-play" viewBox="0 0 40 46"><path d="M40 23L0 46V0z" fill="currentColor" /></svg>
                    </span>
                  </button>
                </div>
                <div className="lm-hero-side">
                  <Newsletter dark={false} place="hero" show={newsIn && newsPlace === "hero"} />
                  <p className="lm-stock"><svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4l3 3 5-6" stroke="currentColor" fill="none" strokeWidth="1.4" /></svg>{HERO.stock}</p>
                  <OrderButton className="lm-order--lg">{HERO.cta}</OrderButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* intro statement */}
        <section className="lm-intro">
          <div className="lm-intro-stage">
            <h2 className="lm-intro-h lm-intro-a">
              {INTRO.a}<span className="lm-notif-wrap" data-keep=""><span className="lm-notif">1</span></span>
            </h2>
            <h2 className="lm-intro-h lm-intro-b">{INTRO.b[0]}<em>{INTRO.b[1]}</em>{INTRO.b[2]}</h2>
          </div>
        </section>

        {/* horizontal run */}
        <section className="lm-hwrap">
          <div className="lm-hsticky">
            <div className="lm-track">
              <div className="lm-panel lm-spacer" data-w="100" />
              <div className="lm-panel lm-wake" data-w="100">
                <div className="lm-wake-card">
                  <div className="lm-wake-bg" aria-hidden="true">
                    <Device drawing="stone" sleeve="#c8642a" className="lm-wake-device" />
                  </div>
                  <div className="lm-wake-row">
                    <h2 className="lm-title">{WAKE.title[0]} <span className="nw">{WAKE.title[1]}</span><br /><em>{WAKE.title[2]}</em> {WAKE.title[3]}</h2>
                    <div className="lm-feats lm-feats--light">
                      {WAKE.features.map((f) => <div className="lm-feat" key={f.title}><Icon name={f.icon} /><div><h3>{f.title}</h3><p>{f.text}</p></div></div>)}
                    </div>
                  </div>
                </div>
                <div className="lm-feats lm-feats--under">
                  {WAKE.features.map((f) => <div className="lm-feat" key={f.title}><Icon name={f.icon} /><div><h3>{f.title}</h3><p>{f.text}</p></div></div>)}
                </div>
              </div>
              <div className="lm-panel lm-learn" data-w="100">
                <div className="lm-learn-tiles">
                  {LEARN.tiles.map((t) => (
                    <figure key={t.title} className="lm-tile">
                      <div className="lm-tile-img"><img src={t.img} alt="" draggable={false} /></div>
                      <div className="lm-tile-txt"><p>{t.title}</p><figcaption>{t.caption}</figcaption></div>
                    </figure>
                  ))}
                </div>
                <div className="lm-learn-foot">
                  <h2 className="lm-title lm-learn-h">{LEARN.title[0]} <br className="dsk" />{LEARN.title[1]}</h2>
                  <div className="lm-learn-side"><p className="lm-learn-l">{LEARN.label}</p><p>{LEARN.text}</p></div>
                </div>
              </div>
              <div className="lm-panel lm-apps" data-w="50">
                <div className="lm-apps-in">
                  <Phases className="lm-apps-ph" />
                  <h2 className="lm-title lm-apps-h">{APPS.title[0]}<br className="dsk" /> {APPS.title[1]}</h2>
                  <p className="lm-apps-p">{APPS.text}</p>
                  <div className="lm-apps-grid">{APPS.icons.map((i) => <div key={i}><Icon name={i} /></div>)}</div>
                </div>
              </div>
              <div className="lm-panel lm-bag" data-w="50"><img src="/lumen/bag.jpg" alt="A leather backpack ready for a day out" draggable={false} /></div>
              <div className="lm-panel lm-vision" data-w="40">
                <Burst className="lm-vision-burst" />
                <Phases className="lm-vision-ph" />
                <p>{VISION}</p>
              </div>
              <div className="lm-panel lm-outdoor" data-w="120">
                <picture>
                  <source media="(max-width: 1023px)" srcSet="/lumen/hiker.jpg" />
                  <img src="/lumen/field.jpg" alt="A wide field under a clear sky" draggable={false} />
                </picture>
                <div className="lm-outdoor-row">
                  <div>
                    <p className="lm-outdoor-k">{OUTDOOR.kicker}<Icon name="eye" /></p>
                    <h2 className="lm-title">{OUTDOOR.title.map(([t, s], i) => t === "|" ? <br key={i} /> : s ? <em key={i}>{t}</em> : <span key={i}>{t}</span>)}</h2>
                  </div>
                  <p className="lm-outdoor-p">{OUTDOOR.text[0]}<br /><br />{OUTDOOR.text[1]}</p>
                </div>
              </div>
              <div className="lm-panel lm-outside" id="lm-outside" data-w="100">
                <div className="lm-outside-img"><img src="/lumen/grass.jpg" alt="" draggable={false} /><Device drawing="grass" className="lm-outside-device" /></div>
                <div className="lm-feats lm-feats--row">
                  {OUTDOOR.features.map((f) => <div className="lm-feat" key={f.title}><Icon name={f.icon} /><div><h3>{f.title}</h3><p>{f.text}</p></div></div>)}
                </div>
              </div>
              <div className="lm-panel lm-spacer" data-w="100" />
            </div>
          </div>
        </section>

        {/* lights out */}
        <section className="lm-lights">
          <div className="lm-lights-stage">
            <div className="lm-lights-bg" />
            <div className="lm-glow">
              <div className="lm-glow-in">
                <div className="lm-glow-body"><div className="lm-glow-screen" /></div>
              </div>
            </div>
            <h2 className="lm-lights-title"><span className="lm-lights-a">{LIGHTS.a}</span><span className="lm-lights-b">{LIGHTS.b}</span></h2>
            <div className="lm-aside-wrap">
              <div className="lm-aside">
                <h3 className="lm-title">{LIGHTS.asideTitle}</h3>
                <p className="lm-aside-p">{LIGHTS.asideText}</p>
                <div className="lm-aside-cols">
                  {LIGHTS.cols.map((c) => <div className="lm-feat lm-feat--col" key={c.title}><Icon name={c.icon} /><div><h3>{c.title}</h3><p>{c.text}</p></div></div>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* explore */}
        <section className="lm-explore" id="explore">
          <div className="lm-container">
            <Phases className="lm-ph-light" />
            <div className="lm-explore-grid">
              <div className="lm-explore-txt">
                <h2 className="lm-title">{EXPLORE.title[0]}<br />{EXPLORE.title[1]}</h2>
                <p>{EXPLORE.text}</p>
              </div>
              <div className="lm-explore-cards">
                {EXPLORE.cards.map((c) => (
                  <a key={c.label} href="#explore" className="lm-xcard">
                    <span className="lm-xcard-ico"><Icon name={c.icon} /></span>
                    <span className="lm-xcard-l">{c.label} <svg width="11" height="9" viewBox="0 0 11 9"><path d="M0 4.5h9.5M6 1l3.5 3.5L6 8" stroke="currentColor" fill="none" strokeWidth="1.3" /></svg></span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* testimonials (sample) */}
        <section className="lm-reviews">
          <div className="lm-container">
            <h2 className="lm-say lm-title"><span className="lm-say-a">What people</span><span className="lm-say-b">are saying</span></h2>
            <div className="lm-cards">
              {REVIEWS.map((r, i) => (
                <article key={r.name} className="lm-card" data-factor={r.factor} style={{ ["--x" as string]: r.x + "%", ["--y" as string]: r.y + "%", zIndex: 30 - i * 10 }}>
                  <header><span className="lm-av">{r.name[0]}</span><div><p className="lm-card-n">{r.name}</p><p className="lm-card-r">Sample review</p></div></header>
                  <p className="lm-card-q">{r.quote}</p>
                  <p className="lm-card-m">Placeholder, not a real customer</p>
                </article>
              ))}
            </div>
            <div className="lm-press">
              <p className="lm-press-l">{PRESS.label}</p>
              <div className="lm-press-row">{PRESS.names.map((n, i) => <span key={n} className={`lm-pub lm-pub--${i}`}>{n}</span>)}</div>
              <p className="lm-press-n">{PRESS.note}</p>
            </div>
          </div>
        </section>

        {/* benefit letter */}
        <section className="lm-benefit">
          <div className="lm-benefit-in">
            <div className="lm-benefit-art"><Burst className="lm-spin" dashed={false} color="#ff9d00" /></div>
            <div className="lm-benefit-txt">
              <h2 className="lm-title">{BENEFIT.title[0]}<br />{BENEFIT.title[1]}</h2>
              {BENEFIT.paras.map((p, i) => <p key={i}>{p}</p>)}
              <p className="lm-sign"><em>{BENEFIT.sign[0]}</em><br /><em>{BENEFIT.sign[1]}</em></p>
            </div>
          </div>
        </section>

        {/* at a glance */}
        <section className="lm-glance">
          <div className="lm-container">
            <h3 className="lm-glance-h"><span className="lm-glance-tag">{GLANCE.tag}</span> {GLANCE.title}</h3>
            <div className="lm-glance-row">
              {GLANCE.items.map((g) => <div key={g.text} className="lm-glance-i"><Icon name={g.icon} /><p>{g.text}</p></div>)}
            </div>
          </div>
        </section>

        {/* footer */}
        <footer className="lm-footer">
          <section className="lm-fhero">
            <img src="/lumen/fire.jpg" alt="" className="lm-fhero-img" />
            <div className="lm-fhero-in">
              <p className="lm-word" aria-label="Lumen">{FOOTER.word}</p>
              <OrderButton className="lm-order--wide">{FOOTER.cta}</OrderButton>
              <p className="lm-ships">{FOOTER.ships}</p>
            </div>
          </section>
          <div className="lm-container lm-fbot">
            <div className="lm-fbrand">
              <div className="lm-flogo"><Mark className="lm-flogo-m" /><p>{FOOTER.company.map((c) => <span key={c}>{c}</span>)}</p></div>
              <div className="lm-legal">{FOOTER.legal.map((l) => <p key={l}>{l}</p>)}<p className="lm-replica">{FOOTER.note}</p></div>
            </div>
            <div className="lm-fcols">
              <div><span className="lm-flabel">Navigation</span><ul>{FOOTER.nav.map((n) => <li key={n}><a href="#top">{n}</a></li>)}</ul></div>
              <div><span className="lm-flabel">Who we are</span><p>{FOOTER.who}</p></div>
              <div className="lm-fsoc"><span className="lm-flabel">Socials</span>
                <div className="lm-socials">
                  <a href="#top" aria-label="Social link (sample)"><svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="2" /></svg></a>
                  <a href="#top" aria-label="Social link (sample)"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>
                  <a href="#top" aria-label="Social link (sample)"><svg viewBox="0 0 24 24"><path d="M14 4v10a3.5 3.5 0 11-3.5-3.5M14 4c.5 2.5 2.5 4 5 4" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>
                </div>
              </div>
              <div className="lm-fupd"><span className="lm-flabel">Get updates</span>
                <form className="lm-fform" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="E-MAIL" aria-label="Email" /><button type="submit">Get updates</button></form>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <div className={`lm-film ${film ? "is-open" : ""}`} aria-hidden={!film} role="dialog" aria-label="Sample film">
        <div className="lm-film-box">
          {film && <img src="/lumen/park.jpg" alt="" className="lm-film-img" />}
          <p className="lm-film-cap">Sample film made from a still photo</p>
          <button className="lm-film-x" onClick={() => setFilm(false)} aria-label="Close film">
            <svg width="14" height="14" viewBox="0 0 12 12"><path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
