"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, NAV_L, NAV_R, SEASONS, ABOUT, ROOMS, EXPERIENCES, DINING, CELEBRATION, FLOATS, STRIP } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Crest() {
  return (
    <svg className="od-crest" viewBox="0 0 60 70" aria-label="Villa Ondina">
      <path d="M30 3 L52 12 V36 C52 52 42 62 30 67 C18 62 8 52 8 36 V12 Z" />
      <circle cx="30" cy="30" r="11" />
      <path d="M22 30 C25 25 35 25 38 30 C35 35 25 35 22 30Z" />
      <path d="M18 50 C24 46 36 46 42 50" />
      <text x="30" y="60" textAnchor="middle">ONDINA</text>
    </svg>
  );
}

function Sun() { return <svg viewBox="0 0 16 16" className="od-ico"><circle cx="8" cy="8" r="3" /><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3" /></svg>; }
function Snow() { return <svg viewBox="0 0 16 16" className="od-ico"><path d="M8 1v14M2 4.5l12 7M2 11.5l12-7M6 2l2 2 2-2M6 14l2-2 2 2" /></svg>; }

function Split({ text, cls = "" }: { text: string; cls?: string }) {
  return (
    <span className={`od-split ${cls}`}>
      {text.split(" ").map((w, i) => (
        <span className="od-w" key={i}><span>{w}&nbsp;</span></span>
      ))}
    </span>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [season, setSeason] = useState<"summer" | "winter">("summer");
  const [sound, setSound] = useState(false);
  const [room, setRoom] = useState(0);
  const [dine, setDine] = useState(0);
  const [sent, setSent] = useState(false);
  const [menu, setMenu] = useState(false);
  const [time, setTime] = useState("");
  const [exp, setExp] = useState(0);

  useEffect(() => {
    const t = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/Rome", hour12: false }));
    t(); const id = setInterval(t, 1000); return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setDine((d) => (d + 1) % DINING.length), 5200);
    return () => clearInterval(id);
  }, []);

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

    // header turns solid after the hero
    const st = ScrollTrigger.create({ start: () => innerHeight * 0.8, onToggle: (s) => R.classList.toggle("is-solid", s.isActive) });

    const ctx = gsap.context(() => {
      if (RM) { R.classList.add("is-open"); return; }
      // doors swing open onto the sea, then the script writes in
      const tl = gsap.timeline({ delay: 0.3, onComplete: () => R.classList.add("is-open") });
      tl.to(".od-door-l", { rotateY: -108, duration: 2.6, ease: "power3.inOut" }, 0)
        .to(".od-door-r", { rotateY: 108, duration: 2.6, ease: "power3.inOut" }, 0)
        .fromTo(".od-hero-img", { scale: 1.25 }, { scale: 1, duration: 3.4, ease: "power2.out" }, 0)
        .fromTo(".od-script", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 2, ease: "power2.inOut" }, 1.6)
        .from(".od-season, .od-discover", { opacity: 0, y: 20, stagger: 0.15, duration: 1 }, 2.4)
        .from(".od-head", { opacity: 0, y: -20, duration: 1 }, 2.2);

      gsap.to(".od-hero-img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".od-hero", start: "top top", end: "bottom top", scrub: true } });

      // words rise
      gsap.utils.toArray<HTMLElement>(".od-split").forEach((el) => {
        gsap.from(el.querySelectorAll(".od-w > span"), { yPercent: 105, duration: 1.1, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".od-fade").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 30, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });

      // about: side images glide in from the edges and drift
      gsap.timeline({ scrollTrigger: { trigger: ".od-about", start: "top 80%", end: "bottom top", scrub: 1 } })
        .fromTo(".od-about-l", { xPercent: -60, rotate: -4 }, { xPercent: 0, rotate: 0, ease: "power2.out", duration: 0.4 }, 0)
        .fromTo(".od-about-r", { xPercent: 60, rotate: 4 }, { xPercent: 0, rotate: 0, ease: "power2.out", duration: 0.4 }, 0)
        .to(".od-about-l", { yPercent: -18, ease: "none", duration: 0.6 }, 0.4)
        .to(".od-about-r", { yPercent: 18, ease: "none", duration: 0.6 }, 0.4);

      // rooms image scales down into the frame
      gsap.fromTo(".od-rooms-media", { clipPath: "inset(12% 10% 12% 10% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".od-rooms", start: "top 90%", end: "top top", scrub: true } });

      // celebrations photo opens from a window shape
      gsap.fromTo(".od-cel-img", { clipPath: "inset(18% 30% 18% 30% round 200px 200px 0 0)" }, { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0 0)", ease: "none", scrollTrigger: { trigger: ".od-cel", start: "top 85%", end: "center center", scrub: true } });

      // floating photos around the closing line
      gsap.utils.toArray<HTMLElement>(".od-float").forEach((f, i) => {
        gsap.fromTo(f, { y: i % 2 ? 140 : 60, rotate: i % 2 ? 6 : -6 }, { y: i % 2 ? -120 : -60, rotate: i % 2 ? -3 : 3, ease: "none", scrollTrigger: { trigger: ".od-cta", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".od-foot-script", { clipPath: "inset(0 100% 0 0)", duration: 2.4, ease: "power2.inOut", scrollTrigger: { trigger: ".od-foot-script", start: "top 90%" } });
      gsap.to(".od-bird", { y: -10, rotate: 6, yoyo: true, repeat: -1, duration: 1.6, stagger: 0.3, ease: "sine.inOut" });
    }, R);

    return () => { ctx.revert(); st.kill(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  // experiences: wheel-free horizontal track with 3D tilt by distance from centre
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current!; const cards = [...el.querySelectorAll<HTMLElement>(".od-exp")];
    let down = false, sx = 0, sl = 0;
    const tilt = () => {
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0, bd = 1e9;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect(); const d = (r.left + r.width / 2 - mid) / el.clientWidth;
        c.style.transform = `perspective(1200px) rotateY(${(-d * 22).toFixed(2)}deg) translateZ(${(-Math.abs(d) * 80).toFixed(1)}px)`;
        if (Math.abs(d) < bd) { bd = Math.abs(d); best = i; }
      });
      setExp(best);
    };
    const onDown = (e: PointerEvent) => { down = true; sx = e.clientX; sl = el.scrollLeft; el.classList.add("is-drag"); };
    const onMove = (e: PointerEvent) => { if (down) el.scrollLeft = sl - (e.clientX - sx); };
    const onUp = () => { down = false; el.classList.remove("is-drag"); };
    el.addEventListener("scroll", tilt, { passive: true }); el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp);
    tilt();
    return () => { el.removeEventListener("scroll", tilt); el.removeEventListener("pointerdown", onDown); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
  }, []);

  const S = SEASONS[season];
  const r = ROOMS[room];

  return (
    <div className={`od is-${season}`} ref={root}>
      <header className="od-head">
        <nav className="od-nav od-nav-l">{NAV_L.map((n) => <a key={n} href="#">{n}</a>)}</nav>
        <a href="#" className="od-home" aria-label="Villa Ondina home"><Crest /></a>
        <nav className="od-nav od-nav-r">
          {NAV_R.map((n) => <a key={n} href="#">{n}</a>)}
          <span className="od-sep" />
          <span className="od-lang"><b>EN</b> / IT</span>
          <span className="od-now">{season === "summer" ? <Sun /> : <Snow />}{S.name}</span>
        </nav>
        <button className="od-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /></button>
      </header>
      <div className={`od-sheet ${menu ? "is-on" : ""}`}>
        {[...NAV_L, ...NAV_R].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}
      </div>

      <section className="od-hero">
        <div className="od-hero-media">
          {(["summer", "winter"] as const).map((k) => (
            <img key={k} className={`od-hero-img ${season === k ? "is-on" : ""}`} src={U(SEASONS[k].hero, 2000)} alt="" />
          ))}
          <div className="od-doors" aria-hidden>
            <div className="od-door od-door-l"><span /><span /></div>
            <div className="od-door od-door-r"><span /><span /></div>
          </div>
          <div className="od-hero-shade" />
        </div>
        <h1 className="od-script">La dolce vita</h1>
        <div className="od-season">
          <small>Choose your season</small>
          <div className="od-toggle">
            {(["summer", "winter"] as const).map((k) => (
              <button key={k} className={season === k ? "is-on" : ""} onClick={() => setSeason(k)}>
                {k === "summer" ? <Sun /> : <Snow />}{SEASONS[k].name} season
              </button>
            ))}
          </div>
        </div>
        <a href="#about" className="od-discover">Discover<i /></a>
      </section>

      <button className={`od-sound ${sound ? "is-on" : ""}`} onClick={() => setSound(!sound)} aria-label={sound ? "Mute ambience" : "Play ambience"}>
        <svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" />{sound ? <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /> : <path d="M16 9l5 6M21 9l-5 6" />}</svg>
        <span className="od-bars" aria-hidden><i /><i /><i /></span>
      </button>

      <section className="od-about" id="about">
        <img className="od-about-l" src={U(ABOUT.l, 800)} alt="" />
        <div className="od-about-c">
          <h2 className="od-h2"><Split text="Shaped with care," /><em><Split text="built with patience." /></em></h2>
          <p className="od-fade">Villa Ondina was drawn with deep respect for the architecture, the light and the life lived inside it. Every room is layered from natural textures, calm tones and pieces chosen one by one. A quiet refuge on an invented stretch of coast, made for this design study.</p>
        </div>
        <img className="od-about-r" src={U(ABOUT.r, 800)} alt="" />
      </section>

      <section className="od-rooms">
        <div className="od-rooms-media">
          {ROOMS.map((x, i) => <img key={x.t} src={U(x.img, 2000)} alt="" className={i === room ? "is-on" : ""} />)}
          <div className="od-rooms-shade" />
        </div>
        <div className="od-rooms-top">
          <small className="od-kicker">Rooms &amp; suites</small>
          <h2 className="od-h2 od-light"><Split text="The ideal place to" /><em><Split text="rest and slow down" /></em></h2>
          <div className="od-tabs">
            {ROOMS.map((x, i) => <button key={x.t} className={i === room ? "is-on" : ""} onClick={() => setRoom(i)}>{x.t}</button>)}
          </div>
        </div>
        <div className="od-card" key={r.t}>
          <h3>{r.t}</h3>
          <p>Beds: {r.beds}<br />Bathrooms: {r.bath}</p>
          <small>Included</small>
          <ul>{r.inc.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="od-card-foot">
            <span>{String(room + 1).padStart(2, "0")}/{String(ROOMS.length).padStart(2, "0")}</span>
            <a href="#reserve">Reserve this room</a>
          </div>
        </div>
        <div className="od-rooms-nav">
          <button onClick={() => setRoom((room + ROOMS.length - 1) % ROOMS.length)}>Previous</button>
          <button onClick={() => setRoom((room + 1) % ROOMS.length)}>Next</button>
        </div>
      </section>

      <section className="od-exps">
        <div className="od-exps-head">
          <small className="od-kicker">Experiences</small>
          <h2 className="od-h2"><Split text="A season made of" /><em><Split text="small rituals." /></em></h2>
          <p className="od-fade">From sunrise on the sand to evenings of music by the water, every day at the villa is built from moments meant to be lived slowly and remembered well.</p>
        </div>
        <div className="od-exp-track" ref={track}>
          {EXPERIENCES.map((e, i) => (
            <article className="od-exp" key={e.t}>
              <img src={U(e.img, 900)} alt="" draggable={false} />
              <div className="od-exp-txt">
                <span>{String(i + 1).padStart(2, "0")} / {String(EXPERIENCES.length).padStart(2, "0")}</span>
                <h3>{e.t}</h3>
                <p>{e.d}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="od-exp-prog"><i style={{ width: `${((exp + 1) / EXPERIENCES.length) * 100}%` }} /></div>
      </section>

      <section className="od-dine">
        <div className="od-dine-big">
          {DINING.map((d, i) => <img key={d.t} src={U(d.big, 1400)} alt="" className={i === dine ? "is-on" : ""} />)}
        </div>
        <div className="od-dine-side">
          {DINING.map((d, i) => (
            <div key={d.t} className={`od-dine-slide ${i === dine ? "is-on" : ""}`}>
              <small className="od-kicker">{d.k}</small>
              <h3>{d.t}</h3>
              <img src={U(d.small, 600)} alt="" />
              <p>{d.d}</p>
            </div>
          ))}
          <div className="od-dots">{DINING.map((d, i) => <button key={d.t} className={i === dine ? "is-on" : ""} onClick={() => setDine(i)} aria-label={d.t} />)}</div>
          <a href="#" className="od-link">Discover</a>
        </div>
      </section>

      <section className="od-cel">
        <img className="od-cel-img" src={U(CELEBRATION, 2000)} alt="" />
        <small className="od-kicker od-cel-k">Celebrations</small>
      </section>
      <section className="od-cel-txt">
        <h2 className="od-h2"><em><Split text="Say yes here." /></em></h2>
        <p className="od-fade">For couples looking for an extraordinary beginning, the villa opens its gardens, terraces and long salon. From an intimate ceremony under the cypresses to a candlelit reception, every detail is shaped around you by our own planners.</p>
        <div className="od-glance od-fade">
          <em>At a glance</em>
          <span>Capacity: 80 to 120 guests</span>
          <span>Spaces: garden, terrace and salon</span>
          <span>Seasons: spring to autumn</span>
        </div>
      </section>

      <section className="od-book" id="reserve">
        <small className="od-kicker">Reservations</small>
        <h2 className="od-h2"><Split text="Plan your stay" /></h2>
        <p className="od-fade">Send your dates and our team will confirm within a day. This is a sample form for a design study: nothing is sent.</p>
        {sent ? (
          <div className="od-sent">Thank you. In a real villa, the concierge would write back within a day.</div>
        ) : (
          <form className="od-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label className="od-full">Dates<input type="text" placeholder="Choose arrival and departure" /></label>
            <label>Adults<select defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
            <label>Children<select defaultValue="0"><option>0</option><option>1</option><option>2</option><option>3</option></select></label>
            <label className="od-full">Room<select defaultValue=""><option value="" disabled>Choose a room</option>{ROOMS.map((x) => <option key={x.t}>{x.t}</option>)}</select></label>
            <label>Full name<input type="text" placeholder="Your name" /></label>
            <label>Email<input type="email" placeholder="you@email.com" /></label>
            <label className="od-full">Special requests<textarea rows={3} placeholder="A birthday, a dietary need, a favourite room" /></label>
            <button type="submit">Send request</button>
          </form>
        )}
      </section>

      <section className="od-cta">
        {FLOATS.map((f, i) => <img key={f} src={U(f, 600)} alt="" className={`od-float od-f${i}`} />)}
        <h2 className="od-h2 od-cta-h"><Split text="Ready?" /><em><Split text="Come and feel Ondina." /></em></h2>
        <p className="od-fade">Book today and find the quiet luxury of an invented coast, its views and its slow, golden days.</p>
      </section>

      <footer className="od-foot">
        <div className="od-strip"><div>{[...STRIP, ...STRIP].map((s, i) => <span key={i}>{s}<i>+</i></span>)}</div></div>
        <div className="od-foot-grid">
          <div>
            <small className="od-kicker">Get in touch</small>
            <h3>Greetings from<br /><em>the coast.</em></h3>
            <p>Seasonal openings, private dinners and villa evenings. Notes written by hand, sent now and then. Sample copy for a fictional villa.</p>
          </div>
          <div><small className="od-kicker">Explore</small>{["Our story", "Rooms & suites", "Restaurants", "Experiences", "Celebrations"].map((x) => <a key={x} href="#">{x}</a>)}</div>
          <div><small className="od-kicker">Planning</small>{["Reservations", "Journal"].map((x) => <a key={x} href="#">{x}</a>)}</div>
        </div>
        <div className="od-foot-live">
          <span><small>Local time</small>{time}</span>
          <span><small>Right now</small>27&deg; clear (sample)</span>
          <span><small>Reception</small>Open all day</span>
        </div>
        <div className="od-foot-mark">
          <span className="od-foot-script">Ondina</span>
          <svg className="od-bird od-b1" viewBox="0 0 40 20"><path d="M2 14 C10 4 16 6 20 12 C24 6 30 4 38 14 C30 9 24 10 20 16 C16 10 10 9 2 14Z" /></svg>
          <svg className="od-bird od-b2" viewBox="0 0 40 20"><path d="M2 14 C10 4 16 6 20 12 C24 6 30 4 38 14 C30 9 24 10 20 16 C16 10 10 9 2 14Z" /></svg>
        </div>
        <div className="od-foot-bar">
          <span>Villa Ondina is a fictional hotel. Design replica for study. Photos from Unsplash.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top &uarr;</button>
        </div>
      </footer>
    </div>
  );
}
