"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const GAL = ["1502005229762-cf1b2da7c5d6", "1679797850019-3d0d8659a695", "1649083048597-d7b4f1e8a386", "1593696140826-c58b021acf8b", "1724582586529-62622e50c0b3"];
const PROJ: [string, string, string, string][] = [
  ["Linden", "2025", "1600585154340-be6161a56a0c", "a"],
  ["Ochre", "2025", "1502005097973-6a7082348e28", "b"],
  ["Small House", "2024", "1649083048269-8bfb755e7b87", "c"],
  ["Westgate Residence", "2019", "1682184805271-11671b7ecf4c", "d"],
];
const PARTNERS: [string, string, string][] = [
  ["Partner studio one", "Architecture", "1758957701419-2c6e266f7988"],
  ["Partner two", "Tapware", "1649083048337-4aeb6dda80bb"],
  ["Partner three", "Interiors", "1646987916641-1f3c8992daa2"],
  ["Partner four", "Appliances", "1602872029708-84d970d3382b"],
  ["Partner five", "Windows and doors", "1554995207-c18c203602cb"],
];

const Mark = () => <svg className="ho-mark" viewBox="0 0 24 24" aria-hidden><path d="M2 3h6v6H2zM16 3h6v6h-6zM9 10h6v4H9zM2 15h6v6H2zM16 15h6v6h-6z" fill="currentColor" /></svg>;
const Word = ({ c = "" }: { c?: string }) => <svg className={`ho-word ${c}`} viewBox="0 0 1336 396" aria-label="Hollis"><text x="-14" y="370" textLength="1362" lengthAdjust="spacingAndGlyphs">Hollis</text></svg>;
const B = ({ t }: { t: string }) => <p className="ho-bul"><i />{t}</p>;
const Lines = ({ t, c = "" }: { t: string; c?: string }) => <p className={`ho-lines ${c}`}>{t.split(" ").map((w, i) => <span key={i}><span className="ho-wm"><span>{w}</span></span>{" "}</span>)}</p>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [gi, setGi] = useState(0);
  const [pi, setPi] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const DESK = matchMedia("(min-width: 900px)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".ho-hero .ho-word text", { yPercent: 40, opacity: 0, duration: 1.4, ease: "power4.out", delay: 0.15 });
      gsap.from(".ho-hero .ho-bul, .ho-hero-foot span", { opacity: 0, y: 10, duration: 0.8, stagger: 0.08, delay: 0.6 });
      // inset hero film opens to full bleed
      gsap.fromTo(".ho-film", { clipPath: "inset(0% 3% 0% 3%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".ho-film", start: "top bottom", end: "top 20%", scrub: true } });
      gsap.fromTo(".ho-film img", { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ho-film", start: "top bottom", end: "bottom top", scrub: true } });
      // pinned gallery: frame grows, side words drift out, photos swap with progress
      if (DESK) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".ho-gal", start: "top top", end: "+=1300", scrub: true, pin: ".ho-gal-in", onUpdate: (s) => { setGi(Math.min(GAL.length - 1, Math.floor(s.progress * GAL.length))); } } });
        tl.fromTo(".ho-gal-frame", { width: 285, height: 180 }, { width: 570, height: 500, ease: "none" }, 0)
          .fromTo(".ho-gal-l", { x: 300 }, { x: 0, ease: "none" }, 0)
          .fromTo(".ho-gal-r", { x: -300 }, { x: 0, ease: "none" }, 0);
      }
      gsap.utils.toArray<HTMLElement>(".ho-lines").forEach((p) => gsap.from(p.querySelectorAll(".ho-wm > span"), { yPercent: 110, duration: 0.9, stagger: 0.012, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 85%" } }));
      gsap.utils.toArray<HTMLElement>(".ho-h2").forEach((h) => gsap.from(h.querySelectorAll(".ho-wm > span"), { yPercent: 110, duration: 1, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 88%" } }));
      gsap.utils.toArray<HTMLElement>(".ho-par img").forEach((im) => gsap.fromTo(im, { yPercent: -8, scale: 1.12 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
      if (DESK) {
        gsap.fromTo(".ho-cards .c-a, .ho-cards .c-d", { y: 120 }, { y: -60, ease: "none", scrollTrigger: { trigger: ".ho-cards", start: "top bottom", end: "bottom top", scrub: true } });
      }
      gsap.from(".ho-aw li", { opacity: 0, y: 16, duration: 0.6, stagger: 0.06, scrollTrigger: { trigger: ".ho-aw", start: "top 85%" } });
      gsap.from(".ho-foot .ho-word text", { yPercent: 60, duration: 1.4, ease: "power4.out", scrollTrigger: { trigger: ".ho-foot", start: "top 92%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const H2 = ({ t }: { t: string }) => <h2 className="ho-h2">{t.split(" ").map((w, i) => <span key={i}><span className="ho-wm"><span>{w}</span></span>{" "}</span>)}</h2>;

  return (
    <div className="ho" ref={root}>
      <header className="ho-head">
        <a href="#" aria-label="Hollis home"><Mark /></a>
        <div className={`ho-menu${menu ? " is-open" : ""}`}>
          <button onClick={() => setMenu(!menu)}><span>{menu ? "Close" : "Menu"}</span><i /></button>
          <nav>{["Home", "Projects", "About", "Expertise", "For Architects", "Contact"].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}<p>000 000 000<br />hello@hollis.example</p></nav>
        </div>
        <a href="#" className="ho-talk">Let&rsquo;s Talk</a>
      </header>

      <section className="ho-hero">
        <div className="ho-tag"><B t="A Hollis home is more than bricks and mortar." /><p>It&rsquo;s crafted, personal and shaped around you.</p></div>
        <Word />
        <div className="ho-hero-foot"><span>EST. (SAMPLE)</span><span>YOUR CITY</span></div>
      </section>
      <figure className="ho-film"><img src={U("1502005229762-cf1b2da7c5d6", 2200)} alt="" /></figure>

      <section className="ho-gal">
        <div className="ho-gal-in">
          <p className="ho-gal-t">EST. (SAMPLE)</p>
          <p className="ho-gal-l">Bespoke</p>
          <div className="ho-gal-frame">{GAL.map((g, i) => <img key={g} src={U(g, 1200)} alt="" className={i === gi ? "is-on" : ""} />)}</div>
          <p className="ho-gal-r">Luxury</p>
          <p className="ho-gal-b">YOUR CITY</p>
        </div>
      </section>

      <section className="ho-intro">
        <H2 t="Our guiding values" />
        <B t="Philosophy" />
        <div className="ho-col">
          <Lines t="Our homes go beyond construction. They are measured responses to how people live: Refined, never ornamental. Considered through every stage. Complexity handled quietly so each room feels effortless." />
          <Lines t="These are homes that speak without words. Like any bespoke object made to endure, they carry a sense of quiet confidence. Expressive without excess, defined by quality." />
          <figure className="ho-par v1"><img src={U("1675352306826-389b0718edb6", 1100)} alt="" /></figure>
        </div>
      </section>

      <section className="ho-intro is-proj">
        <H2 t="Featured Projects" />
        <B t="Go beyond bricks and mortar" />
        <div className="ho-col">
          <Lines t="Our projects are the result of trust, close collaboration and an uncompromising focus on quality. We take on a limited number of projects at any one time, so each home receives the time, focus and care it deserves." />
          <Lines t="As a family-owned builder (sample copy), we bring continuity, accountability and proven capability to every project. The result is a portfolio of homes defined by precision, care and quiet excellence." />
          <a href="#" className="ho-ul">See all projects</a>
        </div>
      </section>

      <section className="ho-cards">
        <a href="#" className="ho-card c-hero"><figure className="ho-par"><img src={U("1649083048770-82e8ffd80431", 1400)} alt="" /></figure><p><span>Calder</span><span>2025</span></p></a>
        {PROJ.map(([n, y, img, k]) => <a key={n} href="#" className={`ho-card c-${k}`}><figure className="ho-par"><img src={U(img, 1200)} alt="" /></figure><p><span>{n}</span><span>{y}</span></p></a>)}
      </section>

      <section className="ho-partners">
        <div className="ho-pl">
          <B t="Our partners" />
          <Lines t="Hollis partners with studios and makers who share our standards. Our relationships are built on trust, detail and shared respect for design." c="sm" />
          <ul>{PARTNERS.map(([n, r], i) => <li key={n} className={i === pi ? "is-on" : ""} onMouseEnter={() => setPi(i)} onClick={() => setPi(i)}><span>{n}</span><span>{r}</span></li>)}</ul>
        </div>
        <div className="ho-pr">
          <div className="ho-ptrack" style={{ transform: `translateX(${-pi * 103}%)` }}>{PARTNERS.map(([, , img]) => <figure key={img}><img src={U(img, 1300)} alt="" /></figure>)}</div>
          <p><span>{pi + 1}/{PARTNERS.length}</span><span>{PARTNERS[pi][1]} partner (placeholder)</span></p>
        </div>
      </section>

      <section className="ho-quote">
        <p className="ho-q">&ldquo;Sample client quote. Replace with words from a real homeowner about building with Hollis.&rdquo;</p>
        <B t="Client name, project name (placeholder)" />
      </section>

      <section className="ho-stories">
        <div className="ho-sl"><B t="Client stories" /><p>Take a look at the people behind the projects. Each story reflects a shared process grounded in trust, clear communication and respect for detail, collaborations shaped over time.</p></div>
        <div className="ho-sr">
          {[["Client pair one", "Project one", "1581141849291-1125c7b692b5"], ["Client pair two", "Project two", "1593696140826-c58b021acf8b"]].map(([a, b, img]) => <a href="#" key={a} className="ho-vid"><p><span>{a}</span><span>{b}</span></p><figure className="ho-par"><img src={U(img, 1300)} alt="" /><svg viewBox="0 0 95 95" aria-hidden><circle cx="47.5" cy="47.5" r="46" fill="rgba(255,255,255,.15)" stroke="#fff" /><path d="M40 33l22 14.5L40 62z" fill="#fff" /></svg></figure></a>)}
        </div>
      </section>

      <section className="ho-aw">
        <B t="Awards" />
        <ul>{[1, 2, 3, 4].map((n) => <li key={n}><span>Award body placeholder</span><span>Award category placeholder</span><span>&rsquo;00</span></li>)}</ul>
      </section>

      <footer className="ho-foot">
        <div className="ho-ft">
          <div><Mark /><nav>{["About", "Projects", "Expertise", "For Architects", "Contact"].map((n) => <a key={n} href="#">{n}</a>)}</nav></div>
          <div className="ho-soc"><a href="#">Social one ↗</a><a href="#">Social two ↗</a><B t="Recently completed" /><figure><img src={U("1649083048597-d7b4f1e8a386", 800)} alt="" /><span>Linden</span></figure></div>
        </div>
        <Word c="w" />
        <p className="ho-legal"><span>© 2026 Hollis, a fictional builder</span><span>Motion Library study</span></p>
      </footer>
    </div>
  );
}
