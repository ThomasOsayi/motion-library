"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, DEALS, HITS, ROSTER, ELECTRONIC, STATS, ATHLETES, CITIES, VENTURES, INSIGHTS } from "./content";

gsap.registerPlugin(ScrollTrigger);

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Mark() {
  return (
    <svg className="ag-mark" viewBox="0 0 24 32" aria-hidden>
      <path d="M12 1c5 7 9 12 9 18a9 9 0 0 1-18 0C3 13 7 8 12 1z" />
      <path d="M12 9v20M12 16l-4-3M12 21l4-3" />
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const follow = useRef<HTMLDivElement>(null);
  const [sec, setSec] = useState(0);
  const [hover, setHover] = useState(-1);
  const [city, setCity] = useState(0);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    // image that trails the cursor over the artist list
    const fx = gsap.quickTo(follow.current, "x", { duration: 0.5, ease: "power3" });
    const fy = gsap.quickTo(follow.current, "y", { duration: 0.5, ease: "power3" });
    const move = (e: PointerEvent) => { fx(e.clientX); fy(e.clientY); };
    if (FINE) addEventListener("pointermove", move);

    const ctx = gsap.context(() => {
      // section rail: which chapter is in view, and how far through the page we are
      gsap.utils.toArray<HTMLElement>("[data-sec]").forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 50%", end: "bottom 50%", onToggle: (s) => s.isActive && setSec(+el.dataset.sec!) });
      });
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => R.style.setProperty("--prog", String(s.progress)) });
      if (RM) return;

      gsap.from(".ag-hero h1 .ag-wl", { yPercent: 110, duration: 1.4, stagger: 0.1, ease: "power4.out", delay: 0.2 });
      gsap.from(".ag-hero p", { opacity: 0, y: 16, duration: 1, delay: 0.9 });
      gsap.to(".ag-hero img", { yPercent: 18, scale: 1.08, ease: "none", scrollTrigger: { trigger: ".ag-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".ag-hero-in", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { trigger: ".ag-hero", start: "30% top", end: "bottom top", scrub: true } });

      gsap.from(".ag-deal", { y: 60, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ag-deals-row", start: "top 85%" } });
      gsap.from(".ag-hit", { y: 40, opacity: 0, stagger: 0.06, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".ag-hits-grid", start: "top 85%" } });

      // giant words: rise out of their line and tighten as they land
      gsap.utils.toArray<HTMLElement>(".ag-giant").forEach((el) => {
        gsap.fromTo(el.querySelector("span"), { yPercent: 100, letterSpacing: "0.08em" }, { yPercent: 0, letterSpacing: "-0.03em", ease: "power3.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 1 } });
      });

      gsap.from(".ag-person", { y: 50, opacity: 0, stagger: { each: 0.06, grid: "auto", from: "start" }, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".ag-roster", start: "top 80%" } });

      // paragraphs that light up word by word
      gsap.utils.toArray<HTMLElement>(".ag-lit").forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".ag-w"), { opacity: 0.18 }, { opacity: 1, stagger: 0.04, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
      });

      // stats count up, a ring turns behind them
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, { v: +el.dataset.count!, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
      });
      gsap.to(".ag-ring", { rotate: 180, ease: "none", scrollTrigger: { trigger: ".ag-stats", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".ag-strip-in", { xPercent: -30, ease: "none", scrollTrigger: { trigger: ".ag-strip", start: "top bottom", end: "bottom top", scrub: true } });

      gsap.fromTo(".ag-vent-img img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ag-vent-img", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".ag-ins", { y: 60, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ag-ins-row", start: "top 85%" } });
      gsap.from(".ag-foot-word span", { yPercent: 100, stagger: 0.05, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ".ag-foot", start: "top 70%" } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); removeEventListener("pointermove", move); };
  }, []);

  const words = (t: string) => t.split(" ").map((w, i) => <span key={i} className="ag-w">{w} </span>);

  return (
    <div className="ag" ref={root}>
      <header className="ag-head">
        <button className="ag-burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><i /><i /></button>
        <a href="#" className="ag-logo"><Mark /><span>Ashgrove</span></a>
        <a href="#contact" className="ag-contact">Contact</a>
      </header>
      <nav className={`ag-menu ${menu ? "is-on" : ""}`} aria-hidden={!menu}>
        {["Music", "Football", "About", "Locations", "Ventures", "M&A", "Insights"].map((l, i) => (
          <a key={l} href="#" onClick={() => setMenu(false)}><small>{ROMAN[i]}</small>{l}</a>
        ))}
      </nav>

      <aside className="ag-rail" aria-hidden>
        <i className="ag-rail-line" />
        {ROMAN.map((r, i) => <span key={r} className={i === sec ? "is-on" : ""}>{r}</span>)}
      </aside>

      <section className="ag-hero" data-sec="0">
        <img src={U(HERO, 2200)} alt="A crowd facing a lit stage" />
        <div className="ag-hero-in">
          <h1><span className="ag-wl">Built for</span><span className="ag-wl">the long</span><span className="ag-wl">run</span></h1>
          <p>Music. Sports. Ventures.</p>
        </div>
      </section>

      <section className="ag-dark">
        <div className="ag-intro">
          <h3>Ashgrove<br />Music, Sports, Ventures</h3>
          <p>A management company for writers, producers, artists and athletes. Sample copy for a fictional firm.</p>
        </div>
        <div className="ag-deals">
          <h3 className="ag-sub">Big deals</h3>
          <div className="ag-deals-row">
            {DEALS.map((d) => (
              <a href="#" key={d.h} className="ag-deal">
                <h4>{d.h}</h4>
                <div className="ag-deal-img"><img src={U(d.img, 400)} alt="" /></div>
                <small>{d.src} · {d.d}</small>
              </a>
            ))}
          </div>
        </div>
        <div className="ag-hits">
          <h3 className="ag-sub ag-big">Recent work from our clients</h3>
          <div className="ag-hits-grid">
            {HITS.map((h) => (
              <a href="#" key={h.t} className="ag-hit"><img src={U(h.img, 200)} alt="" /><span><b>{h.t}</b><small>{h.a}</small></span></a>
            ))}
          </div>
        </div>
      </section>

      <section className="ag-light" data-sec="1">
        <h2 className="ag-giant" style={{ ["--n" as string]: 5 }}><span>Music</span></h2>
        <h3 className="ag-lead">Known for the songwriter and producer space, we represent writers and record makers who build songs that last.</h3>
        <div className="ag-roster">
          {ROSTER.map((p) => (
            <a href="#" key={p.n} className="ag-person"><div className="ag-person-img"><img src={U(p.img, 500)} alt="" /></div><b>{p.n}</b><small>{p.r}</small></a>
          ))}
        </div>
        <p className="ag-note">Sample roster. Names are invented; portraits from Unsplash.</p>
      </section>

      <section className="ag-elec" data-sec="2">
        <h3 className="ag-lit">{words("Ashgrove is deeply invested in electronic music, with a team that tours, books and releases alongside the artists it manages.")}</h3>
        <ul className="ag-names" onPointerLeave={() => setHover(-1)}>
          {ELECTRONIC.map((e, i) => (
            <li key={e.n} onPointerEnter={() => setHover(i)} className={hover === i ? "is-on" : hover >= 0 ? "is-dim" : ""}><a href="#">{e.n}</a></li>
          ))}
        </ul>
        <div className={`ag-follow ${hover >= 0 ? "is-on" : ""}`} ref={follow} aria-hidden>
          {ELECTRONIC.map((e, i) => <img key={e.n} className={i === hover ? "is-on" : ""} src={U(e.img, 500)} alt="" />)}
        </div>
        <a href="#" className="ag-btn">See more artists ↦</a>
      </section>

      <section className="ag-light ag-stats" data-sec="3">
        <h2 className="ag-giant" style={{ ["--n" as string]: 8 }}><span>Football</span></h2>
        <svg className="ag-ring" viewBox="0 0 200 200" aria-hidden><circle cx="100" cy="100" r="96" /><circle cx="100" cy="100" r="70" /></svg>
        <div className="ag-stat-grid">
          {STATS.map((s) => <div key={s.k}><b><span data-count={s.n}>0</span>{s.s}</b><small>{s.k}</small></div>)}
        </div>
        <p className="ag-note">Sample figures for a fictional firm.</p>
        <h3 className="ag-cap">Representing the best</h3>
        <div className="ag-strip"><div className="ag-strip-in">{[...ATHLETES, ...ATHLETES].map((a, i) => <img key={i} src={U(a, 400)} alt="" />)}</div></div>
      </section>

      <section className="ag-dark ag-cities" data-sec="4" id="contact">
        <h3 className="ag-sub">Ashgrove works from four cities</h3>
        <div className="ag-city-row">
          {CITIES.map((c, i) => (
            <button key={c.c} className={`ag-city ${i === city ? "is-on" : ""}`} onClick={() => setCity(i)} onPointerEnter={() => setCity(i)}>
              <span className="ag-city-name">{c.c}</span>
              <span className="ag-city-body">
                <span className="ag-city-addr">{c.a}</span>
                <img src={U(c.img, 900)} alt="" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="ag-dark ag-vent" data-sec="5">
        <h2 className="ag-giant" style={{ ["--n" as string]: 8 }}><span>Ventures</span></h2>
        <p className="ag-lit ag-vent-txt">{words("The modern writer, producer, artist and athlete deserve a bigger seat at the table, and should be treated as founders. We help them own the things they build.")}</p>
        <div className="ag-vent-row">
          <h3>Records and<br />publishing</h3>
          <div className="ag-vent-img"><img src={U(VENTURES, 1400)} alt="A lit mixing desk" /></div>
        </div>
      </section>

      <section className="ag-light" data-sec="6">
        <h2 className="ag-giant" style={{ ["--n" as string]: 3 }}><span>M&amp;A</span></h2>
        <p className="ag-lit ag-ma">{words("With years of managing writers and producers behind us, we advise on the sale and purchase of song catalogues, from first valuation to close.")}</p>
      </section>

      <section className="ag-light ag-insights" data-sec="7">
        <small className="ag-kick">Insights</small>
        <h2 className="ag-head2">A decade of advocacy</h2>
        <div className="ag-ins-row">
          {INSIGHTS.map((n) => (
            <a href="#" key={n.h} className="ag-ins"><small>{n.k}</small><div className="ag-ins-img"><img src={U(n.img, 600)} alt="" /></div><h4>{n.h}</h4><span>Read more ↦</span></a>
          ))}
        </div>
      </section>

      <footer className="ag-foot">
        <div className="ag-foot-word" aria-hidden>{"ASHGROVE".split("").map((c, i) => <span key={i}>{c}</span>)}</div>
        <div className="ag-foot-bar"><span>Ashgrove is a fictional company. Design replica for study, photos from Unsplash.</span><span>Music · Sports · Ventures</span></div>
      </footer>
    </div>
  );
}
