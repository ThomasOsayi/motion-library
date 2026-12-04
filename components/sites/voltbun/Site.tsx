"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, NAV, CLIPS, BUNS, SOCIAL, PINS } from "./content";

gsap.registerPlugin(ScrollTrigger);

// jagged lightning stroke, drawn on with stroke-dashoffset
function Bolt({ className, d }: { className: string; d: string }) {
  return (
    <svg className={`vb-bolt ${className}`} viewBox="0 0 200 200" aria-hidden>
      <path d={d} pathLength={1} />
    </svg>
  );
}
const BOLTS = [
  "M20 10 L60 40 L30 70 L90 100 L55 130 L120 170",
  "M180 20 L140 60 L175 85 L120 120 L160 150 L110 190",
  "M10 120 L60 100 L45 140 L110 120 L95 170",
  "M190 110 L140 125 L160 95 L100 80",
];

function Sparkle({ className }: { className: string }) {
  return (
    <svg className={`vb-spark ${className}`} viewBox="0 0 40 40" aria-hidden>
      <path d="M20 0 C22 14 26 18 40 20 C26 22 22 26 20 40 C18 26 14 22 0 20 C14 18 18 14 20 0Z" />
    </svg>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`vb-logo ${className}`} aria-label="Voltbun">
      <span>Volt</span>
      <span>bun</span>
    </span>
  );
}

function Sticker({ children, href = "#", tilt = -4, big = false }: { children: React.ReactNode; href?: string; tilt?: number; big?: boolean }) {
  return (
    <a href={href} className={`vb-sticker ${big ? "is-big" : ""}`} style={{ ["--t" as string]: `${tilt}deg` }} onClick={(e) => e.preventDefault()}>
      {children}
    </a>
  );
}

