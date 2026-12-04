"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, ETHOS, VALUES, ARTISTS, STYLES, FAQ, WORK } from "./content";
import { FLASH, Rose, Heart, Moth, Dagger } from "./flash";

gsap.registerPlugin(ScrollTrigger);

const NAV_L = ["Home", "Gallery", "Find the shop"];
const NAV_R = ["Artists", "Styles", "Contact"];

function TarotFrame() {
  return (
    <svg className="vs-tframe" viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden>
      <rect x="8" y="8" width="284" height="404" rx="10" />
      <rect x="18" y="18" width="264" height="384" rx="6" />
      <path d="M150 18v20M150 382v20M18 210h16M266 210h16" />
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);
  const [faq, setFaq] = useState(-1);
  const [menu, setMenu] = useState(false);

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

    // hero: moving the cursor leaves a trail of flash drawings that pop and fade
    const hero = R.querySelector<HTMLElement>(".vs-hero")!;
    const items = Array.from(trail.current!.children) as HTMLElement[];
    let k = 0; let lx = -999; let ly = -999;
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const x = e.clientX - r.left; const y = e.clientY - r.top;
      if (Math.hypot(x - lx, y - ly) < 110) return;
      lx = x; ly = y;
      const el = items[k++ % items.length];
      gsap.killTweensOf(el);
      gsap.set(el, { x: x - 115, y: y - 160, opacity: 1, scale: 0.6, rotate: gsap.utils.random(-14, 14), zIndex: k });
      gsap.to(el, { scale: 1, duration: 0.5, ease: "back.out(2)" });
      gsap.to(el, { opacity: 0, scale: 0.92, duration: 0.7, delay: 1.1, ease: "power2.in" });
    };
    if (FINE && !RM) hero.addEventListener("pointermove", move);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: ".vs-ethos", start: "top 40px", end: "bottom 40px", toggleClass: { targets: ".vs-head", className: "is-dark" } });
      ScrollTrigger.create({ trigger: ".vs-foot", start: "top 40px", end: "max", toggleClass: { targets: ".vs-head", className: "is-dark" } });
      if (RM) return;

      gsap.from(".vs-word span", { yPercent: 110, duration: 1.3, stagger: 0.06, ease: "power4.out", delay: 0.2 });
      gsap.from(".vs-hero-flash > *", { opacity: 0, scale: 0.85, duration: 1.4, stagger: 0.08, ease: "power3.out", delay: 0.3 });
      gsap.from(".vs-tag", { opacity: 0, y: 10, duration: 1, delay: 0.8 });

      gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
        const d = +el.dataset.par!;
        gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".vs-ethos-t .vs-w", { opacity: 0.15, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".vs-ethos-t", start: "top 80%", end: "bottom 50%", scrub: true } });

      // values: the list rolls through one word at a time while pinned
      ScrollTrigger.create({
        trigger: ".vs-values", start: "top top", end: "bottom bottom",
        onUpdate: (s) => setVal(Math.min(VALUES.length - 1, Math.floor(s.progress * VALUES.length))),
      });
      gsap.fromTo(".vs-marq", { xPercent: 10 }, { xPercent: -40, ease: "none", scrollTrigger: { trigger: ".vs-marq", start: "top bottom", end: "bottom top", scrub: true } });

      mm.add("(min-width: 900px)", () => {
        // artist cards stack: each earlier card shrinks back as the next slides over it
        const cards = gsap.utils.toArray<HTMLElement>(".vs-card");
        cards.forEach((c, i) => {
          if (i === cards.length - 1) return;
          gsap.to(c, { scale: 0.92, filter: "brightness(0.8)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 80px", scrub: true } });
        });
        gsap.utils.toArray<HTMLElement>(".vs-card-name .vs-f").forEach((el) => {
          gsap.from(el, { yPercent: 40, opacity: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 50%", scrub: true } });
        });

        // tarot cards fan in
        gsap.from(".vs-tarot", { y: 200, rotate: 0, opacity: 0, stagger: 0.08, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".vs-tarots", start: "top 85%" } });

        // story card spins while pinned and the side cards slide in
        const tt = gsap.timeline({ scrollTrigger: { trigger: ".vs-story", start: "top top", end: "bottom bottom", scrub: true } });
        tt.fromTo(".vs-deck", { rotateY: 0, rotateZ: -8 }, { rotateY: 360, rotateZ: 0, ease: "none", duration: 1 }, 0)
          .fromTo(".vs-side-l", { x: -500, rotate: -30 }, { x: 0, rotate: -12, ease: "power2.out", duration: 0.6 }, 0.2)
          .fromTo(".vs-side-r", { x: 500, rotate: 30 }, { x: 0, rotate: 12, ease: "power2.out", duration: 0.6 }, 0.2)
          .fromTo(".vs-story-a", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0)
          .fromTo(".vs-story-b", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.4);

        // love: giant words stay put while the cards drift past at their own speeds
        gsap.utils.toArray<HTMLElement>(".vs-review").forEach((el, i) => {
          gsap.fromTo(el, { y: 160 + (i % 3) * 80, rotate: [-6, 5, -3, 7, -5, 4][i] }, { y: -200 - (i % 2) * 120, rotate: [-2, 2, 1, 3, -1, 0][i], ease: "none", scrollTrigger: { trigger: ".vs-love", start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      gsap.from(".vs-faq-h span", { yPercent: 100, opacity: 0, duration: 1.2, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: ".vs-faq", start: "top 70%" } });
      gsap.from(".vs-foot-word span", { yPercent: 100, duration: 1.2, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: ".vs-foot-word", start: "top 95%" } });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { hero.removeEventListener("pointermove", move); ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const words = (t: string) => t.split(" ").map((w, i) => <span key={i}><span className="vs-w">{w}</span>{" "}</span>);

  return (
    <div className="vs" ref={root}>
      <header className="vs-head">
        <nav className="vs-nl">{NAV_L.map((n) => <a key={n} href="#">{n}</a>)}</nav>
        <a href="#" className="vs-logo">VESPER</a>
        <nav className="vs-nr">{NAV_R.map((n) => <a key={n} href="#">{n}</a>)}</nav>
        <button className="vs-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><i /></button>
      </header>
      {menu && <nav className="vs-mmenu">{[...NAV_L, ...NAV_R].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}</nav>}
      <a href="#" className="vs-book"><i />Book a Session<i /></a>

      <section className="vs-hero">
        <div className="vs-hero-flash">
          <Rose className="h1" /><Moth className="h2" /><Heart className="h3" /><Dagger className="h4" /><Rose className="h5" /><Heart className="h6" /><Moth className="h7" />
        </div>
        <div className="vs-trail" ref={trail}>{Array.from({ length: 12 }, (_, i) => { const F = FLASH[i % FLASH.length]; return <div key={i}><F /></div>; })}</div>
        <p className="vs-tag"><svg viewBox="0 0 40 10" aria-hidden><path d="M2 6c6-6 10 4 16-2M22 4c6 6 10-4 16 2" /></svg>Tattoo studio · Hackney, London<svg viewBox="0 0 40 10" aria-hidden><path d="M2 6c6-6 10 4 16-2M22 4c6 6 10-4 16 2" /></svg></p>
        <h1 className="vs-word" aria-label="Vesper">{"VESPER".split("").map((c, i) => <span key={i}>{c}</span>)}</h1>
      </section>

      <section className="vs-ethos">
        <div className="vs-ethos-card">
          <img data-par="60" className="e1" src={U(ETHOS[0], 600)} alt="" />
          <img data-par="-40" className="e2" src={U(ETHOS[1], 600)} alt="" />
          <img data-par="90" className="e3" src={U(ETHOS[2], 600)} alt="" />
          <img data-par="-70" className="e4" src={U(ETHOS[3], 600)} alt="" />
          <p className="vs-lab">Our ethos</p>
          <p className="vs-ethos-t">{words("We started Vesper to bring a sense of safety, acceptance and community to the tattoo culture")}</p>
        </div>
      </section>

      <section className="vs-values">
        <div className="vs-values-stage">
          <Rose className="c1" /><Heart className="c2" /><Moth className="c3" /><Dagger className="c4" />
          <span className="vs-v-lab">What we&rsquo;re built on</span>
          <div className="vs-v-list" style={{ transform: `translateY(${-val * 104}px)` }}>
            {VALUES.map((v, i) => <span key={v.w} className={i === val ? "is-on" : ""}>{v.w}</span>)}
          </div>
          <span className="vs-v-cap" key={val}>{VALUES[val].c}</span>
        </div>
      </section>

      <div className="vs-marq-w"><p className="vs-marq">Meet the Artists · Meet the Artists · Meet the Artists</p></div>

      <section className="vs-artists">
        {ARTISTS.map((a) => (
          <article key={a.f} className={`vs-card is-${a.bg}`}>
            <div className="vs-card-top"><span>Tattoo Artist</span><span>Vesper</span></div>
            <p className="vs-card-styles">{a.styles.map((s, i) => <span key={s}>{i > 0 && <i>·</i>}{s}</span>)}</p>
            <h2 className="vs-card-name"><span className="vs-f">{a.f}</span> <span>{a.l}</span></h2>
            <img src={U(a.img, 900)} alt="" />
            <p className="vs-card-bio">{a.bio}</p>
            <p className="vs-card-q">{a.q}</p>
          </article>
        ))}
        <div className="vs-tarots">
          {ARTISTS.map((a, i) => (
            <a key={a.f} href="#" className={`vs-tarot t${i}`}>
              <TarotFrame />
              <span className="vs-tarot-n">{a.n}</span><span className="vs-tarot-l">Tattoo artist</span>
              <img src={U(a.img, 600)} alt="" />
              <strong>{a.f} {a.l}</strong>
              <em>{a.styles.slice(0, 2).join(" · ")}</em>
            </a>
          ))}
        </div>
      </section>

      <section className="vs-styles">
        <div className="vs-styles-head"><span>Vibe</span><h2>What we do, all under one roof</h2><span>Artist</span></div>
        {STYLES.map((s) => (
          <a key={s.s} href="#" className="vs-style">
            <span className="vs-tags">{s.tags.map((t) => <i key={t}>{t}</i>)}</span>
            <h3>{s.s}</h3>
            <span className="vs-avs">{s.a.map((n) => <img key={n} src={U(ARTISTS[n].img, 80)} alt="" />)}</span>
            <img className="vs-peek l" src={U(s.imgs[0], 500)} alt="" />
            <img className="vs-peek r" src={U(s.imgs[1], 500)} alt="" />
          </a>
        ))}
      </section>

      <section className="vs-story">
        <div className="vs-story-stage">
          <p className="vs-story-a">Your Stories,</p>
          <div className="vs-side-l vs-mini"><TarotFrame /><Rose /></div>
          <div className="vs-side-r vs-mini"><TarotFrame /><Moth /></div>
          <div className="vs-deck"><div className="vs-deck-face"><span>Vesper</span><b>V</b><span>Hackney</span></div></div>
          <p className="vs-story-b">Our Tradition</p>
        </div>
      </section>

      <section className="vs-love">
        <div className="vs-lines" aria-hidden>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
        <div className="vs-love-words"><p>Labour</p><p>of</p><p>Love</p></div>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className={`vs-review r${i}`}>
            <span className="vs-qm">&ldquo;</span><span className="vs-rn">N°0{i + 1}</span>
            <p>Review placeholder. A real client&rsquo;s words go here, quoted with their permission.</p>
            <div><b>Client name</b><small>Sample</small></div>
          </div>
        ))}
      </section>

      <section className="vs-faq">
        <div className="vs-lines vs-lines-top" aria-hidden>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
        <h2 className="vs-faq-h"><span>Got a</span><span>question?</span></h2>
        <div className="vs-acc">
          {FAQ.map((f, i) => (
            <div key={f.q} className={`vs-qa${faq === i ? " is-open" : ""}`}>
              <button onClick={() => setFaq(faq === i ? -1 : i)}>{f.q}<i /></button>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="vs-work">
        <span className="vs-work-lab">Selected work</span>
        <p className="vs-work-t">A tattoo is worn long before it is explained. It is how people read you, remember you, and recognise you. <em>We make the ones worth wearing.</em></p>
        <div className="vs-strips">
          {WORK.map((w, i) => (
            <a key={w} href="#" className="vs-strip"><img src={U(w, 800)} alt="" /><span>{ARTISTS[i % 4].f} {ARTISTS[i % 4].l}</span></a>
          ))}
        </div>
      </section>

      <footer className="vs-foot">
        <div className="vs-foot-cols">
          <div><p className="vs-fl">(Pages)</p><nav className="vs-pages">{["Gallery", "Find the Shop", "Artists", "Styles"].map((n) => <a key={n} href="#">{n}</a>)}</nav></div>
          <div><p className="vs-fl">(Styles)</p>{["Fine line", "Ornamental", "Illustrative", "Neo traditional", "Black & grey"].map((n) => <p key={n} className="vs-fs"><b>{n}</b> tattoo</p>)}</div>
          <div><p className="vs-fl">(Contact)</p><p className="vs-open"><i />Opening hours on request</p><p>Bespoke tattoos for people<br />with stories to tell.</p><p>00 Example Road, London</p><p>Instagram<br />TikTok<br />Facebook</p></div>
        </div>
        <h2 className="vs-foot-word" aria-label="Vesper">{"VESPER".split("").map((c, i) => <span key={i}>{c}</span>)}</h2>
        <p className="vs-foot-sub">Tattoo London</p>
        <div className="vs-foot-bot"><span>A fictional studio, built as a Motion Library study</span><span>Privacy Policy · Terms &amp; Conditions</span></div>
      </footer>
    </div>
  );
}
