"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { BlobMask } from "@/lib/patterns/blob-mask";
import { colorCarousel } from "@/lib/patterns/color-carousel";
import { U, IMG, SPECIALS, STATS, SHOWS, ROLES } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Arc({ text, id, size = 100 }: { text: string; id: string; size?: number }) {
  // text set along the top of a circle, centred
  return (
    <svg viewBox="0 0 400 200" className="bl-arc" aria-label={text} style={{ fontSize: size }}>
      <defs><path id={id} d="M 40 190 A 160 160 0 0 1 360 190" /></defs>
      <text textAnchor="middle"><textPath href={`#${id}`} startOffset="50%">{text}</textPath></text>
    </svg>
  );
}

function Logo() {
  return <span className="bl-logo">Bellino</span>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [book, setBook] = useState(false);
  const [booked, setBooked] = useState(false);
  const [role, setRole] = useState<number | null>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const $ = (s: string) => R.querySelector<HTMLElement>(s)!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.15 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    (window as unknown as { __blLenis?: Lenis | null }).__blLenis = lenis;

    // pin first (README: create non-pinning triggers after pins)
    kills.push(colorCarousel($(".bl-specials"), $(".bl-specials__track"), { cards: ".bl-plate", colors: SPECIALS.map((s) => s.bg), inks: SPECIALS.map((s) => s.ink), lenis }));

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".bl-hero h1 .bl-ln > span", { yPercent: 110, duration: 1.3, stagger: 0.09, ease: "expo.out", delay: 0.15 });
      gsap.from(".bl-hero__blob", { scale: 0.7, autoAlpha: 0, duration: 1.6, ease: "expo.out", delay: 0.1 });
      gsap.from(".bl-hero__btns a, .bl-hero__btns button", { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.06, delay: 0.7, ease: "power3.out" });
      // hero blob drifts up and grows as you leave
      gsap.to(".bl-hero__blob", { yPercent: -18, scale: 1.08, ease: "none", scrollTrigger: { trigger: ".bl-hero", start: "top top", end: "bottom top", scrub: true } });
      // floating circles at different speeds
      gsap.utils.toArray<HTMLElement>(".bl-float").forEach((el) => {
        const s = +(el.dataset.speed || 1);
        gsap.fromTo(el, { y: 160 * s }, { y: -160 * s, ease: "none", scrollTrigger: { trigger: ".bl-choice", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.fromTo(".bl-drip", { rotate: -8, y: 80 }, { rotate: 10, y: -120, ease: "none", scrollTrigger: { trigger: ".bl-choice", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".bl-choice__c > *", { y: 40, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".bl-choice__c", start: "top 80%" } });
      // stat circles roll in and stack
      gsap.utils.toArray<HTMLElement>(".bl-stat").forEach((el, i) => {
        gsap.from(el, { yPercent: 40, rotate: i % 2 ? 14 : -14, scale: 0.85, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: true } });
      });
      gsap.fromTo(".bl-swirl", { rotate: 0 }, { rotate: 25, ease: "none", scrollTrigger: { trigger: ".bl-story", start: "top bottom", end: "bottom top", scrub: true } });
      ScrollTrigger.batch(".bl-show, .bl-role, .bl-tile", { start: "top 90%", onEnter: (b) => gsap.from(b, { y: 50, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }) });
      gsap.utils.toArray<HTMLElement>(".bl-tile .bl-tile__ph").forEach((el) => {
        gsap.fromTo(el, { rotate: -12 }, { rotate: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    kills.push(() => ctx.revert());

    // header: hide on scroll down, show on up; solid once past hero
    const hdr = $(".bl-hdr");
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      hdr.classList.toggle("is-solid", y > 40);
      if (y > lastY + 4 && y > 300) hdr.classList.add("is-hidden"); else if (y < lastY - 4) hdr.classList.remove("is-hidden");
      lastY = y;
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; e.preventDefault(); setMenu(false);
      const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const l = (window as unknown as { __blLenis?: Lenis | null }).__blLenis;
    const on = menu || book;
    document.documentElement.classList.toggle("bl-locked", on);
    if (l) (on ? l.stop() : l.start());
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setBook(false); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [menu, book]);

  const openBook = () => { setBooked(false); setBook(true); };
  const perPage = 3, pages = Math.ceil(SHOWS.length / perPage) + (SHOWS.length > perPage ? 0 : 0);

  return (
    <div className="bellino" ref={root}>
      <header className="bl-hdr">
        <p className="bl-hdr__note">✦ Today&apos;s lunch special &nbsp;·&nbsp; every day 11am to 3pm</p>
        <div className="bl-hdr__row">
          <a href="#top" className="bl-hdr__lang">ES</a>
          <nav className="bl-hdr__nav"><a href="#specials">Menus</a><a href="#story">The restaurant</a></nav>
          <a href="#top" className="bl-hdr__logo" aria-label="Bellino home"><Logo /></a>
          <nav className="bl-hdr__nav"><a href="#shows">Live music</a><a href="#cta">Private dining</a></nav>
          <button className={`bl-burger${menu ? " is-x" : ""}`} onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}><i /><i /><i /></button>
        </div>
      </header>

      <div className={`bl-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        {[["Menus", "#specials"], ["The restaurant", "#story"], ["Live music", "#shows"], ["Careers", "#careers"], ["Book a table", "#cta"]].map(([t, h], i) => (
          <a key={h} href={h} tabIndex={menu ? 0 : -1} style={{ transitionDelay: menu ? `${0.12 + i * 0.05}s` : "0s" }}>{t}</a>
        ))}
        <p>1420 Calle Mayor · Open every day · (000) 555 0172</p>
      </div>

      <main id="top">
        <section className="bl-hero">
          <div className="bl-hero__l">
            <h1>{["Every", "reason is", "a good one"].map((l) => <span key={l} className="bl-ln"><span>{l}</span></span>)}</h1>
            <p className="bl-kicker">Bellino since 1972</p>
            <p className="bl-hero__p">In the heart of the old town, bringing warmth, generous plates and good company together in a room that is always buzzing.</p>
          </div>
          <BlobMask src={U(IMG.hero, 1800)} alt="A table full of shared plates" seed={4} points={8} wobble={0.07} className="bl-hero__blob" />
          <div className="bl-hero__btns">
            <a href="#specials">See menus</a><button onClick={openBook}>Book a table</button><a href="#cta">Order online</a><a href="#cta">Gift cards</a>
          </div>
        </section>

        <section className="bl-choice">
          <span className="bl-drip" aria-hidden="true" />
          <span className="bl-drip bl-drip--b" aria-hidden="true" />
          {IMG.circles.map((id, i) => (
            <figure key={id} className={`bl-float bl-float--${i}`} data-speed={[0.6, 1.1, 0.8, 1.3, 0.5][i]}><img src={U(id, 500)} alt="" loading="lazy" /></figure>
          ))}
          <div className="bl-choice__c">
            <p className="bl-kicker bl-kicker--line">The menus</p>
            <h2>Something for every taste</h2>
            <p>Flavours from all over, fresh ingredients and plates made to share. Whatever you are craving, we have something that will make you happy, at the table or at the bar.</p>
            <a href="#specials" className="bl-btn bl-btn--cream">Discover our menus</a>
          </div>
        </section>

        <section className="bl-specials" id="specials" aria-label="Daily specials">
          <div className="bl-specials__scroller">
            <div className="bl-specials__track">
              {SPECIALS.map((s, i) => (
                <article key={s.t} className="bl-plate">
                  <Arc text="Today's pleasures" id={`bl-arc-${i}`} size={34} />
                  <div className="bl-plate__ring"><img src={U(s.img, 700)} alt="" loading="lazy" /></div>
                  <h3>{s.t}</h3>
                  <p className="bl-plate__s">{s.s}</p>
                  <p className="bl-plate__w">{s.when}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bl-story" id="story">
          <span className="bl-swirl" aria-hidden="true" />
          <div className="bl-story__l">
            <figure className="bl-story__ph"><img src={U(IMG.story, 900)} alt="A busy dining room at night" loading="lazy" /></figure>
            <div>
              <p className="bl-kicker bl-kicker--red">Our story</p>
              <h2>Fifty years of full tables</h2>
              <p>Bellino started as a twelve-table pizzeria with a wood oven and a family recipe for sauce. The room has grown, the menu has travelled, and the oven has never gone cold.</p>
              <a href="#cta" className="bl-btn bl-btn--red">Visit the restaurant</a>
            </div>
          </div>
          <div className="bl-stats">
            {STATS.map((s) => (<div key={s.n + s.k} className="bl-stat" style={{ background: s.bg }}><b>{s.n}</b><span>{s.k}</span></div>))}
          </div>
        </section>

        <section className="bl-shows" id="shows">
          <div className="bl-shows__head"><h2>Live music</h2><p>Every Friday and Saturday night, a band takes the corner stage. Come for dinner, stay for the second set.</p></div>
          <div className="bl-shows__grid" style={{ transform: `translateX(calc(${-page} * (100% + 16px)))` }}>
            {SHOWS.map((s) => (
              <article key={s.t} className="bl-show">
                <h3>{s.t}</h3><p className="bl-show__g">{s.g}</p>
                <img src={U(s.img, 700)} alt={`${s.t} on stage`} loading="lazy" />
                <dl><div><dt>Date</dt><dd>{s.date}</dd></div><div><dt>Time</dt><dd>{s.time}</dd></div></dl>
              </article>
            ))}
          </div>
          <div className="bl-pager">
            <button aria-label="Previous" disabled={page === 0} onClick={() => setPage(0)}>‹</button>
            <button aria-label="Next" disabled={page === 1 || pages < 2} onClick={() => setPage(1)}>›</button>
            <a href="#cta" className="bl-btn bl-btn--outline">See all</a>
          </div>
        </section>

        <section className="bl-careers" id="careers">
          <figure className="bl-careers__ph">
            <img src={U(IMG.careers, 900)} alt="Two friends laughing at a table" loading="lazy" />
            <span className="bl-sticker">We&apos;re<br />hiring</span>
          </figure>
          <div>
            <h2>Join the family</h2>
            <p className="bl-careers__p">Good food is made by good people. Pick a role and tell us about yourself.</p>
            <div className="bl-roles">
              {ROLES.map(([t, d], i) => (
                <div key={t} className={`bl-role${role === i ? " is-open" : ""}`}>
                  <button onClick={() => setRole(role === i ? null : i)} aria-expanded={role === i}>{t}<i>⌄</i></button>
                  <div className="bl-role__a"><p>{d} <a href="#cta">Apply</a></p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bl-cta" id="cta">
          <div className="bl-cta__top">
            <h2>What are you waiting for?</h2>
            <div>
              <p className="bl-cta__it">Call it a pizzeria, a bistro, a bar or a supper club. Every name fits. Join us for a meal you will want to repeat.</p>
              <div className="bl-cta__btns"><button className="bl-btn bl-btn--red" onClick={openBook}>Book a table</button><a href="#cta" className="bl-btn bl-btn--outline">(000) 555 0172</a></div>
            </div>
          </div>
          <div className="bl-tiles">
            <a href="#cta" className="bl-tile" style={{ background: "#d8312f" }}>
              <Arc text="Takeout or delivery" id="bl-arc-t" size={38} />
              <span className="bl-tile__ph"><img src={U(IMG.takeout, 700)} alt="" loading="lazy" /></span>
              <span className="bl-btn bl-btn--cream">Order now</span>
            </a>
            <a href="#cta" className="bl-tile" style={{ background: "#8a9a4b" }}>
              <Arc text="Share the experience" id="bl-arc-s" size={38} />
              <span className="bl-tile__ph"><img src={U(IMG.share, 700)} alt="" loading="lazy" /></span>
              <span className="bl-btn bl-btn--cream">Buy a gift card</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="bl-foot">
        <Logo />
        <div><b>Visit</b><span>1420 Calle Mayor</span><span>Open every day, 11am to late</span></div>
        <div><b>Talk to us</b><span>(000) 555 0172</span><span>hello@bellino.example</span></div>
        <p>© 2026 Bellino. A fictional restaurant built for the Motion Library. Photos: Unsplash.</p>
      </footer>

      <aside className={`bl-book${book ? " is-open" : ""}`} aria-hidden={!book} role="dialog" aria-label="Book a table">
        <button className="bl-book__x" onClick={() => setBook(false)} aria-label="Close">×</button>
        {!booked ? (
          <form onSubmit={(e) => { e.preventDefault(); setBooked(true); }}>
            <h3>Book a table</h3>
            <label>Name<input required autoComplete="name" /></label>
            <div className="bl-book__row"><label>Date<input type="date" required /></label><label>Time<select>{["5:30pm", "6:00pm", "6:30pm", "7:00pm", "7:30pm", "8:00pm", "8:30pm"].map((t) => <option key={t}>{t}</option>)}</select></label></div>
            <label>Guests<select>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}</select></label>
            <button type="submit" className="bl-btn bl-btn--red">Request booking</button>
          </form>
        ) : (
          <div className="bl-book__done"><h3>See you soon</h3><p>This is a demo, so no booking was made. On a real site the restaurant would confirm by email.</p></div>
        )}
      </aside>
      <div className={`bl-scrim${book ? " is-on" : ""}`} onClick={() => setBook(false)} />
    </div>
  );
}
