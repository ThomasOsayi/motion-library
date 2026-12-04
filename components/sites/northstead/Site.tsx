"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, MAP, HERO, OFF, SERVICE, DOOR, COUNTRIES, LISTINGS, PROJECTS } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Mono({ className = "" }: { className?: string }) {
  // an N folded out of two house outlines
  return (
    <svg className={`ns-mono ${className}`} viewBox="0 0 60 64" aria-hidden>
      <path d="M6 60 V18 L20 8 L34 18 V60" />
      <path d="M26 60 V30 L40 20 L54 30 V60" />
      <path d="M13 60 V24 L34 44 V24" />
      <path d="M6 60 H54" />
    </svg>
  );
}
function Logo() {
  return (
    <a href="#" className="ns-logo" onClick={(e) => e.preventDefault()}>
      <Mono />
      <span><b>North</b>stead<small>Realty partners</small></span>
    </a>
  );
}
function Go() { return <span className="ns-go"><svg viewBox="0 0 16 16"><path d="M4 12 L12 4 M6 4 H12 V10" /></svg></span>; }
function Pin() { return <svg viewBox="0 0 16 16" className="ns-ico"><path d="M8 15 C8 15 3 9.5 3 6.2 A5 5 0 0 1 13 6.2 C13 9.5 8 15 8 15Z" /><circle cx="8" cy="6.2" r="1.8" /></svg>; }

