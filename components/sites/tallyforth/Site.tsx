"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { TAGLINE, COMPANY, SERVICES_NAV, HERO, POSTS, ABOUT, SERVICES, FIGURES, COMMIT, DUO, TEAM, CLIENTS, QUOTES, NEWS, FOOTER } from "./content";
import { TallyMark, Logo, Plus, Chevron, ArrowUp, Pause, Corner, NewsIcon, ClientMark, PartnerMark } from "./art";
import { CornerTile, cornerTileCss } from "@/lib/patterns/corner-tile";
import { megaDropHeader } from "@/lib/patterns/mega-drop-header";
import { tallyDraw } from "@/lib/patterns/tally-draw";
import { makeCausticWater } from "@/lib/patterns/caustic-water";
import { columnAccordion } from "@/lib/patterns/column-accordion";
import { countUp } from "@/lib/patterns/count-up";

gsap.registerPlugin(ScrollTrigger, SplitText);

const pad = (n: number) => String(n).padStart(2, "0");
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

function Drop({ id, nav, mobile }: { id: string; nav: typeof COMPANY; mobile?: boolean }) {
  return (
    <div className={`tf-drop${mobile ? " is-m" : ""}`}>
      <button type="button" className="tf-trig" data-mdh-trigger={id}>
        <span className="tf-trig-eye">{nav.eyebrow}</span>
        <span className="tf-trig-label"><Plus className="tf-trig-plus" /><span className="tf-trig-a">{nav.label}</span><span className="tf-trig-b">Close</span></span>
      </button>
      <div className="tf-panel" data-mdh-panel={id}>
        <div className="tf-panel-in">
          <div className="tf-panel-box">
            {nav.links.map((l) => <a key={l} href={`#${slug(l)}`}><span>{l}</span><Chevron /></a>)}
            {!mobile && <img src={nav.img} alt="" width={1050} height={350} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function BlogCard() {
  const [i, setI] = useState(0);
  return (
    <div className="tf-blog" data-rv>
      <CornerTile href="#journal" label="Journal" tone="blue" className="tf-blog-tile" />
      <div className="tf-blog-body">
        <div className="tf-blog-vp">
          <div className="tf-blog-track" style={{ transform: `translate3d(${-i * 100}%,0,0)` }}>
            {POSTS.map((p, k) => (
              <a key={k} href="#journal" className="tf-blog-slide" aria-hidden={k !== i} tabIndex={k === i ? 0 : -1}>
                <h3>{p}</h3>
                <span>Read more</span>
              </a>
            ))}
          </div>
        </div>
        <div className="tf-blog-count"><span>{pad(i + 1)}</span><span>/</span><span>{pad(POSTS.length)}</span></div>
      </div>
      <button type="button" className="tf-blog-next" aria-label="Next article" onClick={() => setI((v) => (v + 1) % POSTS.length)}>
        <span className="tf-blog-arr"><Chevron /><Chevron /></span>
      </button>
    </div>
  );
}

function Office({ className }: { className?: string }) {
  const [playing, setPlaying] = useState(true);
  return (
    <figure className={`tf-office ${playing ? "is-playing" : ""} ${className ?? ""}`} data-rv>
      <div className="tf-office-img"><img src="/tallyforth/office.jpg" alt="Open plan office with long desks (stock photo)" width={900} height={995} loading="lazy" /></div>
      <button type="button" className="tf-office-btn" aria-label={playing ? "Pause motion" : "Play motion"} onClick={() => setPlaying((p) => !p)}><Pause playing={playing} /></button>
    </figure>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const hd = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const el = root.current!, RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    let alive = true;

    // smooth scroll
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis({ lerp: 0.1 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    }

    // header: compact on scroll, drops, phone sheet
    const mdh = megaDropHeader(hd.current!, { compactAt: 30, onOpen: () => lenis?.stop(), onClose: () => lenis?.start() });
    kills.push(mdh);
    const onLink = (e: Event) => { if ((e.target as HTMLElement).closest(".tf-panel a, .tf-sheet a")) mdh.close(); };
    hd.current!.addEventListener("click", onLink);
    kills.push(() => hd.current?.removeEventListener("click", onLink));

    // reveals: fadeUp (y 20, .8s, delay .1) and split lines (yPercent 100, 1s, .05 stagger, power2.out)
    if (!RM) {
      const fades = [...el.querySelectorAll<HTMLElement>("[data-rv]")];
      gsap.set(fades, { autoAlpha: 0, y: 20 });
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        gsap.to(e.target, { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.1 + +((e.target as HTMLElement).dataset.rv || 0), ease: "power1.out" });
      }), { threshold: 0 });
      fades.forEach((f) => io.observe(f));
      kills.push(() => io.disconnect());

      const splits: SplitText[] = [];
      const lio = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        lio.unobserve(e.target);
        const s = splits.find((x) => x.elements[0] === e.target);
        if (s) gsap.to(s.lines, { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.05, delay: 0.1, ease: "power2.out", onComplete: () => s.revert() });
      }), { threshold: 0 });
      document.fonts.ready.then(() => {
        if (!alive) return;
        el.querySelectorAll<HTMLElement>("[data-rl]").forEach((h) => {
          const s = SplitText.create(h, { type: "lines", mask: "lines", linesClass: "tf-line" });
          gsap.set(s.lines, { yPercent: 100, autoAlpha: 0 });
          splits.push(s); lio.observe(h);
        });
        // hero wordmark letters
        const wm = el.querySelector<HTMLElement>(".tf-wordmark");
        if (wm) gsap.fromTo(wm.querySelectorAll("span"), { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0, duration: 1, stagger: 0.04, ease: "back.out(1.7)", delay: 0.15 });
      });
      kills.push(() => { lio.disconnect(); splits.forEach((s) => s.revert()); });

      kills.push(countUp(el, { duration: 2, ease: "power1.out", threshold: 0, stagger: 0, delayBy: "index" }));

      const mark = el.querySelector<SVGSVGElement>(".tf-svc-mark svg");
      if (mark) kills.push(tallyDraw(mark, { trigger: el.querySelector(".tf-svc-grid")!, start: "top 75%", end: "bottom 45%" }));
    }

    const cv = el.querySelector<HTMLCanvasElement>(".tf-water canvas");
    const water = cv ? makeCausticWater(cv, { deep: "#0b2df5", mid: "#2a5cff", light: "#b8d0ff", scale: 1.7, speed: 0.5, res: 0.5 }) : null;
    if (water) { el.querySelector(".tf-water")?.classList.add("is-live"); kills.push(water.destroy); }

    const ca = columnAccordion(el.querySelector<HTMLElement>(".tf-quotes")!);
    kills.push(ca.destroy);

    return () => {
      alive = false;
      kills.forEach((k) => k());
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
      lenisRef.current = null;
    };
  }, []);

  const toTop = (e: React.MouseEvent) => { e.preventDefault(); if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.4 }); else scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="tf" ref={root}>
      <style>{cornerTileCss}</style>

      <header className="tf-hd" ref={hd}>
        <div className="tf-hd-bar">
          <div className="tf-hd-l">
            <a className="tf-hd-brand" href="#top" aria-label="Tallyforth home"><Logo /><span className="tf-hd-tag">Counting<br />forward<br />together</span></a>
            <Drop id="company" nav={COMPANY} />
          </div>
          <div className="tf-hd-r">
            <Drop id="services" nav={SERVICES_NAV} />
            <CornerTile href="#contact" label="Contact" tone="blue" className="tf-hd-contact" />
            <a className="tf-hd-portal" href="#portal"><Corner className="tf-hd-portal-c" /><span>Client portal</span></a>
            <button type="button" className="tf-hd-lang">fr</button>
          </div>
          <div className="tf-hd-m">
            <button type="button" className="tf-hd-mlang">fr</button>
            <button type="button" className="tf-burger" data-mdh-burger aria-label="Menu"><Plus /></button>
          </div>
        </div>
        <div className="tf-veil" data-mdh-veil />
        <div className="tf-sheet">
          <div className="tf-sheet-top">
            <Drop id="m-company" nav={COMPANY} mobile />
            <Drop id="m-services" nav={SERVICES_NAV} mobile />
          </div>
          <div className="tf-sheet-foot">
            <CornerTile href="#contact" label="Contact" tone="blue" />
            <CornerTile href="#portal" label="Client portal" tone="white" />
          </div>
        </div>
      </header>

      <main id="top">
        {/* hero */}
        <section className="tf-hero">
          <div className="tf-hero-word">
            <h1 className="tf-wordmark" aria-label="Tallyforth">{"Tallyforth".split("").map((c, k) => <span key={k} aria-hidden="true">{c}</span>)}</h1>
          </div>
          <div className="tf-hero-intro">
            <p className="tf-hero-lead" data-rv>{HERO.intro}</p>
            <p className="tf-hero-since" data-rv>{HERO.since}</p>
          </div>
        </section>
        <section className="tf-photo">
          <picture>
            <source media="(max-width: 1023px)" srcSet="/tallyforth/hero-m.jpg" />
            <img src="/tallyforth/hero.jpg" alt="A cycling team riding close together (stock photo, greyscale)" width={2000} height={1125} />
          </picture>
          <TallyMark className="tf-photo-mark" />
          <div className="tf-photo-in"><div className="tf-photo-sp" /><BlogCard /></div>
        </section>

        <section className="tf-about" id="about">
          <div className="tf-about-l"><h2 className="tf-tagline" data-rv>{TAGLINE}</h2></div>
          <div className="tf-about-r">
            <p className="tf-about-lead" data-rv>{ABOUT.lead}</p>
            <div className="tf-about-foot">
              <h3 data-rv>{ABOUT.note}</h3>
              <CornerTile href="#about" label={ABOUT.cta} />
            </div>
          </div>
        </section>

        {/* services */}
        <section className="tf-svc" id="services">
          <h2 className="tf-svc-title" data-rl>{SERVICES.title}</h2>
          <div className="tf-svc-body">
            <div className="tf-svc-grid">
              {SERVICES.cards.map((c, k) => (
                <div key={c} className={`tf-svc-card c${k}`} data-rv>
                  <h3>{c}</h3>
                  <a href={`#${slug(c)}`}><span>View service</span><span className="tf-svc-plus"><Plus /></span></a>
                </div>
              ))}
            </div>
            <div className="tf-svc-close"><div data-rv>{SERVICES.closing.map((p) => <p key={p}>{p}</p>)}</div></div>
            <div className="tf-svc-mark"><div><TallyMark draw /></div></div>
          </div>
        </section>

        {/* figures */}
        <section className="tf-fig">
          <div className="tf-fig-l">
            <div className="tf-fig-head">
              <h2 data-rv>{FIGURES.title}</h2>
              <div>
                <div className="tf-big"><span data-count={FIGURES.lead.n}>{FIGURES.lead.n}</span><span data-rv>+</span></div>
                <p className="tf-fig-cap" data-rv>{FIGURES.lead.label} <em>(sample)</em></p>
              </div>
            </div>
            <Office className="is-d" />
          </div>
          <div className="tf-fig-r">
            <div className="tf-fig-card">
              <img src="/tallyforth/sea.jpg" alt="" width={800} height={1165} loading="lazy" />
              {FIGURES.rows.map((r) => (
                <div key={r.a} className="tf-fig-row">
                  <div>
                    <div className="tf-mid"><span data-count={r.n} data-dec={r.dec ?? 0} data-suf={r.suf ?? ""}>{r.dec ? r.n.toFixed(r.dec) : r.n}{r.suf}</span></div>
                    <p>{r.a}<br />{r.b}</p>
                  </div>
                  {r.cta && <CornerTile href="#newsletter" label={r.cta} tone="grey" />}
                </div>
              ))}
              <p className="tf-fig-note">Sample figures</p>
            </div>
            <Office className="is-m" />
          </div>
        </section>

        <div className="tf-gap" />
        <section className="tf-commit">
          <div className="tf-commit-l">
            <img src="/tallyforth/giving.jpg" alt="Volunteers packing food boxes (stock photo)" width={360} height={360} loading="lazy" data-rv />
            <h2 data-rv>{COMMIT.title}</h2>
          </div>
          <div className="tf-commit-r">
            <p data-rv>{COMMIT.text}</p>
            <CornerTile href="#responsibility" label={COMMIT.cta} />
          </div>
        </section>

        <div className="tf-gap" />
        <section className="tf-duo" id="contact">
          <div className="tf-duo-card is-ink" data-rv>
            <div className="tf-duo-top"><p>{DUO.contact.kicker}</p><h2>{DUO.contact.title}</h2></div>
            <div className="tf-duo-foot"><p>{DUO.contact.text}</p><CornerTile href="#contact" label={DUO.contact.cta} tone="grey" /></div>
          </div>
          <div className="tf-duo-card is-water tf-water" id="careers" data-rv>
            <canvas aria-hidden="true" />
            <div className="tf-duo-top"><p>{DUO.talent.kicker}</p><h2>{DUO.talent.title}</h2></div>
            <div className="tf-duo-foot"><p>{DUO.talent.text}</p><CornerTile href="#careers" label={DUO.talent.cta} tone="grey" /></div>
          </div>
        </section>

        <div className="tf-gap" />
        <section className="tf-team" id="team">
          <div className="tf-team-l">
            <h2 data-rl>{TEAM.title}</h2>
            <div className="tf-team-foot"><p data-rv>{TEAM.text}</p><CornerTile href="#team" label={TEAM.cta} /></div>
          </div>
          <div className="tf-team-r"><img src="/tallyforth/team.jpg" alt="Two colleagues talking at a desk (stock photo)" width={900} height={1075} loading="lazy" data-rv /></div>
        </section>

        <div className="tf-gap" />
        <section className="tf-clients">
          <div className="tf-clients-head">
            <p className="tf-clients-title" data-rv>{CLIENTS.pre}<em>{CLIENTS.em}</em>{CLIENTS.post}</p>
            <p className="tf-clients-text" data-rv>{CLIENTS.text}</p>
          </div>
          <div className="tf-logos">
            {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} className={`tf-logo-tile t${k}`} data-rv={(k % 3) * 0.08}><ClientMark i={k} /><span>Sample</span></div>)}
          </div>
        </section>

        <div className="tf-gap" />
        <section className="tf-testi">
          <div className="tf-testi-head"><h2 data-rv>Testimonials</h2><p data-rv>Sample quotes from invented clients</p></div>
          <div className="tf-testi-body" data-rv>
            <div className="tf-quotes">
              <div className="tf-q-btns">
                <button type="button" data-ca-next aria-label="Next quote"><Chevron /></button>
                <button type="button" data-ca-prev aria-label="Previous quote"><Chevron dir="left" /></button>
              </div>
              <div className="tf-q-items">
                {QUOTES.map((q, k) => (
                  <div key={k} className="tf-q" data-ca-item>
                    <div className="tf-q-n">{k + 1}</div>
                    <div className="tf-q-mcount"><span data-ca-count>01</span><span>/</span><span>{pad(QUOTES.length)}</span></div>
                    <div className="tf-q-body">
                      <div className="tf-q-text"><span className="tf-q-tag">Sample quote</span><p>{q.q}</p></div>
                      <div className="tf-q-foot">
                        <div className="tf-q-who"><div>{q.name}</div><div className="g">{q.role}</div><div className="g">{q.org}</div></div>
                        <div className="tf-q-count"><span>{pad(k + 1)}</span><span>/</span><span>{pad(QUOTES.length)}</span></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="tf-gap" />
        <section className="tf-news" id="journal">
          <div className="tf-news-head">
            <h2 data-rv>{NEWS.title}</h2>
            <div className="tf-news-row">
              <div>
                <div className="tf-big"><span data-count={NEWS.count}>4,004</span><span data-rv>+</span></div>
                <p data-rv>{NEWS.label}</p>
              </div>
              <CornerTile href="#journal" label={NEWS.cta} />
            </div>
          </div>
          <div className="tf-news-list">
            {NEWS.items.map((n, k) => (
              <a key={k} href="#journal" className="tf-news-item" data-rv>
                <div className="tf-news-l">
                  <div className="tf-news-meta"><span className="tf-tag">{n.tag}</span>{n.date && <span>{n.date}</span>}</div>
                  <h3>{n.title}</h3>
                  <span className="tf-news-more">Read more</span>
                </div>
                <div className="tf-news-icon"><NewsIcon k={n.icon} /></div>
                <Corner className="tf-news-c" />
              </a>
            ))}
            <p className="tf-news-note">Sample articles</p>
          </div>
        </section>
      </main>

      <footer className="tf-ft">
        <div className="tf-ft-grid">
          <p className="tf-ft-tag">{TAGLINE}</p>
          <nav className="tf-ft-list c1"><div>Company</div>{FOOTER.company.map((l, k) => <a key={l} href={`#${slug(l)}`}><span>{k + 1}</span><span>{l}</span></a>)}</nav>
          <nav className="tf-ft-list c2"><div>Services</div>{FOOTER.services.map((l, k) => <a key={l} href={`#${slug(l)}`}><span>{k + 1}</span><span>{l}</span></a>)}</nav>
          <div className="tf-ft-card"><p>{FOOTER.card}</p><CornerTile href="#contact" label={FOOTER.cta} tone="blue" className="tf-ft-cta" /></div>
          <div className="tf-ft-big" aria-label="Tallyforth"><TallyMark /><span aria-hidden="true">Tallyforth</span></div>
          <div className="tf-ft-meta">
            <div>© 2026</div>
            <div className="tf-ft-badge"><p>Lighter than most pages we measured (sample)</p><div><span>0.08g of CO2 per visit</span><span>Sample page carbon</span></div></div>
          </div>
          <nav className="tf-ft-list c3"><div>Social</div>{FOOTER.social.map((l, k) => <a key={l} href="#social"><span>{k + 1}</span><span>{l}</span></a>)}</nav>
          <a className="tf-ft-partner" href="#partner"><PartnerMark /><span>Sample partner</span></a>
          <a className="tf-ft-top" href="#top" onClick={toTop} aria-label="Back to top"><ArrowUp /></a>
        </div>
        <p className="tf-ft-note">Tallyforth is a fictional firm. This page is a design replica made for the Motion Library after sincro.es: the people, figures, clients, quotes and articles are samples, and photos are Unsplash stock.</p>
        <div className="tf-ft-legal">{FOOTER.legal.map((l) => <a key={l} href={l.startsWith("Design") ? "https://sincro.es/" : "#legal"} {...(l.startsWith("Design") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l}</a>)}</div>
      </footer>
    </div>
  );
}
