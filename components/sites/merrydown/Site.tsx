"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import SplashChooser from "@/lib/patterns/splash-chooser";
import TicketTab from "@/lib/patterns/ticket-tab";
import { SpeechBubble, makeSlideCarousel } from "@/lib/patterns/bubble-carousel";
import { U, NAV, BAR, HERO, STEPS, EVENTS, QUOTES, QUOTE_TITLE, SPLASH, FOOTER } from "./content";

gsap.registerPlugin(ScrollTrigger);

const C = { teal: "#83afb4", rose: "#df668a", gold: "#d7a900", lilac: "#c89fca", plum: "#83334a", peach: "#ffb4ab", slate: "#565a5c", ink: "#312f30" };

/* ---------- drawn marks (all original) ---------- */
// Merrydown wordmark: a scoop with script lettering, a swoosh ring and a waffle cone
const Logo = ({ color = C.teal, cone = color }: { color?: string; cone?: string }) => (
  <svg className="md-logo-svg" viewBox="0 0 132 198" aria-label="Merrydown Farm" role="img">
    <circle cx="66" cy="64" r="56" fill="none" stroke={color} strokeWidth="4" />
    <text x="66" y="30" textAnchor="middle" className="md-logo-small" fill={color}>the</text>
    <text x="64" y="66" textAnchor="middle" className="md-logo-t" fill={color} transform="rotate(-8 64 66)">Merry</text>
    <text x="70" y="98" textAnchor="middle" className="md-logo-t" fill={color} transform="rotate(-8 70 98)">down</text>
    <path d="M14 112 C30 128 98 132 124 104 C130 94 120 88 108 94" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <text x="66" y="141" textAnchor="middle" className="md-logo-farm" fill={color}>FARM</text>
    <path d="M40 146 L66 194 L92 146" fill="none" stroke={cone} strokeWidth="4" strokeLinejoin="round" />
    <path d="M50 150 L72 176 M60 150 L76 166 M70 150 L80 160 M82 150 L60 176 M72 150 L56 168 M62 150 L52 160" stroke={cone} strokeWidth="1.6" />
  </svg>
);
const DinerMark = ({ color = C.rose }: { color?: string }) => (
  <svg className="md-diner-svg" viewBox="0 0 230 110" aria-label="The Merrydown Drive-In Diner" role="img">
    <text x="115" y="18" textAnchor="middle" className="md-dm-the" fill={color}>T H E</text>
    <text x="115" y="66" textAnchor="middle" className="md-dm-script" fill={color}>Merrydown</text>
    <text x="115" y="100" textAnchor="middle" className="md-dm-drive" fill={color}>DRIVE-IN DINER</text>
  </svg>
);
const Chev = () => <svg className="md-chev" viewBox="0 0 12 8" aria-hidden><path d="M1.5 1.5L6 6l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 14 24" aria-hidden><path d={dir === "l" ? "M11 3L3 12l8 9" : "M3 3l8 9-8 9"} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Social = ({ k }: { k: string }) => {
  if (k === "ig") return <svg viewBox="0 0 24 24" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" /></svg>;
  if (k === "fb") return <svg viewBox="0 0 24 24" aria-hidden><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M13.6 21v-7h2.3l.4-2.7h-2.7V9.6c0-.8.3-1.3 1.4-1.3h1.4V5.9a17 17 0 00-2-.1c-2 0-3.4 1.2-3.4 3.5v2h-2.3V14h2.3v7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
  if (k === "yt") return <svg viewBox="0 0 24 24" aria-hidden><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden><path d="M14.5 3c.4 2.3 1.8 3.8 4.2 4v3c-1.6 0-3-.5-4.2-1.3v6.1a5.3 5.3 0 11-5.3-5.3c.3 0 .6 0 .9.1v3.1a2.3 2.3 0 102.3 2.2V3z" fill="currentColor" /></svg>;
};

// the grey bar's dripping top edge (left end), drawn in bar coordinates: y 135 = bar top
const BarWave = () => (
  <svg className="md-bar-wave" viewBox="0 105 360 120" aria-hidden>
    <rect x="0" y="105" width="360" height="88" fill="#fff" />
    <path
      d="M21 193 C20 168 24 141 36 141 C49 141 52 176 63 176 C76 176 82 119 101 119 C120 119 134 176 151 176 C168 176 168 112 214 112 C256 112 292 126 312 132 C326 135 340 135 360 135 L360 193Z"
      fill={C.slate}
    />
    <path d="M0 150 C0 170 0 190 6 204 C10 214 18 214 20 204 C22 196 21 180 21 150Z" fill="#fff" />
  </svg>
);

