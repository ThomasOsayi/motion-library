"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Grain from "./Grain";
import { IMAGES, SERVICES, STEPS, img } from "./content";

const TAGLINE =
  "Bespoke vehicles built on character, intent, and identity. Not simply modified.";

/* ---------- small pieces ---------- */

function Mark({ size = 26 }: { size?: number }) {
  // Original monogram: two offset blades forming an H-like crest
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 42 26" fill="currentColor" aria-hidden="true">
      <path d="M0 26 L9 0 H15 L6 26 Z" />
      <path d="M27 26 L36 0 H42 L33 26 Z" />
      <path d="M10 15 H32 L30.4 19.5 H8.4 Z" />
    </svg>
  );
}

function Logo({ word = true }: { word?: boolean }) {
  return (
    <span className="logo">
      <Mark />
      {word && <span className="logo-word">HALDEN</span>}
    </span>
  );
}

function Socials() {
  return (
    <div className="socials" aria-label="Social links">
      <a href="#" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3.3 6.8H5v8.4h2.3V9.8ZM6.2 6a1.3 1.3 0 1 0 0 2.7 1.3 1.3 0 0 0 0-2.7Zm12.8 7.4c0-2.3-1.2-3.8-3.3-3.8-1.1 0-1.9.6-2.2 1.2V9.8h-2.2v8.4h2.3v-4.4c0-1.1.4-1.9 1.4-1.9s1.4.8 1.4 2v4.3H19v-4.8Z" /></svg>
      </a>
      <a href="#" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" /></svg>
      </a>
      <a href="#" aria-label="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 12 2Z" /></svg>
      </a>
    </div>
  );
}

function Btn({ children, href = "#contact" }: { children: React.ReactNode; href?: string }) {
  return (
    <a className="btn" href={href}>
      <span>{children}</span>
    </a>
  );
}

