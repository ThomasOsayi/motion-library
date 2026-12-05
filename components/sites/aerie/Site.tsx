"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const DIAL = ["1770625467384-304e461ef1be", "1759216853052-883040267c8c", "1774876549246-dfa8eae5d9f5", "1610389337008-84e005329867"];
const STORIES = [
  [{ c: "Mid-century office oasis", img: "1641232458416-feace752b346", tone: "orange", h: 280 }, { q: "It's quieter, which is delicious because I like to listen to birds.", c: "Comfort in a small cabin", img: "1758565811178-6341e9999f48", h: 616, video: true }, { c: "Simple, space-saving solutions", img: "1583847268964-b28dc8f51f92", tone: "orange", h: 360 }],
  [{ c: "Crisp and cozy bungalow", img: "1615529182904-14819c35db37", tone: "teal", h: 420 }, { c: "Calm in the guest room", img: "1605774337664-7a846e9cdf17", h: 280 }, { q: "From night one, it's achieved its goal. We are sleeping much better.", c: "A good night's sleep, at last", img: "1761319914911-71b059a655d8", h: 616, video: true }],
  [{ q: "Being on a houseboat, the size of the unit ended up being really helpful.", c: "Deck-by-deck climate control", img: "1762545112336-646c69e4888b", h: 616, video: true }, { c: "Exceptional efficiency in extreme cold", img: "1777895868494-4e01af8487b6", tone: "blue", h: 360 }],
];

