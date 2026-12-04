"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, IMG, LOCATIONS, BARBERS, APP, PAPER, FAQ } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Logo() {
  return (
    <svg viewBox="0 0 64 34" className="ks-logo" aria-label="Kestrel Barbers">
      <path d="M6 30 L30 6 M58 30 L34 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 8 Q32 22 54 8" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="9" cy="29" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="55" cy="29" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="32" y="33" textAnchor="middle" fontSize="7" fontFamily="var(--ks-mono)" fill="currentColor">KESTREL</text>
    </svg>
  );
}

function Phone({ shop = "Logan Square", addr = "2410 N Milwaukee Ave" }) {
  return (
    <div className="ks-phone" aria-hidden="true">
      <div className="ks-phone__notch" />
      <div className="ks-phone__screen">
        <div className="ks-phone__bar"><span>9:41</span><span>●●●</span></div>
        <p className="ks-phone__sign">→ Sign up / Sign in</p>
        <p className="ks-phone__h">Book your next <em>appointment</em> at a shop near you.</p>
        <div className="ks-phone__pills"><span>Nearby ◎</span><span>Search ⌕</span></div>
        <div className="ks-phone__card">
          <img src={U(IMG.app, 600)} alt="" />
          <div className="ks-phone__row"><b>K</b><div><strong>{shop}</strong><small>{addr}, Chicago</small></div></div>
          <span className="ks-phone__btn">Book</span>
        </div>
        <p className="ks-phone__link">I already have an appointment</p>
      </div>
    </div>
  );
}

