"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

const ROT: [string, string][] = [["Individual psychotherapy", "and psychoanalysis"], ["Couples therapy", "and relational work"], ["Diagnostic consultation", "and next steps"], ["Workshops", "for groups and teams"]];
const SERV: [string, string, string][] = [
  ["Individual psychotherapy\nand psychoanalysis", "One-to-one work to understand patterns in thoughts, feelings and relationships. (Sample description.)", "1495914510314-ba3164b1321f"],
  ["Couples therapy", "A calm space to slow recurring cycles, improve communication and rebuild connection. (Sample description.)", "1536180838057-b604200e6f36"],
  ["Diagnostic consultation", "A short series to clarify concerns and next steps, with clear feedback and a tailored plan. (Sample description.)", "1574015974293-817f0ebebb74"],
  ["Consultations and treatment\nfor specific concerns", "Focused, paced care with an emphasis on stability and grounding skills. (Sample description.)", "1612928414075-bc722ade44f1"],
];

/* two photos layered as a double exposure; the top one breathes in and out */
const Dbl = ({ a, b, c = "" }: { a: string; b: string; c?: string }) => <figure className={`du-dbl ${c}`}><img src={U(a)} alt="" /><img src={U(b)} alt="" className="top" /></figure>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [r, setR] = useState(0);
  const [hov, setHov] = useState(-1);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const id = RM ? 0 : window.setInterval(() => setR((x) => (x + 1) % ROT.length), 2200);
    const onMove = (e: MouseEvent) => { const p = R.querySelector<HTMLElement>(".du-peek"); if (p) gsap.to(p, { x: e.clientX + 24, y: e.clientY - 120, duration: 0.5, ease: "power3.out" }); };
    if (FINE) addEventListener("mousemove", onMove);
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".du-word path, .du-word text", { yPercent: 100, opacity: 0, duration: 1.4, ease: "power4.out", delay: 0.3 });
      gsap.utils.toArray<HTMLElement>(".du-dbl .top").forEach((t) => gsap.fromTo(t, { opacity: 0.25 }, { opacity: 0.75, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" }));
      gsap.to(".du-hero .du-dbl", { scale: 1.08, ease: "none", scrollTrigger: { trigger: ".du-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.fromTo(".du-big", { clipPath: "inset(12% 8% 12% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".du-big", start: "top bottom", end: "top 20%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".du-lines").forEach((p) => gsap.from(p, { opacity: 0, y: 24, duration: 1, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 85%" } }));
      gsap.from(".du-row", { opacity: 0, y: 30, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".du-list", start: "top 80%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); clearInterval(id); removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="du" ref={root}>
      <header className="du-head">
        <a href="#">Duet Therapy</a>
        <nav><a href="#about">About</a><a href="#services">Services</a><a href="#">Workshops</a></nav>
        <button onClick={() => setMenu(!menu)}>{menu ? "Close" : "Contact"}</button>
      </header>
      <nav className={`du-menu${menu ? " is-open" : ""}`}>{["About", "Services", "Workshops", "Contact"].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}</nav>

      <section className="du-hero">
        <Dbl a="1536180931879-fd2d652efddc" b="1633381521050-26bb467d9d5a" />
        <svg className="du-word" viewBox="0 0 1390 126" aria-label="Duet Therapy"><text x="0" y="118" textLength="1060" lengthAdjust="spacingAndGlyphs">DUET THERAPY</text><text x="1100" y="52" className="sm" textLength="80" lengthAdjust="spacingAndGlyphs">DTG</text><path d="M1100 62h80" stroke="#fff" strokeWidth="5" /></svg>
      </section>

      <section className="du-rot">
        <p key={r} className="du-rot-t"><b>{ROT[r][0]}</b><span>{ROT[r][1]}</span></p>
      </section>

      <section className="du-bigw"><Dbl a="1690376647869-45b2e9987018" b="1574015974293-817f0ebebb74" c="du-big" /></section>

      <section className="du-about" id="about">
        <p className="du-lab">About</p>
        <p className="du-lines du-lead">Duet Therapy is a fictional psychoanalytic practice, offering collaborative care for adults and couples. Our approach is contemporary, psychodynamic and relational. In sessions we explore patterns in thoughts, feelings and relationships, at a pace that feels safe and sustainable, so that insight can turn into real-life change.</p>
      </section>

      <section className="du-sq">
        <Dbl a="1517462964-21fdcec3f25b" b="1495914510314-ba3164b1321f" c="du-sqimg" />
        <div className="du-lines du-small"><p>Each clinician balances practical tools with deeper exploration, combining grounding and communication skills with attention to the patterns that shape behaviour and relationships.</p><p>We aim to create a space where curiosity replaces self-judgment and where small insights become new ways of responding in daily life.</p><p>The goal is lasting growth, steadier relationships and a more flexible way of living. (Sample copy.)</p></div>
      </section>

      <section className="du-services" id="services">
        <p className="du-lab">Services</p>
        <p className="du-lines du-lead">Services include individual psychotherapy, couples therapy and consultations. Intake begins with a conversation to understand what is happening now, what has helped before and what matters most at this stage of life. This first meeting is a chance to slow down, clarify goals and sense whether the fit feels right.</p>
        <div className="du-list" onMouseLeave={() => setHov(-1)}>
          {SERV.map(([t, d], i) => <article key={t} className={`du-row${hov === i ? " is-on" : ""}`} onMouseEnter={() => setHov(i)}><span>{String(i + 1).padStart(2, "0")}</span><h3>{t.split("\n").map((l) => <span key={l}>{l}</span>)}</h3><p>{d}</p></article>)}
        </div>
      </section>
      <figure className={`du-peek${hov >= 0 ? " is-on" : ""}`} aria-hidden>{SERV.map(([, , img], i) => <img key={img} src={U(img, 500)} alt="" className={i === hov ? "is-on" : ""} />)}</figure>

      <footer className="du-foot"><span>©2026</span><a href="#">Terms of Service</a><a href="#">Privacy Policy</a><span className="du-c">Motion Library study · fictional practice</span></footer>
    </div>
  );
}
