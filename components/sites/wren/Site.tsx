"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeFanDeck, bindFanDrag } from "@/lib/patterns/fan-deck";
import { rowPreview } from "@/lib/patterns/row-preview";
import { U, BOTANICALS, CORNERS, VALUES, ARTISTS, STYLES, STORY, AFTERCARE, FAQ, CANNED } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Monogram() {
  return (
    <svg viewBox="0 0 120 120" className="wr-mono" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <text x="60" y="78" textAnchor="middle" fontSize="54" fontStyle="italic" fill="currentColor" fontFamily="var(--wr-serif)">W</text>
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [faq, setFaq] = useState<number | null>(null);
  const [fan, setFan] = useState(1);
  const [chat, setChat] = useState(false);
  const [msgs, setMsgs] = useState<{ me: boolean; t: string }[]>([{ me: false, t: "Hi! Ask us about price, booking or how much it hurts." }]);
  const [q, setQ] = useState("");
  const [book, setBook] = useState(false);
  const deckRef = useRef<ReturnType<typeof makeFanDeck> | null>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = (s: string) => R.querySelector<HTMLElement>(s)!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.2 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    (window as unknown as { __wrLenis?: Lenis | null }).__wrLenis = lenis;

    // the panel statement: words fill
    const st = $(".wr-panel__t");
    if (!st.dataset.done) { st.dataset.done = "1"; st.innerHTML = (st.textContent || "").split(" ").map((w) => `<span class="wr-w">${w}</span>`).join(" "); }

    // artist card deck (fan) with swipe
    const deckEl = $(".wr-deck");
    const deck = makeFanDeck(deckEl, [...deckEl.querySelectorAll<HTMLElement>(".wr-card")], { angle: 14, scaleStep: 0.06, radius: 2.4, onIndex: (i) => setFan(i) });
    deck.goTo(1);
    deckRef.current = deck;
    kills.push(() => deck.kill());
    kills.push(bindFanDrag(deck, deckEl, 160));
    const onResize = () => deck.layout(); addEventListener("resize", onResize); kills.push(() => removeEventListener("resize", onResize));

    kills.push(rowPreview($(".wr-styles__list"), { rows: "[data-preview]", size: [220, 280], className: "wr-preview" }));

    const ctx = gsap.context(() => {
      // pinned flip card (story) and stacking artist panels are pure CSS sticky; scrubbed bits follow
      gsap.fromTo(".wr-flip__card", { rotateY: 0 }, { rotateY: 180, ease: "none", scrollTrigger: { trigger: ".wr-flip", start: "top top", end: "bottom bottom", scrub: RM ? true : 0.6 } });
      if (RM) return;
      gsap.from(".wr-hero__word span", { yPercent: 100, duration: 1.6, stagger: 0.06, ease: "expo.out", delay: 0.2 });
      gsap.from(".wr-bot", { y: 60, autoAlpha: 0, duration: 1.6, stagger: 0.1, ease: "power3.out", delay: 0.1 });
      gsap.utils.toArray<HTMLElement>(".wr-bot").forEach((el, i) => {
        gsap.to(el, { yPercent: -20 - i * 8, rotate: i % 2 ? 4 : -4, ease: "none", scrollTrigger: { trigger: ".wr-hero", start: "top top", end: "bottom top", scrub: true } });
      });
      gsap.fromTo(".wr-panel__t .wr-w", { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".wr-panel", start: "top 70%", end: "bottom 60%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".wr-corner").forEach((el, i) => {
        gsap.fromTo(el, { y: 100 * (i % 2 ? 1 : -1) }, { y: -100 * (i % 2 ? 1 : -1), ease: "none", scrollTrigger: { trigger: ".wr-panel", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".wr-value").forEach((el) => {
        gsap.fromTo(el.querySelector("h3"), { letterSpacing: "0.5em", opacity: 0.1 }, { letterSpacing: "-0.01em", opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 45%", scrub: true } });
      });
      gsap.to(".wr-marq__in", { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".wr-marq", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".wr-artist__ph").forEach((el) => {
        gsap.fromTo(el, { yPercent: 12 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: el.closest(".wr-artist")!, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".wr-care__card").forEach((el, i) => {
        gsap.fromTo(el, { y: 160 + i * 60, rotate: [-6, 5, -3, 7][i] }, { y: -60 - i * 40, rotate: [-2, 2, -1, 3][i], ease: "none", scrollTrigger: { trigger: ".wr-care", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".wr-faq h2 span", { yPercent: 100, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".wr-faq", start: "top 75%" } });
    }, R);
    kills.push(() => ctx.revert());

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; e.preventDefault();
      const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.5 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => { ScrollTrigger.refresh(); deck.layout(); });
    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const l = (window as unknown as { __wrLenis?: Lenis | null }).__wrLenis;
    if (l) (book ? l.stop() : l.start());
    document.documentElement.classList.toggle("wr-locked", book);
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setBook(false); setChat(false); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [book]);

  const ask = (e: React.FormEvent) => {
    e.preventDefault(); const t = q.trim(); if (!t) return;
    const key = /pric|cost|much/i.test(t) ? "price" : /book|appoint|slot/i.test(t) ? "book" : /hurt|pain/i.test(t) ? "hurt" : "default";
    setMsgs((m) => [...m, { me: true, t }, { me: false, t: CANNED[key] }]); setQ(""); setChat(true);
  };

  return (
    <div className="wren" ref={root}>
      <header className="wr-hdr">
        <nav><a href="#top">Home</a><a href="#styles">Gallery</a><a href="#find">Find the shop</a></nav>
        <a href="#top" className="wr-hdr__logo">WREN &amp; INK</a>
        <nav><a href="#artists">Artists</a><a href="#styles">Styles</a><a href="#faq">Contact</a></nav>
      </header>

      <main id="top">
        <section className="wr-hero">
          <div className="wr-bots" aria-hidden="true">
            {BOTANICALS.map((id, i) => <img key={id} className={`wr-bot wr-bot--${i}`} src={U(id, 700)} alt="" />)}
          </div>
          <span className="wr-tag">Tattoo studio · Bristol</span>
          <h1 className="wr-hero__word" aria-label="Wren">{"WREN".split("").map((c, i) => <span key={i}>{c}</span>)}</h1>
        </section>

        <section className="wr-panel">
          {CORNERS.map((id, i) => <img key={id} className={`wr-corner wr-corner--${i}`} src={U(id, 600)} alt="" loading="lazy" />)}
          <span className="wr-pill">Our story</span>
          <p className="wr-panel__t">We started Wren &amp; Ink to bring a sense of safety, acceptance and real craft to the culture of tattooing.</p>
        </section>

        <section className="wr-values">
          <p className="wr-label">What we&apos;re built on</p>
          {VALUES.map(([k, d]) => (<div key={k} className="wr-value"><h3>{k}</h3><p>{d}</p></div>))}
        </section>

        <div className="wr-marq" aria-hidden="true"><div className="wr-marq__in">{"MEET THE ARTISTS · MEET THE ARTISTS · MEET THE ARTISTS · MEET THE ARTISTS · "}</div></div>

        <section className="wr-artists" id="artists">
          {ARTISTS.map((a, i) => (
            <article key={a.name} className="wr-artist" style={{ background: a.bg, top: `${70 + i * 18}px` }}>
              <div className="wr-artist__top"><span>Tattoo artist</span><span>Wren &amp; Ink</span></div>
              <p className="wr-artist__styles">{a.styles.join(" · ")}</p>
              <h2 className="wr-artist__name">{a.name}</h2>
              <div className="wr-artist__ph"><img src={U(a.img, 900)} alt={a.name} loading="lazy" /></div>
              <p className="wr-artist__bio">{a.bio}</p>
              <p className="wr-artist__q">&ldquo;{a.quote}&rdquo;</p>
              <button className="wr-btn wr-btn--light" onClick={() => setBook(true)}>Book with {a.name.split(" ")[0]}</button>
            </article>
          ))}
        </section>

        <section className="wr-choose">
          <h2>Choose your <em>artist</em></h2>
          <div className="wr-deck">
            {ARTISTS.map((a) => (
              <div key={a.name} className="wr-card">
                <div className="wr-card__in">
                  <span className="wr-card__n">{a.name.split(" ")[0][0]}</span>
                  <img src={U(a.img, 600)} alt="" loading="lazy" draggable={false} />
                  <h3>{a.name}</h3>
                  <small>{a.styles[0]}</small>
                </div>
              </div>
            ))}
          </div>
          <div className="wr-deck__nav">
            <button onClick={() => deckRef.current?.goTo(Math.max(0, fan - 1))} aria-label="Previous artist">←</button>
            <span>{ARTISTS[fan]?.name}</span>
            <button onClick={() => deckRef.current?.goTo(Math.min(ARTISTS.length - 1, fan + 1))} aria-label="Next artist">→</button>
          </div>
        </section>

        <section className="wr-styles" id="styles">
          <p className="wr-label">Styles</p>
          <div className="wr-styles__list">
            {STYLES.map((s) => (
              <a key={s.k} href="#artists" className="wr-style" data-preview={U(s.img, 500)}>
                <span className="wr-style__tags">{s.tags.map((t) => <i key={t}>{t}</i>)}</span>
                <h3>{s.k}</h3>
                <span className="wr-style__who">{s.who.map((w) => <img key={w} src={U(ARTISTS[w].img, 100)} alt={ARTISTS[w].name} />)}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="wr-flip">
          <div className="wr-flip__sticky">
            <h2 className="wr-flip__a">Your stories,</h2>
            <div className="wr-flip__card">
              <div className="wr-flip__front"><Monogram /><small>Wren &amp; Ink</small></div>
              <div className="wr-flip__back"><img src={U(STORY, 700)} alt="A fine line script tattoo on an arm" loading="lazy" /></div>
            </div>
            <h2 className="wr-flip__b">our tradition</h2>
          </div>
        </section>

        <section className="wr-care">
          <p className="wr-care__word" aria-hidden="true">Aftercare</p>
          <div className="wr-care__cards">
            {AFTERCARE.map(([t, d]) => (<div key={t} className="wr-care__card"><small>Aftercare</small><h3>{t}</h3><p>{d}</p></div>))}
          </div>
        </section>

        <section className="wr-faq" id="faq">
          <h2><span>Got a</span><span>question?</span></h2>
          <div className="wr-faq__list">
            {FAQ.map(([qq, a], i) => (
              <div key={qq} className={`wr-q${faq === i ? " is-open" : ""}`}>
                <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>{qq}<i>+</i></button>
                <div className="wr-q__a"><p>{a}</p></div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="wr-foot" id="find">
        <div className="wr-foot__cols">
          <div><small>Pages</small><a href="#styles">Gallery</a><a href="#find">Find the shop</a><a href="#artists">Artists</a><a href="#styles">Styles</a></div>
          <div><small>Styles</small>{STYLES.map((s) => <a key={s.k} href="#styles">{s.k}</a>)}</div>
          <div><small>Contact</small><span>Open Tuesday to Saturday, 11am to 7pm</span><span>12 Stokes Croft, Bristol</span><span>hello@wrenandink.example</span></div>
        </div>
        <p className="wr-foot__big" style={{ backgroundImage: `url(${U(BOTANICALS[0], 1600)})` }}>WREN &amp; INK</p>
        <p className="wr-foot__fine">© 2026 Wren &amp; Ink. A fictional studio built for the Motion Library. Photos and public-domain botanical prints: Unsplash.</p>
      </footer>

      <form className={`wr-ask${chat ? " is-open" : ""}`} onSubmit={ask}>
        {chat && (
          <div className="wr-ask__log" aria-live="polite">
            <button type="button" className="wr-ask__x" onClick={() => setChat(false)} aria-label="Close chat">×</button>
            {msgs.map((m, i) => <p key={i} className={m.me ? "is-me" : ""}>{m.t}</p>)}
          </div>
        )}
        <div className="wr-ask__row">
          <input value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setChat(true)} placeholder="Ask us anything" aria-label="Ask us anything" />
          <button aria-label="Send">↑</button>
        </div>
      </form>
      <button className="wr-book" onClick={() => setBook(true)}>Book a session</button>

      <aside className={`wr-sheet${book ? " is-open" : ""}`} aria-hidden={!book} role="dialog" aria-label="Book a session">
        <button className="wr-sheet__x" onClick={() => setBook(false)} aria-label="Close">×</button>
        <h3>Book a session</h3>
        <p>Tell us your idea and pick an artist. We reply within two working days with dates and a quote. This demo does not send anything.</p>
        <label>Artist<select>{ARTISTS.map((a) => <option key={a.name}>{a.name}</option>)}<option>No preference</option></select></label>
        <label>Your idea<textarea rows={4} placeholder="Size, placement, style, references..." /></label>
        <button className="wr-btn" onClick={() => setBook(false)}>Send request</button>
      </aside>
      <div className={`wr-scrim${book ? " is-on" : ""}`} onClick={() => setBook(false)} />
    </div>
  );
}
