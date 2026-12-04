"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, ROOM, PLATES, WORDS, CATS, FEAST, DISHES, STATS, GALLERY, ASK } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Mark() {
  return (
    <svg className="nl-mark" viewBox="0 0 40 40" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M20 4c2 6 2 10 0 14-2-4-2-8 0-14z" transform={`rotate(${i * 30} 20 20)`} />)}
      <circle cx="20" cy="20" r="3.4" />
    </svg>
  );
}

// blossom petals drifting over the hero, on a 2D canvas that pauses off screen
function petals(cv: HTMLCanvasElement) {
  const g = cv.getContext("2d")!;
  let w = 0, h = 0, raf = 0, on = true;
  const dpr = Math.min(devicePixelRatio, 2);
  const size = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size();
  const P = Array.from({ length: 46 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 4 + Math.random() * 6, s: 0.3 + Math.random() * 0.7, a: Math.random() * 6.28, sp: 0.01 + Math.random() * 0.02, sw: 0.5 + Math.random() * 1.2 }));
  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (!on) return;
    g.clearRect(0, 0, w, h);
    for (const p of P) {
      p.y += p.s; p.a += p.sp; p.x += Math.sin(p.a) * p.sw * 0.6 + 0.2;
      if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
      if (p.x > w + 20) p.x = -20;
      g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.scale(1, Math.abs(Math.cos(p.a)) * 0.6 + 0.4);
      g.fillStyle = "rgba(246,178,200,0.85)"; g.beginPath(); g.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "rgba(255,225,235,0.6)"; g.beginPath(); g.ellipse(-p.r * 0.3, -p.r * 0.1, p.r * 0.4, p.r * 0.2, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
  };
  tick();
  const io = new IntersectionObserver((e) => { on = e[0].isIntersecting; }); io.observe(cv);
  addEventListener("resize", size);
  return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); };
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [ask, setAsk] = useState(0);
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
    const stop = RM ? () => {} : petals(cv.current!);
    const iv = setInterval(() => setAsk((a) => (a + 1) % ASK.length), 6000);

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.timeline({ delay: 0.2 })
        .from(".nl-hero-k", { opacity: 0, y: 14, duration: 0.8 })
        .from(".nl-hero h1", { opacity: 0, letterSpacing: "0.4em", filter: "blur(10px)", duration: 1.6, ease: "power3.out" }, 0.1)
        .from(".nl-hero p, .nl-hero-btns", { opacity: 0, y: 20, duration: 1, stagger: 0.12 }, 0.8);
      gsap.to(".nl-hero > img", { yPercent: 20, scale: 1.1, ease: "none", scrollTrigger: { trigger: ".nl-hero", start: "top top", end: "bottom top", scrub: true } });

      gsap.fromTo(".nl-story-img img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".nl-story", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".nl-story-txt > *", { y: 30, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".nl-story", start: "top 70%" } });

      // plates roll across the screen, turning as they go
      gsap.utils.toArray<HTMLElement>(".nl-plate").forEach((el, i) => {
        gsap.fromTo(el, { xPercent: 60 + i * 10, rotate: 120 }, { xPercent: -60 - i * 10, rotate: -120, ease: "none", scrollTrigger: { trigger: ".nl-plates", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.to(".nl-band-in", { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".nl-band", start: "top bottom", end: "bottom top", scrub: 1 } });

      gsap.from(".nl-cat", { y: 50, opacity: 0, stagger: 0.07, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".nl-cats", start: "top 85%" } });
      gsap.timeline({ scrollTrigger: { trigger: ".nl-feast", start: "top top", end: "+=80%", pin: true, scrub: 1 } })
        .fromTo(".nl-feast-img", { clipPath: "inset(14% 10% 14% 10% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0)
        .fromTo(".nl-feast img", { scale: 1.25 }, { scale: 1, ease: "none" }, 0)
        .from(".nl-feast-in > *", { y: 40, opacity: 0, stagger: 0.1 }, 0.3);
      gsap.from(".nl-dish", { y: 60, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".nl-dishes", start: "top 80%" } });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, { v: +el.dataset.count!, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
      });
      gsap.utils.toArray<HTMLElement>(".nl-gal figure").forEach((el, i) => {
        gsap.fromTo(el, { y: i % 2 ? 120 : 40 }, { y: i % 2 ? -60 : -20, ease: "none", scrollTrigger: { trigger: ".nl-room", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".nl-foot-word span", { yPercent: 40, opacity: 0, stagger: 0.08, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".nl-foot", start: "top 75%" } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); stop(); clearInterval(iv); };
  }, []);

  return (
    <div className="nl" ref={root}>
      <header className="nl-head">
        <button className="nl-menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu}><span><i /><i /><i /></span>Menu</button>
        <a href="#" className="nl-logo"><Mark /><b>Neel</b></a>
        <div className="nl-head-r"><a href="#" className="nl-btn nl-btn-o">Order ↗</a><a href="#book" className="nl-btn nl-btn-g">Reserve ↗</a></div>
      </header>
      <nav className={`nl-menu ${menu ? "is-on" : ""}`} aria-hidden={!menu}>
        {["Our story", "The menu", "Gallery", "Private dining", "Visit"].map((l, i) => <a key={l} href="#" onClick={() => setMenu(false)} style={{ transitionDelay: `${menu ? 0.1 + i * 0.05 : 0}s` }}>{l}</a>)}
      </nav>

      <section className="nl-hero">
        <img src={U(HERO, 2200)} alt="Blossom branches lit at night" />
        <canvas ref={cv} className="nl-petals" aria-hidden />
        <div className="nl-hero-in">
          <small className="nl-hero-k">— An evening of food —</small>
          <h1>Neel</h1>
          <p>Dishes from across India, cooked over clay and flame, served under a canopy of blossom. A fictional restaurant, made for study.</p>
          <div className="nl-hero-btns"><a href="#menu" className="nl-link">View menu</a><a href="#book" className="nl-btn nl-btn-g">Reserve a table ↗</a></div>
        </div>
        <small className="nl-scroll">Begin the evening</small>
      </section>

      <section className="nl-story">
        <div className="nl-story-img"><img src={U(ROOM, 1200)} alt="A lounge with velvet chairs" /></div>
        <div className="nl-story-txt">
          <small className="nl-kick">— What is Neel?</small>
          <h2>A word that means <em>blue.</em></h2>
          <p>Neel is the colour of indigo dye, of a late evening sky, of the velvet in our dining room. It is also where every dish here begins: with a region, a season and a family recipe.</p>
          <blockquote>A place to gather, to celebrate and to linger. The evening starts here.</blockquote>
        </div>
      </section>

      <section className="nl-plates" aria-hidden>
        {PLATES.slice(0, 3).map((p, i) => <div key={p} className={`nl-plate nl-p${i}`}><img src={U(p, 900)} alt="" /></div>)}
      </section>

      <div className="nl-band" aria-hidden><div className="nl-band-in">{[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}<i>✦</i></span>)}</div></div>

      <section className="nl-cats" id="menu">
        <small className="nl-kick">— The kitchen</small>
        <h2>Explore the menu, <em>course by course.</em></h2>
        <p className="nl-lede">From smoky tandoor grills to slow-simmered curries and sealed biryani, each part of the menu tells its own part of the story.</p>
        <div className="nl-cat-row">
          {CATS.map((c) => <a href="#" key={c.t} className="nl-cat"><div className="nl-cat-img"><img src={U(c.img, 500)} alt="" /></div><h3>{c.t}</h3><p>{c.d}</p></a>)}
        </div>
      </section>

      <section className="nl-feast">
        <div className="nl-feast-img"><img src={U(FEAST, 2000)} alt="A table covered in dishes" /></div>
        <div className="nl-feast-in"><small className="nl-kick">— From our kitchen</small><h2>A feast worth <em>gathering for.</em></h2><p>Curries, grills, biryani and fresh breads, brought to the table under the blossom.</p></div>
      </section>

      <section className="nl-dishes">
        {DISHES.map((d) => (
          <a href="#" key={d.t} className={`nl-dish nl-w${d.w}`}>
            <img src={U(d.img, 1100)} alt="" />
            <small>{d.k}</small>
            <div><h3>{d.t}</h3><p>{d.d}</p></div>
          </a>
        ))}
        <div className="nl-dish-btns"><a href="#" className="nl-btn nl-btn-o">Explore the full menu →</a><a href="#" className="nl-btn nl-btn-o">Drinks list</a></div>
      </section>

      <section className="nl-stats">
        <small className="nl-kick">— The story so far</small>
        <h2>A story worth <em>telling.</em></h2>
        <div className="nl-stat-row">
          {STATS.map((s) => <div key={s.k}><b>{s.n ? <span data-count={s.n}>0</span> : null}{s.s}</b><small>{s.k}</small></div>)}
        </div>
        <p className="nl-note">Sample figures for a fictional restaurant.</p>
      </section>

      <section className="nl-room">
        <div className="nl-room-txt">
          <small className="nl-kick">— The room</small>
          <h2>Beneath the <em>blossom.</em></h2>
          <p>Step inside and the day falls away: blossom overhead, navy velvet, warm brass light and marble tables set for the evening ahead.</p>
          <a href="#book" className="nl-btn nl-btn-g">Book your table ↗</a>
        </div>
        <div className="nl-gal">{GALLERY.map((g) => <figure key={g.c}><img src={U(g.img, 700)} alt="" /><figcaption>{g.c}</figcaption></figure>)}</div>
      </section>

      <section className="nl-ask">
        <small className="nl-kick">— Good to know</small>
        <div className="nl-ask-box">
          {ASK.map((a, i) => <div key={a.q} className={`nl-ask-item ${i === ask ? "is-on" : ""}`}><h3>{a.q}</h3><p>{a.a}</p></div>)}
        </div>
        <div className="nl-dots">{ASK.map((a, i) => <button key={a.q} className={i === ask ? "is-on" : ""} onClick={() => setAsk(i)} aria-label={`Question ${i + 1}`} />)}</div>
      </section>

      <section className="nl-book" id="book">
        <small className="nl-kick">— Your table awaits</small>
        <h2>Two ways to <em>taste it.</em></h2>
        <div className="nl-book-row">
          <div className="nl-book-card"><small>Dine in</small><h3>Reserve a table</h3><p>Join us beneath the blossom. Booking on this demo goes nowhere.</p><a href="#" className="nl-btn nl-btn-g nl-wide">Book a table →</a></div>
          <div className="nl-book-card"><small>At home</small><h3>Takeaway &amp; delivery</h3><p>The full menu, collected or delivered nearby. Sample copy.</p><a href="#" className="nl-btn nl-btn-o nl-wide">Order online →</a></div>
        </div>
      </section>

      <footer className="nl-foot">
        <div className="nl-foot-word" aria-hidden>{"NEEL".split("").map((c, i) => <span key={i}>{c}</span>)}</div>
        <div className="nl-foot-cols">
          <div className="nl-logo"><Mark /><b>Neel</b></div>
          <div><small>Explore</small><a href="#">Our story</a><a href="#">The menu</a><a href="#">Gallery</a></div>
          <div><small>Hours</small><span>Tue to Thu · 17:00 to 22:00</span><span>Fri to Sat · 16:30 to 22:30</span><span>Sample hours</span></div>
          <div><small>Visit</small><span>1 Example Parade</span><a href="#">hello@neel.example</a></div>
        </div>
        <p className="nl-foot-bar">Neel is a fictional restaurant. Design replica for study, photos from Unsplash.</p>
      </footer>
    </div>
  );
}
