"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { NAV, INTRO, STORY, REVIEWS, BOOKED, WEEK_PRICE, TODAY, ADDRESS } from "./content";
import { HouseMark, Arrow, Heart, WildFlowers } from "./art";
import { RollLabel, charRollCss } from "@/lib/patterns/char-roll-label";
import { CloudEdge } from "@/lib/patterns/cloud-edge";
import { gooTrail } from "@/lib/patterns/goo-trail";
import { pileSlider } from "@/lib/patterns/pile-slider";
import { stayCalendar, dateOf } from "@/lib/patterns/stay-calendar";

gsap.registerPlugin(ScrollTrigger);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
const long = (iso: string) => { const d = dateOf(iso); return `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };

function Btn({ label, href, onClick, kind = "", className = "" }: { label: string; href?: string; onClick?: React.MouseEventHandler; kind?: string; className?: string }) {
  const inner = (
    <>
      <span className="gr-btn-text"><RollLabel text={label} step={0} /></span>
      <span className="gr-btn-icon"><Arrow /></span>
    </>
  );
  return href ? (
    <a className={`gr-btn ${kind} ${className}`} href={href} onClick={onClick}>{inner}</a>
  ) : (
    <button type="button" className={`gr-btn ${kind} ${className}`} onClick={onClick}>{inner}</button>
  );
}

function Booking() {
  const cal = useMemo(() => stayCalendar({ booked: BOOKED, today: TODAY, changeover: 5 }), []);
  const [view, setView] = useState({ y: 2026, m: 11 });
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const tabs = useRef<(HTMLDivElement | null)[]>([]);
  const ind = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", email: "", guests: "4" });
  useEffect(() => {
    const place = () => {
      const t = tabs.current[step];
      if (t && ind.current) { ind.current.style.width = `${t.offsetWidth}px`; ind.current.style.transform = `translateX(${t.offsetLeft}px)`; }
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [step]);
  const months = [view, view.m === 11 ? { y: view.y + 1, m: 0 } : { y: view.y, m: view.m + 1 }];
  const shift = (k: number) => setView((v) => { const m = v.m + k; return { y: v.y + Math.floor(m / 12), m: ((m % 12) + 12) % 12 }; });
  const pick = (iso: string, pickable: boolean) => {
    if (!pickable) return;
    if (!start || end) { setStart(iso); setEnd(null); return; }
    if (cal.canPick(start, iso)) setEnd(iso); else { setStart(iso); setEnd(null); }
  };
  const nights = start && end ? cal.nights(start, end) : 0;
  const weeks = nights / 7;
  return (
    <form className="gr-book-grid" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
      <div className="gr-block gr-block--light">
        <div className="gr-toggle">
          <div ref={ind} className="gr-toggle-ind" />
          {["Choose dates", "Your details", "Confirmation"].map((t, i) => (
            <div key={t} ref={(el) => { tabs.current[i] = el; }} className={`gr-toggle-item${step === i ? " is-active" : ""}`} onClick={() => (i === 0 || (i === 1 && end)) && setStep(i)}>{t}</div>
          ))}
        </div>
        {step === 0 && (
          <>
            <div className="gr-cal">
              <div className="gr-cal-top">
                <button type="button" className="gr-cal-arrow gr-fill" aria-label="Previous month" onClick={() => shift(-1)}><Arrow left /></button>
                {months.map((mm, i) => <div key={i} className={`gr-cal-title${i ? " gr-cal-second" : ""}`}>{MONTHS[mm.m]} {mm.y}</div>)}
                <button type="button" className="gr-cal-arrow gr-fill" aria-label="Next month" onClick={() => shift(1)}><Arrow /></button>
              </div>
              <div className="gr-cal-months">
                {months.map((mm, k) => (
                  <div key={`${mm.y}-${mm.m}`} className={`gr-cal-month${k ? " gr-cal-second" : ""}`}>
                    <div className="gr-cal-week">{WEEKDAYS.map((w) => <div key={w} className="gr-cal-wd">{w}</div>)}</div>
                    <div className="gr-cal-days" onMouseLeave={() => setHover(null)}>
                      {cal.month(mm.y, mm.m, { start, end, hover }).map((d) => {
                        const s = d.states;
                        const cls = ["gr-day", d.empty && "is-empty", s.has("change") && "is-friday", (s.has("past") || s.has("booked")) && "is-blocked",
                          s.has("arrival-blocked") && !s.has("past") && "is-arr-blocked", s.has("departure-blocked") && !s.has("past") && "is-dep-blocked",
                          s.has("pickable") && "is-pick", s.has("start") && "is-start", s.has("end") && "is-end", s.has("range") && "is-range"].filter(Boolean).join(" ");
                        return (
                          <span key={d.iso} className={cls} onMouseEnter={() => !d.empty && setHover(d.iso)} onClick={() => !d.empty && pick(d.iso, s.has("pickable"))}>
                            <span>{d.empty ? "" : d.day}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="gr-cal-note">Stays run Friday to Friday (underlined). Availability is a sample.</p>
            <div className="gr-form-controls">
              <span />
              <button type="button" className="gr-link" disabled={!end} onClick={() => end && setStep(1)}>Next step <Arrow /></button>
            </div>
          </>
        )}
        {step === 1 && (
          <div className="gr-form">
            <label className="gr-field">Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
            <label className="gr-field">Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
            <label className="gr-field">Guests<select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}>{[1, 2, 3, 4, 5, 6, 7, 8].map((g) => <option key={g}>{g}</option>)}</select></label>
            <label className="gr-field gr-field--wide">Message<textarea placeholder="Anything we should know?" /></label>
            <div className="gr-form-controls">
              <button type="button" className="gr-link gr-link--back" onClick={() => setStep(0)}><Arrow left /> Back</button>
              <button type="submit" className="gr-link">Send request <Arrow /></button>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="gr-done">
            <h4>Thank you{form.name ? `, ${form.name.split(" ")[0]}` : ""}!</h4>
            <p>This is a design replica, so your request was not sent anywhere and nothing is booked.</p>
            <button type="button" className="gr-link" onClick={() => { setStep(0); setStart(null); setEnd(null); }}>Start again <Arrow /></button>
          </div>
        )}
      </div>
      <div className="gr-block gr-summary">
        <h4>Your selection</h4>
        {start && end ? (
          <div className="gr-summary-rows">
            <div><span>Arrival</span><strong>{long(start)}</strong></div>
            <div><span>Departure</span><strong>{long(end)}</strong></div>
            <div><span>Nights</span><strong>{nights}</strong></div>
            <div><span>Sample price</span><strong>&euro; {(weeks * WEEK_PRICE).toLocaleString("en-GB")}</strong></div>
          </div>
        ) : (
          <p>{start ? `Arrival ${long(start)}. Now choose your departure Friday.` : "Choose your dates in the calendar"}</p>
        )}
      </div>
    </form>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState({ logo: false, intro: false, hero: false });
  const [rev, setRev] = useState(0);
  const pile = useRef<ReturnType<typeof pileSlider> | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const kills: (() => void)[] = [];

    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis();
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onScroll = () => {
      const y = scrollY;
      setScrolled({ logo: y > 50, intro: y > 100, hero: y >= innerHeight * 1.2 });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    const ctx = gsap.context(() => {
      if (RM) return;
      // the welcome text pins under the header and fades out over a third of a screen while the photos pass it
      const text = R.querySelector<HTMLElement>(".gr-text")!;
      gsap.to(text, { opacity: 0, ease: "none", scrollTrigger: { trigger: text, start: "top top", end: () => `+=${innerHeight / 3}`, scrub: true, pin: true, pinSpacing: false } });
      R.querySelectorAll<HTMLElement>(".gr-parallax").forEach((el) => {
        const y = el.classList.contains("is-extra") ? -75 : el.classList.contains("gr-preview-item") ? -25 : 15;
        gsap.to(el, { yPercent: y, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    kills.push(() => ctx.revert());

    const track = R.querySelector<HTMLElement>(".gr-pile")!;
    pile.current = pileSlider(track, [...track.querySelectorAll<HTMLElement>(".gr-review")], { gap: 20, perView: () => (innerWidth < 768 ? 1 : 2), onChange: setRev });
    kills.push(() => pile.current?.kill());

    if (FINE && !RM) {
      kills.push(gooTrail(R.querySelector<HTMLElement>(".gr-cursor")!, {
        grow: ".gr a, .gr .gr-btn, .gr .gr-link, .gr .gr-logo, .gr .gr-footer a",
        fill: ".gr .gr-fill",
        themes: [[".gr .gr-mint", "mint"], [".gr .gr-footer", "footer"]],
      }));
    }
    const refresh = () => ScrollTrigger.refresh();
    addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    kills.push(() => removeEventListener("load", refresh));

    return () => {
      kills.forEach((k) => k());
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (menu) lenisRef.current?.stop(); else lenisRef.current?.start();
  }, [menu]);

  const jump = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    const el = document.querySelector<HTMLElement>(href);
    if (!el) return;
    const y = el.getBoundingClientRect().top + scrollY - 60;
    if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1.4 }); else scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div ref={root} className="gr">
      <style>{charRollCss(".gr-btn:hover", { cls: "cr-label" })}</style>
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
        <defs>
          <filter id="gr-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 35 -15" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
          <clipPath id="gr-blob-a" clipPathUnits="objectBoundingBox"><path d="M.52.02C.7-.01.86.1.93.25c.08.17.09.33.03.47C.9.86.78.97.6.99.43 1.01.3.94.17.84.04.74-.02.58.02.42.06.25.3.06.52.02z" /></clipPath>
          <clipPath id="gr-blob-b" clipPathUnits="objectBoundingBox"><path d="M.33.05C.46-.01.62.04.71.12.79.19.92.17.97.3c.06.15-.02.27 0 .4.03.16-.08.27-.23.29C.61 1.01.52.93.38.96.22.99.07.92.03.76-.01.6.07.52.06.38.05.22.17.12.33.05z" /></clipPath>
          <clipPath id="gr-blob-c" clipPathUnits="objectBoundingBox"><path d="M.45.03C.6.06.66.0.78.05c.14.06.2.2.21.34.01.13-.05.2-.03.32.02.13-.04.24-.16.28C.67 1.03.57.95.45.98.32 1.01.18.98.09.87 0 .76.03.63.05.52.07.4-.02.29.04.18.11.05.3 0 .45.03z" /></clipPath>
        </defs>
      </svg>
      <div className="gr-cursor" aria-hidden="true"><div className="cursor-fill" /><img className="cursor-projection" alt="" /></div>

      <a href="#gr-top" onClick={jump("#gr-top")} className={`gr-logo${scrolled.logo ? " is-scrolled" : ""}`} aria-label="Les Garances, back to the top">
        <HouseMark className="gr-logo-mark" />
        <span className="gr-logo-word">Les Garances</span>
      </a>
      <p className={`gr-intro${scrolled.intro ? " is-scrolled" : ""}`}>{INTRO}</p>
      <div className="gr-menu">
        <Btn label="Book" href="#gr-book" onClick={jump("#gr-book")} className="gr-menu-btn gr-menu-book" />
        <button type="button" className={`gr-btn gr-menu-btn gr-menu-open${menu ? " is-active" : ""}`} onClick={() => setMenu(!menu)} aria-expanded={menu}>
          <span className="gr-btn-text gr-hide-s"><RollLabel text={menu ? "Close" : "Menu"} step={0} /></span>
          <span className="gr-btn-icon gr-burger"><span /><span /><span /></span>
        </button>
      </div>
      <div className={`gr-panel${menu ? " is-active" : ""}`}>
        <div>
          {NAV.map((n) => <a key={n.href} className="gr-panel-item" href={n.href} onClick={jump(n.href)}>{n.label}</a>)}
        </div>
        <div className="gr-panel-bottom">
          <div><h6>Address</h6><p>{ADDRESS.map((a) => <span key={a}>{a}<br /></span>)}</p></div>
          <div><h6>Socials</h6><p><a href="#gr-top" onClick={(e) => e.preventDefault()}>Instagram (sample)</a></p></div>
        </div>
      </div>
      <div className={`gr-panel-veil${menu ? " is-active" : ""}`} onClick={() => setMenu(false)} />

      <main id="gr-top">
        <section className={`gr-hero${scrolled.hero ? " is-scrolled" : ""}`}>
          <div className="gr-container">
            <div className="gr-hero-frame">
              <div className="gr-hero-inner">
                <img className="gr-hero-img" src="/garance/house.jpg" alt="A stone farmhouse with roses, ivy and grey shutters in summer light" />
              </div>
            </div>
          </div>
        </section>

        <section className="gr-section gr-colored gr-blue gr-neg" id="gr-about">
          <CloudEdge fill="#b4cdf0" seed={4} bumps={5} dome={0.75} className="gr-edge-top" />
          <div className="gr-container gr-center">
            <span className="gr-tag">The Verhagen family (sample hosts)</span>
            <h2 className="gr-h2-icon">We fell in love <br className="gr-hide-s" />with the Lot valley<Heart className="gr-heart" /></h2>
            <div className="gr-personal"><img className="gr-parallax" src="/garance/owners.jpg" alt="A smiling couple outdoors at golden hour (stock photo standing in for the sample hosts)" /></div>
          </div>
          <CloudEdge fill="#fdf8f5" seed={9} bumps={8} dome={0.3} edge="bottom" className="gr-edge-bottom" />
        </section>

        <section className="gr-text">
          <div className="gr-container gr-center">
            <p className="gr-large">{STORY[0]}<br /><br />{STORY[1]}</p>
            <Btn label="All information" href="#gr-photos" onClick={jump("#gr-photos")} />
          </div>
        </section>

        <section className="gr-section gr-full gr-nopointer" id="gr-photos">
          <div className="gr-preview">
            <a href="#gr-photos" className="gr-preview-item gr-parallax"><img src="/garance/pool-umbrella.jpg" alt="Sun loungers and a blue umbrella beside the pool" style={{ clipPath: "url(#gr-blob-a)" }} /></a>
            <a href="#gr-photos" className="gr-preview-item gr-parallax is-extra"><img src="/garance/aerial.jpg" alt="The house, pool and garden seen from above" style={{ clipPath: "url(#gr-blob-b)" }} /></a>
            <a href="#gr-photos" className="gr-preview-item gr-parallax"><img src="/garance/pool-view.jpg" alt="The pool with a view over the trees" style={{ clipPath: "url(#gr-blob-c)" }} /></a>
          </div>
        </section>

        <section className="gr-section gr-colored gr-mint gr-noafter gr-reviews" id="gr-reviews">
          <CloudEdge fill="#add5c0" seed={12} bumps={6} dome={0.7} className="gr-edge-top" />
          <div className="gr-container">
            <div className="gr-center gr-full-w">
              <span className="gr-tag">Sample reviews</span>
              <h2>What our guests<br />thought</h2>
            </div>
            <div className="gr-rv">
              <div className="gr-rv-controls">
                <div className="gr-rv-arrows">
                  <button type="button" className="gr-rv-arrow gr-fill" aria-label="Previous review" onClick={() => pile.current?.prev()}><Arrow left /></button>
                  <button type="button" className="gr-rv-arrow gr-fill" aria-label="Next review" onClick={() => pile.current?.next()}><Arrow /></button>
                </div>
                <span className="gr-rv-count">{rev + 1} / {REVIEWS.length}</span>
              </div>
              <div className="gr-pile">
                {REVIEWS.map((r, i) => (
                  <div key={i} className="gr-review">
                    <div className="gr-review-card">
                      <span className="gr-review-text">{r.text}</span>
                      <div className="gr-review-bottom">
                        <div className="gr-review-author">{r.name}<br /><span>{r.when}</span></div>
                        <div className="gr-review-grade">{r.grade}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="gr-rv-note">Sample reviews written for this design replica, not real guests.</p>
          </div>
        </section>

        <section className="gr-section gr-colored gr-mint gr-book" id="gr-book">
          <div className="gr-container">
            <div className="gr-center gr-full-w">
              <span className="gr-tag">Interested?</span>
              <h2>Book your<br />holiday here</h2>
            </div>
            <Booking />
          </div>
        </section>
      </main>

      <footer className="gr-footer">
        <CloudEdge fill="#b43f32" seed={21} bumps={3} dome={0.9} className="gr-edge-top" />
        <div className="gr-footer-menu">
          <WildFlowers className="gr-footer-flowers gr-parallax" />
          <div className="gr-footer-word">LES GARANCES</div>
          <nav className="gr-footer-nav">{NAV.map((n) => <a key={n.href} href={n.href} onClick={jump(n.href)}>{n.label}</a>)}</nav>
          <div className="gr-footer-bottom">
            <span>&copy;2026 Les Garances (fictional)</span>
            <span>Design replica after coquelicots.nl</span>
            <span>Photos: Unsplash</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
