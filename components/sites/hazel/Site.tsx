"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, POUR, HOUSE, STOCKISTS, STEPS, GRADES, PRODUCTS, YEAR, EVENTS, POSTS } from "./content";

gsap.registerPlugin(ScrollTrigger);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Bee({ className = "" }: { className?: string }) {
  return (
    <svg className={`hz-bee ${className}`} viewBox="0 0 40 32" aria-hidden>
      <ellipse cx="14" cy="9" rx="8" ry="6" className="hz-wing" transform="rotate(-25 14 9)" />
      <ellipse cx="25" cy="9" rx="8" ry="6" className="hz-wing" transform="rotate(25 25 9)" />
      <ellipse cx="20" cy="19" rx="11" ry="8" className="hz-body" />
      <path d="M15 12 V26 M20 11 V27 M25 12 V26" className="hz-stripe" />
      <circle cx="31" cy="18" r="3.5" className="hz-body" />
    </svg>
  );
}

function Cell({ id, found, onFind, className }: { id: number; found: boolean; onFind: (i: number) => void; className: string }) {
  return (
    <button className={`hz-cell ${className} ${found ? "is-found" : ""}`} onClick={() => onFind(id)} aria-label="Hidden honey cell">
      <svg viewBox="0 0 30 34"><path d="M15 1 L29 9 V25 L15 33 L1 25 V9Z" /></svg>
    </button>
  );
}