function Iso() {
  const room = (x: number, y: number, fill: string, extra: React.ReactNode) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 60 L100 0 L200 60 L100 120 Z" fill={fill} stroke="#1a1a1a" strokeWidth="1.6" />
      <path d="M0 60 V-20 L100 -80 V0 Z M100 -80 L200 -20 V60 L100 0" fill="#fff" stroke="#1a1a1a" strokeWidth="1.6" />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${20 * i + 10} ${66 - 12 * i} L${110 + 20 * i} ${120 - 12 * i - 60 + 12 * i}`} stroke="#1a1a1a" strokeWidth=".6" opacity=".25" />)}
      {extra}
    </g>
  );
  return (
    <svg viewBox="0 0 560 420" className="ae-iso" aria-hidden>
      <g fill="none" stroke="#1a1a1a" strokeWidth="1.6" strokeLinejoin="round">
        <g className="ae-room r1">{room(30, 230, "#f6b5a3", <><path d="M40 50l40-24 40 24-40 24z" fill="#fff" /><path d="M60 -10h40v14h-40z" fill="#e8d5b8" /></>)}</g>
        <g className="ae-room r2">{room(250, 140, "#a8e6ef", <><path d="M60 50l50-30 30 18-50 30z" fill="#fff" /><path d="M120 -40l40 24v20l-40-24z" fill="#e8d5b8" /></>)}</g>
        <g className="ae-room r3">{room(300, 300, "#f08a6e", <><path d="M70 40l30-18 30 18-30 18z" fill="#fff" /><path d="M30 -20h46v12h-46z" fill="#e8d5b8" /></>)}</g>
      </g>
      {[[150, 150, "72°"], [500, 120, "73°"], [380, 270, "68°"]].map(([x, y, t]) => <g key={t as string} className="ae-temp"><circle cx={x as number} cy={y as number} r="20" fill="#1a1a1a" /><text x={x as number} y={(y as number) + 5} textAnchor="middle" fill="#fff" fontSize="13" fontFamily="var(--ae-sans)">{t}</text></g>)}
    </svg>
  );
}
const Pills = ({ dark = false }: { dark?: boolean }) => <div className={`ae-pills${dark ? " is-dark" : ""}`}><a href="#">Find an installer</a><a href="#">Become a partner</a></div>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [dial, setDial] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ start: 40, end: "max", toggleClass: { targets: ".ae-head", className: "is-up" } });
      if (RM) return;
      gsap.fromTo(".ae-hero img", { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power3.out" });
      gsap.from(".ae-hero-t > *", { y: 40, opacity: 0, duration: 1.1, stagger: 0.12, ease: "power3.out", delay: 0.3 });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.fromTo(".ae-dial-img", { clipPath: "inset(10% 8% 10% 8% round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".ae-dial", start: "top 85%", end: "center 55%", scrub: true } });
      // isometric rooms float up into place, temperature chips pop
      const iso = gsap.timeline({ scrollTrigger: { trigger: ".ae-split", start: "top 70%" } });
      iso.from(".ae-room", { y: 80, opacity: 0, duration: 0.9, stagger: 0.15, ease: "power3.out" }).from(".ae-temp", { scale: 0, transformOrigin: "center", duration: 0.5, stagger: 0.12, ease: "back.out(2.4)" }, "-=0.3");
      gsap.to(".ae-temp", { y: -6, duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: 0.3, delay: 2 });
      mm.add("(min-width: 900px)", () => {
        gsap.utils.toArray<HTMLElement>(".ae-col").forEach((el, i) => {
          gsap.fromTo(el, { y: [80, 0, 160][i] }, { y: [-40, 0, -80][i], ease: "none", scrollTrigger: { trigger: ".ae-stories", start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      gsap.to(".ae-pattern", { backgroundPositionY: "-400px", ease: "none", scrollTrigger: { trigger: ".ae-rich", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".ae-bento > *", { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".ae-bento", start: "top 80%" } });
      gsap.fromTo(".ae-wide img", { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ae-wide", start: "top bottom", end: "bottom top", scrub: true } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); mm.revert(); };
  }, []);

  return (
    <div className="ae" ref={root}>
      <p className="ae-strip">&ldquo;Finally, an energy-saving heat pump you won&rsquo;t want to hide.&rdquo; Tagline, not a press quote</p>
      <header className="ae-head">
        <a href="#" className="ae-logo">Aerie</a>
        <nav><a href="#">How It Works</a><a href="#">Tech Specs</a><a href="#">HVAC Professionals</a><a href="#">Contact Us</a></nav>
        <a href="#" className="ae-find">Find an installer</a>
      </header>

      <section className="ae-hero">
        <img src={U("1770736158887-9a0f3702416e", 2200)} alt="" />
        <div className="ae-hero-t">
          <h1>The smartest way to<br />heat and cool your home</h1>
          <p>Aerie is a fictional, intuitive and efficient ductless heat pump, installed by local partners. This page is a design study.</p>
          <div className="ae-pills is-hero"><a href="#">Find an installer</a><a href="#">Become a partner</a></div>
        </div>
      </section>

      <section className="ae-text"><h2 data-up>Comfort at your fingertips<br />that only gets smarter</h2><p data-up>Aerie is a single system made of four parts. The indoor unit, outdoor unit, dial and app work together to deliver a calm, smart home climate.</p></section>

      <section className="ae-dial">
        <div className="ae-dial-img">{DIAL.map((d, i) => <img key={d} className={i === dial ? "is-on" : ""} src={U(d, 1800)} alt="" />)}
          <div className="ae-thumbs">{DIAL.map((d, i) => <button key={d} className={i === dial ? "is-on" : ""} onClick={() => setDial(i)} aria-label={`View ${i + 1}`}><img src={U(d, 120)} alt="" /></button>)}</div>
        </div>
        <p>Meet the Aerie Dial, a compact thermostat that can be wall-mounted or set on a tabletop, making room-by-room and whole home control a breeze.</p>
      </section>

      <section className="ae-split">
        <div className="ae-split-t" data-up><p className="ae-k">How it works</p><h3>Control every room in your home from anywhere</h3><p>Ductless systems put you in control: set each room to its own temperature so everyone&rsquo;s comfortable. Aerie is even more efficient with <a href="#">Auto-Away</a>, which uses occupancy sensing to save energy when rooms are empty.</p><a href="#" className="ae-out">See how it works <i>→</i></a></div>
        <Iso />
      </section>

      <section className="ae-why">
        <div className="ae-why-h" data-up><h3>Why homeowners love Aerie</h3><p>Ask any owner and they will tell you: room-by-room control is a real change. The all-electric system offers high efficiency, precise temperature and more coziness, exactly where and when you want it. (Stories below are placeholders.)</p></div>
        <div className="ae-stories">
          {STORIES.map((col, ci) => (
            <div key={ci} className="ae-col">
              {col.map((s) => (
                <figure key={s.c} className={`ae-story${s.tone ? ` t-${s.tone}` : ""}${s.video ? " is-video" : ""}`} style={{ height: s.h }}>
                  <div className="ae-story-m"><img src={U(s.img, 700)} alt="" />{s.q && <p className="ae-q">&ldquo;{s.q}&rdquo; <small>Sample quote</small></p>}{s.video && <i className="ae-play">▶</i>}</div>
                  <figcaption>{s.c}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="ae-rich">
        <figure><img src={U("1773728939790-d33ee820ba23", 1200)} alt="" /></figure>
        <div className="ae-pattern" aria-hidden>{Array.from({ length: 14 }, (_, i) => <span key={i}>BETTER CLIMATE BY DESIGN BETTER CLIMATE BY DESIGN</span>)}</div>
      </section>

      <section className="ae-text"><p className="ae-k" data-up>Installation</p><h2 data-up>We make it easy, you make it yours</h2><p data-up>Installation is simple and fast, just like other ductless systems, with most homes upgraded in days by a network of certified partners.</p><Pills dark /></section>

      <section className="ae-bento">
        <div className="ae-b1"><h3>One system,<br />lots of benefits</h3></div>
        <figure className="ae-b2"><img src={U("1631510390389-c1e4fb20ff31", 800)} alt="" /></figure>
        <div className="ae-b3"><small>Industry-leading</small><h4>Warranty</h4><p>Up to a 12-year warranty for partners. (Sample terms.)</p></div>
        <div className="ae-b4"><small>Built-in</small><h4>Intelligence</h4><p>Smart occupancy sensing, remote diagnostics and over-the-air updates save time and money.</p></div>
        <div className="ae-b5"><small>Efficiency rating</small><h4>Sample</h4><p>Replace with a verified efficiency figure before launch.</p></div>
        <figure className="ae-b6"><img src={U("1663602692362-80e4564384c0", 800)} alt="" /></figure>
      </section>

      <section className="ae-text"><p className="ae-k" data-up>Tech specs</p><h2 className="sm" data-up>Sized to fit, powered to perform</h2><p data-up>An efficient heat pump uses less electricity for a more powerful system, saving money while paving the way to a more sustainable home.</p><a href="#" className="ae-out">Explore our tech specs <i>→</i></a></section>

      <section className="ae-wide"><img src={U("1691036561573-4b76998b60de", 2000)} alt="" /></section>

      <section className="ae-text"><h2 data-up>Get started today</h2><p data-up>Check availability in your area and connect with certified partners who share your vision for a more comfortable, efficient home.</p><Pills dark /></section>

      <footer className="ae-foot">
        <form onSubmit={(e) => e.preventDefault()}><h2>Subscribe to learn about our latest product news and availability.</h2><label>Email<input /></label><label>ZIP or postal code<input /></label><button>Submit</button></form>
        <nav>{[["Product", ["How It Works", "Tech Specs", "HVAC Professionals", "Find an Installer"]], ["Company", ["Our Story", "Careers", "News", "Heat Pumps"]], ["Need help?", ["FAQ", "Contact Us", "Support"]]].map(([h, ls]) => <div key={h as string}><p>{h as string}</p>{(ls as string[]).map((l) => <a key={l} href="#">{l}</a>)}</div>)}</nav>
        <div className="ae-legal"><span>© 2026 Aerie, a fictional brand</span><span>Motion Library study</span></div>
      </footer>
    </div>
  );
}
