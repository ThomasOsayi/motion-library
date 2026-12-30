"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { NAV, HERO, ABOUT, TRUSTED, MARKS, ALLIN, SCOPE, STATS, PROJECTS, QUOTES_TITLE, QUOTES, CAREERS, CTA, FOOTER } from "./content";
import { Wordmark, Chevron, Arrow, Pin, Person, Play, Burger, Close, Social, ClientMark, Assoc } from "./art";
import { RollLabel, charRollCss } from "@/lib/patterns/char-roll-label";
import { countUp } from "@/lib/patterns/count-up";
import { outlineFillLoader } from "@/lib/patterns/outline-fill-loader";
import { photoSketchWipe } from "@/lib/patterns/photo-sketch-wipe";
import { thumbHandoff } from "@/lib/patterns/thumb-handoff";
import { offsetDeck } from "@/lib/patterns/offset-deck";

gsap.registerPlugin(ScrollTrigger, SplitText);

const pad = (n: number) => String(n).padStart(2, "0");
// the reference staggers a button label over .15s in total, so the per-letter step depends on its length
const step = (t: string) => +(0.15 / Math.max(1, t.length)).toFixed(3);

function Btn({ label, href = "#", tone = "blue", arrow, className = "" }: { label: string; href?: string; tone?: "blue" | "ink" | "line" | "text"; arrow?: boolean; className?: string }) {
  return (
    <a href={href} className={`bc-btn is-${tone} ${className}`}>
      <span className="bc-btn-l"><RollLabel text={label} step={step(label)} /></span>
      {arrow && <span className="bc-btn-ar"><Arrow className="a1" /><Arrow className="a2" /></span>}
    </a>
  );
}

function Counter({ i, n, className = "" }: { i: number; n: number; className?: string }) {
  return <span className={`bc-count ${className}`}><span>[</span><span>{pad(i)}/{pad(n)}</span><span>]</span></span>;
}

