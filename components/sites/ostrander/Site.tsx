"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { enterPreset } from "@/lib/patterns/enter-preset";
import { arrowRail } from "@/lib/patterns/arrow-rail";
import { fadeMenu } from "@/lib/patterns/fade-menu";
import { noticeBar } from "@/lib/patterns/notice-bar";
import { P, NOTICE, NAV, DIRECT, INFO, HERO, INTRO, HIGHLIGHTS, FAMILIES, BANNERS, FOOT_NAV, LEGAL, FOOTNOTE } from "./content";
import { Logo, Search, Burger, Close, Arrow, Pause, Play, Socials, PartnerA, PartnerB } from "./Icons";

function Lang({ className = "" }: { className?: string }) {
  return (
    <div className={`os-lang ${className}`}>
      <a href="#top" className="is-off" lang="nl">NL</a>
      <a href="#top" className="is-on" aria-current="true">EN</a>
    </div>
  );
}

function Rail({ id, title, cta, children, label }: { id: string; title: string; cta?: string; children: React.ReactNode; label: string }) {
  return (
    <div className="os-railblock" data-fade id={id}>
      <div className="os-wrap os-railhead">
        <h2 className="os-h1">{title}</h2>
        {cta && <a href="#highlights" className="os-btn os-btn-line"><span>{cta}</span></a>}
      </div>
      <div className="os-rail" data-rail aria-label={label} role="region" tabIndex={0}>
        <ul>{children}</ul>
      </div>
      <div className="os-wrap os-arrows">
        <button className="os-ib" data-prev aria-label="Scroll to left"><Arrow left /></button>
        <button className="os-ib" data-next aria-label="Scroll to right"><Arrow /></button>
      </div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [sent, setSent] = useState(false);
  const push = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const R = root.current;
    if (!R) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];

    /* notice bar: close collapses it (.2s) and is remembered for the session */
    kills.push(noticeBar(R.querySelector<HTMLElement>(".os-notice")!, { close: ".os-notice-x", remember: "ostrander-notice", reduced: RM }));

    /* hero: slow push on the still, standing in for the reference's looping film; the round button pauses it */
    if (!RM) {
      const img = R.querySelector<HTMLElement>(".os-hero-media img");
      if (img) {
        push.current = gsap.fromTo(img, { scale: 1.12, xPercent: -2 }, { scale: 1, xPercent: 2, duration: 22, ease: "sine.inOut", repeat: -1, yoyo: true });
        kills.push(() => push.current?.kill());
      }
    }

    /* sections fade in once as they enter (opacity .75s, ease-out), like the reference's transition-opacity blocks */
    kills.push(enterPreset([...R.querySelectorAll<HTMLElement>("[data-fade]")], { type: "fade", duration: 0.75, ease: "power2.out", threshold: 0.08, reduced: RM }));

    /* card rails: native scroll-snap with arrow buttons that move one card */
    R.querySelectorAll<HTMLElement>(".os-railblock").forEach((b) => {
      kills.push(arrowRail(b.querySelector<HTMLElement>("[data-rail]")!, {
        prev: b.querySelector<HTMLElement>("[data-prev]"),
        next: b.querySelector<HTMLElement>("[data-next]"),
        card: "li",
        drag: true,
        reduced: RM,
      }));
    });

    /* full-screen menu that fades in over the page (.4s) */
    const menu = fadeMenu(R.querySelector<HTMLElement>(".os-menu")!, {
      openers: [...R.querySelectorAll<HTMLElement>("[data-menu-open]")],
      close: "[data-menu-close]",
      backdrop: R.querySelector<HTMLElement>(".os-backdrop"),
      onToggle: (open) => R.classList.toggle("menu-open", open),
    });
    kills.push(menu.kill);

    return () => kills.forEach((k) => k());
  }, []);

  const togglePush = () => {
    const t = push.current;
    if (!t) return;
    if (paused) t.resume(); else t.pause();
    setPaused(!paused);
  };

  return (
    <div className="ostrander" ref={root} id="top">
      {/* ---------- notice ---------- */}
      <div className="os-notice" role="region" aria-label="Notice">
        <p>{NOTICE}</p>
        <button className="os-notice-x os-ib" aria-label="Close"><Close /></button>
      </div>

      {/* ---------- header (sits on the hero, scrolls away with it) ---------- */}
      <header className="os-head">
        <div className="os-wrap os-head-in">
          <a href="#top" className="os-logo" aria-label="Go to home"><Logo /></a>
          <nav className="os-nav" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="os-ul"><span>{n.label}</span><i /></a>
            ))}
          </nav>
          <div className="os-actions">
            <a href="#top" className="os-ib os-search" aria-label="Search"><Search /></a>
            <Lang />
            <a href="#visit" className="os-btn os-btn-peach os-tickets"><span>Order tickets</span></a>
            <button className="os-burger" data-menu-open aria-label="Open menu" aria-expanded="false">
              <Burger /><b>Menu</b>
            </button>
          </div>
        </div>
      </header>

      {/* ---------- menu ---------- */}
      <div className="os-backdrop" aria-hidden="true" />
      <div className="os-menu" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="os-wrap os-menu-top">
          <a href="#top" className="os-logo" aria-label="Go to home" data-menu-close><Logo /></a>
          <div className="os-actions">
            <a href="#top" className="os-ib os-search os-dsk" aria-label="Search"><Search /></a>
            <Lang />
            <a href="#visit" className="os-btn os-btn-peach os-tickets os-dsk" data-menu-close><span>Order tickets</span></a>
            <button className="os-ib os-x" data-menu-close aria-label="Close menu"><Close /></button>
          </div>
        </div>
        <div className="os-wrap os-menu-mid">
          <ul className="os-menu-links">
            {NAV.map((n) => <li key={n.label}><a href={n.href} className="os-ul"><span>{n.label}</span><i /></a></li>)}
          </ul>
          <div className="os-direct">
            <p className="os-direct-t">{DIRECT.title}</p>
            <ul>
              {DIRECT.links.map((l) => <li key={l}><a href="#families">{l}</a></li>)}
              <li><a href="#about" className="is-accent">{DIRECT.accent}</a></li>
            </ul>
          </div>
          <a href="#visit" className="os-btn os-btn-peach os-mob os-menu-tickets" data-menu-close><span>Order tickets</span></a>
          <a href="#top" className="os-mob os-menu-search"><Search /><span>Search</span></a>
        </div>
        <div className="os-wrap os-menu-info">
          <p className="os-h3">{INFO.name}</p>
          <p>{INFO.address}</p>
          <p className="os-gap">{INFO.menuHours[0]}<br />{INFO.menuHours[1]}</p>
        </div>
      </div>

      <main>
        {/* ---------- hero ---------- */}
        <section className="os-hero" aria-label="Ostrander Museum">
          <div className="os-hero-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P(HERO.img)} alt={HERO.alt} fetchPriority="high" />
            <div className="os-hero-shade" />
          </div>
          <button className="os-ib os-pause" onClick={togglePush} aria-label={paused ? "Play background" : "Pause background"}>
            {paused ? <Play /> : <Pause />}
          </button>
        </section>

        {/* ---------- intro ---------- */}
        <section className="os-wrap os-intro" id="visit" data-fade>
          <div className="os-intro-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P(INTRO.img)} alt={INTRO.alt} loading="lazy" />
          </div>
          <div className="os-intro-panel">
            <h2 className="os-h1 os-peach">{INTRO.title}</h2>
            {INTRO.body.map((p) => <p key={p}>{p}</p>)}
            <a href="#visit" className="os-btn os-btn-peach"><span>{INTRO.cta}</span></a>
          </div>
        </section>

        {/* ---------- highlights ---------- */}
        <Rail id="highlights" title="Our highlights" cta="Discover our collection" label="Highlights from the collection">
          {HIGHLIGHTS.map((h) => (
            <li key={h.img}>
              <a href="#highlights" className="os-card">
                <div className="os-card-zoom">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={P(h.img)} alt={`${h.title} by ${h.name}`} loading="lazy" draggable={false} />
                </div>
                <div className="os-card-shade" />
                <div className="os-card-cap">
                  <p className="os-hb">{h.name}</p>
                  <p>{h.years}</p>
                  <p>{h.title}</p>
                </div>
              </a>
            </li>
          ))}
        </Rail>

        {/* ---------- families ---------- */}
        <Rail id="families" title="For families & children" label="Activities for families and children">
          {FAMILIES.map((f) => (
            <li key={f.img}>
              <a href="#families" className="os-card">
                <div className="os-card-zoom">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={P(f.img)} alt="" loading="lazy" draggable={false} style={{ objectPosition: f.pos }} />
                </div>
                <div className="os-card-shade" />
                <span className="os-tag">{f.tag}</span>
                <div className="os-card-cap">
                  <p>{f.when}</p>
                  <p className="os-hb">{f.title}</p>
                </div>
              </a>
            </li>
          ))}
        </Rail>

        {/* ---------- banners ---------- */}
        {BANNERS.map((b, i) => (
          <section key={b.id} className={`os-band ${i === 0 ? "is-ink" : "is-sage"}`} id={b.id === "about" ? "about" : undefined}>
            <div className="os-wrap" data-fade>
              <a href={`#${b.id}`} className="os-banner">
                <div className="os-card-zoom">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={P(b.img)} alt={b.alt} loading="lazy" style={{ objectPosition: b.pos }} />
                </div>
                <div className="os-banner-shade" />
                <div className="os-banner-cap">
                  <div>
                    <p className="os-big">{b.label}</p>
                    <p className="os-h1">{b.title}</p>
                  </div>
                  <span className={`os-btn ${i === 0 ? "os-btn-peach" : "os-btn-sage"}`}><span>{b.cta}</span></span>
                </div>
              </a>
            </div>
          </section>
        ))}
      </main>

      {/* ---------- footer ---------- */}
      <footer className="os-foot">
        <div className="os-wrap">
          <div className="os-foot-grid">
            <div className="os-foot-info">
              <h2 className="os-h3">{INFO.name}</h2>
              <p>{INFO.address}</p>
              <p className="os-gap">{INFO.days}</p>
              <p className="os-gap">{INFO.hours}</p>
            </div>
            <nav className="os-foot-nav" aria-label="Footer">
              <a href="#about" className="os-ul is-accent"><span>{FOOT_NAV.accent}</span><i /></a>
              {FOOT_NAV.links.map((l) => <a key={l} href="#top" className="os-ul"><span>{l}</span><i /></a>)}
            </nav>
            <form className="os-news" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <h2 className="os-h3">Stay informed</h2>
              <p>{sent ? "Thank you. This is a sample form, nothing was sent." : "Subscribe to our newsletter"}</p>
              <input type="email" required placeholder="example@email.com" aria-label="Email address" />
              <button type="submit" className="os-btn os-btn-peach"><span>Subscribe</span></button>
            </form>
          </div>
          <div className="os-foot-bottom">
            <nav className="os-legal" aria-label="Legal">
              {LEGAL.map((l) => <a key={l} href="#top">{l}</a>)}
            </nav>
            <div className="os-partners"><PartnerA /><PartnerB /></div>
            <div className="os-socials">
              {Socials.map((s) => <a key={s.name} href="#top" className="os-ib" aria-label={s.name}>{s.el}</a>)}
            </div>
          </div>
          <p className="os-footnote">{FOOTNOTE}</p>
        </div>
      </footer>
    </div>
  );
}