function QR() {
  // decorative pattern, not a scannable code
  const cells: React.ReactElement[] = [];
  let s = 7;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    if (finder) continue;
    if (rnd() > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
  }
  const F = ({ x, y }: { x: number; y: number }) => (<g><rect x={x} y={y} width="7" height="7" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#ff6128" /><rect x={x + 2} y={y + 2} width="3" height="3" /></g>);
  return (
    <svg viewBox="-2 -2 25 25" className="ks-qr" aria-label="Download code">
      <rect x="-2" y="-2" width="25" height="25" rx="3" fill="#0b0b0b" />
      <g fill="#ff6128">{cells}<F x={0} y={0} /><F x={14} y={0} /><F x={0} y={14} /></g>
    </svg>
  );
}

function Stores() {
  return (
    <div className="ks-stores">
      <a href="#book" className="ks-store"><span>▶</span><small>GET IT ON</small><b>Google Play</b></a>
      <a href="#book" className="ks-store"><span></span><small>Download on the</small><b>App Store</b></a>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [loc, setLoc] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [film, setFilm] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const R = root.current!;
    const $$ = (s: string, p: ParentNode = R) => [...p.querySelectorAll<HTMLElement>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.15 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    (window as unknown as { __ksLenis?: Lenis | null }).__ksLenis = lenis;

    // split headings into words for the rise reveal
    $$("[data-rise]").forEach((el) => {
      if (el.dataset.split) return; el.dataset.split = "1";
      const walk = (node: Node) => {
        [...node.childNodes].forEach((c) => {
          if (c.nodeType === 3) {
            const frag = document.createDocumentFragment();
            (c.textContent || "").split(/(\s+)/).forEach((w) => {
              if (!w) return;
              if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
              const o = document.createElement("span"); o.className = "ks-w";
              const i = document.createElement("span"); i.className = "ks-wi"; i.textContent = w;
              o.appendChild(i); frag.appendChild(o);
            });
            c.replaceWith(frag);
          } else if (c.nodeType === 1 && !(c as HTMLElement).classList.contains("ks-w")) walk(c);
        });
      };
      walk(el);
    });

    const ctx = gsap.context(() => {
      if (RM) return;
      // hero words in on load
      gsap.from(".ks-hero [data-rise] .ks-wi", { yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.035, delay: 0.15 });
      gsap.from(".ks-thumb", { y: 40, autoAlpha: 0, duration: 1, delay: 0.7, ease: "power3.out" });
      $$("[data-rise]").filter((el) => !el.closest(".ks-hero")).forEach((el) => {
        gsap.from(el.querySelectorAll(".ks-wi"), { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.04, scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      // the cover grows to full width as it slides over the sticky thumbnail
      gsap.fromTo(".ks-cover", { scale: 0.88 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ks-cover", start: "top bottom", end: "top 25%", scrub: true } });
      gsap.fromTo(".ks-cover img", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".ks-cover", start: "top bottom", end: "bottom top", scrub: true } });
      // statement words tint in
      gsap.fromTo(".ks-state .ks-wi", { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".ks-state", start: "top 80%", end: "bottom 45%", scrub: true } });
      // phones tilt through their sections
      $$(".ks-tilt").forEach((el) => {
        const a = +(el.dataset.from || -14), b = +(el.dataset.to || 6);
        gsap.fromTo(el, { rotate: a, y: 90 }, { rotate: b, y: -60, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // locations cards and paper cards rise
      ScrollTrigger.batch(".ks-loc, .ks-card, .ks-faq__group", { start: "top 90%", onEnter: (b) => gsap.from(b, { y: 60, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "power3.out", overwrite: true }) });
    }, R);
    kills.push(() => ctx.revert());

    // header turns dark text on light sections
    const hdr = R.querySelector<HTMLElement>(".ks-hdr")!;
    const darks = $$("[data-dark]");
    const onScroll = () => {
      const y = 40;
      const d = darks.find((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
      hdr.dataset.tone = d ? d.dataset.dark! : "orange";
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    // paper rail: drag with the mouse
    const rail = R.querySelector<HTMLElement>(".ks-rail")!;
    let down = false, sx = 0, sl = 0, moved = false;
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; rail.classList.add("is-drag"); };
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; rail.scrollLeft = sl - dx; };
    const pu = () => { down = false; rail.classList.remove("is-drag"); };
    const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); } };
    rail.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu); rail.addEventListener("click", clk, true);
    kills.push(() => { rail.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu); rail.removeEventListener("click", clk, true); });

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; const t = R.querySelector<HTMLElement>(a.hash); if (!t) return;
      e.preventDefault(); setMenu(false);
      if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    const fonts = document.fonts?.ready.then(() => ScrollTrigger.refresh());
    void fonts;
    return () => kills.forEach((k) => k());
  }, []);

  // lock scroll for overlays
  useEffect(() => {
    const l = (window as unknown as { __ksLenis?: Lenis | null }).__ksLenis;
    const on = menu || film || loc !== null;
    document.documentElement.classList.toggle("ks-locked", on);
    if (l) (on ? l.stop() : l.start());
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setFilm(false); setLoc(null); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [menu, film, loc]);

  // barber carousel
  const [slide, setSlide] = useState(0);
  const [per, setPer] = useState(2);
  useEffect(() => { const f = () => setPer(innerWidth < 820 ? 1 : 2); f(); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);
  const maxSlide = Math.max(0, BARBERS.length - per);

  return (
    <div className="kestrel" ref={root}>
      <header className="ks-hdr" data-tone="orange">
        <a href="#top" className="ks-hdr__logo"><Logo /></a>
        <div className="ks-hdr__r">
          <a href="#app" className="ks-hdr__app">Download app <span>↗</span></a>
          <button className={`ks-burger${menu ? " is-x" : ""}`} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><i /><i /></button>
        </div>
      </header>

      <nav className={`ks-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        <ul>
          {[["Locations", "#locations"], ["Barbers", "#barbers"], ["The app", "#app"], ["Paper", "#paper"], ["FAQ", "#faq"], ["Book now", "#book"]].map(([t, h], i) => (
            <li key={h} style={{ transitionDelay: menu ? `${0.15 + i * 0.05}s` : "0s" }}><a href={h} tabIndex={menu ? 0 : -1}>{t}</a></li>
          ))}
        </ul>
        <p className="ks-menu__foot">Five shops across Chicago · hello@kestrelbarbers.example</p>
      </nav>

      <a href="#book" className="ks-fab">Book now</a>

      <main id="top">
        <section className="ks-stage">
          <div className="ks-hero">
            <h1 data-rise>Chicago barbershops <em>cutting the sharpest modern short hair styles</em></h1>
          </div>
          <div className="ks-thumbtrack">
            <button className="ks-thumb" onClick={() => setFilm(true)} aria-label="Play the shop film">
              <img src={U(IMG.thumb, 400)} alt="" />
              <span className="ks-thumb__play">▶</span>
            </button>
          </div>
          <div className="ks-intro">
            <p className="ks-mono">It is not just about getting a haircut. It is about the luxury of taking time for yourself in a busy week.</p>
            <h2 data-rise><em>It is all about the pleasure of feeling like yourself</em></h2>
          </div>
          <figure className="ks-cover"><img src={U(IMG.cover, 2000)} alt="A barber trimming a client's beard in a dark, warm shop" /></figure>
        </section>

        <section className="ks-white" id="locations" data-dark="light">
          <h2 className="ks-giant" data-rise><em>Locations</em><sup className="ks-badge">{LOCATIONS.length}</sup></h2>
          <div className="ks-locs">
            {LOCATIONS.map((l, i) => (
              <button key={l.name} className="ks-loc" onClick={() => setLoc(i)} aria-label={`${l.name} details`}>
                <span className="ks-loc__img"><img src={U(l.img, 800)} alt="" loading="lazy" /></span>
                <span className="ks-loc__name"><em>{l.name}</em><i>+</i></span>
              </button>
            ))}
          </div>
          <p className="ks-state" data-rise>When <em>you look good,</em> <em>you</em> <em className="ks-or">feel good</em></p>
        </section>

        <section className="ks-white ks-barbers" id="barbers" data-dark="light">
          <h2 className="ks-giant" data-rise><em>Barbers</em></h2>
          <div className="ks-arrows">
            <button aria-label="Previous barber" disabled={slide === 0} onClick={() => setSlide((s) => Math.max(0, s - 1))}>←</button>
            <button aria-label="Next barber" disabled={slide >= maxSlide} onClick={() => setSlide((s) => Math.min(maxSlide, s + 1))}>→</button>
          </div>
          <div className="ks-carousel">
            <div className="ks-carousel__track" style={{ transform: `translateX(calc(${-slide} * (100% / ${per})))` }}>
              {BARBERS.map((b) => (
                <article key={b.name} className="ks-barber">
                  <img src={U(b.img, 600)} alt={`${b.name} at work`} loading="lazy" />
                  <div><h3><em>{b.name}</em></h3><p>{b.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ks-app" id="app">
          <h2 className="ks-giant" data-rise><em>Our app lets you:</em></h2>
          <div className="ks-app__stage">
            <div className="ks-tilt" data-from="-16" data-to="8"><Phone /></div>
            {APP.map((t, i) => (<p key={i} className={`ks-app__pt ks-app__pt--${i + 1}`}><b>{i + 1}</b>{t}</p>))}
          </div>
          <div className="ks-dl">
            <h2 className="ks-giant ks-giant--sm" data-rise><em>Download</em> <em>now</em></h2>
            <QR />
          </div>
          <Stores />
        </section>

        <section className="ks-white ks-paper" id="paper" data-dark="light">
          <div className="ks-paper__head">
            <h2 className="ks-giant" data-rise><em>Paper</em></h2>
            <a href="#paper" className="ks-spin" aria-label="View all articles">
              <svg viewBox="0 0 100 100"><defs><path id="ks-c" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" /></defs><text><textPath href="#ks-c">View all · View all · View all ·</textPath></text></svg>
            </a>
          </div>
          <div className="ks-rail">
            {PAPER.map((p) => (
              <a key={p.title} href="#paper" className="ks-card">
                <div className="ks-card__body"><p className="ks-mono">{p.tag} &nbsp; {p.date}</p><h3><em>{p.title}</em></h3><span className="ks-card__go">→</span></div>
                <img src={U(p.img, 500)} alt="" loading="lazy" draggable={false} />
              </a>
            ))}
          </div>
        </section>

        <section className="ks-black" id="faq" data-dark="black">
          <h2 className="ks-giant" data-rise><em>FAQ</em></h2>
          <div className="ks-faq">
            {FAQ.map((g) => (
              <div key={g.group} className="ks-faq__group">
                <h3><em>{g.group}</em></h3>
                {g.items.map(([q, a]) => {
                  const id = g.group + q; const on = open === id;
                  return (
                    <div key={q} className={`ks-q${on ? " is-open" : ""}`}>
                      <button aria-expanded={on} onClick={() => setOpen(on ? null : id)}>{q}<i>+</i></button>
                      <div className="ks-q__a"><p>{a}</p></div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="ks-book" id="book">
            <h2 className="ks-giant ks-giant--line" data-rise><em>Book now</em></h2>
            <div className="ks-book__row">
              <a href="#locations" className="ks-dot">Pick a shop</a>
              <div className="ks-tilt" data-from="10" data-to="-6"><Phone shop="West Loop" addr="908 W Randolph St" /></div>
              <p className="ks-mono">The quickest way is right here on the site. Tap Book now in the corner, choose a shop, a barber or a service, then decide whether to pay online or in the shop.</p>
            </div>
            <h2 className="ks-giant" data-rise><em>or via app</em></h2>
            <div className="ks-book__app">
              <Stores />
              <p className="ks-mono">The app follows the same steps and keeps you signed in, so your details are filled for you every time. Every past visit and receipt lives in one place.</p>
            </div>
          </div>
          <footer className="ks-foot">
            <Logo />
            <p>© 2026 Kestrel Barbers. A fictional brand built for the Motion Library.</p>
            <p>Photos: Unsplash</p>
          </footer>
        </section>
      </main>

      <aside className={`ks-drawer${loc !== null ? " is-open" : ""}`} aria-hidden={loc === null}>
        <button className="ks-drawer__x" onClick={() => setLoc(null)} aria-label="Close">×</button>
        {loc !== null && (
          <>
            <img src={U(LOCATIONS[loc].img, 900)} alt="" />
            <h3><em>{LOCATIONS[loc].name}</em></h3>
            <p className="ks-mono">{LOCATIONS[loc].addr}, Chicago</p>
            <p>{LOCATIONS[loc].hours}</p>
            <p>{LOCATIONS[loc].chairs} chairs · walk-ins when a chair is free</p>
            <a href="#book" className="ks-drawer__btn" onClick={() => setLoc(null)}>Book this shop</a>
          </>
        )}
      </aside>
      <div className={`ks-scrim${loc !== null ? " is-on" : ""}`} onClick={() => setLoc(null)} />

      <div className={`ks-film${film ? " is-on" : ""}`} role="dialog" aria-hidden={!film} onClick={() => setFilm(false)}>
        <div className="ks-film__frame">
          {[IMG.cover, "1647140655214-e4a2d914971f", "1599351431202-1e0f0137899a"].map((id, i) => (<img key={id} src={U(id, 1600)} alt="" style={{ animationDelay: `${i * 4}s` }} />))}
          <button aria-label="Close film">×</button>
        </div>
      </div>
    </div>
  );
}