function Lines({ lines, className = "", as: Tag = "h2" }: { lines: string[]; className?: string; as?: "h1" | "h2" | "h3" | "p" }) {
  return (
    <Tag className={`lines ${className}`} data-reveal="lines">
      {lines.map((l, i) => (
        <span className="line" key={i}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

function Letters({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h2 className={`letters ${className}`} data-reveal="letters" aria-label={text}>
      {text.split("").map((c, i) => (
        <span className="ch" key={i} aria-hidden="true">
          {c === " " ? " " : c}
        </span>
      ))}
    </h2>
  );
}

/* ---------- page ---------- */

export default function Site() {
  const [entered, setEntered] = useState(false);
  const [menu, setMenu] = useState(false);
  const [step, setStep] = useState(0);
  const [service, setService] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // Lenis + ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.scrollTo(0, 0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Intro gate animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 });
      tl.from(".gate .logo", { opacity: 0, y: -10, duration: 0.8, ease: "power3.out" })
        .fromTo(
          ".gate .word",
          { opacity: 0, filter: "blur(10px)" },
          { opacity: 1, filter: "blur(0px)", duration: 0.6, stagger: 0.14, ease: "power2.out" },
          "-=0.3"
        )
        .fromTo(".gate-progress i", { scaleX: 0 }, { scaleX: 1, duration: 2.2, ease: "none" }, "<")
        .fromTo(".gate-actions > *", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" });
      gsap.set(".hero-title .line > span", { yPercent: 110 });
      gsap.set(".hero-media", { opacity: 0, scale: 1.12 });
    }, root);
    return () => ctx.revert();
  }, []);

  const enter = useCallback(() => {
    gsap
      .timeline({
        onComplete: () => {
          setEntered(true);
          lenisRef.current?.start();
          ScrollTrigger.refresh();
        },
      })
      .to(".gate-inner", { opacity: 0, y: -20, duration: 0.6, ease: "power2.in" })
      .to(".gate", { opacity: 0, duration: 0.6, ease: "power2.inOut" })
      .to(".hero-media", { opacity: 1, scale: 1, duration: 1.8, ease: "power3.out" }, "-=0.3")
      .to(".hero-title .line > span", { yPercent: 0, duration: 1.2, stagger: 0.12, ease: "power4.out" }, "-=1.5")
      .from(".header", { opacity: 0, y: -16, duration: 0.8, ease: "power3.out" }, "<");
  }, []);

  // Scroll-driven animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Hero pinned sequence
      const htl = gsap.timeline({
        scrollTrigger: { trigger: ".hero-wrap", start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      htl
        .to(".hero-title", { yPercent: -40, opacity: 0, ease: "none", duration: 0.35 }, 0)
        .to(".hero-media", { scale: 0.86, opacity: 0, ease: "none", duration: 0.5 }, 0.05)
        .fromTo(
          ".manifesto .line > span",
          { yPercent: 100, opacity: 0, filter: "blur(12px)" },
          { yPercent: 0, opacity: 1, filter: "blur(0px)", stagger: 0.08, duration: 0.3, ease: "power2.out" },
          0.42
        )
        .to(".manifesto", { opacity: 1, duration: 0.25 }, 0.75);

      // Generic line reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        if (el.closest(".hero-wrap")) return;
        gsap.from(el.querySelectorAll(".line > span"), {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="letters"]').forEach((el) => {
        gsap.from(el.querySelectorAll(".ch"), {
          yPercent: 110,
          opacity: 0,
          duration: 1,
          stagger: 0.035,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // Approach steps (sticky)
      ScrollTrigger.create({
        trigger: ".steps",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => setStep(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length))),
      });

      // Statement word scrub
      gsap.fromTo(
        ".statement .w",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: ".statement", start: "top 75%", end: "bottom 60%", scrub: true },
        }
      );

      // Services (sticky)
      ScrollTrigger.create({
        trigger: ".services",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => setService(Math.min(SERVICES.length - 1, Math.floor(s.progress * SERVICES.length))),
      });

      // Ordinary
      gsap.fromTo(
        ".strike",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".ordinary", start: "top 70%", end: "top 25%", scrub: true } }
      );
      gsap.fromTo(
        ".ord-ghost",
        { opacity: 1 },
        { opacity: 0.25, ease: "none", scrollTrigger: { trigger: ".ordinary", start: "top 55%", end: "top 15%", scrub: true } }
      );
      const st = gsap.timeline({
        scrollTrigger: { trigger: ".stack", start: "top top", end: "bottom bottom", scrub: 0.5 },
      });
      st.fromTo(".stack-img.s1", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "none" })
        .fromTo(".stack-img.s0 img", { scale: 1 }, { scale: 1.12, ease: "none" }, "<")
        .fromTo(".stack-img.s2", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "none" })
        .fromTo(".stack-img.s1 img", { scale: 1 }, { scale: 1.12, ease: "none" }, "<");

      // Parallax full-bleed panels
      gsap.utils.toArray<HTMLElement>(".panel-img").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -10 },
          { yPercent: 10, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });

      // Footer car rises
      gsap.fromTo(
        ".foot-car",
        { yPercent: 25, opacity: 0.2 },
        { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".footer", start: "top 90%", end: "bottom bottom", scrub: true } }
      );
      gsap.fromTo(
        ".foot-title .dim",
        { opacity: 0.25 },
        { opacity: 0.6, ease: "none", scrollTrigger: { trigger: ".footer", start: "top 60%", end: "bottom bottom", scrub: true } }
      );

      // Page progress line
      gsap.fromTo(
        ".progress i",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true } }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  // Lock scroll while menu is open
  useEffect(() => {
    if (!entered) return;
    if (menu) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [menu, entered]);

  const toTop = () => lenisRef.current?.scrollTo(0, { duration: 2.2 });

  return (
    <div ref={root} className={`site atelier ${entered ? "is-entered" : ""}`}>
      <a href="#main" className="skip">Skip to content</a>
      <Grain className="grain-fixed" />

      {/* Intro gate */}
      {!entered && (
        <div className="gate" role="dialog" aria-label="Enter site">
          <div className="gate-inner">
            <div className="gate-top"><Logo word={false} /></div>
            <p className="gate-tagline">
              {TAGLINE.split(" ").map((w, i) => (
                <span className="word" key={i}>{w} </span>
              ))}
            </p>
            <div className="gate-actions">
              <div className="gate-btns">
                <button onClick={enter}>Accept &amp; Enter</button>
                <button onClick={enter}>Decline &amp; Enter</button>
              </div>
              <p className="gate-note">
                This demo sets no analytics cookies. Either choice enters the site.
              </p>
            </div>
          </div>
          <div className="gate-progress"><i /></div>
        </div>
      )}

      {/* Header */}
      <header className="header">
        <Socials />
        <a href="#" className="header-logo" aria-label="Halden home" onClick={(e) => { e.preventDefault(); toTop(); }}>
          <Logo />
        </a>
        <button className="nav-btn" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="menu">
          <span>Navigate</span>
          <i className="burger"><b /><b /></i>
        </button>
      </header>

      {/* Menu */}
      <div id="menu" className={`menu ${menu ? "open" : ""}`} aria-hidden={!menu}>
        <div className="menu-bg" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="menu-top">
          <Socials />
          <Logo />
          <button className="menu-close" onClick={() => setMenu(false)}>
            <span>Close</span>
            <svg viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.4"><path d="M1 1l12 12M13 1L1 13" /></svg>
          </button>
        </div>
        <nav className="menu-links">
          {["Builds", "Stock", "Contact"].map((l, i) => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ transitionDelay: `${menu ? 0.25 + i * 0.08 : 0}s` }} onClick={() => setMenu(false)}>
              <span>{l}</span>
            </a>
          ))}
        </nav>
        <div className="menu-sub">
          <a href="#">Legal</a>
          <a href="#">Cookie settings</a>
        </div>
        <div className="menu-foot">
          <span>© 2026 Halden Atelier</span>
          <span>Fictional demo build</span>
        </div>
      </div>

      <main id="main">
        {/* Hero + manifesto */}
        <section className="hero-wrap">
          <div className="hero-sticky">
            <div className="hero-media">
              <img src={img(IMAGES.hero, 2400)} alt="Black sports car lit in a dark studio" />
              <div className="hero-shade" />
            </div>
            <Lines as="h1" className="hero-title serif" lines={["For Those Who", "Refuse Ordinary"]} />
            <div className="manifesto">
              <Lines className="serif" lines={["We Don’t Modify Cars", "We Build Them For You"]} />
            </div>
          </div>
        </section>

        {/* Intro + approach */}
        <section className="intro">
          <p className="intro-lede" data-reveal="fade">
            A private automotive atelier for bespoke styling, performance and craft.
          </p>
          <div className="approach">
            <Lines className="serif h2" lines={["Our Approach", "To Every Build"]} />
            <div className="approach-copy" data-reveal="fade">
              <p>Every decision is deliberate. Every detail answers to your taste, your lifestyle and your standards.</p>
              <Btn>Start your project</Btn>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="steps" style={{ height: `${STEPS.length * 100}vh` }}>
          <div className="steps-sticky">
            {STEPS.map((s, i) => (
              <div key={s.title} className="steps-bg" data-active={i === step}>
                <img src={img(s.image, 1200)} alt="" />
              </div>
            ))}
            <div className="steps-grid">
              <div className="steps-frame">
                {STEPS.map((s, i) => (
                  <div key={s.title} className="steps-img" data-active={i === step} data-past={i < step}>
                    <img src={img(s.image, 1400)} alt={s.title} />
                  </div>
                ))}
              </div>
              <div className="steps-text">
                {STEPS.map((s, i) => (
                  <div key={s.title} className="step" data-active={i === step}>
                    <div className="count"><span>{String(i + 1).padStart(2, "0")}</span> / {String(STEPS.length).padStart(2, "0")}</div>
                    <h3 className="serif h2 mask"><span>{s.title}</span></h3>
                    <p className="mask-p">{s.body}</p>
                    <Btn>Start your project</Btn>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Statement */}
        <section className="statement">
          <h2 className="serif statement-text">
            {"A car should speak before it moves. Every line, every material, every finish is chosen."
              .split(" ")
              .map((w, i) => (
                <span className="w" key={i}>{w} </span>
              ))}
          </h2>
          <div className="statement-side" data-reveal="fade">
            <p>
              Our services are shaped with intent, from exterior styling and interior refinement to performance,
              detailing and bespoke finishes. Each one sharpens the car’s character without overpowering it.
            </p>
            <Btn>Start your project</Btn>
          </div>
        </section>

        {/* Services */}
        <section className="services" style={{ height: `${SERVICES.length * 100}vh` }}>
          <div className="services-sticky">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="svc-bg" data-active={i === service}>
                <img src={img(s.image, 2200)} alt="" />
              </div>
            ))}
            <div className="svc-shade" />
            <div className="svc-content">
              {SERVICES.map((s, i) => (
                <div key={s.title} className="svc" data-active={i === service}>
                  <div className="eyebrow">Service</div>
                  <h3 className="serif h2 mask"><span>{s.title}</span></h3>
                  <p className="mask-p">{s.body}</p>
                  <Btn>Start your project</Btn>
                </div>
              ))}
            </div>
            <ol className="svc-list">
              {SERVICES.map((s, i) => (
                <li key={s.title} data-active={i === service}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Ordinary ends here */}
        <section className="ordinary">
          <div className="ord-head">
            <h2 className="serif ord-title">
              <span className="ord-ghost">Ordinary<i className="strike" /></span>
              <span className="line"><span><em>E</em>nds Here</span></span>
            </h2>
            <p data-reveal="fade">
              Complete expressions of taste, intent and individuality, shaped through detail, restraint and presence.
            </p>
          </div>
        </section>
        <section className="stack">
          <div className="stack-sticky">
            {IMAGES.stack.map((id, i) => (
              <div key={id} className={`stack-img s${i}`}>
                <img src={img(id, 2200)} alt="" />
              </div>
            ))}
          </div>
        </section>

        {/* Builds */}
        <section className="panel" id="builds">
          <img className="panel-img" src={img(IMAGES.builds, 2400)} alt="Red sports car headlight detail" />
          <div className="panel-shade" />
          <div className="panel-copy">
            <Letters className="serif h2" text="Previous Builds" />
            <p data-reveal="fade">A collection of past commissions, shaped by craft, character and the people behind the wheel.</p>
            <div data-reveal="fade"><Btn href="#builds">Explore builds</Btn></div>
          </div>
        </section>

        {/* Stock */}
        <section className="panel" id="stock">
          <img className="panel-img" src={img(IMAGES.stock, 2400)} alt="Line of performance cars parked at night" />
          <div className="panel-shade" />
          <div className="panel-copy">
            <Letters className="serif h2" text="Available Stock" />
            <p data-reveal="fade">Finished builds ready for a new owner. Refined with intent, engineered with purpose.</p>
            <div data-reveal="fade"><Btn href="#stock">Browse stock</Btn></div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer" id="contact">
          <div className="foot-top">
            <div className="eyebrow" data-reveal="fade">Are you ready to</div>
            <h2 className="serif foot-title" data-reveal="lines">
              <span className="line"><span>Refuse</span></span>
              <span className="line"><span className="dim">Ordinary</span></span>
            </h2>
          </div>
          <div className="foot-car">
            <img src={img(IMAGES.footer, 2400)} alt="Sports car tail lights at night" />
          </div>
          <div className="foot-bar">
            <span>© 2026 Halden Atelier. Fictional demo.</span>
            <button className="btn" onClick={toTop}><span>Back to top</span></button>
            <span>Photography via Unsplash</span>
          </div>
        </footer>
      </main>

      <div className="progress" aria-hidden="true"><i /></div>
    </div>
  );
}
