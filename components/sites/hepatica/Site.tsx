"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { shapeCrossfade, type FadeTiming } from "@/lib/patterns/shape-crossfade";
import { viewLineDraw } from "@/lib/patterns/view-line-draw";
import { tileTwinkle } from "@/lib/patterns/tile-twinkle";
import { useA11yToggles } from "@/lib/patterns/a11y-toggles";
import {
  Logo, Mark, MarkOutline, Pattern, LineHeader, LineHeaderMobile, LineCards, LineStory,
  Globe, Search, Close, Chev, Contrast, FontSize, Envelope, Social,
} from "./art";
import { IMG, NAV, HERO, CARDS, STAT, STORY, NEWS, FOOT } from "./content";

const stop = (e: React.MouseEvent) => e.preventDefault();

// liver.ca's home hero timings: three frames, each cycling its own images
const LEFT: FadeTiming[] = [{ fadeIn: 1500, hold: 4000, fadeOut: 1000 }, { fadeIn: 1000, hold: 3000, fadeOut: 1000 }, { fadeIn: 1000, hold: 3000, fadeOut: 1000 }];
const TOP: FadeTiming[] = [{ fadeIn: 1000, hold: 1500, fadeOut: 1000 }, { fadeIn: 1000, hold: 4000, fadeOut: 1000 }, { fadeIn: 1000, hold: 3500, fadeOut: 1000 }];
const BOTTOM: FadeTiming[] = [{ fadeIn: 1000, hold: 3000, fadeOut: 1000 }, { fadeIn: 1000, hold: 2200, fadeOut: 1000 }, { fadeIn: 1000, hold: 4000, fadeOut: 1000 }];

const P_LEFT = ["...#", "..##", ".###", "####", "a###", "..##", "...b"];
const P_RIGHT = ["..#.", ".###", "####", "####", ".a##"];
const P_STORY = ["####", "####", "####", "###.", "##..", "#..."];
const P_FOOT = ["##############################", "##############################"];

