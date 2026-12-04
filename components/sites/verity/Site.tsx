"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  U, NAV, HERO, COLS, MARKS, YEARS, STAFF, SERVICES, CREDS, FOUNDER, ABOUT_BG, NEWS, OUTLETS, SEEN,
  SVC_INTRO, SVC, GALLERY, MISSION, TILES, LINKS, QUOTE_IMG, WARM,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

// original mark: a circle holding a small two-leaf sprout
function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg className="vr-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="18" />
      <path d="M20 31V18M20 22c-6 0-9-4-9-9 5 0 9 3 9 9zM20 19c0-5 3-8 8-8 0 5-3 8-8 8z" />
    </svg>
  );
}

const Arrow = () => (
  <svg className="vr-arr" viewBox="0 0 10 10" aria-hidden><path d="M2 8L8 2M3 2h5v5" /></svg>
);

function Social() {
  return (
    <span className="vr-soc">
      <a href="#" aria-label="Instagram"><svg viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="3" /><circle cx="8" cy="8" r="2.4" /></svg></a>
      <a href="#" aria-label="Facebook"><svg viewBox="0 0 16 16"><path d="M9 14V8.5h2l.3-2H9V5.4c0-.6.2-1 1-1h1.3V2.6C11 2.5 10.4 2.5 9.8 2.5 8.3 2.5 7 3.4 7 5v1.5H5.3v2H7V14z" className="f" /></svg></a>
      <a href="#" aria-label="Video"><svg viewBox="0 0 16 16"><rect x="2" y="4" width="12" height="8" rx="2.5" className="f" /><path d="M7 6.2v3.6L10 8z" className="w" /></svg></a>
      <a href="#" aria-label="Short videos"><svg viewBox="0 0 16 16"><path d="M9 3v7a2 2 0 11-2-2M9 3c.3 1.6 1.4 2.6 3 2.7" /></svg></a>
    </span>
  );
}

const Phone = () => <svg className="vr-ph" viewBox="0 0 14 14" aria-hidden><path d="M3 1.5l2 .3.8 2.5-1.3 1a7 7 0 003.2 3.2l1-1.3 2.5.8.3 2c-.2.8-.9 1.5-1.8 1.5C5 11.5 2.5 9 2.5 4.3c0-.9.7-1.6 1.5-1.8z" /></svg>;

// brush ring drawn from loose strokes, standing in for the reference's painted ring
function Ring({ className = "" }: { className?: string }) {
  const strokes = [
    { r: 150, w: 16, a: 0, d: 0.86 },
    { r: 134, w: 9, a: 40, d: 0.78 },
    { r: 166, w: 7, a: 200, d: 0.64 },
    { r: 122, w: 5, a: 120, d: 0.55 },
    { r: 176, w: 4, a: 300, d: 0.4 },
  ];
  return (
    <svg className={`vr-ring ${className}`} viewBox="0 0 400 400" aria-hidden>
      {strokes.map((s, i) => {
        const c = 2 * Math.PI * s.r;
        return (
          <circle key={i} cx="200" cy="200" r={s.r} strokeWidth={s.w} strokeDasharray={`${(c * s.d).toFixed(1)} ${(c * (1 - s.d)).toFixed(1)}`}
            transform={`rotate(${s.a} 200 200)`} strokeLinecap="round" />
        );
      })}
    </svg>
  );
}

