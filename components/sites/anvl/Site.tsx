"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, TEMPLATES, WORK, PLANS } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Mark() {
  return (
    <a href="#" className="av-mark" onClick={(e) => e.preventDefault()}>
      <span className="av-mark-box">AV</span>ANVL
    </a>
  );
}

function Arrow() { return <svg viewBox="0 0 16 16" className="av-arr"><path d="M2 8h11M9 4l4 4-4 4" /></svg>; }

function Mock({ t }: { t: (typeof TEMPLATES)[number] }) {
  return (
    <div className={`av-mock av-mock-${t.theme}`}>
      <div className="av-browser">
        <div className="av-dots"><i /><i /><i /></div>
        <div className="av-site">
          <div className="av-site-nav"><b>{t.theme === "dark" ? "Theo Marsh" : t.theme === "photo" ? "Daniel Ash" : t.theme === "serif" ? "Issue 01 · Winter" : "Mara Quinn"}</b><span>About</span><span>Prices</span><em>Book a call</em></div>
          <img src={U(t.img, 1100)} alt="" />
          <div className="av-site-big">{t.mock}</div>
        </div>
      </div>
      <div className="av-phone">
        <div className="av-phone-top">9:41</div>
        <img src={U(t.phone, 500)} alt="" />
        <div className="av-phone-big">{t.mock}</div>
      </div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [cookie, setCookie] = useState(true);
  const [sent, setSent] = useState(false);
  const [menu, setMenu] = useState(false);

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

    let scene: { state: { heat: number; spin: number; lift: number }; destroy: () => void } | null = null;
    let dead = false;
    import("./forge").then(({ forge }) => { if (!dead && canvas.current) scene = forge(canvas.current); });

    const ctx = gsap.context(() => {
      // scroll to forge: the bar spins, heats up, rises away and the headline lands
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".av-hero", start: "top top", end: "+=140%", pin: true, scrub: RM ? false : 1,
        onUpdate: (s) => { if (scene) { scene.state.heat = 0.15 + Math.min(1, s.progress * 1.6) * 0.85; scene.state.spin = s.progress; scene.state.lift = s.progress > 0.55 ? (s.progress - 0.55) * 4 : 0; } } } });
      tl.to(".av-hint", { opacity: 0, duration: 0.15 }, 0)
        .to(".av-glow", { scale: 1.6, opacity: 1, duration: 0.5 }, 0)
        .to(".av-canvas", { opacity: 0.18, scale: 0.8, duration: 0.35 }, 0.55)
        .from(".av-h1 .av-l > span", { yPercent: 110, stagger: 0.06, duration: 0.3 }, 0.5)
        .from(".av-hero-sub, .av-hero-ctas", { opacity: 0, y: 30, stagger: 0.05, duration: 0.25 }, 0.7);

      if (RM) return;
      gsap.utils.toArray<HTMLElement>(".av-rise").forEach((el) => {
        gsap.from(el.querySelectorAll(".av-l > span"), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".av-fade").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 30, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });

      // stacked template cards: each one darkens and sinks as the next slides over it
      const cards = gsap.utils.toArray<HTMLElement>(".av-card");
      cards.forEach((c, i) => {
        if (i === cards.length - 1) return;
        gsap.to(c.querySelector(".av-card-in"), { scale: 0.94, filter: "brightness(0.62)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 120px", scrub: true } });
      });
      cards.forEach((c) => {
        gsap.from(c.querySelectorAll(".av-phone"), { y: 80, rotate: 6, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "top 30%", scrub: true } });
        gsap.from(c.querySelector(".av-ghost"), { xPercent: 30, opacity: 0, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "top 30%", scrub: true } });
      });

      // guide book swings round as it scrolls past
      gsap.fromTo(".av-book", { rotateY: -38, rotateX: 12, y: 60 }, { rotateY: -8, rotateX: 4, y: -40, ease: "none", scrollTrigger: { trigger: ".av-guide", start: "top bottom", end: "bottom top", scrub: true } });

      // pricing cards rise in turn
      gsap.from(".av-plan", { y: 80, opacity: 0, stagger: 0.12, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".av-plans", start: "top 80%" } });

      // giant footer word heats from the bottom
      gsap.fromTo(".av-foot-word", { backgroundPosition: "50% 0%" }, { backgroundPosition: "50% 100%", ease: "none", scrollTrigger: { trigger: ".av-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);

    return () => { dead = true; ctx.revert(); scene?.destroy(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="av" ref={root}>
      <header className="av-head">
        <Mark />
        <nav className={menu ? "is-on" : ""}>
          <a href="#templates">Templates</a>
          <a href="#guide">Free guide <span className="av-pdf">PDF</span></a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#templates" className="av-btn av-btn-hot av-head-cta">See templates <Arrow /></a>
        <button className="av-menu" onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /></button>
      </header>

      <section className="av-hero">
        <div className="av-glow" />
        <canvas ref={canvas} className="av-canvas" />
        <p className="av-kick">// Websites for personal trainers</p>
        <div className="av-hero-txt">
          <h1 className="av-h1">
            <span className="av-l"><span>Made to book clients.</span></span>
            <span className="av-l"><span>Not only</span></span>
            <span className="av-l"><span>to look sharp.</span></span>
          </h1>
          <p className="av-hero-sub">Website templates for trainers who are just starting out. A clear story, one simple next step for the client, and a site you can launch in an afternoon.</p>
          <div className="av-hero-ctas">
            <a href="#templates" className="av-btn av-btn-hot">See the templates <Arrow /></a>
            <a href="#guide" className="av-btn av-btn-line">Free PDF: your first 10 clients</a>
          </div>
        </div>
        <p className="av-hint">Scroll to forge &darr;</p>
      </section>

      <div className="av-ticker"><span>New trainer? Ten moves to land your first clients. No ad budget needed.</span></div>

      <section className="av-templates" id="templates">
        <div className="av-sec-head">
          <h2 className="av-h2 av-rise"><span className="av-l"><span>Pick a template.</span></span></h2>
          <p className="av-fade">Each one tells a different trainer&apos;s story, ends in one clear step (a call or a message) and is ready for leads from day one.</p>
        </div>
        <div className="av-stack">
          {TEMPLATES.map((t, i) => (
            <article className="av-card" key={t.code} style={{ top: `${90 + i * 14}px` }}>
              <div className="av-card-in">
                <Mock t={t} />
                <div className="av-info">
                  <span className="av-ghost" aria-hidden>{t.code}</span>
                  <div className="av-meta"><span>{t.code}</span><em className={t.tag === "Live" ? "is-live" : ""}>{t.tag}</em></div>
                  <h3>{t.name}</h3>
                  <b className="av-price">{t.price}</b>
                  <p>{t.desc}</p>
                  <small>{t.who}</small>
                  <div className="av-card-ctas">
                    <a href="#" className="av-btn av-btn-hot" onClick={(e) => e.preventDefault()}>Get it · {t.price} <Arrow /></a>
                    <a href="#" className="av-btn av-btn-line" onClick={(e) => e.preventDefault()}>Live demo</a>
                  </div>
                  <a href="#" className="av-details" onClick={(e) => e.preventDefault()}>Details <Arrow /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="av-all">
          <span>// The five newest. The full list filters by niche.</span>
          <a href="#" className="av-btn av-btn-line" onClick={(e) => e.preventDefault()}>View all templates</a>
        </div>
      </section>

      <section className="av-guide" id="guide">
        <div className="av-guide-txt">
          <p className="av-kick">// Free guide · PDF · 14 pages</p>
          <h2 className="av-h2 av-rise"><span className="av-l"><span>Your first</span></span><span className="av-l av-hotc"><span>10 clients.</span></span></h2>
          <p className="av-fade">Ten moves for new personal trainers. No ad budget, no reviews needed yet. Sample guide for this design study.</p>
          <a href="#" className="av-btn av-btn-hot av-fade" onClick={(e) => e.preventDefault()}>Get the free guide <Arrow /></a>
          <small className="av-note">Free. The PDF opens right away.</small>
        </div>
        <div className="av-book-wrap">
          <div className="av-book">
            <div className="av-book-face">
              <span className="av-mark-box">AV</span>
              <em>Free field guide</em>
              <strong>Your first<br />10 clients</strong>
              <span className="av-book-foot"><i>By Anvl</i><i>anvl.example</i></span>
            </div>
            <div className="av-book-spine" />
          </div>
        </div>
      </section>

      <section className="av-work">
        <div className="av-sec-head">
          <h2 className="av-h2 av-rise"><span className="av-l"><span>Built by people who ship.</span></span></h2>
          <p className="av-fade">Anvl is run by a small studio that builds sites for wellness and coaching businesses. Two sample projects below.</p>
        </div>
        <div className="av-work-grid">
          {WORK.map((w) => (
            <a href="#" key={w.name} className="av-work-card" onClick={(e) => e.preventDefault()}>
              <div className="av-work-shot">
                <div className="av-work-nav"><i /><i /><i /><i /></div>
                <p>{w.line}</p>
                <img src={U(w.img, 700)} alt="" />
              </div>
              <div className="av-work-cap"><h3>{w.name}</h3><span>{w.kind}</span></div>
            </a>
          ))}
        </div>
      </section>

      <section className="av-plans" id="pricing">
        <h2 className="av-h2 av-rise"><span className="av-l"><span>Pick your weight.</span></span></h2>
        <div className="av-plan-grid">
          {PLANS.map((p) => (
            <div className={`av-plan ${p.hot ? "is-hot" : ""}`} key={p.code}>
              <small>{p.code}</small>
              <b>{p.price}</b>
              <p>{p.d}</p>
              <ul>{p.list.map((l) => <li key={l}>&mdash;&nbsp;{l}</li>)}</ul>
              <a href="#" className={`av-btn ${p.hot ? "av-btn-hot" : "av-btn-line"}`} onClick={(e) => e.preventDefault()}>{p.cta}{p.hot && <Arrow />}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="av-contact" id="contact">
        <div>
          <p className="av-kick">// Contact</p>
          <h2 className="av-h2 av-rise"><span className="av-l"><span>Let&apos;s talk about</span></span><span className="av-l"><span>your site.</span></span></h2>
          <p className="av-fade">Tell us where you are now and where you want to be. We reply within one working day.</p>
          <dl>
            <div><dt>Email</dt><dd>hello@anvl.example</dd></div>
            <div><dt>Follow</dt><dd>Instagram · Facebook · X</dd></div>
          </dl>
        </div>
        {sent ? <div className="av-sent">Sent. In a real studio, a reply would land within one working day.</div> : (
          <form className="av-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div className="av-row"><label>Name<input placeholder="Your name" /></label><label>Email<input type="email" placeholder="you@email.com" /></label></div>
            <label>What do you need<select defaultValue="t"><option value="t">A template</option><option>Done for you</option><option>A custom site</option></select></label>
            <label>Your site or Instagram (optional)<input placeholder="instagram.com/yourname" /></label>
            <label>Message<textarea rows={4} placeholder="Where do your clients come from today, and what isn't working?" /></label>
            <button className="av-btn av-btn-hot" type="submit">Send enquiry <Arrow /></button>
            <small className="av-note">We only use your details to reply to you.</small>
          </form>
        )}
      </section>

      <footer className="av-foot">
        <div className="av-foot-top">
          <div><Mark /><p>Website templates for personal trainers. A fictional studio for this design replica.</p></div>
          <div><small>Product</small><a href="#">Templates</a><a href="#">Free guide</a><a href="#">Pricing</a></div>
          <div><small>Studio</small><a href="#">Custom website</a><a href="#">Privacy</a></div>
          <div><small>Contact</small><a href="#">hello@anvl.example</a><a href="#">Instagram</a></div>
        </div>
        <div className="av-foot-word" aria-hidden>ANVL</div>
        <div className="av-foot-bar"><span>Design replica for study · photos from Unsplash</span><span>Design is iron. Practice is the hammer.</span></div>
      </footer>

      {cookie && (
        <div className="av-cookie">
          <span>Sample cookie notice. Nothing loads, nothing is tracked.</span>
          <button onClick={() => setCookie(false)}>Decline</button>
          <button className="is-hot" onClick={() => setCookie(false)}>Accept</button>
        </div>
      )}
    </div>
  );
}