function Projects() {
  const [i, setI] = useState(0);
  const n = PROJECTS.length;
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  useEffect(() => {
    const t = track.current!;
    const place = () => {
      const c = t.children[i] as HTMLElement | undefined;
      if (!c) return;
      const max = t.scrollWidth - (t.parentElement!.clientWidth);
      setX(-Math.min(c.offsetLeft, Math.max(0, max)));
    };
    place(); addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [i]);
  // swipe on touch
  const x0 = useRef<number | null>(null);
  return (
    <section className="bc-proj" id="projects">
      <div className="bc-proj-bg" aria-hidden="true">
        {PROJECTS.map((_, k) => <img key={k} src={`/benchcut/proj-${k + 1}-bg.jpg`} alt="" className={k === i ? "is-on" : ""} width={640} height={360} />)}
      </div>
      <div className="bc-wrap bc-proj-in">
        <div className="bc-proj-head">
          <h2 className="bc-h64 is-light" data-hw>Our work</h2>
          <div className="bc-proj-ctl">
            <Counter i={i + 1} n={n} className="is-light" />
            <Btn label="See all" href="#projects" />
            <button type="button" className="bc-sq" aria-label="Previous project" disabled={i === 0} onClick={() => setI((v) => Math.max(0, v - 1))}><span><Arrow left className="a1" /><Arrow left className="a2" /></span></button>
            <button type="button" className="bc-sq" aria-label="Next project" disabled={i === n - 1} onClick={() => setI((v) => Math.min(n - 1, v + 1))}><span><Arrow className="a1" /><Arrow className="a2" /></span></button>
          </div>
        </div>
        <div className="bc-proj-vp"
          onPointerDown={(e) => { x0.current = e.clientX; }}
          onPointerUp={(e) => { if (x0.current === null) return; const d = e.clientX - x0.current; x0.current = null; if (Math.abs(d) > 50) setI((v) => Math.min(n - 1, Math.max(0, v + (d < 0 ? 1 : -1)))); }}>
          <div className="bc-proj-track" ref={track} style={{ transform: `translate3d(${x}px,0,0)` }}>
            {PROJECTS.map((p, k) => (
              <article key={p.title} className={`bc-card ${k === i ? "is-active" : ""}`}>
                <div className="bc-card-img">
                  <img src={`/benchcut/proj-${k + 1}.jpg`} alt={`${p.title} (sample project, stock photo)`} width={800} height={780} loading="lazy" draggable={false} />
                  <span className="bc-card-cat">{p.cat}</span>
                </div>
                <div className="bc-card-body">
                  <div className="bc-card-meta"><span><Pin />{p.place}</span><span><Person />{p.client}</span></div>
                  <h3>{p.title}</h3>
                  <div className="bc-tags">
                    {p.tags.slice(0, 2).map((t) => <span key={t} className="bc-tag">{t}</span>)}
                    {p.tags.length > 2 && <span className="bc-tag">+{p.tags.length - 2}</span>}
                  </div>
                  <p>{p.d}</p>
                  <a href="#projects" className="bc-show"><span className="bc-show-l"><RollLabel text="Show project" step={step("Show project")} /></span><span className="bc-show-ar"><Arrow className="a1" /><Arrow className="a2" /></span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="bc-note is-light">Sample projects, places and clients</p>
      </div>
    </section>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const hd = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [menu, setMenu] = useState(false);
  const [reel, setReel] = useState(false);
  const [svc, setSvc] = useState(0);
  const [deckI, setDeckI] = useState(0);
  const [intro, setIntro] = useState(true);

  useEffect(() => {
    const el = root.current!, RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 992px)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    const q = new URLSearchParams(location.search);

    // Lenis as on the reference: lerp .1, wheelMultiplier .65
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.65 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    }

    // header: tan bar once past the hero, hides on scroll down (.7s after .3s), shows on scroll up
    const h = hd.current!;
    let last = scrollY, wiping = false;
    const onScroll = () => {
      const y = scrollY, hero = el.querySelector<HTMLElement>(".bc-hero")!;
      const solid = y > hero.offsetHeight - 90 || (!desk && y > 40);
      h.classList.toggle("is-solid", solid);
      if (y > last + 4 && y > 120) h.classList.add("is-up");
      else if (y < last - 4) h.classList.remove("is-up");
      h.classList.toggle("is-wipe", wiping && desk);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    // hero intro: loader once per tab (?intro=0 skips, ?intro=1 forces)
    const heroIn = () => {
      if (!alive) return;
      setIntro(false);
      if (RM) return;
      const tl = gsap.timeline();
      tl.fromTo(h.querySelector(".bc-hd-bar"), { yPercent: -160 }, { yPercent: 0, duration: 0.8, ease: "power1.inOut" }, 0)
        .fromTo(el.querySelector(".bc-hero-sub"), { autoAlpha: 0, y: "3em" }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power1.inOut" }, 0)
        .fromTo(el.querySelector(".bc-hero-reel"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 0.2);
      const w = el.querySelectorAll(".bc-hero-h .w");
      tl.fromTo(w, { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1, ease: "power2.out", stagger: 0.04 }, 0.8);
    };
    const seen = sessionStorage.getItem("benchcut-intro") === "1";
    const play = !RM && q.get("intro") !== "0" && (q.get("intro") === "1" || !seen);
    const ldEl = el.querySelector<HTMLElement>(".bc-loader")!;
    if (play) {
      sessionStorage.setItem("benchcut-intro", "1");
      lenis?.stop();
      const ld = outlineFillLoader(ldEl, { onReveal: () => { lenis?.start(); heroIn(); } });
      kills.push(ld.destroy);
    } else { ldEl.style.display = "none"; heroIn(); }

    if (!RM) {
      // heading words rise from 3em in masks (1s) when their top passes 80% (90% on phones)
      document.fonts.ready.then(() => {
        if (!alive) return;
        const splits: SplitText[] = [];
        el.querySelectorAll<HTMLElement>("[data-hw]").forEach((t) => {
          const s = SplitText.create(t, { type: "words", mask: "words" });
          splits.push(s);
          gsap.from(s.words, { y: "3em", duration: desk ? 1 : 0.8, ease: "power2.out", delay: t.dataset.hw ? +t.dataset.hw : 0, scrollTrigger: { trigger: t, start: desk ? "top 80%" : "top 90%", once: true } });
        });
        el.querySelectorAll<HTMLElement>("[data-sw]").forEach((t) => {
          gsap.from(t, { y: "3em", autoAlpha: 0, duration: 1, delay: 0.2, ease: "power2.out", scrollTrigger: { trigger: t, start: "top 85%", once: true } });
        });
        kills.push(() => splits.forEach((s) => s.revert()));
        ScrollTrigger.refresh();
      });

      kills.push(countUp(el, { duration: 2, ease: "power1.out", threshold: 0.3, stagger: 0.1, delayBy: "index" }));
    }

    if (desk && !RM) {
      kills.push(photoSketchWipe(el.querySelector<HTMLElement>(".bc-hero")!, { onChrome: (show) => { wiping = !show; h.classList.toggle("is-wipe", !show); } }));
      kills.push(thumbHandoff(el.querySelector<HTMLElement>(".bc-scope-stage")!.parentElement as HTMLElement, { move: 0.55, scrub: 0.8, onStep: setSvc }));
    }

    const deckEl = el.querySelector<HTMLElement>("[data-deck]");
    if (deckEl) { const d = offsetDeck(deckEl, { offset: desk ? 20 : 15, shrink: 0.065, onChange: setDeckI }); kills.push(d.destroy); }

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setReel(false); } };
    addEventListener("keydown", onKey); kills.push(() => removeEventListener("keydown", onKey));

    return () => {
      alive = false;
      kills.forEach((k) => k());
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => { if (menu || reel) lenisRef.current?.stop(); else lenisRef.current?.start(); }, [menu, reel]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault(); setMenu(false);
    const t = document.getElementById(id);
    if (!t) return;
    if (lenisRef.current) lenisRef.current.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={`bc ${intro ? "is-intro" : ""}`} ref={root}>
      <style>{charRollCss(".bc-btn:hover, .bc-nav a:hover, .bc-show:hover, .bc-ft a:hover", { dur: 0.3, ease: "cubic-bezier(.45,0,.55,1)", lh: 1.25 })}</style>

      {/* loader: outline wordmark fills, then the hero photo grows to full screen */}
      <div className="bc-loader" data-ofl aria-hidden="true">
        <div className="bc-ld-word" data-ofl-word>
          <Wordmark outline className="bc-ld-out" />
          <div className="bc-ld-fill" data-ofl-fill><Wordmark className="bc-ld-solid" /></div>
        </div>
        <div className="bc-ld-photo" data-ofl-photo><img data-ofl-img src="/benchcut/hero.jpg" alt="" /></div>
      </div>

      <header className={`bc-hd ${menu ? "is-menu" : ""}`} ref={hd}>
        <div className="bc-hd-bg" />
        <div className="bc-hd-bar">
          <a href="#top" className="bc-logo" aria-label="Benchcut home" onClick={(e) => go(e, "top")}><Wordmark /></a>
          <nav className="bc-nav" aria-label="Main">
            {NAV.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={(e) => go(e, l.toLowerCase())}><RollLabel text={l} step={step(l)} /></a>)}
          </nav>
          <Btn label="Careers" href="#careers" className="bc-hd-cta" />
          <button type="button" className="bc-burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><Burger open={menu} /></button>
        </div>
        <div className="bc-menu" aria-hidden={!menu}>
          {[...NAV, "Careers"].map((l, k) => <a key={l} href={`#${l.toLowerCase()}`} style={{ transitionDelay: menu ? `${0.15 + k * 0.05}s` : "0s" }} onClick={(e) => go(e, l.toLowerCase())} tabIndex={menu ? 0 : -1}>{l}</a>)}
        </div>
      </header>

      <main id="top">
        <section className="bc-hero" data-psw>
          <div className="bc-hero-frame" data-psw-frame>
            <img className="bc-hero-sketch" data-psw-sketch src="/benchcut/outline.jpg" alt="" width={2000} height={1250} />
            <div className="bc-hero-photo" data-psw-photo>
              <picture>
                <source media="(max-width: 991px)" srcSet="/benchcut/hero-m.jpg" />
                <img src="/benchcut/hero.jpg" alt="Excavator with its bucket down on a site yard (stock photo)" width={2000} height={1250} fetchPriority="high" />
              </picture>
            </div>
            <div className="bc-hero-text" data-psw-text>
              <h1 className="bc-hero-h" aria-label={HERO.title.join(" ")}>
                {HERO.title.map((ln, k) => <span key={k} className="ln" aria-hidden="true">{ln.split(" ").map((w, j) => <span key={j} className="m"><span className="w">{w}</span></span>)}</span>)}
              </h1>
              <p className="bc-hero-sub">{HERO.sub}</p>
            </div>
            <button type="button" className="bc-hero-reel" data-psw-fade onClick={() => setReel(true)} aria-label="Open the site reel still">
              <img src="/benchcut/reel.jpg" alt="" width={400} height={225} /><span><Play /></span>
            </button>
          </div>
        </section>

        <section className="bc-about bc-wrap" id="about">
          <h2 className="bc-h64" data-hw>{ABOUT.title.map((l, k) => <span key={k} className="bl">{l}</span>)}</h2>
          <div className="bc-about-r">
            <p className="bc-t20" data-sw>{ABOUT.text}</p>
            <hr />
            <img src="/benchcut/crew.jpg" alt="Excavator operator in the cab (stock photo)" width={800} height={1060} loading="lazy" />
          </div>
        </section>

        <section className="bc-trust">
          <h3 className="bc-h16">{TRUSTED}</h3>
          <div className="bc-marq" aria-label="Sample client marks">
            {[0, 1].map((r) => <div key={r} className="bc-marq-l" aria-hidden={r === 1}>{MARKS.map((m, k) => <ClientMark key={m} i={k} name={m} />)}</div>)}
          </div>
          <p className="bc-note">Invented sample marks</p>
          <div className="bc-wrap"><hr /></div>
        </section>

        <section className="bc-allin" id="services">
          <img className="bc-allin-bg" src="/benchcut/allin.jpg" alt="" width={2000} height={1300} loading="lazy" />
          <div className="bc-wrap bc-allin-in">
            <div className="bc-allin-text">
              <h2 className="bc-h56 is-light" data-hw>{ALLIN.title}</h2>
              <p className="bc-t20 is-light" data-sw>{ALLIN.sub}</p>
            </div>
            <div className="bc-drops">
              {ALLIN.tabs.map((t) => (
                <div key={t.t} className="bc-drop" tabIndex={0} onClick={(e) => (e.currentTarget as HTMLElement).classList.toggle("is-open")}>
                  <div className="bc-drop-h"><h4>{t.t}</h4><Chevron /></div>
                  <div className="bc-drop-b"><div><p>{t.d}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bc-scope">
          <div className="bc-wrap"><h2 className="bc-h78 bc-center" data-hw>{SCOPE.title.map((l, k) => <span key={k} className="bl">{l}</span>)}</h2><hr /></div>
          <div className="bc-scope-pin" style={{ ["--n" as string]: SCOPE.items.length }}>
            <div className="bc-scope-stage" data-th-stage>
              <i data-th-slot="prev" className="bc-slot is-prev" /><i data-th-slot="big" className="bc-slot is-big" /><i data-th-slot="next" className="bc-slot is-next" />
              {SCOPE.items.map((s, k) => (
                <figure key={s.t} className="bc-scope-img" data-th-img><img src={s.img} alt={s.alt} width={900} height={1380} loading="lazy" /></figure>
              ))}
              <div className="bc-scope-col">
                <div className="bc-scope-texts">
                  {SCOPE.items.map((s, k) => (
                    <div key={s.t} className="bc-scope-t" data-th-text>
                      <img className="bc-scope-mimg" src={s.img} alt={s.alt} width={900} height={1380} loading="lazy" />
                      <Counter i={k + 1} n={SCOPE.items.length} />
                      <h3 className="bc-h40">{s.t}</h3>
                      <p className="bc-t20">{s.d}</p>
                      {k === SCOPE.items.length - 1 && <Btn label="Learn more" href="#services" className="bc-scope-m-btn" />}
                    </div>
                  ))}
                </div>
                <Btn label="Learn more" href="#services" className={`bc-scope-btn ${svc === SCOPE.items.length - 1 ? "is-on" : ""}`} />
              </div>
            </div>
          </div>
        </section>

        <section className="bc-stats bc-wrap" id="contact">
          <div className="bc-stats-l">
            <div className="bc-stats-a"><h2 className="bc-h64" data-hw>{STATS.a}</h2><span className="bc-line" /></div>
            <img src="/benchcut/aerial.jpg" alt="Aerial view of a mine and earthworks site (stock photo)" width={1800} height={980} loading="lazy" />
            <div className="bc-nums">
              {STATS.items.map((s) => (
                <div key={s.label}>
                  <div className="bc-num"><span data-count={s.n} data-suf={s.suf ?? ""} data-sep={s.sep ? "0" : undefined}>{s.sep ? s.n : s.n.toLocaleString("en-US")}{s.suf}</span></div>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
            <p className="bc-note">Sample figures</p>
          </div>
          <div className="bc-stats-r">
            <h2 className="bc-h64" data-hw>{STATS.b.map((l, k) => <span key={k} className="bl">{l}</span>)}</h2>
            <div className="bc-stats-foot"><p className="bc-t20" data-sw>{STATS.text}</p><Btn label="Meet the crew" href="#careers" /></div>
          </div>
        </section>

        <Projects />

        <section className="bc-quotes">
          <h2 className="bc-h64 bc-center" data-hw>{QUOTES_TITLE.map((l, k) => <span key={k} className="bl">{l}</span>)}</h2>
          <div className="bc-q-wrap">
            {[0, 1, 2].map((r) => (
              <div key={r} className="bc-q-list" aria-hidden={r > 0}>
                {QUOTES.map((q) => (
                  <figure key={q.n} className="bc-q">
                    <span className="bc-q-tag">Sample review</span>
                    <blockquote className="bc-t20">&ldquo;{q.q}&rdquo;</blockquote>
                    <figcaption><b>{q.n}</b><span>{q.r}</span></figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="bc-careers bc-wrap" id="careers">
          <div className="bc-careers-l">
            <h2 className="bc-h56" data-hw>{CAREERS.title.map((l, k) => <span key={k} className="bl">{l}</span>)}</h2>
            <p className="bc-t20" data-sw>{CAREERS.text}</p>
            <Btn label="Careers" href="#careers" />
          </div>
          <div className="bc-deck" data-deck>
            {[1, 2, 3].map((k) => (
              <div key={k} className="bc-deck-card" data-deck-card>
                <img src={`/benchcut/career-${k}.jpg`} alt="Machine operator on site (stock photo, sample crew story)" width={780} height={1300} loading="lazy" draggable={false} />
                <span className="bc-deck-veil" />
                <span className="bc-deck-play" aria-hidden="true"><Play /></span>
                <Counter i={k} n={3} className="is-light bc-deck-count" />
                <span className="bc-deck-tag">Sample crew story still</span>
              </div>
            ))}
            <span className="bc-sr" aria-live="polite">Story {deckI + 1} of 3</span>
          </div>
        </section>

        <section className="bc-cta">
          <picture>
            <source media="(max-width: 991px)" srcSet="/benchcut/cta-m.jpg" />
            <img src="/benchcut/cta.jpg" alt="A row of new excavators in a yard (stock photo)" width={2000} height={1250} loading="lazy" />
          </picture>
          <div className="bc-cta-in">
            <h2 className="bc-h64 is-light bc-center" data-hw><span className="bl">{CTA.a}</span><span className="bl bc-outline">{CTA.b}</span></h2>
            <p className="bc-t20 is-light" data-sw>{CTA.text}</p>
            <div className="bc-cta-btns"><Btn label="Request a bid" href="#contact" /><Btn label="Join our crew" href="#careers" tone="ink" /></div>
          </div>
        </section>
      </main>

      <footer className="bc-ft">
        <div className="bc-ft-in">
          <div className="bc-ft-cols">
            {FOOTER.cols.map((c, k) => (
              <nav key={c.h} className="bc-ft-col" aria-label={c.h}>
                <h3 className="bc-label">[{pad(k + 1)}] {c.h}</h3>
                {c.l.map((l) => <a key={l} href="#top"><RollLabel text={l} step={step(l)} /></a>)}
              </nav>
            ))}
            <div className="bc-ft-col is-contact">
              <h3 className="bc-label">[04] {FOOTER.contact.h}</h3>
              {FOOTER.contact.l.map((l) => <a key={l} href="#contact"><RollLabel text={l} step={step(l)} /></a>)}
              {FOOTER.contact.offices.map((o) => (
                <div key={o[0]} className="bc-ft-office"><h4 className="bc-label is-s">{o[0]}</h4><p>{o[1]}<br />{o[2]}</p></div>
              ))}
            </div>
            <div className="bc-ft-social">{[0, 1, 2].map((k) => <a key={k} href="#top" aria-label="Social profile (sample)"><Social k={k} /></a>)}</div>
          </div>
          <div className="bc-ft-team">
            <h3 className="bc-h16">Our valued crew</h3>
            <div className="bc-ft-team-row">
              <div className="bc-faces" aria-label="Sample crew initials">
                {FOOTER.team.map((t, k) => <span key={t} className="bc-face" style={{ ["--h" as string]: (k * 47) % 360 }}>{t}</span>)}
              </div>
              <Btn label="Meet the crew" href="#careers" tone="line" />
            </div>
          </div>
          <Wordmark className="bc-ft-word" fit />
          <hr />
          <div className="bc-ft-bar">
            <p>{FOOTER.legal}</p>
            <a href="#top">Privacy policy</a>
            <a href="https://www.metriccivil.ca" target="_blank" rel="noopener noreferrer">Design after metriccivil.ca</a>
            <div className="bc-ft-assoc">{[0, 1, 2, 3, 4].map((k) => <Assoc key={k} i={k} />)}</div>
          </div>
          <p className="bc-ft-note">Benchcut is a fictional contractor in an invented valley. This page is a design replica made for the Motion Library after metriccivil.ca: the projects, people, figures, reviews and marks are samples, and the photos are Unsplash stock.</p>
        </div>
      </footer>

      <div className={`bc-pop ${reel ? "is-open" : ""}`} aria-hidden={!reel} onClick={() => setReel(false)}>
        <div className="bc-pop-box" onClick={(e) => e.stopPropagation()}>
          <img src="/benchcut/reel-lg.jpg" alt="Two excavators working a site at night (stock photo)" width={1600} height={900} loading="lazy" />
          <span className="bc-pop-tag">Sample reel still</span>
        </div>
        <button type="button" className="bc-pop-x" aria-label="Close" onClick={() => setReel(false)} tabIndex={reel ? 0 : -1}><Close /></button>
      </div>
    </div>
  );
}
