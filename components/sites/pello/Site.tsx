"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeHTrack } from "@/lib/patterns/h-track";
import { U, TILES, CHIPS, PRODUCTS, CARE, STRIP, QUIZ, TEAM, MATERIALS, STORIES, FAQ, INSTA } from "./content";

gsap.registerPlugin(ScrollTrigger);

const Chip = ({ id, bg }: { id: string; bg: string }) => (
  <span className="pl-chip" style={{ background: bg }}><img src={U(id, 160)} alt="" /></span>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [cart, setCart] = useState(0);
  const [toast, setToast] = useState("");
  const [tint, setTint] = useState<number[]>([0, 0]);
  const [spec, setSpec] = useState<number | null>(null);
  const [tab, setTab] = useState<"quiz" | "ask">("quiz");
  const [qa, setQa] = useState<number | null>(null);
  const [qDone, setQDone] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1, gestureOrientation: "both" });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    (window as unknown as { __plLenis?: Lenis | null }).__plLenis = lenis;

    // split statement words
    R.querySelectorAll<HTMLElement>(".pl-say").forEach((p) => {
      if (p.dataset.done) return; p.dataset.done = "1";
      p.querySelectorAll<HTMLElement>("[data-words]").forEach((s) => { s.innerHTML = (s.textContent || "").split(" ").map((w) => `<span class="pl-sw">${w}</span>`).join(" "); });
    });
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      if (RM) return;
      // hero columns drift at different speeds
      gsap.utils.toArray<HTMLElement>(".pl-col").forEach((c, i) => {
        gsap.fromTo(c, { y: [0, 90, 30][i] }, { y: [-120, -20, -200][i], ease: "none", scrollTrigger: { trigger: ".pl-hero", start: "top top", end: "bottom top", scrub: true } });
      });
      // pinned horizontal stories
      const ht = makeHTrack({ wrap: R.querySelector<HTMLElement>(".pl-stories")!, track: R.querySelector<HTMLElement>(".pl-stories__track")!, lenis });
      return () => ht.kill();
    });
    kills.push(() => mm.revert());

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".pl-hero h1 .pl-ln > span", { yPercent: 110, duration: 1.1, stagger: 0.07, ease: "expo.out", delay: 0.1 });
      gsap.from(".pl-tile", { scale: 0.6, autoAlpha: 0, duration: 1, stagger: { each: 0.05, from: "random" }, ease: "back.out(1.6)", delay: 0.2 });
      // statement chips pop in as the line passes
      gsap.utils.toArray<HTMLElement>(".pl-say").forEach((p) => {
        gsap.from(p.querySelectorAll(".pl-chip"), { scale: 0, rotate: -20, duration: 0.8, stagger: 0.12, ease: "back.out(2)", scrollTrigger: { trigger: p, start: "top 75%" } });
        gsap.fromTo(p.querySelectorAll(".pl-sw"), { opacity: 0.25 }, { opacity: 1, stagger: 0.04, ease: "none", scrollTrigger: { trigger: p, start: "top 85%", end: "bottom 55%", scrub: true } });
      });
      gsap.fromTo(".pl-strip__row", { x: 0 }, { x: () => -(R.querySelector<HTMLElement>(".pl-strip__row")!.scrollWidth - innerWidth + 32), ease: "none", scrollTrigger: { trigger: ".pl-strip", start: "top bottom", end: "bottom top", scrub: true } });
      ScrollTrigger.batch(".pl-care__c, .pl-team__c, .pl-mat__g, .pl-insta a, .pl-q", { start: "top 90%", onEnter: (b) => gsap.from(b, { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.07, ease: "power3.out", overwrite: true }) });
      gsap.from(".pl-prod img", { scale: 1.15, duration: 1.4, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".pl-prods", start: "top 75%" } });
    }, R);
    kills.push(() => ctx.revert());


    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; e.preventDefault(); setMenu(false);
      const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.4, offset: -60 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const l = (window as unknown as { __plLenis?: Lenis | null }).__plLenis;
    const on = menu || spec !== null;
    document.documentElement.classList.toggle("pl-locked", on);
    if (l) (on ? l.stop() : l.start());
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setSpec(null); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [menu, spec]);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2200); return () => clearTimeout(t); }, [toast]);
  const buy = (i: number) => { setCart((c) => c + 1); setToast(`${PRODUCTS[i].name} added to your bag`); };

  const cols = [TILES.slice(0, 3), TILES.slice(3, 6), TILES.slice(6, 9)];

  return (
    <div className="pello" ref={root}>
      <header className="pl-hdr">
        <a href="#top" className="pl-logo">pello</a>
        <div className="pl-hdr__r">
          <span className="pl-bag" aria-live="polite">Bag {cart}</span>
          <button className={`pl-burger${menu ? " is-x" : ""}`} onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}><i /><i /><i /></button>
        </div>
      </header>
      <nav className={`pl-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        {[["Chairs", "#shop"], ["Why Pello", "#care"], ["Quiz", "#quiz"], ["About us", "#team"], ["Materials", "#materials"], ["Stories", "#stories"], ["FAQ", "#faq"]].map(([t, h], i) => (
          <a key={h} href={h} tabIndex={menu ? 0 : -1} style={{ transitionDelay: menu ? `${0.1 + i * 0.04}s` : "0s" }}>{t}</a>
        ))}
      </nav>

      <main id="top">
        <section className="pl-hero">
          <div className="pl-hero__l">
            <h1>{["We make furniture", "that's light, playful,", "and made to fit", "modern life"].map((l) => <span key={l} className="pl-ln"><span>{l}</span></span>)}</h1>
            <p>New design from Lisbon</p>
          </div>
          <div className="pl-hero__r">
            {cols.map((c, i) => (
              <div key={i} className="pl-col">{c.map((t) => <figure key={t.img} className="pl-tile" style={{ background: t.bg }}><img src={U(t.img, 500)} alt="" /></figure>)}</div>
            ))}
          </div>
        </section>

        <section className="pl-say pl-say--a">
          <p><span data-words>Our furniture</span> <Chip id={CHIPS.a} bg="#b5a3e8" /> <span data-words>is made from honest ingredients</span> <Chip id={CHIPS.b} bg="#e9b97f" /> <span data-words>like cork,</span> <Chip id={CHIPS.c} bg="#f2d64b" /> <span data-words>old fishing nets and recycled steel</span></p>
        </section>

        <section className="pl-prods" id="shop">
          {PRODUCTS.map((p, i) => (
            <article key={p.name} className="pl-prod" style={{ background: p.bg }}>
              <span className="pl-prod__tint" style={{ background: p.swatches[tint[i]], opacity: tint[i] ? 0.42 : 0 }} />
              <button className="pl-plus" onClick={() => setSpec(i)} aria-label={`${p.name} details`}>+</button>
              <img src={U(p.img, 1200)} alt={p.name} loading="lazy" />
              <div className="pl-prod__bar">
                <div><small>{p.name}</small><b>From €{p.from}</b></div>
                <div><small>Pick a colour</small><span className="pl-sws">{p.swatches.map((c, k) => <button key={c} aria-label={`Colour ${k + 1}`} className={tint[i] === k ? "is-on" : ""} style={{ background: c }} onClick={() => setTint((t) => { const n = [...t]; n[i] = k; return n; })} />)}</span></div>
                <div className="pl-prod__btns"><button className="pl-b pl-b--w" onClick={() => setSpec(i)}>Learn more</button><button className="pl-b" onClick={() => buy(i)}>Buy</button></div>
              </div>
            </article>
          ))}
        </section>

        <section className="pl-care" id="care">
          <h2 className="pl-h2">Chairs that care</h2>
          <div className="pl-care__row">
            {CARE.map((c) => (<div key={c.n} className="pl-care__c"><p>● {c.k}</p><h3>{c.v}</h3><small>{c.n}</small></div>))}
          </div>
        </section>

        <section className="pl-say pl-say--b">
          <p><span data-words>Create spaces that put people at ease, with pieces designed around how we really live, work and play.</span></p>
        </section>
        <section className="pl-strip"><div className="pl-strip__row">{STRIP.map((t, i) => <figure key={i} style={{ background: t.bg }}><img src={U(t.img, 500)} alt="" loading="lazy" /></figure>)}</div></section>

        <section className="pl-tabs" id="quiz">
          <div className="pl-tabs__head">
            <button className={tab === "quiz" ? "is-on" : ""} onClick={() => setTab("quiz")}>● Take a quiz</button>
            <button className={tab === "ask" ? "is-on" : ""} onClick={() => setTab("ask")}>● Ask a question</button>
          </div>
          <div className="pl-tabs__body">
            {tab === "quiz" ? (qDone ? (
              <div className="pl-tabs__done"><p>Our pick for you: <b>{qa === 0 ? "Tide chair" : "Lume chair"}</b>.</p><button className="pl-b" onClick={() => { setQDone(false); setQa(null); }}>Start again</button></div>
            ) : (
              <>
                <p>{QUIZ.q}</p>
                <div className="pl-opts">{QUIZ.a.map((a, i) => <label key={a} className={qa === i ? "is-on" : ""}><input type="radio" name="pl-q" checked={qa === i} onChange={() => setQa(i)} />{a}<i /></label>)}</div>
                <button className="pl-b pl-b--full" disabled={qa === null} onClick={() => setQDone(true)}>Next</button>
              </>
            )) : (
              <form className="pl-ask" onSubmit={(e) => { e.preventDefault(); setToast("Thanks. This demo does not send messages."); }}>
                <input placeholder="Your email" type="email" required />
                <textarea placeholder="Your question" rows={3} required />
                <button className="pl-b pl-b--full">Send</button>
              </form>
            )}
          </div>
        </section>

        <section className="pl-team" id="team">
          <h2 className="pl-h2">A few words about us</h2>
          <div className="pl-team__row">
            {TEAM.map((t, i) => (
              <article key={t.name} className="pl-team__c" style={{ background: i ? "#d5c4b0" : "#e6e1da" }}>
                <div className="pl-team__top"><img src={U(t.img, 300)} alt={t.name} loading="lazy" /><div><b>{t.name}</b><small>{t.role}</small></div><p>{t.text}</p></div>
                <h3>&ldquo;{t.quote}&rdquo;</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="pl-mat" id="materials">
          <h2 className="pl-h2">Materials &amp; makers</h2>
          {MATERIALS.map((g) => (
            <div key={g.group} className="pl-mat__g"><p>{g.group}</p><ul>{g.items.map(([a, b]) => <li key={a}><span>{a}</span><span>{b}</span></li>)}</ul></div>
          ))}
        </section>

        <section className="pl-stories" id="stories">
          <div className="pl-stories__track">
            <h2 className="pl-h2">Pello stories</h2>
            {STORIES.map((s) => (
              <a key={s.t} href="#stories" className="pl-story" style={{ background: s.bg }}>
                <i className="pl-story__dot" />
                <h3>{s.t}</h3><p>{s.d}</p>
                <footer><b>{s.date}</b><span>{s.tag}</span><span>Read article ›</span></footer>
              </a>
            ))}
          </div>
        </section>

        <section className="pl-say pl-say--c">
          <p><span data-words>Pretty much everything about our chairs was made with the planet in mind</span></p>
          <div className="pl-say__cta"><small>We plant one tree for every order we ship</small><a href="#shop" className="pl-b">Make an order</a></div>
        </section>

        <section className="pl-faq" id="faq">
          <div className="pl-faq__card">
            <h2 className="pl-h2">FAQ</h2>
            <img src={U("1598300042247-d088f8ab3a91", 700)} alt="" loading="lazy" />
            <div><a href="#shop" className="pl-b">Order now</a><a href="#team" className="pl-b pl-b--w">About</a></div>
          </div>
          <div className="pl-faq__list">
            {FAQ.map(([q, a], i) => (
              <div key={q} className={`pl-q${faq === i ? " is-open" : ""}`}>
                <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>{q}<i>+</i></button>
                <div className="pl-q__a"><p>{a}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="pl-insta">
          <h2 className="pl-h2">Follow us on Instagram</h2>
          <div className="pl-insta__row">{INSTA.map((p) => (<a key={p.img} href="#top"><img src={U(p.img, 500)} alt="" loading="lazy" /><p>{p.t}</p><small>2 days ago</small></a>))}</div>
        </section>
      </main>

      <footer className="pl-foot">
        <span className="pl-logo">pello</span>
        <p>© 2026 Pello. A fictional brand built for the Motion Library. Photos: Unsplash.</p>
      </footer>

      <aside className={`pl-spec${spec !== null ? " is-open" : ""}`} aria-hidden={spec === null}>
        {spec !== null && (
          <>
            <button className="pl-spec__x" onClick={() => setSpec(null)} aria-label="Close">×</button>
            <img src={U(PRODUCTS[spec].img, 900)} alt="" />
            <h3>{PRODUCTS[spec].name}</h3>
            <p>Stackable, light enough to carry with one hand and strong enough for every day. Shell in recycled nylon, frame in recycled steel, made in Portugal.</p>
            <ul><li><span>Seat height</span><span>46 cm</span></li><li><span>Width</span><span>48 cm</span></li><li><span>Weight</span><span>4.2 kg</span></li><li><span>Warranty</span><span>5 years</span></li></ul>
            <button className="pl-b pl-b--full" onClick={() => { buy(spec); setSpec(null); }}>Add to bag, €{PRODUCTS[spec].from}</button>
          </>
        )}
      </aside>
      <div className={`pl-scrim${spec !== null ? " is-on" : ""}`} onClick={() => setSpec(null)} />
      <div className={`pl-toast${toast ? " is-on" : ""}`} role="status">{toast}</div>
    </div>
  );
}