function Lines({ text }: { text: string[] }) {
  return (
    <>
      {text.map((l) => (
        <span className="vb-line" key={l}>
          <span>{l}</span>
        </span>
      ))}
    </>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [slide, setSlide] = useState(0);
  const [lang, setLang] = useState(false);

  // hero crossfade
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO.length), 2600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null;
    let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    const ctx = gsap.context(() => {
      if (RM) return;
      // hero intro: lines rise, bolts draw and keep flickering, sticker drops in
      const tl = gsap.timeline({ delay: 0.2 });
      tl.from(".vb-hero .vb-line > span", { yPercent: 110, rotate: 4, duration: 0.9, stagger: 0.09, ease: "power4.out" })
        .fromTo(".vb-hero .vb-bolt path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.08, ease: "power2.inOut" }, 0.2)
        .from(".vb-hero .vb-sticker", { scale: 0, rotate: -40, duration: 0.7, ease: "back.out(2.4)" }, 0.6)
        .from(".vb-head > *", { y: -30, opacity: 0, stagger: 0.06, duration: 0.6, ease: "power3.out" }, 0.3);
      gsap.to(".vb-hero .vb-bolt", { x: "random(-6,6)", y: "random(-6,6)", rotate: "random(-3,3)", duration: 0.12, repeat: -1, repeatRefresh: true, ease: "steps(1)" });

      // every other bolt draws when it enters
      gsap.utils.toArray<SVGPathElement>(".vb-draw .vb-bolt path").forEach((p) => {
        gsap.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 85%" } });
      });

      // headline lines rise on enter
      gsap.utils.toArray<HTMLElement>(".vb-rise").forEach((el) => {
        gsap.from(el.querySelectorAll(".vb-line > span"), { yPercent: 110, duration: 0.8, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });

      // stickers pop
      gsap.utils.toArray<HTMLElement>(".vb-pop").forEach((el) => {
        gsap.from(el, { scale: 0, rotate: -30, duration: 0.6, ease: "back.out(2.2)", scrollTrigger: { trigger: el, start: "top 90%" } });
      });

      // award: badge spins up from below and settles, word lines slide apart
      gsap.timeline({ scrollTrigger: { trigger: ".vb-award", start: "top 75%", end: "center center", scrub: 1 } })
        .from(".vb-badge", { yPercent: 70, rotate: -35, scale: 0.6 }, 0)
        .from(".vb-award-word span:nth-child(odd)", { xPercent: -12 }, 0)
        .from(".vb-award-word span:nth-child(even)", { xPercent: 12 }, 0);
      gsap.to(".vb-badge", { rotate: 6, yoyo: true, repeat: -1, duration: 1.8, ease: "sine.inOut" });

      // clips fan in and drift
      gsap.from(".vb-clip", { y: 160, rotate: (i) => (i % 2 ? 14 : -14), opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".vb-clips", start: "top 75%" } });
      gsap.utils.toArray<HTMLElement>(".vb-clip").forEach((c, i) => {
        gsap.to(c, { yPercent: i % 2 ? -10 : 8, ease: "none", scrollTrigger: { trigger: ".vb-clips", start: "top bottom", end: "bottom top", scrub: true } });
      });

      // table title band slides in
      gsap.from(".vb-table-band", { scaleX: 0, transformOrigin: "left center", duration: 1, ease: "power3.inOut", scrollTrigger: { trigger: ".vb-table", start: "top 70%" } });

      // menu: pinned sideways track
      const mm = gsap.matchMedia();
      mm.add("(min-width: 821px)", () => {
        const track = R.querySelector<HTMLElement>(".vb-menu-track")!;
        const dist = () => track.scrollWidth - window.innerWidth + 80;
        gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ".vb-menu", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
        gsap.utils.toArray<HTMLElement>(".vb-bun").forEach((b, i) => {
          gsap.fromTo(b, { rotate: i % 2 ? 3 : -3 }, { rotate: i % 2 ? -3 : 3, ease: "none", scrollTrigger: { trigger: ".vb-menu", start: "top top", end: () => "+=" + dist(), scrub: true } });
        });
      });

      // social photo columns at different speeds
      gsap.utils.toArray<HTMLElement>(".vb-col").forEach((col, i) => {
        gsap.fromTo(col, { y: [80, -40, 140, 0, 110, -20][i % 6] }, { y: [-120, 60, -80, 90, -140, 40][i % 6], ease: "none", scrollTrigger: { trigger: ".vb-social", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.to(".vb-spark", { rotate: 180, scale: 0.7, yoyo: true, repeat: -1, duration: 1.4, stagger: 0.2, ease: "sine.inOut" });

      // jagged edge rises
      gsap.from(".vb-jobs-edge", { yPercent: 60, ease: "none", scrollTrigger: { trigger: ".vb-jobs", start: "top bottom", end: "top 40%", scrub: true } });
      gsap.from(".vb-foot-mount", { yPercent: 50, ease: "none", scrollTrigger: { trigger: ".vb-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);

    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  // menu overlay links stagger
  useEffect(() => {
    if (!menu) return;
    gsap.fromTo(".vb-nav-link", { yPercent: 120, rotate: 3 }, { yPercent: 0, rotate: 0, stagger: 0.05, duration: 0.6, ease: "power4.out" });
  }, [menu]);

  return (
    <div className={`vb ${menu ? "is-menu" : ""}`} ref={root}>
      <div className="vb-marquee" aria-hidden>
        <div className="vb-marquee-in">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i}>Order Voltbun online -&nbsp;</span>
          ))}
        </div>
      </div>

      <header className="vb-head">
        <Logo />
        <div className="vb-head-r">
          <button className="vb-lang" onClick={() => setLang(!lang)} aria-label="Language">EN</button>
          {lang && (
            <div className="vb-langs">
              {["English", "Nederlands", "Deutsch", "Français"].map((l) => (
                <button key={l} onClick={() => setLang(false)}>{l}</button>
              ))}
            </div>
          )}
          <div className="vb-pill">
            <a href="#order" className="vb-pill-order" onClick={(e) => e.preventDefault()}>Order</a>
            <button className="vb-pill-menu" onClick={() => setMenu(!menu)} aria-expanded={menu}>
              <span className="vb-burger"><i /><i /><i /></span>
              {menu ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <nav className="vb-nav" aria-hidden={!menu}>
        <ul>
          {NAV.map((n) => (
            <li key={n}>
              <a href="#" className="vb-nav-link" onClick={(e) => { e.preventDefault(); setMenu(false); }}>{n}</a>
            </li>
          ))}
        </ul>
        <Bolt className="vb-nb1" d={BOLTS[0]} />
        <Bolt className="vb-nb2" d={BOLTS[1]} />
      </nav>

      <section className="vb-hero">
        {HERO.map((h, i) => (
          <img key={h} src={U(h, 1800)} alt="" className={`vb-hero-img ${i === slide ? "is-on" : ""}`} />
        ))}
        <div className="vb-hero-shade" />
        <Bolt className="vb-hb1" d={BOLTS[0]} />
        <Bolt className="vb-hb2" d={BOLTS[1]} />
        <Bolt className="vb-hb3" d={BOLTS[2]} />
        <Bolt className="vb-hb4" d={BOLTS[3]} />
        <h1 className="vb-hero-title">
          <Lines text={["Burgers", "with a jolt", "in every bite."]} />
        </h1>
        <div className="vb-hero-cta">
          <Sticker tilt={-6} big>Order now</Sticker>
        </div>
      </section>

      <section className="vb-intro vb-draw">
        <div className="vb-intro-l">
          <h2 className="vb-rise vb-h2">
            <Lines text={["Who are we?", "What do we make?", "Where do we ride?"]} />
          </h2>
          <h3 className="vb-award-sub">Voted best new burger in town<br />(sample award, for layout)</h3>
          <div className="vb-cols">
            <p>We make smash burgers. Two thin patties pressed onto a roaring griddle until the edges go lacy and dark. No pile of twenty toppings. Just a burger that bites back, built fast and boxed hot.</p>
            <p>We started with one griddle and one scooter. Today riders carry our buns across the city every night, and new kitchens keep opening along the coast. Check the map to see if one rides near you.</p>
          </div>
          <div className="vb-pop"><Sticker tilt={-5}>Read our story</Sticker></div>
        </div>
        <div className="vb-map">
          <svg viewBox="0 0 100 80" preserveAspectRatio="none" className="vb-map-land" aria-hidden>
            <path d="M0 0 H100 V80 H58 C55 72 50 74 46 70 C40 64 44 58 36 56 C28 54 26 62 18 58 C10 54 14 44 6 42 C2 41 0 44 0 44Z" />
          </svg>
          {PINS.map(([x, y], i) => (
            <span key={i} className="vb-pin" style={{ left: `${x}%`, top: `${y}%`, ["--d" as string]: `${i * 0.04}s` }}>V</span>
          ))}
          <div className="vb-map-zoom" aria-hidden><span>+</span><span>&minus;</span></div>
          <div className="vb-map-card">
            <strong>Feeling hungry?</strong>
            <span>See which Voltbun is closest to you.</span>
            <Sticker tilt={-4}>Find near me</Sticker>
          </div>
        </div>
      </section>

      <section className="vb-award">
        <div className="vb-award-word" aria-label="Best new chain">
          <span>Best</span>
          <span>New</span>
          <span>Chain</span>
        </div>
        <div className="vb-badge" aria-hidden>
          <svg viewBox="0 0 200 200">
            <path d="M100 8 L192 80 L178 80 L178 190 L22 190 L22 80 L8 80Z" />
          </svg>
          <div className="vb-badge-txt">
            <small>sample</small>
            <b>awards</b>
            <em>Best new<br />chain</em>
          </div>
        </div>
        <p className="vb-award-cap">A sample award, shown here as a design placeholder.</p>
      </section>

      <section className="vb-clips vb-draw">
        <Bolt className="vb-cb1" d={BOLTS[1]} />
        <Bolt className="vb-cb2" d={BOLTS[0]} />
        {CLIPS.map((c, i) => (
          <figure className="vb-clip" key={c.t} style={{ ["--r" as string]: `${[-5, 4, -3, 6][i]}deg` }}>
            <div className="vb-clip-img">
              <img src={U(c.img, 700)} alt="" />
              <span className="vb-mute" aria-hidden>
                <svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M16 9l5 6M21 9l-5 6" /></svg>
              </span>
            </div>
            <figcaption>{c.t}</figcaption>
          </figure>
        ))}
      </section>

      <section className="vb-table">
        <h2 className="vb-rise vb-table-title">
          <Lines text={["What's on", "the table?"]} />
        </h2>
        <div className="vb-table-band" />
      </section>

      <section className="vb-menu">
        <div className="vb-menu-track">
          <div className="vb-menu-intro">
            <h2 className="vb-h2 vb-dark">Wanna see the whole menu?</h2>
            <Sticker tilt={-5}>Order here!</Sticker>
          </div>
          {BUNS.map((b) => (
            <article className="vb-bun" key={b.b}>
              <h3><span>{b.a}</span><em>{b.b}</em><span>{b.c}</span></h3>
              <img src={U(b.img, 800)} alt={`${b.a} ${b.b} ${b.c}`} />
            </article>
          ))}
        </div>
      </section>

      <section className="vb-social vb-draw">
        <h2 className="vb-rise vb-h2 vb-social-title">
          <Lines text={["Follow us so you", "don't miss a bite"]} />
        </h2>
        <div className="vb-icons">
          {["Instagram", "Facebook", "TikTok"].map((s) => (
            <a key={s} href="#" aria-label={s} onClick={(e) => e.preventDefault()}>
              <svg viewBox="0 0 24 24">
                {s === "Instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></>}
                {s === "Facebook" && <path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1z" />}
                {s === "TikTok" && <path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.46V7.9A7 7 0 1 0 18 14V8.6a6.5 6.5 0 0 0 3 .9V6a4 4 0 0 1-4-3z" />}
              </svg>
            </a>
          ))}
        </div>
        <Bolt className="vb-sb1" d={BOLTS[2]} />
        <Bolt className="vb-sb2" d={BOLTS[3]} />
        <Sparkle className="vb-sp1" />
        <Sparkle className="vb-sp2" />
        <Sparkle className="vb-sp3" />
        <div className="vb-cols6">
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <div className="vb-col" key={c}>
              {SOCIAL.filter((_, i) => i % 6 === c).map((s) => (
                <img key={s} src={U(s, 500)} alt="" />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="vb-jobs">
        <svg className="vb-jobs-edge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
          <path d="M0 120 L0 40 L90 90 L170 10 L260 80 L360 30 L470 100 L560 20 L660 85 L760 15 L860 95 L960 35 L1060 90 L1160 5 L1260 80 L1350 30 L1440 70 L1440 120Z" />
        </svg>
        <div className="vb-jobs-in">
          <div className="vb-job">
            <Sparkle className="vb-js1" />
            <h3>Come work at<br />Voltbun</h3>
            <div className="vb-pop"><Sticker tilt={-4}>Click here!</Sticker></div>
          </div>
          <div className="vb-job">
            <Sparkle className="vb-js2" />
            <h3>Or open your own<br />Voltbun</h3>
            <div className="vb-pop"><Sticker tilt={5}>Click here!</Sticker></div>
          </div>
        </div>
      </section>

      <footer className="vb-foot">
        <svg className="vb-foot-mount" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden>
          <path d="M0 260 L0 150 L120 70 L210 140 L330 30 L450 130 L560 60 L690 150 L800 40 L930 120 L1040 20 L1150 130 L1260 60 L1370 140 L1440 90 L1440 260Z" />
        </svg>
        <Logo className="vb-foot-logo" />
        <div className="vb-foot-bar">
          <span>All rights reserved to Voltbun. A fictional brand.</span>
          <span>Design replica for study. Photos from Unsplash.</span>
        </div>
      </footer>
    </div>
  );
}
