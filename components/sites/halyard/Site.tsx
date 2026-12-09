"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ballCursor } from "@/lib/patterns/ball-cursor";
import { dotExpand } from "@/lib/patterns/dot-expand";
import { dragMarquee } from "@/lib/patterns/drag-marquee";
import { rosterBackdrop } from "@/lib/patterns/roster-backdrop";
import { hoverTimeline } from "@/lib/patterns/hover-timeline";
import { charInk } from "@/lib/patterns/char-ink";
import {
  U, BRAND, HERO, RELEASES, MERCH, ARTISTS, LEGACY_ARTISTS, ABOUT, FUND, NEW_SOUND, SOCIALS, LEGAL, FOOTNOTE,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

const none = (e: { preventDefault: () => void }) => e.preventDefault();

/* outline wordmark (original): letters drawn as stroked text */
const Wordmark = ({ className = "", fill = false }: { className?: string; fill?: boolean }) => (
  <svg className={className} viewBox="0 0 620 120" role="img" aria-label={BRAND.full}>
    <text x="10" y="96" textLength="600" lengthAdjust="spacingAndGlyphs" className={fill ? "hy-wm-fill" : "hy-wm-line"}>HALYARD</text>
  </svg>
);

/* stacked solid wordmark with a wave rule, for the first timeline panel */
const StackMark = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 300 236" role="img" aria-label={BRAND.full}>
    <text x="4" y="98" textLength="292" lengthAdjust="spacingAndGlyphs" className="hy-wm-fill">HAL</text>
    <text x="4" y="196" textLength="292" lengthAdjust="spacingAndGlyphs" className="hy-wm-fill">YARD</text>
    <path d="M6 222c24-14 48-14 72 0s48 14 72 0 48-14 72 0 48 14 72 0" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
  </svg>
);