// equirectangular projection into the map box (percent)
const W = MAP.rows[0].length, H = MAP.rows.length;
const proj = (lon: number, lat: number) => ({ x: ((lon - MAP.lon0) / MAP.step / (W - 1)) * 100, y: ((MAP.lat0 - lat) / MAP.step / (H - 1)) * 100 });

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [country, setCountry] = useState(0);
  const [time, setTime] = useState("");
  const [fav, setFav] = useState<number[]>([]);
  const [chat, setChat] = useState(false);
  const [water, setWater] = useState(false);
  const [menu, setMenu] = useState(false);
  const rail = useRef<HTMLDivElement>(null);

  const dots = useMemo(() => {
    const out: { x: number; y: number }[] = [];
    MAP.rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "1") out.push({ x: (i / (W - 1)) * 100, y: (j / (H - 1)) * 100 }); });
    return out;
  }, []);

  useEffect(() => {
    const t = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: COUNTRIES[country].tz, hour: "2-digit", minute: "2-digit" }));
    t(); const id = setInterval(t, 15000); return () => clearInterval(id);
  }, [country]);

  useEffect(() => { if (innerWidth < 960) return; const id = setTimeout(() => setChat(true), 4000); return () => clearTimeout(id); }, []);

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
    const st = ScrollTrigger.create({ start: 60, onToggle: (s) => R.classList.toggle("is-scrolled", s.isActive) });

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.fromTo(".ns-hero-img", { scale: 1.18 }, { scale: 1, duration: 2.8, ease: "power2.out" });
      gsap.from(".ns-hero .ns-l > span", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "power4.out", delay: 0.3 });
      gsap.from(".ns-hero-p, .ns-search, .ns-search-more", { opacity: 0, y: 30, stagger: 0.12, duration: 1, delay: 0.7, ease: "power3.out" });
      gsap.to(".ns-hero-img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".ns-hero", start: "top top", end: "bottom top", scrub: true } });

      gsap.utils.toArray<HTMLElement>(".ns-rise").forEach((el) => {
        gsap.from(el.querySelectorAll(".ns-l > span"), { yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".ns-fade").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 30, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.fromTo(".ns-off-img img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ns-off", start: "top bottom", end: "bottom top", scrub: true } });

      // map dots light up from west to east
      gsap.from(".ns-dot", { opacity: 0, scale: 0, duration: 0.6, stagger: { amount: 1.2, from: "start" }, ease: "power2.out", scrollTrigger: { trigger: ".ns-map", start: "top 80%" } });
      gsap.to(".ns-needle", { rotate: 18, yoyo: true, repeat: -1, duration: 2.4, ease: "sine.inOut" });

      gsap.from(".ns-card", { y: 70, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".ns-rail", start: "top 85%" } });
      gsap.fromTo(".ns-svc-img img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ns-svc", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".ns-svc-card", { x: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ns-svc-img", start: "top 70%" } });
      gsap.from(".ns-bubble", { scale: 0, duration: 0.6, stagger: 0.12, ease: "back.out(2)", scrollTrigger: { trigger: ".ns-svc-img", start: "top 70%" } });

      // the door: pinned, the two leaves part on scroll and the room behind grows
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".ns-door", start: "top top", end: "+=180%", pin: true, scrub: 1 } });
      tl.to(".ns-leaf-l", { xPercent: -100, ease: "power2.inOut", duration: 1 }, 0.25)
        .to(".ns-leaf-r", { xPercent: 100, ease: "power2.inOut", duration: 1 }, 0.25)
        .fromTo(".ns-room", { scale: 0.75, filter: "brightness(0.4)" }, { scale: 1, filter: "brightness(1)", ease: "power2.out", duration: 1.2 }, 0.25)
        .from(".ns-door-txt > *", { y: 60, opacity: 0, stagger: 0.1, duration: 0.5 }, 1.05);
      gsap.from(".ns-leaf .ns-mono", { opacity: 0, scale: 0.8, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".ns-door", start: "top 60%" } });
    }, R);

    return () => { ctx.revert(); st.kill(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const c = COUNTRIES[country];
  const scrollRail = (d: number) => rail.current?.scrollBy({ left: d * 360, behavior: "smooth" });

  return (
    <div className="ns" ref={root}>
      <div className="ns-top">
        <span>+351 000 000 000</span><span>hello@northstead.example</span>
        <span className="ns-top-r"><a href="#">About</a><a href="#">Guides</a><span>EN</span><span>EUR</span></span>
      </div>
      <header className="ns-head">
        <Logo />
        <nav className={menu ? "is-on" : ""}>
          {["Properties", "New builds", "Off-market", "Services", "Contact"].map((n) => <a key={n} href="#">{n}</a>)}
        </nav>
        <div className="ns-head-r">
          <button aria-label="Saved"><svg viewBox="0 0 16 16" className="ns-ico"><path d="M8 14 C3 10 1.5 7.5 1.5 5.4 A3.2 3.2 0 0 1 8 4 A3.2 3.2 0 0 1 14.5 5.4 C14.5 7.5 13 10 8 14Z" /></svg>{fav.length > 0 && <i className="ns-count">{fav.length}</i>}</button>
          <span className="ns-sep" />
          <a href="#">Account</a>
          <button className="ns-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /></button>
        </div>
      </header>

      <section className="ns-hero">
        <img className="ns-hero-img" src={U(HERO, 2200)} alt="" />
        <div className="ns-hero-shade" />
        <div className="ns-hero-in">
          <h1><span className="ns-l"><span>A compass</span></span><span className="ns-l"><b>for the property market</b></span></h1>
          <p className="ns-hero-p">Good property decisions take knowledge, local insight and the right contacts. We build our service on all three, at home and across a network of partner offices.</p>
          <form className="ns-search" onSubmit={(e) => e.preventDefault()}>
            {[["Location", "Anywhere"], ["Type", "Any type"], ["Rooms", "Any"], ["Area", "Any size"], ["Price", "Any price"]].map(([k, v]) => (
              <label key={k}><small>{k}</small><select defaultValue=""><option value="">{v}</option><option>Option one</option><option>Option two</option></select></label>
            ))}
            <button type="submit">Search</button>
          </form>
          <div className="ns-search-more"><button>Advanced search</button><button className={`ns-switch ${water ? "is-on" : ""}`} onClick={() => setWater(!water)}><i />Waterfront</button></div>
        </div>
      </section>

      <section className="ns-off">
        <div className="ns-off-txt">
          <small className="ns-kick">Didn&apos;t find it?</small>
          <h2 className="ns-h2 ns-rise"><span className="ns-l"><span>We search beyond</span></span><span className="ns-l"><span><b>the public listings.</b></span></span></h2>
          <p className="ns-fade">The right home is not always advertised. From what you are looking for, we reach through our network to find properties that never go online.</p>
          <a href="#" className="ns-pill ns-fade">Request a call back</a>
        </div>
        <div className="ns-off-img"><img src={U(OFF, 1400)} alt="" /></div>
      </section>

      <section className="ns-world">
        <div className="ns-world-l">
          <h2 className="ns-h2 ns-rise"><span className="ns-l"><span>Countries where</span></span><span className="ns-l"><b>we feel at home</b></span></h2>
          <p className="ns-fade">Six countries, local knowledge in each.</p>
          <div className="ns-country" key={c.name}>
            <img src={U(c.img, 900)} alt="" />
            <div><b>{c.name}</b><small>{c.cities}</small></div>
            <Go />
          </div>
          <div className="ns-tabs">
            {COUNTRIES.map((x, i) => <button key={x.name} className={i === country ? "is-on" : ""} onClick={() => setCountry(i)}>{x.name}</button>)}
          </div>
        </div>
        <div className="ns-map">
          {dots.map((d, i) => <i key={i} className="ns-dot" style={{ left: `${d.x}%`, top: `${d.y}%` }} />)}
          {COUNTRIES.map((x, i) => {
            const p = proj(x.lon, x.lat);
            return (
              <button key={x.name} className={`ns-mpin ${i === country ? "is-on" : ""}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} onClick={() => setCountry(i)}>
                <span>{x.name}</span>
              </button>
            );
          })}
          <div className="ns-compass" aria-hidden>
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" /><text x="50" y="14">N</text><text x="90" y="54">E</text><text x="50" y="94">S</text><text x="10" y="54">W</text></svg>
            <svg viewBox="0 0 100 100" className="ns-needle"><path d="M50 12 L56 50 L50 88 L44 50Z" /><path d="M50 12 L56 50 L44 50Z" className="ns-needle-n" /></svg>
          </div>
          <div className="ns-local"><small>{c.name}</small><b>Local time</b><span>{time}</span></div>
        </div>
      </section>

      <section className="ns-feat">
        <div className="ns-feat-top">
          <div><h2 className="ns-h2 ns-rise"><span className="ns-l"><span>Featured <b>properties</b></span></span></h2><p className="ns-fade">Carefully chosen homes and investments in six countries. Sample listings and prices.</p></div>
          <div className="ns-arrows"><button onClick={() => scrollRail(-1)} aria-label="Previous">&larr;</button><button onClick={() => scrollRail(1)} aria-label="Next">&rarr;</button><a href="#" className="ns-all">All properties <Go /></a></div>
        </div>
        <div className="ns-rail" ref={rail}>
          {LISTINGS.map((l, i) => (
            <article className="ns-card" key={l.t}>
              <div className="ns-card-img">
                <img src={U(l.img, 800)} alt="" />
                <span className="ns-tag">{l.type}</span>
                <button className={`ns-heart ${fav.includes(i) ? "is-on" : ""}`} onClick={() => setFav(fav.includes(i) ? fav.filter((x) => x !== i) : [...fav, i])} aria-label="Save"><svg viewBox="0 0 16 16"><path d="M8 14 C3 10 1.5 7.5 1.5 5.4 A3.2 3.2 0 0 1 8 4 A3.2 3.2 0 0 1 14.5 5.4 C14.5 7.5 13 10 8 14Z" /></svg></button>
              </div>
              <small className="ns-place"><Pin />{l.place}</small>
              <h3>{l.t}</h3>
              <dl><div><dt>{l.area}</dt><dd>Area</dd></div><div><dt>{l.rooms}</dt><dd>Rooms</dd></div></dl>
              <div className="ns-price"><b>{l.price}</b><Go /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="ns-svc">
        <div className="ns-svc-top">
          <div><small className="ns-kick">Services</small><h2 className="ns-h2 ns-rise"><span className="ns-l"><span>No need to call seven offices.</span></span><span className="ns-l"><b>One call to us is enough.</b></span></h2></div>
          <div className="ns-fade"><p>Selling or buying a home takes more than an agent: a valuation, a lawyer, often a mortgage. We arrange all of it, with one person beside you from start to finish.</p><a href="#" className="ns-pill">Request a call back</a></div>
        </div>
        <div className="ns-svc-img">
          <img src={U(SERVICE, 2000)} alt="" />
          {[["Valuation", 14, 22], ["Legal", 33, 18], ["Mortgage", 46, 46], ["Moving", 82, 30]].map(([t, x, y]) => (
            <span key={t as string} className="ns-bubble" style={{ left: `${x}%`, top: `${y}%` }} title={t as string}><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="3" /></svg></span>
          ))}
          <div className="ns-svc-card"><small className="ns-kick">Valuation</small><h3>What should you ask for it?</h3><p>Priced too high, a listing sits for months. Priced too low, you lose money. Our valuation shows what similar homes nearby really sold for.</p><a href="#">Ask about it <Go /></a></div>
        </div>
      </section>

      <section className="ns-proj">
        <div className="ns-feat-top">
          <div><small className="ns-kick">New developments</small><h2 className="ns-h2 ns-rise"><span className="ns-l"><span>Homes of <b>tomorrow</b></span></span></h2><p className="ns-fade">New homes in several countries, from plans to handover.</p></div>
          <a href="#" className="ns-all">All projects <Go /></a>
        </div>
        <div className="ns-proj-grid">
          {PROJECTS.map((p, i) => (
            <article key={p.t} className={`ns-proj-card ${i === 0 ? "is-big" : ""}`}>
              <img src={U(p.img, 1400)} alt="" />
              <div className="ns-proj-info"><small className="ns-place"><Pin />{p.place}</small><h3>{p.t}</h3><dl><div><dt>{p.status}</dt><dd>Status</dd></div><div><dt>{p.from}</dt><dd>Price</dd></div></dl><Go /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="ns-door">
        <div className="ns-room"><img src={U(DOOR, 2200)} alt="" /></div>
        <div className="ns-leaf ns-leaf-l"><div className="ns-leaf-panel" /><Mono /></div>
        <div className="ns-leaf ns-leaf-r"><div className="ns-leaf-panel" /><Mono /></div>
        <div className="ns-door-txt">
          <h2>Our door<br /><b>is open.</b></h2>
          <div><p>Selling, buying or investing, in six countries.</p><a href="#" className="ns-pill">Request a call back</a></div>
        </div>
      </section>

      <footer className="ns-foot">
        <div className="ns-foot-brand"><Logo /><p>A compass<br /><b>for the property market</b></p></div>
        {[["Properties", ["All properties", "New builds", "Off-market"]], ["Countries", COUNTRIES.map((x) => x.name)], ["Northstead", ["About", "Services", "Guides", "Careers", "Contact"]], ["Office", ["Rua Exemplo 10, Lisbon", "+351 000 000 000", "hello@northstead.example", "Mon to Fri, 9:00 to 17:00"]]].map(([h, l]) => (
          <div key={h as string}><small className="ns-kick">{h as string}</small>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>
        ))}
        <div className="ns-foot-bar"><span>Northstead Realty is a fictional agency. Design replica for study, photos from Unsplash.</span><span>Privacy · Imprint · Cookies</span></div>
      </footer>

      <div className={`ns-chat ${chat ? "is-on" : ""}`}>
        <div className="ns-chat-msg"><button onClick={() => setChat(false)} aria-label="Close">&times;</button><b>Ana, client desk</b><p>Hello! What are you looking for? We also know homes that never appear on the portals. (Sample chat)</p></div>
        <button className="ns-chat-btn" onClick={() => setChat(!chat)}><span className="ns-ava">A</span><span><b>Client desk</b><small>How can we help?</small></span></button>
      </div>
    </div>
  );
}
