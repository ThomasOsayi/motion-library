"use client";

import { useEffect, useRef, useState } from "react";
import { emberField } from "@/lib/patterns/ember-field";
import { stripMenu } from "@/lib/patterns/strip-menu";
import { pointerParallax } from "@/lib/patterns/pointer-parallax";
import { makeCinema } from "@/lib/patterns/cinema-canvas";
import { HorizonSilhouettes } from "@/lib/patterns/horizon-silhouettes";
import { U, NAV, CONTACT_MENU, HERO, SHOWS, ABOUT, FILM, NEWS, FOOTER } from "./content";
import { Logo, Monogram, Social } from "./Art";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function Film() {
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null);
  const cine = useRef<ReturnType<typeof makeCinema> | null>(null);

  useEffect(() => {
    if (!on || !cv.current) return;
    const still = reduced();
    cine.current = makeCinema(cv.current, {
      shots: FILM.shots.map((s, i) => ({
        src: U(s.id, 1600, 900), dur: 5, lights: s.lights, cut: i === 2,
        from: [1.04, 0.5, 0.5] as [number, number, number], to: [1.18, 0.5 + (i % 2 ? -0.06 : 0.06), 0.45] as [number, number, number],
      })),
      particles: { mode: "embers", count: 60, color: "255,120,50" },
      lightColor: "255,150,110", flicker: 0.25, vignette: 0.55, grade: "rgba(60,8,8,.18)", still, dpr: 1.25,
    });
    return () => { cine.current?.kill(); cine.current = null; };
  }, [on]);

  const toggle = () => {
    if (!cine.current) return;
    if (paused) cine.current.play(); else cine.current.pause();
    setPaused(!paused);
  };

  return (
    <div className={`ln-film-frame ${on ? "is-on" : ""}`}>
      {on ? (
        <>
          <canvas ref={cv} className="ln-film-cv" aria-label="Sample film assembled from stills" />
          <div className="ln-film-bar">
            <button type="button" onClick={toggle} aria-label={paused ? "Play" : "Pause"}>
              {paused ? <svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
                : <svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" /></svg>}
            </button>
            <span>Sample film made from stills (design replica)</span>
          </div>
        </>
      ) : (
        <button type="button" className="ln-film-poster" onClick={() => setOn(true)} aria-label="Play the Lanterna showreel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={U(FILM.poster, 1600, 900)} alt="" loading="lazy" decoding="async" />
          <span className="ln-film-title">
            <Monogram className="ln-film-badge" id="lnf" />
            <span><b>{FILM.title}</b><small>{FILM.channel}</small></span>
          </span>
          <span className="ln-film-play"><svg viewBox="0 0 68 48"><rect width="68" height="48" rx="12" /><path d="M27 15l18 9-18 9z" fill="#fff" /></svg></span>
        </button>
      )}
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const kills: (() => void)[] = [];
    const still = reduced();
    R.querySelectorAll<HTMLCanvasElement>("canvas[data-embers]").forEach((c) =>
      kills.push(emberField(c, { count: Number(c.dataset.embers) || 60, glow: c.dataset.glow || null, wind: -0.45, still })));
    const strip = R.querySelector<HTMLElement>("[data-strip]");
    if (strip) kills.push(stripMenu(strip, { delay: 160 }));
    const mark = R.querySelector<HTMLElement>("[data-parallax]");
    if (mark && !still) kills.push(pointerParallax(mark, { ease: 0.08, yRatio: 1 }));
    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);

  return (
    <div className="lanterna" ref={root}>
      <header className={`ln-header ${menu ? "is-menu" : ""}`}>
        <a href="#top" className="ln-brand" aria-label="Lanterna home"><Logo /></a>
        <nav className="ln-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => <li key={n.label}><a href={n.href}>{n.label}</a></li>)}
            <li data-strip className="ln-has-strip">
              <a href="#contact" data-strip-trigger aria-haspopup="true" aria-expanded="false">Contact</a>
              <div data-strip-panel className="ln-strip" hidden>
                {CONTACT_MENU.map((c) => <a key={c} href="#contact"><span>{c}</span><i /></a>)}
              </div>
            </li>
          </ul>
        </nav>
        <button type="button" className="ln-burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <span /><span />
        </button>
        <div className="ln-mmenu" hidden={!menu}>
          {[...NAV, { label: "Contact", href: "#contact" }].map((n) => <a key={n.label} href={n.href} onClick={() => setMenu(false)}>{n.label}</a>)}
        </div>
      </header>

      <main id="top">
        <section className="ln-hero">
          <div className="ln-hero-bg" style={{ backgroundImage: `url(${U(HERO.img, 1800, 1100)})` }} aria-hidden />
          <h1 className="ln-hero-title">
            {HERO.before}<span className="ln-red">(</span>{HERO.inner}<span className="ln-red">)</span> {HERO.after}
          </h1>
          <div className="ln-shows" id="shows">
            {SHOWS.map((s) => (
              <a key={s.title} href="#shows" className="ln-show">
                <span className="ln-show-bg" style={{ backgroundImage: `url(${U(s.img, 900, 940)})` }} aria-hidden />
                <span className="ln-show-ov" aria-hidden />
                <span className="ln-show-content">
                  <span className="ln-show-title">{s.title}</span>
                  <span className="ln-show-sub">{s.sub}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="ln-about" id="about">
          <canvas className="ln-embers" data-embers="70" data-glow="rgba(140,18,10,.45)" aria-hidden />
          <div className="ln-about-in">
            <div className="ln-about-mark" data-parallax>
              <div data-depth="24"><Monogram className="ln-about-mono" id="lna" /><span className="ln-about-word">LANTERNA</span></div>
            </div>
            <div className="ln-about-text">
              <h2>{ABOUT.title}</h2>
              {ABOUT.body.map((p) => <p key={p}>{p}</p>)}
              <a href="#about" className="ln-discover"><span className="ln-plus" aria-hidden /> <span>{ABOUT.cta}</span></a>
            </div>
          </div>
        </section>

        <section className="ln-film">
          <canvas className="ln-embers" data-embers="40" aria-hidden />
          <div className="ln-film-rings" aria-hidden />
          <Film />
        </section>
        <div className="ln-rule" aria-hidden />

        <section className="ln-news" id="news">
          <div className="ln-news-head">
            <h4>{NEWS.title}</h4>
            <a href="#news" className="ln-btn ln-btn-desk">{NEWS.cta}</a>
          </div>
          <div className="ln-news-grid">
            {NEWS.items.map((n) => (
              <article key={n.title} className="ln-post">
                <a href="#news" className="ln-post-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={U(n.img, 840, 840)} alt="" loading="lazy" decoding="async" />
                </a>
                <h5><a href="#news">{n.title}</a></h5>
              </article>
            ))}
          </div>
          <a href="#news" className="ln-btn ln-btn-mob">{NEWS.cta}</a>
        </section>

        <section className="ln-contact" id="contact">
          <a href="#contact" className="ln-contact-link">{FOOTER.contact}</a>
          <HorizonSilhouettes className="ln-horizon" glow="#c3121a" ground="#000" sky="#231414" id="lnhz" />
        </section>
      </main>

      <footer className="ln-foot">
        <div className="ln-foot-mark"><Monogram className="ln-foot-mono" id="lnft" /><span>LANTERNA</span></div>
        <ul className="ln-socials">
          {FOOTER.socials.map((s) => <li key={s}><a href="#top" aria-label={`${s} (sample)`}><Social name={s} /></a></li>)}
        </ul>
        <p className="ln-note">{FOOTER.note}</p>
      </footer>
    </div>
  );
}
