"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { U, ARCHES, TASTE, COOK, PRIVATE, EVENTS, PRESS } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Sprig({ flip = false }: { flip?: boolean }) {
  return (
    <svg className="cl2-sprig" viewBox="0 0 24 24" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <path d="M4 20c4-4 8-9 15-15" /><path d="M9 15c-2 0-4-1-4-3 2 0 4 1 4 3zM12 12c-2-1-3-3-2-5 2 1 3 3 2 5zM15 9c0-2 1-4 3-4 0 2-1 4-3 4z" />
    </svg>
  );
}

// arched window with a drawn vine border; the photo inside is ours, the frame is original line work
function Arch({ img, i }: { img: string; i: number }) {
  return (
    <figure className={`cl2-arch cl2-arch-${i}`}>
      <div className="cl2-arch-img"><img src={U(img, 700)} alt="" /></div>
      <svg className="cl2-vine" viewBox="0 0 300 500" preserveAspectRatio="none" aria-hidden>
        <path d="M14 490V150C14 70 76 14 150 14s136 56 136 136v340" />
        <path d="M30 490V152C30 82 84 30 150 30s120 52 120 122v338" />
        {[120, 200, 280, 360, 440].map((y, k) => <g key={k}><circle cx="22" cy={y} r="5" /><circle cx="278" cy={y} r="5" /><path d={`M22 ${y - 30}c10 10 10 20 0 30M278 ${y - 30}c-10 10-10 20 0 30`} /></g>)}
        <path d="M110 40c10-20 30-24 40-24s30 4 40 24" />
      </svg>
    </figure>
  );
}

function Table() {
  return (
    <svg className="cl2-table" viewBox="0 0 220 220" aria-hidden>
      <path d="M40 200V110c0-30 10-50 30-60M40 120h50M90 120v80M40 110c-10-20-6-60 20-70 20-8 34 10 26 28-6 14-24 10-22-2" />
      <path d="M50 90c8-8 22-6 26 4M44 70c10-10 30-8 32 10" />
      <ellipse cx="160" cy="120" rx="44" ry="8" /><path d="M160 128v70M140 200h40M160 160c-10 10-20 20-20 40M160 160c10 10 20 20 20 40" />
      <path d="M150 112c0-8 4-12 10-12s10 4 10 12M170 104c6 0 6 8 0 8" />
    </svg>
  );
}

