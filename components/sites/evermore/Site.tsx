"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, STEPS, CONDITIONS_A, CONDITIONS_B, PANELS, TABS, HOW, FAQ, FINAL } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Mark() {
  return (
    <span className="ev-mark" aria-label="Evermore">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" /><path d="M7 12.5c2.2 0 2.6-5 5-5s2.8 9 5 9" fill="none" stroke="var(--cream)" strokeWidth="1.8" strokeLinecap="round" /></svg>
      Evermore
    </span>
  );
}

// small CSS/SVG mock UIs for the step cards
function MockRange() {
  return (
    <div className="ev-mock ev-mock--range" aria-hidden="true">
      <div className="ev-mock__row"><span>Vitamin D</span><b>42 ng/mL</b></div>
      <div className="ev-range"><i className="ev-range__lo" /><i className="ev-range__ok" /><i className="ev-range__hi" /><em className="ev-range__dot" /></div>
      <div className="ev-mock__row ev-mock__row--sm"><span>Low</span><span>In range</span><span>High</span></div>
    </div>
  );
}
function MockList() {
  return (
    <div className="ev-mock" aria-hidden="true">
      {["Heart", "Thyroid", "Metabolic", "Nutrients"].map((k, i) => (<div key={k} className="ev-mock__row"><span>{k}</span><b className={i === 2 ? "is-warn" : ""}>{i === 2 ? "1 to review" : "In range"}</b></div>))}
    </div>
  );
}
function MockPlan() {
  return (
    <div className="ev-mock" aria-hidden="true">
      {[["Foods", "Add oily fish twice a week"], ["Supplements", "Vitamin D, 2,000 IU"], ["Daily habits", "Walk 20 minutes after dinner"]].map(([a, b]) => (<div key={a} className="ev-mock__task"><i /><span><b>{a}</b>{b}</span></div>))}
    </div>
  );
}
function Chart() {
  // a range chart whose dots climb into the healthy band as it scrolls in
  const pts = [[8, 78], [26, 70], [44, 64], [62, 52], [80, 44], [96, 40]];
  return (
    <div className="ev-chart" aria-hidden="true">
      <div className="ev-chart__band" />
      <svg viewBox="0 0 104 100" preserveAspectRatio="none">
        <polyline className="ev-chart__line" points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="currentColor" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      </svg>
      {pts.map(([x, y], i) => <i key={i} className="ev-chart__dot" style={{ left: `${(x / 104) * 100}%`, top: `${y}%` }} />)}
      <p>hs-CRP · last 3 years</p>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const [how, setHow] = useState(0);
  const [cookie, setCookie] = useState(true);
  const [panel, setPanel] = useState<number | null>(null);

  // tabs auto-advance unless the visitor picked one
  const picked = useRef(false);
  useEffect(() => {
    if (picked.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setTab((v) => (v + 1) % TABS.length), 6000);
    return () => clearTimeout(t);
  }, [tab]);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }

    const ctx = gsap.context(() => {
      // sticky "how it works": the step nearest the middle drives the photo
      gsap.utils.toArray<HTMLElement>(".ev-how__step").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => { if (s.isActive) setHow(i); } });
      });
      if (RM) return;
      gsap.from(".ev-hero h1 .ev-ln > span", { yPercent: 110, duration: 1.3, stagger: 0.1, ease: "expo.out", delay: 0.2 });
      gsap.from(".ev-hero__l > :not(h1), .ev-stats > div", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.07, ease: "power3.out", delay: 0.6 });
      gsap.fromTo(".ev-hero__img", { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      gsap.to(".ev-hero__img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".ev-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".ev-h2").forEach((h) => {
        gsap.from(h, { y: 40, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 85%" } });
      });
      ScrollTrigger.batch(".ev-step, .ev-panel, .ev-q", { start: "top 90%", onEnter: (b) => gsap.from(b, { y: 50, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }) });
      // marquees drift with scroll as well as on their own
      gsap.utils.toArray<HTMLElement>(".ev-marq__row").forEach((row, i) => {
        gsap.to(row, { xPercent: i ? 20 : -20, ease: "none", scrollTrigger: { trigger: ".ev-early", start: "top bottom", end: "bottom top", scrub: true } });
      });
      // chart dots climb into the band
      gsap.from(".ev-chart__dot", { top: "92%", duration: 1.2, stagger: 0.08, ease: "back.out(1.4)", scrollTrigger: { trigger: ".ev-chart", start: "top 75%" } });
      gsap.from(".ev-chart__line", { strokeDasharray: 200, strokeDashoffset: 200, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: ".ev-chart", start: "top 75%" } });
      gsap.utils.toArray<HTMLElement>(".ev-final__ph").forEach((el, i) => {
        gsap.fromTo(el, { y: 80 + i * 40, rotate: [-6, 4, -3][i] }, { y: -40 - i * 30, rotate: [-2, 1, -1][i], ease: "none", scrollTrigger: { trigger: ".ev-final", start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    kills.push(() => ctx.revert());

    // nav: solid once past the top
    const nav = R.querySelector<HTMLElement>(".ev-nav")!;
    const onScroll = () => nav.classList.toggle("is-solid", scrollY > innerHeight * 0.75);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; e.preventDefault();
      const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.4, offset: -70 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="evermore" ref={root}>
      <p className="ev-promo">Membership now open in 30 states · <a href="#start">Start testing</a> <span>→</span></p>
      <header className="ev-nav">
        <a href="#top"><Mark /></a>
        <nav><a href="#how">How it works</a><a href="#tested">What&apos;s tested</a><a href="#next">Your plan</a><a href="#faq">FAQs</a></nav>
        <div className="ev-nav__r"><a href="#top">Log in</a><a href="#start" className="ev-btn ev-btn--or">Start testing</a></div>
      </header>

      <main id="top">
        <section className="ev-hero">
          <img className="ev-hero__img" src={U(HERO, 2400)} alt="A woman smiling outdoors in soft evening light" />
          <div className="ev-hero__shade" />
          <div className="ev-hero__l">
            <span className="ev-badge">HSA / FSA eligible</span>
            <h1><span className="ev-ln"><span>Your body,</span></span><span className="ev-ln"><span><em>checked.</em></span></span></h1>
            <p>Test for early signs of hundreds of conditions with 100+ lab tests a year, read by clinicians and turned into a plan you can follow.</p>
            <div className="ev-hero__btns"><a href="#start" className="ev-btn ev-btn--or">Start testing</a><a href="#how" className="ev-btn ev-btn--glass">How it works</a></div>
          </div>
          <div className="ev-stats">
            <div><b>100+ lab tests</b><span>Tested twice a year</span></div>
            <div><b>Whole body</b><span>Heart to hormones</span></div>
            <div><b>$499 a year</b><span>About $1.37 a day</span></div>
          </div>
        </section>

        <section className="ev-easy" id="how">
          <h2 className="ev-h2">Testing is <em>easy</em></h2>
          <div className="ev-steps">
            {STEPS.map((s, i) => (
              <article key={s.n} className="ev-step">
                <small>{s.n}</small><h3>{s.t}</h3><p>{s.d}</p>
                {i === 0 ? <MockList /> : i === 1 ? <MockRange /> : <MockPlan />}
              </article>
            ))}
          </div>
          <div className="ev-center"><a href="#start" className="ev-btn ev-btn--or">Start testing</a><a href="#how-steps" className="ev-btn ev-btn--line">See how it works</a></div>
        </section>

        <section className="ev-early">
          <h2 className="ev-h2">Spot early signs of <em>hundreds of conditions</em></h2>
          <ul className="ev-chips"><li>✓ Know your baseline</li><li>✓ Track change over time</li><li>✓ Catch shifts early</li></ul>
          <div className="ev-marq">
            <div className="ev-marq__row"><div className="ev-marq__in">{[...CONDITIONS_A, ...CONDITIONS_A].map((c, i) => <span key={i}>{c}</span>)}</div></div>
            <div className="ev-marq__row ev-marq__row--b"><div className="ev-marq__in">{[...CONDITIONS_B, ...CONDITIONS_B].map((c, i) => <span key={i}>{c}</span>)}</div></div>
            <Chart />
          </div>
        </section>

        <section className="ev-tested" id="tested">
          <h2 className="ev-h2">Lab tests <em>chosen by doctors</em></h2>
          <div className="ev-panels">
            {PANELS.map((p, i) => (
              <button key={p.k} className={`ev-panel${panel === i ? " is-open" : ""}`} onClick={() => setPanel(panel === i ? null : i)} aria-expanded={panel === i}>
                <h3>{p.k}</h3>
                <ul>{p.m.map((m) => <li key={m}>{m}</li>)}</ul>
                <span className="ev-panel__more">{panel === i ? "Fewer" : "+ more markers"}</span>
              </button>
            ))}
            <div className="ev-panel ev-panel--cta"><h3><em>+More</em></h3><p><em>All-in-one lab testing</em></p><a href="#start" className="ev-btn ev-btn--line">See all tests</a></div>
          </div>
        </section>

        <section className="ev-next" id="next">
          <h2 className="ev-h2">Know what to do <em>next</em></h2>
          <p className="ev-sub">Your results are the starting point. Get clear notes from a clinician, a plan built for you and support whenever you need it.</p>
          <div className="ev-tabs">
            <div className="ev-tabs__l" role="tablist">
              {TABS.map((t, i) => (
                <button key={t.k} role="tab" aria-selected={tab === i} className={tab === i ? "is-on" : ""} onClick={() => { picked.current = true; setTab(i); }}>
                  {t.k}{tab === i && !picked.current && <i className="ev-tabs__bar" />}
                </button>
              ))}
            </div>
            <div className="ev-tabs__img">
              {TABS.map((t, i) => <img key={t.k} src={U(t.img, 1000)} alt="" className={tab === i ? "is-on" : ""} loading="lazy" />)}
              <div className="ev-tabs__card" key={tab}>
                <p>{TABS[tab].t}</p>
                {TABS[tab].rows.map(([a]) => <span key={a}><i />{a}</span>)}
              </div>
            </div>
            <div className="ev-tabs__r" key={`r${tab}`}>
              <h3>{TABS[tab].t}</h3>
              {TABS[tab].rows.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}
            </div>
          </div>
        </section>

        <section className="ev-how" id="how-steps">
          <div className="ev-how__sticky">
            {HOW.map((h, i) => <img key={h.n} src={U(h.img, 1000)} alt="" className={how === i ? "is-on" : ""} loading="lazy" />)}
            <span className="ev-how__n">{HOW[how].n} / {HOW.length}</span>
          </div>
          <div className="ev-how__list">
            <h2 className="ev-h2">How it <em>works</em></h2>
            {HOW.map((h, i) => (
              <div key={h.n} className={`ev-how__step${how === i ? " is-on" : ""}`}>
                <small>Step {h.n}</small><h3>{h.t}</h3><p>{h.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ev-faq" id="faq">
          <h2 className="ev-h2">Questions, <em>answered</em></h2>
          <div>
            {FAQ.map(([q, a], i) => (
              <div key={q} className={`ev-q${faq === i ? " is-open" : ""}`}>
                <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>{q}<i>+</i></button>
                <div className="ev-q__a"><p>{a}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="ev-final" id="start">
          {FINAL.map((id, i) => <img key={id} className={`ev-final__ph ev-final__ph--${i}`} src={U(id, 700)} alt="" loading="lazy" />)}
          <div className="ev-final__c">
            <h2>Your health deserves <em>more than a guess</em></h2>
            <p>Two full panels a year, clinician notes and a plan, for $499 a year.</p>
            <a href="#top" className="ev-btn ev-btn--or">Start testing</a>
          </div>
        </section>
      </main>

      <footer className="ev-foot">
        <Mark />
        <div><b>Membership</b><a href="#how">How it works</a><a href="#tested">What&apos;s tested</a><a href="#faq">FAQs</a></div>
        <div><b>Company</b><a href="#top">About</a><a href="#top">Careers</a><a href="#top">Press</a></div>
        <p>© 2026 Evermore Health. A fictional brand built for the Motion Library. Not medical advice. Photos: Unsplash.</p>
      </footer>

      {cookie && (
        <div className="ev-cookie" role="dialog" aria-label="Privacy choices">
          <b>Your privacy choices</b>
          <p>We use only essential cookies on this demo. Nothing is tracked.</p>
          <button className="ev-btn ev-btn--or" onClick={() => setCookie(false)}>Understood</button>
        </div>
      )}
    </div>
  );
}