function Jar({ color }: { color: string }) {
  return (
    <svg className="hz-jar" viewBox="0 0 120 150" aria-hidden>
      <rect x="30" y="6" width="60" height="16" rx="3" className="hz-lid" />
      <path d="M24 26 H96 C104 26 108 32 108 40 V132 C108 140 102 146 94 146 H26 C18 146 12 140 12 132 V40 C12 32 16 26 24 26Z" className="hz-glass" />
      <path d="M14 58 C40 52 80 64 106 56 V132 C106 139 101 144 94 144 H26 C19 144 14 139 14 132Z" style={{ fill: color }} className="hz-fill" />
      <rect x="34" y="74" width="52" height="40" className="hz-label" />
      <text x="60" y="88" textAnchor="middle" className="hz-label-k">HAZEL&apos;S HIVES</text>
      <text x="60" y="101" textAnchor="middle" className="hz-label-t">raw honey</text>
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [hive, setHive] = useState(false);
  const [found, setFound] = useState<number[]>([]);
  const [grade, setGrade] = useState(3);
  const [modal, setModal] = useState(false);
  const [beeCursor, setBeeCursor] = useState(false);
  const [joined, setJoined] = useState(false);
  const [menu, setMenu] = useState(false);
  const beeRef = useRef<HTMLDivElement>(null);
  const shown = useRef(false);
  const TOTAL = 6;
  const find = (i: number) => setFound((f) => (f.includes(i) ? f : [...f, i]));
  const g = GRADES[grade];
  const today = new Date();
  const todayPos = ((today.getMonth() + today.getDate() / 31) / 12) * 100;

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
    const pop = ScrollTrigger.create({ trigger: ".hz-events", start: "top 60%", onEnter: () => { if (!shown.current) { shown.current = true; setModal(true); } } });

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".hz-hero .hz-l > span", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "power4.out", delay: 0.2 });
      gsap.from(".hz-hero-p, .hz-hero-ctas", { opacity: 0, y: 20, stagger: 0.12, duration: 0.9, delay: 0.6 });
      gsap.fromTo(".hz-hero-img img", { scale: 1.2 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      gsap.to(".hz-hero-img img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hz-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hz-zz", { y: -14, opacity: 0, repeat: -1, duration: 2, stagger: 0.6, ease: "sine.out" });

      gsap.utils.toArray<HTMLElement>(".hz-rise").forEach((el) => {
        gsap.from(el.querySelectorAll(".hz-l > span"), { yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".hz-fade").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });

      // hive to home: pinned, one step per screen; the photo and progress follow
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px)", () => {
        const n = STEPS.length;
        ScrollTrigger.create({ trigger: ".hz-steps", start: "top top", end: () => "+=" + innerHeight * (n - 0.3), pin: ".hz-steps-in", scrub: true,
          onUpdate: (s) => {
            const p = s.progress * n; const i = Math.min(n - 1, Math.floor(p));
            R.querySelectorAll<HTMLElement>(".hz-step").forEach((el, k) => el.classList.toggle("is-on", k === i));
            R.querySelectorAll<HTMLElement>(".hz-step-img").forEach((el, k) => el.classList.toggle("is-on", k === i));
            R.querySelectorAll<HTMLElement>(".hz-step-bar i").forEach((el, k) => { el.style.transform = `scaleX(${Math.max(0, Math.min(1, p - k))})`; });
          } });
      });

      // "Never heated" words brighten one by one
      gsap.from(".hz-raw .hz-w", { opacity: 0.15, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".hz-raw", start: "top 70%", end: "center 45%", scrub: true } });
      gsap.fromTo(".hz-raw img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".hz-raw", start: "top bottom", end: "bottom top", scrub: true } });

      // honey year bars grow, drips stretch
      gsap.from(".hz-bar", { scaleX: 0, transformOrigin: "left", stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".hz-year", start: "top 65%" } });
      gsap.fromTo(".hz-drip", { scaleY: 0.2 }, { scaleY: 1, transformOrigin: "top", stagger: 0.08, ease: "none", scrollTrigger: { trigger: ".hz-year", start: "center center", end: "bottom top", scrub: true } });

      gsap.from(".hz-product", { y: 50, opacity: 0, stagger: 0.06, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".hz-products", start: "top 75%" } });
      gsap.from(".hz-map-pin", { scale: 0, stagger: 0.1, duration: 0.6, ease: "back.out(2.5)", scrollTrigger: { trigger: ".hz-map", start: "top 75%" } });
      gsap.fromTo(".hz-map-ring", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".hz-map", start: "top 70%" } });
    }, R);

    return () => { ctx.revert(); pop.kill(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  // bee cursor follows the pointer with a lazy wobble
  useEffect(() => {
    if (!beeCursor) return;
    const el = beeRef.current!; let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const mv = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = (t: number) => { x += (tx - x) * 0.08; y += (ty - y) * 0.08; const wob = Math.sin(t / 120) * 6; el.style.transform = `translate(${x + 14}px, ${y - 20 + wob}px) rotate(${(tx - x) * 0.15}deg)`; raf = requestAnimationFrame(loop); };
    addEventListener("pointermove", mv); raf = requestAnimationFrame(loop);
    return () => { removeEventListener("pointermove", mv); cancelAnimationFrame(raf); };
  }, [beeCursor]);

  const raw = "Never heated. Never ultra-filtered.";

  return (
    <div className={`hz ${hive ? "is-hive" : ""}`} ref={root}>
      <div className="hz-bar-top">Hidden honey: <b>{found.length}</b> of {TOTAL} secret cells found{found.length === TOTAL ? ". You found them all." : ""}<span className="hz-dots">{Array.from({ length: TOTAL }).map((_, i) => <i key={i} className={i < found.length ? "is-on" : ""} />)}</span></div>
      <header className="hz-head">
        <a href="#" className="hz-logo" onClick={(e) => e.preventDefault()}><Bee /><span>Hazel&apos;s Hives</span><span className="hz-zz-wrap" aria-hidden><i className="hz-zz">z</i><i className="hz-zz">z</i><i className="hz-zz">z</i></span></a>
        <nav className={menu ? "is-on" : ""}>{["Shop", "Honey journal", "Swarm rescue", "Pollination", "Events", "About"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
        <div className="hz-head-r">
          <button className={`hz-toggle ${hive ? "is-on" : ""}`} onClick={() => setHive(!hive)}>Hive mode<i /></button>
          <a href="#house" className="hz-btn hz-btn-amber">Visit the honey house</a>
          <a href="#" className="hz-btn hz-btn-line" onClick={(e) => e.preventDefault()}>Contact us</a>
          <button className="hz-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /><i /></button>
        </div>
      </header>

      <section className="hz-hero">
        <div className="hz-hero-txt">
          <small className="hz-kick">Hazel&apos;s Hives</small>
          <h1><span className="hz-l"><span>Discover</span></span><span className="hz-l"><span>local honey</span></span></h1>
          <p className="hz-hero-p">From hive to home, every jar of our raw honey carries the flavour of the fields and seasons around the farm. Taste the difference when you know exactly where your honey comes from and whose hands brought it to your table.</p>
          <div className="hz-hero-ctas"><a href="#shop" className="hz-btn hz-btn-amber">Shop all products</a><a href="#" className="hz-btn hz-btn-line">About Hazel&apos;s Hives</a></div>
        </div>
        <div className="hz-hero-img"><img src={U(HERO, 1400)} alt="" /><Cell id={0} found={found.includes(0)} onFind={find} className="hz-c0" /></div>
      </section>

      <div className="hz-ticker" aria-hidden><div>{Array.from({ length: 6 }).map((_, i) => <span key={i}>Raw honey · Elm Hollow · Hive to home ·&nbsp;</span>)}</div></div>

      <section className="hz-shelf">
        <h2>Also on the shelf at</h2>
        <div className="hz-shelf-row"><div>{[...STOCKISTS, ...STOCKISTS].map((s, i) => <span key={i}>{s}</span>)}</div></div>
      </section>

      <section className="hz-steps">
        <div className="hz-steps-in">
          <div className="hz-steps-l">
            <small className="hz-kick">How it gets to you</small>
            <h2 className="hz-h2">From hive to home</h2>
            <p className="hz-sub">Every jar makes the same short trip, and none of it happens in a factory.</p>
            <div className="hz-step-list">
              {STEPS.map((s, i) => (
                <div key={s.t} className={`hz-step ${i === 0 ? "is-on" : ""}`}>
                  <span className="hz-step-n">0{i + 1}</span>
                  <small>Step {i + 1} of 4</small>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <img className="hz-step-mob" src={U(s.img, 800)} alt="" />
                </div>
              ))}
            </div>
          </div>
          <div className="hz-steps-r">
            {STEPS.map((s, i) => <img key={s.t} className={`hz-step-img ${i === 0 ? "is-on" : ""}`} src={U(s.img, 1200)} alt="" />)}
            <div className="hz-step-bar">{STEPS.map((s) => <i key={s.t} />)}</div>
            <Cell id={1} found={found.includes(1)} onFind={find} className="hz-c1" />
          </div>
        </div>
      </section>

      <section className="hz-season">
        <div><small className="hz-kick">In season now · Winter</small><h2 className="hz-h2">The bees are resting</h2></div>
        <div className="hz-season-r">
          <div className="hz-season-card"><Jar color="#e3b24c" /><div><small>On the shelf</small><em>This year&apos;s harvest</em></div></div>
          <p>Inside the hive, the bees cluster together to stay warm and live on the honey they stored. The honey house stays stocked with this year&apos;s harvest.</p>
          <a href="#house">Taste it at the honey house &rarr;</a>
        </div>
      </section>

      <section className="hz-raw">
        <img src={U(POUR, 2000)} alt="" />
        <div className="hz-raw-txt">
          <small className="hz-kick">Raw &amp; unfiltered</small>
          <h2>{raw.split(" ").map((w, i) => <span key={i} className="hz-w">{w} </span>)}<em className="hz-w">Just honey.</em></h2>
          <a href="#">Why raw matters &rarr;</a>
        </div>
        <Cell id={2} found={found.includes(2)} onFind={find} className="hz-c2" />
      </section>

      <section className="hz-grades">
        <div className="hz-grade-card" style={{ background: `color-mix(in srgb, ${g.c} 45%, #f9f3e3)` }}>
          <Jar color={g.c} />
          <small>{g.bloom}</small>
          <h3>{g.k} blossom</h3>
          <span className="hz-grade-tag">{g.g}</span>
        </div>
        <div className="hz-grade-r">
          <small className="hz-kick">Every honey has a colour</small>
          <h2 className="hz-h2 hz-rise"><span className="hz-l"><span>From light to dark</span></span></h2>
          <p className="hz-sub hz-fade">The flowers decide the colour, and the colour tells you a lot about the taste. Darker honeys tend to taste stronger and carry more minerals. Slide along the scale.</p>
          <div className="hz-scale">
            <div className="hz-scale-names">{GRADES.map((x, i) => <button key={x.k} className={i === grade ? "is-on" : ""} onClick={() => setGrade(i)}>{x.k}</button>)}</div>
            <div className="hz-scale-bar">{GRADES.map((x, i) => <button key={x.k} style={{ background: x.c }} onClick={() => setGrade(i)} aria-label={x.k} />)}<span className="hz-knob" style={{ left: `${((grade + 0.5) / GRADES.length) * 100}%` }} /></div>
            <input type="range" min={0} max={GRADES.length - 1} value={grade} onChange={(e) => setGrade(+e.target.value)} aria-label="Honey colour" />
            <div className="hz-scale-names hz-scale-g">{GRADES.map((x) => <span key={x.k}>{x.g}</span>)}</div>
          </div>
          <dl className="hz-specs">
            <div><dt>Tastes</dt><dd>{g.taste}</dd></div>
            <div><dt>Best for</dt><dd>{g.best}</dd></div>
            <div><dt>Grade</dt><dd>{g.g}</dd></div>
          </dl>
        </div>
      </section>

      <section className="hz-products" id="shop">
        <div className="hz-sec-top"><h2 className="hz-h2 hz-rise"><span className="hz-l"><span>Our products</span></span></h2><a href="#">The shop &rarr;</a></div>
        <div className="hz-prod-grid">
          {PRODUCTS.map((p, i) => (
            <article className="hz-product" key={p.t}>
              <div className="hz-prod-img"><img src={U(p.img, 600)} alt="" />{i === 5 && <Cell id={3} found={found.includes(3)} onFind={find} className="hz-c3" />}</div>
              <small>Elm Hollow</small>
              <h3>{p.t}</h3>
              <div className="hz-prod-foot"><span>{p.p}</span><a href="#">Buy at the honey house &rarr;</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="hz-year">
        <div className="hz-year-top"><h2 className="hz-h2">The honey year</h2><small>When the bees make each honey</small></div>
        <p className="hz-sub">The honey house is always stocked with our local, raw honey. The bars show when the bees make each variety, as its flowers bloom.</p>
        <div className="hz-chart">
          <div className="hz-months"><span />{MONTHS.map((m) => <span key={m}>{m}</span>)}</div>
          {YEAR.map((y) => (
            <div className="hz-row" key={y.t}><em>{y.t}</em><div className="hz-track"><i className="hz-bar" style={{ left: `${(y.s / 12) * 100}%`, width: `${((y.e - y.s) / 12) * 100}%`, background: y.c }} /></div></div>
          ))}
          <div className="hz-row"><em>In the honey house</em><div className="hz-track"><i className="hz-bar hz-bar-all" style={{ left: 0, width: "100%" }}><span>All year round</span></i></div></div>
          <div className="hz-today" style={{ ["--tp" as string]: todayPos / 100 }}><span>Today</span></div>
        </div>
        <div className="hz-drips" aria-hidden>{[6, 14, 27, 39, 52, 61, 73, 86, 94].map((x, i) => <i key={i} className="hz-drip" style={{ left: `${x}%`, height: `${30 + ((i * 37) % 50)}px` }} />)}</div>
      </section>

      <section className="hz-where">
        <div className="hz-map">
          <svg viewBox="0 0 400 300" className="hz-map-svg" aria-hidden>
            <path d="M0 0 H400 V210 C360 230 330 200 300 236 C270 270 230 250 200 300 H0Z" className="hz-land" />
            <path d="M40 0 L90 120 L60 300 M150 0 L170 140 L120 300 M250 0 L230 120 L290 220 M0 120 H400 M0 200 C120 180 220 210 400 170" className="hz-roads" />
            <text x="320" y="270" className="hz-bay" transform="rotate(-30 320 270)">Hollow Bay</text>
            <text x="55" y="95">Ashford</text><text x="160" y="190">Elm Hollow</text><text x="270" y="110">Marston</text><text x="80" y="250">Riverside</text>
          </svg>
          <span className="hz-map-ring" />
          <span className="hz-map-home"><Bee /><b>The honey house</b></span>
          {[[22, 34], [72, 40], [28, 82], [66, 64]].map(([x, y], i) => <span key={i} className="hz-map-pin" style={{ left: `${x}%`, top: `${y}%` }} />)}
          <Cell id={4} found={found.includes(4)} onFind={find} className="hz-c4" />
        </div>
        <div className="hz-where-txt">
          <small className="hz-kick">Where it comes from</small>
          <h2 className="hz-h2 hz-rise"><span className="hz-l"><span>Elm Hollow,</span></span><span className="hz-l"><span>by the bay</span></span></h2>
          <p className="hz-sub hz-fade">Our bees forage across bogs, blueberry fields and wildflower meadows within a few miles of the farm.</p>
          <small className="hz-kick">Find it nearby</small>
          <dl className="hz-stores">{[["Ashford", "Fern Street Cafe"], ["Elm Hollow", "Willow Farmstand"], ["Marston", "The Corner Roastery"]].map(([a, b]) => <div key={a}><dt>{a}<small>{b}</small></dt><dd>1 store</dd></div>)}</dl>
        </div>
      </section>

      <section className="hz-house" id="house">
        <div className="hz-house-txt">
          <small className="hz-kick">Visit the honey house</small>
          <h2>12 Orchard<br /><em>Lane</em></h2>
          <p>Elm Hollow, open every day</p>
          <dl><div><dt>The shop</dt><dd>Self serve, honesty box</dd></div><div><dt>On the shelf</dt><dd>Always stocked with raw honey</dd></div></dl>
          <div className="hz-house-ctas"><a href="#" className="hz-btn hz-btn-amber">Get directions</a><a href="#shop" className="hz-btn hz-btn-line">See what&apos;s on the shelf</a></div>
        </div>
        <div className="hz-house-img"><img src={U(HOUSE, 1200)} alt="" /><small>The honey house, sample photo</small></div>
      </section>

      <section className="hz-events">
        <small className="hz-kick">Find us in person</small>
        <h2 className="hz-h2">Events and farmers markets</h2>
        {EVENTS.map((e) => (
          <div className="hz-event" key={e.t}>
            <div><h3>{e.t}</h3><dl><dt>Where</dt><dd>{e.where}</dd><dt>Hours</dt><dd>{e.hours}</dd></dl><a href="#">Market website &rarr;</a></div>
            <div className="hz-dates">{e.dates.map(([d, n, m], i) => <span key={n} className={i === 0 ? "is-next" : ""}><small>{d}</small><b>{n}</b><small>{m}{i === 0 ? " · Next" : ""}</small></span>)}</div>
          </div>
        ))}
        <p className="hz-sub">Sample dates for this design study.</p>
      </section>

      <section className="hz-journal">
        <div className="hz-sec-top"><h2 className="hz-h2">From the beekeeper&apos;s journal</h2><a href="#">Read more &rarr;</a></div>
        <div className="hz-posts">{POSTS.map((p) => <a href="#" className="hz-post" key={p.t}><img src={U(p.img, 700)} alt="" /><small>{p.k}</small><h3>{p.t}</h3></a>)}</div>
      </section>

      <footer className="hz-foot">
        <div className="hz-foot-top">
          <div><a href="#" className="hz-logo"><Bee /><span>Hazel&apos;s Hives</span></a><p><em>Small batches, big love.</em></p><Cell id={5} found={found.includes(5)} onFind={find} className="hz-c5" /></div>
          <div><p>12 Orchard Lane, Elm Hollow · Honey house open every day</p><p>hello@hazelshives.example</p><div className="hz-foot-tools"><button className={`hz-toggle ${hive ? "is-on" : ""}`} onClick={() => setHive(!hive)}>Hive mode<i /></button><button className="hz-btn hz-btn-line" onClick={() => setBeeCursor(!beeCursor)}>{beeCursor ? "Shoo the bee" : "Bee cursor"}</button></div></div>
        </div>
        <div className="hz-foot-bar">Hazel&apos;s Hives is a fictional farm. Design replica for study, photos from Unsplash.</div>
      </footer>

      <button className="hz-fab" onClick={() => setBeeCursor(!beeCursor)} aria-label="Toggle bee cursor"><Bee /></button>
      {beeCursor && <div className="hz-cursor" ref={beeRef}><Bee /></div>}

      {modal && (
        <div className="hz-modal" onClick={() => setModal(false)}>
          <div className="hz-modal-in" onClick={(e) => e.stopPropagation()}>
            <button className="hz-x" onClick={() => setModal(false)} aria-label="Close">&times;</button>
            <div><small className="hz-kick">What&apos;s the buzz</small><h2>Join <em>the hive</em></h2><p>Seasonal updates, beekeeper stories and farm news when you sign up. Sample form, nothing is sent.</p></div>
            {joined ? <p className="hz-thanks">Thank you. The bees approve.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setJoined(true); }}>
                <div className="hz-row2"><label>First name<input placeholder="e.g. Sam" /></label><label>Email<input type="email" placeholder="you@email.com" /></label></div>
                <label className="hz-check"><input type="checkbox" /> Keep me in the loop. No spam, our bees are too busy for that.</label>
                <button className="hz-btn hz-btn-amber" type="submit">Submit</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
