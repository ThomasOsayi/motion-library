"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { toneSwitch } from "@/lib/patterns/tone-switch";
import { odometer } from "@/lib/patterns/odometer";
import { NAME, HANDLE, EMAIL, HERO, ROWS, CONTACT, SOCIAL, BIO, FOOTNOTE } from "./content";

type Page = "work" | "bio" | "contact";

/** Spinning asterisk before the handle (drawn, not a font glyph). */
const Star = () => (
  <svg className="tl-star" viewBox="0 0 20 20" aria-hidden="true">
    {[0, 60, 120].map((a) => <rect key={a} x="9" y="1" width="2" height="18" rx="1" transform={`rotate(${a} 10 10)`} />)}
  </svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState<Page>("work");
  const [open, setOpen] = useState<number | null>(null);
  const sw = useRef<ReturnType<typeof toneSwitch> | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let raf = 0;
    if (!RM) {
      lenis = new Lenis({ duration: 1.25 });
      const tick = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }
    lenisRef.current = lenis;
    sw.current = toneSwitch(R, {
      onSwap: (id) => { setPage(id as Page); setOpen(null); },
      scrollTop: () => { if (lenis) lenis.scrollTo(0, { immediate: true }); else scrollTo(0, 0); },
    });
    requestAnimationFrame(() => (R.dataset.ready = "true"));
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); sw.current?.kill(); };
  }, []);

  /* reveals and counters for whichever page is showing */
  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = [...R.querySelectorAll<HTMLElement>("[data-rise]")];
    if (RM) { els.forEach((e) => e.classList.add("is-in")); }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    if (!RM) els.forEach((e) => io.observe(e));
    const killOdo = odometer(R, { selector: "[data-odo]" });
    return () => { io.disconnect(); killOdo(); };
  }, [page]);

  const go = (p: Page) => (e: React.MouseEvent) => { e.preventDefault(); sw.current?.go(p); };
  const top = () => { if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.6 }); else scrollTo(0, 0); };

  const Nav = (
    <nav className="tl-nav" aria-label="Main">
      <ul className="tl-nav__l">
        <li><a href="#bio" className={page === "bio" ? "is-on" : ""} onClick={go("bio")}>Bio</a></li>
        <li><a href="#work" className={page === "work" ? "is-on" : ""} onClick={go("work")}>Work</a></li>
      </ul>
      <ul className="tl-nav__r">
        <li><a href="#contact" className={page === "contact" ? "is-on" : ""} onClick={go("contact")}>Contact</a></li>
      </ul>
    </nav>
  );

  const Locations = (
    <div className="tl-locs">
      {CONTACT.locations.map((l, i) => (
        <div className={`tl-loc${open === i ? " is-open" : ""}`} key={l.region}>
          <button className="tl-loc__btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span className="tl-f8">{l.region}</span>
            <span className="tl-loc__arrow" aria-hidden="true">↗</span>
          </button>
          <ul className="tl-loc__body">
            <li className="tl-loc__name">{l.name}</li>
            {l.lines.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <div className="tl" ref={root} data-page="work" data-ready="false">
      <div className="tl-grain" aria-hidden="true" />
      {Nav}

      {/* the shared wordmark: right-aligned on Work, left on Bio, gone on Contact */}
      <p className="tl-word tl-f0" aria-hidden="true"><span>{NAME[0]}</span> <span>{NAME[1]}</span></p>

      <main className="tl-main">
        {page === "work" && (
          <div className="tl-page">
            <header className="tl-hero">
              <h1 className="tl-sr">{NAME.join(" ")}, commercials director (sample)</h1>
              <div className="tl-hero__l">
                <p><a className="tl-u" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
                <h2 className="tl-f5">{HERO.title.map((l, i) => <span key={l}>{l}{i === 2 && <sup>©</sup>}</span>)}</h2>
              </div>
              <div className="tl-hero__r">
                <h3 className="tl-f7"><Star />{HANDLE}</h3>
                <p>{HERO.bio.map((l) => <span key={l}>{l}</span>)}</p>
              </div>
            </header>

            <section className="tl-work" aria-labelledby="tl-sel">
              <div className="tl-head"><h2 className="tl-f8" id="tl-sel">Selected work</h2></div>
              <div className="tl-rows">
                {ROWS.map((row, r) => (
                  <div className="tl-row" key={r}>
                    {row.map((t) => (
                      <a href="#work" onClick={(e) => e.preventDefault()} className="tl-tile" key={t.brand + t.film} data-rise style={{ gridColumn: `${t.col} / span ${t.span}`, aspectRatio: t.ratio }}>
                        <span className="tl-tile__media"><img src={t.img} alt="" loading="lazy" /></span>
                        <h3 className="tl-tile__title">
                          <span className="tl-line"><span className="tl-tile__brand">{t.brand}</span></span>
                          <span className="tl-line"><span className="tl-tile__film">{t.film}</span></span>
                        </h3>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
              <p className="tl-sample">Sample clients and films. Stills stand in for the looping clips.</p>
            </section>

            <section className="tl-contact" aria-labelledby="tl-con">
              <div className="tl-head"><h2 className="tl-f8" id="tl-con">Contact</h2></div>
              <div className="tl-contact__in">
                <p className="tl-f2 tl-contact__h" data-rise><a href="#contact" onClick={go("contact")}>{CONTACT.heading}</a></p>
                <div className="tl-contact__q" data-rise>
                  <h3 className="tl-f4">{CONTACT.quote}</h3>
                  <p className="tl-f8">{CONTACT.hurry}</p>
                </div>
                {Locations}
              </div>
            </section>
          </div>
        )}

        {page === "bio" && (
          <div className="tl-page">
            <header className="tl-bhero">
              <figure className="tl-bhero__img"><img src="/tovalind/portrait.jpg" alt="Portrait standing in for the director (sample)" /></figure>
              <p className="tl-f6 tl-bhero__intro">{BIO.intro.map((l, i) => <span key={l}>{i === 1 ? <a className="tl-u" href="#bio" onClick={(e) => e.preventDefault()}>{l}</a> : l}</span>)}</p>
              <ul className="tl-social">{SOCIAL.map((s) => <li key={s}><a className="tl-u" href="#bio" onClick={(e) => e.preventDefault()}>{s}</a></li>)}</ul>
              <span className="tl-down" aria-hidden="true">↓</span>
            </header>
            <section className="tl-story">
              <div className="tl-head"><h2 className="tl-f8">{BIO.label}</h2></div>
              <ol className="tl-time">
                {BIO.timeline.map((t, i) => (
                  <li key={t.cap} className={i % 2 ? "is-r" : ""} data-rise>
                    <figure><img src={t.img} alt="" loading="lazy" /><figcaption className="tl-f9">{t.cap} <span>{t.year}</span></figcaption></figure>
                    <p>{t.text}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section className="tl-bquote" data-rise>
              <h3 className="tl-f4">{BIO.quote.map((l) => <span key={l}>{l}</span>)}</h3>
              <p className="tl-f8">{BIO.quoteBy}</p>
            </section>
            <section className="tl-viral">
              <div className="tl-head"><h2 className="tl-f8">{BIO.viralLabel}</h2></div>
              <p className="tl-f3 tl-viral__n"><span data-odo={BIO.views} /></p>
              <p className="tl-f8">views · {BIO.viralTitle} (sample figure)</p>
            </section>
            <section className="tl-awards">
              <div className="tl-head"><h2 className="tl-f8">Awards &amp; recognition</h2></div>
              <ul>{BIO.awards.map(([a, b]) => <li key={a} data-rise><span className="tl-f4">{a}</span><span className="tl-f8">{b}</span></li>)}</ul>
            </section>
          </div>
        )}

        {page === "contact" && (
          <div className="tl-page tl-cpage">
            <div className="tl-head tl-cpage__lab"><h2 className="tl-f8">Contact</h2></div>
            <p className="tl-f2 tl-cpage__h"><a className="tl-u" href={`mailto:${EMAIL}`}>Get in touch</a></p>
            <div className="tl-cpage__rep">
              <p className="tl-f8">Repped by</p>
              <ul>{CONTACT.repped.map(([n, c]) => <li key={n}><a className="tl-u" href="#contact" onClick={(e) => e.preventDefault()}>{n}</a><em>{c}</em></li>)}</ul>
            </div>
            <ul className="tl-social">{SOCIAL.map((s) => <li key={s}><a className="tl-u" href="#contact" onClick={(e) => e.preventDefault()}>{s}</a></li>)}</ul>
            {Locations}
          </div>
        )}
      </main>

      <footer className="tl-foot">
        <ul>
          <li>All rights reserved © 2026</li>
          <li><a className="tl-u" href="#work" onClick={go("work")}>Tova Lind · sample studio</a></li>
          <li><button className="tl-u" onClick={top}>↑ Back to top</button></li>
        </ul>
        <p className="tl-fn">{FOOTNOTE}</p>
      </footer>
    </div>
  );
}