function Leaves() {
  return <div className="vr-leaves" aria-hidden />;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [yr, setYr] = useState(4);
  const [rev, setRev] = useState(0);
  const [menu, setMenu] = useState(false);
  const news = useRef<HTMLDivElement>(null);
  const [ni, setNi] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRev((r) => (r + 1) % 7), 5200);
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
      if (RM) return;
      gsap.from(".vr-hero-t .vr-l", { yPercent: 110, duration: 1.3, stagger: 0.12, ease: "power4.out", delay: 0.15 });
      gsap.from(".vr-hero-p, .vr-labels > *", { opacity: 0, y: 20, duration: 1.1, stagger: 0.08, delay: 0.5, ease: "power3.out" });
      gsap.fromTo(".vr-hero-img", { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" });

      mm.add("(min-width: 900px)", () => {
        // the three portrait columns rise through the hero one after another
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".vr-hero", start: "top top", end: "bottom bottom", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".vr-col").forEach((c, i) => {
          tl.fromTo(c, { y: () => innerHeight + 30 }, { y: 0, ease: "none", duration: 0.62 }, i * 0.14);
        });
        tl.to(".vr-hero-img, .vr-hero-shade", { opacity: 0, ease: "none", duration: 0.2 }, 0.8);

        // founder: portrait rises on the left and the second column of credentials arrives
        const ab = gsap.timeline({ scrollTrigger: { trigger: ".vr-about", start: "top top", end: "bottom bottom", scrub: true } });
        ab.fromTo(".vr-about-port", { yPercent: 100 }, { yPercent: 0, ease: "none", duration: 0.5 }, 0.15)
          .fromTo(".vr-creds-b", { opacity: 0, y: 60 }, { opacity: 1, y: 0, ease: "none", duration: 0.35 }, 0.3)
          .fromTo(".vr-creds-a", { y: 120 }, { y: 0, ease: "none", duration: 0.5 }, 0.1)
          .fromTo(".vr-about-bg", { scale: 1.15 }, { scale: 1, ease: "none", duration: 1 }, 0);

        // as seen on: image panel rises, the logo wall drifts up
        const ss = gsap.timeline({ scrollTrigger: { trigger: ".vr-seen", start: "top top", end: "bottom bottom", scrub: true } });
        ss.fromTo(".vr-seen-img", { yPercent: 75 }, { yPercent: 0, ease: "none", duration: 0.6 }, 0)
          .fromTo(".vr-seen-grid", { y: () => innerHeight * 0.12 }, { y: -40, ease: "none", duration: 1 }, 0);

        // services: right images stack over the sticky title
        gsap.utils.toArray<HTMLElement>(".vr-svc-card img").forEach((el) => {
          gsap.fromTo(el, { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });

      // the wide grey line slides across as you pass
      gsap.fromTo(".vr-big", { xPercent: -45 }, { xPercent: 30, ease: "none", scrollTrigger: { trigger: ".vr-intro", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".vr-ringlight", { rotate: -18 }, { rotate: 8, ease: "none", scrollTrigger: { trigger: ".vr-intro", start: "top bottom", end: "bottom top", scrub: true } });

      // floating staff circles drift at their own speeds
      gsap.utils.toArray<HTMLElement>(".vr-person, .vr-all").forEach((el, i) => {
        gsap.fromTo(el, { y: 60 + i * 30 }, { y: -40 - i * 18, ease: "none", scrollTrigger: { trigger: ".vr-staff", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".vr-hist-ring, .vr-rev-ring, .vr-lg-ring").forEach((el) => {
        gsap.fromTo(el, { rotate: -40 }, { rotate: 40, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>(".vr-tile img, .vr-link img, .vr-half-img img, .vr-gal img").forEach((el) => {
        gsap.fromTo(el, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const slide = (d: number) => {
    const el = news.current; if (!el) return;
    const card = el.querySelector<HTMLElement>(".vr-card"); if (!card) return;
    const n = Math.max(0, Math.min(NEWS.length - 1, ni + d));
    setNi(n);
    el.scrollTo({ left: n * (card.offsetWidth + 45), behavior: "smooth" });
  };

  const Y = YEARS[yr];
  const revs = Array.from({ length: 7 }, (_, i) => `Review placeholder ${i + 1}: a real patient's words go here.`);

  return (
    <div className="vr" ref={root}>
      <header className="vr-head">
        <div className="vr-top">
          <a href="#" className="vr-brand"><Logo /> <span>Verity Dentistry</span></a>
          <div className="vr-top-r">
            <Social />
            <a href="#" className="vr-pill">Virtual Consultation <Arrow /></a>
            <a href="#" className="vr-pill">Book a Visit <Arrow /></a>
            <a href="#" className="vr-pill vr-pill-o"><Phone /> (212) 000-0000</a>
          </div>
          <button className={`vr-burger${menu ? " is-open" : ""}`} onClick={() => setMenu(!menu)} aria-label="Menu"><span>Menu</span><i /><i /><i /></button>
        </div>
        <nav className={`vr-nav${menu ? " is-open" : ""}`}>{NAV.map((n) => <a key={n} href="#">{n}</a>)}</nav>
      </header>

      <div className="vr-mbar"><a href="#">Book a Visit</a><a href="#">(212) 000-0000</a></div>

      <section className="vr-hero">
        <div className="vr-stage">
          <img className="vr-hero-img" src={U(HERO, 2000)} alt="" />
          <div className="vr-hero-shade" />
          <div className="vr-hero-c">
            <p className="vr-hero-t"><span className="vr-ln"><span className="vr-l">Dentistry Designed for</span></span><span className="vr-ln vr-ln2"><span className="vr-l">Your Whole Body</span></span></p>
            <p className="vr-hero-p">Dr. Ezra Hale has rethought dentistry to support <b>whole-body health</b>, founding the Hale Institute to further the study and practice of biologic dentistry.</p>
          </div>
          <div className="vr-cols">
            {COLS.map((c, i) => (
              <div key={i} className={`vr-col${c.bw ? " is-bw" : ""}`}><img src={U(c.img, 900)} alt="" /></div>
            ))}
          </div>
          <div className="vr-labels">
            {COLS.map((c, i) => (
              <p key={i}>{[c.a, c.b, c.c, c.d].filter(Boolean).map((t, j) => <span key={j}>{t}</span>)}</p>
            ))}
          </div>
        </div>
      </section>

      <div className="vr-marks">
        {MARKS.map((m, i) => (
          <span key={m} className={`vr-markx m${i}`}>
            <svg viewBox="0 0 20 20" aria-hidden>{i % 3 === 0 ? <path d="M2 18L10 3l8 15z" /> : i % 3 === 1 ? <circle cx="10" cy="10" r="7" /> : <rect x="3" y="3" width="14" height="14" />}</svg>
            {m}
          </span>
        ))}
      </div>

      <section className="vr-hist">
        <h2 className="vr-h43 vr-light" data-up>Today, We Celebrate Four Decades of Care</h2>
        <div className="vr-hist-row">
          <img key={Y.img} className="vr-hist-face" src={U(Y.img, 500)} alt="" />
          <div className="vr-hist-txt" key={Y.y}>
            <h3>{Y.t}</h3>
            <p>{Y.p}</p>
          </div>
          <Ring className="vr-hist-ring" />
        </div>
        <div className="vr-years">
          {YEARS.map((y, i) => (
            <button key={y.y} className={i === yr ? "is-on" : ""} onClick={() => setYr(i)}>
              <img src={U(y.img, 160)} alt="" /><span>{y.y}</span>
            </button>
          ))}
        </div>
        <h2 className="vr-h43 vr-welcome" data-up>Welcome to Verity Dentistry</h2>
      </section>

      <section className="vr-staff">
        <h2 className="vr-h55"><span className="vr-light">Dr. Hale&rsquo;s</span><br />Handpicked Experts</h2>
        {STAFF.map((s) => (
          <a key={s.n} href="#" className="vr-person" style={{ left: s.x, top: s.y }}>
            <span className="vr-face"><img src={U(s.img, 520)} alt="" /><span className="vr-name">{s.n} <Arrow /></span></span>
            <span className="vr-role">{s.r}</span>
          </a>
        ))}
        <a href="#" className="vr-all"><Arrow /><span>See all of</span><span>our experts</span></a>
      </section>

      <section className="vr-half">
        <div className="vr-half-txt" data-up>
          <h2 className="vr-h43"><span className="vr-light">A Beautiful Smile Is Your</span><br />Gateway to Overall Well-Being</h2>
          <p className="vr-serif">Our approach to wellness starts with the mouth. As a <i>cosmetic dentist in NYC</i>, Dr. Hale knows that a beautiful smile and good oral health go hand in hand. The link between the mouth and body holds the key to lasting health, and that is the foundation of biologic dentistry. Unlike conventional dentistry, which mostly treats symptoms, biologic dentistry looks at the whole person to judge health and wellness needs.</p>
        </div>
        <div className="vr-half-img"><img src={U("1777331903190-341a3dd0441b", 1600)} alt="" /></div>
        <div className="vr-svcs">{SERVICES.map((s) => <a key={s} href="#">{s}</a>)}</div>
      </section>

      <section className="vr-about">
        <div className="vr-about-stage">
          <img className="vr-about-bg" src={U(ABOUT_BG, 90)} alt="" />
          <div className="vr-about-port"><img src={U(FOUNDER, 900)} alt="" /></div>
          <div className="vr-about-t">
            <h2 className="vr-h55">The Father of Modern Biologic Dentistry</h2>
            <p className="vr-sub">Rethinking Oral Health and Wellness Through Holistic Care</p>
            <a href="#" className="vr-btn vr-btn-l">Meet Dr. Hale</a>
          </div>
          <div className="vr-creds">
            <div className="vr-creds-a">{CREDS.filter((_, i) => i % 2 === 0).map((c) => <div key={c.h}><h3>{c.h}</h3><p className="vr-serif">{c.p}</p></div>)}</div>
            <div className="vr-creds-b">{CREDS.filter((_, i) => i % 2 === 1).map((c) => <div key={c.h}><h3>{c.h}</h3><p className="vr-serif">{c.p}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section className="vr-news">
        <Leaves />
        <div className="vr-news-head">
          <h2 className="vr-h43"><span className="vr-light">Verity Dentistry</span><br />News &amp; Media</h2>
          <a href="#" className="vr-btn">View All News &amp; Media Mentions</a>
        </div>
        <div className="vr-track" ref={news}>
          {NEWS.map((n) => (
            <a key={n.t} href="#" className="vr-card">
              <img src={U(n.img, 900)} alt="" />
              <span className="vr-card-t">{n.t}</span>
              <span className="vr-card-k">{n.k}</span>
              <span className="vr-card-o">{n.o}</span>
            </a>
          ))}
        </div>
        <div className="vr-ctrl">
          <span className="vr-dots">{NEWS.map((_, i) => <i key={i} className={i === ni ? "is-on" : ""} />)}</span>
          <span className="vr-arrows"><button onClick={() => slide(-1)} aria-label="Previous">&larr;</button><button onClick={() => slide(1)} aria-label="Next">&rarr;</button></span>
        </div>
      </section>

      <section className="vr-seen">
        <div className="vr-seen-stage">
          <div className="vr-seen-img">
            <img src={U(SEEN, 1000)} alt="" />
            <div className="vr-seen-t">
              <h2 className="vr-h43">As Seen On</h2>
              <p className="vr-sub">Trusted by Professionals Worldwide</p>
              <p className="vr-serif">From pioneering biologic dentistry to practical advice on daily care, Dr. Hale is a regular voice on oral health. Outlet names here are fictional.</p>
              <a href="#" className="vr-btn vr-btn-l">View All Media Mentions</a>
            </div>
          </div>
          <div className="vr-seen-grid">
            {OUTLETS.map((o, i) => <span key={o} className={`vr-out o${i % 6}`}>{o}</span>)}
            <span className="vr-arrows vr-seen-arr"><button aria-label="Previous">&larr;</button><button aria-label="Next">&rarr;</button></span>
          </div>
        </div>
      </section>

      <section className="vr-rev">
        <Ring className="vr-rev-ring" />
        <h2 className="vr-lab">The People Have Spoken</h2>
        <div className="vr-rev-in">
          <span className="vr-q">&ldquo;</span>
          <div className="vr-rev-list" style={{ transform: `translateY(${-rev * 180}px)` }}>
            {revs.map((r, i) => <p key={i} className={i === rev ? "is-on" : ""}>{r}</p>)}
          </div>
        </div>
        <div className="vr-rev-dots">{revs.map((_, i) => <button key={i} className={i === rev ? "is-on" : ""} onClick={() => setRev(i)} aria-label={`Review ${i + 1}`} />)}</div>
        <a href="#" className="vr-btn vr-rev-btn">View All Testimonials</a>
      </section>

      <section className="vr-intro">
        <div className="vr-intro-img"><img src={U(SVC_INTRO, 1100)} alt="" /><svg className="vr-ringlight" viewBox="0 0 400 900" aria-hidden><path d="M60 -40C330 120 380 520 120 940" /></svg></div>
        <p className="vr-big">We put the Dr. back in Dentistry</p>
        <div className="vr-intro-t" data-up>
          <h2 className="vr-h29">Lasting Beauty is Built on Lasting Health</h2>
          <p className="vr-serif">At Verity Dentistry, everything we do is seen through a biologic lens. As a <i>cosmetic dentist in NYC</i>, Dr. Hale focuses on improving how a smile looks while also caring for the long-term health of the teeth and the structures around them. Our approach recognises the bond between beauty and biology in dentistry.</p>
        </div>
      </section>

      <section className="vr-svc">
        <div className="vr-svc-l">
          <div className="vr-svc-sticky">
            <h2 className="vr-h52">Comprehensive<br />Oral Care</h2>
            <p>Powered by the Principles of Biologic Dentistry</p>
            <a href="#" className="vr-btn">View All Offerings</a>
          </div>
        </div>
        <div className="vr-svc-r">
          {SVC.map((s) => (
            <article key={s.t} className="vr-svc-card">
              <img src={U(s.img, 1300)} alt="" />
              <div>
                <h3 className="vr-h34">{s.t}</h3>
                <p className="vr-serif">{s.p}</p>
                <a href="#">{s.l}</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="vr-gal">
        <div data-up>
          <h2 className="vr-h77">Cosmetic<br />Gallery</h2>
          <a href="#" className="vr-btn">View Before &amp; After Gallery</a>
        </div>
        {GALLERY.map((g, i) => <div key={g} className={`vr-gal-i${i ? " is-bw" : ""}`}><img src={U(g, 800)} alt="" /></div>)}
      </section>

      <section className="vr-mission">
        <div className="vr-mis-l">
          <img src={U(MISSION.img, 1100)} alt="" />
          <div>
            <h2 className="vr-h55"><span className="vr-light">Dr. Hale&rsquo;s</span><br />Broader Mission</h2>
            <p className="vr-serif">Not content to look after one practice, Dr. Hale works to lift the standard of the whole field.</p>
          </div>
        </div>
        <div className="vr-tiles">
          {TILES.map((t, i) => (
            <a key={t.a} href="#" className="vr-tile">
              <img src={U(t.img, 900)} alt="" />
              {i === 0 && <Ring className="vr-tile-ring" />}
              <h3 className="vr-h34">{t.a}<br />{t.b}</h3>
              <p className="vr-serif">{t.p}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="vr-links">
        <Leaves />
        {LINKS.map((l, i) => (
          <a key={l.t} href="#" className={`vr-link${i === 2 ? " is-bw" : ""}`}>
            <img src={U(l.img, 900)} alt="" />
            <h2>{l.t}</h2>
            <span className="vr-btn vr-btn-l">{l.b}</span>
          </a>
        ))}
      </section>

      <section className="vr-quote">
        <div className="vr-quote-l">
          <img src={U(QUOTE_IMG, 1400)} alt="" />
          <p className="vr-quote-t">&ldquo;We need to bring dentistry, medicine and wellness together to treat the whole patient.&rdquo;<span>-Dr. Hale</span></p>
        </div>
        <div className="vr-quote-r">
          <img src={U(WARM, 80)} alt="" />
          <p>Dr. Ezra Hale has worked in biologic, restorative and cosmetic dentistry since the 1980s. His integrative approach to oral health and full-body wellness treats the mouth as the starting point for every part of a patient&rsquo;s health. He wants everyone to understand that the link between mouth, body, mind and spirit holds the key to good health and long life.</p>
        </div>
      </section>

      <section className="vr-lg">
        <img className="vr-lg-bg" src={U(WARM, 80)} alt="" />
        <Ring className="vr-lg-ring" />
        <div className="vr-lg-t" data-up>
          <p className="vr-h74"><span className="vr-light">Look Great. Feel Great.</span><br /><b>Live Great.</b></p>
          <a href="#" className="vr-btn">Contact Us</a>
        </div>
      </section>

      <footer className="vr-foot">
        <div className="vr-news-l">
          <div>
            <h2>Sign Up for a Membership with Us</h2>
            <p>Be the first to hear about new services, care tips and studio news.</p>
          </div>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="vr-form-row"><input placeholder="Enter Your Email*" aria-label="Email" /><button className="vr-btn vr-btn-l">Sign Up</button></div>
            <small>By clicking Sign Up you confirm that you agree with our Terms and Conditions.</small>
          </form>
        </div>
        <div className="vr-foot-main">
          <div className="vr-foot-brand">
            <Logo size={130} />
            <p className="vr-foot-name">Dr. Ezra Hale</p>
            <p className="vr-foot-sub">Verity Dentistry</p>
            <p className="vr-foot-rev">Reviews: add your rating here</p>
          </div>
          <div className="vr-foot-addr">
            <p className="h">Manhattan</p>
            <p>410 Park Lane<br />New York, NY 10000</p>
            <p className="b"><Phone /> (212) 000-0000</p>
            <p className="h">Sag Harbor</p>
            <p>12 Harbor Row<br />Sag Harbor, NY 11900</p>
            <p className="b"><Phone /> (631) 000-0000</p>
          </div>
          <div className="vr-foot-nav">
            <nav>{["Home", "About", "Biologic Care", "Cosmetic", "Restorative", "Gum & Laser", "Sleep & Breathing", "Holistic Care", "Careers"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
            <Social />
          </div>
        </div>
        <div className="vr-foot-bot">
          <span>&copy; Verity Dentistry. All Rights Reserved.</span>
          <span>Terms Of Use | Privacy Policy | Sitemap</span>
          <span>A fictional practice, built as a Motion Library study</span>
        </div>
      </footer>
    </div>
  );
}
