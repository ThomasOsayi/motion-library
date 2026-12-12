"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { insetHero } from "@/lib/patterns/inset-hero";
import { overscanParallax } from "@/lib/patterns/overscan-parallax";
import { risePanels } from "@/lib/patterns/rise-panels";
import { dragMarquee } from "@/lib/patterns/drag-marquee";
import { BRAND, UTILITY, NAV, HERO, PRESS, INTRO, SPLITS, REVIEWS_HEADING, REVIEWS, FILM, LINKS, FOOTER, FOOTNOTE, PROMO, type NavItem } from "./content";

/* ---------- icons ---------- */
const ArrowUpRight = () => (
  <svg className="k-ext" viewBox="0 0 256 256" aria-hidden="true"><path d="M198 64v104a6 6 0 0 1-12 0V78.5L68.2 196.2a6 6 0 0 1-8.5-8.5L177.5 70H88a6 6 0 0 1 0-12h104a6 6 0 0 1 6 6Z" /></svg>
);
const ArrowDown = () => (
  <svg className="k-down" viewBox="0 0 256 256" aria-hidden="true"><path d="m204.2 148.2-72 72a6 6 0 0 1-8.5 0l-72-72a6 6 0 0 1 8.5-8.5L122 201.5V40a6 6 0 0 1 12 0v161.5l61.8-61.7a6 6 0 0 1 8.5 8.5Z" /></svg>
);
const Pause = () => (
  <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M216 48v160a16 16 0 0 1-16 16h-40a16 16 0 0 1-16-16V48a16 16 0 0 1 16-16h40a16 16 0 0 1 16 16ZM96 32H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16Z" /></svg>
);
const Play = () => (
  <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M240 128a15.7 15.7 0 0 1-7.6 13.5L88.3 229.6a16 16 0 0 1-16.2.3A15.9 15.9 0 0 1 64 216V40a15.9 15.9 0 0 1 8.1-13.9 16 16 0 0 1 16.2.3l144.1 88.1A15.7 15.7 0 0 1 240 128Z" /></svg>
);
const Caret = ({ dir }: { dir: "l" | "r" | "d" }) => (
  <svg className={`k-caret k-caret--${dir}`} viewBox="0 0 256 256" aria-hidden="true"><path d="M165.7 202.3a8 8 0 0 1-11.3 11.3l-80-80a8 8 0 0 1 0-11.3l80-80a8 8 0 0 1 11.3 11.3L91.3 128Z" /></svg>
);
const List = () => (
  <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M224 128a8 8 0 0 1-8 8H40a8 8 0 0 1 0-16h176a8 8 0 0 1 8 8ZM40 72h176a8 8 0 0 0 0-16H40a8 8 0 0 0 0 16Zm176 112H40a8 8 0 0 0 0 16h176a8 8 0 0 0 0-16Z" /></svg>
);
const X = () => (
  <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M205.7 194.3a8 8 0 0 1-11.3 11.3L128 139.3l-66.3 66.4a8 8 0 0 1-11.4-11.4l66.4-66.3-66.4-66.3a8 8 0 0 1 11.4-11.4l66.3 66.4 66.3-66.4a8 8 0 0 1 11.4 11.4L139.3 128Z" /></svg>
);

/* ---------- logo (original mark: a low sun over still water, drawn in lines) ---------- */
function Mark() {
  const lines = [];
  for (let y = 12; y <= 88; y += 6) {
    const water = y > 52;
    lines.push(<line key={y} x1="0" x2="100" y1={y} y2={y} strokeDasharray={water ? `${8 + ((y * 7) % 13)} ${3 + ((y * 3) % 5)}` : undefined} />);
  }
  return (
    <svg className="k-mark" viewBox="0 0 100 100" aria-hidden="true">
      <defs><clipPath id="k-sun"><circle cx="50" cy="50" r="45" /></clipPath></defs>
      <circle cx="50" cy="50" r="48" fill="none" strokeWidth="1.2" />
      <g clipPath="url(#k-sun)" strokeWidth="1.5">{lines}</g>
    </svg>
  );
}
function Lettering() {
  return <span className="k-lettering">{BRAND.toUpperCase()}</span>;
}

