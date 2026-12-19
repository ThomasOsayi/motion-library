"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { mosaicPan } from "@/lib/patterns/mosaic-pan";
import { progressSlider } from "@/lib/patterns/progress-slider";
import { OrbitNetwork } from "@/lib/patterns/orbit-network";
import Header from "./Header";
import { Plus, ArrowUR, ChevL, ChevR, QuoteNotch, Logo } from "./art";
import { MOSAIC, HERO, INTRO, CASES, GLOBE, SERVICES, QUOTE, STATS, CTA, FOOTER } from "./content";

const prevent = (e: React.MouseEvent) => e.preventDefault();

/** count a stat from 0 over 800ms with an ease-out quad, keeping its prefix / suffix (reference timing) */
function countUp(el: HTMLElement) {
  const final = el.dataset.final || el.textContent || "";
  const m = final.match(/^(\D*)(\d+)(.*)$/);
  if (!m) return;
  const [, pre, num, suf] = m, to = parseInt(num, 10);
  let t0 = 0;
  const step = (t: number) => {
    if (!t0) t0 = t;
    const a = Math.min((t - t0) / 800, 1), e = a * (2 - a);
    el.textContent = pre + Math.floor(e * to) + suf;
    if (a < 1) requestAnimationFrame(step); else el.textContent = final;
  };
  requestAnimationFrame(step);
}

