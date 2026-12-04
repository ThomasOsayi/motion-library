"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, FLOAT, ROOMS, DAY, SLIDES, BARRIO } from "./content";

gsap.registerPlugin(ScrollTrigger);

const Chev = () => <svg className="sl-chev" viewBox="0 0 10 6" aria-hidden><path d="M1 1l4 4 4-4" /></svg>;

// circular rotating label: original badge with a small key drawn in the middle
function Badge() {
  const id = useId().replace(/:/g, "");
  return (
    <a href="#" className="sl-badge" aria-label="Book now">
      <svg viewBox="0 0 164 164">
        <defs><path id={`bp${id}`} d="M82 82m-62 0a62 62 0 1 1 124 0a62 62 0 1 1-124 0" /></defs>
        <circle cx="82" cy="82" r="80" className="sl-badge-o" />
        <circle cx="82" cy="82" r="44" className="sl-badge-i" />
        <g className="sl-badge-spin"><text><textPath href={`#bp${id}`}>BOOK NOW · BOOK NOW · BOOK NOW ·</textPath></text></g>
        <path className="sl-badge-key" d="M70 90a10 10 0 1 1 9-14h22v7h-5v6h-6v-6h-11a10 10 0 0 1-9 7zm0-6a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
      </svg>
    </a>
  );
}

function Napkin() {
  return (
    <svg className="sl-napkin" viewBox="0 0 200 200" aria-hidden>
      <rect x="6" y="6" width="188" height="188" />
      <path d="M6 100h188M100 6v188" className="fold" />
      <text x="100" y="92" textAnchor="middle" className="s">Solano</text>
      <text x="100" y="124" textAnchor="middle" className="t">That&rsquo;s it</text>
    </svg>
  );
}

