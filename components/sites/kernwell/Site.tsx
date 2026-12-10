"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { skewLabel } from "@/lib/patterns/skew-label";
import { parallaxFrame } from "@/lib/patterns/parallax-frame";
import { cloneHeader } from "@/lib/patterns/clone-header";
import { dropMenu } from "@/lib/patterns/drop-menu";
import { peekCarousel } from "@/lib/patterns/peek-carousel";
import {
  U, F, NAV, BANNERS, FAMILIES, PANGRAMS, IN_USE, ACADEMY, STUDIOS, FOOTER_FAMILIES, FOOTER_COLS, FOOTER_MORE, FOOTER_MICRO, MENU, FOOTNOTE,
  type Badge as BadgeT, type Slide,
} from "./content";
import { GROUNDS, DropGround } from "./Grounds";

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

/* ---------- small pieces ---------- */
const Search = () => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden><circle cx="8.5" cy="5.5" r="5" stroke="currentColor" /><path d="M5.3 8.9L.3 13.4" stroke="currentColor" /></svg>
);
const Bag = () => (
  <svg viewBox="0 0 14 17" fill="none" aria-hidden><rect x=".5" y="4.5" width="13" height="12" rx="1.5" stroke="currentColor" /><path d="M10 4.5C10 2.6 8.7 1 7 1S4 2.6 4 4.5" stroke="currentColor" /></svg>
);
const User = () => (
  <svg viewBox="0 0 14 16" fill="none" aria-hidden><circle cx="7" cy="4" r="3.5" stroke="currentColor" /><path d="M.5 15.5V14a6.5 6.5 0 0113 0v1.5z" stroke="currentColor" /></svg>
);
const Burger = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M2.5 5.5h19M2.5 12h19M2.5 18.5h19" /></svg>
);
const Close = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M6 18L18 6M6 6l12 12" /></svg>
);
const GridIcon = () => (
  <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden><rect y="8" width="7" height="6" rx="1" fill="currentColor" /><rect width="7" height="6" rx="1" fill="currentColor" /><rect x="9" y="8" width="7" height="6" rx="1" fill="currentColor" /><rect x="9" width="7" height="6" rx="1" fill="currentColor" /></svg>
);
const ListIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" /></svg>
);
const Family = () => (
  <svg className="kw-fam" viewBox="0 0 26 28" aria-hidden>
    <path fillRule="evenodd" d="M26 28H6v-3H3v-3H0V0h20v3h3v3h3v22zM7 27h18V7h-2v18H7v2zm15-23h-2v18H4v2h18V4zM19 1H1v20h18V1z" fill="currentColor" />
    <text x="10" y="16" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="currentColor" style={{ fontFamily: "inherit" }}>Aa</text>
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 12 10" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden><path d="M0 5h11M7 1l4 4-4 4" /></svg>
);