/* original line mark: a turntable with its tonearm and a pennant flying from a mast (no characters) */
const Mark = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 160 120" fill="none" aria-hidden>
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 88h120l-6 14H20z" />
      <ellipse cx="66" cy="82" rx="44" ry="9" />
      <ellipse cx="66" cy="81" rx="30" ry="6" />
      <ellipse cx="66" cy="80" rx="6" ry="1.6" />
      <path d="M122 84V52" />
      <circle cx="122" cy="50" r="4" />
      <path d="M122 54l-14 20-18 6" />
      <path d="M88 80l4-2" />
      <path d="M38 78V14" />
      <path d="M38 16c14 2 24 8 34 6s18-6 26-4" />
      <path d="M38 30c12 2 22 7 32 5s16-5 24-3" />
      <path d="M98 18l-4 8 4 8" />
      <path d="M38 14l-6 6M38 14l6 6" />
    </g>
  </svg>
);

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M20 12H4M10 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" />
  </svg>
);
const Diag = () => (
  <svg className="hy-diag" viewBox="0 0 21 21" fill="none" aria-hidden>
    <path d="M3 18L18 3M7 3h11v11" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

function Marquee({ word, href }: { word: string; href?: boolean }) {
  const lists = [0, 1, 2].map((k) => (
    <ul className="hy-mq-list" key={k} aria-hidden={k > 0}>
      {[0, 1, 2, 3].map((i) => <li key={i}>{word}</li>)}
    </ul>
  ));
  return (
    <section className="hy-mq" aria-label={word}>
      {href ? (
        <a className="hy-mq-band is-link" href="#" onClick={none} data-hover>
          <div className="hy-mq-content">{lists}</div>
        </a>
      ) : (
        <div className="hy-mq-band"><div className="hy-mq-content">{lists}</div></div>
      )}
    </section>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = (s: string) => R.querySelector(s) as HTMLElement;
    const kills: (() => void)[] = [];

    /* smooth page scroll */
    let lenis: Lenis | null = null;
    const onTick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    /* hero intro: disc drops, grows into the film, chrome arrives */
    kills.push(dotExpand(q(".hy-hero"), { reduced: RM }));

    /* cursor */
    kills.push(ballCursor(R, q(".hy-ball-big"), q(".hy-ball-small"), q(".hy-ball-badge")));

    /* merch rail: endless drift at 70px/s, drag and fling */
    kills.push(dragMarquee(q(".hy-rail-track"), { speed: RM ? 0 : 70, pauseOnHover: false, itemSelector: ".hy-box" }));

    /* roster: centred name lights green and swaps the backdrop; the list scrolls on its own smooth scroller */
    const list = q(".hy-roster-list");
    kills.push(rosterBackdrop(list, q(".hy-roster-bg"), { accent: "#4CFF64", rest: "" }));
    let listLenis: Lenis | null = null;
    if (!RM) {
      listLenis = new Lenis({ wrapper: list, content: list.firstElementChild as HTMLElement, easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)) });
      const lt = (t: number) => listLenis?.raf(t * 1000);
      gsap.ticker.add(lt);
      kills.push(() => { gsap.ticker.remove(lt); listLenis?.destroy(); });
    }

    /* about: decade timeline that only moves sideways after the starter tab is clicked */
    kills.push(hoverTimeline(q(".hy-about"), q(".hy-tl-start"), { panel: ".hy-block", reveal: ["h2", "h3", "p"], reduced: RM }));

    /* char scrubs: intro copy inks to white, fund copy inks to black, statement letters jump up */
    kills.push(charInk(q(".hy-block.is-first p"), { trigger: q(".hy-about"), start: "top 50%", end: "+=20%", reduced: RM }));
    R.querySelectorAll<HTMLElement>(".hy-fund p").forEach((p) =>
      kills.push(charInk(p, { trigger: q(".hy-about"), start: "top 10%", end: "+=125%", reduced: RM })));
    kills.push(charInk(q(".hy-sound h2"), { start: "top 90%", end: "+=50%", reduced: RM }));

    /* footer socials slide in from the left, scrubbed */
    const socials = R.querySelectorAll(".hy-social a");
    if (RM) gsap.set(socials, { x: 0, opacity: 1 });
    else {
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".hy-foot"), start: "top 90%", end: "+=35%", scrub: true } });
      tl.to(socials, { x: 0, opacity: 1, stagger: 0.05, duration: 0.1 });
      kills.push(() => { tl.scrollTrigger?.kill(); tl.kill(); });
    }

    /* links in the merch rail must not fire after a drag */
    const rail = q(".hy-rail");
    let downX = 0;
    const pd = (e: PointerEvent) => { downX = e.clientX; };
    const ck = (e: MouseEvent) => { e.preventDefault(); if (Math.abs(e.clientX - downX) > 6) e.stopPropagation(); };
    rail.addEventListener("pointerdown", pd);
    rail.addEventListener("click", ck, true);

    const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
    fontsReady?.then(() => ScrollTrigger.refresh());

    return () => {
      kills.forEach((k) => k());
      rail.removeEventListener("pointerdown", pd);
      rail.removeEventListener("click", ck, true);
      gsap.ticker.remove(onTick);
      lenis?.destroy();
      ScrollTrigger.getAll().forEach((s) => s.kill());
    };
  }, []);

  const openDialog = () => dialog.current?.showModal();
  const closeDialog = () => dialog.current?.close();

  return (
    <div className="halyard" ref={root}>
      {/* cursor */}
      <div className="hy-ball hy-ball-big" aria-hidden>
        <svg width="30" height="30"><circle cx="15" cy="15" r="12" /></svg>
        <span className="hy-ball-badge"><Mark /></span>
      </div>
      <div className="hy-ball hy-ball-small" aria-hidden>
        <svg width="10" height="10"><circle cx="5" cy="5" r="4" /></svg>
      </div>

      <main>
        {/* ---------- hero ---------- */}
        <header className="hy-hero">
          <h1 className="hy-logo"><Wordmark /></h1>
          <button className="hy-mark" onClick={openDialog} data-hover aria-label="Join the Halyard mailing list">
            <Mark />
          </button>
          <a className="hy-scroll" href="#hy-next" data-hover>
            <span className="hy-scroll-arrow"><Arrow /></span>
            <span className="hy-scroll-text"><span>Scroll</span></span>
          </a>
          <a className="hy-watch" href="#" onClick={none} data-hover>Watch Video</a>
          <div className="hy-frame">
            <img src={U(HERO.img, 2000)} alt={HERO.alt} />
          </div>
          <div className="hy-releases">
            <ul>
              {RELEASES.map((r) => (
                <li className="hy-line" key={r.title}>
                  <span className="hy-li"><a href="#" onClick={none} data-hover>{r.artist} &ndash; {r.title}</a></span>
                </li>
              ))}
            </ul>
          </div>

          <dialog className="hy-dialog" ref={dialog} onClick={(e) => { if (e.target === dialog.current) closeDialog(); }}>
            <button className="hy-close" onClick={closeDialog} data-hover aria-label="Close">
              <svg width="22" height="21" viewBox="0 0 22 21" fill="none"><path d="M20.1 1.1L11 10.1 2 1.1M2 19.1L11 10l9.1 9.1" stroke="currentColor" strokeWidth="3" /></svg>
            </button>
            <form className="hy-form" onSubmit={none}>
              <label htmlFor="hy-mail-d">Email Address</label>
              <input id="hy-mail-d" type="email" placeholder="Your Email" required />
              <p>I&rsquo;d like to subscribe to the Halyard newsletter (sample form)</p>
              <button type="submit" data-hover>Subscribe</button>
            </form>
          </dialog>
        </header>

        {/* ---------- store ---------- */}
        <div id="hy-next" />
        <Marquee word="New Collection" href />
        <section className="hy-rail" aria-label="Merch">
          <div className="hy-rail-track">
            {MERCH.map((m) => (
              <a className="hy-box" href="#" key={m.name} data-hover draggable={false}>
                <div className="hy-price-row">
                  {m.badge ? <span className="hy-badge">{m.badge}</span> : <span />}
                  <span className="hy-price">{m.price}</span>
                </div>
                <div className={`hy-prod fit-${m.fit}`}><img src={U(m.img, 900, 900)} alt="" draggable={false} loading="lazy" /></div>
                <div className="hy-prod-title"><span>{m.name}</span><Diag /></div>
              </a>
            ))}
          </div>
        </section>

        {/* ---------- artists ---------- */}
        <Marquee word="Our Artists" />
        <section className="hy-roster" aria-label="Artists">
          <div className="hy-roster-list">
            <ul>
              {ARTISTS.map((a) => (
                <li key={a.name}><a href="#" onClick={none} data-hover data-image={U(a.img, 1800)}>{a.name}</a></li>
              ))}
              <li className="hy-legacy">Legacy</li>
              {LEGACY_ARTISTS.map((a) => (
                <li key={a.name}><a href="#" onClick={none} data-hover data-image={U(a.img, 1800)}>{a.name}</a></li>
              ))}
            </ul>
          </div>
          <div className="hy-roster-bg" />
        </section>

        {/* ---------- about ---------- */}
        <Marquee word="About" />
        <section className="hy-about" aria-label="About">
          <button className="hy-tl-start" data-hover aria-label="Start the timeline"><Arrow /></button>
          {ABOUT.map((b, i) => (
            <div
              key={i}
              className={`hy-block${b.reverse ? " is-reverse" : ""}${i === 0 ? " is-first" : ""}${b.bg === "#D9D9D9" && !b.photo ? " is-light" : ""}`}
              style={{ backgroundColor: b.bg, backgroundImage: b.photo ? `url(${U(b.photo, 2000)})` : undefined }}
            >
              <div className="hy-about-copy">
                {b.h2 && <h2>{b.h2}</h2>}
                {b.h3 && <h3>{b.h3}</h3>}
                <p>{b.p}</p>
              </div>
              <div className="hy-about-media">
                {b.mark && <StackMark className="hy-about-mark" />}
                {b.img && <img src={U(b.img, 700)} alt="" loading="lazy" />}
              </div>
            </div>
          ))}
        </section>

        {/* ---------- fund ---------- */}
        <section className="hy-fund">
          <div className="hy-fund-img"><img src={U(FUND.img, 1400)} alt={FUND.alt} loading="lazy" /></div>
          <div className="hy-fund-copy">
            {FUND.paras.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>

        {/* ---------- new sound ---------- */}
        <section className="hy-sound">
          <h2>{NEW_SOUND}</h2>
        </section>
        <a className="hy-jobs" href="#" onClick={none} data-hover>Open Positions</a>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="hy-foot">
        <div className="hy-foot-row">
          <nav className="hy-social" aria-label="Social">
            {SOCIALS.map((s) => <a key={s} href="#" onClick={none} data-hover>{s}</a>)}
          </nav>
          <div className="hy-signup">
            <form className="hy-foot-form" onSubmit={none}>
              <label className="hy-sr" htmlFor="hy-mail-f">Email Address</label>
              <input id="hy-mail-f" type="email" placeholder="Your Email" />
              <button type="submit" data-hover>Subscribe</button>
            </form>
            <Mark className="hy-foot-mark" />
          </div>
        </div>
        <div className="hy-legal">
          <p>
            &copy; 2026 {BRAND.full} all rights reserved.
            {LEGAL.map((l) => <a key={l} href="#" onClick={none}>{l}</a>)}
          </p>
          <p className="hy-note">{FOOTNOTE}</p>
        </div>
      </footer>
    </div>
  );
}