// pale shapes behind "How it works"
const HowShapes = () => (
  <svg className="md-how-shapes" viewBox="0 0 1280 890" preserveAspectRatio="none" aria-hidden>
    <path d="M0 640 C20 560 44 470 64 470 C84 470 70 560 54 640 C40 720 70 780 130 800 L0 800Z" fill="#fff" />
    <path d="M1280 290 C1240 260 1210 290 1200 330 C1190 380 1100 420 1060 500 C1030 560 1040 640 1080 720 C1110 780 1180 790 1280 760Z" fill="#fff" />
    <path d="M760 520 C800 470 880 470 910 520 C940 570 900 620 850 620 C800 620 730 570 760 520Z" fill="#fff" opacity=".7" />
  </svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const evRoot = useRef<HTMLDivElement>(null);
  const evPrev = useRef<HTMLButtonElement>(null);
  const evNext = useRef<HTMLButtonElement>(null);
  const evDots = useRef<HTMLDivElement>(null);
  const qRoot = useRef<HTMLDivElement>(null);
  const qDots = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [sub, setSub] = useState(-1);
  const [splash, setSplash] = useState(false);

  /* splash: once per session like the reference; ?splash=0 skips it, ?splash=1 forces it */
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("splash");
    if (q === "0") return;
    let seen = false;
    try { seen = sessionStorage.getItem("merrydown-splash") === "1"; } catch { /* storage blocked */ }
    if (q === "1" || !seen) setSplash(true);
  }, []);
  const closeSplash = useCallback(() => {
    setSplash(false);
    try { sessionStorage.setItem("merrydown-splash", "1"); } catch { /* ignore */ }
  }, []);
  const lockScroll = useCallback((on: boolean) => { const l = lenisRef.current; if (l) (on ? l.stop() : l.start()); }, []);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    let raf = 0;
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      if (document.documentElement.style.overflow === "hidden") lenis.stop();
    }

    /* entrance animations, Elementor style: hero fades in (1.25s), the steps title and cards slide in from the left */
    if (!RM) {
      R.classList.add("md-anim");
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }), { rootMargin: "0px 0px -8% 0px" });
      R.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
      kills.push(() => io.disconnect());
    }

    /* carousels */
    const ev = makeSlideCarousel(evRoot.current!, {
      perView: (w) => (w < 560 ? 1 : w < 900 ? 2 : 3),
      gap: (w) => (w < 560 ? 0 : 40),
      rewind: true, autoplay: 5000, speed: 500, pauseOnHover: true,
      prev: evPrev.current, next: evNext.current, bullets: evDots.current, bulletClass: "md-dot", reduced: RM,
    });
    const qc = makeSlideCarousel(qRoot.current!, {
      perView: (w) => (w < 700 ? 1.13 : 2),
      gap: (w) => (w < 700 ? 20 : 50),
      loop: true, autoplay: 5000, speed: 500, pauseOnHover: true,
      bullets: qDots.current, bulletClass: "md-dot", reduced: RM,
    });
    kills.push(ev.destroy, qc.destroy);

    const refresh = () => { if (alive) ScrollTrigger.refresh(); };
    addEventListener("load", refresh);
    kills.push(() => removeEventListener("load", refresh));

    return () => {
      alive = false;
      kills.forEach((k) => k());
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenisRef.current = null;
      R.classList.remove("md-anim");
    };
  }, []);

  /* phone menu: lock scroll while open */
  useEffect(() => {
    const l = lenisRef.current;
    if (menu) { l?.stop(); document.documentElement.style.overflow = "hidden"; }
    else if (!splash) { l?.start(); document.documentElement.style.overflow = ""; }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menu, splash]);

  return (
    <div className="merrydown" ref={root}>
      <SplashChooser
        open={splash}
        onClose={closeSplash}
        lockScroll={lockScroll}
        className="md-splash"
        closeLabel="Close and go to Merrydown Farm"
        panels={[
          {
            bg: "#7ea9ae", wave: "#87b1b6", blobSeed: 5, blobArms: 9, label: "Merrydown Farm",
            heading: <><span className="md-sp-desk">{SPLASH.farm.heading}</span><span className="md-sp-phone">{SPLASH.farm.phoneHeading}</span></>,
            children: (
              <>
                <span className="md-sp-logo"><Logo /></span>
                <h4 className="md-sp-line md-sp-line-farm">{SPLASH.farm.line.map((l, i) => <span key={i}>{l}</span>)}</h4>
                <button type="button" className="md-sp-btn md-sp-btn-farm" onClick={closeSplash}>{SPLASH.farm.primary}</button>
                <a href="#tickets" className="md-sp-btn md-sp-btn-tix" onClick={closeSplash}>{SPLASH.farm.secondary}</a>
              </>
            ),
          },
          {
            bg: "#e06388", wave: "#e97c98", blobSeed: 27, blobArms: 9, label: "The Merrydown Drive-In Diner",
            heading: SPLASH.diner.heading,
            children: (
              <>
                <span className="md-sp-diner"><DinerMark /></span>
                <h4 className="md-sp-line md-sp-line-diner">{SPLASH.diner.line.map((l, i) => <span key={i}>{l}</span>)}</h4>
                <a href="#diner" className="md-sp-btn md-sp-btn-diner" onClick={closeSplash}>{SPLASH.diner.primary}</a>
              </>
            ),
          },
        ]}
        footer={<p className="md-sp-foot">{SPLASH.foot}</p>}
      />

      {/* ---------- header ---------- */}
      <header className="md-head">
        <a href="#" className="md-logo" aria-label="Merrydown Farm home"><Logo /></a>
        <nav className="md-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.label} className="md-nav-item">
                <a href="#" className="md-nav-link" aria-haspopup="true">{n.label} <Chev /></a>
                <ul className="md-drop">
                  {n.items.map((it) => <li key={it}><a href="#">{it}</a></li>)}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
        <TicketTab href="#tickets" className="md-tickets" bg={C.gold} color="#fff" hoverColor="#fff3c4" dash="#fff" notch={12} perf={26} dashGap={5}>
          Book Tickets
        </TicketTab>
        <button type="button" className="md-burger" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}>
          <i /><i /><i />
        </button>
      </header>

      {/* ---------- info bar ---------- */}
      <div className="md-bar">
        <BarWave />
        {BAR.map((l, i) => (
          <p key={i}>{l.pre}<strong>{l.b1}</strong>{l.mid}<strong>{l.b2}</strong>{l.post}</p>
        ))}
      </div>

      {/* ---------- hero + Book Now tab ---------- */}
      <section className="md-hero" data-reveal="fade">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={U(HERO.id, 2000)} alt={HERO.alt} />
      </section>
      <div className="md-book-wrap" id="tickets">
        <div className="md-book">
          <h2>Book Now</h2>
          <TicketTab href="#tickets" className="md-book-ticket" bg="#fff" color={C.teal} hoverColor="#b2cdd2" dash="#c3d8db" notch={15} perf={36} dashGap={7}>
            Book here
          </TicketTab>
        </div>
      </div>

      {/* ---------- how it works ---------- */}
      <section className="md-how">
        <HowShapes />
        <div className="md-wrap">
          <h2 className="md-h2" data-reveal="left">How it works</h2>
          <p className="md-how-sub">It&rsquo;s as easy as 1, 2, 3...</p>
          <div className="md-steps">
            {STEPS.map((s) => (
              <article key={s.n} className={`md-step md-${s.tone}`} data-reveal="left">
                <figure className="md-step-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={U(s.id, 800)} alt={s.alt} loading="lazy" />
                  <span className="md-step-no" aria-hidden>STEP {s.n}</span>
                </figure>
                <div className="md-step-info">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href="#" className="md-step-btn">{s.cta}</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- upcoming events ---------- */}
      <section className="md-events">
        <div className="md-wrap">
          <h2 className="md-events-h">What&rsquo;s on?</h2>
          <p className="md-events-sub">Dates for your diary</p>
          <a href="#" className="md-pill">Upcoming Events</a>
          <div className="md-ev-shell">
            <button type="button" ref={evPrev} className="md-ev-arrow md-ev-prev" aria-label="Previous events"><Arrow dir="l" /></button>
            <div className="md-ev-view" ref={evRoot}>
              <div className="md-ev-track" data-track>
                {EVENTS.map((e) => (
                  <div className="md-ev-slide" data-slide key={e.title}>
                    <a href="#" className="md-ev-card">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={U(e.id, 700)} alt={e.alt} loading="lazy" draggable={false} />
                      <h5>{e.title}</h5>
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <button type="button" ref={evNext} className="md-ev-arrow md-ev-next" aria-label="Next events"><Arrow dir="r" /></button>
          </div>
          <div className="md-dots md-dots-w" ref={evDots} />
        </div>
      </section>

      {/* ---------- quotes ---------- */}
      <section className="md-quotes">
        <div className="md-wrap">
          <h2 className="md-h2 md-quotes-h">{QUOTE_TITLE}</h2>
          <div className="md-q-view" ref={qRoot}>
            <div className="md-q-track" data-track>
              {QUOTES.map((q, i) => (
                <div className="md-q-slide" data-slide key={i}>
                  <SpeechBubble bg={C.plum} className="md-bubble" tail={30} tailAt={60}>
                    <span className="md-sample">Sample review</span>
                    <p>{q}</p>
                  </SpeechBubble>
                </div>
              ))}
            </div>
          </div>
          <div className="md-dots md-dots-l" ref={qDots} />
        </div>
      </section>

      {/* ---------- newsletter (desktop strip) ---------- */}
      <section className="md-news">
        <h4>Sign up for farm news &amp; offers</h4>
        <form className="md-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Name*" aria-label="Name" />
          <input type="email" placeholder="Email*" aria-label="Email" />
          <button type="submit">Submit</button>
        </form>
      </section>

      {/* ---------- footer ---------- */}
      <footer className="md-foot">
        <div className="md-foot-grid">
          <div className="md-f-brand">
            <span className="md-f-logo"><Logo color="#fff" /></span>
            <p className="md-f-by">Made for the <strong>Motion Library</strong></p>
          </div>
          <div className="md-f-news">
            <p><strong>Latest News &amp; Updates</strong></p>
            <p><span>Sign up for farm news &amp; offers</span></p>
            <form className="md-form md-form-col" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Name*" aria-label="Name" />
              <input type="email" placeholder="Email*" aria-label="Email" />
              <button type="submit">Submit</button>
            </form>
          </div>
          <div className="md-f-col md-f-a">
            <ul>{FOOTER.colA.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul>
            <a href="#" className="md-f-pill">Contact</a>
          </div>
          <div className="md-f-col md-f-b">
            <ul>{FOOTER.colB.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul>
            <span className="md-f-award" aria-label="Sample badge: quiet hours friendly">
              <svg viewBox="0 0 28 28" aria-hidden><circle cx="14" cy="14" r="12" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8 15l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span>Quiet Hours<br />Friendly</span>
            </span>
          </div>
          <div className="md-f-col md-f-addr">
            <p>{FOOTER.address.map((l) => <span key={l}>{l}</span>)}</p>
            <div className="md-f-social">
              {["ig", "fb", "yt", "tt"].map((k) => <a key={k} href="#" aria-label={k}><Social k={k} /></a>)}
            </div>
          </div>
          <div className="md-f-col md-f-info">
            {FOOTER.info.map((l) => <p key={l}>{l}</p>)}
          </div>
          <div className="md-f-col md-f-end">
            <span className="md-f-bottle" aria-hidden>
              <svg viewBox="0 0 30 52"><path d="M10 2h10v8c0 3 6 6 6 14v24H4V24c0-8 6-11 6-14z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M5 30h20" stroke="currentColor" strokeWidth="2" /></svg>
            </span>
            <a href="#" className="md-f-pill md-f-pill-tall">Read Our Farm Report</a>
          </div>
        </div>
        <p className="md-f-note">{FOOTER.note}</p>
      </footer>

      {/* ---------- phone menu ---------- */}
      <div className={`md-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        <div className="md-menu-top">
          <span className="md-menu-logo"><Logo color="#fff" /></span>
          <button type="button" className="md-menu-x" aria-label="Close menu" onClick={() => setMenu(false)}>
            <svg viewBox="0 0 20 20" aria-hidden><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" /></svg>
          </button>
        </div>
        <ul className="md-menu-list">
          {NAV.map((n, i) => (
            <li key={n.label} className={sub === i ? "is-open" : ""}>
              <div className="md-menu-row">
                <a href="#" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>{n.label}</a>
                <button type="button" aria-label={`Show ${n.label} links`} aria-expanded={sub === i} onClick={() => setSub(sub === i ? -1 : i)} tabIndex={menu ? 0 : -1}><Chev /></button>
              </div>
              <ul className="md-menu-sub">{n.items.map((it) => <li key={it}><a href="#" tabIndex={menu && sub === i ? 0 : -1} onClick={() => setMenu(false)}>{it}</a></li>)}</ul>
            </li>
          ))}
        </ul>
        <a href="#tickets" className="md-menu-tix" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
          <svg viewBox="0 0 28 18" aria-hidden><path d="M2 2h24v4a3 3 0 000 6v4H2v-4a3 3 0 000-6z" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
          Book Tickets
        </a>
      </div>
    </div>
  );
}