function Ring() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="sl-ring" viewBox="0 0 630 630" aria-hidden>
      <defs><path id={`rp${id}`} d="M315 315m-280 0a280 280 0 1 1 560 0a280 280 0 1 1-560 0" /></defs>
      <text><textPath href={`#rp${id}`} textLength="1750" lengthAdjust="spacing">24 HOURS AT SOLANO + THE NEIGHBOURHOOD LIFE WAITING FOR YOU + 24 HOURS AT SOLANO + THE NEIGHBOURHOOD LIFE +</textPath></text>
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTop((t) => (t + 1) % DAY.length), 2600);
    return () => clearInterval(id);
  }, []);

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
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // the page colour follows the section in the middle of the screen
      gsap.utils.toArray<HTMLElement>("[data-scheme]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el, start: "top 50%", end: "bottom 50%",
          onToggle: (s) => { if (s.isActive) R.dataset.scheme = el.dataset.scheme!; },
        });
      });
      ScrollTrigger.create({ trigger: ".sl-hero", start: "bottom 60%", end: "max", toggleClass: { targets: R, className: "is-past" } });
      if (RM) return;

      gsap.from(".sl-hero-t .sl-w", { yPercent: 100, opacity: 0, duration: 1.1, stagger: 0.06, ease: "power4.out", delay: 0.2 });
      gsap.from(".sl-book", { y: 30, opacity: 0, duration: 1, delay: 0.6, ease: "power3.out" });
      gsap.fromTo(".sl-hero-img img", { scale: 1.15 }, { scale: 1, duration: 2.2, ease: "power2.out" });
      gsap.to(".sl-hero-img img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".sl-hero", start: "top top", end: "bottom top", scrub: true } });

      // floating things around the intro drift at their own speeds
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const d = +el.dataset.drift!;
        gsap.fromTo(el, { y: d }, { y: -d, rotate: `+=${d / 20}`, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>(".sl-room").forEach((el, i) => {
        gsap.from(el, { y: 80 + (i % 2) * 60, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 50%", scrub: true } });
        gsap.fromTo(el.querySelector("img"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.to(".sl-ring", { rotate: 200, ease: "none", scrollTrigger: { trigger: ".sl-day", start: "top bottom", end: "bottom top", scrub: true } });

      mm.add("(min-width: 900px)", () => {
        // pinned run: each new photo wipes up over the last and the text changes
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".sl-slides", start: "top top", end: "bottom bottom", scrub: true } });
        tl.fromTo(".sl-prog i", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: 3 }, 0);
        tl.fromTo(".sl-simgs", { y: 0 }, { y: -110, ease: "none", duration: 3 }, 0);
        for (let i = 1; i < SLIDES.length; i++) {
          const at = i * 1 - 0.3;
          tl.fromTo(`.sl-simg:nth-child(${i + 1})`, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "power1.inOut", duration: 0.6 }, at);
          tl.fromTo(`.sl-stxt:nth-child(${i + 1})`, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, at + 0.15);
          tl.to(`.sl-stxt:nth-child(${i})`, { y: -80, opacity: 0, duration: 0.4 }, at);
        }
        gsap.to(".sl-collage", { x: -260, ease: "none", scrollTrigger: { trigger: ".sl-barrio", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".sl-welcome", { rotate: -14, scale: 0.9, opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".sl-barrio", start: "top 70%" } });
      gsap.fromTo(".sl-foot-word", { yPercent: 40 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".sl-foot", start: "top bottom", end: "top 30%", scrub: true } });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const words = (t: string) => t.split(" ").map((w, i) => <span key={i}><span className="sl-wm"><span className="sl-w">{w}</span></span>{" "}</span>);

  return (
    <div className="sl" ref={root} data-scheme="lime">
      <header className="sl-head">
        <div className="sl-icons">
          <a href="#" aria-label="Call"><svg viewBox="0 0 16 16"><path d="M4 2l2 .3.7 2.4-1.2 1a6 6 0 003 3l1-1.2 2.4.7.3 2c-.2.8-.9 1.3-1.7 1.3C6 11.5 3.5 9 3.5 4.7c0-.9.6-1.5 1.5-1.7z" /></svg></a>
          <a href="#" aria-label="Message"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" /><path d="M5.5 10.5L4 12l.5-2" /></svg></a>
        </div>
        <nav className="sl-nav">
          <a href="#">Barrio <Chev /></a>
          <a href="#" className="sl-logo">Solano</a>
          <a href="#">Hotel <Chev /></a>
        </nav>
        <a href="#" className="sl-lang">EN <Chev /></a>
      </header>
      <Badge />

      <section className="sl-hero" data-scheme="lime">
        <div className="sl-hero-img"><img src={U(HERO, 2200)} alt="" /></div>
        <h1 className="sl-hero-t">{words("A hotel with a neighbourhood soul")}</h1>
        <form className="sl-book" onSubmit={(e) => e.preventDefault()}>
          <label><svg viewBox="0 0 14 14"><rect x="1.5" y="2.5" width="11" height="10" rx="1" /><path d="M1.5 5.5h11M4.5 1v3M9.5 1v3" /></svg><span><small>When</small>Check-in — Check-out</span></label>
          <label><svg viewBox="0 0 14 14"><circle cx="5" cy="5" r="2.5" /><path d="M1 12c0-2.5 1.8-4 4-4s4 1.5 4 4M9.5 3a2 2 0 010 4M11 8.5c1.3.5 2 1.7 2 3.5" /></svg><span><small>Who</small>2 adults · 1 room</span></label>
          <label><svg viewBox="0 0 14 14"><path d="M1.5 7.5V1.5h6l5 5-6 6z" /><circle cx="4.5" cy="4.5" r="1" /></svg><span><small>Promotion</small>Code</span></label>
          <button>Search</button>
        </form>
        <a href="#intro" className="sl-scroll"><svg viewBox="0 0 10 14" aria-hidden><path d="M5 1v12M1 9l4 4 4-4" /></svg>Scroll to discover Solano</a>
      </section>

      <section className="sl-intro" id="intro" data-scheme="lime">
        <img className="sl-fl-photo" data-drift="90" src={U(FLOAT.photo, 700)} alt="" />
        <img className="sl-fl-cup" data-drift="-60" src={U(FLOAT.cup, 400)} alt="" />
        <div className="sl-fl-nap" data-drift="120"><Napkin /></div>
        <h2 className="sl-h68" data-up>The neighbourhood is part of Solano.</h2>
        <div className="sl-intro-p" data-up>
          <p>Some neighbourhoods have something you can&rsquo;t quite put your finger on. You just feel it. Santa Brisa is one of them. Facing the Mediterranean, it was a summer hideout for city families and wandering artists long before it had a name on the map.</p>
          <p>Today Santa Brisa is, above all, a neighbourhood. And this hotel is our way of honouring it.</p>
        </div>
      </section>

      <section className="sl-rooms" data-scheme="red">
        <div className="sl-rooms-head">
          <div>
            <h3 className="sl-lab">Our rooms</h3>
            <h2 className="sl-h50">The place to stay</h2>
          </div>
          <p>Making a home isn&rsquo;t easy. It all starts with feeling comfortable, and that&rsquo;s what our rooms are for: light, quiet and each with its own character that comes through in the details.</p>
        </div>
        <div className="sl-grid">
          {ROOMS.map((r) => (
            <a key={r.t} href="#" className="sl-room">
              <span className="sl-room-img"><img src={U(r.img, 1300)} alt="" /></span>
              <h4>{r.t}</h4>
              <p>{r.t}</p>
            </a>
          ))}
        </div>
        <a href="#" className="sl-out">See rooms</a>
      </section>

      <section className="sl-day" data-scheme="wine">
        <header>
          <h3 className="sl-lab">Live like a local</h3>
          <h2 className="sl-h50">A day in our neighbourhood</h2>
        </header>
        <div className="sl-day-c">
          <Ring />
          <div className="sl-stack">
            {DAY.map((d, i) => {
              const k = (i - top + DAY.length) % DAY.length;
              return <img key={d} src={U(d, 700)} alt="" style={{ zIndex: DAY.length - k, transform: `rotate(${[-6, 5, -2, 8][k]}deg) translate(${k * 6}px, ${k * 4}px)`, opacity: k > 2 ? 0 : 1 }} />;
            })}
          </div>
        </div>
        <footer>
          <p>Are neighbours born or made? See what a day in our neighbourhood feels like. Ideas designed to make you feel like a local even before you arrive.</p>
          <a href="#" className="sl-out sl-out-s">A day in the neighbourhood</a>
        </footer>
      </section>

      <section className="sl-slides" data-scheme="wine">
        <div className="sl-sstage">
          <span className="sl-prog"><i /></span>
          <div className="sl-simgs">{SLIDES.map((s) => <div key={s.t} className="sl-simg"><img src={U(s.img, 1400)} alt="" /></div>)}</div>
          <div className="sl-stxts">
            {SLIDES.map((s) => (
              <div key={s.t} className="sl-stxt">
                <h2 className="sl-h50">{s.t}</h2>
                <p>{s.p}</p>
                <a href="#">See more</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sl-barrio" data-scheme="lime">
        <p className="sl-welcome">Welcome to<br />the Barrio</p>
        <div className="sl-collage">
          {BARRIO.map((b, i) => (
            <img key={b.img} data-drift={[60, -40, 80, -70, 50][i]} src={U(b.img, 800)} alt="" style={{ left: b.x, top: b.y, width: 443 * b.s, height: 443 * b.s }} />
          ))}
        </div>
        <div className="sl-barrio-t" data-up>
          <h2 className="sl-h50">A hotel in a neighbourhood. A neighbourhood in a hotel.</h2>
          <p>A neighbourhood only makes sense if you help build it. This project rests on our commitment to guests, neighbours and the planet. Every decision follows a circular, sustainable way of doing things, closely tied to Santa Brisa.</p>
          <a href="#" className="sl-out sl-out-s">Discover the barrio</a>
        </div>
      </section>

      <footer className="sl-foot" data-scheme="lime">
        <div className="sl-foot-big"><span className="sl-foot-word">Solano</span></div>
        <div className="sl-foot-bar">
          <div className="sl-foot-cols">
            <div className="sl-foot-a">
              <p>Carrer del Faro 12<br />07000 Santa Brisa</p>
              <p>(+00) 000 000 000<br />hola@solano.example</p>
              <a href="#" className="sl-out sl-out-xs">Contact</a>
            </div>
            <div><h5>Solano</h5><a href="#">Barrio</a><a href="#">Hotel</a><a href="#">FAQs</a><a href="#">Work with us</a></div>
            <div><h5>Follow</h5><a href="#">Instagram</a><a href="#">Reviews</a></div>
            <div><h5>Legal</h5><a href="#">Legal notice</a><a href="#">Privacy policy</a><a href="#">Cookies policy</a></div>
            <div className="sl-awards"><h5>Awards &amp; recognitions</h5><div><span>Award<br />placeholder</span><span>Rating<br />sample</span><span>Rating<br />sample</span></div></div>
          </div>
          <p className="sl-foot-legal">Solano barrio hotel is a fictional property, built as a Motion Library study</p>
        </div>
      </footer>
    </div>
  );
}
