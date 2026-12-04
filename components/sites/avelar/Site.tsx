"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { dragMarquee } from "@/lib/patterns/drag-marquee";
import { orbitPhotos } from "@/lib/patterns/orbit-photos";
import { depthField } from "@/lib/patterns/depth-field";
import { U, HERO, PACKS, VINTAGE, OBJECTS, CENTRE, STEPS, PORTRAITS_A, PORTRAITS_B, CULTURE, QUIZ, RESULTS, JOURNAL, ISLAND, JOURNEY, SUSTAIN } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Mark({ small = false }) {
  return (
    <svg viewBox="0 0 60 52" className={small ? "av-mark av-mark--s" : "av-mark"} aria-label="Avelar">
      <path d="M30 2 L58 50 H2 Z" fill="#d81f2a" />
      <path d="M30 16 L44 40 H16 Z" fill="none" stroke="#fff" strokeWidth="2.4" />
      {!small && <text x="30" y="47" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#fff" fontFamily="var(--av-caps)" letterSpacing=".5">AVELAR</text>}
    </svg>
  );
}

function Pack({ name, c, a, tilt = 0 }: { name: string; c: string; a: string; tilt?: number }) {
  return (
    <div className="av-pack" style={{ "--c": c, "--a": a, transform: tilt ? `rotate(${tilt}deg)` : undefined } as React.CSSProperties}>
      <span className="av-pack__crimp" />
      <Mark small />
      <b>{name}</b>
      <span className="av-pack__band" />
      <small>250 g · grão</small>
    </div>
  );
}

function Pill({ label, href = "#", light = false, accent = false }: { label: string; href?: string; light?: boolean; accent?: boolean }) {
  return (
    <a href={href} className={`av-pill${light ? " av-pill--light" : ""}${accent ? " av-pill--accent" : ""}`}>
      <span className="av-pill__t">{label}</span>
      <span className="av-pill__a" aria-hidden="true">→</span>
    </a>
  );
}

function Icon({ k }: { k: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const };
  if (k === "Origins") return <svg viewBox="0 0 48 48"><path {...s} d="M24 44 V18" /><path {...s} d="M24 26 C14 24 10 16 12 8 C20 10 24 16 24 26 Z" /><path {...s} d="M24 32 C32 30 38 24 37 16 C30 17 25 22 24 32 Z" /><circle {...s} cx="24" cy="14" r="2.5" /></svg>;
  if (k === "Roast") return <svg viewBox="0 0 48 48"><ellipse {...s} cx="24" cy="30" rx="11" ry="14" transform="rotate(-25 24 30)" /><path {...s} d="M19 20 C25 26 21 34 28 40" /><path {...s} d="M17 4 C15 8 19 9 17 13 M24 2 C22 6 26 7 24 11 M31 4 C29 8 33 9 31 13" /></svg>;
  if (k === "Blend") return <svg viewBox="0 0 48 48"><ellipse {...s} cx="16" cy="20" rx="7" ry="9" transform="rotate(-20 16 20)" /><ellipse {...s} cx="32" cy="18" rx="7" ry="9" transform="rotate(20 32 18)" /><ellipse {...s} cx="24" cy="34" rx="7" ry="9" /><path {...s} d="M13 14 C17 18 14 23 18 27 M29 12 C33 16 30 21 34 24 M22 27 C26 31 22 37 26 41" /></svg>;
  return <svg viewBox="0 0 48 48"><path {...s} d="M8 22 H36 V30 C36 37 30 42 22 42 C14 42 8 37 8 30 Z" /><path {...s} d="M36 25 C42 25 42 33 36 33" /><path {...s} d="M4 44 H40" /><path {...s} d="M17 6 C15 10 19 11 17 15 M24 4 C22 8 26 9 24 13" /></svg>;
}

function LineArt() {
  // an original symmetric line drawing: sun, cups, leaves and a figure, drawn from primitives
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6 };
  const leaf = (x: number, y: number, r: number, k: string) => <ellipse key={k} {...s} cx={x} cy={y} rx="9" ry="20" transform={`rotate(${r} ${x} ${y})`} />;
  const side = (m: 1 | -1) => {
    const cx = (x: number) => 500 + m * x;
    const els: React.ReactElement[] = [];
    for (let i = 0; i < 7; i++) els.push(leaf(cx(420), 120 + i * 62, m * (i % 2 ? 35 : -35), `l${m}${i}`));
    els.push(<path key={`stem${m}`} {...s} d={`M${cx(420)} 90 V560`} />);
    els.push(<circle key={`sun${m}`} {...s} cx={cx(300)} cy={230} r="44" />);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; els.push(<line key={`r${m}${i}`} {...s} x1={cx(300) + Math.cos(a) * 52} y1={230 + Math.sin(a) * 52} x2={cx(300) + Math.cos(a) * 66} y2={230 + Math.sin(a) * 66} />); }
    els.push(<path key={`cup${m}`} {...s} d={`M${cx(250)} 380 h${m * 80} v30 a40 40 0 0 1 ${-m * 80} 0 Z`} />);
    els.push(<path key={`arch${m}`} {...s} d={`M${cx(190)} 560 V330 a${110} ${110} 0 0 ${m > 0 ? 1 : 0} ${m * 220} 0 V560`} />);
    return els;
  };
  return (
    <svg viewBox="0 0 1000 600" className="av-lineart" aria-hidden="true">
      {side(1)}{side(-1)}
      <circle {...s} cx="500" cy="120" r="60" /><circle {...s} cx="500" cy="120" r="40" />
      <path {...s} d="M440 560 C440 430 560 430 560 560" /><path {...s} d="M470 470 h60 v-40 a30 30 0 0 0 -60 0 Z" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} {...s} d={`M${430 + i * 35} 600 q17 -30 34 0`} />)}
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [step, setStep] = useState(0);
  const [quiz, setQuiz] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [menu, setMenu] = useState(false);

  // hero autoplay
  useEffect(() => {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (RM) return;
    const t = setTimeout(() => setSlide((s) => (s + 1) % HERO.length), 7000);
    return () => clearTimeout(t);
  }, [slide]);

  useEffect(() => {
    const R = root.current!;
    const $ = (s: string) => R.querySelector<HTMLElement>(s)!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.2 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    (window as unknown as { __avLenis?: Lenis | null }).__avLenis = lenis;

    kills.push(dragMarquee($(".av-tiles__track"), { speed: 38, pauseOnHover: true }));
    kills.push(orbitPhotos($(".av-orbit"), { rings: [0.25, 0.42], squash: 0.62, speed: 0.035, lineColor: "#f3dcc3" }));
    kills.push(depthField($(".av-quiz"), { range: 220, lean: 22 }));

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".av-hero__title, .av-hero .av-pill, .av-hero__cards > *", { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.08, ease: "power3.out", delay: 0.2 });
      gsap.from(".av-nav", { y: -30, autoAlpha: 0, duration: 1, ease: "power3.out" });
      // caps headings: lines rise
      gsap.utils.toArray<HTMLElement>(".av-caps").forEach((h) => {
        gsap.from(h.querySelectorAll(".av-line"), { yPercent: 100, autoAlpha: 0, duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 85%" } });
      });
      // portrait strips slide opposite ways with scroll
      gsap.fromTo(".av-strip--a", { x: 0 }, { x: () => -innerWidth * 0.35, ease: "none", scrollTrigger: { trigger: ".av-mag", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".av-strip--b", { x: () => -innerWidth * 0.35 }, { x: 0, ease: "none", scrollTrigger: { trigger: ".av-mag", start: "top bottom", end: "bottom top", scrub: true } });
      // journey photo drifts
      gsap.fromTo(".av-journey__bg", { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".av-journey", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".av-island__bg", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".av-island", start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.from(".av-capsule", { y: 60, autoAlpha: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".av-journey", start: "top 60%" } });
      // sustainability drawing draws in
      const paths = gsap.utils.toArray<SVGGeometryElement>(".av-lineart *");
      paths.forEach((p) => { const L = p.getTotalLength?.() || 200; p.style.strokeDasharray = `${L}`; p.style.strokeDashoffset = `${L}`; });
      gsap.to(paths, { strokeDashoffset: 0, ease: "none", stagger: 0.004, scrollTrigger: { trigger: ".av-sus", start: "top 75%", end: "center 45%", scrub: true } });
      gsap.fromTo(".av-sus__ph--a", { y: 120, rotate: -10 }, { y: -80, rotate: -3, ease: "none", scrollTrigger: { trigger: ".av-sus", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".av-sus__ph--b", { y: 160, rotate: 8 }, { y: -120, rotate: 2, ease: "none", scrollTrigger: { trigger: ".av-sus", start: "top bottom", end: "bottom top", scrub: true } });
      ScrollTrigger.batch(".av-jcard, .av-cult__item", { start: "top 88%", onEnter: (b) => gsap.from(b, { y: 50, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power3.out", overwrite: true }) });
    }, R);
    kills.push(() => ctx.revert());

    // nav goes compact once past the hero
    const nav = $(".av-nav");
    const onScroll = () => nav.classList.toggle("is-solid", scrollY > innerHeight * 0.6);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; e.preventDefault(); setMenu(false);
      const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.5 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const l = (window as unknown as { __avLenis?: Lenis | null }).__avLenis;
    const on = quiz !== null || menu;
    document.documentElement.classList.toggle("av-locked", on);
    if (l) (on ? l.stop() : l.start());
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setQuiz(null); setMenu(false); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [quiz, menu]);

  const pick = (i: number) => { const a = [...answers, i]; setAnswers(a); setQuiz(a.length); };
  const result = RESULTS[(answers[0] ?? 0) % RESULTS.length];
  const pack = PACKS.find((p) => p.name === result) ?? PACKS[0];

  // packs for the floating quiz field: deterministic positions
  const field = Array.from({ length: 34 }, (_, i) => {
    const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
    let x = r(1) * 100, y = r(2) * 100;
    if (x > 30 && x < 70 && y > 34 && y < 62) x = x < 50 ? x - 22 : x + 22; // keep the middle clear
    const d = 0.2 + r(3) * 0.8;
    const q = (v: number) => Math.round(v * 100) / 100;
    return { x: q(x), y: q(y), d: q(d), p: PACKS[i % PACKS.length], tilt: Math.round((r(4) - 0.5) * 24) };
  });

  return (
    <div className="avelar" ref={root}>
      <header className="av-nav">
        <button className="av-round" aria-label="Open menu" onClick={() => setMenu(true)}><svg viewBox="0 0 24 12"><path d="M2 6 Q6 1 10 6 T18 6 T22 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
        <nav className="av-nav__bar">
          <a href="#history">Avelar Cafés <i>▾</i></a><a href="#journey">Coffee culture <i>▾</i></a><a href="#tiles">Products</a>
          <a href="#top" className="av-nav__mark"><Mark /></a>
          <a href="#culture">Business</a><a href="#sus">Sustainability</a><a href="#journal">Journal</a>
        </nav>
        <button className="av-round av-round--lang" aria-label="Language">◍ <span>EN</span></button>
      </header>

      <div className={`av-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        <button className="av-menu__x" onClick={() => setMenu(false)} aria-label="Close menu">×</button>
        {[["Our history", "#history"], ["The journey of coffee", "#journey"], ["Products", "#tiles"], ["A de Avelar", "#mag"], ["Coffee culture", "#culture"], ["Quiz", "#quiz"], ["Journal", "#journal"], ["Sustainability", "#sus"]].map(([t, h]) => (<a key={h} href={h} tabIndex={menu ? 0 : -1}>{t}</a>))}
      </div>

      <main id="top">
        <section className="av-hero">
          {HERO.map((h, i) => (<img key={h.id} className={`av-hero__bg${i === slide ? " is-on" : ""}`} src={U(h.id, 2200)} alt="" />))}
          <div className="av-hero__shade" />
          <div className="av-hero__left">
            <h1 className="av-hero__title" key={slide}>{HERO[slide].t.split(" ").map((w, i) => <span key={i}><span style={{ animationDelay: `${i * 0.06}s` }}>{w}</span>{" "}</span>)}</h1>
            <Pill label="About Avelar" href="#history" />
          </div>
          <div className="av-hero__cards">
            <a href="#tiles" className="av-hcard av-hcard--sm">Products <span>→</span></a>
            <div className="av-hcard-row">
              <a href="#island" className="av-hcard av-hcard--pack"><Pack {...PACKS[3]} /><span>The island roast</span></a>
              <a href="#culture" className="av-hcard av-hcard--img"><img src={U("1559056199-641a0ac8b55e", 500)} alt="" /><span>Avelar at home, from our roasting house</span><i>↗</i></a>
            </div>
            <a href="#history" className="av-hcard av-hcard--wide"><img src={U("1612183515105-8c737ba7585d", 300)} alt="" /><span><b>The history of Avelar</b>Almost seventy years of coffee, people and moments. Explore where it began.</span></a>
          </div>
          <div className="av-hero__tabs">
            {HERO.map((h, i) => (
              <button key={h.id} className={`av-tab${i === slide ? " is-on" : ""}`} onClick={() => setSlide(i)}>
                <img src={U(h.id, 200)} alt="" /><span><small>{h.n}</small>{h.t}</span><i className="av-tab__bar" />
              </button>
            ))}
          </div>
        </section>

        <section className="av-tiles" id="tiles" aria-label="Our coffees">
          <div className="av-tiles__track">
            {PACKS.map((p) => (<a key={p.name} href="#quiz" className="av-tile" style={{ background: p.c }}><Pack {...p} /></a>))}
          </div>
        </section>

        <section className="av-history" id="history">
          <h2 className="av-caps"><span className="av-line">Since 1958,</span><span className="av-line">coffee <small>that</small> wakes</span><span className="av-line">up stories</span></h2>
          <Pill label="History of Avelar" />
          <p className="av-history__p">Avelar Cafés began with one roaster and a bicycle in a small town in the Serra. Today it is part of millions of mornings, and it still tastes of where it started.</p>
          <div className="av-orbit">
            <figure className="av-orbit__centre"><img src={U(CENTRE, 600)} alt="An old family photograph" /></figure>
            {VINTAGE.map((v) => (<figure key={v.id} data-orbit data-ring={v.ring} data-angle={v.a} data-tilt={v.t} className="av-snap" style={{ width: v.w }}><img src={U(v.id, 400)} alt="" loading="lazy" /></figure>))}
            {OBJECTS.map((o) => (<figure key={o.id} data-orbit data-ring={o.ring} data-angle={o.a} data-tilt={o.t} className={`av-obj${o.round ? " is-round" : ""}`} style={{ width: o.w }}><img src={U(o.id, 300)} alt="" loading="lazy" /></figure>))}
            <span data-orbit data-ring="1" data-angle="62" className="av-chip">◆ 1971 &nbsp; First roasting house in Lisbon</span>
          </div>
        </section>

        <section className="av-journey" id="journey">
          <img className="av-journey__bg" src={U(JOURNEY, 2200)} alt="" />
          <div className="av-journey__shade" />
          <h2 className="av-caps av-caps--light"><span className="av-line"><small>The</small> journey <small>of</small> coffee</span></h2>
          <div className="av-capsules">
            {STEPS.map((s, i) => (
              <button key={s.k} className={`av-capsule${i === step ? " is-on" : ""}`} style={{ "--i": i } as React.CSSProperties} onMouseEnter={() => setStep(i)} onFocus={() => setStep(i)} onClick={() => setStep(i)}>
                <Icon k={s.k} /><span>{s.k}</span>
              </button>
            ))}
          </div>
          <p className="av-journey__p" key={step}>{STEPS[step].t}</p>
          <Pill label="The coffee cycle" />
        </section>

        <section className="av-mag" id="mag">
          <div className="av-strip av-strip--a">{[...PORTRAITS_A, ...PORTRAITS_A.slice(0, 4)].map((id, i) => <img key={i} src={U(id, 400)} alt="" loading="lazy" />)}</div>
          <div className="av-mag__mid">
            <h2 className="av-caps"><span className="av-line">A <small>de</small> Avelar</span></h2>
            <p>Coffee keeps people talking. A de Avelar is our magazine of interviews, features and memories from the people and places gathered around a cup.</p>
            <Pill label="A de Avelar" />
          </div>
          <div className="av-strip av-strip--b">{[...PORTRAITS_B, ...PORTRAITS_B.slice(0, 4)].map((id, i) => <img key={i} src={U(id, 400)} alt="" loading="lazy" />)}</div>
        </section>

        <div className="av-cream">
          <section className="av-cult" id="culture">
            <div className="av-cult__l">
              <h2>The Culture of Coffee</h2>
              <p>The rituals, habits and craft of coffee belong to the daily lives of millions. In our Roasting House and Barista School we share them, mixing science, emotion and preparation to keep the tradition alive.</p>
            </div>
            <div className="av-cult__r">
              {CULTURE.map((c) => (
                <article key={c.k} className="av-cult__item">
                  <div><h3>{c.k}</h3><Pill label="Explore" light /></div>
                  <figure><img src={U(c.img, 600)} alt="" loading="lazy" /><figcaption>{c.t}</figcaption></figure>
                </article>
              ))}
            </div>
          </section>

          <section className="av-quiz" id="quiz">
            {field.map((f, i) => (
              <div key={i} className="av-float" data-depth={f.d.toFixed(2)} style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${Math.round(44 + f.d * 66)}px`, zIndex: Math.round(f.d * 10) }}>
                <div><Pack {...f.p} tilt={f.tilt} /></div>
              </div>
            ))}
            <div className="av-quiz__c">
              <p>Avelar quiz</p>
              <h2>What is your coffee profile?</h2>
              <small>From intensity to balance, find the flavours that suit you best.</small>
              <button className="av-pill av-pill--light av-pill--yellow" onClick={() => { setAnswers([]); setQuiz(0); }}><span className="av-pill__t">Start quiz</span><span className="av-pill__a">→</span></button>
            </div>
          </section>

          <section className="av-journal" id="journal">
            <div className="av-journal__l"><h2>The Coffee Journal</h2><p>Stories of people, culture and places, through the lens of coffee.</p><Pill label="Explore" light /></div>
            {JOURNAL.map((j) => (
              <a key={j.t} href="#journal" className="av-jcard">
                <span className="av-jcard__img"><img src={U(j.img, 600)} alt="" loading="lazy" /></span>
                <h3>{j.t}</h3>
                <p><i>{j.tag}</i> — {j.d}</p>
              </a>
            ))}
          </section>
        </div>

        <section className="av-sus" id="sus">
          <LineArt />
          <img className="av-sus__ph av-sus__ph--a" src={U(SUSTAIN[0], 500)} alt="" loading="lazy" />
          <img className="av-sus__ph av-sus__ph--b" src={U(SUSTAIN[1], 500)} alt="" loading="lazy" />
          <div className="av-sus__c">
            <p>Sustainability</p>
            <h2 className="av-caps av-caps--green"><span className="av-line">Positive impact</span><span className="av-line"><small>from</small> the origin <small>to</small></span><span className="av-line"><small>the</small> cup</span></h2>
            <Pill label="Sustainability" accent />
          </div>
        </section>

        <section className="av-island" id="island">
          <img className="av-island__bg" src={U(ISLAND, 2200)} alt="" />
          <div className="av-island__c">
            <p>The island coffee</p>
            <h2 className="av-caps av-caps--light"><span className="av-line"><small>The</small> first</span><span className="av-line">island coffee</span></h2>
            <Pill label="The island coffee" />
          </div>
        </section>
      </main>

      <footer className="av-foot">
        <Mark />
        <div><h4>Avelar Cafés</h4><a href="#history">Our history</a><a href="#top">About Avelar</a><a href="#island">The island coffee</a></div>
        <div><h4>Coffee culture</h4><a href="#journey">Coffee cycle</a><a href="#culture">Barista School</a><a href="#culture">Roasting House</a></div>
        <div><h4>Products</h4><a href="#tiles">All coffees</a><a href="#sus">Sustainability</a><a href="#journal">Journal</a><a href="#quiz">Quiz</a></div>
        <div className="av-foot__c"><small>Email</small><a href="#top">hello@avelar.example</a><small>Customer support</small><span>+351 000 000 000</span></div>
        <p className="av-foot__fine">© 2026 Avelar Cafés. A fictional brand built for the Motion Library. Photos: Unsplash.</p>
      </footer>

      <div className={`av-modal${quiz !== null ? " is-on" : ""}`} role="dialog" aria-hidden={quiz === null}>
        <div className="av-modal__card">
          <button className="av-modal__x" onClick={() => setQuiz(null)} aria-label="Close quiz">×</button>
          {quiz !== null && quiz < QUIZ.length && (
            <>
              <p className="av-modal__step">Question {quiz + 1} of {QUIZ.length}</p>
              <h3>{QUIZ[quiz].q}</h3>
              <div className="av-modal__opts">{QUIZ[quiz].a.map((a, i) => <button key={a} onClick={() => pick(i)}>{a}</button>)}</div>
            </>
          )}
          {quiz !== null && quiz >= QUIZ.length && (
            <div className="av-modal__res">
              <Pack {...pack} />
              <div><p className="av-modal__step">Your profile</p><h3>{result}</h3><p>Full body, round and generous. Start here, then try its neighbours on the shelf.</p><button className="av-pill" onClick={() => { setAnswers([]); setQuiz(0); }}><span className="av-pill__t">Try again</span><span className="av-pill__a">↺</span></button></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
