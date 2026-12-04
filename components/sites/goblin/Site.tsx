"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { FLAVORS, REVIEWS, FAQ, type Flavor } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Fruit({ kind }: { kind: Flavor["fruit"] }) {
  switch (kind) {
    case "berry": return <g><circle cx="50" cy="52" r="10" /><circle cx="62" cy="58" r="10" /><circle cx="44" cy="64" r="10" /><circle cx="56" cy="70" r="10" /><path d="M52 40 C56 30 66 28 70 32" className="gb-leaf" /></g>;
    case "apple": return <g><path d="M50 40 C30 34 26 60 36 74 C42 82 48 80 52 78 C56 80 62 82 68 74 C78 60 70 34 50 40Z" /><path d="M52 40 C52 32 56 28 62 26" className="gb-stem" /><path d="M54 36 C62 28 72 32 72 32 C66 40 58 40 54 36Z" className="gb-leaf" /></g>;
    case "citrus": return <g><circle cx="52" cy="58" r="22" /><circle cx="52" cy="58" r="16" className="gb-pith" /><path d="M52 42 V74 M36 58 H68 M41 47 L63 69 M63 47 L41 69" className="gb-seg" /></g>;
    case "cherry": return <g><circle cx="42" cy="66" r="12" /><circle cx="64" cy="64" r="12" /><path d="M42 54 C46 40 54 34 60 30 M64 52 C62 42 60 36 60 30" className="gb-stem" /></g>;
    case "grape": return <g>{[[44, 48], [56, 48], [50, 58], [62, 58], [38, 58], [44, 68], [56, 68], [50, 78]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" />)}<path d="M50 40 C54 32 62 30 66 32" className="gb-leaf" /></g>;
    default: return <g><path d="M28 50 A24 24 0 0 0 76 50Z" /><path d="M32 52 A20 20 0 0 0 72 52Z" className="gb-pith" />{[40, 48, 56, 64].map((x) => <circle key={x} cx={x} cy="58" r="1.8" className="gb-seed" />)}</g>;
  }
}

function Bag({ f, className = "" }: { f: Flavor; className?: string }) {
  const gid = "gb" + useId().replace(/:/g, "");
  return (
    <svg className={`gb-bag ${className}`} viewBox="0 0 100 130" aria-label={`${f.name} bag`}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={f.b} /><stop offset="1" stopColor={f.a} /></linearGradient>
      </defs>
      <path d="M10 10 H90 L94 18 V118 C94 124 90 128 84 128 H16 C10 128 6 124 6 118 V18Z" fill={`url(#${gid})`} className="gb-pouch" />
      <path d="M10 10 H90 L94 18 H6Z" className="gb-seal" />
      <g className="gb-fruit" style={{ fill: f.b }}><Fruit kind={f.fruit} /></g>
      <text x="50" y="100" textAnchor="middle" className="gb-bag-name">{f.name.split(" ")[0]}</text>
      <text x="50" y="114" textAnchor="middle" className="gb-bag-name gb-bag-name2">{f.name.split(" ").slice(1).join(" ")}</text>
      <text x="50" y="26" textAnchor="middle" className="gb-bag-brand">GOBLIN SOURS</text>
      <circle cx="18" cy="114" r="8" className="gb-coin" /><text x="18" y="117" textAnchor="middle" className="gb-coin-t">{f.sour}</text>
    </svg>
  );
}

function Ribbon({ children }: { children: React.ReactNode }) {
  return <h2 className="gb-ribbon"><span>{children}</span></h2>;
}

function Corners() {
  const c = <svg viewBox="0 0 30 30"><path d="M2 28 V8 C2 4 4 2 8 2 H28 M8 22 C8 14 14 8 22 8 M6 6 L12 12" /><circle cx="14" cy="14" r="2" /></svg>;
  return <>{[0, 1, 2, 3].map((i) => <span key={i} className={`gb-corner gb-corner-${i}`}>{c}</span>)}</>;
}

function Stars({ n = 5 }: { n?: number }) {
  return <span className="gb-stars">{Array.from({ length: 5 }).map((_, i) => <i key={i} className={i < n ? "is-on" : ""}>&#9733;</i>)}</span>;
}

function Card({ f, onAdd }: { f: Flavor; onAdd: (f: Flavor) => void }) {
  return (
    <article className="gb-card">
      <div className="gb-card-art" style={{ background: `radial-gradient(circle at 50% 40%, ${f.b}, ${f.a})` }}>
        {f.limited && <span className="gb-limited">Limited</span>}
        {f.isNew && <span className="gb-new">New</span>}
        <Bag f={f} />
      </div>
      <h3>{f.name}</h3>
      <small className="gb-notes">{f.notes}</small>
      <b className="gb-price">$6.99</b>
      <small className="gb-size">3.7 oz (105 g)</small>
      <span className="gb-orn">&#10070;</span>
      <p>{f.lore}</p>
      <div className="gb-card-foot">
        <button className="gb-pill" onClick={() => onAdd(f)}>Add one bag</button>
        <span className="gb-meter" style={{ ["--s" as string]: f.sour }} title={`Sour level ${f.sour} of 100`}>{f.sour}</span>
      </div>
    </article>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [hero, setHero] = useState(0);
  const [cart, setCart] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [level, setLevel] = useState<null | 0 | 1 | 2>(null);
  const [all, setAll] = useState(false);
  const [faq, setFaq] = useState<number | null>(null);
  const [notified, setNotified] = useState(false);
  const [paused, setPaused] = useState(false);
  const [menu, setMenu] = useState(false);

  const add = (f: Flavor) => {
    setCart((c) => c + 1);
    setToast(`${f.name} added. ${Math.max(0, 9 - cart)} more for free shipping.`);
  };
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(null), 2400); return () => clearTimeout(id); }, [toast]);
  useEffect(() => { if (paused) return; const id = setInterval(() => setHero((h) => (h + 1) % FLAVORS.length), 3600); return () => clearInterval(id); }, [paused]);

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
      if (RM) return;
      gsap.from(".gb-logo", { scale: 0, rotate: -30, duration: 1, ease: "elastic.out(1, 0.5)", delay: 0.2 });
      gsap.from(".gb-hero-r > *", { y: 30, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", delay: 0.4 });
      gsap.to(".gb-gummy", { y: "random(-18, 18)", x: "random(-10, 10)", rotate: "random(-40, 40)", duration: "random(1.6, 2.6)", repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.2 });
      gsap.utils.toArray<HTMLElement>(".gb-ribbon").forEach((el) => {
        gsap.from(el, { scaleX: 0.2, opacity: 0, duration: 0.8, ease: "back.out(1.8)", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>(".gb-deal").forEach((row) => {
        gsap.from(row.querySelectorAll(".gb-card, .gb-bundle"), { y: 80, rotate: (i) => (i % 2 ? 4 : -4), opacity: 0, stagger: 0.08, duration: 0.8, ease: "back.out(1.4)", scrollTrigger: { trigger: row, start: "top 82%" } });
      });
      gsap.from(".gb-note", { y: 60, rotate: (i) => [-6, 4, -3][i % 3], opacity: 0, stagger: 0.12, duration: 0.8, ease: "back.out(1.6)", scrollTrigger: { trigger: ".gb-reviews", start: "top 75%" } });
      gsap.from(".gb-fan .gb-bag", { rotate: 0, x: 0, y: 40, opacity: 0, stagger: 0.06, duration: 0.8, ease: "back.out(1.6)", scrollTrigger: { trigger: ".gb-fan", start: "top 85%" } });
      gsap.from(".gb-level-bar i", { scaleX: 0, transformOrigin: "left", stagger: 0.15, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".gb-levels", start: "top 80%" } });
      gsap.from(".gb-claim", { x: -40, opacity: 0, stagger: 0.12, duration: 0.7, ease: "back.out(1.6)", scrollTrigger: { trigger: ".gb-claims", start: "top 85%" } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const f = FLAVORS[hero];
  const ranges: [number, number][] = [[0, 44], [45, 65], [66, 100]];
  const shown = FLAVORS.filter((x) => level === null || (x.sour >= ranges[level][0] && x.sour <= ranges[level][1]));
  const grid = all ? [...shown, ...shown.slice().reverse()] : shown;

  return (
    <div className="gb" ref={root}>
      <div className="gb-ship"><div>{Array.from({ length: 8 }).map((_, i) => <span key={i}>10 bags ship free · Mix any flavours · Bigger boxes get free bags · </span>)}</div></div>
      <header className="gb-head">
        <nav className={`gb-nav ${menu ? "is-on" : ""}`}>
          <a href="#shop">Shop &#9662;</a>
          <a href="#box">Build a box</a>
          <a href="#box" className="gb-nav-2">Get it monthly<small>Free shipping</small></a>
          <a href="#bundles">Starter bundle</a>
          <a href="#lore">Lore</a>
          <a href="#faq">About us &#9662;</a>
        </nav>
        <button className="gb-burger gb-tool" onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /><i /></button>
        <a href="#" className="gb-logo" onClick={(e) => e.preventDefault()}><span>Goblin</span><span>Sours</span></a>
        <div className="gb-tools">
          <button className="gb-tool" aria-label="Search"><svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="6" /><path d="M13.5 13.5 L18 18" /></svg></button>
          <button className="gb-tool" aria-label="Account"><svg viewBox="0 0 20 20"><circle cx="10" cy="7" r="4" /><path d="M3 18 C4 13 16 13 17 18" /></svg></button>
          <button className="gb-tool gb-cart" aria-label="Cart"><svg viewBox="0 0 20 20"><path d="M2 3 H5 L7 13 H16 L18 6 H6" /><circle cx="8" cy="17" r="1.4" /><circle cx="15" cy="17" r="1.4" /></svg>{cart > 0 && <i key={cart}>{cart}</i>}</button>
        </div>
      </header>

      <section className="gb-hero">
        <div className="gb-hero-l">
          <button className="gb-arrow gb-arrow-l" onClick={() => setHero((hero + FLAVORS.length - 1) % FLAVORS.length)} aria-label="Previous">&lsaquo;</button>
          <div className="gb-hero-bag" key={f.name}>
            <span className="gb-halo" style={{ background: `radial-gradient(circle, ${f.b}88, transparent 65%)` }} />
            <Bag f={f} />
            {[0, 1, 2, 3].map((i) => <span key={i} className={`gb-gummy gb-gm${i}`} style={{ background: i % 2 ? f.b : f.a }} />)}
          </div>
          <button className="gb-arrow gb-arrow-r" onClick={() => setHero((hero + 1) % FLAVORS.length)} aria-label="Next">&rsaquo;</button>
          <div className="gb-thumbs">
            {FLAVORS.slice(0, 5).map((x, i) => <button key={x.name} className={i === hero ? "is-on" : ""} onClick={() => setHero(i)}><Bag f={x} /></button>)}
            <span className="gb-more">+29<small>more flavours</small></span>
            <button className="gb-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play" : "Pause"}>{paused ? "▶" : "❚❚"}</button>
          </div>
          <h3 className="gb-hero-name">{f.name}</h3>
          <small className="gb-hero-notes">{f.notes} <span className="gb-level-chip">Sour level {f.sour}/100</span></small>
          <button className="gb-cta" onClick={() => add(f)}>&larr; Add one bag · $5.99 &rarr;</button>
          <small className="gb-ship-note">Shipping from $6.95 · free at 10 bags</small>
        </div>
        <div className="gb-hero-r">
          <div className="gb-rating"><Stars /> <em>Sample rating, for layout</em></div>
          <h1>Skip the factory candy. Feed the goblins instead!</h1>
          <p>Real fruit sour gummies. New flavours every month.</p>
          <ul><li>No artificial dyes</li><li>Fruit purées</li><li>Less sugar (sample copy)</li><li>Art by real illustrators</li></ul>
          <div className="gb-hero-btns"><a href="#shop" className="gb-tag">Shop all flavours &rsaquo;</a><a href="#box" className="gb-tag">New here? Try a mix &rsaquo;</a><a href="#box" className="gb-tag">Build your own box &rsaquo;</a><a href="#box" className="gb-tag">The Goblin Box &rsaquo;</a></div>
        </div>
        <div className="gb-flavor-tick"><div>{[...FLAVORS, ...FLAVORS].map((x, i) => <span key={i}>{x.name} &bull; </span>)}</div></div>
      </section>

      <section className="gb-sec gb-deal" id="shop">
        <Ribbon>New flavours</Ribbon>
        <div className="gb-grid">{FLAVORS.filter((x) => x.isNew).map((x) => <Card key={x.name} f={x} onAdd={add} />)}</div>
        <div className="gb-center"><a href="#all" className="gb-pill gb-pill-dark">See them all &rsaquo;</a></div>
      </section>

      <section className="gb-sec gb-reviews">
        <Ribbon>What people say</Ribbon>
        <div className="gb-parch gb-notes-wrap">
          <Corners />
          {REVIEWS.map((r, i) => <figure key={i} className="gb-note"><Stars /><blockquote>{r.q}</blockquote><figcaption>&mdash; {r.by}</figcaption></figure>)}
        </div>
      </section>

      <section className="gb-sec" id="box">
        <Ribbon>Variety pack</Ribbon>
        <div className="gb-parch gb-variety">
          <Corners />
          <h2>A mix, picked for you</h2>
          <p>Ten different flavours of our gummies, added to your cart in one tap. Ten bags ship free.</p>
          <div className="gb-fan">{FLAVORS.slice(0, 7).map((x, i) => <Bag key={x.name} f={x} className={`gb-fan-${i}`} />)}</div>
          <button className="gb-pill gb-pill-green" onClick={() => { setCart((c) => c + 10); setToast("A mix of ten flavours added. Free shipping unlocked."); }}>10 flavours · from $59.90</button>
        </div>
      </section>

      <section className="gb-sec gb-levels">
        <h2 className="gb-big">Shop by sourness</h2>
        <div className="gb-level-row">
          {[["Mild", "Under 45 / 100", "Mostly sweet with a little tang."], ["Sour", "45 to 65 / 100", "A good pucker, not overwhelming."], ["Extreme", "Over 65 / 100", "For anyone who wants more sour."]].map(([t, r, d], i) => (
            <button key={t} className={`gb-level ${level === i ? "is-on" : ""}`} onClick={() => { setLevel(level === i ? null : (i as 0 | 1 | 2)); document.getElementById("all")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
              <span className="gb-level-top"><b>{t}</b><small>{r}</small></span>
              <span className="gb-level-bar"><i style={{ width: `${[40, 65, 95][i]}%` }} /></span>
              <span className="gb-level-d">{d}</span>
              <u>{FLAVORS.filter((x) => x.sour >= ranges[i][0] && x.sour <= ranges[i][1]).length} flavours</u>
            </button>
          ))}
        </div>
      </section>

      <section className="gb-sec gb-deal" id="bundles">
        <Ribbon>Bundle up and save</Ribbon>
        <div className="gb-bundles">
          {[["Goblin x Moonlight Bundle", "$79.99", "$85.00", "A crossover box of two worlds that should never meet. Sample product."], ["Starter Bundle", "$69.99", "$74.85", "Curious about Goblin Sours for the first time? Start here with the classics."]].map(([t, p, o, d], k) => (
            <article className="gb-bundle" key={t}>
              <div className="gb-bundle-art">{FLAVORS.slice(k * 3, k * 3 + 5).map((x, i) => <Bag key={x.name} f={x} className={`gb-bb-${i}`} />)}{k === 0 && <span className="gb-new">New</span>}</div>
              <h3>{t}</h3><Stars n={k ? 5 : 4} />
              <div className="gb-bundle-p"><b>{p}</b><s>{o}</s></div>
              <span className="gb-orn">&#10070;</span>
              <p>{d}</p>
              <button className="gb-pill" onClick={() => { setCart((c) => c + 1); setToast(`${t} added.`); }}>Add to cart</button>
            </article>
          ))}
        </div>
      </section>

      <section className="gb-sec gb-deal" id="all">
        <Ribbon>All the candy</Ribbon>
        {level !== null && <div className="gb-center gb-filter">Showing {["mild", "sour", "extreme"][level]} flavours <button onClick={() => setLevel(null)}>Clear &times;</button></div>}
        <div className="gb-grid gb-grid-3">{grid.map((x, i) => <Card key={x.name + i} f={x} onAdd={add} />)}</div>
        {!all && <div className="gb-center"><button className="gb-pill gb-pill-dark" onClick={() => setAll(true)}>Show me everything &rsaquo;</button></div>}
      </section>

      <section className="gb-torn" id="lore">
        <div className="gb-torn-in">
          <Bag f={{ ...FLAVORS[1], name: "Sour Belts" }} className="gb-torn-bag" />
          <div>
            <span className="gb-soon">Back soon</span>
            <h2>Belts are coming back</h2>
            <p>They sold out faster than we could make them. Leave your email and we will tell you the day they land.</p>
            {notified ? <p className="gb-thanks">You are on the list. The goblins will knock.</p> : <button className="gb-pill gb-pill-dark" onClick={() => setNotified(true)}>Notify me &rsaquo;</button>}
          </div>
        </div>
        <div className="gb-torn-in gb-inbag">
          <Ribbon>What&apos;s in the bag</Ribbon>
          <p>Real fruit purées. Colours from fruit and vegetable juices like purple carrot, beet and turmeric. No gelatin. Sample copy for a fictional brand.</p>
          <ul className="gb-claims">
            <li className="gb-claim"><b>Plant based</b> and sustainable</li>
            <li className="gb-claim"><b>New flavour drops</b> all year</li>
            <li className="gb-claim"><b>Illustrated</b> by real artists</li>
          </ul>
        </div>
      </section>

      <section className="gb-sec" id="faq">
        <Ribbon>Candy questions</Ribbon>
        <div className="gb-parch gb-faq">
          <Corners />
          {FAQ.map(([q, a], i) => (
            <div key={q} className={`gb-q ${faq === i ? "is-on" : ""}`}>
              <button onClick={() => setFaq(faq === i ? null : i)}>{q}<span>&#9662;</span></button>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="gb-foot">
        <div className="gb-parch gb-foot-in">
          <Corners />
          <a href="#" className="gb-logo gb-logo-sm"><span>Goblin</span><span>Sours</span></a>
          {[["Shop", ["Collections", "Search", "All products"]], ["Customer service", ["Refunds", "Contact us", "Shipping FAQ"]], ["Info", ["About us", "Artists", "Privacy policy", "Terms"]]].map(([h, l]) => (
            <div key={h as string}><h4>{h as string}</h4><span className="gb-orn">&#10070;</span>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>
          ))}
          <div><h4>Newsletter</h4><span className="gb-orn">&#10070;</span><input placeholder="Your email" aria-label="Email" /><button className="gb-pill gb-pill-dark">Send</button></div>
          <p className="gb-foot-note">Goblin Sours is a fictional brand. Design replica for study. All bag art drawn in code.</p>
        </div>
      </footer>

      <div className={`gb-toast ${toast ? "is-on" : ""}`}>{toast}</div>
    </div>
  );
}
