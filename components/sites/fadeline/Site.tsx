"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, REELS, WALK, SERVICES, GALLERY, SHOPS, BARBERS, FAQ } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Logo({ big = false }: { big?: boolean }) {
  return (
    <svg className={big ? "fl-badge" : "fl-logo-m"} viewBox="0 0 100 100" aria-hidden>
      <circle cx="50" cy="50" r="48" className="fl-b-bg" />
      <circle cx="50" cy="50" r="44" className="fl-b-ring" />
      <path className="fl-b-f" d="M60 26c-10-4-20 2-22 14l-6 34M30 48h22" />
      <circle cx="50" cy="50" r="31" className="fl-b-ring2" />
    </svg>
  );
}

const TABS = Object.keys(SERVICES);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const reelRow = useRef<HTMLDivElement>(null);
  const [reel, setReel] = useState(0);
  const [tab, setTab] = useState(TABS[0]);
  const [shopF, setShopF] = useState("All");
  const [barber, setBarber] = useState(1);
  const [faq, setFaq] = useState(0);
  const [rev, setRev] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const barbers = BARBERS.filter((b) => shopF === "All" || b.s === shopF);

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
    const ctx = gsap.context(() => {
      // intro: the shop badge spins in over black, then the hero video photo shows through
      const intro = gsap.timeline({ onComplete: () => setLoaded(true) });
      if (RM) intro.set(".fl-intro", { autoAlpha: 0 });
      else intro.fromTo(".fl-intro .fl-badge", { scale: 1.4, rotate: -40, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.1, ease: "power3.out" })
        .to(".fl-intro", { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }, "+=0.4")
        .from(".fl-hero-in > *", { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, "-=0.4");

      // walkthrough: three rooms, pinned; each photo and its copy cross over
      const scenes = gsap.utils.toArray<HTMLElement>(".fl-scene");
      const wt = gsap.timeline({ scrollTrigger: { trigger: ".fl-walk", start: "top top", end: "bottom bottom", scrub: RM ? false : 0.6 } });
      scenes.forEach((s, i) => {
        if (i === 0) return;
        wt.fromTo(s, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "none", duration: 1 }, i - 0.5)
          .fromTo(s.querySelector("img"), { scale: 1.25 }, { scale: 1.05, ease: "none", duration: 1 }, i - 0.5)
          .fromTo(s.querySelectorAll(".fl-scene-txt > *"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.4 }, i - 0.1);
      });
      wt.to({}, { duration: 0.5 });
      if (RM) return;

      gsap.to(".fl-hero > img", { yPercent: 18, scale: 1.1, ease: "none", scrollTrigger: { trigger: ".fl-hero", start: "top top", end: "bottom top", scrub: true } });

      // gallery: a screen on the shop wall; scroll zooms into it until the photo grid fills the view, then slides it along
      const g = gsap.timeline({ scrollTrigger: { trigger: ".fl-gal", start: "top top", end: "+=260%", pin: true, scrub: 0.8 } });
      g.fromTo(".fl-tv", { rotateX: 18, rotateY: -28, rotateZ: -9, scale: 0.62, x: "8vw" }, { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, x: 0, ease: "power2.inOut", duration: 1 }, 0)
        .fromTo(".fl-wall", { opacity: 1, scale: 1 }, { opacity: 0, scale: 1.3, ease: "power2.in", duration: 0.8 }, 0.2)
        .fromTo(".fl-tv-grid", { x: 0 }, { x: () => -(R.querySelector<HTMLElement>(".fl-tv-grid")!.scrollWidth - innerWidth * 0.86), ease: "none", duration: 1.4 }, 1)
        .fromTo(".fl-gal-txt", { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.3 }, 0);

      // headings fade up as they arrive
      gsap.utils.toArray<HTMLElement>(".fl-up").forEach((el) => {
        gsap.from(el.children, { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.from(".fl-shop", { y: 80, opacity: 0, duration: 1.1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".fl-shops-row", start: "top 85%" } });
      gsap.fromTo(".fl-cta-badge", { rotate: -30 }, { rotate: 30, ease: "none", scrollTrigger: { trigger: ".fl-cta", start: "top bottom", end: "bottom top", scrub: true } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  // reels slider: arrows move one card, the row and counter follow
  const moveReel = (d: number) => {
    const n = Math.max(0, Math.min(REELS.length - 4, reel + d));
    setReel(n);
    const row = reelRow.current!; const card = row.children[0] as HTMLElement;
    gsap.to(row, { x: -n * (card.offsetWidth + 20), duration: 0.8, ease: "power3.out" });
  };

  return (
    <div className={`fl ${loaded ? "is-loaded" : ""}`} ref={root}>
      <div className="fl-intro" aria-hidden><Logo big /></div>

      <header className="fl-head">
        <a href="#" className="fl-logo" aria-label="Fadeline Barber Co., home"><Logo /><span><b>Fadeline</b><small>Barber Co.</small></span></a>
        <nav>
          {["About", "Services", "Locations", "Gallery", "Blog", "Contact"].map((l) => <a key={l} href="#">{l}{l === "Locations" && <i className="fl-caret" />}</a>)}
        </nav>
        <div className="fl-head-r"><a href="#" className="fl-btn-o fl-sm">Call</a><a href="#book" className="fl-btn fl-sm">Book online</a></div>
        <button className="fl-burger" aria-label="Menu"><i /><i /></button>
      </header>

      <section className="fl-hero">
        <img src={U(HERO, 2200)} alt="A barbershop with chairs and mirrors" />
        <div className="fl-hero-shade" />
        <div className="fl-hero-in fl-wrap">
          <p className="fl-kick fl-kick-hero">The north side’s go-to barbershop</p>
          <h1 className="fl-grad">Fadeline barber shop uptown</h1>
          <p className="fl-lede">Fadeline delivers clean fades, sharp haircuts and full-service grooming at two shops. Open seven days a week. Walk in or book your haircut today. A fictional shop, made for study.</p>
          <div className="fl-hero-btns"><a href="#book" className="fl-btn fl-lg">Book online</a><a href="#" className="fl-btn-o fl-lg">Call now</a></div>
          <div className="fl-rating"><b>4.9</b><span><i>★★★★★</i><small>Sample rating · layout only</small></span></div>
        </div>
      </section>

      <section className="fl-reels">
        <div className="fl-wrap fl-up">
          <p className="fl-kick">On Instagram</p>
          <h2 className="fl-h2">Life at <span className="fl-grad">Fadeline</span></h2>
          <p className="fl-lede fl-w477">Meet the team, step inside the shops and get a feel for the experience behind Fadeline. Tap any reel to watch with sound.</p>
        </div>
        <div className="fl-reel-clip">
          <div className="fl-reel-row" ref={reelRow}>
            {REELS.map((r, i) => (
              <article key={i} className="fl-reel">
                <img src={U(r.img, 600)} alt="" />
                <span className="fl-reel-loc"><i />{r.loc}</span>
                <span className="fl-play" aria-hidden />
                <p>{r.c}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="fl-wrap fl-reel-ctrl">
          <b>{String(Math.min(reel + 4, REELS.length)).padStart(2, "0")} <small>/ {String(REELS.length).padStart(2, "0")}</small></b>
          <span className="fl-track"><i style={{ width: `${((reel + 4) / REELS.length) * 100}%` }} /></span>
          <button onClick={() => moveReel(-1)} aria-label="Previous reels">‹</button>
          <button onClick={() => moveReel(1)} aria-label="Next reels">›</button>
        </div>
      </section>

      <section className="fl-walk">
        <div className="fl-walk-pin">
          {WALK.map((w, i) => (
            <div key={i} className="fl-scene" style={{ zIndex: i + 1 }}>
              <img src={U(w.img, 2200)} alt="" />
              <div className="fl-scene-shade" />
              <div className="fl-scene-txt fl-wrap">
                <p className="fl-kick fl-kick-w">{w.k}</p>
                {w.tag === "h2" ? <h2 className="fl-h1b">{w.h}</h2> : <h3 className="fl-h1b">{w.h}</h3>}
                <p className="fl-lede fl-w726">{w.p}</p>
              </div>
            </div>
          ))}
          <small className="fl-step">Scroll to step inside</small>
        </div>
      </section>

      <section className="fl-services fl-wrap">
        <div className="fl-up">
          <p className="fl-kick">What we do</p>
          <h2 className="fl-h2">Services &amp; <span className="fl-grad">Pricing</span></h2>
          <p className="fl-lede fl-w539">Here’s what we offer at both shops. From a quick lineup to the full Fadeline experience, every service is listed with sample pricing below.</p>
        </div>
        <div className="fl-tabs" role="tablist">
          {TABS.map((t) => <button key={t} role="tab" aria-selected={t === tab} className={t === tab ? "is-on" : ""} onClick={() => setTab(t)}>{t}</button>)}
        </div>
        <ul className="fl-prices" key={tab}>
          {SERVICES[tab].map((s) => <li key={s.n}><div><b>{s.n}</b><small>{s.d}</small></div><span>{s.p}</span></li>)}
        </ul>
        <p className="fl-note">Prices shown as $00.00: this is a fictional shop.</p>
      </section>

      <section className="fl-gal">
        <div className="fl-wall" aria-hidden />
        <div className="fl-tv-stage">
          <div className="fl-tv">
            <div className="fl-tv-grid">
              {GALLERY.map((g, i) => <figure key={g} className={`fl-shot fl-s${i % 6}`}><img src={U(g, 600)} alt="" /><small>Experiences</small></figure>)}
            </div>
          </div>
        </div>
        <div className="fl-gal-txt fl-wrap">
          <p className="fl-kick fl-kick-w">The gallery</p>
          <h2 className="fl-h2b">Take a look <span className="fl-grad">around</span></h2>
          <p className="fl-keep">Keep scrolling</p>
        </div>
      </section>

      <section className="fl-shops">
        <div className="fl-up fl-c">
          <p className="fl-kick">Our locations</p>
          <h2 className="fl-h2c"><span>Two shops</span><span className="fl-out">on one side</span></h2>
          <p className="fl-lede fl-w505">Same menu, same prices, same standard. Choose the shop that’s on your way.</p>
        </div>
        <div className="fl-shops-row">
          {SHOPS.map((s) => (
            <article key={s.n} className="fl-shop">
              <div className="fl-shop-img"><img src={U(s.img, 1200)} alt="" /><b>{s.n}</b><span className="fl-chip"><i />{s.chip}</span></div>
              <div className="fl-shop-body">
                <span className="fl-open"><i />Open now, until 8pm <em>(sample)</em></span>
                <h3>{s.t}</h3>
                <a href="#" className="fl-details">View details</a>
                <a href="#" className="fl-phone">{s.ph}</a>
                <p>{s.area}</p>
                <div className="fl-shop-btns"><a href="#book" className="fl-btn fl-md">Book at {s.t}</a><a href="#" className="fl-btn-o fl-md">Directions</a></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="fl-team fl-wrap">
        <div className="fl-team-h">
          <div className="fl-up">
            <p className="fl-kick">Meet our team</p>
            <h2 className="fl-h2">Fadeline <span className="fl-grad">Barbers</span></h2>
            <div className="fl-tabs fl-tabs-s">{["All", "Northside", "Riverside"].map((f) => <button key={f} className={f === shopF ? "is-on" : ""} onClick={() => { setShopF(f); setBarber(Math.min(1, BARBERS.filter((b) => f === "All" || b.s === f).length - 1)); }}>{f}<sup>{BARBERS.filter((b) => f === "All" || b.s === f).length}</sup></button>)}</div>
          </div>
          <p className="fl-lede fl-dim">Our barbers have spent years behind the chair, mastering skin fades, scissor work, straight razor finishes and more. The standard is simple: your cut has to be perfect before you leave. Names and portraits are placeholders.</p>
        </div>
        <div className="fl-barbers">
          <button className="fl-round fl-prev" onClick={() => setBarber((b) => (b - 1 + barbers.length) % barbers.length)} aria-label="Previous barber">‹</button>
          <div className="fl-b-track">
            {barbers.map((b, i) => {
              const off = i - barber;
              return (
                <article key={b.n} className={`fl-barber ${off === 0 ? "is-on" : ""}`} style={{ transform: `translateX(${off * 105}%) scale(${off === 0 ? 1 : 0.86})`, opacity: Math.abs(off) > 2 ? 0 : 1, zIndex: 10 - Math.abs(off) }} onClick={() => setBarber(i)}>
                  <img src={U(b.img, 700)} alt="" />
                  <div><small>Barber · {b.s}</small><b>{b.n}</b></div>
                  {off === 0 && <a href="#book" className="fl-btn fl-md">Book with {b.n}</a>}
                </article>
              );
            })}
          </div>
          <button className="fl-round fl-next" onClick={() => setBarber((b) => (b + 1) % barbers.length)} aria-label="Next barber">›</button>
        </div>
      </section>

      <section className="fl-reviews fl-wrap">
        <div className="fl-rev-h">
          <div className="fl-up"><p className="fl-kick">Reviews</p><h2 className="fl-h2">Client <span className="fl-grad">Testimonials</span></h2></div>
          <div className="fl-rev-score"><b className="fl-grad">4.9</b><div><i>★★★★★</i><span>Sample score. Real reviews would load from Google here.</span><small>View all reviews</small></div></div>
        </div>
        <div className="fl-rev-clip">
          <div className="fl-rev-row" style={{ transform: `translateX(calc(${-rev} * (25% + 5px)))` }}>
            {Array.from({ length: 10 }).map((_, i) => (
              <article key={i} className="fl-rev">
                <div className="fl-rev-top"><i>★★★★★</i><small>Review placeholder</small></div>
                <span className="fl-bar" style={{ width: "92%" }} /><span className="fl-bar" style={{ width: `${60 + ((i * 13) % 35)}%` }} /><span className="fl-bar" style={{ width: `${40 + ((i * 7) % 30)}%` }} />
                <div className="fl-rev-who"><span className="fl-g">G</span><span className="fl-bar fl-bar-n" /></div>
              </article>
            ))}
          </div>
        </div>
        <div className="fl-reel-ctrl">
          <b>{String(rev + 1).padStart(2, "0")}-{String(rev + 4).padStart(2, "0")} <small>/ 10</small></b>
          <span className="fl-segs">{Array.from({ length: 10 }).map((_, i) => <i key={i} className={i >= rev && i < rev + 4 ? "is-on" : ""} />)}</span>
          <button onClick={() => setRev((r) => Math.max(0, r - 1))} aria-label="Previous reviews">‹</button>
          <button className="fl-white" onClick={() => setRev((r) => Math.min(6, r + 1))} aria-label="Next reviews">›</button>
        </div>
      </section>

      <section className="fl-faq">
        <div className="fl-up fl-c">
          <p className="fl-kick">Frequently asked questions</p>
          <h2 className="fl-h2c"><span>Before you</span><span className="fl-out">come in</span></h2>
          <p className="fl-lede fl-dim fl-w622">Here are some common questions we get from people looking for a barbershop on the north side.</p>
        </div>
        <ul className="fl-acc">
          {FAQ.map((f, i) => (
            <li key={f.q} className={i === faq ? "is-on" : ""}>
              <button onClick={() => setFaq(i === faq ? -1 : i)} aria-expanded={i === faq}><span>{f.q}</span><i /></button>
              <div className="fl-ans"><p>{f.a}</p></div>
            </li>
          ))}
        </ul>
        <div className="fl-still fl-c">
          <p className="fl-still-h">Still have a question?</p>
          <p className="fl-lede fl-dim fl-w498">Anything else, call the shop closer to you. Open 7 days a week, 9am to 8pm.</p>
          <div className="fl-call-row">
            {SHOPS.map((s) => <div key={s.t} className="fl-call"><span><small>{s.t}</small><a href="#">{s.ph}</a></span><a href="#" className="fl-btn fl-xs">Call</a><a href="#book" className="fl-btn-o fl-xs">Book</a></div>)}
          </div>
        </div>
      </section>

      <section className="fl-cta" id="book">
        <img className="fl-cta-bg" src={U(HERO, 1800)} alt="" />
        <div className="fl-cta-badge"><Logo big /></div>
        <div className="fl-cta-in fl-c">
          <p className="fl-kick">Book online or call us</p>
          <h2 className="fl-h2b">Book your next haircut at Fadeline</h2>
          <p className="fl-lede fl-dim fl-w622">Walk-ins are always welcome, but booking online is the easiest way to lock in your spot. Whether you need a clean skin fade, a fresh haircut or the full Fadeline experience, we’ve got you.</p>
          <div className="fl-hero-btns fl-cc"><a href="#" className="fl-btn fl-lg">Book online</a><a href="#" className="fl-btn-o fl-lg">Call now</a></div>
        </div>
      </section>

      <footer className="fl-foot fl-wrap">
        <div className="fl-std fl-c fl-up">
          <h2 className="fl-h2c"><span className="fl-out">Two shops.</span><span>One standard.</span></h2>
          <p className="fl-lede fl-dim fl-w498">Book online in a minute, or walk in any day. Same menu and the same prices at both shops.</p>
        </div>
        <div className="fl-foot-grid">
          <div className="fl-card"><small>Pages</small>{["Home", "About", "Services", "Gallery", "Blog", "Contact"].map((p) => <a key={p} href="#">{p}<i>→</i></a>)}</div>
          <div className="fl-card fl-locs">
            {SHOPS.map((s) => <div key={s.t}><small>{s.t} <em>● Open now</em></small><a href="#">☏ {s.ph}</a><span>⌖ 1 Sample Street</span><a href="#">▣ Book this shop</a></div>)}
          </div>
          <div className="fl-card fl-book-card"><small>Book online or call us</small><Logo big /><a href="#" className="fl-btn fl-md">Book online →</a></div>
          <div className="fl-card fl-follow"><small>Follow</small><div><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="YouTube">▶</a></div></div>
        </div>
        <div className="fl-foot-bar"><span>© 2026 Fadeline Barber Co. A fictional shop. Design replica for study, photos from Unsplash.</span><a href="#">Back to top ↑</a></div>
      </footer>
    </div>
  );
}
