"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, FILM, STATS, EVENTS, RIDERS, POINTS, PHOTOS, SCHEDULE, SPONSORS, VOLUNTEER, PRESS, ECHO, SHOP } from "./content";

gsap.registerPlugin(ScrollTrigger);

// original mark: a pine tree inside a wheel
const Logo = ({ c = "" }: { c?: string }) => (
  <svg className={`gw-logo ${c}`} viewBox="0 0 48 32" aria-hidden>
    <circle cx="16" cy="16" r="13" /><circle cx="16" cy="16" r="2" />
    <path d="M16 6l-6 10h4l-4 7h12l-4-7h4z" className="t" />
    <path d="M34 8h10M34 14h8M34 20h10" />
  </svg>
);
const Shades = ({ c = "" }: { c?: string }) => (
  <svg className={`gw-shades ${c}`} viewBox="0 0 180 80" aria-hidden>
    <path d="M10 22c30-10 130-10 160 0l-6 30c-4 16-46 18-56 2l-8-14h-20l-8 14c-10 16-52 14-56-2z" />
    <path d="M28 30l14 18M128 28l14 20M80 30h20" className="l" />
    <path d="M150 12l4-8 4 8 8 2-6 5 2 8-8-4-8 4 2-8-6-5z" className="s" />
  </svg>
);
const Bike = ({ c = "" }: { c?: string }) => (
  <svg className={`gw-doodle ${c}`} viewBox="0 0 200 140" aria-hidden>
    <circle cx="50" cy="96" r="34" /><circle cx="150" cy="96" r="34" />
    <path d="M50 96l34-50h52l14 50M84 46l20 50h-54M136 46l-10-20h-16M104 96l32-50" />
    <path d="M30 30c10-14 24-18 36-10M150 20l10-10M160 30l14-4" className="w" />
  </svg>
);
const Cup = ({ c = "" }: { c?: string }) => (
  <svg className={`gw-doodle ${c}`} viewBox="0 0 160 160" aria-hidden>
    <path d="M30 60h90l-10 80H40z" /><path d="M120 76c24 0 24 34 0 34" />
    <path d="M56 40c-8-12 8-16 0-30M80 40c-8-12 8-16 0-30M104 40c-8-12 8-16 0-30" className="w" />
    <circle cx="62" cy="96" r="4" /><circle cx="88" cy="96" r="4" /><path d="M64 114c8 8 18 8 24 0" />
  </svg>
);

function Elevation() {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = 40 + i * 6.4;
    const y = 90 - (Math.sin(i * 0.35) * 10 + Math.sin(i * 0.11) * 18 + Math.sin(i * 1.3) * 4 + (i > 60 && i < 80 ? 12 : 0));
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <svg className="gw-elev" viewBox="0 0 820 140" aria-hidden>
      <path d="M40 30h780M40 70h780M40 110h780" className="g" />
      <polyline points={pts.join(" ")} />
      <text x="0" y="34">248m</text><text x="0" y="74">165m</text><text x="0" y="114">83m</text>
    </svg>
  );
}

function RouteMap({ k }: { k: number }) {
  const routes = [
    "M520 430c-20-60-60-80-50-140s-70-70-60-130 60-80 110-60 40 70 90 90 50 80 20 130-50 70-60 110-30 40-50 0z",
    "M520 430c-30-50-90-60-80-120s-40-90 10-120 90 0 100 50 60 60 30 110-40 60-60 80z",
    "M520 430c-10-50-50-70-40-110s40-60 80-40 30 60 10 90-30 50-50 60z",
    "M520 430c-10-30-30-40-20-70s30-30 50-10 0 50-30 80z",
  ];
  return (
    <svg className="gw-map" viewBox="0 0 820 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="820" height="500" className="bg" />
      <path d="M0 120c120 20 200-40 320 0s200 80 300 40 140-20 200 0v-160H0z" className="f" />
      <path d="M0 380c100-30 200 20 300-10s160-60 260-20 160 40 260 20v130H0z" className="f" />
      <path d="M600 0c-20 80 30 160 0 240s20 180-10 260" className="r" />
      <path d="M0 260h820M260 0v500M560 0v500" className="rd" />
      <path key={k} d={routes[k]} className="route" />
      <circle cx="520" cy="430" r="7" className="pin" />
    </svg>
  );
}

