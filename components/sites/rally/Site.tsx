"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, STATS, CLOUD, PROGRAMS, PLANS, COURTS, FAQ, TEXTS, WALL, CTA } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Badge({ className = "" }: { className?: string }) {
  return (
    <span className={`rh-badge ${className}`} aria-hidden>
      <svg viewBox="0 0 100 100">
        <defs><path id="rh-circ" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" /></defs>
        <circle cx="50" cy="50" r="48" />
        <text><textPath href="#rh-circ">RALLY HOUSE · TENNIS · PADEL · </textPath></text>
        <path d="M38 62 C44 40 56 40 62 62 M42 50 H58" className="rh-badge-r" />
      </svg>
    </span>
  );
}

function Title({ fill, out, className = "" }: { fill: string; out: string; className?: string }) {
  return <span className={className}>{fill} <em>{out}</em></span>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [annual, setAnnual] = useState(false);
  const [faq, setFaq] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [sound, setSound] = useState(false);
  const [prog, setProg] = useState(0);

  useEffect(() => { const id = setInterval(() => setSlide((s) => (s + 1) % HERO.length), 4200); return () => clearInterval(id); }, []);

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

    const ctx = gsap.context(() => {
      if (RM) return;
      // framed hero: the frame tightens in, the title rises line by line
      gsap.fromTo(".rh-hero-frame", { clipPath: "inset(10% 10% 10% 10% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 6px)", duration: 1.6, ease: "power3.inOut" });
      gsap.from(".rh-hero h1 .rh-l > span", { yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out", delay: 0.6 });
      gsap.from(".rh-hero-meta > *", { opacity: 0, y: 10, stagger: 0.1, duration: 0.6, delay: 1 });
      gsap.to(".rh-hero-frame", { scale: 0.92, ease: "none", scrollTrigger: { trigger: ".rh-hero", start: "top top", end: "bottom top", scrub: true } });

      // the club paragraph darkens word by word
      gsap.fromTo(".rh-club-p .rh-w", { color: "#c6c5bf" }, { color: "#0e0e0d", stagger: 0.03, ease: "none", scrollTrigger: { trigger: ".rh-club-p", start: "top 80%", end: "bottom 45%", scrub: true } });
      gsap.from(".rh-stat", { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".rh-stats", start: "top 85%" } });
      gsap.from(".rh-stat i", { scaleX: 0, transformOrigin: "left", stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".rh-stats", start: "top 85%" } });

      // coach cloud: pinned, photos fly past the camera at their own depth
      const cloud = gsap.timeline({ scrollTrigger: { trigger: ".rh-cloud", start: "top top", end: "+=180%", pin: true, scrub: 1 } });
      gsap.utils.toArray<HTMLElement>(".rh-cphoto").forEach((el) => {
        const d = +el.dataset.d!; const x = +el.dataset.x! - 50, y = +el.dataset.y! - 50;
        cloud.fromTo(el, { scale: 0.3 + d * 0.4, xPercent: 0, yPercent: 0, opacity: 0.2 + d * 0.5 }, { scale: 1.6 + d * 2.4, x: `${x * (1.4 + d)}vw`, y: `${y * (1 + d)}vh`, opacity: 1, ease: "power1.in", duration: 1 }, 0);
      });
      cloud.fromTo(".rh-cloud-txt", { scale: 0.9 }, { scale: 1.05, duration: 1, ease: "none" }, 0);

      // memberships: pinned sideways reel of programmes
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px)", () => {
        const reel = R.querySelector<HTMLElement>(".rh-reel")!;
        const dist = () => reel.scrollWidth - innerWidth;
        gsap.to(reel, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ".rh-ms", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: (s) => setProg(Math.min(5, Math.floor(s.progress * 6))) } });
        gsap.utils.toArray<HTMLElement>(".rh-prog img").forEach((img) => {
          gsap.fromTo(img, { xPercent: -10 }, { xPercent: 10, ease: "none", scrollTrigger: { trigger: ".rh-ms", start: "top top", end: () => "+=" + dist(), scrub: true } });
        });
      });

      gsap.from(".rh-plan", { y: 60, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".rh-plans", start: "top 80%" } });
      // members' texts pop in like messages
      gsap.utils.toArray<HTMLElement>(".rh-text").forEach((el, i) => {
        gsap.from(el, { y: 30, scale: 0.9, opacity: 0, duration: 0.6, ease: "back.out(1.8)", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.to(".rh-typing i", { y: -4, yoyo: true, repeat: -1, duration: 0.4, stagger: 0.12, ease: "sine.inOut" });
      gsap.from(".rh-events h2 .rh-l > span", { yPercent: 110, stagger: 0.1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".rh-events", start: "top 75%" } });
      gsap.utils.toArray<HTMLElement>(".rh-wall img").forEach((img, i) => {
        gsap.fromTo(img, { y: 60 + (i % 4) * 30 }, { y: -40 - (i % 3) * 30, ease: "none", scrollTrigger: { trigger: ".rh-wall", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.fromTo(".rh-cta img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".rh-cta", start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.to(".rh-badge svg", { rotate: 360, repeat: -1, duration: 18, ease: "none" });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const club = "Rally House is a club for people who play after work. Book a court in under a minute, find a partner at your level, train with a coach who remembers last week, then cool off on the terrace. Fourteen courts, lit until closing time.";

  return (
    <div className={`rh ${menu ? "is-menu" : ""}`} ref={root}>
      <header className="rh-head">
        <button className="rh-menu-btn" onClick={() => setMenu(!menu)}><span className="rh-bars"><i /><i /></span>Menu</button>
        <a href="#" className="rh-logo" onClick={(e) => e.preventDefault()}><b>Rally</b><b>House</b></a>
        <div className="rh-head-r"><a href="#plans" className="rh-book">Book a court &#8599;</a><button className={`rh-sound ${sound ? "is-on" : ""}`} onClick={() => setSound(!sound)} aria-label="Sound"><i /><i /><i /><i /></button></div>
      </header>
      <nav className="rh-nav" aria-hidden={!menu}>
        {["Courts", "Coaches", "Membership", "Prices", "Events", "Visit"].map((n, i) => <a key={n} href="#" onClick={(e) => { e.preventDefault(); setMenu(false); }}><small>0{i + 1}</small>{n}</a>)}
      </nav>

      <section className="rh-hero">
        <div className="rh-hero-frame">
          {HERO.map((h, i) => <img key={h} src={U(h, 2000)} alt="" className={i === slide ? "is-on" : ""} />)}
          <div className="rh-hero-shade" />
          <div className="rh-hero-meta"><span>01 Bayside</span><span>Tennis club, a sample location</span><span>14 courts</span></div>
          <h1>
            <span className="rh-l"><span>Clay grass and hard</span></span>
            <span className="rh-l"><span>courts for people who</span></span>
            <span className="rh-l"><span>play after work <em>and</em></span></span>
            <span className="rh-l"><span><em>never rush</em></span></span>
          </h1>
          <Badge className="rh-hero-badge" />
        </div>
      </section>

      <section className="rh-club">
        <h2 className="rh-label">The club</h2>
        <div>
          <small className="rh-q">Ready for your next court?</small>
          <p className="rh-club-p">{club.split(" ").map((w, i) => <span className="rh-w" key={i}>{w} </span>)}</p>
        </div>
        <div className="rh-stats">{STATS.map(([n, t]) => <div className="rh-stat" key={t}><i /><b>{n}</b><small>{t}</small></div>)}</div>
      </section>

      <section className="rh-cloud">
        {CLOUD.map(([x, y, d, w, img, bw], i) => (
          <img key={i} className="rh-cphoto" data-x={x} data-y={y} data-d={d} src={U(img, 400, bw)} alt="" style={{ left: `${x}%`, top: `${y}%`, width: w, zIndex: Math.round(d * 10) }} />
        ))}
        <div className="rh-cloud-txt">
          <h2><Title fill="Twenty coaches" out="" /><br /><Title fill="One of them is" out="yours" /></h2>
          <p>Tennis and padel, first lessons to tournament prep. Pick by level, language or the hour you are free.</p>
          <a href="#" className="rh-btn">Meet the coaches</a>
        </div>
      </section>

      <section className="rh-ms">
        <div className="rh-ms-head"><h2>Membership made for play</h2><p>Members get the good hours first, people to play with and a place to stay after the match.</p></div>
        <div className="rh-reel">
          {PROGRAMS.map((p) => (
            <article className="rh-prog" key={p.a}>
              <img src={U(p.img, 1400)} alt="" />
              <h3><Title fill={p.a} out={p.b} /></h3>
            </article>
          ))}
        </div>
        <div className="rh-ms-foot"><a href="#plans" className="rh-btn">Be a member</a><span>0{prog + 1} / 06</span></div>
      </section>

      <section className="rh-plans" id="plans">
        <div className="rh-plans-top"><small>Prices in USD, tax included. Cancel any month. Sample prices.</small><div className="rh-toggle"><button className={!annual ? "is-on" : ""} onClick={() => setAnnual(false)}>Monthly</button><button className={annual ? "is-on" : ""} onClick={() => setAnnual(true)}>Annual <em>-15%</em></button></div></div>
        <div className="rh-plan-grid">
          {PLANS.map((p) => (
            <div className={`rh-plan ${p.hot ? "is-hot" : ""}`} key={p.t}>
              <div className="rh-plan-h"><h3>{p.t}</h3>{p.hot && <em>Most popular</em>}</div>
              <b className="rh-price">${annual ? Math.round(p.m * 0.85) : p.m}<small>/ month</small></b>
              <small className="rh-note">{p.m === 0 ? p.note : annual ? "Billed yearly" : p.note}</small>
              <p>{p.d}</p>
              <small className="rh-inc">What&apos;s included</small>
              <ul>{p.inc.map((x) => <li key={x}>{x}</li>)}</ul>
              <a href="#" className="rh-plan-cta">{p.cta}</a>
            </div>
          ))}
        </div>
        <div className="rh-courts">
          <div><h3>Court hour without a plan</h3><small>Weekdays before 4 PM · peak from 4 PM</small></div>
          {COURTS.map(([t, k, p, s]) => <div className="rh-court" key={t}><span><b>{t}</b><small>{k}</small></span><span><b>{p}</b><small>{s}</small></span></div>)}
        </div>
        <div className="rh-faq">
          <div><h2>FAQ</h2><small>Answers before you ask</small><a href="#" className="rh-btn">Book a court</a></div>
          <div>{FAQ.map(([q, a], i) => <div key={q} className={`rh-q-item ${faq === i ? "is-on" : ""}`}><button onClick={() => setFaq(faq === i ? null : i)}>{q}<span>+</span></button><p>{a}</p></div>)}</div>
        </div>
      </section>

      <section className="rh-texts">
        <div className="rh-texts-l">
          <h2>What members<br />text us<br />after<br />a <em>match</em></h2>
          <p>Played here? Tell us how it went. The desk reads every one. Messages below are samples.</p>
          <a href="#" className="rh-btn">Send a review</a>
        </div>
        <div className="rh-thread">
          {TEXTS.map((t, i) => (
            <div key={i} className={`rh-text ${t.right ? "is-right" : ""} is-${t.tone}`}>
              <p>{t.m}</p>
              <small><span className="rh-ava">{t.by[0]}</span>{t.by} <i>{t.when}</i></small>
            </div>
          ))}
          <span className="rh-typing"><i /><i /><i /></span>
        </div>
      </section>

      <section className="rh-events">
        <h2><span className="rh-l"><span>Draws, finals and</span></span><span className="rh-l"><span>the <em>occasional</em> upset.</span></span></h2>
        <p>Friday night doubles, the club open and the winter ladder. Sample calendar.</p>
        <a href="#" className="rh-btn">Tournament calendar</a>
      </section>

      <section className="rh-wall" aria-hidden>{WALL.map((w, i) => <img key={w} src={U(w, 500)} alt="" className={`rh-wi rh-w${i}`} />)}</section>

      <section className="rh-cta">
        <img src={U(CTA, 2200)} alt="" />
        <div className="rh-cta-meta"><span>Mon to Fri, 6 AM to 11 PM</span><span>Sat to Sun, 7 AM to 10 PM</span></div>
        <h2><span>Court is free.</span><em>Take it.</em></h2>
        <a href="#plans" className="rh-btn rh-btn-light">Book a court</a>
      </section>

      <footer className="rh-foot">
        <div className="rh-foot-top">
          <a href="#" className="rh-logo rh-logo-dark"><b>Rally</b><b>House</b></a>
          {[["Club", ["Courts", "Coaches", "Membership", "Events"]], ["Visit", ["Bayside, sample address", "60 parking spaces", "hello@rallyhouse.example"]], ["Follow", ["Instagram", "Strava club", "Newsletter"]]].map(([h, l]) => <div key={h as string}><small>{h as string}</small>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>)}
        </div>
        <div className="rh-foot-word">Rally House</div>
        <div className="rh-foot-bar"><span>Rally House is a fictional club. Design replica for study, photos from Unsplash.</span><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>&uarr;</button></div>
      </footer>
      <Badge className="rh-float-badge" />
    </div>
  );
}
