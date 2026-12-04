"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { depthField } from "@/lib/patterns/depth-field";
import { dragMarquee } from "@/lib/patterns/drag-marquee";
import { U, HERO, INTRO, LODGES, CAMPS, GALLERY, STORY, SCATTER, PEOPLE, PLAN, MENU } from "./content";

gsap.registerPlugin(ScrollTrigger);

const Arrow = () => <svg viewBox="0 0 14 10" width="12" aria-hidden="true"><path d="M0 5h12M8 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>;
function Btn({ label, href = "#", dark = false, onClick }: { label: string; href?: string; dark?: boolean; onClick?: () => void }) {
  const inner = (<><span>{label}</span><i><Arrow /></i></>);
  const cls = `mk-btn${dark ? " mk-btn--dark" : ""}`;
  return onClick ? <button className={cls} onClick={onClick}>{inner}</button> : <a href={href} className={cls}>{inner}</a>;
}

function Cards({ list, label, text, id }: { list: typeof LODGES; label: string; text: string; id?: string }) {
  return (
    <div className="mk-group" id={id}>
      <p className="mk-label">{label}</p>
      <p className="mk-small mk-group__t">{text}</p>
      <div className="mk-cards">
        {list.map((c) => (
          <a key={c.name} href="#plan" className="mk-card">
            <span className="mk-card__img"><img src={U(c.img, 900)} alt="" loading="lazy" />{"soon" in c && c.soon && <em>A new chapter, opening 2027</em>}<span className="mk-veil" /></span>
            <span className="mk-card__name">{c.name}</span>
          </a>
        ))}
      </div>
    </div>
  
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [hover, setHover] = useState(0);
  const [enq, setEnq] = useState(false);
  const [sent, setSent] = useState(false);
  const [g, setG] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const $ = (s: string) => R.querySelector<HTMLElement>(s)!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.3 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    (window as unknown as { __mkLenis?: Lenis | null }).__mkLenis = lenis;

    kills.push(depthField($(".mk-scatter"), { range: 180, lean: 14, fade: false }));
    kills.push(dragMarquee($(".mk-people__track"), { speed: 30, pauseOnHover: true }));

    // split paragraphs marked data-fill into words for the scroll fill
    R.querySelectorAll<HTMLElement>("[data-fill]").forEach((p) => {
      if (p.dataset.done) return; p.dataset.done = "1";
      p.innerHTML = (p.textContent || "").split(" ").map((w) => `<span class="mk-fw">${w}</span>`).join(" ");
    });

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".mk-hero__l1, .mk-hero__l2", { yPercent: 60, autoAlpha: 0, duration: 1.8, stagger: 0.18, ease: "expo.out", delay: 0.2 });
      gsap.from(".mk-hero__side > *", { y: 20, autoAlpha: 0, duration: 1.2, stagger: 0.1, delay: 0.9, ease: "power3.out" });
      gsap.fromTo(".mk-hero__img", { scale: 1.15 }, { scale: 1, duration: 2.6, ease: "power2.out" });
      gsap.to(".mk-hero__img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".mk-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-fill]").forEach((p) => {
        gsap.fromTo(p.querySelectorAll(".mk-fw"), { opacity: 0.18 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: p, start: "top 80%", end: "bottom 50%", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
        const v = +(el.dataset.par || 0.1);
        gsap.fromTo(el, { yPercent: v * 100 }, { yPercent: -v * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // image cards: a cream veil slides off as each enters (box resize, not clip-path)
      gsap.utils.toArray<HTMLElement>(".mk-veil").forEach((v) => {
        gsap.to(v, { height: 0, duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: v.parentElement!, start: "top 85%" } });
      });
      gsap.from(".mk-quote p", { y: 40, autoAlpha: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".mk-quote", start: "top 75%" } });
      gsap.from(".mk-plan__c > *", { y: 30, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".mk-plan", start: "top 50%" } });
    }, R);
    kills.push(() => ctx.revert());

    // header turns dark over cream
    const hdr = $(".mk-hdr"), hero = $(".mk-hero");
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY, hb = hero.getBoundingClientRect().bottom;
      hdr.classList.toggle("is-cream", hb < 60);
      hdr.classList.toggle("is-hidden", y > lastY + 4 && y > innerHeight);
      if (y < lastY - 4) hdr.classList.remove("is-hidden");
      lastY = y;
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; e.preventDefault(); setMenu(false);
      const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const l = (window as unknown as { __mkLenis?: Lenis | null }).__mkLenis;
    const on = menu || enq;
    document.documentElement.classList.toggle("mk-locked", on);
    if (l) (on ? l.stop() : l.start());
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setEnq(false); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [menu, enq]);

  // gallery cursor: left half = previous, right half = next
  const [gSide, setGSide] = useState<"prev" | "next">("next");
  const gRef = useRef<HTMLDivElement>(null);
  const gCur = useRef<HTMLSpanElement>(null);
  const onGMove = (e: React.PointerEvent) => {
    const r = gRef.current!.getBoundingClientRect();
    setGSide(e.clientX < r.left + r.width / 2 ? "prev" : "next");
    if (gCur.current) gCur.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
  };
  const gGo = (d: number) => setG((v) => (v + d + GALLERY.length) % GALLERY.length);

  return (
    <div className="mareka" ref={root}>
      <header className="mk-hdr">
        <button onClick={() => setMenu(true)} className="mk-hdr__btn">Menu</button>
        <a href="#top" className="mk-word" aria-label="Mareka River Collection"><span>Mareka</span><span>River</span><small>Collection</small></a>
        <button onClick={() => { setSent(false); setEnq(true); }} className="mk-hdr__btn">Enquire</button>
      </header>

      <div className={`mk-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        <button className="mk-hdr__btn mk-menu__x" onClick={() => setMenu(false)}>Close</button>
        <div className="mk-menu__imgs">{MENU.map((m, i) => <img key={m.t} src={U(m.img, 1000)} alt="" className={i === hover ? "is-on" : ""} />)}</div>
        <nav>{MENU.map((m, i) => <a key={m.t} href={m.h} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={menu ? 0 : -1}><small>0{i + 1}</small>{m.t}</a>)}</nav>
      </div>

      <main id="top">
        <section className="mk-hero">
          <img className="mk-hero__img" src={U(HERO, 2400)} alt="An elephant moving through tall summer grass" />
          <div className="mk-hero__shade" />
          <h1 className="mk-hero__t"><span className="mk-hero__l1">A river</span><span className="mk-hero__l2">of plenty</span></h1>
          <div className="mk-hero__side">
            <p>A rare chance to experience, and help protect, one of Africa&apos;s richest river wildernesses.</p>
            <Btn label="Explore the collection" href="#lodges" />
          </div>
          <a href="#gallery" className="mk-play">Watch the film</a>
        </section>
        <div className="mk-beads" aria-hidden="true" />

        <section className="mk-intro">
          <p className="mk-label">A thriving wilderness</p>
          <p className="mk-lead">Along one of the most wildlife-rich stretches of the Mareka River, the collection brings together three lodges and three camps. This land has been protected for nearly a century and now begins a new chapter of careful stewardship.</p>
          <p className="mk-small mk-intro__s">We stand for a balance where people and wildlife thrive together. Rooted in partnership with the neighbouring villages, our belief is simple: when the community prospers, so does the wilderness.</p>
          <figure className="mk-intro__a"><div data-par="0.08"><img src={U(INTRO.leopard, 900)} alt="A leopard on a fallen tree" loading="lazy" /></div></figure>
          <figure className="mk-intro__b"><div data-par="0.05"><img src={U(INTRO.elephants, 1000)} alt="A family of elephants on short grass" loading="lazy" /></div></figure>
        </section>

        <section className="mk-acc" id="lodges">
          <p className="mk-label">Accommodation</p>
          <p className="mk-green" data-fill>Our lodges and camps each offer a distinct expression of the wilderness, from earthy, nostalgic charm to quiet contemporary comfort. Set along the river, this land is known for what it draws so easily: an extraordinary abundance of wildlife, and from every deck a front row seat to it.</p>
          <Cards list={LODGES} label="Lodges" text="Three lodges with generous suites that open onto the river, private plunge pools, indoor and outdoor showers and wide living areas. Small game drives let guests watch wildlife at their own pace." />
          <Cards list={CAMPS} label="Camps" text="Three camps shaped by light-footprint design and a timeless safari feel. Each one balances comfort and immersion with shared fire decks, long tables and an easy pace that suits the setting." />
        </section>

        <section className="mk-quote">
          <p>&ldquo;You learn to read this place slowly. The river tells you where everything will be by morning, if you are patient enough to listen.&rdquo;</p>
          <small><b>Head guide,</b> Mareka River Lodge</small>
        </section>

        <section className="mk-gallery" id="gallery">
          <div className="mk-gallery__frame" ref={gRef} onPointerMove={onGMove} onClick={() => gGo(gSide === "next" ? 1 : -1)} role="region" aria-label="Wildlife gallery">
            {GALLERY.map((p, i) => <img key={p.img} src={U(p.img, 2000)} alt={p.cap} className={i === g ? "is-on" : ""} loading={i ? "lazy" : undefined} />)}
            <span className="mk-gallery__cur" ref={gCur} aria-hidden="true">{gSide === "next" ? "Next" : "Prev"}</span>
            <span className="mk-gallery__n">{g + 1} / {GALLERY.length}</span>
            <span className="mk-gallery__cap">{GALLERY[g].cap}</span>
          </div>
          <div className="mk-gallery__btns"><button onClick={() => gGo(-1)} aria-label="Previous photo">←</button><button onClick={() => gGo(1)} aria-label="Next photo">→</button></div>
        </section>

        <section className="mk-story" id="story">
          <p className="mk-label">Our story</p>
          <p className="mk-lead">With roots reaching back to 1931, ours is a story of stewardship, partnership and respect for nature, guided by an old idea from these hills: to live in deep harmony with the land.</p>
          <div className="mk-story__imgs">
            <figure><img src={U(STORY[0], 700)} alt="" loading="lazy" /><span className="mk-veil" /></figure>
            <div><figure><img src={U(STORY[1], 600)} alt="" loading="lazy" /><span className="mk-veil" /></figure><p className="mk-small">Today, under shared community ownership, the collection keeps protecting its wilderness and the people who call it home.</p><Btn label="Read our story" dark /></div>
          </div>
        </section>

        <section className="mk-scatter" id="conservation">
          {SCATTER.map((s) => (
            <figure key={s.img} data-depth={s.d} style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%` }}><div><img src={U(s.img, 500)} alt="" loading="lazy" /></div></figure>
          ))}
          <div className="mk-scatter__c"><p className="mk-label">Conservation</p><h2>Keeping life in balance</h2><Btn label="Learn about our work" dark /></div>
        </section>

        <section className="mk-community" id="community">
          <p className="mk-label">Community</p>
          <p className="mk-lead">Our purpose reaches beyond the land, to people. As a community-owned collection we work hand in hand with neighbouring villages and local partners to create lasting social and economic benefit.</p>
        </section>
        <div className="mk-people"><div className="mk-people__track">{PEOPLE.map((p) => <figure key={p.img}><img src={U(p.img, 600)} alt="" loading="lazy" draggable={false} /><figcaption>{p.name}</figcaption></figure>)}</div></div>

        <section className="mk-plan" id="plan">
          <img src={U(PLAN, 2400)} alt="Aerial view of a winding river through green floodplain" loading="lazy" />
          <div className="mk-plan__c">
            <p className="mk-label">Plan a trip</p>
            <p className="mk-lead">Our travel specialists shape every journey with care, from the first conversation to the drive home.</p>
            <p className="mk-small">Tell us how you like to travel, what you hope to see and when, and we will design an itinerary around you. Your safari starts here.</p>
            <Btn label="Plan your stay" onClick={() => { setSent(false); setEnq(true); }} />
          </div>
        </section>
      </main>

      <footer className="mk-foot">
        <p>© 2026 Mareka River Collection. A fictional brand built for the Motion Library.</p>
        <p><a href="#top">Privacy</a> &nbsp; <a href="#top">Terms</a></p>
        <p>Photos: Unsplash</p>
      </footer>

      <aside className={`mk-enq${enq ? " is-open" : ""}`} aria-hidden={!enq}>
        <button className="mk-hdr__btn mk-enq__x" onClick={() => setEnq(false)}>Close</button>
        {!sent ? (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <h2>Enquire</h2>
            <p className="mk-small">Share a few details and a travel specialist will reply within a day.</p>
            <label>Name<input required name="name" autoComplete="name" /></label>
            <label>Email<input required type="email" name="email" autoComplete="email" /></label>
            <label>Where would you like to stay?<select name="lodge">{[...LODGES, ...CAMPS].map((l) => <option key={l.name}>{l.name}</option>)}<option>Not sure yet</option></select></label>
            <div className="mk-enq__row"><label>Arrive<input type="date" name="from" /></label><label>Nights<input type="number" min="1" defaultValue="3" name="n" /></label></div>
            <button type="submit" className="mk-btn mk-btn--dark"><span>Send enquiry</span><i><Arrow /></i></button>
          </form>
        ) : (
          <div className="mk-enq__done"><h2>Thank you</h2><p className="mk-small">This is a demo, so nothing was sent. On a real site a specialist would now be in touch.</p></div>
        )}
      </aside>
      <div className={`mk-scrim${enq ? " is-on" : ""}`} onClick={() => setEnq(false)} />
    </div>
  );
}
