"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, HERO_WIDE, COVE, SAIL, POLA, SERVICES, VALUES, DATES, CORP, FORM_IMG, STRIP } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Wave({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 14" aria-hidden>
      <path d="M1 4c4-3 6-3 9 0s6 3 9 0 6-3 9 0 6 3 9 0" />
      <path d="M1 10c4-3 6-3 9 0s6 3 9 0 6-3 9 0 6 3 9 0" />
    </svg>
  );
}

function Ring() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="cl-ring" viewBox="0 0 120 120" aria-hidden>
      <defs><path id={`r${id}`} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" /></defs>
      <text><textPath href={`#r${id}`}>Scroll to discover · Scroll to discover · </textPath></text>
      <circle cx="60" cy="60" r="3" />
    </svg>
  );
}

const LINKS = ["Villas", "Yachts", "Hotels", "Transport", "Party calendar", "Weddings", "About", "Contact"];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [val, setVal] = useState(0);
  const [sent, setSent] = useState(false);
  const [chat, setChat] = useState(false);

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
      // values: whichever block is in the middle of the screen picks the polaroid on top
      gsap.utils.toArray<HTMLElement>(".cl-val").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setVal(i) });
      });
      if (RM) return;

      // hero: the arch window grows to fill the screen, then the script line writes on
      gsap.from(".cl-arch", { yPercent: 30, opacity: 0, duration: 1.4, ease: "power3.out" });
      gsap.from(".cl-arch h1 span", { yPercent: 110, duration: 1.2, stagger: 0.12, ease: "power4.out", delay: 0.4 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".cl-hero", start: "top top", end: "+=110%", pin: true, scrub: 1 } });
      tl.to(".cl-arch", { width: "100vw", height: "100vh", borderRadius: 0, bottom: 0, ease: "power2.inOut", duration: 1 }, 0)
        .to(".cl-arch-a", { opacity: 0, duration: 0.5 }, 0.2)
        .fromTo(".cl-arch-b", { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.6 }, 0.35)
        .to(".cl-arch h1", { y: () => -innerHeight * 0.06, duration: 1 }, 0)
        .fromTo(".cl-script-hero", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", duration: 0.5 }, 0.55)
        .fromTo(".cl-hero-sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 0.8);
      gsap.to(".cl-ring", { rotate: 360, duration: 18, repeat: -1, ease: "none" });

      // polaroids drift and turn with scroll
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const d = +el.dataset.drift!;
        gsap.fromTo(el, { y: 120 * d, rotate: -6 * d }, { y: -120 * d, rotate: 6 * d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // service collage: each tile reveals from the bottom, at its own speed
      gsap.utils.toArray<HTMLElement>(".cl-tile").forEach((el, i) => {
        const box = el.querySelector(".cl-tile-img")!;
        gsap.fromTo(box, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 88%" } });
        gsap.fromTo(box.querySelector("img"), { scale: 1.35 }, { scale: 1, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
        gsap.to(el, { y: (i % 3 === 1 ? -80 : i % 3 === 2 ? -30 : -50), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // headings: script word fades in while the capitals rise
      gsap.utils.toArray<HTMLElement>(".cl-pair").forEach((el) => {
        const t = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%" } });
        t.from(el.querySelectorAll(".cl-cap"), { yPercent: 60, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" })
          .fromTo(el.querySelectorAll(".cl-script"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "power2.inOut" }, 0.15);
      });

      // marquee drifts with scroll direction
      gsap.to(".cl-marq-in", { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".cl-teal", start: "top bottom", end: "bottom top", scrub: 1 } });

      gsap.from(".cl-date", { y: 60, opacity: 0, duration: 1, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: ".cl-dates-row", start: "top 85%" } });
      gsap.fromTo(".cl-corp-img img", { yPercent: -10, scale: 1.15 }, { yPercent: 10, scale: 1.15, ease: "none", scrollTrigger: { trigger: ".cl-corp", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".cl-strip img", { yPercent: -18 }, { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".cl-strip", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".cl-field", { y: 30, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".cl-form", start: "top 75%" } });
      // triggers above were made out of page order; sort so pin spacing is counted
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const q = gsap.utils.selector(root);
    gsap.fromTo(q(".cl-menu li"), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power3.out", delay: 0.2 });
  }, [menu]);

  return (
    <div className="cl" ref={root}>
      <header className="cl-head">
        <button className="cl-pill" onClick={() => setMenu(!menu)} aria-expanded={menu}><Wave className="cl-wave" />{menu ? "Close" : "Menu"}</button>
        <a href="#" className="cl-logo" aria-label="Clara, home"><b>Clara</b><small>island concierge</small></a>
        <a href="#quote" className="cl-pill">Book<Wave className="cl-wave" /></a>
      </header>
      <nav className={`cl-menu ${menu ? "is-on" : ""}`} aria-hidden={!menu}>
        <ul>{LINKS.map((l) => <li key={l}><a href="#" onClick={() => setMenu(false)}>{l}</a></li>)}</ul>
        <p className="cl-script">see you on the island</p>
      </nav>

      <section className="cl-hero">
        <div className="cl-arch">
          <img className="cl-arch-a" src={U(HERO, 1600)} alt="Aerial view of a shoreline with swimmers" />
          <img className="cl-arch-b" src={U(HERO_WIDE, 2000)} alt="A rocky island rising from the sea at dusk" />
          <div className="cl-arch-shade" />
          <h1><span>For the best</span><span>island days...</span></h1>
          <p className="cl-script cl-script-hero">Ask Clara</p>
          <p className="cl-hero-sub">Local know-how so your time on the island is easy, from the first transfer to the last sunset.</p>
          <Ring />
        </div>
      </section>

      <section className="cl-intro">
        <div className="cl-pair cl-c">
          <h2 className="cl-cap">Come for the coves</h2>
          <p className="cl-script">stay for the feeling</p>
        </div>
        <p className="cl-lede">Your holiday should not be spent chasing bookings, transfers and tables. Hand the logistics to us and spend your days on the best the island has to offer.</p>
        <a href="#services" className="cl-link">Explore our services</a>
        <figure className="cl-pola cl-pola-1" data-drift="1"><img src={U(POLA[0].img, 700)} alt="Friends at a pool on a yacht" /><figcaption className="cl-script">{POLA[0].cap}</figcaption></figure>
        <div className="cl-intro-pics">
          <img className="cl-intro-big" src={U(COVE, 1400)} alt="A turquoise bay with cliffs and sailboats" />
          <Wave className="cl-wave cl-wave-big" />
          <img className="cl-intro-sm" src={U(SAIL, 700)} alt="A sailboat in clear water by a rocky coast" />
        </div>
      </section>

      <section className="cl-services" id="services">
        <div className="cl-pair cl-c">
          <p className="cl-script">discover our</p>
          <h2 className="cl-cap">Island concierge services</h2>
        </div>
        <div className="cl-grid">
          {SERVICES.map((s, i) => (
            <a href="#" key={s.t} className={`cl-tile cl-tile-${s.size} cl-t${i}`}>
              <div className="cl-tile-img"><img src={U(s.img, s.size === "l" ? 1100 : 700)} alt="" /></div>
              <h3>{s.t}</h3>
            </a>
          ))}
        </div>
        <div className="cl-pair cl-c cl-help">
          <p className="cl-script">need help?</p>
          <h2 className="cl-cap">Speak to our island team</h2>
          <p>We take time to understand each guest: their style, pace and priorities. That is how a trip ends up feeling effortless rather than arranged.</p>
        </div>
      </section>

      <section className="cl-teal">
        <div className="cl-marq" aria-hidden><div className="cl-marq-in">{Array.from({ length: 2 }).map((_, k) => <span key={k}>Villas ✦ Yachts ✦ Hotels ✦ Clubs ✦ Transfers ✦ Tables ✦ </span>)}</div></div>
        <div className="cl-vals">
          <div className="cl-stack-wrap">
            <div className="cl-stack">
              {VALUES.map((v, i) => (
                <figure key={v.k} className={`cl-pola cl-sp ${i < val ? "is-gone" : ""} ${i === val ? "is-top" : ""}`} style={{ zIndex: VALUES.length - i, ["--r" as string]: `${[-5, 4, -3, 6][i]}deg` }}>
                  <img src={U(v.img, 700)} alt="" />
                  <figcaption className="cl-script">{v.k.toLowerCase()}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="cl-val-list">
            <div className="cl-val-intro">
              <b className="cl-logo"><b>Clara</b><small>island concierge</small></b>
              <p>The name is a promise: clear advice and a team you can rely on. We know the island well and work only with providers we would book for our own families.</p>
            </div>
            {VALUES.map((v, i) => (
              <article key={v.k} className={`cl-val ${i === val ? "is-on" : ""}`}>
                <figure className="cl-pola cl-val-pola" style={{ ["--r" as string]: `${[-5, 4, -3, 6][i]}deg` }}><img src={U(v.img, 600)} alt="" /></figure>
                <p className="cl-script">{v.k}</p>
                <h3>{v.h}</h3>
                <p>{v.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="cl-strip"><img src={U(STRIP, 1800)} alt="" /></div>

      <section className="cl-dates">
        <div className="cl-pair cl-c">
          <p className="cl-script">day and night</p>
          <h2 className="cl-cap">Party dates for your diary</h2>
        </div>
        <div className="cl-dates-row">
          {DATES.map((d) => (
            <article key={d.day + d.v} className={`cl-date is-${d.tone}`}>
              <small>{d.day}</small>
              <h3>{d.v}</h3>
              <p>{d.e}</p>
              <span>Reserve a table</span>
            </article>
          ))}
        </div>
        <p className="cl-note">Sample listings. Venues and dates are invented for this replica.</p>
      </section>

      <section className="cl-corp">
        <div className="cl-pair">
          <p className="cl-script">luxury</p>
          <h2 className="cl-cap">Trips for brands &amp; executive teams</h2>
          <p>Retreats, launches and team trips planned end to end: the villa, the boat, the dinner and the cars, with one person keeping it all on time.</p>
          <a href="#quote" className="cl-btn">Plan your trip</a>
        </div>
        <div className="cl-corp-img"><img src={U(CORP, 1200)} alt="People at a bar beside the sea" /></div>
      </section>

      <section className="cl-quote" id="quote">
        <div className="cl-quote-img"><img src={U(FORM_IMG, 1200)} alt="A small boat in a turquoise bay" /></div>
        <form className="cl-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="cl-pair">
            <p className="cl-script">say hello</p>
            <h2 className="cl-cap">Get a plan from our team</h2>
          </div>
          {sent ? (
            <p className="cl-thanks">Thank you. This is a demo form, so nothing was sent.</p>
          ) : (
            <>
              <label className="cl-field">Your name<input placeholder="Full name" /></label>
              <label className="cl-field">Email address<input type="email" placeholder="Email address" /></label>
              <label className="cl-field">When are you arriving?<input type="date" /></label>
              <label className="cl-field">How can we help?<textarea rows={3} placeholder="Your message" /></label>
              <button className="cl-btn cl-field">Send</button>
            </>
          )}
        </form>
      </section>

      <footer className="cl-foot">
        <div className="cl-pair">
          <h2 className="cl-cap">Make your island days</h2>
          <p className="cl-script">unforgettable</p>
        </div>
        <div className="cl-foot-grid">
          <div><a href="#">+00 000 000 000</a><a href="#">hello@clara.example</a></div>
          <div><h4>Quick links</h4>{["Home", "About", "Party calendar", "Explore", "Contact"].map((l) => <a key={l} href="#">{l}</a>)}</div>
          <div><h4>Services</h4>{SERVICES.slice(0, 6).map((s) => <a key={s.t} href="#">{s.t}</a>)}</div>
        </div>
        <p className="cl-foot-bar">Clara is a fictional concierge. Design replica for study, photos from Unsplash.</p>
      </footer>

      <button className={`cl-chat ${chat ? "is-on" : ""}`} onClick={() => setChat(!chat)} aria-label="Chat with us">
        <svg viewBox="0 0 24 24" aria-hidden><path d="M4 18l1.4-3.6A8 8 0 1 1 8 19.3z" /></svg>
      </button>
      {chat && <div className="cl-chat-box"><b>Hi, it is the Clara team.</b><p>This is a demo, so messages go nowhere. On a real site this would open a chat.</p></div>}
    </div>
  );
}
