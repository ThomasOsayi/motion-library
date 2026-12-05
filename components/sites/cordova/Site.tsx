"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const SERV: [string, string, string][] = [
  ["Group insurance", "Turnkey, tailored and agile management that fits your cover needs and budget. (Sample copy.)", "1577415124269-fc1140a69e91"],
  ["Pension plans", "A made-to-measure plan aiming for the best outcomes for your people. (Sample copy.)", "1630487656049-6db93a53a7e9"],
  ["Related services", "Total rewards, tax planning, mental health and other value-added services. (Sample copy.)", "1551135049-8a33b5883817"],
];
const STEPS = ["Analysis", "Design", "Proposal", "Negotiation", "Implementation", "Employee communication"];

const Hex = ({ n }: { n: number }) => <svg className="cd-hex" viewBox="0 0 80 80" aria-hidden><g fill="none" strokeWidth="1.4"><path className="d" d="M40 4l32 18v36L40 76 8 58V22z" stroke="#9fb6b2" /><path className="d" d={["M40 4v72M8 22l64 36M72 22L8 58", "M24 30h32l-16 28z", "M40 20l18 30H22z M40 60V20", "M20 40h40M40 20v40", "M28 28l24 24M52 28L28 52", "M40 22a18 18 0 110 36 18 18 0 010-36z"][n % 6]} stroke="#e04848" /></g></svg>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [sv, setSv] = useState(0);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".cd-rule", { scaleX: 0, transformOrigin: "0 50%", duration: 1.2, stagger: 0.15, ease: "power3.inOut", delay: 0.2 });
      gsap.from(".cd-hero h1 span", { yPercent: 110, duration: 1, stagger: 0.12, ease: "power4.out", delay: 0.5 });
      gsap.utils.toArray<HTMLElement>(".cd-blob").forEach((b, i) => gsap.to(b, { x: i % 2 ? -80 : 80, y: i % 2 ? 60 : -40, scale: 1.2, duration: 8 + i * 2, yoyo: true, repeat: -1, ease: "sine.inOut" }));
      gsap.fromTo(".cd-hero-img img", { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".cd-hero-img", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".cd-block", { scaleX: 0 }, { scaleX: 1, transformOrigin: "0 50%", ease: "none", scrollTrigger: { trigger: ".cd-hero-img", start: "top 90%", end: "top 40%", scrub: true } });
      gsap.from(".cd-mission p", { opacity: 0, y: 30, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".cd-mission", start: "top 70%" } });
      gsap.to(".cd-logos", { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
      gsap.utils.toArray<HTMLElement>(".cd-up").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      const paths = R.querySelectorAll<SVGGeometryElement>(".cd-hex .d");
      paths.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = `${l}`; p.style.strokeDashoffset = `${l}`; });
      gsap.utils.toArray<HTMLElement>(".cd-step").forEach((s) => gsap.to(s.querySelectorAll(".d"), { strokeDashoffset: 0, duration: 1.4, stagger: 0.2, ease: "power2.inOut", scrollTrigger: { trigger: s, start: "top 80%" } }));
      gsap.fromTo(".cd-cta-img img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".cd-cta", start: "top bottom", end: "bottom top", scrub: true } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const Logo = () => <a href="#" className="cd-logo"><svg viewBox="0 0 24 24" aria-hidden><path d="M12 2l9 5v10l-9 5-9-5V7z M12 2v20M3 7l18 10M21 7L3 17" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>CORDOVA<b>BENEFITS</b></a>;

  return (
    <div className="cd" ref={root}>
      <header className="cd-head"><Logo /><nav><a href="#">Group insurance ⌄</a><a href="#">Pension plans ⌄</a><a href="#">Related services</a></nav><button className={`cd-burger${menu ? " is-x" : ""}`} onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /></button></header>
      <nav className={`cd-menu${menu ? " is-open" : ""}`}>{["Home", "Group insurance", "Pension plans", "Related services", "About", "Contact"].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}</nav>
      <a href="#" className="cd-tab"><span>Free evaluation</span><i>+</i></a>

      <section className="cd-hero">
        <span className="cd-blob b1" /><span className="cd-blob b2" />
        <p className="cd-kick">Stronger together</p>
        <i className="cd-rule" /><h1><span>Consulting actuaries</span></h1><i className="cd-rule" /><h1><span>for group employee benefits</span></h1><i className="cd-rule" />
        <div className="cd-hero-img"><span className="cd-block red" /><img src={U("1758518731706-be5d5230e5a5", 2000)} alt="" /></div>
      </section>

      <section className="cd-mission">
        <span className="cd-blob b3" />
        <figure className="cd-mimg"><img src={U("1758691737543-09a1b2b715fa", 1400)} alt="" /></figure>
        <div><p className="cd-k">One mission</p><p>Set up and manage creative employee benefit programs <i className="dot r" /> that make you stand out as an employer, while respecting your budget. Our approach strengthens your position in the market <i className="dot b" /> and shows your commitment to your people&rsquo;s wellbeing. (Sample copy.)</p><a href="#" className="cd-btn l">Discover us</a></div>
      </section>

      <section className="cd-trust"><p>They trust us</p><div className="cd-logos-w"><div className="cd-logos">{Array.from({ length: 12 }, (_, i) => <span key={i}>Client logo placeholder</span>)}</div></div></section>

      <section className="cd-serv">
        <div className="cd-serv-h"><h2 className="cd-up">The services<br />we support you with</h2><p className="cd-up">Explore our full range of services, designed around your needs in employee benefits. We bring tailored solutions and recognised expertise to maximise value for you and your people.</p></div>
        <div className="cd-serv-g">
          <ul>{SERV.map(([t, d], i) => <li key={t} className={sv === i ? "is-on" : ""} onMouseEnter={() => setSv(i)}><h3><Hex n={i} />{t}</h3><p>{d}</p><span><small>0{i + 3} services</small>→</span></li>)}</ul>
          <figure className="cd-serv-img">{SERV.map(([, , img], i) => <img key={img} src={U(img, 1000)} alt="" className={i === sv ? "is-on" : ""} />)}</figure>
        </div>
      </section>

      <section className="cd-proc">
        <span className="cd-blob b4" />
        <p className="cd-k">Process</p><h2 className="cd-up">How will we help<br />your business?</h2><a href="#" className="cd-btn l">Free evaluation</a>
        <div className="cd-steps">{STEPS.map((s, i) => <article key={s} className="cd-step"><h4>0{i + 1}. {s}</h4><Hex n={i} /><p>At this stage we work through the details with you and document the options clearly before moving on. (Sample copy.)</p></article>)}</div>
      </section>

      <section className="cd-cta">
        <span className="cd-strip" />
        <div><h2 className="cd-up">Improve the pay<br />you offer your people</h2><p className="cd-up">See how competitive benefits can help you control costs and make your total offer more attractive. Take the first step with our team.</p><div className="cd-btns"><a href="#" className="cd-btn d">Free evaluation</a><a href="#" className="cd-btn t">Talk to an expert</a></div></div>
        <figure className="cd-cta-img"><img src={U("1681949287382-052ea3954a51", 1200)} alt="" /></figure>
      </section>

      <footer className="cd-foot"><span className="cd-red" /><div className="cd-foot-l"><Logo /><p>We bring our expertise and creativity to help clients get more from their employee benefits. (Fictional firm.)</p><a href="#" className="cd-in">in</a></div><nav>{["Home", "Group insurance", "Pension plans", "Related services", "About", "Contact"].map((n) => <a key={n} href="#">{n}</a>)}<small>Privacy policy · Terms · © 2026 Cordova Benefits, a fictional firm · Motion Library study</small></nav></footer>
    </div>
  );
}
