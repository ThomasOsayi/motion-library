"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, ROOMS, MARQ, FACADE, CLOUD, EVENING, APART, SMALL, STAY } from "./content";
import { STOPS } from "./house";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [room, setRoom] = useState(0);
  const [stop, setStop] = useState(0);
  const [ap, setAp] = useState(0);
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

    // the 3D house loads when its section is near, and scroll drives the camera
    let house: { set: (v: number) => void; dispose: () => void } | null = null;
    let progress = 0;
    let dead = false;
    const io = new IntersectionObserver((e) => {
      if (!e[0].isIntersecting || house) return;
      import("./house").then(({ mountHouse }) => { if (dead) return; house = mountHouse(canvas.current!); house.set(progress); });
    }, { rootMargin: "100% 0px" });
    io.observe(canvas.current!);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ".hl-walk", start: "top top", end: () => "+=" + innerHeight * (STOPS.length - 1) * 0.9, pin: true, scrub: true,
        onUpdate: (s) => { progress = s.progress; house?.set(progress); setStop(Math.round(progress * (STOPS.length - 1))); R.style.setProperty("--walk", String(progress)); },
      });
      gsap.utils.toArray<HTMLElement>(".hl-ap-txt").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 60%", end: "bottom 60%", onToggle: (s) => s.isActive && setAp(i) });
      });
      if (RM) return;

      gsap.from(".hl-hero h1 span", { yPercent: 100, duration: 1.4, stagger: 0.1, ease: "power4.out", delay: 0.2 });
      gsap.from(".hl-hero-meta span", { opacity: 0, y: 14, duration: 1, stagger: 0.08, delay: 0.7, ease: "power3.out" });
      gsap.fromTo(".hl-hero img", { scale: 1.15 }, { scale: 1, duration: 2.4, ease: "power2.out" });

      // rooms card: grows from an inset card to nearly full width as it arrives
      gsap.fromTo(".hl-rooms-card", { width: "62%", borderRadius: 40 }, { width: "97%", borderRadius: 18, ease: "none", scrollTrigger: { trigger: ".hl-rooms", start: "top bottom", end: "top top", scrub: true } });

      // brand marquee with a photo that grows from the middle to fill the screen
      gsap.timeline({ scrollTrigger: { trigger: ".hl-marq", start: "top top", end: "+=140%", pin: true, scrub: 1 } })
        .to(".hl-marq-row", { xPercent: -30, ease: "none", duration: 1 }, 0)
        .fromTo(".hl-marq-img", { width: "26vw", height: "36vh", borderRadius: 6 }, { width: "100vw", height: "100vh", borderRadius: 0, ease: "power2.in", duration: 1 }, 0)
        .to(".hl-marq-row", { opacity: 0, duration: 0.25 }, 0.7);

      gsap.from(".hl-study-card h2 .hl-l", { yPercent: 100, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".hl-study", start: "top 70%" } });
      gsap.fromTo(".hl-study-img img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".hl-study", start: "top bottom", end: "bottom top", scrub: true } });

      // clouds part, words come through the fog
      gsap.timeline({ scrollTrigger: { trigger: ".hl-cloud", start: "top top", end: "+=100%", pin: true, scrub: 1 } })
        .to(".hl-cloud img", { scale: 1.6, opacity: 0, ease: "none", duration: 1 }, 0)
        .fromTo(".hl-cloud h2 .hl-w", { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", stagger: 0.08, duration: 0.4 }, 0.2);
      gsap.fromTo(".hl-evening-img", { width: "46%" }, { width: "100%", ease: "none", scrollTrigger: { trigger: ".hl-evening", start: "top 80%", end: "bottom bottom", scrub: true } });

      gsap.utils.toArray<HTMLElement>(".hl-small img").forEach((el, i) => {
        gsap.fromTo(el, { y: 140 + i * 60 }, { y: -140 - i * 40, ease: "none", scrollTrigger: { trigger: ".hl-grand", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".hl-grand h2 .hl-l", { yPercent: 100, stagger: 0.1, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ".hl-grand h2", start: "top 80%" } });
      gsap.fromTo(".hl-stay img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".hl-stay", start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.from(".hl-foot-card", { y: 120, opacity: 0, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: ".hl-foot", start: "top 70%" } });
      // triggers above were made out of page order; sort so pin spacing is counted
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, R);
    return () => { dead = true; io.disconnect(); ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); house?.dispose(); };
  }, []);

  const cur = STOPS[stop];

  return (
    <div className="hl" ref={root}>
      <header className="hl-head">
        <a href="#" className="hl-logo">HALF / LIGHT</a>
        <button className="hl-menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu}>{menu ? "Close" : "Menu"} <i /><i /></button>
      </header>
      <nav className={`hl-menu ${menu ? "is-on" : ""}`} aria-hidden={!menu}>
        {["Residence", "Stays", "Tour", "Contact"].map((l, i) => (
          <a key={l} href="#" onClick={() => setMenu(false)} style={{ transitionDelay: `${menu ? 0.15 + i * 0.05 : 0}s` }}><span>{l}</span><span>{l}</span></a>
        ))}
      </nav>

      <section className="hl-hero">
        <img src={U(HERO, 2200)} alt="A modern house lit up at dusk" />
        <div className="hl-hero-top">
          <h1><span>Space,</span><span>held.</span></h1>
          <div className="hl-hero-links"><a href="#tour">Explore residence →</a><a href="#tour">Walk the house →</a></div>
        </div>
        <div className="hl-hero-meta"><span>Featured residence</span><span>Private house</span><span>2026</span><span>Explore</span></div>
        <p className="hl-hero-cap">A house is more than its walls. It is how the light moves through it.</p>
      </section>

      <section className="hl-rooms">
        <div className="hl-rooms-card">
          {ROOMS.map((r, i) => <img key={r.t} className={i === room ? "is-on" : ""} src={U(r.img, 2000)} alt={`${r.t} room`} />)}
          <div className="hl-rooms-ui">
            <span>{pad(room + 1)} / {pad(ROOMS.length)} · {ROOMS[room].t}</span>
            <div>
              <button aria-label="Previous room" onClick={() => setRoom((room + ROOMS.length - 1) % ROOMS.length)}>←</button>
              <button aria-label="Next room" onClick={() => setRoom((room + 1) % ROOMS.length)}>→</button>
            </div>
          </div>
        </div>
      </section>

      <section className="hl-marq">
        <div className="hl-marq-row" aria-hidden>{Array.from({ length: 4 }).map((_, i) => <span key={i}>HALF / LIGHT&nbsp;</span>)}</div>
        <div className="hl-marq-img"><img src={U(MARQ, 2000)} alt="The house in daylight" /></div>
      </section>

      <section className="hl-walk" id="tour">
        <canvas ref={canvas} className="hl-canvas" />
        <div className="hl-walk-ui">
          <div className="hl-walk-txt">
            <small>— Structure</small>
            <h3 key={cur.t}>{cur.t}</h3>
            <p>{cur.s}</p>
          </div>
          <b className="hl-walk-n">{pad(stop + 1)}<small>of {pad(STOPS.length)}</small></b>
          <div className="hl-walk-bar"><i />{STOPS.map((s, i) => <em key={s.t} className={i <= stop ? "is-on" : ""} style={{ left: `${(i / (STOPS.length - 1)) * 100}%` }} />)}</div>
        </div>
        <ul className="hl-walk-dots">{STOPS.map((s, i) => <li key={s.t} className={i === stop ? "is-on" : ""} />)}</ul>
      </section>

      <section className="hl-study">
        <div className="hl-study-card">
          <h2><span className="hl-l">A study in</span><span className="hl-l">form, light</span><span className="hl-l">and proportion.</span></h2>
          <p>Two floors, one long line. The upper storey reaches out over the terrace to shade the glass below.</p>
        </div>
        <div className="hl-study-img"><img src={U(FACADE, 1400)} alt="A stone-clad house at dusk" /></div>
      </section>

      <section className="hl-cloud">
        <img src={U(CLOUD, 2000)} alt="" />
        <h2>{"Rooms that hold the evening light.".split(" ").map((w, i) => <span key={i} className="hl-w">{w} </span>)}</h2>
      </section>
      <section className="hl-evening"><img className="hl-evening-img" src={U(EVENING, 2000)} alt="A living room in warm evening light" /></section>

      <section className="hl-apart">
        <div className="hl-ap-pin">
          {APART.map((a, i) => <img key={a.t} className={i === ap ? "is-on" : ""} src={U(a.img, 1400)} alt={a.k} />)}
          <small className="hl-ap-n">Inside the house <b>{pad(ap + 1)}</b> / {pad(APART.length)}</small>
        </div>
        <div className="hl-ap-list">
          {APART.map((a, i) => (
            <article key={a.t} className={`hl-ap-txt ${i === ap ? "is-on" : ""}`}>
              <img className="hl-ap-mob" src={U(a.img, 900)} alt="" />
              <small>{a.k}</small>
              <h2>{a.t}</h2>
              <p>{a.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hl-grand">
        <h2><span className="hl-l">Not every space</span><span className="hl-l">needs to be grand.</span></h2>
        <div className="hl-small">{SMALL.map((s) => <img key={s} src={U(s, 600)} alt="" />)}</div>
      </section>

      <section className="hl-stay">
        <img src={U(STAY, 2200)} alt="A modern house glowing at night" />
        <div className="hl-stay-in">
          <h2>A different<br />way to stay.</h2>
          <a href="#">Step inside →</a>
        </div>
      </section>

      <footer className="hl-foot">
        <div className="hl-foot-card">
          <div className="hl-foot-top"><b>HALF / LIGHT</b><span>Space, held.</span></div>
          <h2>Space,<br />held.</h2>
          <p>Houses shaped by architecture, light and material.</p>
          <div className="hl-foot-links">{["Residence", "Stays", "Tour", "Contact"].map((l) => <a key={l} href="#">{l}</a>)}</div>
          <small>Half / Light is a fictional studio. Design replica for study, photos from Unsplash, house modelled in three.js.</small>
        </div>
      </footer>
    </div>
  );
}
