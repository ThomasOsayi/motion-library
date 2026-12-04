"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const CARDS = [
  { t: "Events", p: "Ways to gather beyond the table", img: "1761792288308-a63cb90319af", bw: true },
  { t: "Gallery", p: "Where atmosphere is built through time and presence", img: "1764685808707-572513bd3147" },
  { t: "Gift Cards", p: "Passed along, meant to be shared", img: "1676471926534-d5c9771909fa" },
  { t: "Menu", p: "A tide that moves through the plate", img: "1750943036999-81e666b2296c" },
];
const Dot = () => <i className="cd-dot">→</i>;
const Lines = ({ t, c = "cd-ln" }: { t: string[]; c?: string }) => <>{t.map((l) => <span key={l} className="cd-lm"><span className={c}>{l}</span></span>)}</>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.08 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const ctx = gsap.context(() => {
      // pill header turns light over cream sections
      gsap.utils.toArray<HTMLElement>("[data-light]").forEach((el) => ScrollTrigger.create({ trigger: el, start: "top 40px", end: "bottom 40px", toggleClass: { targets: ".cd-head", className: "is-light" } }));
      if (RM) return;
      gsap.fromTo(".cd-hero-bg img", { scale: 1.25 }, { scale: 1.05, duration: 3, ease: "power3.out" });
      gsap.from(".cd-hero h1 .cd-ln", { yPercent: 110, duration: 1.4, stagger: 0.12, ease: "power4.out", delay: 0.4 });
      gsap.from(".cd-hero-sub", { opacity: 0, duration: 1.2, delay: 1.1 });
      gsap.from(".cd-head", { y: -80, duration: 1.2, ease: "power3.out", delay: 0.2 });
      gsap.to(".cd-hero-bg", { yPercent: 25, ease: "none", scrollTrigger: { trigger: ".cd-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".cd-hero h1", { yPercent: -60, opacity: 0, ease: "none", scrollTrigger: { trigger: ".cd-hero", start: "top top", end: "bottom top", scrub: true } });

      // full-bleed photos drift slower than the page and shed their scale
      gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
        gsap.fromTo(el.querySelector("img"), { yPercent: -12, scale: 1.18 }, { yPercent: 12, scale: 1.02, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".cd-h2").forEach((el) => {
        gsap.from(el.querySelectorAll(".cd-ln"), { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 24, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });
      gsap.fromTo(".cd-split-panel", { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", ease: "power2.out", scrollTrigger: { trigger: ".cd-split", start: "top 80%", end: "top 20%", scrub: true } });
      gsap.fromTo(".cd-split-img img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".cd-split", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".cd-card", { y: 120, opacity: 0, duration: 1.2, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".cd-slider", start: "top 75%" } });
      gsap.fromTo(".cd-about-img", { clipPath: "inset(18% 18% 18% 18%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".cd-about", start: "top 85%", end: "center 55%", scrub: true } });
      gsap.fromTo(".cd-about-img img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".cd-about", start: "top bottom", end: "bottom top", scrub: true } });
      // the green contact card rises over the video and grows
      gsap.fromTo(".cd-contact-card", { y: 260, scale: 0.9 }, { y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".cd-contact", start: "top bottom", end: "center center", scrub: true } });
      gsap.from(".cd-word span", { yPercent: 100, duration: 1.4, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: ".cd-word", start: "top 95%" } });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="cd" ref={root}>
      <header className="cd-head">
        <a href="#" className="cd-book">Book now</a>
        <a href="#" className="cd-logo">CARDÓN</a>
        <button className={`cd-burger${open ? " is-x" : ""}`} aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
        <nav className={`cd-drop${open ? " is-open" : ""}`}>{["Home", "Events", "Menu", "Gallery", "Location", "About"].map((n) => <a key={n} href="#" onClick={() => setOpen(false)}>{n}</a>)}<span><a href="#">Instagram ↗</a><a href="#">Gift cards ↗</a></span></nav>
      </header>

      <section className="cd-hero">
        <div className="cd-hero-bg"><img src={U("1705948730553-3ea0c89ae6fb", 2200)} alt="" /></div>
        <h1><Lines t={["Shaped by sea.", "Grounded", "in land"]} /></h1>
        <p className="cd-hero-sub"><span>a reflection between</span><span>sea and desert</span></p>
      </section>

      <section className="cd-ti">
        <figure className="cd-full" data-par><img src={U("1784391170050-2a027328b774", 2200)} alt="" /></figure>
        <div className="cd-ti-t"><p className="cd-k" data-fade>Sea and desert</p><h2 className="cd-h2 is-xl"><Lines t={["Cardón, where", "gathering", "comes naturally"]} /></h2></div>
        <div className="cd-ti-p" data-fade><p>Guided by time, light and movement. A coastal kitchen rooted in territory, led by warmth and made to be shared.</p><a href="#" className="cd-link">Explore more <Dot /></a></div>
      </section>

      <section className="cd-split">
        <figure className="cd-split-img"><img src={U("1676471932681-45fa972d848a", 1400)} alt="" /></figure>
        <div className="cd-split-panel">
          <p className="cd-k">Menu</p>
          <h2 className="cd-h2"><Lines t={["Flavors that", "hold the moment"]} /></h2>
          <div className="cd-split-b" data-fade><p>The desert is not empty, it is pure life. It is the silence speaking, it is resistance made beautiful. Every leaf, every root is an act of quiet determination.</p><a href="#" className="cd-link">View full menu <Dot /></a></div>
        </div>
      </section>

      <section className="cd-fi"><figure className="cd-full" data-par><img src={U("1794843655183-8e7751dc1ef8", 2200)} alt="" /></figure></section>

      <section className="cd-intro" data-light>
        <p className="cd-k">Nature retreat</p>
        <div><h2 className="cd-h2"><Lines t={["Where the kitchen", "moves with the", "landscape. Discover our", "restaurant in nature"]} /></h2>
          <p className="cd-p" data-fade>Around the table, Cardón comes to life. Good company, shared plates and moments that linger.</p>
          <a href="#" className="cd-link" data-fade>Explore gallery <Dot /></a></div>
      </section>

      <section className="cd-slider" data-light>
        <div className="cd-track" style={{ transform: `translateX(calc(${-slide} * var(--cw)))` }}>
          {CARDS.map((c) => (
            <article key={c.t} className={`cd-card${c.bw ? " is-bw" : ""}`}>
              <img src={U(c.img, 900)} alt="" />
              <h3>{c.t}</h3>
              <div><p>{c.p}</p><a href="#" className="cd-link">Explore more <Dot /></a></div>
            </article>
          ))}
        </div>
        <div className="cd-arrows"><button aria-label="Previous" onClick={() => setSlide(Math.max(0, slide - 1))}>←</button><span><i style={{ width: `${((slide + 3) / CARDS.length) * 100}%` }} /></span><button aria-label="Next" onClick={() => setSlide(Math.min(CARDS.length - 3, slide + 1))}>→</button></div>
      </section>

      <section className="cd-about" data-light>
        <p className="cd-k">About</p>
        <figure className="cd-about-img"><img src={U("1663530761401-15eefb544889", 900)} alt="" /></figure>
        <div className="cd-about-t"><h2 className="cd-h2"><Lines t={["Hospitality", "that feels", "natural"]} /></h2>
          <div data-fade><p className="cd-p">Cardón is part of a small, fictional restaurant group focused on thoughtful dining, where each place responds to its setting and the way people come together.</p><a href="#" className="cd-link">About the group <Dot /></a></div></div>
      </section>

      <section className="cd-contact">
        <figure className="cd-full" data-par><img src={U("1764685808647-7207f6196bb7", 2200)} alt="" /></figure>
        <div className="cd-contact-card">
          <p className="cd-k">Contact and location</p>
          <div className="cd-cc-g"><h2>A meeting point,<br />naturally</h2><div><p>Hours 5:00 PM – 11:00 PM</p><p>Weekends 12:00 PM – 4:00 PM<br />Phone 000 000 0000</p><p>1 Camino Sample, Punta Fictional</p></div></div>
        </div>
      </section>

      <footer className="cd-foot" data-light>
        <div className="cd-foot-g">
          <figure><img src={U("1621494268492-d01b98eba7e4", 600)} alt="" /></figure>
          <div><p className="cd-p">Driven by a passion for cooking and genuine hospitality, we create memorable dining experiences rooted in place. A fictional brand for a design study.</p><a href="#" className="cd-link">The group <Dot /></a></div>
          <nav><p className="cd-k">Navigation</p>{["Events", "Menu", "Gallery", "Location", "About"].map((n) => <a key={n} href="#">{n}</a>)}<a href="#">Instagram ↗</a><a href="#">Gift cards ↗</a></nav>
          <form onSubmit={(e) => e.preventDefault()}><p className="cd-k">Newsletter</p><input placeholder="Email" /><input placeholder="First name" /><input placeholder="Last name" /><button className="cd-link">Subscribe <Dot /></button></form>
        </div>
        <h2 className="cd-word" aria-label="Cardón">{"CARDÓN".split("").map((c, i) => <span key={i}>{c}</span>)}</h2>
        <div className="cd-foot-bot"><span>Cardón © 2026, a fictional restaurant</span><a href="#">Privacy notice</a></div>
      </footer>
    </div>
  );
}
