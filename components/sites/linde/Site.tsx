"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, GROW1, APTS, HOST, HOST_ROOM, BELIEVE, TOWN, TOWN2 } from "./content";

gsap.registerPlugin(ScrollTrigger);

const words = (t: string, cls = "ld-w") => t.split(" ").map((w, i) => <span key={i} className={cls}>{w} </span>);

function Specs({ m, p, park }: { m: number; p: number; park: boolean }) {
  return (
    <span className="ld-specs">
      <span><svg viewBox="0 0 12 12"><path d="M1 4V1h3M8 1h3v3M11 8v3H8M4 11H1V8" /></svg>{m} m²</span>
      <span><svg viewBox="0 0 12 12"><circle cx="6" cy="3" r="2" /><path d="M2 11c0-3 2-5 4-5s4 2 4 5" /></svg>{p}</span>
      {park && <span>Free parking</span>}
    </span>
  );
}

// line-drawn objects that drift past the pinned line: original drawings, not cut-out photos
function Objects() {
  return (
    <svg className="ld-objs" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <g className="ld-window"><path pathLength={1} d="M520 860V360c0-110 90-200 200-200s200 90 200 200v500M560 860V370c0-90 72-160 160-160s160 70 160 160v490M720 210v650M560 520h320M500 860h440" /></g>
      <g className="ld-o ld-o1" data-x="-120" data-y="-260"><path d="M640 520c-40 0-60 30-60 70s30 70 60 80h40c30-10 60-40 60-80s-20-70-60-70zM650 520v-30h20v30" /><path d="M600 590h120" /></g>
      <g className="ld-o ld-o2" data-x="180" data-y="-200"><path d="M820 380l-60 80h120zM820 460v80M790 560h60M800 540c10-10 30-10 40 0" /></g>
      <g className="ld-o ld-o3" data-x="-240" data-y="120"><path d="M430 470h90v60h-90zM440 480l70 40M510 480l-70 40" /></g>
      <g className="ld-o ld-o4" data-x="260" data-y="160"><path d="M960 300c0-30 20-50 30-60M990 240c-20 10-40 0-40-20 20 0 40 10 40 20zM990 240c10-20 30-20 40-10-10 20-30 20-40 10zM965 300h50l-8 60h-34z" /></g>
      <g className="ld-o ld-o5" data-x="-60" data-y="240"><path d="M600 650h60v70h-60zM610 660h40v50h-40z" /></g>
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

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
    const ctx = gsap.context(() => {
      // the header turns dark text on the cream sections
      gsap.utils.toArray<HTMLElement>("[data-light]").forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 40px", end: "bottom 40px", toggleClass: { targets: ".ld-head", className: "is-light" } });
      });
      if (RM) return;

      gsap.from(".ld-casa, .ld-momo", { yPercent: 40, opacity: 0, duration: 1.4, ease: "power4.out", stagger: 0.15, delay: 0.2 });
      gsap.fromTo(".ld-hero > img", { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      gsap.to(".ld-momo", { yPercent: 70, ease: "none", scrollTrigger: { trigger: ".ld-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".ld-hero > img", { yPercent: 20, ease: "none", scrollTrigger: { trigger: ".ld-hero", start: "top top", end: "bottom top", scrub: true } });

      // statements: each word brightens as it passes the middle of the screen
      gsap.utils.toArray<HTMLElement>(".ld-lit").forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".ld-w"), { opacity: 0.22 }, { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
      });

      // rounded photos grow to the full width of the screen
      gsap.utils.toArray<HTMLElement>(".ld-grow").forEach((el) => {
        gsap.fromTo(el.querySelector(".ld-grow-box"), { width: "50vw", height: "65vh", borderRadius: 80 }, { width: "100vw", height: "100vh", borderRadius: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } });
        gsap.fromTo(el.querySelector("img"), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>(".ld-apt img").forEach((el) => {
        gsap.fromTo(el, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom 30%", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".ld-rise").forEach((el) => {
        gsap.from(el.querySelectorAll(".ld-r"), { yPercent: 100, opacity: 0, duration: 1.2, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });

      // the pinned line: an arched window draws itself while objects drift past
      const ft = gsap.timeline({ scrollTrigger: { trigger: ".ld-feel", start: "top top", end: "bottom bottom", scrub: 0.8 } });
      ft.fromTo(".ld-feel h2", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6 }, 0.2)
        .fromTo(".ld-window path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2 }, 0.6);
      gsap.utils.toArray<SVGGElement>(".ld-o").forEach((o, i) => {
        ft.fromTo(o, { x: +o.dataset.x! * -1.4, y: +o.dataset.y! * -1.4 + 500, opacity: 0, rotate: -20 }, { x: +o.dataset.x!, y: +o.dataset.y!, opacity: 1, rotate: 0, duration: 1.6, svgOrigin: "720 450" }, 0.3 + i * 0.25)
          .to(o, { x: +o.dataset.x! * 2.4, y: +o.dataset.y! * 2.4 - 400, opacity: 0, duration: 1.4 }, 2.4 + i * 0.12);
      });
      ft.to(".ld-feel h2", { opacity: 0, duration: 0.6 }, 3.6);

      // philosophy cards rise into a row
      gsap.from(".ld-card", { y: 200, rotate: (i) => [-4, 3, -2][i], duration: 1.2, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".ld-cards", start: "top 85%" } });
      gsap.to(".ld-marq-in", { xPercent: -50, duration: 24, repeat: -1, ease: "none" });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const o = { v: 0 }; const to = +el.dataset.count!; const dec = +(el.dataset.dec || 0);
        gsap.to(o, { v: to, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => { el.textContent = o.v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ","); } });
      });
      gsap.fromTo(".ld-word", { xPercent: 12 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: ".ld-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="ld" ref={root}>
      <header className="ld-head">
        <a href="#" className="ld-logo">LINDE ROOMS</a>
        <nav><span className="ld-pills"><a href="#">Apartments</a><a href="#">About</a><a href="#">Contact</a></span><a href="#" className="ld-book">Book now ↗</a></nav>
      </header>

      <section className="ld-hero">
        <img src={U(HERO, 2200)} alt="A living room with a green sofa" />
        <div className="ld-hero-shade" />
        <b className="ld-casa">LINDE</b>
        <b className="ld-momo">ROOMS</b>
        <div className="ld-hero-txt">
          <p>Boutique apartments in the historic centre of the old town</p>
          <a href="#" className="ld-btn">Book your stay ↗</a>
        </div>
      </section>

      <section className="ld-state">
        <p className="ld-big ld-lit"><span className="ld-first">{words("Between")}</span>{words("quiet minimalism and warm coziness a space emerges where you can arrive, breathe and let go.")}</p>
      </section>

      <section className="ld-grow">
        <div className="ld-grow-box"><img src={U(GROW1.img, 2000)} alt="A sunny dining area" /><span className="ld-tags"><i>{GROW1.a}</i><i>{GROW1.b}</i></span></div>
      </section>

      <section className="ld-apts">
        <div className="ld-apts-h ld-rise"><span className="ld-chip"><b>{APTS.length}</b>Apartments</span><h2 className="ld-h72"><span className="ld-r">Apartments</span></h2></div>
        <div className="ld-grid">
          {APTS.map((a, i) => (
            <a href="#" key={a.t} className={`ld-apt ${(i % 4 === 0 || i % 4 === 3) ? "is-tall" : ""}`}>
              <div className="ld-apt-img"><img src={U(a.img, 1200)} alt="" /></div>
              <div className="ld-apt-cap"><h3>{a.t}</h3><Specs m={a.m} p={a.p} park={a.park} /></div>
            </a>
          ))}
        </div>
      </section>

      <section className="ld-host">
        <h2 className="ld-h135 ld-rise"><span className="ld-r">Hi, I’m Jonas</span></h2>
        <div className="ld-grow ld-grow-host"><div className="ld-grow-box"><img src={U(HOST, 1600)} alt="Portrait of a man" /></div></div>
        <div className="ld-host-row">
          <div className="ld-host-txt">
            <p className="ld-p28">I am the head and heart behind Linde Rooms, and hosting is what I love most. I’ve enjoyed having guests for as long as I can remember.</p>
            <p className="ld-p28">What I care about is simple: that you walk in and feel looked after. The apartments aren’t staged. They’re warm, lived-in homes you can settle into, with old pieces and small finds from the flea market. Jonas and Linde Rooms are fictional, written for this design study.</p>
            <a href="#" className="ld-btn">Book your stay ↗</a>
          </div>
          <div className="ld-host-img"><img src={U(HOST_ROOM, 1000)} alt="A cosy bedroom with plants" /></div>
        </div>
      </section>

      <section className="ld-feel">
        <div className="ld-feel-pin">
          <Objects />
          <h2>Feel at Home. Beautifully.</h2>
        </div>
      </section>

      <section className="ld-cream" data-light>
        <p className="ld-big2 ld-lit"><span className="ld-first">{words("I believe")}</span>{words("a temporary home deserves just as much care as your own home.")}</p>
      </section>
      <section className="ld-grow ld-grow-c" data-light>
        <div className="ld-grow-box"><img src={U(BELIEVE.img, 2000)} alt="A living room with chairs" /><span className="ld-tags"><i>{BELIEVE.a}</i><i>{BELIEVE.b}</i></span></div>
      </section>

      <section className="ld-phil" data-light>
        <h2 className="ld-h72 ld-rise"><span className="ld-r">My Philosophy</span></h2>
        <div className="ld-cards">
          <article className="ld-card ld-c1"><svg viewBox="0 0 80 80"><circle cx="34" cy="34" r="26" /><circle cx="24" cy="46" r="14" /><circle cx="18" cy="54" r="7" /></svg><i>1</i><h3>Design</h3><p>Lived-in, not staged. Old-building charm, clean lines and carefully chosen details run through every apartment.</p></article>
          <article className="ld-card ld-c2"><svg viewBox="0 0 80 80">{Array.from({ length: 24 }).map((_, k) => <path key={k} d={`M40 40L${(40 + 32 * Math.cos((k * Math.PI) / 12)).toFixed(2)} ${(40 + 32 * Math.sin((k * Math.PI) / 12)).toFixed(2)}`} />)}<circle cx="40" cy="40" r="8" /></svg><i>2</i><h3>Warmth</h3><p>Every apartment has its own soul. Soft light, natural tones and a personal touch turn a place to stay into a home.</p></article>
          <article className="ld-card ld-c3"><svg viewBox="0 0 80 80"><path d="M20 70V30c0-12 9-20 20-20s20 8 20 20v40M40 10v60M20 42h40M14 70h52" /></svg><i>3</i><h3>Vintage</h3><p>Flea-market finds, bentwood chairs and objects with a past. Timeless pieces with character, easy to settle into.</p></article>
        </div>
      </section>

      <section className="ld-revs" data-light>
        <div className="ld-marq" aria-hidden><div className="ld-marq-in">{Array.from({ length: 8 }).map((_, i) => <span key={i}>Recent Reviews <i>●</i></span>)}</div></div>
        <div className="ld-rev-row">
          {Array.from({ length: 5 }).map((_, i) => (
            <article key={i} className="ld-rev">
              <div><i>★★★★★</i><small>0.00 / 5</small></div>
              {[96, 90, 94, 70 + i * 4, 88, 52].map((w, k) => <span key={k} className="ld-bar" style={{ width: `${w}%` }} />)}
              <span className="ld-who"><b /><span className="ld-bar" style={{ width: 70 }} /></span>
            </article>
          ))}
        </div>
        <p className="ld-note">Review cards are placeholders for a fictional host. Figures below are samples.</p>
        <div className="ld-stats">
          <div><b data-count="1000">0</b><small>Verified reviews</small></div>
          <div><b><span data-count="9.5" data-dec="1">0</span> / 10</b><small>Sample score</small></div>
          <div><b><span data-count="4.9" data-dec="2">0</span> ★</b><small>Sample rating</small></div>
        </div>
      </section>

      <section className="ld-loc" data-light>
        <h2 className="ld-h135 ld-dark ld-rise"><span className="ld-r">Locations</span></h2>
        <div className="ld-grow ld-grow-in"><div className="ld-grow-box"><img src={U(TOWN, 2000)} alt="An ornate old building facade" /></div></div>
        <div className="ld-loc-row">
          <div><p className="ld-p18">All Linde Rooms apartments sit in the old town, steps from the sights and the two farmers’ markets. Old-building charm, boutique comfort, and the town at its best right outside your window.</p><a href="#" className="ld-btn ld-btn-d">Book now ↗</a></div>
          <div className="ld-loc-img"><img src={U(TOWN2, 1000)} alt="A cobbled street of old buildings" /></div>
        </div>
      </section>

      <footer className="ld-foot">
        <div className="ld-foot-cols">
          <div><small><i>1</i>Menu</small><a href="#">Apartments</a><a href="#">About</a><a href="#">Contact</a></div>
          <div><small><i>2</i>Socials</small><a href="#">Instagram</a><a href="#">LinkedIn</a></div>
          <div className="ld-foot-r"><small><i>3</i>Contact</small><a href="#">hello@linderooms.example</a><a href="#">+00 000 0000000</a></div>
        </div>
        <div className="ld-word-wrap"><b className="ld-word">LINDE ROOMS</b></div>
        <div className="ld-foot-bar"><span>©2026 Linde Rooms, a fictional host. Design replica for study, photos from Unsplash.</span><span><a href="#">Imprint</a><a href="#">Terms</a><a href="#">Privacy</a></span></div>
      </footer>
    </div>
  );
}
