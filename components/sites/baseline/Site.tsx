"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, CREDS, PROGRAMS, QUIZ, STEPS, REVIEWS, PRICES, POSTS, FAQ } from "./content";

gsap.registerPlugin(ScrollTrigger);

// Striped monogram: one B path stroked many times in a mask, alternating, so it reads as running-track lanes.
const B_PATH = "M70 900 V80 H230 C350 80 350 300 230 300 H70 M70 300 H250 C390 300 390 560 250 560 H170 C110 560 70 600 70 660 V700 C70 800 140 860 260 860 H2400";
function Lanes({ id, lanes = 6, w = 150, className = "" }: { id: string; lanes?: number; w?: number; className?: string }) {
  const widths = Array.from({ length: lanes * 2 }, (_, i) => w - (i * w) / (lanes * 2));
  return (
    <svg className={`bl-lanes ${className}`} viewBox="0 0 1600 960" preserveAspectRatio="xMinYMax slice" aria-hidden>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="2600" height="960">
          {widths.map((sw, i) => (
            <path key={i} d={B_PATH} pathLength={1} className="bl-lane" fill="none" stroke={i % 2 ? "black" : "white"} strokeWidth={sw} strokeLinejoin="round" />
          ))}
        </mask>
      </defs>
      <rect width="2600" height="960" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}

function Mark() {
  const id = "bl-mk" + useId().replace(/:/g, "");
  return (
    <svg className="bl-mark" viewBox="0 0 40 48" aria-label="Baseline">
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="48">
          {[11, 7.5, 4].map((w, i) => (
            <path key={i} d="M8 46 V4 H20 C29 4 29 22 20 22 H8 M8 22 H22 C32 22 32 42 22 42 H8" fill="none" stroke={i % 2 ? "black" : "white"} strokeWidth={w} />
          ))}
        </mask>
      </defs>
      <rect width="40" height="48" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}

function Bars() { return <span className="bl-bars"><i /><i /><i /></span>; }

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [rev, setRev] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const [kind, setKind] = useState(0);
  const [day, setDay] = useState(2);
  const [menu, setMenu] = useState(false);
  const [pill, setPill] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const st = ScrollTrigger.create({ start: () => innerHeight * 0.7, onToggle: (s) => { R.classList.toggle("is-past", s.isActive); setPill(s.isActive); } });

    const ctx = gsap.context(() => {
      if (RM) return;
      // lanes draw in, photo eases out of a zoom, headline lines rise
      gsap.fromTo(".bl-hero .bl-lane", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.6, ease: "power3.inOut", stagger: 0.03 });
      gsap.fromTo(".bl-hero-img", { scale: 1.15 }, { scale: 1, duration: 3, ease: "power2.out" });
      gsap.from(".bl-hero .bl-l > span", { yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out", delay: 0.5 });
      gsap.from(".bl-hero-sub, .bl-hero .bl-btn", { opacity: 0, y: 20, stagger: 0.1, duration: 0.8, delay: 1 });
      gsap.to(".bl-hero-img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".bl-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".bl-hero .bl-lanes", { xPercent: -8, ease: "none", scrollTrigger: { trigger: ".bl-hero", start: "top top", end: "bottom top", scrub: true } });

      gsap.utils.toArray<HTMLElement>(".bl-rise").forEach((el) => {
        gsap.from(el.querySelectorAll(".bl-l > span"), { yPercent: 110, duration: 0.9, stagger: 0.07, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".bl-fade").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });

      // credibility bars grow out from the left at different speeds
      gsap.utils.toArray<HTMLElement>(".bl-stack i").forEach((b, i) => {
        gsap.fromTo(b, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".bl-cred", start: `top ${80 - i * 8}%`, end: "center center", scrub: 1 } });
      });
      gsap.from(".bl-cred-col i", { scaleX: 0, transformOrigin: "left", stagger: 0.12, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".bl-cred-cols", start: "top 85%" } });

      // program photos arrive in horizontal bands
      gsap.utils.toArray<HTMLElement>(".bl-prog").forEach((row) => {
        const bands = row.querySelectorAll(".bl-band");
        gsap.fromTo(bands, { xPercent: (i) => (i % 2 ? 105 : -105) }, { xPercent: 0, duration: 1.1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: row, start: "top 75%" } });
        gsap.from(row.querySelector(".bl-prog-name"), { xPercent: -6, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 80%" } });
      });

      // process: the left progress bars follow the steps on the right
      const steps = gsap.utils.toArray<HTMLElement>(".bl-step");
      steps.forEach((s, i) => {
        gsap.fromTo(`.bl-prog-bar:nth-child(${i + 1}) i`, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: s, start: "top 70%", end: "bottom 50%", scrub: true } });
        gsap.from(s.querySelector(".bl-num"), { yPercent: 40, opacity: 0, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "top 40%", scrub: true } });
      });

      gsap.from(".bl-quote .bl-w", { opacity: 0.12, stagger: 0.04, ease: "none", scrollTrigger: { trigger: ".bl-quote", start: "top 75%", end: "bottom 60%", scrub: true } });
      gsap.fromTo(".bl-foot .bl-lane", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: 0.02, scrollTrigger: { trigger: ".bl-foot", start: "top 85%", end: "bottom bottom", scrub: 1 } });
    }, R);
    return () => { ctx.revert(); st.kill(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const pick = (i: number) => {
    const a = [...answers.slice(0, step), i];
    setAnswers(a);
    setStep(step + 1);
  };
  const result = answers[0] === 1 ? PROGRAMS[2] : answers[1] === 2 ? PROGRAMS[3] : answers[0] === 0 ? PROGRAMS[1] : PROGRAMS[0];
  const days = ["Sat 5", "Sun 6", "Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11"];
  const quote = "My goal is for you to feel at home in your body again.";

  return (
    <div className="bl" ref={root}>
      <header className="bl-head">
        <a href="#" className="bl-home" onClick={(e) => e.preventDefault()}><Mark /></a>
        <div className="bl-head-r">
          <a href="#" className="bl-phone" onClick={(e) => e.preventDefault()}><small>Call the coach</small>01 23 45 67 89</a>
          <a href="#book" className="bl-btn bl-btn-dark">Book</a>
          <button className="bl-menu-btn" onClick={() => setMenu(!menu)}>Menu <Bars /></button>
        </div>
      </header>
      <nav className={`bl-menu ${menu ? "is-on" : ""}`} aria-hidden={!menu}>
        {["Programs", "Retreats", "The method", "Prices", "Gift cards", "Journal", "Contact"].map((n) => <a key={n} href="#" onClick={(e) => { e.preventDefault(); setMenu(false); }}>{n}</a>)}
        <Lanes id="bl-m" lanes={4} w={110} className="bl-menu-lanes" />
      </nav>

      <a href="#book" className={`bl-float ${pill ? "is-wide" : ""}`}><Bars />Book<span>Your 30-minute check-in is free.</span></a>

      <section className="bl-hero">
        <img className="bl-hero-img" src={U(HERO, 2000)} alt="" />
        <div className="bl-hero-shade" />
        <Lanes id="bl-h" />
        <div className="bl-hero-txt">
          <h1>
            <span className="bl-l"><span>Strength and mind coach</span></span>
            <span className="bl-l"><span>on the south coast</span></span>
          </h1>
          <p className="bl-hero-sub">A method that ties together the body, the head and your week.</p>
          <a href="#book" className="bl-btn bl-btn-dark">Book your free check-in</a>
        </div>
      </section>

      <section className="bl-cred">
        <div className="bl-cred-top">
          <div className="bl-stack" aria-hidden><i /><i /><i /></div>
          <div>
            <h2 className="bl-h3 bl-fade">No promises here: a protocol, measured and adjusted week after week, until the habits hold in your everyday life.</h2>
            <p className="bl-fade">A strength and mental coach trained for performance and for the real world. No ready-made recipe: every plan starts from you, and the head counts as much as the body. It all begins with a free thirty-minute check-in. Sample copy for a fictional coach.</p>
          </div>
        </div>
        <div className="bl-cred-cols">
          {CREDS.map((c) => <div className="bl-cred-col" key={c}><i />{c}</div>)}
        </div>
      </section>

      <div className="bl-marquee" aria-hidden>
        <div>{[0, 1].map((k) => <span key={k}>{PROGRAMS.map((p) => <b key={p.name}><Mark />{p.name}</b>)}</span>)}</div>
      </div>

      <section className="bl-progs">
        <h2 className="bl-h3 bl-progs-h bl-fade">A program for every goal.</h2>
        {PROGRAMS.map((p) => (
          <article className="bl-prog" key={p.name}>
            <div className="bl-prog-txt">
              <span className="bl-idx">{p.n}</span>
              <div className="bl-prog-name"><span className="bl-ghost">Baseline</span><b style={{ color: p.color }}>{p.name}</b></div>
              <h3>{p.line}</h3>
              <p>{p.d}</p>
              <div className="bl-prog-foot"><small>{p.when}</small><a href="#">Discover Baseline {p.name}</a></div>
            </div>
            <div className="bl-prog-img">
              {Array.from({ length: 6 }).map((_, i) => (
                <div className="bl-band" key={i} style={{ top: `${(i * 100) / 6}%`, height: `${100 / 6 + 0.4}%` }}>
                  <img src={U(p.img, 900)} alt="" style={{ top: `${-i * 100}%` }} />
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="bl-quiz">
        <div className="bl-quiz-top"><span>Which program fits you?</span><span className="bl-quiz-prog">{String(Math.min(step + 1, 3)).padStart(2, "0")}/03<i style={{ width: `${(Math.min(step + 1, 3) / 3) * 100}%` }} /></span></div>
        {step < QUIZ.length ? (
          <div key={step} className="bl-quiz-step">
            <h2 className="bl-h2">{QUIZ[step].q}</h2>
            <div className="bl-opts">
              {QUIZ[step].opts.map(([t, d], i) => (
                <button key={t} className={`bl-opt ${i === 2 ? "is-dash" : ""}`} onClick={() => pick(i)}>
                  <Bars /><b>{t}</b><span>{d}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bl-quiz-step bl-result">
            <h2 className="bl-h2">Try <em style={{ color: result.color === "#b9b9b4" ? "#8d8d88" : result.color }}>Baseline {result.name}</em>.</h2>
            <p>{result.line} Start with the free check-in and we will confirm it together.</p>
            <div className="bl-result-ctas"><a href="#book" className="bl-btn bl-btn-dark">Book my check-in</a><button className="bl-btn bl-btn-line" onClick={() => { setStep(0); setAnswers([]); }}>Start again</button></div>
          </div>
        )}
      </section>

      <section className="bl-process">
        <div className="bl-proc-l">
          <h2 className="bl-h2 bl-rise"><span className="bl-l"><span>Four stages,</span></span><span className="bl-l"><span>one method</span></span><span className="bl-l"><span>fitted to you</span></span></h2>
          <div className="bl-prog-bars">
            {STEPS.map((s, i) => <div className="bl-prog-bar" key={s.t}><i /><span>0{i + 1} {s.t}</span></div>)}
          </div>
          <a href="#book" className="bl-btn bl-btn-dark">Book my check-in</a>
        </div>
        <div className="bl-proc-r">
          {STEPS.map((s, i) => (
            <div className="bl-step" key={s.t}>
              <span className="bl-num">0{i + 1}</span>
              <div className="bl-step-body">
                <div><small>Stage 0{i + 1}</small><h3>{s.t}</h3><p>{s.d}</p></div>
                <img src={U(s.img, 700)} alt="" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bl-quote">
        <p>&laquo;&nbsp;{quote.split(" ").map((w, i) => <span className="bl-w" key={i}>{w} </span>)}</p>
        <div className="bl-quote-by"><span className="bl-stack bl-stack-sm" aria-hidden><i /><i /></span>Sam Holt, coach (fictional)</div>
      </section>

      <section className="bl-reviews">
        <div className="bl-rev-top">
          <h2 className="bl-h2 bl-rise"><span className="bl-l"><span>What people say</span></span><span className="bl-l"><span>after a season</span></span><span className="bl-l"><span>with Baseline.</span></span></h2>
          <div className="bl-score"><b>4.9<sup>/5</sup></b><p>A sample score and sample reviews, shown as layout placeholders. A real site would link its own verified reviews here.</p><a href="#"><Bars />See all reviews &rarr;</a></div>
        </div>
        <div className="bl-rev">
          <div className="bl-rev-n"><b>0{rev + 1}</b><span>/ 0{REVIEWS.length}</span><i /><button onClick={() => setRev((rev + REVIEWS.length - 1) % REVIEWS.length)} aria-label="Previous">&larr;</button><button className="is-dark" onClick={() => setRev((rev + 1) % REVIEWS.length)} aria-label="Next">&rarr;</button></div>
          <blockquote key={rev}>&laquo;&nbsp;{REVIEWS[rev].q}&nbsp;&raquo;<cite>{REVIEWS[rev].by} <span>Sample review</span></cite></blockquote>
        </div>
      </section>

      <section className="bl-prices">
        <div className="bl-price-top">
          <h2 className="bl-h2 bl-rise"><span className="bl-l"><span>Clear markers,</span></span><span className="bl-l"><span>priced by how</span></span><span className="bl-l"><span>much you commit</span></span></h2>
          <ol className="bl-fade"><li>3 months to start the change.</li><li>6 months to build it.</li><li>12 months to make it stick.</li></ol>
        </div>
        <div className="bl-price-grid">
          {PRICES.map((p) => (
            <div className="bl-price bl-fade" key={p.n}>
              <i />
              <small>{p.n}</small>
              <h3>{p.t}</h3>
              <span>{p.s}</span>
              <div className="bl-amt"><small>from</small><b>{p.p}&nbsp;&euro;</b><small>/ session</small></div>
              <p>{p.d}</p>
              <a href="#book" className="bl-btn bl-btn-dark">Book</a>
            </div>
          ))}
        </div>
      </section>

      <section className="bl-journal">
        <div className="bl-journal-top"><h2 className="bl-h3">Latest articles</h2><a href="#">Whole journal</a></div>
        <div className="bl-posts">
          {POSTS.map((p) => (
            <a href="#" className="bl-post" key={p.t} onClick={(e) => e.preventDefault()}>
              <div className="bl-post-img"><img src={U(p.img, 700)} alt="" /></div>
              <small>{p.k} · 2 min read</small>
              <h3>{p.t}</h3>
            </a>
          ))}
        </div>
      </section>

      <section className="bl-book" id="book">
        <div className="bl-book-l">
          <h2 className="bl-h2 bl-light">Your check-in,<br />30 minutes, free.</h2>
          <p>We go over your goals, your starting point and your week. At the end you know how we would work together, and you decide freely. Sample booking widget: nothing is sent.</p>
        </div>
        <div className="bl-book-r">
          <div className="bl-kinds">
            {[["Free check-in", "30 minutes, no commitment"], ["Coaching session", "Gym, outdoors or at home"], ["Mind session", "In person or by video"]].map(([t, d], i) => (
              <button key={t} className={i === kind ? "is-on" : ""} onClick={() => setKind(i)}><b>{t}</b><span>{d}</span></button>
            ))}
          </div>
          <small className="bl-book-k">Which day suits you?</small>
          <div className="bl-days">
            {days.map((d, i) => <button key={d} disabled={i < 2} className={i === day ? "is-on" : ""} onClick={() => setDay(i)}><small>{d.split(" ")[0]}</small>{d.split(" ")[1]}</button>)}
          </div>
          <div className="bl-book-go"><button className="bl-btn bl-btn-light">Continue <Bars /></button><span>01 23 45 67 89</span></div>
        </div>
      </section>

      <section className="bl-faq">
        <div>
          <h2 className="bl-h3">A question?</h2>
          <dl><div><dt>WhatsApp</dt><dd>01 23 45 67 89</dd></div><div><dt>Email</dt><dd>hello@baseline.example</dd></div></dl>
        </div>
        <div className="bl-faq-list">
          <small>FAQ</small>
          {FAQ.map(([q, a], i) => (
            <div key={q} className={`bl-faq-item ${faq === i ? "is-on" : ""}`}>
              <button onClick={() => setFaq(faq === i ? null : i)}>{q}<span>+</span></button>
              <div className="bl-faq-a"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bl-foot">
        <div className="bl-foot-top">
          <a href="#book" className="bl-btn bl-btn-light">Book a session</a>
          <div>{["Programs", "Prices", "Gift cards", "Journal", "Contact"].map((x) => <a key={x} href="#">{x}</a>)}</div>
          <div>{["Legal notice", "Privacy", "Cookies"].map((x) => <a key={x} href="#">{x}</a>)}</div>
        </div>
        <div className="bl-foot-bar"><span>Baseline Method is a fictional coach. Design replica for study.</span><span>Photos from Unsplash</span></div>
        <Lanes id="bl-f" lanes={5} w={150} className="bl-foot-lanes" />
      </footer>
    </div>
  );
}
