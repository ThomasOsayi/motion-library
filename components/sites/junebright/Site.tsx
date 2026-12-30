"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as RPE } from "react";
import { NAV, HERO, MANIFESTO, BOOKS_INTRO, BOOKS, BANNER, REVIEWS_HEAD, REVIEWS, LETTERS, FAQ, SPEAKING, FOOTER } from "./content";
import { PipCover, FreshCover } from "./art";
import { sunriseLoader } from "@/lib/patterns/sunrise-loader";
import { hitHalfDisc, makeSun, pointerGlowLayer, glowPanels } from "@/lib/patterns/half-sun-glow";
import { SpineCarousel, spineCarouselCss } from "@/lib/patterns/spine-carousel";
import { CircleDropMenu, circleDropMenuCss } from "@/lib/patterns/circle-drop-menu";

const GOLD = "#F7BC35";
const isMouse = (e: RPE) => e.pointerType === "mouse";

function Logo({ footer }: { footer?: boolean }) {
  return <span className={`jb-logo${footer ? " is-foot" : ""}`}>june<span>bright.</span></span>;
}

function bolden(s: string) {
  return s.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith("*") ? <strong key={i}>{p.slice(1, -1)}</strong> : p));
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const navGlow = useRef<HTMLDivElement>(null);
  const heroGlow = useRef<HTMLDivElement>(null);
  const heroSun = useRef<HTMLDivElement>(null);
  const bowl = useRef<HTMLDivElement>(null);
  const footSun = useRef<HTMLSpanElement>(null);
  const [menu, setMenu] = useState(false);

  // the glow helpers (built once; refs are read at call time)
  const fx = useRef<ReturnType<typeof buildFx> | null>(null);
  function buildFx() {
    return {
      bg: pointerGlowLayer([heroGlow.current, navGlow.current]),
      hero: makeSun(heroSun.current, { stops: ["#3a3a3a", "#1a1a1a", "#000"], at: [0, 30, 62], base: "#000", scale: 1.03, shadow: "0 0 90px 24px rgba(255,236,170,.55), 0 0 220px 80px rgba(255,255,255,.28)" }),
      bowl: makeSun(bowl.current, { stops: ["#FFE79A", "#F9CB55", GOLD], base: GOLD, transform: "translateX(-50%)", scale: 1.03, shadow: "0 0 90px 24px rgba(247,188,53,.5), 0 0 220px 80px rgba(247,188,53,.22)" }),
      foot: makeSun(footSun.current, { stops: ["#FFE79A", "#F9CB55", GOLD], base: GOLD, transform: "translateX(-50%)", scale: 1.04, filter: "brightness(1.08)", shadow: "0 0 90px 24px rgba(247,188,53,.55), 0 0 220px 80px rgba(247,188,53,.25)" }),
    };
  }

  useEffect(() => {
    const el = root.current!;
    fx.current = buildFx();
    const q = new URLSearchParams(location.search).get("intro");
    const loader = sunriseLoader({ key: "jb-preloaded", force: q === "1", skip: q === "0", gold: GOLD });

    // reveals: opacity 0 / y 22px to rest, .8s, delays .08s apart in threes
    const kills: (() => void)[] = [loader.destroy];
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); }
      }), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      el.querySelectorAll<HTMLElement>("[data-rv]").forEach((n) => { n.classList.add("jb-rv"); io.observe(n); });
      kills.push(() => io.disconnect());
    }
    kills.push(glowPanels(el, "[data-glow]"));
    return () => kills.forEach((k) => k());
  }, []);

  const onHeroBg = (e: RPE) => { if (isMouse(e)) fx.current?.bg.move(e); };
  const offHeroBg = () => fx.current?.bg.leave();
  const onHeroImg = (e: RPE) => {
    if (!isMouse(e) || !fx.current || !heroSun.current) return;
    const p = hitHalfDisc(heroSun.current, e, "bottom");
    if (!p) { fx.current.hero.off(); fx.current.bowl.off(); return; }
    fx.current.hero.on(p.x, p.y); fx.current.bowl.on(p.x, 0);
  };
  const onBowl = (e: RPE) => {
    if (!isMouse(e) || !fx.current || !bowl.current) return;
    const p = hitHalfDisc(bowl.current, e, "top");
    if (!p) { fx.current.hero.off(); fx.current.bowl.off(); return; }
    fx.current.bowl.on(p.x, p.y); fx.current.hero.on(p.x, 100);
  };
  const offSuns = () => { fx.current?.hero.off(); fx.current?.bowl.off(); };
  const onFoot = (e: RPE) => {
    if (!isMouse(e) || !fx.current || !footSun.current) return;
    const p = hitHalfDisc(footSun.current, e, "bottom");
    if (!p) return fx.current.foot.off();
    fx.current.foot.on(p.x, p.y);
  };
  const closeMenu = useCallback(() => setMenu(false), []);
  const toTop = (e: React.MouseEvent) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="jb" ref={root} id="top">
      <style>{spineCarouselCss + circleDropMenuCss}</style>
      <a className="jb-skip" href="#main">Skip to content</a>

      <nav className="jb-nav" onPointerMove={onHeroBg} onPointerLeave={offHeroBg} aria-label="Main">
        <div className="jb-glow" ref={navGlow} />
        <a className="jb-brand" href="#top" aria-label="June Bright home"><Logo /></a>
        <div className="jb-links">{NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</div>
        <a className="jb-cta jb-pill" href="#books"><span className="jb-dome" aria-hidden="true" />My New Book!</a>
        <button type="button" className="jb-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}><span /><span /><span /></button>
        <CircleDropMenu open={menu} onClose={closeMenu} brand={<a href="#top" onClick={closeMenu} className="jb-mbrand"><Logo /></a>}
          links={[{ href: "#top", label: "Home" }, ...NAV]} />
      </nav>

      <main id="main" tabIndex={-1}>
        {/* hero */}
        <section className="jb-hero" onPointerMove={onHeroBg} onPointerLeave={offHeroBg}>
          <div className="jb-glow" ref={heroGlow} />
          <div className="jb-hero-in">
            <div className="jb-word" aria-hidden="true">june<span className="jb-word-dot" /></div>
            <div className="jb-hero-grid">
              <div className="jb-hero-l"><h1>{HERO.line}</h1></div>
              <div className="jb-hero-img" onPointerMove={onHeroImg} onPointerLeave={offSuns}>
                <div className="jb-hero-sun" ref={heroSun} />
                <div className="jb-hero-pic">
                  <img src="/junebright/june.webp" width={1100} height={1468} alt="June Bright, a fictional author, seated on a stool and smiling (stock subject)" fetchPriority="high" />
                </div>
              </div>
              <div className="jb-hero-r"><p>{HERO.bio}</p></div>
            </div>
          </div>
        </section>

        {/* manifesto under a hanging gold bowl */}
        <section className="jb-mani" onPointerMove={onBowl} onPointerLeave={offSuns}>
          <div className="jb-bowl jb-rvsoft" ref={bowl} data-rv />
          <div className="jb-mani-text" data-rv style={{ transitionDelay: ".16s" }}>
            <div className="jb-tri is-l" aria-hidden="true" /><div className="jb-tri is-r" aria-hidden="true" />
            <p>{bolden(MANIFESTO)}</p>
          </div>
        </section>

        {/* books */}
        <section className="jb-books-head" id="books">
          <div data-rv>
            <h2>{BOOKS_INTRO.title}</h2>
            <p>{BOOKS_INTRO.text}</p>
          </div>
        </section>
        <section className="jb-panels" aria-label="Books">
          {BOOKS.map((b, i) => (
            <article key={b.id} className={`jb-panel is-${b.tone}`} data-rv style={{ transitionDelay: `${0.08 + i * 0.08}s` }} {...(b.tone === "sun" ? { "data-glow": "" } : {})}>
              <div className="jb-panel-word" aria-hidden="true">{b.word}<span>.</span></div>
              <div className="jb-panel-cover">{b.tone === "sun" ? <PipCover className="jb-cover is-pip" /> : <FreshCover className="jb-cover is-fresh" />}</div>
              <div className="jb-panel-meta">{b.tone === "ink" && <span className="jb-stars">★★★★★ </span>}{b.meta}</div>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
              <div className="jb-panel-btns">
                <a className="jb-pill is-fill" href="#books">Learn More</a>
                <a className="jb-pill is-line" href="#books">Find a copy</a>
              </div>
            </article>
          ))}
        </section>

        {/* classroom banner */}
        <section className="jb-about" id="about">
          <div className="jb-banner" data-rv>
            <img src="/junebright/classroom.jpg" width={1800} height={1400} alt="A sunlit, empty classroom with rows of desks (stock photo)" loading="lazy" />
            <div className="jb-banner-shade" />
            <div className="jb-banner-in">
              <div className="jb-banner-h">{BANNER.a} <span>{BANNER.b}</span></div>
              <a className="jb-pill is-white" href="#about">{BANNER.cta}</a>
            </div>
          </div>
        </section>

        {/* reviews */}
        <section className="jb-reviews" data-glow aria-label="Sample reviews">
          <div className="jb-reviews-head" data-rv style={{ transitionDelay: ".08s" }}>
            <h2>{REVIEWS_HEAD.title}<span>.</span></h2>
            <div className="jb-score"><span className="jb-score-n">{REVIEWS_HEAD.score}</span><span>{REVIEWS_HEAD.line}<br /><span className="jb-score-sub">{REVIEWS_HEAD.sub}</span></span></div>
          </div>
          <div data-rv style={{ transitionDelay: ".16s" }}>
            <SpineCarousel items={REVIEWS} footer={<a className="jb-more" href="#letters">Read all sample reviews <span>→</span></a>} />
          </div>
        </section>

        {/* letters */}
        <section className="jb-letters" id="letters">
          <div className="jb-letters-grid" data-rv style={{ transitionDelay: ".08s" }}>
            <div className="jb-letters-l">
              <h2>{LETTERS.title}<span>.</span></h2>
              <p>{LETTERS.text}</p>
              <a className="jb-pill is-big" href="#letters">{LETTERS.cta} <span>→</span></a>
            </div>
            <div className="jb-letters-r">
              <a className="jb-latest" href="#letters">
                <div className="jb-latest-top"><span>{LETTERS.latest.num}</span><span>{LETTERS.latest.date}</span></div>
                <div className="jb-latest-t">{LETTERS.latest.title}</div>
                <p>{LETTERS.latest.text}</p>
                <div className="jb-latest-go">Read the letter <span>→</span></div>
              </a>
              {LETTERS.rows.map((r) => (
                <a key={r.num} className="jb-row" href="#letters">
                  <span className="jb-row-n">{r.num}</span>
                  <span className="jb-row-m"><span className="jb-row-t">{r.title}</span><span className="jb-row-d">{r.text}</span></span>
                  <span className="jb-row-date">{r.date}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* faq */}
        <section className="jb-faq">
          <div className="jb-faq-in" data-rv style={{ transitionDelay: ".16s" }}>
            <div className="jb-faq-rule" />
            <div className="jb-faq-flex">
              <div className="jb-faq-l">
                <p className="jb-eyebrow">{FAQ.eyebrow}</p>
                <h2>{FAQ.title}</h2>
                <p>{FAQ.text}</p>
              </div>
              <div className="jb-faq-list">
                {FAQ.items.map((f) => (
                  <details key={f.q}>
                    <summary><h3>{f.q}</h3><span className="jb-faq-icon" aria-hidden="true" /></summary>
                    <div className="jb-faq-a"><p>{f.a}</p></div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* speaking */}
        <section className="jb-speak" id="speaking">
          <div className="jb-speak-grid" data-rv>
            <div className="jb-speak-card" data-glow>
              <h2>{SPEAKING.title}</h2>
              <p>{SPEAKING.text}</p>
              <a className="jb-pill is-fill" href="#speaking">{SPEAKING.cta}</a>
            </div>
            <div className="jb-speak-pic">
              <img src="/junebright/speaking.jpg" width={1200} height={800} alt="A teacher leading a lively classroom as children raise their hands (stock photo)" loading="lazy" />
            </div>
          </div>
        </section>
      </main>

      <footer className="jb-foot">
        <div className="jb-foot-grid" data-rv style={{ transitionDelay: ".08s" }}>
          <div className="jb-foot-about"><Logo footer /><p>{FOOTER.bio}</p></div>
          <div className="jb-foot-col">{FOOTER.nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</div>
          <div className="jb-foot-col">{FOOTER.social.map((s) => <a key={s} href="#top">{s}</a>)}</div>
          <div className="jb-foot-legal">
            Copyright © June Bright (a sample).<br />
            Design replica after dawnsaunders.com for the Motion Library; people, books, letters and reviews are invented.<br />
            <a href="#top">Privacy</a> · <a href="#top">Terms</a>
          </div>
        </div>
        <div className="jb-sign" data-rv style={{ transitionDelay: ".16s" }} onPointerMove={onFoot} onPointerLeave={() => fx.current?.foot.off()}>
          <span className="jb-sign-sun" ref={footSun} />
          St<a href="#top" title="Back to top" onClick={toTop}>art</a> fresh<span className="jb-sign-dot">.</span>
        </div>
      </footer>
    </div>
  );
}