const TABS = Object.keys(TASTE);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState("food");
  const [pos, setPos] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".cl2-hero > *", { y: 30, opacity: 0, duration: 1.1, stagger: 0.1, ease: "power3.out", delay: 0.15 });
      gsap.from(".cl2-arch", { y: 60, opacity: 0, duration: 1.3, stagger: 0.12, ease: "power3.out", delay: 0.4 });
      gsap.utils.toArray<HTMLElement>(".cl2-fade").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>(".cl2-par img").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // two rows of review cards drift in opposite directions
      gsap.to(".cl2-rev-a", { xPercent: -50, duration: 60, repeat: -1, ease: "none" });
      gsap.fromTo(".cl2-rev-b", { xPercent: -50 }, { xPercent: 0, duration: 60, repeat: -1, ease: "none" });
    }, R);
    return () => ctx.revert();
  }, []);

  const slide = (d: number) => {
    const n = Math.max(0, Math.min(TASTE[tab].length - 3, pos + d));
    setPos(n);
    gsap.to(strip.current, { x: -n * 370, duration: 0.8, ease: "power3.out" });
  };
  const pick = (t: string) => { setTab(t); setPos(0); gsap.set(strip.current, { x: 0 }); gsap.from(".cl2-shot", { y: 30, opacity: 0, stagger: 0.05, duration: 0.6, ease: "power3.out" }); };

  return (
    <div className="cl2" ref={root}>
      <header className="cl2-head">
        <Sprig />
        <nav><a href="#">Our menus</a><a href="#">Pre-theatre menu</a><a href="#">Events</a></nav>
        <a href="#" className="cl2-logo">Chez Lune</a>
        <nav><a href="#">Gallery</a><a href="#">The story</a><a href="#">Contact</a><a href="#book">Reserve</a></nav>
        <Sprig flip />
      </header>

      <section className="cl2-hero">
        <p className="cl2-kick">French bistro · Old Town</p>
        <h1>A Parisian Bistro &amp; French Restaurant in the Old Town</h1>
        <p className="cl2-addr">1 Example Street, Old Town (sample address)</p>
        <div className="cl2-arches">{ARCHES.map((a, i) => <Arch key={a} img={a} i={i} />)}</div>
        <p className="cl2-cap">French classics and very good wine, around the corner.</p>
      </section>

      <nav className="cl2-quick">
        {[["reserve", "pull up a chair"], ["menu", "for the table"], ["private dining", "celebrate here"], ["find us", "find the door"]].map(([a, b]) => <a key={a} href="#"><b>{a}</b><small>{b}</small></a>)}
      </nav>

      <section className="cl2-welcome">
        <h2 className="cl2-fade">Bienvenue à Chez Lune</h2>
        <div className="cl2-cols">
          <p className="cl2-p cl2-fade">Since opening its doors, Chez Lune has brought the spirit of the Parisian neighbourhood bistro to the old town. The menu leans on family recipes, seasonal produce and the simple pleasure of sharing good food around one table. Chez Lune is a fictional restaurant, written for this design study.</p>
          <div className="cl2-fade">
            <p className="cl2-p">Inspired by the corner bistros of Paris, Chez Lune brings together seasonal French cooking, a wine list worth exploring and warm, unfussy service, for long lunches, pre-theatre dinners and late evenings.</p>
            <p className="cl2-quote">Good food is about more than eating. It is about pleasure, freshness and company.</p>
            <a href="#" className="cl2-btn">Learn more about Chez Lune</a>
          </div>
        </div>
      </section>

      <section className="cl2-taste">
        <h2 className="cl2-fade">A Taste of Chez Lune</h2>
        <p className="cl2-p cl2-c">From carefully made plates and house cocktails to the room itself, every detail is meant to be shared. Take a look around before your visit.</p>
        <div className="cl2-tabs">{TABS.map((t) => <button key={t} className={t === tab ? "is-on" : ""} onClick={() => pick(t)}>{t}</button>)}</div>
        <div className="cl2-strip-clip">
          <div className="cl2-strip" ref={strip}>
            {TASTE[tab].map((s) => <figure key={tab + s} className="cl2-shot"><img src={U(s, 700)} alt="" /></figure>)}
          </div>
        </div>
        <div className="cl2-strip-foot">
          <div><a href="#" className="cl2-btn">View events</a><a href="#" className="cl2-link">Find us on Instagram</a></div>
          <div className="cl2-arrows"><button onClick={() => slide(-1)} aria-label="Previous"><svg viewBox="0 0 10 10"><path d="M6 2L3 5l3 3" /></svg></button><button onClick={() => slide(1)} aria-label="Next"><svg viewBox="0 0 10 10"><path d="M4 2l3 3-3 3" /></svg></button></div>
        </div>
      </section>

      <section className="cl2-split cl2-alt">
        <div className="cl2-split-txt cl2-fade">
          <p className="cl2-small">Reservations</p>
          <h2>Seasonal French Cooking</h2>
          <p className="cl2-p">The menus follow the seasons, with French classics cooked simply and dishes inspired by the regions. Alongside the à la carte, there is a changing lunch and pre-theatre menu, cheeses, desserts and a wine list chosen bottle by bottle.</p>
          <div className="cl2-times">
            <div><i>Lunch</i><span>Monday to Friday<br />12pm to 5pm</span></div>
            <div><i>Dinner</i><span>Monday to Saturday<br />12pm to 11pm</span></div>
            <div><i>Private dining</i><span>The Garden Room<br />Up to 14 guests</span></div>
          </div>
          <a href="#" className="cl2-btn">Our menus</a>
        </div>
        <div className="cl2-split-img cl2-par"><img src={U(COOK, 1200)} alt="A chef cooking over flames" /></div>
      </section>

      <section className="cl2-split cl2-rev-split">
        <div className="cl2-split-img cl2-par"><img src={U(PRIVATE, 1200)} alt="A table set with food and wine" /></div>
        <div className="cl2-split-txt cl2-fade">
          <p className="cl2-small">Reservations</p>
          <h2>Private Dining</h2>
          <p className="cl2-p">Hidden beneath the restaurant, the private dining room is made for celebrations, business dinners and special occasions, with a hand-painted mural and menus written for your table.</p>
          <a href="#" className="cl2-btn">Discover private dining</a>
        </div>
      </section>

      <section className="cl2-events">
        <h2 className="cl2-fade">What’s On at Chez Lune</h2>
        <p className="cl2-p cl2-c">From guest chefs to seasonal celebrations and music, there is usually something happening. See what is coming up and join us for an evening in the old town.</p>
        <div className="cl2-ev-row">
          {EVENTS.map((e, i) => (
            <article key={e.t} className="cl2-ev cl2-fade" style={{ marginTop: i * 12 }}>
              <div className="cl2-ev-img"><img src={U(e.img, 800)} alt="" /><span className="cl2-date"><b>{e.d}</b>{e.m}<small>2026</small></span></div>
              <div className="cl2-ev-body"><h3>{e.t}</h3><p>{e.p}</p></div>
            </article>
          ))}
        </div>
        <a href="#" className="cl2-link cl2-center">View all events</a>
      </section>

      <section className="cl2-guests">
        <h2 className="cl2-fade">Loved by Our Guests</h2>
        <div className="cl2-press">{PRESS.map((p, i) => <span key={p} className={`cl2-pr cl2-pr-${i}`}>{p}</span>)}</div>
        <small className="cl2-note">Press names are fictional. Review cards are placeholders: a live site would show real reviews here.</small>
        {["a", "b"].map((row) => (
          <div key={row} className="cl2-rev-clip">
            <div className={`cl2-rev-row cl2-rev-${row}`}>
              {Array.from({ length: 12 }).map((_, i) => (
                <article key={i} className="cl2-rev">
                  <i>★★★★★</i>
                  <span className="cl2-bar" style={{ width: "94%" }} /><span className="cl2-bar" style={{ width: `${70 + ((i * 11) % 25)}%` }} /><span className="cl2-bar" style={{ width: `${45 + ((i * 17) % 35)}%` }} />
                  <span className="cl2-bar cl2-bar-n" />
                </article>
              ))}
            </div>
          </div>
        ))}
        <a href="#" className="cl2-link cl2-center">View more reviews</a>
      </section>

      <section className="cl2-join" id="book">
        <Table />
        <svg className="cl2-orn" viewBox="0 0 80 24" aria-hidden><path d="M2 12c10-10 20-10 38 0 18-10 28-10 38 0M30 12c4 6 16 6 20 0" /><circle cx="40" cy="12" r="3" /></svg>
        <h2>Join us at Chez Lune</h2>
        <p className="cl2-p cl2-c">Whether it’s a long lunch, a pre-theatre dinner or a celebration, we would love to welcome you.</p>
        <p className="cl2-fine">A card may be needed to hold larger bookings. This is a demo page, so nothing is booked.</p>
        <p className="cl2-walk">Walk-ins welcome when space allows · (000) 000 0000</p>
      </section>

      <section className="cl2-split cl2-rev-split cl2-here">
        <div className="cl2-map">
          <svg viewBox="0 0 620 520" aria-hidden>
            <rect width="620" height="520" fill="#efe9da" />
            {[[0, 120, 620, 150], [0, 330, 620, 300], [140, 0, 180, 520], [420, 0, 380, 520], [0, 450, 620, 470], [260, 0, 300, 520]].map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeWidth={i % 2 ? 22 : 14} />)}
            <rect x="460" y="40" width="120" height="70" rx="8" fill="#cfdcc4" />
            <path d="M300 230c0-22 18-38 38-38s38 16 38 38c0 30-38 62-38 62s-38-32-38-62z" fill="#b43a2e" /><circle cx="338" cy="230" r="12" fill="#fff" />
            <text x="352" y="310" fontSize="16" fill="#333" fontFamily="Georgia">Chez Lune</text>
          </svg>
          <span className="cl2-map-card"><b>Chez Lune</b><small>1 Example Street</small><em>Open in maps</em></span>
        </div>
        <div className="cl2-split-txt cl2-fade">
          <p className="cl2-small">Visit us</p>
          <h2>Getting Here</h2>
          <p className="cl2-p">On a quiet street in the old town, a short walk from the station and the theatres.</p>
          <div className="cl2-times cl2-two">
            <div><i>Location</i><span>Chez Lune<br />1 Example Street<br />Old Town</span></div>
            <div><i>Opening times</i><span>Monday to Saturday<br />12:00pm to 11:00pm<br />Sunday closed</span></div>
          </div>
          <p className="cl2-small cl2-mt">Reservations</p><p className="cl2-p">Walk-ins welcome at the bar</p>
          <p className="cl2-small cl2-mt">Private dining</p><p className="cl2-p">The Garden Room, up to 14 guests</p>
          <a href="#" className="cl2-btn">Book a table</a>
        </div>
      </section>

      <footer className="cl2-foot">
        <span className="cl2-mono">L</span>
        <nav>{["Restaurant", "Menus", "Events", "Gallery", "Contact", "Garden Room"].map((l) => <a key={l} href="#">{l}</a>)}</nav>
        <div className="cl2-foot-info"><b>Telephone</b><span>(000) 000 0000</span><b>Address</b><span>1 Example Street, Old Town</span><b>Opening times</b><span>Monday to Saturday 12:00pm to 11:00pm<br />Sunday closed</span></div>
        <div className="cl2-foot-btns"><b>Social media</b><a href="#" className="cl2-fbtn cl2-fbtn-w">Reserve a table</a><a href="#" className="cl2-fbtn cl2-fbtn-g">Book the Garden Room</a><a href="#" className="cl2-fbtn">Contact us</a></div>
        <p className="cl2-foot-bar">© 2026 Chez Lune, a fictional bistro. Design replica for study, photos from Unsplash.</p>
      </footer>
    </div>
  );
}
