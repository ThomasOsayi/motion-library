"use client";

import { useEffect, useRef, useState } from "react";
import { worldToggle } from "@/lib/patterns/world-toggle";
import { dragScatter } from "@/lib/patterns/drag-scatter";
import { companionCursor } from "@/lib/patterns/companion-cursor";
import { vineFrame } from "@/lib/patterns/vine-frame";
import { Sprig, SprigMark, DrawnRule, OctFrame, OrnateFrame, MothCandle, SleepingHare, DiningRoom, OBJECTS, COMPANION_SVG } from "./art";
import { NAV_LEFT, PRODUCTS, HOTSPOTS, INDEX, FOOT } from "./content";

const SCENE_AR = 560 / 1170;

function Label({ children, as = "h2" }: { children: React.ReactNode; as?: "h2" | "h3" }) {
  const T = as;
  return <T className="ww-label"><Sprig />{children}</T>;
}

function Bracket({ word, script, href = "#", light = false }: { word: string; script: string; href?: string; light?: boolean }) {
  return (
    <a className={`ww-bracket${light ? " is-light" : ""}`} href={href} onClick={(e) => e.preventDefault()}>
      <span className="b">[</span>{word} <em className="ww-script">{script}</em><span className="b">]</span>
    </a>
  );
}

function Toggle() {
  return (
    <span className="ww-toggle-wrap">
      <span className="ww-toggle-pre">World:</span>
      <button className="ww-toggle" type="button" role="switch" aria-checked="false" aria-label="Switch the dreaming world" data-world-toggle>
        <svg className="ww-toggle-frame" viewBox="0 0 90 22" preserveAspectRatio="none" aria-hidden="true">
          <path d="M11 1.5c22-.8 46 .6 68-.2 6 0 9.6 4.2 9.4 9.6-.2 5.4-4 9.6-9.6 9.4-22-.4-45 .6-68 .2C5 20.4 1.4 16.2 1.6 10.8 1.8 5.4 5.4 1.6 11 1.5Z" />
        </svg>
        <span className="ww-toggle-state s-awake">Awake</span>
        <span className="ww-toggle-state s-dream">Dreaming</span>
        <span className="ww-toggle-thumb" />
      </button>
    </span>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const vines = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const best = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState(true);
  const [menu, setMenu] = useState(false);
  const [pop, setPop] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [spot, setSpot] = useState<number | null>(null);
  const [muted, setMuted] = useState(true);

  // world switch, vines and the companion
  useEffect(() => {
    const el = root.current!;
    const w = worldToggle(el, { className: "is-dream", bodyClass: "ww-dream-body", storageKey: "wickwell-world" });
    const comp = companionCursor(COMPANION_SVG, { size: 86, leaveMs: 650, className: "ww-companion" });
    let drawn = 0;
    const paintVines = () => {
      if (!vines.current) return;
      const W = innerWidth, H = innerHeight;
      vines.current.innerHTML = vineFrame(W, H, { seed: 23, stems: W < 700 ? 9 : 16, band: W < 700 ? 0.22 : 0.19, color: "#3a1820" });
      drawn = W;
    };
    const apply = (on: boolean) => {
      if (on && !drawn) paintVines();
      comp.enable(on);
    };
    apply(w.get());
    const off = w.on(apply);
    let t = 0;
    const onResize = () => { clearTimeout(t); t = window.setTimeout(() => { if (drawn && Math.abs(innerWidth - drawn) > 40) paintVines(); }, 250); };
    addEventListener("resize", onResize);
    return () => { off(); w.destroy(); comp.destroy(); removeEventListener("resize", onResize); clearTimeout(t); };
  }, []);

  // header tone: light over photo sections, ink elsewhere
  useEffect(() => {
    const secs = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-tone]"));
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = 40;
      const over = secs.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
      setLight(over);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // reveals (the theme's slide-in: 2rem, .6s cubic-bezier(0,0,.3,1))
  useEffect(() => {
    const els = root.current!.querySelectorAll<HTMLElement>("[data-rv]");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // dinner party drag
  useEffect(() => {
    if (!scene.current) return;
    return dragScatter(scene.current, ".ww-item", { friction: 0.9 });
  }, []);

  // newsletter band after a moment, once per tab
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("wickwell-pop") === "1"; } catch { /* storage off */ }
    if (seen || new URLSearchParams(location.search).get("pop") === "0") return;
    const t = setTimeout(() => setPop(true), 2400);
    return () => clearTimeout(t);
  }, []);
  const closePop = () => { setPop(false); try { sessionStorage.setItem("wickwell-pop", "1"); } catch { /* storage off */ } };

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menu]);

  const slide = (dir: number) => {
    const el = best.current; if (!el) return;
    const card = el.querySelector<HTMLElement>(".ww-card");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 280) + 20), behavior: "smooth" });
  };

  const active = hover ?? 0;

  return (
    <div className="wickwell" ref={root}>
      <div className="ww-vines" ref={vines} aria-hidden="true" />

      <header className={`ww-head${light ? " is-light" : ""}${menu ? " is-menu" : ""}`}>
        <button className="ww-burger" type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          <span /><span /><span />
        </button>
        <nav className="ww-nav" aria-label="Main">
          {NAV_LEFT.map((n) => (
            <a key={n.label} href="#" onClick={(e) => e.preventDefault()}>{n.label}{n.sup && <sup>{n.sup}</sup>}</a>
          ))}
        </nav>
        <a className="ww-logo" href="#" onClick={(e) => e.preventDefault()} aria-label="Wickwell home">
          <span className="lg-awake">Wickwell</span>
          <span className="lg-dream">Wickwell</span>
        </a>
        <div className="ww-right">
          <Toggle />
          <a href="#" onClick={(e) => e.preventDefault()} className="hide-m">Search</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hide-m">Account</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Cart</a>
        </div>
      </header>

      <div className={`ww-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        <nav>
          {NAV_LEFT.map((n) => <a key={n.label} href="#" onClick={(e) => { e.preventDefault(); setMenu(false); }}>{n.label}{n.sup && <sup>{n.sup}</sup>}</a>)}
          <a href="#" onClick={(e) => e.preventDefault()}>Search</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Account</a>
        </nav>
        <Toggle />
      </div>

      <main>
        {/* hero: a slow still in place of the reference's studio film */}
        <section className="ww-hero" data-tone="light">
          <div className="ww-hero-media">
            <picture>
              <source media="(max-width: 749px)" srcSet="/wickwell/hero-m.jpg" />
              <img src="/wickwell/hero.jpg" alt="Hands shaping a clay shade on the wheel" />
            </picture>
          </div>
          <div className="ww-hero-dream" aria-hidden="true"><span>Wickwell</span></div>
          <div className="ww-hero-foot">
            <SprigMark />
            <button className="ww-mute" type="button" aria-label={muted ? "Sound on" : "Sound off"} onClick={() => setMuted((m) => !m)}>
              <svg viewBox="0 0 28 22" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h5l6-5v16l-6-5H3z" />{muted ? <path d="M19 7l7 8M26 7l-7 8" /> : <path d="M18 7c2 2 2 6 0 8M21 4c4 4 4 10 0 14" />}</g></svg>
            </button>
            <SprigMark flip />
            <DrawnRule />
          </div>
        </section>

        {/* intro split */}
        <section className="ww-intro">
          <div className="ww-intro-copy" data-rv>
            <Label as="h3">Wickwell Lightworks</Label>
            <h1 className="ww-lede">
              <span className="drop">A</span> patient approach to <em>lighting</em>, made among the orchards and river terraces of the Larkspur Valley. Our pieces begin on garden walks,
              in weathered barns and in the heirlooms we keep. Each one is thrown, glazed and wired by hand, and meant to become part of the evenings that gather around it.
            </h1>
            <MothCandle />
          </div>
          <figure className="ww-intro-img ww-ph" data-rv>
            <img src="/wickwell/split-1.jpg" alt="A pale green cone shade glowing over a timber room" />
          </figure>
          <figure className="ww-intro-small ww-ph" data-rv>
            <img src="/wickwell/split-2.jpg" alt="A table lamp lit beside a window and a shelf of books" />
          </figure>
          <SprigMark />
        </section>

        {/* bestsellers */}
        <section className="ww-best">
          <div className="ww-best-head"><Label as="h3">Our Bestsellers</Label>
            <div className="ww-arrows">
              <button type="button" aria-label="Previous" onClick={() => slide(-1)}>&#8249;</button>
              <button type="button" aria-label="Next" onClick={() => slide(1)}>&#8250;</button>
            </div>
          </div>
          <div className="ww-best-row" ref={best}>
            {PRODUCTS.map((p, i) => (
              <a key={p.n} className="ww-card" href="#" onClick={(e) => e.preventDefault()} data-rv style={{ ["--i" as string]: i }}>
                <OctFrame />
                <span className="ww-card-n">{p.n}</span>
                <span className="ww-card-img"><img src={p.img} alt="" loading="lazy" /></span>
                <span className="ww-card-meta"><span className="nm">{p.name}</span><span className="pr">{p.price}</span></span>
              </a>
            ))}
          </div>
        </section>

        {/* featured edit with shop-the-look dots */}
        <section className="ww-edit ww-ph" data-tone="light">
          <img src="/wickwell/edit.jpg" alt="A timber kitchen with warm sconces and a pendant over the range" loading="lazy" />
          {HOTSPOTS.map((h, i) => (
            <div key={i} className={`ww-spot${spot === i ? " is-open" : ""}`} style={{ left: `${h.x}%`, top: `${h.y}%` }}>
              <button type="button" aria-label={`Show ${h.name}`} aria-expanded={spot === i} onClick={() => setSpot(spot === i ? null : i)} onMouseEnter={() => setSpot(i)} onMouseLeave={() => setSpot(null)}>+</button>
              <span className="ww-spot-tag"><span>{h.name}</span><em>{h.price}</em></span>
            </div>
          ))}
          <div className="ww-edit-copy" data-rv>
            <Label>Featured Edit</Label>
            <p>Our sconces are made to bring warmth and character to the rooms where people gather. The kind of glow that keeps everyone at the table a little longer.</p>
            <Bracket word="Shop the" script="Collection" light />
          </div>
        </section>

        {/* the index */}
        <section className="ww-index">
          <figure className="ww-index-room ww-ph" data-rv>
            {INDEX.map((it, i) => <img key={it.name} src={it.room} alt="" className={i === active ? "on" : ""} loading="lazy" />)}
          </figure>
          <div className="ww-index-list" data-rv>
            <Label>The Index</Label>
            <ul onMouseLeave={() => setHover(null)}>
              {INDEX.map((it, i) => (
                <li key={it.name} className={hover === i ? "is-on" : ""}>
                  <a href="#" onClick={(e) => e.preventDefault()} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}>
                    {it.name}<sup>{it.count}</sup>
                  </a>
                </li>
              ))}
            </ul>
            <Bracket word="Shop" script="All" />
          </div>
          <div className="ww-index-frame" data-rv>
            <OrnateFrame />
            <div className="ww-index-pic">
              {INDEX.map((it, i) => <img key={it.name} src={it.img} alt="" className={i === active ? "on" : ""} loading="lazy" />)}
            </div>
          </div>
        </section>

        {/* dinner party */}
        <section className="ww-party">
          <div data-rv>
            <Label as="h3">Dinner party</Label>
            <p className="ww-party-text">
              Guests arrive in half an hour! Let&apos;s set the room before the doorbell goes. How would you dress the table? <em>Simply drag the objects</em> and place them wherever they look right.
            </p>
          </div>
          <div className="ww-scene-wrap"><div className="ww-scene" ref={scene}>
            <DiningRoom />
            <SleepingHare />
            {OBJECTS.map((o) => {
              const h = (o.w * o.ar) / SCENE_AR;
              const top = o.by === null ? 0 : o.by - h;
              return (
                <div key={o.id} className={`ww-item${o.by === null ? " hangs" : ""}`} role="img" aria-label={o.label}
                  style={{ left: `${o.cx - o.w / 2}%`, top: `${top}%`, width: `${o.w}%` }}>
                  {o.art}
                </div>
              );
            })}
          </div></div>
          <p className="ww-scene-hint">Swipe across the room, then drag</p>
        </section>

        {/* trade */}
        <section className="ww-trade ww-ph" data-tone="light">
          <img src="/wickwell/trade.jpg" alt="An old study lit by brass lamps" loading="lazy" />
          <div className="ww-trade-copy" data-rv>
            <Label>Trade Program</Label>
            <p>Our trade program is open to <em>interior designers, architects, innkeepers and set builders</em>. You get a direct line to the workshop, from the first sketch to the day the last shade goes up.</p>
            <Bracket word="Apply" script="Here" light />
          </div>
        </section>

        {/* journal */}
        <section className="ww-journal">
          <div className="ww-journal-intro" data-rv>
            <Label>Journal</Label>
            <p>Readings, series and notes on the <em>craft of lighting</em>.</p>
          </div>
          <figure className="ww-journal-img ww-ph" data-rv><img src="/wickwell/journal.jpg" alt="A cottage kitchen with floral wallpaper and a lit lamp" loading="lazy" /></figure>
          <div className="ww-journal-post" data-rv>
            <p className="ww-label-p">The Lamp Room</p>
            <a className="ww-post-title" href="#" onClick={(e) => e.preventDefault()}>Lighting a Winter Kitchen</a>
            <p>The darkest weeks are when a kitchen earns its keep. We walked through three farmhouse kitchens in the valley and noted where a low pendant, a pair of sconces or a single oil lamp did more than any ceiling light could, and why the warmest rooms are lit in small pools rather than all at once.</p>
            <Bracket word="Read" script="More" />
          </div>
          <div className="ww-journal-all" data-rv><Bracket word="All" script="Articles" /></div>
        </section>
      </main>

      <footer className="ww-foot">
        <div className="ww-foot-top">
          <div className="ww-news">
            <h3 className="ww-label">Newsletter</h3>
            <p>Hear first about new collections, workshop notes and stories from the studio. <em>Enjoy 10% off your first order (sample offer).</em></p>
            <form className="ww-field" onSubmit={(e) => e.preventDefault()}>
              <label><span className="sr">Email Address</span><input type="email" placeholder="Email Address" /></label>
              <button type="submit"><span className="b">[</span>Submit<span className="b">]</span></button>
            </form>
            <p className="fine">By clicking Submit you agree to our Privacy Policy and Terms and Conditions.</p>
          </div>
          {FOOT.map((c) => (
            <div key={c.h} className="ww-foot-col">
              <h3 className="ww-label">{c.h}</h3>
              {c.links.map((l) => <a key={l} href="#" onClick={(e) => e.preventDefault()}>{l}</a>)}
            </div>
          ))}
        </div>
        <div className="ww-foot-bot">
          <div><p>Canada ( CAD )</p><p><a href="#">Terms &amp; Conditions</a>, <a href="#">Privacy Policy</a></p></div>
          <div><p>Made in small batches</p><p>Larkspur Valley, Canada</p></div>
          <div className="ww-mono" aria-hidden="true">W</div>
          <div><p>hello@wickwell.example</p><p>Visits by appointment</p></div>
          <div className="r"><p>&copy; 2026 Wickwell Lightworks (sample brand)</p><p>Design replica after hueylightshop.com</p></div>
        </div>
      </footer>

      <aside className={`ww-pop${pop ? " is-open" : ""}`} aria-hidden={!pop} aria-label="Newsletter">
        <button className="ww-pop-x" type="button" aria-label="Close" onClick={closePop}>&times;</button>
        <p className="ww-pop-h">From the Workshop</p>
        <svg className="ww-pop-orn" viewBox="0 0 80 12" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"><path d="M2 6c6-5 12 5 18 0s12 5 18 0M42 6c6-5 12 5 18 0s12 5 18 0" /><circle cx="40" cy="6" r="2.4" /></g></svg>
        <p className="ww-pop-t">Now and then a letter from the bench: new pieces, works in progress and quiet notes from Wickwell.</p>
        <form onSubmit={(e) => { e.preventDefault(); closePop(); }}>
          <input type="email" placeholder="Your Email" aria-label="Your Email" />
          <button type="submit">Sign up</button>
        </form>
      </aside>
    </div>
  );
}
