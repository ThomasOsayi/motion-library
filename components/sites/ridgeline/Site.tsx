"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const WORK = [["Alder", "1586982599726-11708daaceca"], ["Briar", "1630070129836-09673985a61a"], ["Cove", "1566071634551-224a639a1c7d"]];
const SERV = [
  ["Roof Replacement", "With so many choices, let us guide you through selecting the roof that suits your home's style and needs.", "1710139323182-69622cad5c3b"],
  ["Roof Repairs", "We believe in proper restoration, not quick fixes. We find the cause and restore your roof to full performance.", "1518736346281-76873166a64a"],
  ["Storm Damage", "Storms bring unpredictable damage, from missing shingles to leaks. We make the recovery process far less daunting.", "1563993356056-b23a9cd265ad"],
  ["Gutter Replacement", "New gutters sized for your roof line so water leaves the house the way it should.", "1590365876016-da05ac533e83"],
];
const SENT = "We are here to guide you from the beginning to the end of your project.";

const Logo = ({ l = false }: { l?: boolean }) => <a href="#" className={`rl-logo${l ? " is-l" : ""}`}><svg viewBox="0 0 24 24" aria-hidden><path d="M3 20L12 4l9 16M7 20l5-9 5 9" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>Ridgeline</a>;
const More = () => <span className="rl-more">More</span>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [sl, setSl] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".rl-hero-t > *", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", delay: 0.2 });
      gsap.from(".rl-stripes path", { scaleY: 0, transformOrigin: "50% 0%", duration: 1.3, stagger: 0.12, ease: "power4.inOut", delay: 0.1 });
      gsap.to(".rl-hero-img img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".rl-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.fromTo(".rl-what-p .rl-w", { opacity: 0.15 }, { opacity: 1, stagger: 0.03, ease: "none", scrollTrigger: { trigger: ".rl-what", start: "top 70%", end: "center 40%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".rl-pic").forEach((el, i) => gsap.fromTo(el, { y: 60 + i * 60 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".rl-pics", start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.from(".rl-work-h span", { yPercent: 100, duration: 1.2, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: ".rl-work-h", start: "top 85%" } });
      // project cards stick and stack, the one underneath sinks and dims
      const cards = gsap.utils.toArray<HTMLElement>(".rl-proj");
      cards.forEach((c, i) => {
        if (i < cards.length - 1) gsap.to(c.querySelector(".rl-proj-in"), { scale: 0.92, opacity: 0.5, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 40px", scrub: true } });
        gsap.fromTo(c.querySelector("img"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "top top", scrub: true } });
      });
      gsap.from(".rl-sent .rl-w", { opacity: 0, y: 20, duration: 0.6, stagger: 0.04, ease: "power3.out", scrollTrigger: { trigger: ".rl-sent", start: "top 80%" } });
      gsap.fromTo(".rl-van img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".rl-van", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".rl-kudos-word span", { yPercent: 100, duration: 1.2, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: ".rl-kudos", start: "top 50%" } });
      gsap.from(".rl-badge", { y: 40, opacity: 0, rotate: -10, duration: 0.8, stagger: 0.08, ease: "back.out(1.6)", scrollTrigger: { trigger: ".rl-badges", start: "top 85%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const W = ({ t }: { t: string }) => <>{t.split(" ").map((w, i) => <span key={i}><span className="rl-w">{w}</span>{" "}</span>)}</>;

  return (
    <div className="rl" ref={root}>
      <header className="rl-head"><Logo /><button className={`rl-burger${menu ? " is-x" : ""}`} onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /></button><a href="#" className="rl-phone">000-000-0000 →</a></header>
      <div className={`rl-menu${menu ? " is-open" : ""}`}>
        <nav className="rl-m1">{["Work", "Locations", "About", "Blog", "Contact"].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}<p>License # sample</p></nav>
        <div className="rl-m2"><div><p>Roofing services</p>{["Roof Replacement", "Roof Repairs", "Storm Damage", "Gutter Replacement", "Commercial Roofing"].map((n) => <a key={n} href="#">{n}</a>)}</div><div><p>Roofing types</p>{["Metal Roofing", "Shingle Roofing"].map((n) => <a key={n} href="#">{n}</a>)}</div></div>
      </div>

      <section className="rl-hero">
        <div className="rl-hero-t"><p className="rl-k">License # sample</p><h1>Roofing &amp;<br />Repairs</h1><p>Protecting your home takes more than shingles and metal. It takes skill, dedication and attention to detail. That is the Ridgeline difference.</p><a href="#" className="rl-pill">Request a Quote</a></div>
        <figure className="rl-hero-img"><img src={U("1503594384566-461fe158e797", 1400)} alt="" /><svg className="rl-stripes" viewBox="0 0 705 900" preserveAspectRatio="none" aria-hidden><path d="M40 0h90L600 900h-90z" fill="#ede9e2" /><path d="M560 0h90L170 900H80z" fill="#ede9e2" /><path d="M0 330h0L380 900H300L0 450z" fill="#ede9e2" /></svg></figure>
      </section>

      <section className="rl-what">
        <p className="rl-v">What we do</p>
        <p className="rl-what-p"><W t="Ridgeline Roofing offers a wide range of expert roofing services, from durable metal solutions and classic shingle installs to flat roofing and detailed repair work. Our licensed and insured team is dedicated to careful workmanship and clear communication on every job. (Fictional company.)" /></p>
        <div className="rl-pics">
          <figure className="rl-pic p1"><img src={U("1630070129836-09673985a61a", 1000)} alt="" /><More /><figcaption><b>Metal Roofing →</b>Built to last a lifetime.</figcaption></figure>
          <figure className="rl-pic p2"><img src={U("1587061633437-187ac80e8e7a", 700)} alt="" /><figcaption><b>Shingle Roofing →</b>Affordable protection.</figcaption></figure>
        </div>
      </section>

      <section className="rl-work">
        <h2 className="rl-work-h" aria-label="Work">{"WORK".split("").map((c, i) => <span key={i}>{c}</span>)}</h2>
        {WORK.map(([n, img]) => <article key={n} className="rl-proj"><div className="rl-proj-in"><img src={U(img, 2000)} alt="" /><h3>{n}</h3><More /></div></article>)}
        <a href="#" className="rl-pill is-l">Our Work</a>
      </section>

      <section className="rl-serv">
        <p className="rl-k c">Services</p>
        <h2 className="rl-sent"><W t={SENT} /></h2>
        <div className="rl-slider">
          <div className="rl-track" style={{ transform: `translateX(${-sl * 615}px)` }}>{SERV.map(([t, d, img], i) => <article key={t}><figure><img src={U(img, 800)} alt="" />{i === 0 && <More />}</figure><h4>{t} →</h4><p>{d}</p></article>)}</div>
          <div className="rl-arrows"><button onClick={() => setSl(Math.min(SERV.length - 2, sl + 1))} aria-label="Next">→</button><button onClick={() => setSl(Math.max(0, sl - 1))} aria-label="Previous">←</button></div>
          <span className="rl-bar"><i style={{ width: `${((sl + 2) / SERV.length) * 100}%` }} /></span>
        </div>
        <a href="#" className="rl-pill">Let&rsquo;s Talk</a>
      </section>

      <section className="rl-van"><img src={U("1595156065915-cd4b74cbe287", 2200)} alt="" /></section>

      <section className="rl-kudos">
        <div className="rl-quote"><p>&ldquo;Sample testimonial. Replace with a real customer&rsquo;s words about their roof before launch.&rdquo;</p><small>Customer city</small></div>
        <figure className="rl-kudos-img"><img src={U("1518736346281-76873166a64a", 900)} alt="" /></figure>
        <div className="rl-arrows v"><button aria-label="Next">→</button><button aria-label="Previous">←</button></div>
        <h2 className="rl-kudos-word" aria-label="Kudos">{"KUDOS".split("").map((c, i) => <span key={i}>{c}</span>)}</h2>
      </section>

      <section className="rl-badges">{["Certified", "Licensed", "Rated", "Partner", "Insured"].map((b) => <span key={b} className="rl-badge"><i>◆</i>{b}<small>badge placeholder</small></span>)}</section>

      <section className="rl-cta"><p className="rl-k">Let&rsquo;s work together</p><a href="#" className="rl-big">000-000-0000</a><a href="#" className="rl-pill is-l">Call Now</a></section>

      <footer className="rl-foot">
        <div className="rl-foot-a">{["000-000-0000", "hello@ridgeline.example", "Service areas", "Area one", "Area two", "Area three", "Privacy policy", "Terms and conditions"].map((l) => <a key={l} href="#">{l}</a>)}</div>
        <div className="rl-foot-s"><a href="#">Social one →<small>Follow us</small></a><a href="#">Social two →<small>On-site updates</small></a></div>
        <div className="rl-foot-l"><Logo l /><p>1 Sample Road, Fictional Town</p></div>
        <form onSubmit={(e) => e.preventDefault()}><input placeholder="Enter email" /><button>Get Newsletters →</button><p>© 2026 Ridgeline, a fictional brand · Motion Library study</p></form>
      </footer>
    </div>
  );
}
