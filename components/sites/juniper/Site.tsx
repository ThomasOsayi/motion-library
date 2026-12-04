"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const HERO = ["1791459179874-42c1697ff9a7", "1752980661167-3f446f3b4e00", "1796137047399-bea265e89ff1"];
const DAY = [
  { k: "Mornings", t: "Paddle the River. Grab a Coffee.", img: "1791114400843-18e4150ead39" },
  { k: "Afternoons", t: "On the Fairway by One.", img: "1768659117444-31950a4b7894" },
  { k: "Evenings", t: "Dinner by the Water, Lights on the Bend.", img: "1626051856210-88e3e342fa3c" },
];
const CARDS = [
  { k: "The Residences", t: "Sixteen Townhomes. Resort Style Living.", img: "1773728939790-d33ee820ba23" },
  { k: "Concierge Programming", t: "Tee Times, Front Row Seats, Dining, All Arranged.", img: "1765734779251-6415a79d608b" },
  { k: "The Lifestyle", t: "Bike In, Paddle Out. A Four Season Destination.", img: "1645114856034-b2bfc3d99f04" },
];
const FAQ = [
  { q: "What is The Juniper Club?", a: "The Juniper Club is a planned sixteen-townhome residence club in the fictional town of Pine Falls, designed to run like a small resort with private homes and concierge programming." },
  { q: "Where is The Juniper Club planned?", a: "The concept sits in the old mill quarter of Pine Falls, with the Alder River, the open-air theatre, dining, golf and mountain trails all close by." },
  { q: "How should interested buyers start a conversation?", a: "Use the inquiry form below to request model details and the next review materials. This is a concept-stage preview built as a design study." },
];
const STATEMENT = "Set in the old mill quarter of Pine Falls, steps from the Alder River and the open-air theatre, The Juniper Club offers sixteen townhome residences with concierge programming year-round.";

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO.length), 6000);
    return () => clearInterval(id);
  }, []);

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
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: ".jp-hero", start: "bottom 60px", end: "max", toggleClass: { targets: ".jp-head", className: "is-hid" } });
      if (RM) return;
      gsap.from(".jp-hero h1 .jp-l", { yPercent: 105, duration: 1.4, stagger: 0.12, ease: "power4.out", delay: 0.2 });
      gsap.from(".jp-kick, .jp-hero-foot", { opacity: 0, y: 14, duration: 1, delay: 0.6 });

      // statement: each word brightens as it passes
      gsap.fromTo(".jp-state .jp-w", { opacity: 0.18 }, { opacity: 1, stagger: 0.04, ease: "none", scrollTrigger: { trigger: ".jp-state", start: "top 75%", end: "bottom 40%", scrub: true } });
      gsap.from(".jp-star", { rotate: -180, scale: 0, duration: 1.2, ease: "back.out(1.6)", scrollTrigger: { trigger: ".jp-state", start: "top 80%" } });

      // the room darkens as the day section arrives
      gsap.fromTo(".jp-day", { backgroundColor: "#f4f1ea" }, { backgroundColor: "#17231f", ease: "none", scrollTrigger: { trigger: ".jp-day", start: "top 70%", end: "top top", scrub: true } });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".jp-day", start: "top top", end: "bottom bottom", scrub: true } });
      tl.fromTo(".jp-bar i", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 3 }, 0);
      for (let i = 1; i < DAY.length; i++) {
        tl.fromTo(`.jp-dimg:nth-child(${i + 1})`, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "power2.inOut", duration: 0.5 }, i - 0.25)
          .fromTo(`.jp-dimg:nth-child(${i + 1}) img`, { scale: 1.2 }, { scale: 1, ease: "power2.out", duration: 0.7 }, i - 0.25)
          .to(`.jp-dtxt:nth-child(${i})`, { opacity: 0, y: -40, duration: 0.3 }, i - 0.25)
          .fromTo(`.jp-dtxt:nth-child(${i + 1})`, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, i);
      }
      mm.add("(min-width: 900px)", () => {
        // cards rise at three different speeds
        gsap.utils.toArray<HTMLElement>(".jp-card").forEach((el, i) => {
          gsap.fromTo(el, { y: 80 + i * 90 }, { y: 0, ease: "none", scrollTrigger: { trigger: ".jp-cards", start: "top bottom", end: "top 25%", scrub: true } });
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.fromTo(".jp-foot-bg", { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".jp-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="jp" ref={root}>
      <div className="jp-grain" aria-hidden />
      <header className="jp-head">
        <a href="#" className="jp-logo"><i>The</i>JUNIPER CLUB</a>
        <nav><a href="#">Concept</a><span>·</span><a href="#">Stay</a><span>·</span><a href="#">Place</a></nav>
        <a href="#" className="jp-contact">Contact</a>
        <button className="jp-burger" aria-label="Menu"><i /><i /></button>
      </header>

      <section className="jp-hero">
        {HERO.map((h, i) => <img key={h} className={i === slide ? "is-on" : ""} src={U(h, 2200)} alt="" />)}
        <div className="jp-shade" />
        <div className="jp-hero-c">
          <p className="jp-kick">Discover a residence club in the heart of Pine Falls</p>
          <h1><span className="jp-ln"><span className="jp-l">Where the River</span></span><span className="jp-ln"><span className="jp-l">Meets Everything</span></span></h1>
          <div className="jp-hero-foot">
            <span className="jp-count">0{slide + 1} / 0{HERO.length}</span>
            <span className="jp-arrows">
              <button onClick={() => setSlide((slide - 1 + HERO.length) % HERO.length)} aria-label="Previous">‹</button>
              <button onClick={() => setSlide((slide + 1) % HERO.length)} aria-label="Next">›</button>
            </span>
          </div>
        </div>
      </section>

      <section className="jp-state">
        <svg className="jp-star" viewBox="0 0 20 20" aria-hidden><path d="M10 0c.6 5.6 4.4 9.4 10 10-5.6.6-9.4 4.4-10 10-.6-5.6-4.4-9.4-10-10 5.6-.6 9.4-4.4 10-10z" /></svg>
        <p>{STATEMENT.split(" ").map((w, i) => <span key={i}><span className="jp-w">{w}</span>{" "}</span>)}</p>
      </section>

      <section className="jp-day">
        <div className="jp-day-stage">
          <div className="jp-dimgs">
            {DAY.map((d) => <div key={d.k} className="jp-dimg"><img src={U(d.img, 1300)} alt="" /></div>)}
            <span className="jp-bar"><i /></span>
          </div>
          <div className="jp-dtxts">
            {DAY.map((d) => <div key={d.k} className="jp-dtxt"><p className="jp-k">{d.k}</p><h3>{d.t}</h3></div>)}
          </div>
        </div>
      </section>

      <section className="jp-club">
        <h2 className="jp-h2" data-up>The Juniper Club.</h2>
        <div className="jp-cards">
          {CARDS.map((c) => (
            <article key={c.k} className="jp-card">
              <div><img src={U(c.img, 900)} alt="" /></div>
              <p className="jp-k">{c.k}</p>
              <h3>{c.t}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="jp-faq">
        <p className="jp-paren">(answers)</p>
        <h2 className="jp-h2" data-up>A clear first read for early conversations.</h2>
        <div className="jp-rows">
          {FAQ.map((f) => <div key={f.q} className="jp-row" data-up><h3>{f.q}</h3><p>{f.a}</p></div>)}
        </div>
      </section>

      <footer className="jp-foot">
        <img className="jp-foot-bg" src={U("1763181493990-9dcf5fd62c71", 2000)} alt="" />
        <div className="jp-form" data-up>
          <div className="jp-form-l">
            <p className="jp-paren">(inquiries)</p>
            <h2 className="jp-h2">A small list. A long weekend.</h2>
            <p className="jp-small">A concept-stage preview. Share a note and the team will follow up with model details and next review materials.</p>
            <p className="jp-where"><small>Where</small>Old Mill Quarter, Pine Falls</p>
          </div>
          <form onSubmit={(e) => e.preventDefault()}>
            <label><span>First name</span><input /></label>
            <label><span>Last name</span><input /></label>
            <label className="w"><span>Email</span><input type="email" /></label>
            <label className="w"><span>Message</span><textarea rows={3} /></label>
            <div className="jp-send"><button>Send inquiry →</button><small>Replies within two business days.</small></div>
          </form>
          <div className="jp-form-bot"><span>© 2026 The Juniper Club</span><span>Fictional concept, Motion Library study</span></div>
        </div>
      </footer>
    </div>
  );
}