function Arc() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="gw-arc" viewBox="0 0 1440 520" aria-hidden>
      <defs><path id={`a${id}`} d="M60 560C260 120 1180 120 1380 560" /></defs>
      <text><textPath href={`#a${id}`} startOffset="50%" textAnchor="middle">PARTY IN THE BACK!</textPath></text>
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [route, setRoute] = useState(0);
  const [disc, setDisc] = useState(0);
  const [day, setDay] = useState<keyof typeof SCHEDULE>("Saturday");
  const [year, setYear] = useState(0);
  const [menu, setMenu] = useState(false);
  const [days, setDays] = useState(0);

  useEffect(() => {
    // countdown to the first day of the (fictional) next edition
    const target = new Date("2027-10-01T08:00:00").getTime();
    setDays(Math.max(0, Math.ceil((target - Date.now()) / 86400000)));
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
      gsap.from(".gw-hero-t span", { yPercent: 100, opacity: 0, duration: 1.1, stagger: 0.1, ease: "back.out(1.6)", delay: 0.2 });
      gsap.from(".gw-hero-c > *", { y: 20, opacity: 0, duration: 0.9, stagger: 0.08, delay: 0.5 });

      // statement brightens word by word
      gsap.fromTo(".gw-state .gw-w", { opacity: 0.3 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".gw-state", start: "top 75%", end: "bottom 45%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".gw-stat").forEach((el, i) => {
        gsap.from(el, { y: 160, rotate: i % 2 ? 14 : -14, opacity: 0, duration: 1, ease: "back.out(1.4)", delay: i * 0.08, scrollTrigger: { trigger: ".gw-stats", start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-pop]").forEach((el) => {
        gsap.from(el, { scale: 0.6, rotate: -12, opacity: 0, duration: 1, ease: "back.out(1.8)", scrollTrigger: { trigger: el, start: "top 90%" } });
      });
      gsap.fromTo(".gw-riders-track", { x: 0 }, { x: -1100, ease: "none", scrollTrigger: { trigger: ".gw-riders", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".gw-press-track", { x: 120 }, { x: -500, ease: "none", scrollTrigger: { trigger: ".gw-press", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".gw-arc", { rotate: -6 }, { rotate: 0, ease: "none", scrollTrigger: { trigger: ".gw-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.fromTo(".gw-dash path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".gw-exp", start: "top 70%", end: "bottom 60%", scrub: true } });

      mm.add("(min-width: 900px)", () => {
        // the tilted film card from the hero grows into a big framed player
        gsap.fromTo(".gw-film-card", { y: -430, scale: 0.55, rotate: -5 }, { y: 0, scale: 1, rotate: 0, ease: "power1.inOut", scrollTrigger: { trigger: ".gw-film", start: "top bottom", end: "center center", scrub: true } });
        // weekend circle swells as it enters
        gsap.fromTo(".gw-circle", { scale: 0.7 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".gw-week", start: "top bottom", end: "top top", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".gw-echo img").forEach((el, i) => {
          gsap.fromTo(el, { y: 120 + i * 30 }, { y: -120 - i * 20, ease: "none", scrollTrigger: { trigger: ".gw-echo", start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const statement = "Gravelwood isn't just a race. It's a whole weekend of everything the valley does best in October. Gravel, hills, good food and a party that ends late.";

  return (
    <div className="gw" ref={root}>
      <header className="gw-head">
        <div className="gw-pill">
          <a href="#" className="gw-pill-l"><Logo /></a>
          <span className="gw-lang">EN</span>
          <a href="#" className="gw-sign">Sign up</a>
        </div>
        <button className={`gw-burger${menu ? " is-open" : ""}`} onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /></button>
        <nav className={`gw-menu${menu ? " is-open" : ""}`}>
          <p className="gw-k">Menu</p>
          {["The event", "Courses", "The weekend", "The site", "Volunteers", "Shop", "FAQ"].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}
          <a href="#" className="gw-btn gw-btn-g">Sign up now</a>
        </nav>
      </header>

      <section className="gw-hero">
        <div className="gw-hero-card">
          <img src={U(HERO, 2200)} alt="" />
          <div className="gw-hero-c">
            <p className="gw-k gw-date">Oct 2–4, 2026 · Pine Hollow</p>
            <h1 className="gw-hero-t"><span>Gravel</span><span>wood</span></h1>
            <p className="gw-by">Presented by <b>Northfield</b></p>
            <div className="gw-ctas"><a href="#" className="gw-btn gw-btn-l">Discover the event ↓</a><a href="#" className="gw-btn gw-btn-g">Sign up now</a></div>
          </div>
        </div>
      </section>

      <section className="gw-film">
        <div className="gw-film-stage">
          <div className="gw-film-card">
            {FILM.map((f, i) => <img key={f} className={i === year ? "is-on" : ""} src={U(f, 1800)} alt="" />)}
            <div className="gw-years">{["2025", "2024", "2023"].map((y, i) => <button key={y} className={i === year ? "is-on" : ""} onClick={() => setYear(i)}>{y}</button>)}</div>
          </div>
        </div>
      </section>

      <section className="gw-event">
        <p className="gw-k gw-k-c">The event</p>
        <p className="gw-state">{statement.split(" ").map((w, i) => <span key={i}><span className="gw-w">{w}</span>{" "}</span>)}</p>
        <div className="gw-stats">
          {STATS.map((s) => <div key={s.l} className="gw-stat" style={{ rotate: `${s.r}deg` }}><b>{s.n}</b><span>{s.l}</span></div>)}
        </div>
      </section>

      <section className="gw-cards">
        {EVENTS.map((e) => (
          <article key={e.t} className={`gw-ev is-${e.tone}`}>
            <div className="gw-ev-t">
              <p className="gw-k">{e.d}</p>
              <h2>{e.t}</h2>
              <p className="gw-ev-p">{e.p}</p>
              <div className="gw-chips">{e.chips.map((c, i) => <span key={c}>{i > 0 && e.tone === "lilac" && e.chips.length === 2 && <i>+</i>}<em>{c}</em></span>)}</div>
              <a href="#" className={`gw-btn ${e.tone === "green" ? "gw-btn-g" : "gw-btn-l"}`}>{e.cta}</a>
            </div>
            <img src={U(e.img, 1100)} alt="" />
          </article>
        ))}
      </section>

      <section className="gw-riders">
        <h3 className="gw-h56" data-up>They&rsquo;ll be there! And you?</h3>
        <p className="gw-sub" data-up>A few proud faces from the start line. Some fast, some funny, all of them part of the family.</p>
        <div className="gw-riders-track">
          {RIDERS.map((r, i) => (
            <div key={r.n} className="gw-rider" style={{ rotate: `${[-4, 3, -2, 5, -3, 2, -5, 4][i]}deg` }}>
              <img src={U(r.img, 600)} alt="" />
              <p>{r.n}</p><small>{r.r}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="gw-green">
        <div className="gw-course">
          <h3 className="gw-h56" data-up>The course</h3>
          <p className="gw-sub" data-up>The 2026 courses were redrawn to give you more gravel, more views and fewer cars. Pick a distance to see it.</p>
          <div className="gw-disc">{["Ride", "Run"].map((t, i) => <button key={t} className={i === disc ? "is-on" : ""} onClick={() => { setDisc(i); setRoute(i ? 1 : 0); }}>{t}</button>)}</div>
          <div className="gw-tabs">{(disc ? ["40 km", "24 km", "10 km"] : ["130 km", "129 km", "80 km", "40 km"]).map((t, i) => <button key={t} className={i === route ? "is-on" : ""} onClick={() => setRoute(Math.min(i, 3))}>{t}</button>)}</div>
          <div className="gw-course-grid">
            <div className="gw-mapcard"><span className="gw-tag">Site view</span><RouteMap k={route} /></div>
            <div className="gw-points"><p className="gw-points-h">Key points</p>{POINTS.map((p, i) => <div key={p} className={i === 0 ? "is-on" : ""}>{p}<i /></div>)}</div>
            <div className="gw-elevcard"><div className="gw-elev-h"><span>Elevation</span><span>Start <b>118 m</b> · Max <b>248 m</b> · Gain <b>1439 m</b></span></div><Elevation /></div>
            <div className="gw-count"><b>{days}</b><span>days to go</span><small>Next edition, dates to confirm</small></div>
          </div>
        </div>

        <div className="gw-exp">
          <h3 className="gw-h56" data-up>The experiences</h3>
          <p className="gw-sub" data-up>Gravelwood is a full weekend. The race is the heart, but everything around it is what makes it special.</p>
          <svg className="gw-dash" viewBox="0 0 1050 1800" aria-hidden><path pathLength={1} d="M300 120C700 200 760 420 520 560S240 900 640 1020s320 380 0 520" /></svg>
          <article className="gw-xc x1" data-pop><p className="gw-k">Friday evening, October 2</p><h4>Carb-load dinner</h4><p>Long tables, big pots, a welcome from the organisers and an early night if you&rsquo;re smart.</p><ul><li>Main pavilion</li><li>200 places max</li></ul><a href="#" className="gw-btn gw-btn-g">Book my spot</a></article>
          <Bike c="d1" />
          <article className="gw-xc x2" data-pop><p className="gw-k">Saturday night, October 3</p><h4>The recovery party</h4><p>A DJ in the booth, cold drinks, cocktails, alcohol-free options and a few surprises. You gave it everything out there, now it&rsquo;s time to celebrate.</p><ul><li>6pm to 11pm</li><li>Free and open to all</li></ul><a href="#" className="gw-btn gw-btn-l">Listen to the playlist</a></article>
          <Cup c="d2" />
          <article className="gw-xc x3" data-pop><p className="gw-k">Sunday morning, October 4</p><h4>Brunch by bike</h4><p>Don&rsquo;t tell anyone. A group ride to a secret spot through the woods, with brunch waiting at the end. The perfect close to the weekend.</p><ul><li>Starts 9am</li><li>150 places max</li></ul><a href="#" className="gw-btn gw-btn-g">Book my spot</a></article>
        </div>

        <div className="gw-photos">
          {PHOTOS.map((p, i) => <img key={p} className={`p${i}`} src={U(p, 700)} alt="" />)}
          <a href="#" className="gw-allph">See all the photos</a>
        </div>
      </section>

      <section className="gw-site">
        <h3 className="gw-h47" data-up>The site</h3>
        <p className="gw-sub2" data-up>The base camp is more than a start and finish line. It&rsquo;s home for the weekend.</p>
        <div className="gw-site-grid">
          <div className="gw-mapcard"><span className="gw-tag">Site view</span><RouteMap k={3} /></div>
          <ul className="gw-legend">{["Parking", "Check-in", "Start and finish line", "Vendor zone", "Food trucks", "Tent camping ($)", "Vans and trailers ($)", "Bike park ($)", "Showers and toilets"].map((l, i) => <li key={l} className={i === 0 ? "is-on" : ""}><i />{l}</li>)}</ul>
        </div>
        <div className="gw-site-info">
          <div><p>One of the best mountain bike networks around, right next to the site.</p><p>Special price: 30$ for trail access all weekend.</p><a href="#" className="gw-btn gw-btn-l">Buy now</a></div>
          <div><p>35$ per person for the weekend</p><p>No services on camping lots</p><p>Bathrooms, drinking water, outdoor showers</p><p>250 places max</p></div>
          <div><p><b>Gravelwood base camp</b></p><p>00 Example Road</p><p>Pine Hollow</p><a href="#" className="gw-btn gw-btn-l">Open in maps</a></div>
        </div>
      </section>

      <section className="gw-week">
        <div className="gw-circle" />
        <Shades c="gw-week-sh" />
        <h2 className="gw-big">The weekend</h2>
        <div className="gw-days">{(Object.keys(SCHEDULE) as (keyof typeof SCHEDULE)[]).map((d) => <button key={d} className={d === day ? "is-on" : ""} onClick={() => setDay(d)}>{d}</button>)}</div>
        <div className="gw-sched">
          <div className="gw-sched-back b1" /><div className="gw-sched-back b2" />
          <div className="gw-sched-card" key={day}>
            <p className="gw-k">{day === "Friday" ? "October 2" : day === "Saturday" ? "October 3" : "October 4"}</p>
            <h4>{day}</h4>
            <p className="gw-imp"><b>Note:</b> times may change before the event</p>
            {SCHEDULE[day].map(([t, w]) => <p key={t + w}><b>{t}:</b> {w}</p>)}
            <a href="#" className="gw-btn gw-btn-l">Book my spot</a>
          </div>
        </div>
      </section>

      <section className="gw-spons">
        <h3 className="gw-h56" data-up>Sponsors</h3>
        <p className="gw-sub" data-up>Gravelwood exists thanks to partners who believe in it. Names below are fictional placeholders.</p>
        {Object.entries(SPONSORS).map(([tier, list]) => (
          <div key={tier} className="gw-tier">
            <p className="gw-k">{tier}</p>
            <div>{list.map((s, i) => <span key={s} className={`gw-spon s${i % 4}`}>{s}</span>)}</div>
          </div>
        ))}
        <p className="gw-sub" data-up>Want your brand on board? We&rsquo;d love to talk.</p>
        <a href="#" className="gw-btn gw-btn-l gw-center">Contact us</a>
      </section>

      <section className="gw-vol">
        <img src={U(VOLUNTEER, 1200)} alt="" />
        <div className="gw-vol-t">
          <p className="gw-k gw-k-l">Meals + camping + goodies included</p>
          <h3 className="gw-h56">Volunteers</h3>
          <p className="gw-sub3">Gravelwood runs on its volunteers. If you&rsquo;re not riding this year, this is the next best way to spend the weekend.</p>
          {[["Friday, October 2", "Help set up feed stations and the site, and serve the carb-load dinner."], ["Saturday, October 3", "Feed stations, marshals, first aid, or bar and meal service."], ["Sunday, October 4", "Feed stations, marshals and first aid."]].map(([d, t]) => (
            <div key={d} className="gw-vday"><p className="gw-k">{d}</p><p>{t}</p></div>
          ))}
          <div className="gw-vrow"><p>It&rsquo;s free, it&rsquo;s fun and it makes a difference. We&rsquo;re waiting for you.</p><a href="#" className="gw-btn gw-btn-g">I want to volunteer</a></div>
        </div>
      </section>

      <section className="gw-press">
        <div className="gw-press-h"><div><h3 className="gw-h56">Media &amp; press</h3><p className="gw-sub3">You should have been there. At least you will be this year.</p></div><div className="gw-arrows"><button aria-label="Previous">←</button><button aria-label="Next">→</button></div></div>
        <div className="gw-press-track">
          {PRESS.map((p, i) => (
            <a key={p.t} href="#" className="gw-pc"><img src={U(p.img, 700)} alt="" /><span className={i % 2 ? "g" : ""}>{p.t}<small>{p.s}</small></span></a>
          ))}
        </div>
      </section>

      <section className="gw-echo">
        <h2 className="gw-big gw-big2">Don&rsquo;t take our word for it</h2>
        <p className="gw-sub4">Words from riders will go here, quoted with their permission.</p>
        {ECHO.map((e, i) => <img key={e} className={`e${i}`} src={U(e, 600)} alt="" />)}
        {[0, 1, 2].map((i) => <div key={i} className={`gw-quote q${i}`}><p>Rider quote placeholder. A real participant&rsquo;s words go here.</p><small>Name, distance</small></div>)}
      </section>

      <section className="gw-shop">
        <div className="gw-shop-h"><h3 className="gw-h56">Gravelwood shop</h3><p>Official merch. Wear it to the start line.</p></div>
        {SHOP.map((s) => (
          <article key={s.t} className="gw-prod"><div><h4>{s.t}</h4><p>{s.p}</p></div><img src={U(s.img, 700)} alt="" /><a href="#" className="gw-btn gw-btn-g">Buy now</a></article>
        ))}
        <a href="#" className="gw-shopall">Shop →</a>
      </section>

      <footer className="gw-foot">
        <div className="gw-foot-top">
          <div><Logo c="big" /><p>Gravelwood Weekend<br />00 Example Road<br />Pine Hollow</p></div>
          <div className="gw-foot-links">
            <div><h5>Contact</h5><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">Email</a></div>
            <div><h5>Site</h5>{["The event", "Courses", "The weekend", "The site", "Sponsors", "Volunteers", "Shop", "FAQ"].map((n) => <a key={n} href="#">{n}</a>)}</div>
            <div><h5>Policies</h5>{["Privacy", "Refunds", "Cookies", "Terms"].map((n) => <a key={n} href="#">{n}</a>)}</div>
          </div>
        </div>
        <Arc />
        <p className="gw-foot-d">Oct 2–4, 2026 · Pine Hollow · Limited spots</p>
        <a href="#" className="gw-btn gw-btn-g gw-center">Sign up now</a>
        <p className="gw-foot-c">A fictional event, built as a Motion Library study.</p>
      </footer>
    </div>
  );
}
