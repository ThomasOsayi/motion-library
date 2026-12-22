"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { charInk } from "@/lib/patterns/char-ink";
import { chartContours, chartBlobs } from "@/lib/patterns/chart-lines";
import { NAV, YACHTS, SERVICES, BENEFITS, JOURNEYS, REVIEWS, FAQS, RESOURCES } from "./content";

/* ---------- small pieces ---------- */
function Logo() {
  return (
    <span className="lw-logo" aria-label="Leeward Yacht Group">
      <span className="lw-logo-w" aria-hidden="true">L<i className="d" />EE<i className="p" />W A R<i className="pp" />D</span>
      <span className="lw-logo-s" aria-hidden="true">Yacht Group</span>
    </span>
  );
}

function Helm({ className = "" }: { className?: string }) {
  return (
    <svg className={`lw-helm ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="20" cy="20" r="9" /><circle cx="20" cy="20" r="3.2" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
          return <g key={i}><path d={`M${20 + c * 3.2} ${20 + s * 3.2}L${20 + c * 15} ${20 + s * 15}`} /><circle cx={20 + c * 16.4} cy={20 + s * 16.4} r="1.6" /></g>;
        })}
      </g>
    </svg>
  );
}

function Caption({ coord, label, light = false }: { coord: string; label: ReactNode; light?: boolean }) {
  return (
    <div className={`lw-cap${light ? " is-light" : ""}`} data-fade>
      <p className="lw-coord">{coord}</p>
      <p className="lw-label">{label}</p>
    </div>
  );
}

function Btn({ children, dark = false, dot = false, outline = false, onClick }: { children: ReactNode; dark?: boolean; dot?: boolean; outline?: boolean; onClick?: () => void }) {
  return (
    <a href="#" className={`lw-btn${dark ? " is-dark" : ""}${outline ? " is-outline" : ""}`} onClick={(e) => { e.preventDefault(); onClick?.(); }}>
      {dot && <i className="lw-btn-dot" />}<span>{children}</span>
    </a>
  );
}

function Title({ children, className = "" }: { children: string; className?: string }) {
  return <h2 className={`lw-title ${className}`} data-ink>{children}</h2>;
}

function Chart({ seed, w = 1280, h = 800, color = "#fff", opacity = 0.45 }: { seed: number; w?: number; h?: number; color?: string; opacity?: number }) {
  const svg = useMemo(() => chartContours(w, h, { seed, lines: 6, color, opacity }), [seed, w, h, color, opacity]);
  return <div className="lw-chart" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
function Blobs({ seed, w = 600, h = 400, className = "" }: { seed: number; w?: number; h?: number; className?: string }) {
  const svg = useMemo(() => chartBlobs(w, h, { seed, bg: "#dfe9ff" }), [seed, w, h]);
  return <div className={`lw-blobs ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
function Grid() {
  return <div className="lw-grid" aria-hidden="true"><i /><i /><i /></div>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const yachts = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [yp, setYp] = useState(0);
  const [hideHead, setHideHead] = useState(false);
  const [darkHead, setDarkHead] = useState(false);
  const [svc, setSvc] = useState<number | null>(null);
  const [faq, setFaq] = useState(0);
  const [jr, setJr] = useState(0);
  const [rv, setRv] = useState(0);
  const [look, setLook] = useState("Ask a question");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // letter ink on the big titles and statements (black-40 to black, char by char)
    const kills = Array.from(el.querySelectorAll<HTMLElement>("[data-ink]")).map((t) =>
      charInk(t, { start: "top 85%", end: t.classList.contains("lw-state") ? "+=55%" : "+=30%", reduced }));
    // fade-ins
    const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    if (reduced) fades.forEach((f) => f.classList.add("in")); else fades.forEach((f) => io.observe(f));

    // header: hide on the way down, show on the way up; light text over dark sections
    let lastY = scrollY, raf = 0;
    const darks = Array.from(el.querySelectorAll<HTMLElement>("[data-dark]"));
    const tick = () => {
      raf = 0;
      const y = scrollY;
      setHideHead(y > 120 && y > lastY);
      lastY = y;
      setDarkHead(darks.some((d) => { const r = d.getBoundingClientRect(); return r.top <= 35 && r.bottom > 35; }));
      // pinned yachts: progress through the tall body
      const yb = yachts.current;
      if (yb) {
        const r = yb.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
        setYp(p);
        setSlide(Math.min(YACHTS.length - 1, Math.floor(p * YACHTS.length)));
      }
      // helm turns with the page
      el.style.setProperty("--helm", `${(y / 6) % 360}deg`);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { kills.forEach((k) => k()); io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); clearTimeout(t); };
  }, []);

  const jump = (i: number) => {
    const yb = yachts.current; if (!yb) return;
    const top = yb.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((i + 0.5) / YACHTS.length) * (yb.offsetHeight - innerHeight), behavior: "smooth" });
  };

  return (
    <div className="leeward" ref={root}>
      {/* header */}
      <header className={`lw-head${hideHead ? " is-hidden" : ""}${darkHead ? " is-dark" : ""}`}>
        <a href="#" onClick={(e) => e.preventDefault()}><Logo /></a>
        <nav className="lw-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.label} href="#" onClick={(e) => e.preventDefault()}>{n.label}{n.drop && <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>}</a>
          ))}
        </nav>
        <button className="lw-burger" type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><span /><span /></button>
      </header>
      <div className={`lw-mnav${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        {NAV.map((n) => <a key={n.label} href="#" onClick={(e) => { e.preventDefault(); setMenu(false); }}>{n.label}</a>)}
        <Btn dot>Contact us</Btn>
      </div>

      <div className="lw-helm-fix" aria-hidden="true"><Helm /></div>

      <main>
        {/* hero */}
        <section className="lw-hero" data-dark>
          <picture className="lw-hero-bg">
            <source media="(max-width: 767px)" srcSet="/leeward/hero-m.jpg" />
            <img src="/leeward/hero.jpg" alt="A sailing catamaran under way along a rocky coast" />
          </picture>
          <Chart seed={3} />
          <Grid />
          <div className="lw-hero-in">
            <h1 data-fade>Yachting plans steered by Leeward&apos;s know-how</h1>
            <div className="lw-hero-r" data-fade>
              <p>An independent performance yacht brokerage whose advisors help clients buy, sell, build and look after fast cruising yachts.</p>
              <Btn dot>Contact us</Btn>
            </div>
          </div>
        </section>

        {/* nice to meet you */}
        <section className="lw-meet">
          <Blobs seed={14} w={1280} h={82} className="lw-meet-band" />
          <div className="lw-meet-grid">
            <Caption coord={"50° 37′ 00″ N, 3° 24′ 00″ W"} label="Nice to meet you" />
            <h2 className="lw-state" data-ink>With years in ocean racing, long-distance cruising, deliveries and new-build advisory, we have the experience to find the right yacht for you.</h2>
            <figure className="lw-portrait" data-fade>
              <Blobs seed={21} w={480} h={560} />
              <img src="/leeward/p1.jpg" alt="Sample founder portrait" />
            </figure>
            <div className="lw-author" data-fade>
              <p className="n">Calum Reyes</p>
              <p className="r">Founder (sample person)</p>
            </div>
            <div className="lw-meet-copy" data-fade>
              <p>I started Leeward to fill the gap between yards, private sellers and buyers who want a straight answer. Too many people were sold the wrong boat by someone who had never sailed it.</p>
              <p>We do it differently: practical knowledge from the deck, a small client list and advice we would give our own families.</p>
              <p>Welcome aboard.</p>
            </div>
            <div className="lw-stats" data-fade>
              <div><b>18+</b><span>years at sea between us (sample)</span></div>
              <div><b>$90M+</b><span>of pre-owned yachts sold (sample)</span></div>
            </div>
          </div>
          <div className="lw-meet-bottom">
            <h2 className="lw-state wide" data-ink>Our knowledge and time on the water go into one thing: finding the boat that fits how you really want to sail.</h2>
            <div className="lw-meet-cta" data-fade>
              <p>Your next passage, properly planned.</p>
              <Btn dark>Meet your brokers</Btn>
            </div>
          </div>
        </section>

        {/* yachts: pinned slides */}
        <section className="lw-yachts" data-dark style={{ ["--n" as string]: YACHTS.length, ["--i" as string]: slide }}>
          <div className="lw-yachts-body" ref={yachts}>
            <div className="lw-yachts-in">
              <div className="lw-yimgs">
                {YACHTS.map((y, i) => (
                  <div key={y.name} className={`lw-yimg${i === slide ? " on" : ""}${i < slide ? " past" : ""}`}>
                    <picture>{y.mimg && <source media="(max-width: 767px)" srcSet={y.mimg} />}<img src={y.img} alt={`${y.name}, sample listing`} loading="lazy" /></picture>
                  </div>
                ))}
                <Chart seed={8} />
                <Grid />
              </div>
              <div className="lw-ytop"><Caption coord={"41° 29′ 17″ N, 71° 18′ 45″ W"} label="Brokerage for fast cruising multihulls" light /></div>
              <a className="lw-yall" href="#" onClick={(e) => e.preventDefault()}><span>View all yachts</span><i>+</i></a>
              <div className="lw-yslides">
                {YACHTS.map((y, i) => (
                  <div key={y.name} className={`lw-yslide${i === slide ? " on" : ""}`} aria-hidden={i !== slide}>
                    <h3 className="lw-yname">{y.name.split("").map((c, k) => <span key={k} style={{ ["--k" as string]: k }}>{c === " " ? "\u00a0" : c}</span>)}</h3>
                    <div className="lw-spec">
                      {y.specs.map(([a, b]) => <div key={a}><span>{a}</span><span>{b}</span></div>)}
                      <Btn outline>Learn more</Btn>
                      <p className="lw-sample">Sample listing</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="lw-ruler" aria-label="Listings">
                <div className="lw-ticks" />
                {YACHTS.map((y, i) => (
                  <button key={y.name} type="button" className={`lw-tick${i === slide ? " on" : ""}`} style={{ left: `${(i / (YACHTS.length - 1)) * 100}%` }} onClick={() => jump(i)} aria-label={`Show ${y.name}`}>{String(i + 1).padStart(2, "0")}</button>
                ))}
                <i className="lw-mark" style={{ left: `${yp * 100}%` }} />
              </div>
            </div>
          </div>
        </section>

        {/* services */}
        <section className="lw-services">
          <div className="lw-top">
            <Caption coord={"41° 29′ 17″ N, 71° 18′ 45″ W"} label="A wide range of services" />
            <Title className="at-c2">Services</Title>
          </div>
          <div className="lw-svc" onMouseLeave={() => setSvc(null)}>
            {SERVICES.map((s, i) => (
              <div key={s.t} className={`lw-svc-item${svc === i ? " on" : ""}`} onMouseEnter={() => setSvc(i)} onClick={() => setSvc(svc === i ? null : i)}>
                <div className="lw-svc-default"><span className="num">{String(i + 1).padStart(2, "0")}</span><h3>{s.t}</h3></div>
                <div className="lw-svc-hover">
                  <Blobs seed={30 + i} w={230} h={190} className="lw-svc-blob" />
                  <div className="lw-svc-mid"><p className="t">{s.t}</p><Btn dark>Explore</Btn></div>
                  <p className="lw-svc-d">{s.d}</p>
                  <div className="lw-svc-img"><img src={s.img} alt="" loading="lazy" /></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* benefits */}
        <section className="lw-benefits">
          <div className="lw-top b">
            <Caption coord={"23° 31′ 00″ N, 75° 45′ 00″ W"} label="Driven by the details" />
            <Title className="at-c1">Benefits</Title>
          </div>
          <div className="lw-ben-grid">
            {BENEFITS.map((b, i) => (
              <div key={b.t} className="lw-ben" data-fade style={{ transitionDelay: `${(i % 2) * 0.1}s` }}>
                <span className="lw-ben-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{[<path key="a" d="M12 3v18M5 9h14M7 21h10" />, <path key="b" d="M4 13l5 5L20 6" />, <g key="c"><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 3" /></g>, <path key="d" d="M12 3l2.6 5.4 5.9.9-4.3 4.1 1 5.9L12 16.6 6.8 19.3l1-5.9L3.5 9.3l5.9-.9Z" />][i]}</g></svg>
                </span>
                <div><h3>{b.t}</h3><p>{b.d}</p></div>
              </div>
            ))}
          </div>
        </section>

        {/* clients' journey */}
        <section className="lw-journey">
          <Caption coord={"20° 15′ 00″ S, 148° 57′ 00″ E"} label="Explore our clients' journeys" />
          <div className="lw-jtrack" style={{ transform: `translateX(${-jr * 100}%)` }}>
            {JOURNEYS.map((j, i) => (
              <article key={j.name} className={`lw-jcard${i === jr ? " on" : ""}`} aria-hidden={i !== jr}>
                <div className="lw-jbody">
                  <h3 className="lw-jname">{j.name}</h3>
                  <ul>{j.meta.map((m) => <li key={m}>{m}</li>)}</ul>
                  <p className="lw-jline">{j.line}</p>
                  <Btn outline>Explore story</Btn>
                  <div className="lw-jwho"><Blobs seed={40 + i} w={96} h={96} className="lw-jwho-img" /><div><h4>{j.who}</h4><p className="r">{j.role}</p><p>{j.text}</p></div></div>
                </div>
                <div className="lw-jimg"><img src={j.img} alt="" loading="lazy" /></div>
              </article>
            ))}
          </div>
          <div className="lw-arrows j">
            <button type="button" aria-label="Previous story" disabled={jr === 0} onClick={() => setJr((v) => Math.max(0, v - 1))}>&larr;</button>
            <button type="button" aria-label="Next story" disabled={jr === JOURNEYS.length - 1} onClick={() => setJr((v) => Math.min(JOURNEYS.length - 1, v + 1))}>&rarr;</button>
          </div>
        </section>

        {/* reviews */}
        <section className="lw-reviews">
          <div className="lw-top r">
            <Caption coord={"41° 29′ 26″ N, 71° 18′ 37″ W"} label="What our clients say" />
            <Title className="at-c2">Reviews</Title>
            <div className="lw-arrows">
              <button type="button" aria-label="Previous review" onClick={() => setRv((v) => (v + REVIEWS.length - 1) % REVIEWS.length)}>&larr;</button>
              <button type="button" aria-label="Next review" onClick={() => setRv((v) => (v + 1) % REVIEWS.length)}>&rarr;</button>
            </div>
          </div>
          <div className="lw-rv">
            {REVIEWS.map((r, i) => (
              <div key={i} className={`lw-rv-item${i === rv ? " on" : ""}`} aria-hidden={i !== rv}>
                <p className="q">&ldquo;{r.q}&rdquo;</p>
                <div><p className="t">{r.t}</p><p className="w">{r.who}</p><p className="ro">{r.role}</p></div>
              </div>
            ))}
          </div>
        </section>

        {/* faq */}
        <section className="lw-faq">
          <div className="lw-top f">
            <Caption coord={"7° 07′ 00″ N, 171° 04′ 00″ E"} label="Popular questions" />
            <Title className="at-c1">FAQs</Title>
            <Btn dark>Ask a question</Btn>
          </div>
          <div className="lw-acc">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`lw-acc-item${faq === i ? " on" : ""}`}>
                <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span><span className="q">{f.q}</span>
                  <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                </button>
                <div className="lw-acc-a"><div><p>{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </section>

        {/* contact with the mad-lib form */}
        <section className="lw-contact" data-dark>
          <div className="lw-contact-bg"><img src="/leeward/contact.jpg" alt="" loading="lazy" /></div>
          <Chart seed={12} h={640} />
          <Grid />
          <div className="lw-contact-top">
            <div>
              <Caption coord={"41° 29′ 26″ N, 71° 18′ 37″ W"} label="Talk to the Leeward brokers" light />
              <h2 className="lw-title light">Contact</h2>
            </div>
            <div className="lw-contact-info" data-fade>
              <p><span>Email</span><a href="#">hello@leeward.example</a></p>
              <p><span>Phone</span><a href="#">+1 000 000 0000 (sample)</a></p>
            </div>
          </div>
          <form className="lw-madlib" onSubmit={(e) => e.preventDefault()}>
            <p>Hello! My first name is <input aria-label="First name" placeholder="type..." size={6} />, last name is <input aria-label="Last name" placeholder="type..." size={6} /></p>
            <p>my email <input aria-label="Email" type="email" placeholder="type..." size={9} />, my phone number <span className="cc">+1</span> <input aria-label="Phone" placeholder="000-000-0000" size={8} /></p>
            <p className="chips">I&apos;m looking for {["Ask a question", "Buy yacht", "Sell yacht", "Build yacht"].map((c) => <button key={c} type="button" className={look === c ? "on" : ""} onClick={() => setLook(c)}>{c}</button>)}</p>
            <p>I&apos;m interested in <select aria-label="Listing" defaultValue=""><option value="" disabled>select a listing...</option>{YACHTS.map((y) => <option key={y.name}>{y.name}</option>)}</select> make <input aria-label="Make" placeholder="type..." size={5} /> model <input aria-label="Model" placeholder="type..." size={5} /></p>
            <p>Additionally, I&apos;m sharing more here: <input className="wide" aria-label="Message" placeholder="type..." /></p>
            <p className="fine">By clicking send you accept our <a href="#">Privacy Policy</a>. This is a design replica: the form sends nothing.</p>
            <button type="submit" className="lw-send">Contact us</button>
          </form>
        </section>

        {/* resources */}
        <section className="lw-res">
          <div className="lw-top">
            <Caption coord={"39° 34′ 00″ N, 2° 39′ 00″ E"} label="Go deeper into yachting" />
            <div className="at-c2 lw-res-t"><Title>Resources</Title><Btn dark>View all articles</Btn></div>
          </div>
          <div className="lw-res-grid">
            {RESOURCES.map((r, i) => (
              <a key={r.t} href="#" className="lw-res-card" onClick={(e) => e.preventDefault()} data-fade style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="lw-res-img"><Blobs seed={60 + i} w={400} h={300} /><img src={r.img} alt="" loading="lazy" /></div>
                <p className="d">{r.d}</p><h3>{r.t}</h3><p className="tag">{r.tag}</p>
              </a>
            ))}
          </div>
        </section>

        {/* newsletter */}
        <section className="lw-news" id="newsletter">
          <Blobs seed={77} w={400} h={600} className="lw-news-art" />
          <div className="lw-news-in">
            <Caption coord={"41° 29′ 17″ N, 71° 18′ 45″ W"} label="Stay up to date with our latest news" />
            <div>
              <h2 className="lw-title">Newsletter</h2>
              <form className="lw-news-f" onSubmit={(e) => e.preventDefault()}>
                <label><span>First name</span><input /></label>
                <label><span>Last name</span><input /></label>
                <label className="em"><span>Email address</span><input type="email" /></label>
                <button type="submit"><i className="lw-btn-dot dark" />Subscribe</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="lw-foot" data-dark>
        <Grid />
        <div className="lw-foot-top">
          <p className="lw-foot-claim">A boutique yacht brokerage for clients who love blue water and fast boats.</p>
          <div className="lw-foot-links">
            <div className="lw-social">{["IG", "FB", "IN", "YT"].map((s) => <a key={s} href="#" aria-label={s}>{s}</a>)}</div>
            <div className="cols">
              <div><h4>Key links</h4>{["Buy yacht", "Sell your yacht", "Build new yacht", "Shore support", "Resources", "About Leeward", "FAQs", "Contacts"].map((l) => <a key={l} href="#">{l}</a>)}</div>
              <div><h4>Contact</h4><a href="#">hello@leeward.example</a><a href="#">sales@leeward.example</a><a href="#">+1 000 000 0000</a></div>
            </div>
          </div>
        </div>
        <div className="lw-foot-bot">
          <div className="lw-foot-mark"><Logo /></div>
          <p>&copy; 2026 Leeward Yacht Group, a fictional brokerage. Design replica after rapideyachtgroup.com with original copy, art and Unsplash photos.</p>
        </div>
      </footer>
    </div>
  );
}