function Badge({ b, className = "" }: { b: BadgeT; className?: string }) {
  if (!b) return null;
  return <span className={`kw-badge is-${b.c} ${className}`}>{b.t}</span>;
}
/** button with the skew-up label (the first child span moves) */
function Btn({ children, kind = "grey", href = "#top", className = "", as = "a" }: { children: string; kind?: string; href?: string; className?: string; as?: "a" | "button" }) {
  const cls = `kw-btn is-${kind} ${className}`;
  return as === "button"
    ? <button type="button" className={cls} data-skew><span>{children}</span></button>
    : <a href={href} className={cls} data-skew><span>{children}</span></a>;
}
function SectionHead({ title, more, className = "" }: { title: string; more: string; className?: string }) {
  return (
    <div className={`kw-shead kw-appear ${className}`}>
      <h2 className="kw-h6">{title}</h2>
      <Btn kind="outline" className="is-small">{more}</Btn>
    </div>
  );
}
function Carousel({ slides, label }: { slides: Slide[]; label: string }) {
  return (
    <div className="kw-car" data-carousel aria-roledescription="carousel" aria-label={label}>
      <div className="kw-car-view">
        <div className="kw-car-track">
          {slides.map((s) => (
            <article className="kw-slide" key={s.title} aria-roledescription="slide">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="kw-slide-img"><img src={U(s.img, 1400, 788)} alt={s.alt} loading="lazy" decoding="async" draggable={false} /></div>
              <div className="kw-slide-c">
                <div className="kw-slide-tags">{s.tags.map((t) => <span className="kw-badge is-red" key={t}>{t}</span>)}</div>
                <h3 className="kw-slide-t">{s.title}</h3>
                <Btn kind="white" className="kw-slide-b">Read More</Btn>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="kw-dots" data-dots />
    </div>
  );
}

function Head({ copy = false }: { copy?: boolean }) {
  return (
    <header className={`kw-head${copy ? " kw-head--copy" : ""}`}>
      <div className="kw-wrap kw-head-in">
        <a href="#top" className="kw-logo kw-load" style={{ "--o": 0 } as CSSVars}>
          <span className="kw-logo-d">Kernwell Type Foundry</span><span className="kw-logo-m">Kernwell</span>
        </a>
        <nav className="kw-nav" aria-label={copy ? undefined : "Main"}>
          {NAV.map((n, i) => <a href="#fonts" className="kw-link kw-load" key={n} style={{ "--o": i + 1 } as CSSVars}>{n}</a>)}
        </nav>
        <ul className="kw-icons">
          <li className="kw-load kw-i-search" style={{ "--o": 6 } as CSSVars}><a href="#fonts" className="kw-link" aria-label="Search"><Search /></a></li>
          <li className="kw-load" style={{ "--o": 7 } as CSSVars}><a href="#top" className="kw-link" aria-label="Bag, 0 items"><Bag /></a></li>
          <li className="kw-load" style={{ "--o": 8 } as CSSVars}><a href="#top" className="kw-link" aria-label="Account"><User /></a></li>
          <li className="kw-load" style={{ "--o": 9 } as CSSVars}><button className="kw-burger" aria-label="Open menu" aria-expanded="false" data-open-menu><Burger /></button></li>
        </ul>
      </div>
    </header>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"card" | "list">("card");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const R = root.current;
    if (!R) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];

    /* smooth scroll */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ lerp: 0.12 });
      let raf = 0;
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      kills.push(() => { cancelAnimationFrame(raf); lenis?.destroy(); });
    }

    /* header items fade up in order once the page is ready (.75s ease-out-quint, .1s apart) */
    requestAnimationFrame(() => R.classList.add("is-loaded"));

    /* frosted copy of the header drops in 200px after the real one scrolls away */
    const real = R.querySelector<HTMLElement>(".kw-head:not(.kw-head--copy)")!;
    const copy = R.querySelector<HTMLElement>(".kw-head--copy")!;
    kills.push(cloneHeader(real, copy, { margin: 200 }));

    /* section headers and the view-all bar rise 2rem and fade in as they enter */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    R.querySelectorAll(".kw-appear").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    /* pictures drift inside their rounded frames */
    kills.push(parallaxFrame([...R.querySelectorAll<HTMLElement>("[data-frame]")], { start: -19, end: 4, reduced: RM }));

    /* button labels skew up and come back from below */
    kills.push(skewLabel(R.querySelectorAll<HTMLElement>("[data-skew]"), { reduced: RM }));

    /* drop-down menu panel */
    const menu = dropMenu(R, {
      panel: ".kw-menu", open: "[data-open-menu]", close: ".kw-menu-x", backdrop: ".kw-menu-bg",
      onToggle: (o) => { if (o) lenis?.stop(); else lenis?.start(); },
    });
    kills.push(menu.kill);

    /* fonts-in-use and academy carousels */
    R.querySelectorAll<HTMLElement>("[data-carousel]").forEach((c) => {
      const car = peekCarousel(c.querySelector<HTMLElement>(".kw-car-view")!, c.querySelector<HTMLElement>(".kw-car-track")!, {
        pagination: c.querySelector<HTMLElement>("[data-dots]"), bulletClass: "kw-dot", autoplay: 5000, speed: 1000, reduced: RM,
      });
      kills.push(car.kill);
    });

    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="kernwell" ref={root} id="top">
      <Head />
      <Head copy />

      {/* ---------- drop-down menu ---------- */}
      <div className="kw-menu" aria-hidden="true">
        <div className="kw-menu-bg" />
        <div className="kw-menu-box">
          <div className="kw-menu-clip">
            <div className="kw-wrap kw-menu-in">
              <div className="kw-menu-x-wrap" data-item><button className="kw-menu-x" aria-label="Close menu"><Close /></button></div>
              <div className="kw-menu-grid">
                <div className="kw-menu-title" data-group><p data-item><a href="#top">Kernwell Type Foundry</a></p></div>
                <ul className="kw-menu-main" data-group>{MENU.main.map((m) => <li data-item key={m}><a href="#fonts">{m}</a></li>)}</ul>
                <div className="kw-menu-sub" data-group>
                  <p className="kw-menu-h" data-item><a href="#fonts">Search</a></p>
                  <p className="kw-menu-h" data-item>Support</p>
                  <ul>{MENU.support.map((m) => <li data-item key={m}><a href="#foot">{m}</a></li>)}</ul>
                  <p className="kw-menu-h" data-item>More Kernwell</p>
                  <ul>{MENU.more.map((m) => <li data-item key={m}><a href="#foot">{m}</a></li>)}</ul>
                </div>
                <div className="kw-menu-sub" data-group>
                  <p className="kw-menu-h" data-item><a href="#top">Cart<sup>0</sup></a></p>
                  <p className="kw-menu-h" data-item>Follow us</p>
                  <ul>{MENU.follow.map((m) => <li data-item key={m}><a href="#foot">{m}</a></li>)}</ul>
                </div>
              </div>
              <div className="kw-menu-foot" data-item>
                <Pay />
                <span>Copyright &copy; 2019 &ndash; 2026. Sample foundry.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main>
        {/* ---------- feature cards for new releases ---------- */}
        {BANNERS.map((b, i) => {
          const G = b.ground === "photo" ? null : GROUNDS[b.ground as keyof typeof GROUNDS];
          return (
            <section className={`kw-sec kw-banner-sec${i === 0 ? " is-first" : ""}`} key={b.id}>
              <div className="kw-wrap">
                <div className={`kw-banner${b.big ? " is-big" : ""}`} style={{ "--hs": b.size, "--hsm": b.msize } as CSSVars}>
                  <div className="kw-media">
                    <div className="kw-frame" data-frame>
                      <div className="kw-par">
                        {G ? <G /> : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={U((b as { photo: string }).photo, 1800)} alt="" decoding="async" />
                        )}
                      </div>
                    </div>
                  </div>
                  <a href="#fonts" className="kw-cover" aria-label={`Explore ${b.name}`} />
                  <div className="kw-banner-badge"><Badge b={b.badge} /></div>
                  <div className="kw-banner-box">
                    <h2 className="kw-banner-h" style={{ fontFamily: b.font, fontWeight: b.weight }}>{b.name}</h2>
                    <p className="kw-banner-t">{b.sub}</p>
                    <div className="kw-banner-btns">
                      <Btn kind="grey" href="#fonts">Explore font</Btn>
                      <Btn kind="ghost" href="#fonts">Try for free</Btn>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* ---------- newest fonts: card view / list view ---------- */}
        <section className="kw-sec kw-coll" id="fonts">
          <div className="kw-wrap">
            <div className="kw-coll-head kw-appear">
              <h2 className="kw-h6">Our newest fonts</h2>
              <p className="kw-small kw-coll-stats">Showing 12 of 64 sample fonts</p>
              <div className="kw-tabs kw-small" role="tablist" aria-label="View">
                <button role="tab" aria-selected={view === "card"} className={view === "card" ? "is-on" : ""} onClick={() => setView("card")}><GridIcon />Card view</button>
                <button role="tab" aria-selected={view === "list"} className={view === "list" ? "is-on" : ""} onClick={() => setView("list")}><ListIcon />List view</button>
              </div>
              <div className="kw-coll-all"><Btn kind="outline" className="is-small">View all fonts</Btn></div>
            </div>

            <ul className={`kw-cards${view === "card" ? "" : " is-hidden"}`} role="tabpanel" aria-label="Card view">
              {FAMILIES.map((f, i) => (
                <li className="kw-card" key={f.name}>
                  <a href="#fonts" className="kw-card-in" style={{ "--ff": f.font, "--fw": f.weight } as CSSVars}>
                    <Badge b={f.badge} className="kw-badge-tr" />
                    <div className="kw-card-head">
                      <div>
                        <h3 className="kw-card-t">{f.name}</h3>
                        <p className="kw-card-d">{f.styles}{f.extra && <><br />{f.extra}</>}</p>
                      </div>
                      {f.collection && <Family />}
                    </div>
                    <div className="kw-card-c">
                      <div className="kw-card-def"><span className="kw-aa">Aa</span></div>
                      <div className="kw-card-hov">
                        <p className="kw-card-pg">{PANGRAMS[i % PANGRAMS.length]}</p>
                        <span className="kw-btn is-white is-full kw-card-check"><span>Check it out</span></span>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            <ul className={`kw-rows${view === "list" ? "" : " is-hidden"}`} role="tabpanel" aria-label="List view">
              {FAMILIES.map((f, i) => (
                <li key={f.name}>
                  <a href="#fonts" className="kw-row" style={{ "--ff": f.font, "--fw": f.weight } as CSSVars}>
                    <div className="kw-row-head">
                      <h3 className="kw-row-t"><span>{f.name}</span><Badge b={f.badge} /></h3>
                      <p className="kw-row-d">{f.tag.split("\n").map((l, k) => <span key={k}>{l}<br /></span>)}</p>
                      <p className="kw-row-d">{f.styles}{f.extra && <><br />{f.extra}</>}</p>
                      <div className="kw-row-b"><span className="kw-btn is-outline"><span>Check it out</span></span></div>
                    </div>
                    <div className="kw-row-c">
                      <p className="kw-row-pg">{PANGRAMS[(i + 5) % PANGRAMS.length]}</p>
                      <p className="kw-row-aa">AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPp</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            <div className="kw-viewall kw-appear"><Btn kind="primary" className="is-xl is-full" href="#fonts">View all fonts</Btn></div>
          </div>
        </section>

        {/* ---------- fonts in use ---------- */}
        <section className="kw-sec kw-blog">
          <div className="kw-wrap"><SectionHead title="Our fonts in use" more="View all" /></div>
          <Carousel slides={IN_USE} label="Our fonts in use" />
        </section>

        {/* ---------- about statement ---------- */}
        <section className="kw-sec kw-about-sec">
          <div className="kw-wrap">
            <div className="kw-about">
              <h2>We draw sturdy, characterful,<br /> free to try fonts for designers.</h2>
              <p className="kw-about-t">Every family, every glyph is drawn, spaced and kerned by hand<br /> for the work you do every day.</p>
              <p className="kw-about-hl">Sample pricing: desktop licences from $40.</p>
              <Btn kind="grey">Learn more about us</Btn>
            </div>
          </div>
        </section>

        {/* ---------- studio strip ---------- */}
        <section className="kw-sec kw-mini">
          <div className="kw-wrap"><SectionHead title="Set by these sample studios" more="View All" className="is-tight" /></div>
          <div className="kw-mini-view">
            <div className="kw-mini-track">
              {[0, 1].map((k) => (
                <ul className="kw-mini-list" key={k} aria-hidden={k === 1 ? true : undefined}>
                  {[...STUDIOS, ...STUDIOS].map((s, i) => (
                    <li className="kw-mini-item" key={i}>
                      <span style={{ fontFamily: s.font, fontWeight: s.w, color: s.c, fontSize: `calc(var(--mini-fs) * ${s.s})`, fontStyle: s.it ? "italic" : undefined, letterSpacing: s.ls }}>{s.t}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- microsite ---------- */}
        <section className="kw-sec kw-micro-sec">
          <div className="kw-wrap">
            <div className="kw-banner is-big is-micro" style={{ "--hs": 6.6, "--hsm": 13 } as CSSVars}>
              <div className="kw-media"><div className="kw-frame" data-frame><div className="kw-par"><GROUNDS.micro /></div></div></div>
              <a href="#fonts" className="kw-cover" aria-label="Experience the Morrow microsite" />
              <div className="kw-banner-badge"><span className="kw-badge is-red">Microsite</span></div>
              <div className="kw-banner-box">
                <h2 className="kw-banner-h" style={{ fontFamily: F.morrow, fontWeight: 560 }}>The Morrow Experience</h2>
                <p className="kw-banner-t">Seven weights, one long winter of drawing.</p>
                <div className="kw-banner-btns"><Btn kind="grey">Experience the microsite</Btn></div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- dual promos ---------- */}
        <section className="kw-sec kw-duo-sec">
          <div className="kw-wrap kw-duo">
            <article className="kw-promo is-kit">
              <div className="kw-media"><div className="kw-frame" data-frame><div className="kw-par kw-kit-bg"><span className="kw-kit-glyph" style={{ fontFamily: F.morrow }}>ksk</span></div></div></div>
              <a href="#fonts" className="kw-cover" aria-label="Get the font starter kit" />
              <div className="kw-promo-c">
                <p className="kw-promo-t">Ninety sample typefaces, thirteen hundred styles and forty mockups.<br />The quickest way to stock a new studio.</p>
                <Btn kind="black">Get the kit</Btn>
              </div>
            </article>
            <article className="kw-promo is-spur">
              <div className="kw-media"><div className="kw-frame" data-frame><div className="kw-par">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={U("1518640467707-6811f4a6ab73", 1200)} alt="" loading="lazy" decoding="async" />
                <span className="kw-spur-glyph" style={{ fontFamily: F.brunt }}>Sp</span>
              </div></div></div>
              <a href="#fonts" className="kw-cover" aria-label="Try Spur" />
              <div className="kw-promo-c">
                <p className="kw-promo-t">Restless curves, thorny terminals<br />and spurs, plenty of spurs.</p>
                <Btn kind="black">Try Spur now</Btn>
              </div>
            </article>
          </div>
          <div className="kw-wrap kw-duo">
            <article className="kw-promo is-drop">
              <div className="kw-media"><div className="kw-frame" data-frame><div className="kw-par">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <DropGround />
              </div></div></div>
              <a href="#fonts" className="kw-cover" aria-label="Catch the monthly drop" />
              <div className="kw-promo-c">
                <p className="kw-promo-t">A small drop every month.<br />Short run, then it is gone.</p>
                <Btn kind="black">Catch the drop</Btn>
              </div>
            </article>
            <article className="kw-promo is-lab">
              <div className="kw-media"><div className="kw-frame" data-frame><div className="kw-par">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={U("1554118811-1e0d58224f24", 1200)} alt="" loading="lazy" decoding="async" />
              </div></div></div>
              <a href="#fonts" className="kw-cover" aria-label="Explore the research" />
              <div className="kw-promo-c">
                <p className="kw-promo-t">Go past the letterforms and<br />into the research behind them.</p>
                <Btn kind="black">Explore now</Btn>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- academy ---------- */}
        <section className="kw-sec kw-blog is-academy">
          <div className="kw-wrap"><SectionHead title="From the Kernwell Academy" more="View all" /></div>
          <Carousel slides={ACADEMY} label="From the Kernwell Academy" />
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="kw-foot" id="foot">
        <div className="kw-wrap">
          <div className="kw-foot-card">
            <p className="kw-foot-title" style={{ fontFamily: F.script }}>Kernwell Type Foundry<sup>&reg;</sup></p>
            <div className="kw-foot-grid">
              <div className="kw-foot-all">
                <p className="kw-h6">All Fonts</p>
                <ul>{FOOTER_FAMILIES.map((n) => <li key={n}><a href="#fonts" className="kw-flink">{n}</a></li>)}</ul>
              </div>
              <div className="kw-foot-s1">
                {FOOTER_COLS.map((c) => <div key={c.t}><p className="kw-h6">{c.t}</p><ul>{c.l.map((l) => <li key={l}><a href="#foot" className="kw-flink">{l}</a></li>)}</ul></div>)}
              </div>
              <div className="kw-foot-s2">
                {FOOTER_MORE.map((c) => <div key={c.t}><p className="kw-h6">{c.t}</p><ul>{c.l.map((l) => <li key={l}><a href="#foot" className="kw-flink">{l}</a></li>)}</ul></div>)}
              </div>
              <div className="kw-foot-s3">
                {FOOTER_MICRO.map((c) => <div key={c.t}><p className="kw-h6">{c.t}</p><ul>{c.l.map((l) => <li key={l}><a href="#foot" className="kw-flink">{l}</a></li>)}</ul></div>)}
              </div>
              <div className="kw-foot-s4">
                <p className="kw-h6">Account</p>
                <ul><li><a href="#top" className="kw-flink">Login</a></li></ul>
                <p className="kw-h6 kw-cart">Cart<sup>0</sup></p>
                <p className="kw-h6">English</p>
              </div>
              <div className="kw-foot-news">
                <p className="kw-h6">Don&apos;t miss a beat</p>
                <p>Subscribe to the sample newsletter to hear about new families first.</p>
                <form className="kw-news" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  <label className="kw-sr" htmlFor="kw-email">Email address</label>
                  <input id="kw-email" type="email" placeholder={sent ? "Thanks, you are on the sample list" : "Email address"} required disabled={sent} />
                  <button type="submit" aria-label="Subscribe"><Arrow /></button>
                </form>
              </div>
            </div>
            <div className="kw-foot-bar">
              <Pay />
              <p className="kw-copy">Copyright &copy; 2019 &ndash; 2026. All rights reserved (sample).</p>
            </div>
          </div>
          <div className="kw-foot-under">
            <a href="#top" className="kw-top">&uarr; Back to top</a>
            <span>Kernwell<sup>&reg;</sup> Type Foundry</span>
            <span className="kw-note">{FOOTNOTE}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** generic payment marks (plain shapes and words, no real brand logos) */
function Pay() {
  return (
    <div className="kw-pay" aria-label="Payment methods (sample)">
      <span className="kw-pay-card"><svg viewBox="0 0 34 22" aria-hidden><rect x=".5" y=".5" width="33" height="21" rx="3" fill="none" stroke="currentColor" /><rect x="4" y="6" width="7" height="5" rx="1" fill="currentColor" /><path d="M4 16h10M17 16h6" stroke="currentColor" /></svg>Card</span>
      <span className="kw-pay-word">Wallet</span>
      <span className="kw-pay-dots" aria-hidden><i /><i /></span>
      <span className="kw-pay-word is-it">Bank</span>
    </div>
  );
}