/* ---------- desktop navigation with hover popups ---------- */
function DesktopNav({ id }: { id: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const timer = useRef<number>(0);
  const show = (i: number | null) => { clearTimeout(timer.current); setOpen(i); };
  const hide = () => { clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(null), 120); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); clearTimeout(timer.current); };
  }, []);
  return (
    <nav className="k-nav" aria-label="Main">
      <ul className="k-nav-list">
        {NAV.map((item, i) => (
          <li key={item.label} className="k-nav-item" onMouseEnter={() => item.children && show(i)} onMouseLeave={() => item.children && hide()}>
            {item.children ? (
              <>
                <button type="button" className="k-trigger" aria-expanded={open === i} aria-controls={`${id}-pop-${i}`} data-open={open === i || undefined}
                  onClick={() => (open === i ? setOpen(null) : show(i))} onFocus={() => show(i)}>
                  {item.label}
                </button>
                <div className="k-pop" id={`${id}-pop-${i}`} data-open={open === i || undefined} onMouseEnter={() => show(i)} onMouseLeave={hide}>
                  <span className="k-pop-arrow" aria-hidden="true" />
                  <ul>
                    {item.children.map((c) => (
                      <li key={c.label}><a href={c.href} tabIndex={open === i ? 0 : -1} onClick={() => setOpen(null)} onBlur={(e) => { if (!e.currentTarget.closest(".k-nav-item")?.contains(e.relatedTarget as Node)) setOpen(null); }}>{c.label}</a></li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <a className="k-trigger" href={item.href}>{item.label}</a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ---------- mobile sheet ---------- */
function MobileItem({ item, close }: { item: NavItem; close: () => void }) {
  const [open, setOpen] = useState(true);
  const sub = item.children?.filter((c) => c.label !== "View all");
  if (item.href === "#" && sub) {
    return (
      <li>
        <button type="button" className="k-sheet-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          {item.label} <Caret dir="d" />
        </button>
        <ul className="k-sheet-sub" hidden={!open}>
          {sub.map((c) => <li key={c.label}><a href={c.href} onClick={close}><span aria-hidden="true">- </span>{c.label}</a></li>)}
        </ul>
      </li>
    );
  }
  return (
    <li>
      <a href={item.href} onClick={close}>{item.label}</a>
      {sub && (
        <ul className="k-sheet-sub">
          {sub.map((c) => <li key={c.label}><a href={c.href} onClick={close}><span aria-hidden="true">- </span>{c.label}</a></li>)}
        </ul>
      )}
    </li>
  );
}

/* ---------- reviews carousel (loops through clones, slides .6s) ---------- */
function Reviews() {
  const n = REVIEWS.length;
  const [pos, setPos] = useState(1); // index in the cloned track: 0 = clone of last, n + 1 = clone of first
  const [anim, setAnim] = useState(true);
  const busy = useRef(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const go = useCallback((p: number) => { if (busy.current) return; busy.current = true; setAnim(true); setPos(p); }, []);
  const onEnd = () => {
    busy.current = false;
    if (pos === 0) { setAnim(false); setPos(n); }
    else if (pos === n + 1) { setAnim(false); setPos(1); }
  };
  useEffect(() => { if (!anim) { const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true))); return () => cancelAnimationFrame(r); } }, [anim]);
  useEffect(() => { // reduced motion: no transitionend, release immediately
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const t = setTimeout(onEnd, 20); return () => clearTimeout(t); }
  });
  const active = ((pos - 1 + n) % n);
  const slides = [REVIEWS[n - 1], ...REVIEWS, REVIEWS[0]];
  return (
    <div className="k-rev" aria-roledescription="carousel" aria-label="Client notes (sample)"
      onKeyDown={(e) => { if (e.key === "ArrowLeft") go(pos - 1); if (e.key === "ArrowRight") go(pos + 1); }}
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => { const t = touch.current; if (!t) return; const dx = e.changedTouches[0].clientX - t.x; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - t.y)) go(pos + (dx < 0 ? 1 : -1)); touch.current = null; }}>
      <div className="k-rev-view">
        <div className="k-rev-track" data-anim={anim || undefined} style={{ transform: `translate3d(${-pos * 100}%,0,0)` }} onTransitionEnd={(e) => { if (e.target === e.currentTarget) onEnd(); }}>
          {slides.map((r, i) => (
            <div key={i} className="k-rev-slide" role="group" aria-roledescription="slide" aria-label={`${((i - 1 + n) % n) + 1} of ${n}`} aria-hidden={i !== pos}>
              <div className="k-rev-in">
                <p className="k-rev-tag">Sample review</p>
                <h3>{r.title}</h3>
                <p className="k-rev-body">{r.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="k-rev-arrow k-rev-arrow--prev" aria-label="Previous note" onClick={() => go(pos - 1)}><Caret dir="l" /></button>
      <button type="button" className="k-rev-arrow k-rev-arrow--next" aria-label="Next note" onClick={() => go(pos + 1)}><Caret dir="r" /></button>
      <div className="k-rev-dots">
        {REVIEWS.map((_, i) => (
          <button key={i} type="button" aria-label={`Go to note ${i + 1} of ${n}`} aria-current={i === active || undefined} onClick={() => go(i + 1)}><span /></button>
        ))}
      </div>
      <p className="k-sr" aria-live="polite">Note {active + 1} of {n}</p>
    </div>
  );
}

/* ---------- film made of stills ---------- */
function Film() {
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    if (state !== "playing") return;
    const t = setInterval(() => setFrame((f) => (f + 1) % FILM.frames.length), 6000);
    return () => clearInterval(t);
  }, [state]);
  return (
    <div className="k-film" data-state={state}>
      {FILM.frames.map((src, i) => (
        <img key={src} src={src} alt="" className="k-film-frame" data-on={i === frame || undefined} loading="lazy" />
      ))}
      <span className="k-film-veil" aria-hidden="true" />
      {state === "idle" ? (
        <button type="button" className="k-film-play" onClick={() => setState("playing")}>
          <span className="k-film-btn"><Play /></span>
          <span>{FILM.play}</span>
          <small>{FILM.label}</small>
        </button>
      ) : (
        <button type="button" className="k-round" aria-label={state === "playing" ? "Pause film" : "Play film"} onClick={() => setState(state === "playing" ? "paused" : "playing")}>
          {state === "playing" ? <Pause /> : <Play />}
        </button>
      )}
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const [pressPaused, setPressPaused] = useState(false);
  const [promo, setPromo] = useState(false);
  const [sent, setSent] = useState(false);
  const burger = useRef<HTMLButtonElement | null>(null);

  // reduced motion means "paused" for the hero and the press strip, like the reference
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setHeroPaused(true); setPressPaused(true); }
  }, []);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const kills: (() => void)[] = [];
    document.documentElement.classList.add("kelo-html");
    kills.push(() => document.documentElement.classList.remove("kelo-html"));

    // Hero gains 20px gutters over the first 300px of scroll
    kills.push(insetHero(q(".k-hero-wrap"), { max: 20, divisor: 15 }));

    // Split-section parallax: speed 15 (intro secondary -15)
    kills.push(overscanParallax([...el.querySelectorAll<HTMLElement>("[data-par]")].map((layer) => ({ layer, speed: Number(layer.dataset.par) }))));

    // Image link panels rise into place
    kills.push(risePanels(q(".k-links"), { lead: [0, 25, 0] }));

    // Compact header: shown once the top header is 300px above the viewport
    const io = new IntersectionObserver(([e]) => setCompact(!e.isIntersecting), { rootMargin: "300px 0px 0px 0px" });
    io.observe(q(".k-top"));
    kills.push(() => io.disconnect());
    const setNav = () => el.style.setProperty("--nav-h", `${q(".k-fixed").offsetHeight}px`);
    setNav(); addEventListener("resize", setNav);
    kills.push(() => removeEventListener("resize", setNav));

    // Promotion pop-up after 15 s, at most twice a week (?promo=0 turns it off)
    let pt = 0;
    const params = new URLSearchParams(location.search);
    if (params.get("promo") !== "0") {
      const read = () => { try { const v = JSON.parse(localStorage.getItem("kelo-promo") || "null"); return v && v.until > Date.now() ? v.n as number : 0; } catch { return 0; } };
      if (read() < 2) {
        pt = window.setTimeout(() => {
          const n = read();
          if (n >= 2 || document.querySelector(".kelo [data-sheet-open]") || document.activeElement?.matches("input, textarea, select")) return;
          try { localStorage.setItem("kelo-promo", JSON.stringify({ n: n + 1, until: Date.now() + 7 * 864e5 })); } catch {}
          setPromo(true);
        }, Number(params.get("promo")) > 0 ? Number(params.get("promo")) : 15000);
      }
    }
    kills.push(() => clearTimeout(pt));
    return () => kills.forEach((k) => k());
  }, []);

  // Press strip auto scroll (2px per frame = 120px/s), pauses on hover and with the button
  useEffect(() => {
    if (pressPaused) return;
    const track = root.current!.querySelector<HTMLElement>(".k-press-track")!;
    return dragMarquee(track, { speed: 120, pauseOnHover: true, drag: true, onlyInView: true });
  }, [pressPaused]);

  // Sheet / dialog: Escape, scroll lock, focus return
  useEffect(() => {
    if (!sheet && !promo) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setSheet(false); setPromo(false); } };
    addEventListener("keydown", k);
    document.documentElement.classList.add("kelo-lock");
    const focusTarget = root.current!.querySelector<HTMLElement>(sheet ? ".k-sheet-close" : ".k-promo-close");
    setTimeout(() => focusTarget?.focus(), 50);
    return () => { removeEventListener("keydown", k); document.documentElement.classList.remove("kelo-lock"); };
  }, [sheet, promo]);
  const closeSheet = () => { setSheet(false); burger.current?.focus(); };

  const header = (variant: "top" | "fixed") => (
    <div className="k-bar">
      <a className="k-logo" href="#top" aria-label={`${BRAND} home`}>
        {variant === "top" && <span className="k-logo-full"><Mark /><Lettering /></span>}
        <span className={variant === "top" ? "k-logo-compact" : ""}><Lettering /></span>
      </a>
      <DesktopNav id={variant} />
      <button type="button" className="k-burger" aria-label="Open navigation" aria-expanded={sheet}
        onClick={(e) => { burger.current = e.currentTarget; setSheet(true); }}>
        <List />
      </button>
    </div>
  );

  return (
    <div className="kelo" ref={root} id="top">
      <a className="k-skip" href="#k-main">Skip to main content</a>

      <header className="k-top" data-transparent="" aria-hidden={compact || undefined} inert={compact || undefined}>
        <div className="k-util">
          {UTILITY.map((u) => <a key={u.label} href={u.href}>{u.label}<ArrowUpRight /></a>)}
        </div>
        {header("top")}
      </header>
      <div className="k-fixed" data-visible={compact || undefined} aria-hidden={!compact || undefined} inert={!compact || undefined}>
        {header("fixed")}
      </div>

      <main id="k-main" className="k-main">
        {/* Hero */}
        <div className="k-hero-wrap">
          <section className="k-hero" data-paused={heroPaused || undefined} aria-label="Introduction">
            <div className="k-hero-media"><img src={HERO.image} alt="" /></div>
            <span className="k-hero-veil" aria-hidden="true" />
            <h1>{HERO.title}</h1>
            <div className="k-hint"><span>{HERO.hint}</span><ArrowDown /></div>
            <button type="button" className="k-round k-hero-btn" aria-label={heroPaused ? "Play background motion" : "Pause background motion"} onClick={() => setHeroPaused(!heroPaused)}>
              {heroPaused ? <Play /> : <Pause />}
            </button>
          </section>
        </div>

        {/* Press strip */}
        <div className="k-press">
          <div className="k-press-view" aria-label="Featured in (sample publication names)" role="region">
            <div className="k-press-track">
              {PRESS.map((p) => <span key={p.name} className="k-press-item"><span className={`k-press-name k-press--${p.style}`}>{p.name}</span></span>)}
            </div>
          </div>
          <button type="button" className="k-press-btn" aria-label={pressPaused ? "Play press strip" : "Pause press strip"} onClick={() => setPressPaused(!pressPaused)}>
            {pressPaused ? <Play /> : <Pause />}
          </button>
        </div>

        {/* Intro: image, text, detail */}
        <section className="k-split k-split--intro" id="story" aria-labelledby="k-intro-h">
          <div className="k-media k-media--intro"><div data-par="15"><img src={INTRO.image} alt={INTRO.imageAlt} /></div></div>
          <div className="k-content">
            <div className="k-content-in">
              <div className="k-heading"><h2 id="k-intro-h">{INTRO.heading}</h2><span className="k-divider" aria-hidden="true" /></div>
              <div className="k-prose">{INTRO.body.map((p) => <p key={p.slice(0, 10)}>{p}</p>)}</div>
              <div className="k-cta"><a className="k-link" href={INTRO.link.href}>{INTRO.link.label}</a></div>
            </div>
          </div>
          <div className="k-media k-media--detail"><div data-par="-15"><img src={INTRO.detail} alt={INTRO.detailAlt} /></div></div>
        </section>

        {/* Split sections */}
        {SPLITS.map((s) => (
          <section key={s.id} className="k-split k-split--ratio" id={s.id} aria-labelledby={`k-${s.id}-h`}>
            <div className="k-media k-media--wide">
              <div data-par="15"><a href={`#${s.id}`} tabIndex={-1} aria-hidden="true" className="k-media-link"><img src={s.image} alt={s.alt} loading="lazy" /></a></div>
            </div>
            <div className="k-content">
              <div className="k-content-in">
                <div className="k-heading">
                  <h2 id={`k-${s.id}-h`}>{s.heading}</h2>
                  <span className="k-divider" aria-hidden="true" />
                  <h3>{s.sub}</h3>
                </div>
                <div className="k-prose"><p>{s.body}</p></div>
                <div className="k-cta"><a className="k-link" href={`#${s.id}`}>{s.link}</a></div>
              </div>
            </div>
          </section>
        ))}

        {/* Reviews + film */}
        <section className="k-reviews" id="reviews" aria-labelledby="k-rev-h">
          <div className="k-reviews-text">
            <div className="k-heading"><h2 id="k-rev-h">{REVIEWS_HEADING}</h2><span className="k-divider" aria-hidden="true" /></div>
            <Reviews />
          </div>
          <div className="k-reviews-media"><Film /></div>
        </section>

        {/* Image links */}
        <div className="k-links" id="contact">
          {LINKS.map((l) => (
            <a key={l.title} className="k-imglink" href={l.href}>
              <span className="k-imglink-img"><img src={l.image} alt="" loading="lazy" /></span>
              <span className="k-imglink-border" aria-hidden="true" />
              <span className="k-imglink-title"><h2>{l.title}</h2></span>
            </a>
          ))}
        </div>
      </main>

      <footer className="k-footer">
        <div className="k-foot-grid">
          <div className="k-news">
            <h2>{FOOTER.newsletter}</h2>
            {sent ? <p className="k-news-thanks" role="status">{FOOTER.thanks}</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <div className="k-news-row">
                  <label className="k-sr" htmlFor="k-email">Email</label>
                  <input id="k-email" type="email" required placeholder="Email" autoComplete="email" />
                  <button type="submit" className="k-btn">{FOOTER.subscribe}</button>
                </div>
                <label className="k-check">
                  <input type="checkbox" required />
                  <span className="k-check-box" aria-hidden="true" />
                  <span>{FOOTER.consent} <a href="#top">{FOOTER.consentLink}</a>*</span>
                </label>
              </form>
            )}
          </div>
          {FOOTER.cols.map((c) => (
            <div key={c.title} className="k-foot-col">
              <h2>{c.title}</h2>
              <span className="k-divider k-foot-div" aria-hidden="true" />
              <ul>{c.links.map((l) => <li key={l}><a href="#top">{l}{c.title !== "Explore" && <ArrowUpRight />}</a></li>)}</ul>
            </div>
          ))}
          <p className="k-footnote">{FOOTNOTE}</p>
        </div>
        <div className="k-foot-bottom">
          <span>{FOOTER.copyright}</span>
          <span className="k-foot-legal">{FOOTER.legal.map((l) => <a key={l} href="#top">{l}</a>)}</span>
          <p className="k-foot-access">{FOOTER.access} <a href="#top">{FOOTER.accessMail}</a> {FOOTER.accessEnd}</p>
        </div>
      </footer>

      {/* Mobile navigation sheet */}
      <div className="k-overlay" data-open={sheet || undefined} onClick={closeSheet} aria-hidden="true" />
      <div className="k-sheet" role="dialog" aria-modal="true" aria-label="Main navigation" data-open={sheet || undefined} data-sheet-open={sheet || undefined} inert={!sheet || undefined}>
        <a className="k-sheet-logo" href="#top" onClick={closeSheet} aria-label={`${BRAND} home`}><Lettering /></a>
        <button type="button" className="k-sheet-close" aria-label="Close navigation" onClick={closeSheet}><X /></button>
        <nav aria-label="Mobile">
          <ul className="k-sheet-list">{NAV.map((item) => <MobileItem key={item.label} item={item} close={closeSheet} />)}</ul>
        </nav>
      </div>

      {/* Promotion */}
      <div className="k-dialog-overlay" data-open={promo || undefined} onClick={() => setPromo(false)} aria-hidden="true" />
      <div className="k-promo" role="dialog" aria-modal="true" aria-label={PROMO.label} data-open={promo || undefined} inert={!promo || undefined}>
        <a className="k-promo-card" href="#living" onClick={() => setPromo(false)}>
          <img src={PROMO.image} alt="" />
          <span className="k-promo-shade" aria-hidden="true" />
          <span className="k-promo-kicker">{PROMO.kicker}</span>
          <span className="k-promo-title">{PROMO.title}</span>
          <span className="k-promo-cta">{PROMO.cta}</span>
          <span className="k-promo-note">{PROMO.note}</span>
        </a>
        <button type="button" className="k-promo-close" aria-label="Close" onClick={() => setPromo(false)}><X /></button>
      </div>
    </div>
  );
}