function MegaGroups({ mobile, open, setOpen }: { mobile?: boolean; open?: number | null; setOpen?: (i: number | null) => void }) {
  return (
    <ul className="hp-mega__items">
      {NAV.map((g, i) => (
        <li key={g.label} className={`hp-mega__group${open === i ? " is-open" : ""}`}>
          {mobile ? (
            <button type="button" className="hp-mega__head" aria-expanded={open === i} onClick={() => setOpen?.(open === i ? null : i)}>
              <span>{g.label}</span><Chev />
            </button>
          ) : (
            <a href="#" onClick={stop} className="hp-mega__head">{g.label}</a>
          )}
          <ul className="hp-mega__sub">
            {g.items.map((it) => <li key={it}><a href="#" onClick={stop}>{it}</a></li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function Lang({ lang, setLang }: { lang: string; setLang: (l: string) => void }) {
  return (
    <ul className="hp-lang" aria-label="Language (sample: one language only)">
      {["en", "fr"].map((l) => (
        <li key={l} className={`hp-lang__item${lang === l ? " is-active" : ""}`}>
          {lang === l && <Globe />}
          <a href="#" onClick={(e) => { e.preventDefault(); setLang(l); }} aria-current={lang === l ? "true" : undefined}>{l}</a>
        </li>
      ))}
    </ul>
  );
}

function Newsletter() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <form className="hp-form" onSubmit={submit}>
      <input aria-label="Your first name" placeholder="Your first name*" required />
      <input aria-label="Your last name" placeholder="Your last name*" required />
      <input className="is-wide" type="email" aria-label="Your email" placeholder="Your email*" required />
      <label className="hp-form__check"><input type="checkbox" required /> <span>I agree to receive email updates from the Hepatica Foundation. You can unsubscribe at any time.</span></label>
      <button className="hp-btn hp-btn--square" type="submit">Subscribe</button>
      {sent && <p className="hp-form__msg" role="status">Thanks! This is a sample form in a design replica, so nothing was sent.</p>}
    </form>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const a11y = useA11yToggles("hepatica", { contrastClass: "is-contrast", largeClass: "is-large" });
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sub, setSub] = useState<number | null>(null);
  const [drop, setDrop] = useState<number | null>(null);
  const [lang, setLang] = useState("en");
  const searchInput = useRef<HTMLInputElement>(null);

  // header: white bar with a shadow after 10px of scroll (plain scroll listener, as on the reference)
  useEffect(() => {
    const on = () => setScrolled(scrollY >= 10);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!navOpen && !searchOpen) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setNavOpen(false); setSearchOpen(false); } };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [navOpen, searchOpen]);
  useEffect(() => { if (searchOpen) setTimeout(() => searchInput.current?.focus(), 50); }, [searchOpen]);

  useEffect(() => {
    const R = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    R.classList.toggle("is-reduced", reduced);
    const q = (s: string) => R.querySelector(s) as HTMLElement;
    const kills: (() => void)[] = [];
    kills.push(shapeCrossfade(R.querySelectorAll(".hp-media__left .hp-fade"), LEFT, { reduced }));
    kills.push(shapeCrossfade(R.querySelectorAll(".hp-media__top .hp-fade"), TOP, { reduced }));
    kills.push(shapeCrossfade(R.querySelectorAll(".hp-media__bottom .hp-fade"), BOTTOM, { reduced }));
    // header lines draw on load (4s ease-in-out); the cards line grows from its far end, the story line from the top
    R.querySelectorAll(".hp-line--header svg").forEach((svg) =>
      kills.push(viewLineDraw(R, svg, { onLoad: true, duration: 4000, delay: 0, ease: "ease-in-out", reduced })));
    kills.push(viewLineDraw(q(".hp-s2"), q(".hp-line--cards svg"), { duration: 4000, delay: 500, ease: "ease", reverse: true, reduced }));
    kills.push(viewLineDraw(q(".hp-s4"), q(".hp-line--story svg"), { duration: 4000, delay: 500, ease: "ease", reduced }));
    kills.push(tileTwinkle(R.querySelectorAll(".hp-pg"), { interval: 250, max: 5, dim: 0.25, hold: 1000, reduced }));
    return () => kills.forEach((k) => k());
  }, []);

  const cls = ["hepatica", a11y.className, scrolled ? "is-scrolled" : "", navOpen ? "is-nav-open" : "", searchOpen ? "is-search-open" : ""].filter(Boolean).join(" ");

  return (
    <div ref={root} className={cls} lang={lang}>
      <div className="hp-lines" aria-hidden="true">
        <div className="hp-line hp-line--header hp-line--desk"><LineHeader /></div>
        <div className="hp-line hp-line--header hp-line--mob"><LineHeaderMobile /></div>
      </div>

      <header className="hp-header">
        <div className="hp-header__bar hp-wrap">
          <a href="#" className="hp-header__logo" aria-label="Hepatica Foundation home" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }}><Logo /></a>
          <div className="hp-header__nav">
            <nav className="hp-nav" aria-label="Main">
              <ul>
                {NAV.slice(0, 3).map((g, i) => (
                  <li key={g.label} className={`hp-nav__item${drop === i ? " is-open" : ""}`} onMouseEnter={() => setDrop(i)} onMouseLeave={() => setDrop(null)}
                    onFocus={() => setDrop(i)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDrop(null); }}>
                    <a href="#" onClick={stop} aria-haspopup="true" aria-expanded={drop === i}>{g.label.replace(/\b\w/g, (c) => c.toUpperCase())}<Chev /></a>
                    <ul className="hp-nav__sub">{g.items.map((it) => <li key={it}><a href="#" onClick={stop}>{it}</a></li>)}</ul>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hp-header__main">
              <div className="hp-extra">
                <a href="#" onClick={stop} className="hp-btn">Donate</a>
                <Lang lang={lang} setLang={setLang} />
              </div>
              <button type="button" className="hp-icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}><Search /></button>
              <button type="button" className={`hp-burger${navOpen ? " is-active" : ""}`} aria-label={navOpen ? "Close menu" : "Menu"} aria-expanded={navOpen} onClick={() => setNavOpen((o) => !o)}>
                <span /><span className="is-short" /><span />
              </button>
            </div>
          </div>
          <div className="hp-search" aria-hidden={!searchOpen}>
            <form className="hp-search__form" onSubmit={(e) => e.preventDefault()} role="search">
              <label className="hp-vh" htmlFor="hp-q">Search</label>
              <div className="hp-search__group">
                <input ref={searchInput} id="hp-q" className="hp-search__term" placeholder="Search..." tabIndex={searchOpen ? 0 : -1} />
                <button className="hp-btn" type="submit" tabIndex={searchOpen ? 0 : -1}><span className="is-desk">Search</span><span className="is-mob">Go</span></button>
              </div>
              <button type="button" className="hp-search__close" aria-label="Close search bar" tabIndex={searchOpen ? 0 : -1} onClick={() => setSearchOpen(false)}><Close /></button>
            </form>
          </div>
        </div>
      </header>

      <nav className="hp-full" aria-label="Full menu" aria-hidden={!navOpen}>
        <div className="hp-mega hp-wrap">
          <div className="hp-mega__col">
            <div className="hp-extra hp-extra--menu">
              <a href="#" onClick={stop} className="hp-btn">Donate</a>
              <Lang lang={lang} setLang={setLang} />
            </div>
            <div className="hp-only-desk"><MegaGroups /></div>
            <div className="hp-only-mob"><MegaGroups mobile open={sub} setOpen={setSub} /></div>
          </div>
          <div className="hp-mega__image">
            <MarkOutline className="hp-mega__outline" />
            <img src={IMG("menu")} alt="" />
          </div>
        </div>
      </nav>

      <main>
        <Pattern className="hp-pattern hp-pattern--hero-l" rows={P_LEFT} seed={3} />
        <section className="hp-hero hp-wrap">
          <div className="hp-hero__content">
            <header className="hp-hero__header">
              <h1 className="hp-hero__title">{HERO.title.map((l) => <span key={l}>{l} </span>)}<span className="hp-purple">{HERO.accent}</span></h1>
              <div className="hp-hero__sub"><p>{HERO.sub}</p></div>
            </header>
            <div className="hp-ann">
              <div className="hp-ann__content">
                <span className="hp-ann__label hp-pill-before">{HERO.ann.label}</span>
                <h2 className="hp-ann__title">{HERO.ann.title}</h2>
                <p className="hp-ann__text">{HERO.ann.text}</p>
              </div>
              <div className="hp-ann__buttons"><a href="#" onClick={stop} className="hp-btn hp-btn--dark-bg">{HERO.ann.cta}</a></div>
            </div>
          </div>
          <div className="hp-hero__media" aria-hidden="true">
            <div className="hp-media__left hp-frame">
              {["hero-l2", "hero-l1", "hero-l3"].map((n) => <img key={n} className="hp-fade" src={IMG(n)} alt="" />)}
            </div>
            <div className="hp-media__top hp-frame">
              {["hero-t1", "hero-t2", "hero-t3"].map((n) => <img key={n} className="hp-fade" src={IMG(n)} alt="" />)}
            </div>
            <div className="hp-media__bottom hp-frame">
              <div className="hp-fade hp-tile hp-tile--blue"><Mark a="#fff" b="var(--green)" c="#fff" d="var(--purple)" /></div>
              <div className="hp-fade hp-tile hp-tile--green"><Mark a="#fff" b="var(--mark-blue)" c="#fff" d="var(--purple)" /></div>
              <div className="hp-fade hp-tile hp-tile--purple"><Mark a="#fff" b="var(--green)" c="#fff" d="var(--mark-blue)" /></div>
            </div>
          </div>
        </section>
        <Pattern className="hp-pattern hp-pattern--hero-r" rows={P_RIGHT} seed={7} />
      </main>

      <section className="hp-s2">
        <div className="hp-wrap hp-s2__wrap">
          <div className="hp-line hp-line--cards" aria-hidden="true"><LineCards /></div>
          <div className="hp-cards">
            {CARDS.map((c, i) => (
              <div key={c.img} className={`hp-card hp-card--${i + 1}`}>
                <div className="hp-card__image"><img src={IMG(c.img)} alt={c.alt} /></div>
                <h3 className="hp-card__title">{c.title}</h3>
                <p className="hp-card__text">{c.text}</p>
                <a href="#" onClick={stop} className="hp-btn">{c.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hp-s3">
        <div className="hp-s3__wrap hp-wrap">
          <div className="hp-s3__image">
            <img src={IMG("stat")} alt="A mother lifting her laughing toddler into the air" />
            <MarkOutline className="hp-s3__outline" />
          </div>
          <div className="hp-s3__content">
            <h2 className="hp-s3__title"><span className="hp-s3__big">{STAT.big}</span><br />{STAT.title}</h2>
            <p className="hp-sample">{STAT.note}</p>
            <p className="hp-s3__text">{STAT.text}</p>
            <a href="#" onClick={stop} className="hp-btn hp-btn--reverse">{STAT.cta}</a>
          </div>
        </div>
      </section>

      <section className="hp-s4">
        <div className="hp-s4__wrap">
          <Pattern className="hp-pattern hp-pattern--story" rows={P_STORY} seed={11} />
          <div className="hp-line hp-line--story" aria-hidden="true"><LineStory /></div>
          <div className="hp-s4__content">
            <div className="hp-story">
              <span className="hp-pretitle">{STORY.pre} <em>(sample story)</em></span>
              <h2 className="hp-s4__title">{STORY.title}</h2>
              <div className="hp-s4__text">{STORY.text.map((t) => <p key={t}>{t}</p>)}</div>
              <a href="#" onClick={stop} className="hp-btn">{STORY.cta}</a>
            </div>
          </div>
          <div className="hp-s4__image"><img src={IMG("story")} alt="Noor, an invented sample storyteller, in nurse's scrubs" /></div>
        </div>
      </section>

      <div className="hp-news">
        <div className="hp-news__wrap hp-wrap">
          <header className="hp-news__header">
            <span className="hp-pretitle hp-pretitle--purple">{NEWS.pre}</span>
            <h2 className="hp-news__title">{NEWS.title}</h2>
          </header>
          <div className="hp-news__image" aria-hidden="true">
            <div className="hp-news__bubble"><Envelope /></div>
            <span className="hp-news__plus" />
            <img src={IMG("news")} alt="" />
          </div>
          <div className="hp-news__form">
            <p className="hp-news__text">{NEWS.text}</p>
            <Newsletter />
          </div>
        </div>
      </div>

      <footer className="hp-footer">
        <div className="hp-mega hp-mega--foot hp-wrap">
          <div className="hp-mega__col"><MegaGroups /></div>
          <div className="hp-mega__image">
            <MarkOutline className="hp-mega__outline" />
            <img src={IMG("foot")} alt="" />
          </div>
        </div>
        <div className="hp-foot2">
          <Pattern className="hp-foot2__pattern" rows={P_FOOT} cell={44} seed={5} />
          <div className="hp-foot2__wrap hp-wrap">
            <div className="hp-foot2__left">
              <div className="hp-foot2__col hp-access">
                <h3 className="hp-access__title">Accessibility</h3>
                <button type="button" aria-pressed={a11y.contrast} onClick={a11y.toggleContrast}>Toggle High Contrast <Contrast /></button>
                <button type="button" aria-pressed={a11y.large} onClick={a11y.toggleLarge}>Toggle Font Size <FontSize /></button>
              </div>
              <div className="hp-foot2__col">
                <ul className="hp-foot__links">{FOOT.links.map((l) => <li key={l}><a href="#" onClick={stop}>{l}</a></li>)}</ul>
              </div>
              <div className="hp-foot2__col hp-foot2__col--between hp-foot2__social">
                <ul className="hp-foot__social">
                  <li><a href="#" onClick={stop} aria-label="Facebook (sample)"><Social.f /></a></li>
                  <li><a href="#" onClick={stop} aria-label="Instagram (sample)"><Social.ig /></a></li>
                  <li><a href="#" onClick={stop} aria-label="YouTube (sample)"><Social.yt /></a></li>
                  <li><a href="#" onClick={stop} aria-label="LinkedIn (sample)"><Social.li /></a></li>
                </ul>
                <ul className="hp-foot__meta">{FOOT.meta.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
            </div>
            <div className="hp-foot2__right">
              <div className="hp-foot__contact">
                <p className="hp-foot__label">Toll Free Help Line (sample)</p>
                <h4 className="hp-foot__number">{FOOT.phone}</h4>
                <a href="#" onClick={stop} className="hp-btn hp-btn--dark-bg">Contact Us</a>
              </div>
              <a href="#" className="hp-foot__logo" aria-label="Hepatica Foundation home" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }}>
                <Mark a="var(--mark-blue)" b="var(--green)" c="var(--mark-blue)" d="var(--mark-blue)" />
              </a>
            </div>
          </div>
          <p className="hp-wrap hp-foot__note">Design replica: the Hepatica Foundation is fictional. Figures, the story, phone number and charity number are samples, and nothing here is medical advice. Layout and motion study after liver.ca; photos from Unsplash.</p>
        </div>
      </footer>
    </div>
  );
}
