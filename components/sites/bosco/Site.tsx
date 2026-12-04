"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, CARD_IMG, LEGACY, TRUFFLES, COLLAGE, DISH, MEADOW } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Badge() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="bn-badge" viewBox="0 0 120 120" aria-hidden>
      <circle cx="60" cy="60" r="58" />
      <defs><path id={`b${id}`} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
      <text><textPath href={`#b${id}`}>BOSCO NERO · TARTUFI · DAL 1971 · </textPath></text>
      <path className="bn-badge-in" d="M44 70c4-14 10-20 16-20s12 6 16 20M52 70c2-6 5-10 8-10s6 4 8 10" />
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [tip, setTip] = useState(false);
  const [menu, setMenu] = useState(false);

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
      if (RM) return;
      gsap.fromTo(".bn-hero > img", { scale: 1.18 }, { scale: 1, duration: 3, ease: "power2.out" });
      gsap.from(".bn-hero h1 .bn-ln", { yPercent: 110, duration: 1.4, stagger: 0.12, ease: "power4.out", delay: 0.3 });
      gsap.from(".bn-card", { x: 60, opacity: 0, duration: 1.2, ease: "power3.out", delay: 1 });
      gsap.to(".bn-badge", { rotate: 360, duration: 24, repeat: -1, ease: "none" });
      gsap.to(".bn-hero > img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".bn-hero", start: "top top", end: "bottom top", scrub: true } });

      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const s = +el.dataset.speed!;
        gsap.fromTo(el, { y: 100 * s }, { y: -100 * s, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".bn-rise").forEach((el) => {
        gsap.from(el.querySelectorAll(".bn-ln"), { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 82%" } });
      });
      gsap.utils.toArray<HTMLElement>(".bn-reveal").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      // the dish turns slowly as it passes
      gsap.fromTo(".bn-dish img", { rotate: -40 }, { rotate: 40, ease: "none", scrollTrigger: { trigger: ".bn-partners", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".bn-meadow img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".bn-meadow", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const go = (d: number) => { setDir(d); setIdx((i) => (i + d + TRUFFLES.length) % TRUFFLES.length); };
  const tr = TRUFFLES[idx];

  return (
    <div className="bn" ref={root}>
      <header className="bn-head">
        <div className="bn-box">
          <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
            <svg viewBox="0 0 28 14" aria-hidden><path d="M1 3c3-2 5-2 8 0s5 2 8 0 5-2 8 0M1 11c3-2 5-2 8 0s5 2 8 0 5-2 8 0" /></svg>
          </button>
          <a href="#" aria-label="Basket" className="bn-cart"><svg viewBox="0 0 20 20" aria-hidden><path d="M2 3h3l2 10h9l2-7H6" /><circle cx="8" cy="17" r="1.4" /><circle cx="15" cy="17" r="1.4" /></svg><i>0</i></a>
        </div>
        <Badge />
      </header>
      <nav className={`bn-menu ${menu ? "is-on" : ""}`} aria-hidden={!menu}>
        {["Shop truffles", "For chefs", "Our story", "Journal", "Contact"].map((l) => <a key={l} href="#" onClick={() => setMenu(false)}>{l}</a>)}
      </nav>

      <section className="bn-hero">
        <img src={U(HERO, 2200)} alt="A stone villa with a bell tower above a field of grass" />
        <h1><span className="bn-ln">Rooted in Italian soil.</span><span className="bn-ln">Shared with the world.</span></h1>
        <aside className="bn-card">
          <div><h3>Black Winter Truffle</h3><p>Fresh black truffles with dark, chocolate-toned flesh and a deep aroma.</p></div>
          <img src={U(CARD_IMG, 300)} alt="" />
          <div className="bn-card-b"><span><small>Starting from</small>€ 000 <em>sample</em></span><a href="#">Discover</a></div>
        </aside>
      </section>

      <section className="bn-legacy">
        <div className="bn-legacy-txt bn-rise">
          <h2><span className="bn-ln">A legacy shaped by</span><span className="bn-ln">soil &amp; season</span></h2>
          <p>Three generations of hunting the same hills, with the same kind of dogs, at the same slow pace. Sample copy for a fictional family firm.</p>
        </div>
        <div className="bn-legacy-a" data-speed="0.4"><img className="bn-reveal" src={U(LEGACY[0], 900)} alt="A man and a brown dog walking in a forest" /></div>
        <div className="bn-legacy-b" data-speed="-0.3"><img className="bn-reveal" src={U(LEGACY[1], 900)} alt="Countryside with cypress trees through a window" /></div>
      </section>

      <section className="bn-carousel">
        <div className="bn-car-l bn-rise">
          <h2><span className="bn-ln">From Italy’s forests</span><span className="bn-ln">to the finest plates</span></h2>
          <p>Low in calories and rich in aroma, truffles reward patience: in the hunt, in the kitchen and at the table.</p>
        </div>
        <div className="bn-car-stage" aria-live="polite">
          {TRUFFLES.map((t, i) => (
            <div key={t.t} className={`bn-truffle ${i === idx ? "is-on" : ""}`} style={{ ["--d" as string]: dir }}>
              <img src={U(t.img, 900)} alt={t.t} />
            </div>
          ))}
          <span className="bn-orbit" data-speed="0.6" />
          <span className="bn-orbit bn-orbit-2" data-speed="-0.5" />
        </div>
        <div className="bn-car-r">
          <div key={tr.t} className="bn-car-txt">
            <h3>{tr.t}</h3>
            <em>{tr.l}</em>
            <p>{tr.d}</p>
          </div>
          <div className="bn-car-ctrl">
            <button onClick={() => go(-1)} aria-label="Previous truffle">←</button>
            <button onClick={() => go(1)} aria-label="Next truffle">→</button>
            <span>{String(idx + 1).padStart(2, "0")} / {String(TRUFFLES.length).padStart(2, "0")}</span>
            <a href="#">Discover</a>
          </div>
        </div>
      </section>

      <section className="bn-quality">
        <div className="bn-rise"><h2><span className="bn-ln">Discover what</span><span className="bn-ln">sets true quality</span><span className="bn-ln">apart</span></h2></div>
        <div className="bn-collage">
          {COLLAGE.map((c, i) => (
            <figure key={c.c} className={`bn-col bn-col-${i}`} data-speed={[0.2, -0.4, 0.5, -0.2][i]}>
              <img className="bn-reveal" src={U(c.img, 800)} alt="" />
              <figcaption>{c.c}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bn-partners">
        <div className="bn-partners-txt">
          <small>For restaurants &amp; hotels</small>
          <h2>Trusted by kitchens that care where things come from.</h2>
          <p>We work with chefs and hotels to deliver truffles chosen for origin, handling and peak freshness. Sample copy.</p>
          <a href="#" className="bn-btn">Talk to our team</a>
        </div>
        <div className="bn-dish">
          <img src={U(DISH, 900)} alt="A plate of pasta" />
          <button className="bn-hot" onClick={() => setTip(!tip)} onPointerEnter={() => setTip(true)} onPointerLeave={() => setTip(false)} aria-label="About this dish">i</button>
          <span className={`bn-tip ${tip ? "is-on" : ""}`}>Tagliolini, butter, 8 g of black truffle shaved at the table.</span>
        </div>
      </section>

      <section className="bn-meadow">
        <img src={U(MEADOW, 2200)} alt="A dog on green grass" />
        <nav className="bn-big">
          <a href="#">Our story</a>
          <a href="#">Our collection</a>
        </nav>
        <Badge />
        <p className="bn-foot">Bosco Nero is a fictional truffle house. Design replica for study, photos from Unsplash, prices are samples.</p>
      </section>
    </div>
  );
}