function Accordion() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="cb-acc" data-animate="items">
      {SERVICES.rows.map((r, i) => (
        <div key={r.title} className={`cb-acc__row${open === i ? " is-open" : ""}`}>
          <button className="cb-acc__head" aria-expanded={open === i} onClick={() => setOpen((o) => (o === i ? null : i))}>
            <h3 className="cb-h5">{r.title}</h3>
            <span className="cb-ibtn cb-ibtn--sm cb-ibtn--soft"><Plus /></span>
          </button>
          <div className="cb-acc__body" style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}>
            <div><p>{r.text}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const menuOpen = useRef(false);
  const onOpen = useCallback((o: boolean) => { menuOpen.current = o; if (o) lenisRef.current?.stop(); else lenisRef.current?.start(); }, []);

  useEffect(() => {
    const R = root.current!;
    const q = <T extends HTMLElement = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const qa = <T extends HTMLElement = HTMLElement>(s: string) => [...R.querySelectorAll<T>(s)];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    R.classList.toggle("is-reduced", reduce);

    // Lenis above 1024px only, duration 1.2 and the expo-out ease (reference settings)
    if (!reduce && innerWidth > 1024) {
      const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef.current = lenis;
      let raf = requestAnimationFrame(function f(t) { lenis.raf(t); raf = requestAnimationFrame(f); });
      kills.push(() => { cancelAnimationFrame(raf); lenis.destroy(); lenisRef.current = null; });
    }

    /* hero mosaic: pans against the pointer (lerp .05) and swaps three tiles every 1.2s */
    const imgs = qa<HTMLImageElement>(".cb-mosaic img");
    kills.push(mosaicPan(q(".cb-hero"), q(".cb-mosaic"), imgs, { pool: MOSAIC, every: 1200, count: 3, fade: 400, reduced: reduce, paused: () => menuOpen.current }));

    /* case study slider */
    const cs = q(".cb-cases");
    const s = progressSlider({
      viewport: cs.querySelector<HTMLElement>(".cb-slider__vp")!, track: cs.querySelector<HTMLElement>(".cb-slider__track")!, cells: [...cs.querySelectorAll<HTMLElement>(".cb-case")],
      fill: cs.querySelector<HTMLElement>(".cb-progress__fill"), prev: cs.querySelector<HTMLButtonElement>(".cb-prev"), next: cs.querySelector<HTMLButtonElement>(".cb-next"),
    }, { duration: 750 });
    kills.push(s.kill);

    /* scroll reveals: an element animates once its top passes 85% of the viewport (95% at or under 1000px) */
    const items = qa("[data-animate], [data-count]");
    const parallax = qa("[data-parallax]");
    if (reduce) items.forEach((el) => el.setAttribute("data-animated", ""));
    const tick = () => {
      const lim = innerHeight * (innerWidth > 1000 ? 0.85 : 0.95);
      for (let i = items.length - 1; i >= 0; i--) {
        const el = items[i];
        if (el.getBoundingClientRect().top <= lim) {
          el.setAttribute("data-animated", "");
          if (el.dataset.count !== undefined && !reduce) countUp(el);
          items.splice(i, 1);
        }
      }
      // parallax: --parallax runs 0 -> 1 while the element crosses the viewport
      parallax.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = r.bottom < 0 ? 1 : r.top > innerHeight ? 0 : 1 - r.bottom / (innerHeight + r.height);
        el.style.setProperty("--parallax", reduce ? "0.5" : p.toFixed(4));
      });
    };
    let pend = false;
    const onScroll = () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; tick(); }); } };
    if (!reduce) items.forEach((el) => { if (el.dataset.count !== undefined) el.textContent = "0"; });
    tick();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    kills.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); });

    const onLoad = () => s.refresh();
    addEventListener("load", onLoad);
    kills.push(() => removeEventListener("load", onLoad));
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="corbel" ref={root} id="top">
      <Header onOpen={onOpen} />
      <main>
        {/* ================= HERO: photo mosaic ================= */}
        <section className="cb-hero" data-tone="dark">
          <div className="cb-mosaic" aria-hidden="true">
            {MOSAIC.slice(0, 15).map((src) => <figure key={src} className="cb-mosaic__tile"><img src={src} data-path={src} alt="" /></figure>)}
          </div>
          <div className="cb-hero__inner">
            <div className="cb-hero__title">
              <h1 className="cb-h1">{HERO.l1}<br /><span className="cb-hi">{HERO.hi}</span> {HERO.l2}</h1>
            </div>
            <p className="cb-hero__sub">{HERO.sub[0]}<br />{HERO.sub[1]}</p>
          </div>
        </section>

        {/* ================= INTRO ================= */}
        <section className="cb-sec cb-sec--white cb-intro" data-tone="light">
          <div className="cb-wrap cb-wrap--md cb-center">
            <h2 className="cb-kicker">{INTRO.kicker}</h2>
            <p className="cb-h4">{INTRO.text}</p>
            <div className="cb-avatars">
              <div className="cb-avatars__items">{INTRO.avatars.map((a) => <img key={a} src={a} alt="" loading="lazy" />)}</div>
              <a href="#cases" className="cb-btn cb-btn--md cb-btn--purple"><span>Case Studies</span></a>
            </div>
          </div>
        </section>

        {/* ================= CASE STUDY SLIDER ================= */}
        <section className="cb-sec cb-sec--white cb-cases cb-sec--flush" id="cases" data-tone="light">
          <div className="cb-wrap">
            <div className="cb-slider" data-animate="slider">
              <div className="cb-slider__vp" tabIndex={0} aria-label="Sample case studies" aria-roledescription="carousel">
                <div className="cb-slider__track">
                  {CASES.map((c) => (
                    <article key={c.name} className="cb-case">
                      <a href="#" onClick={prevent} className="cb-case__link" aria-label={`${c.name} sample case study`} />
                      <figure className="cb-case__img"><img src={c.img} alt="" loading="lazy" draggable={false} /></figure>
                      <div className="cb-case__content">
                        <div className="cb-case__top">
                          <ul className="cb-case__tags">
                            {c.tags.map((t) => <li key={t}><a href="#" onClick={prevent} className="cb-btn cb-btn--xs cb-btn--glass"><span>{t}</span></a></li>)}
                            <li><span className="cb-btn cb-btn--xs cb-btn--glass is-sample"><span>Sample</span></span></li>
                          </ul>
                          <h3 className="cb-h3">{c.name}</h3>
                        </div>
                        <div className="cb-case__bottom">
                          <div className="cb-case__stats">
                            {c.stats.map(([n, l]) => <div key={l} className="cb-case__stat"><span className="cb-h4 cb-case__num">{n}</span><p>{l}</p></div>)}
                          </div>
                          <span className="cb-ibtn cb-ibtn--white"><ArrowUR /></span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div className="cb-controls">
                <span className="cb-progress"><span className="cb-progress__fill" /></span>
                <span className="cb-arrows"><button className="cb-ibtn cb-ibtn--gray cb-prev" aria-label="Previous case study"><ChevL /></button><button className="cb-ibtn cb-ibtn--gray cb-next" aria-label="Next case study"><ChevR /></button></span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= GLOBE GRAPHIC + TEXT ================= */}
        <section className="cb-sec cb-sec--white cb-globe cb-sec--flush" data-tone="light">
          <div className="cb-wrap cb-globe__grid">
            <div className="cb-globe__gfx"><OrbitNetwork nodes={GLOBE.nodes} photos={GLOBE.photos} /></div>
            <div className="cb-globe__txt">
              <h2 className="cb-kicker">{GLOBE.kicker}</h2>
              <p className="cb-h4">{GLOBE.text}</p>
              <a href="#contact" className="cb-btn cb-btn--md cb-btn--black"><span>Contact Us</span></a>
            </div>
          </div>
        </section>

        {/* ================= SERVICES: images + accordion ================= */}
        <section className="cb-sec cb-sec--gray cb-svc cb-after-white" data-tone="light">
          <div className="cb-wrap cb-svc__grid">
            <div className="cb-svc__imgs">
              <figure className="cb-svc__img i1"><img src="/corbel/svc1.webp" alt="Colleagues talking in a bright office" loading="lazy" /></figure>
              <figure className="cb-svc__img i2" data-parallax=""><img src="/corbel/svc2.webp" alt="A smiling recruiter" loading="lazy" /></figure>
              <figure className="cb-svc__img i3"><img src="/corbel/svc3.webp" alt="A smiling candidate" loading="lazy" /></figure>
            </div>
            <div className="cb-svc__txt">
              <h2 className="cb-kicker">{SERVICES.kicker}</h2>
              <p className="cb-h4">{SERVICES.text}</p>
              <Accordion />
            </div>
          </div>
        </section>

        {/* ================= QUOTE ================= */}
        <section className="cb-sec cb-sec--black cb-quote cb-after-gray" data-tone="dark">
          <div className="cb-wrap cb-quote__grid">
            <div className="cb-quote__imgw">
              <figure className="cb-quote__img" data-animate="fade-up"><img src="/corbel/quote.webp" alt="Portrait of the founder (sample)" loading="lazy" /><QuoteNotch className="cb-notch" /></figure>
            </div>
            <blockquote className="cb-quote__q">
              <h2 className="cb-kicker">{QUOTE.kicker}</h2>
              <h3 className="cb-h3">{QUOTE.title}</h3>
              {QUOTE.text.map((t) => <p key={t}>{t}</p>)}
              <footer><cite><strong>{QUOTE.name}</strong><span>{QUOTE.role}</span></cite></footer>
            </blockquote>
          </div>
        </section>

        {/* ================= STATS ================= */}
        <section className="cb-sec cb-sec--black cb-stats cb-sec--flush" data-tone="dark">
          <div className="cb-wrap">
            <div className="cb-stats__items" data-animate="items">
              {STATS.map((s) => (
                <div key={s.n} className="cb-stat">
                  <span className="cb-h3 cb-stat__n" data-count="" data-final={s.n} aria-label={s.n}>{s.n}</span>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <p className="cb-stats__note">Sample figures written for this design replica.</p>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="cb-sec cb-cta cb-after-black" id="cta" data-tone="light">
          <div className="cb-wrap cb-wrap--md cb-center">
            <h2 className="cb-kicker">{CTA.kicker}</h2>
            <h3 className="cb-h3">{CTA.title}</h3>
            <div className="cb-btns">
              <a href="#" onClick={prevent} className="cb-btn cb-btn--md cb-btn--black"><span>Hire Talent</span></a>
              <a href="#" onClick={prevent} className="cb-btn cb-btn--md cb-btn--green"><span>Find A Job</span></a>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="cb-foot" id="contact" data-tone="dark">
        <div className="cb-wrap">
          <div className="cb-foot__menus">
            <div className="cb-foot__col">
              <h3 className="cb-foot__t">Browse</h3>
              <ul className="cb-foot__big">{FOOTER.browse.map((b) => <li key={b}><a href="#" onClick={prevent}>{b}</a></li>)}</ul>
            </div>
            <div className="cb-foot__col">
              <h3 className="cb-foot__t">Social</h3>
              <ul className="cb-foot__small">{FOOTER.social.map((b) => <li key={b}><a href="#" onClick={prevent}>{b}</a></li>)}</ul>
            </div>
            <div className="cb-foot__col cb-foot__col--talk">
              <h3 className="cb-foot__t">Let&apos;s Talk</h3>
              {FOOTER.talk.map((g) => <ul key={g[0]} className="cb-foot__big">{g.map((t) => <li key={t}><a href="#" onClick={prevent}>{t}</a></li>)}</ul>)}
              <p className="cb-foot__sample">Sample contact details.</p>
            </div>
          </div>
          <div className="cb-foot__copy">
            <div className="cb-foot__cc"><span>&copy; 2026 Corbel Talent</span><span className="cb-foot__mark"><Logo /></span></div>
            <ul className="cb-foot__legal">{FOOTER.legal.map((l) => <li key={l}><a href="#" onClick={prevent}>{l}</a></li>)}</ul>
          </div>
          <p className="cb-foot__note">{FOOTER.note}</p>
        </div>
      </footer>
    </div>
  );
}

