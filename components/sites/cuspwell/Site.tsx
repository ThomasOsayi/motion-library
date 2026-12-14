"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wordGlint } from "@/lib/patterns/word-glint";
import { pinRail } from "@/lib/patterns/pin-rail";
import { scrollTint } from "@/lib/patterns/scroll-tint";
import { segmentAutoplay } from "@/lib/patterns/segment-autoplay";
import { countUp } from "@/lib/patterns/count-up";
import { Logo, Caret, ArrowR, ArrowL, Play, Burger, Plus, Molar, Incisor, MeshTooth, ScanCheck, StatIcon, Social } from "./art";
import {
  TOPBAR, NAV, SALES, CTA, HERO, STATEMENT, RAIL, CRAFT, STATS_HEAD, STATS, COLLAB, VISION, PRACTICE_HEAD, PRACTICES,
  TOUR_HEAD, TOUR, FAQ_HEAD, FAQ, BAND, FOOTER,
} from "./content";

gsap.registerPlugin(ScrollTrigger);
const stop = (e: React.SyntheticEvent) => e.preventDefault();

/* ---------- email capture pill (never submits) ---------- */
function EmailPill({ id }: { id: string }) {
  const [note, setNote] = useState(false);
  return (
    <form className="cw-email" onSubmit={(e) => { e.preventDefault(); setNote(true); }} noValidate>
      <label htmlFor={id} className="cw-sr">{CTA.email}</label>
      <input id={id} type="email" placeholder={CTA.email} autoComplete="off" />
      <button type="submit" className="cw-btn cw-btn-dark">{CTA.started}</button>
      {note && <span className="cw-email-note" role="status">Sample form: nothing is sent.</span>}
    </form>
  );
}

/* ---------- header with dropdowns ---------- */
function Header() {
  const [open, setOpen] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [acc, setAcc] = useState<number | null>(null);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enter = (i: number) => { if (t.current) clearTimeout(t.current); setOpen(i); };
  const leave = () => { t.current = setTimeout(() => setOpen(null), 120); };
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMenu(false); } };
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [menu]);
  return (
    <header className="cw-header" data-menu={menu}>
      <div className="cw-top">
        <p className="cw-top-hire"><i>*{TOPBAR.hiring}*</i> <a href="#" onClick={stop}>{TOPBAR.careers}</a></p>
        <span className="cw-top-region"><span className="cw-flag" aria-hidden="true" />{TOPBAR.region}</span>
        <a href="#" className="cw-btn cw-btn-line-dark cw-btn-sm" onClick={stop}>{TOPBAR.login}</a>
      </div>
      <nav className="cw-nav" aria-label="Main">
        <a href="#" className="cw-nav-logo" onClick={stop}><Logo /></a>
        <ul className="cw-nav-links">
          {NAV.map((n, i) => (
            <li key={n.label} onMouseEnter={() => n.menu && enter(i)} onMouseLeave={leave} onFocus={() => n.menu && enter(i)} onBlur={leave} data-open={open === i}>
              <a href="#" className="cw-nav-a" aria-expanded={n.menu ? open === i : undefined} onClick={stop}>{n.label}{n.menu && <Caret />}</a>
              {n.menu && (
                <div className="cw-dd" role="menu">
                  <div className="cw-dd-in">
                    <div className="cw-dd-main">
                      {n.menu.cols ? (
                        <div className="cw-dd-cols">
                          {n.menu.cols.map((c) => (
                            <div key={c.title}>
                              <p className="cw-dd-title">{c.title}</p>
                              <ul>{c.links.map((l) => <li key={l}><a href="#" onClick={stop}>{l}</a></li>)}</ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <>
                          <p className="cw-dd-title">{n.menu.title}</p>
                          <ul>{n.menu.links.map((l) => <li key={l}><a href="#" onClick={stop}>{l}</a></li>)}</ul>
                        </>
                      )}
                    </div>
                    {n.menu.featured && (
                      <div className="cw-dd-feat">
                        <p className="cw-dd-ftitle">Featured</p>
                        <div className="cw-dd-fimg"><img src={n.menu.featured.img} alt="" /></div>
                        {n.menu.featured.kicker && <p className="cw-dd-kick">{n.menu.featured.kicker}</p>}
                        <p className="cw-dd-fcap">{n.menu.featured.title}</p>
                        <a href="#" className="cw-btn cw-btn-dark cw-btn-xs" onClick={stop}>Read more</a>
                      </div>
                    )}
                  </div>
                  {n.menu.foot && <a href="#" className="cw-dd-foot" onClick={stop}><span>Or</span> {n.menu.foot} <ArrowR className="cw-dd-arrow" /></a>}
                </div>
              )}
            </li>
          ))}
        </ul>
        <a href="#" className="cw-nav-sales" onClick={stop}>{SALES}</a>
        <a href="#" className="cw-btn cw-btn-lime cw-nav-sample" onClick={stop}>{CTA.sample}</a>
        <a href="#" className="cw-btn cw-btn-line cw-nav-pricing" onClick={stop}>{CTA.pricing}</a>
        <button type="button" className="cw-burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((v) => !v)}><Burger open={menu} /></button>
      </nav>
      <div className="cw-mmenu" aria-hidden={!menu}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.label} data-open={acc === i}>
              <button type="button" onClick={() => setAcc(acc === i ? null : i)} tabIndex={menu ? 0 : -1}>{n.label}{n.menu && <Caret />}</button>
              {n.menu && (
                <div className="cw-mm-sub"><div>
                  {(n.menu.cols ? n.menu.cols.flatMap((c) => c.links) : n.menu.links).map((l) => <a key={l} href="#" onClick={stop} tabIndex={menu ? 0 : -1}>{l}</a>)}
                </div></div>
              )}
            </li>
          ))}
        </ul>
        <div className="cw-mm-cta">
          <a href="#" className="cw-btn cw-btn-line-dark" onClick={stop} tabIndex={menu ? 0 : -1}>{CTA.pricing}</a>
          <a href="#" className="cw-mm-sales" onClick={stop} tabIndex={menu ? 0 : -1}>{SALES}</a>
        </div>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */
function Hero({ onWatch }: { onWatch: () => void }) {
  return (
    <section className="cw-hero" data-hero>
      <div className="cw-hero-bg" data-hero-bg>
        <picture>
          <source media="(max-width: 767px)" srcSet="/cuspwell/hero-m.jpg" />
          <img src="/cuspwell/hero.jpg" alt="" />
        </picture>
        <span className="cw-hero-sweep" />
      </div>
      <span className="cw-hline" data-hline /><span className="cw-vline" data-vline /><span className="cw-star" data-star />
      <div className="cw-hero-in">
        <h1 className="cw-hero-title" data-hero-title>{HERO.title.map((l) => <span key={l}>{l}</span>)}</h1>
        <div className="cw-hero-form" data-hero-form><EmailPill id="cw-hero-email" /></div>
        <button type="button" className="cw-watch" onClick={onWatch} data-hero-watch>
          <img src="/cuspwell/watch.jpg" alt="" />
          <Play />
          <span className="cw-watch-l">{HERO.watch}</span><span className="cw-watch-t">{HERO.time}</span>
        </button>
      </div>
    </section>
  );
}

/* ---------- product card art ---------- */
function CardArt({ art, img }: { art: string; img?: string }) {
  if (art === "photo") return <div className="cw-card-photo"><img src={img} alt="" /></div>;
  if (art === "mesh") return <MeshTooth className="cw-card-mesh" />;
  return <ScanCheck className="cw-card-scan" />;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [faq, setFaq] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const [tour, setTour] = useState(0);
  const [paused, setPaused] = useState(false);
  const [film, setFilm] = useState(false);
  const tabTl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 768px)").matches;
    R.dataset.rm = String(RM);
    const kills: (() => void)[] = [];
    let alive = true;

    const ctx = gsap.context(() => {
      if (!RM) {
        /* hero: parallax of the still (depth 0.5) under normal-speed copy, ruled lines grow in */
        gsap.to("[data-hero-bg]", { yPercent: 22, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });
        gsap.from("[data-hero-title] span", { y: 24, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.12, delay: 0.15 });
        gsap.from("[data-hero-form], [data-hero-watch]", { y: 24, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.12, delay: 0.45 });
        gsap.to("[data-hline]", { width: desk ? 450 : 200, duration: 0.5, delay: 0.5, ease: "power2.out" });
        gsap.to("[data-vline]", { height: desk ? 1000 : 600, duration: 0.5, delay: 0.7, ease: "power2.out" });
        gsap.to("[data-star]", { opacity: 1, scale: 1, duration: 0.4, delay: 0.9, ease: "power2.out" });
      }
    }, R);
    kills.push(() => ctx.revert());

    /* pins first, top to bottom (README Lessons) */
    const st = R.querySelector<HTMLElement>("[data-statement]")!;
    kills.push(wordGlint(st, { dim: "#26302e", glint: "#c7e738", ink: "#fdfcfa", peak: desk, start: desk ? undefined : "top 98%", end: desk ? undefined : "top 75%", reduced: RM }));
    const rail = R.querySelector<HTMLElement>("[data-rail]")!;
    kills.push(pinRail(rail, rail.querySelector<HTMLElement>("[data-rail-track]")!, { reduced: RM, minWidth: 768 }));

    /* phone product carousel: segment bars drive a scroll-snap row and follow swipes */
    if (!desk) {
      const track = rail.querySelector<HTMLElement>("[data-rail-track]")!;
      const ap = segmentAutoplay(rail, {
        segments: "[data-rail-seg]", duration: 5000, reduced: RM,
        onIndex: (i) => track.scrollTo({ left: (track.children[i] as HTMLElement).offsetLeft - track.offsetLeft, behavior: RM ? "auto" : "smooth" }),
      });
      let tm: ReturnType<typeof setTimeout>;
      const onS = () => { clearTimeout(tm); tm = setTimeout(() => { const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== ap.index) ap.go(i); }, 120); };
      track.addEventListener("scroll", onS, { passive: true });
      kills.push(() => { ap.kill(); track.removeEventListener("scroll", onS); clearTimeout(tm); });
    }

    const ctx2 = gsap.context(() => {
      if (RM) return;
      /* craft: crowns drift against the scroll at two depths and float */
      gsap.to("[data-crown-a]", { yPercent: -30, ease: "none", scrollTrigger: { trigger: "[data-craft]", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to("[data-crown-b]", { yPercent: -60, ease: "none", scrollTrigger: { trigger: "[data-craft]", start: "top bottom", end: "bottom top", scrub: true } });
      /* fade-up reveals (y 24, .8s power2.out, .12s stagger, top 85%) */
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kids = el.hasAttribute("data-stagger") ? Array.from(el.children) : el;
        gsap.from(kids, { y: 24, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 85%" } });
      });
    }, R);
    kills.push(() => ctx2.revert());

    /* Vision: the cream page darkens around the scanner and lightens again */
    const vis = R.querySelector<HTMLElement>("[data-vision]")!;
    kills.push(scrollTint(vis, { stops: [[0, "#fdfcfa"], [0.3, "#000d0b"], [0.72, "#000d0b"], [1, "#fdfcfa"]], reduced: RM, fallback: "#000d0b" }));

    kills.push(countUp(R, { duration: 1.5, ease: "power2.out", threshold: 0.4, stagger: 0 }));

    /* collaborate carousel */
    const co = R.querySelector<HTMLElement>("[data-collab]")!;
    const ap2 = segmentAutoplay(co, { segments: "[data-co-seg]", duration: 5000, reduced: RM, onIndex: (i) => setSlide(i) });
    kills.push(() => ap2.kill());

    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    return () => { alive = false; kills.reverse().forEach((k) => k()); };
  }, []);

  /* craft tab change: media .18s, title .35s, text +.07s (power2.out, from y 18) */
  useEffect(() => {
    const R = root.current;
    if (!R || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    tabTl.current?.kill();
    const pane = R.querySelector(`[data-pane="${tab}"]`);
    if (!pane) return;
    const tl = gsap.timeline();
    tl.fromTo(pane, { opacity: 0 }, { opacity: 1, duration: 0.18 })
      .fromTo(pane.querySelectorAll("[data-pane-item]"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: 0.08 }, 0.05);
    tabTl.current = tl;
  }, [tab]);

  useEffect(() => {
    if (!film) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setFilm(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [film]);

  return (
    <div className="cuspwell" ref={root} data-paused={paused}>
      <Header />
      <main>
        <Hero onWatch={() => setFilm(true)} />

        <section className="cw-statement">
          <div className="cw-statement-in">
            <h2 className="cw-h2 cw-statement-h" data-statement>{STATEMENT.title}</h2>
            <p className="cw-statement-sub" data-statement-sub>{STATEMENT.sub}</p>
          </div>
        </section>

        <section className="cw-rail" data-rail aria-label="What Cuspwell does">
          <div className="cw-rail-segs" aria-hidden="true">{RAIL.map((r, i) => <span key={i} className="cw-seg" data-rail-seg />)}</div>
          <div className="cw-rail-track" data-rail-track>
            {RAIL.map((r) => (
              <article key={r.title} className="cw-card" data-rail-card>
                <CardArt art={r.art} img={"img" in r ? r.img : undefined} />
                <p className="cw-card-t">{r.title}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cw-craft" data-craft>
          <div className="cw-craft-glow" />
          <div className="cw-wrap cw-craft-in">
            <div className="cw-craft-copy" data-reveal data-stagger>
              <h2 className="cw-h2">{CRAFT.title}</h2>
              <p className="cw-craft-sub">{CRAFT.sub}</p>
              <a href="#" className="cw-btn cw-btn-lime" onClick={stop}>{CRAFT.cta}</a>
            </div>
            <div className="cw-craft-tabs" role="tablist">
              {CRAFT.tabs.map((t, i) => (
                <button key={t} type="button" role="tab" aria-selected={tab === i} className="cw-tab" onClick={() => setTab(i)} onMouseEnter={() => setTab(i)}>{t}</button>
              ))}
            </div>
          </div>
          <div className="cw-craft-stage">
            <div className="cw-pane" data-pane="0" hidden={tab !== 0}>
              <div className="cw-crown-a" data-crown-a><div className="cw-float" data-pane-item><Incisor className="cw-incisor" /></div></div>
              <div className="cw-crown-b" data-crown-b><div className="cw-float cw-float-2" data-pane-item><Molar className="cw-molar" id="craft" /></div></div>
            </div>
            <div className="cw-pane" data-pane="1" hidden={tab !== 1}>
              <div className="cw-removable" data-pane-item><img src="/cuspwell/removable.jpg" alt="Sample arch model with brackets" /></div>
            </div>
          </div>
          <div className="cw-craft-fade" />
        </section>

        <section className="cw-stats">
          <div className="cw-wrap">
            <div className="cw-head" data-reveal data-stagger>
              <h2 className="cw-h2">{STATS_HEAD.title}</h2>
              <p className="cw-lead">{STATS_HEAD.sub}</p>
            </div>
            <div className="cw-stat-grid" data-reveal data-stagger>
              {STATS.map((s) => (
                <div key={s.label} className="cw-stat">
                  <div>
                    <p className="cw-stat-n">
                      <span data-count={s.value} data-pre={s.pre ?? ""} data-suf={s.suf}>{(s.pre ?? "") + s.value + s.suf}</span>
                      {s.unit && <span className="cw-stat-unit"> {s.unit}</span>}
                    </p>
                    <p className="cw-stat-l">{s.label}</p>
                  </div>
                  <span className="cw-stat-i"><StatIcon kind={s.icon} /></span>
                  <span className="cw-sample">Sample</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cw-collab" data-collab>
          <div className="cw-wrap">
            <div className="cw-head" data-reveal data-stagger>
              <h2 className="cw-h2">{COLLAB.title}</h2>
              <p className="cw-lead">{COLLAB.sub}</p>
            </div>
            <div className="cw-co-card" data-reveal>
              <div className="cw-co-stage">
                {COLLAB.slides.map((s, i) => (
                  <figure key={s.label} className="cw-co-slide" data-on={slide === i} aria-hidden={slide !== i}>
                    <span className="cw-co-tag">{s.tag}</span>
                    <img src={s.img} alt="" />
                    <figcaption className="cw-co-label">{s.label}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="cw-co-side">
                {COLLAB.people.map((p, i) => (
                  <div key={p.name} className="cw-co-pip" data-on={(slide + i) % 2 === 0}>
                    <img src={p.img} alt="" />
                    <span>{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="cw-dots" role="tablist" aria-label="Slides">
              {COLLAB.slides.map((s, i) => <button key={s.label} type="button" className="cw-dot" data-co-seg aria-label={s.label}><i /></button>)}
            </div>
          </div>
        </section>

        <section className="cw-vision" data-vision>
          <div className="cw-vision-media">
            <picture>
              <source media="(max-width: 767px)" srcSet="/cuspwell/vision-m.jpg" />
              <img src="/cuspwell/vision.jpg" alt="" />
            </picture>
            <span className="cw-vision-edge" />
          </div>
          <span className="cw-vision-line" />
          <button type="button" className="cw-pause" aria-pressed={paused} aria-label={paused ? "Play loop" : "Pause loop"} onClick={() => setPaused((v) => !v)}>
            {paused ? <svg viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0l12 7-12 7Z" fill="currentColor" /></svg> : <svg viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0h4v14H0zM8 0h4v14H8z" fill="currentColor" /></svg>}
          </button>
          <div className="cw-wrap cw-vision-copy" data-reveal data-stagger>
            <h2 className="cw-h2">{VISION.title}</h2>
            <p className="cw-lead">{VISION.sub}</p>
            <a href="#" className="cw-btn cw-btn-lime cw-vision-btn" onClick={stop}>{CTA.sample}</a>
          </div>
        </section>

        <section className="cw-practice">
          <div className="cw-wrap">
            <div className="cw-head cw-head-c" data-reveal data-stagger>
              <h2 className="cw-h2">{PRACTICE_HEAD.title}</h2>
              <p className="cw-lead">{PRACTICE_HEAD.sub}</p>
            </div>
            <div className="cw-pr-grid" data-reveal data-stagger>
              {PRACTICES.map((p) => (
                <a key={p.title} href="#" className="cw-pr" onClick={stop}>
                  <h3>{p.title}</h3>
                  <div className="cw-pr-img"><img src={p.img} alt="" /></div>
                  <p>{p.text}</p>
                  <span className="cw-pr-foot"><span>Learn more</span><span className="cw-arrow-pill"><ArrowR /></span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="cw-tour" aria-label={TOUR_HEAD.title}>
          <div className="cw-tour-in">
            <div className="cw-tour-head">
              <h2 className="cw-h3">{TOUR_HEAD.title}</h2>
              <p className="cw-tour-note">{TOUR_HEAD.note}</p>
              <div className="cw-tour-arrows">
                <button type="button" aria-label="Previous stop" onClick={() => setTour((t) => Math.max(0, t - 1))} disabled={tour === 0}><ArrowL /></button>
                <button type="button" aria-label="Next stop" onClick={() => setTour((t) => Math.min(TOUR.length - 1, t + 1))} disabled={tour === TOUR.length - 1}><ArrowR /></button>
              </div>
            </div>
            <div className="cw-tour-view">
              <div className="cw-tour-track" style={{ ["--i" as string]: tour }}>
                {TOUR.map((s, i) => (
                  <button key={s.name} type="button" className="cw-tour-card" data-on={tour === i} onClick={() => setTour(i)} aria-label={`${s.name}, ${s.place}`}>
                    <img src={s.img} alt="" />
                    <Play />
                    <span className="cw-tour-name">{s.name}</span>
                    <span className="cw-tour-place">{s.place}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="cw-faq">
          <div className="cw-wrap cw-faq-in">
            <div className="cw-faq-side" data-reveal data-stagger>
              <h2 className="cw-h3">{FAQ_HEAD.title}</h2>
              <hr />
              <p className="cw-lead">{FAQ_HEAD.more}</p>
              <a href="#" className="cw-btn cw-btn-dark" onClick={stop}>{FAQ_HEAD.cta}</a>
            </div>
            <div className="cw-faq-list">
              {FAQ.map((f, i) => (
                <div key={f.q} className="cw-qa" data-open={faq === i}>
                  <h3>
                    <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                      <span>{f.q}</span><span className="cw-qa-i"><Plus open={faq === i} /></span>
                    </button>
                  </h3>
                  <div className="cw-qa-a"><div>{f.a.map((p) => <p key={p}>{p}</p>)}</div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cw-band">
          <div className="cw-band-in" data-reveal data-stagger>
            <h2 className="cw-h3">{BAND.title}</h2>
            <p className="cw-lead">{BAND.sub}</p>
            <div><EmailPill id="cw-band-email" /></div>
          </div>
        </section>
      </main>

      <footer className="cw-foot">
        <div className="cw-wrap">
          <div className="cw-foot-top">
            <Logo className="cw-foot-logo" />
            <div className="cw-foot-notes">{FOOTER.notes.map((n) => <p key={n}>{n}</p>)}</div>
          </div>
          <div className="cw-foot-cols">
            {FOOTER.cols.map((c) => (
              <div key={c.title}>
                <p className="cw-foot-h">{c.title}</p>
                <ul>{c.links.map((l) => <li key={l}><a href="#" onClick={stop}>{l}</a></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="cw-foot-bot">
            <p>{FOOTER.copy}</p>
            <div className="cw-foot-soc">
              <a href="#" aria-label="Facebook (sample)" onClick={stop}><Social kind="f" /></a>
              <a href="#" aria-label="Instagram (sample)" onClick={stop}><Social kind="i" /></a>
              <a href="#" aria-label="LinkedIn (sample)" onClick={stop}><Social kind="l" /></a>
            </div>
          </div>
          <p className="cw-footnote">{FOOTER.footnote}</p>
        </div>
      </footer>

      {film && (
        <div className="cw-film" role="dialog" aria-modal="true" aria-label="Sample lab film" onClick={() => setFilm(false)}>
          <div className="cw-film-box" onClick={(e) => e.stopPropagation()}>
            <img src="/cuspwell/hero.jpg" alt="" />
            <p>Sample lab film. A still stands in for footage in this replica.</p>
            <button type="button" className="cw-film-x" onClick={() => setFilm(false)} aria-label="Close"><Burger open /></button>
          </div>
        </div>
      )}
    </div>
  );
}
