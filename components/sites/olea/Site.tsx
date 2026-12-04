"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, ROOMS, APTS, OBJECTS, AMENITIES } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Arch() {
  // original line drawing: an arched window with a sill, a lamp and a plant pot
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.4 };
  return (
    <svg viewBox="0 0 600 640" className="ol-arch" aria-hidden="true">
      <path {...s} d="M120 620 V260 A180 180 0 0 1 480 260 V620" />
      <path {...s} d="M150 620 V266 A150 150 0 0 1 450 266 V620" />
      <path {...s} d="M300 116 V620 M150 380 H450" />
      <path {...s} d="M90 620 H510 M70 640 H530" />
      <path {...s} d="M190 470 h70 v-14 h-70 z M200 456 q25 -60 50 0" />
      <circle {...s} cx="225" cy="420" r="18" />
      <path {...s} d="M380 520 l12 100 h46 l12 -100 z M392 520 q20 -80 -10 -120 M410 520 q-4 -90 30 -130 M426 520 q30 -60 10 -110" />
      <path {...s} d="M160 560 h110 M160 580 h110" />
    </svg>
  );
}

function Card({ a, onOpen }: { a: (typeof APTS)[number]; onOpen: (i: number) => void }) {
  const i = APTS.indexOf(a);
  return (
    <article className="ol-apt">
      <button className="ol-apt__img" onClick={() => onOpen(i)} aria-label={`${a.k} details`}><img src={U(a.img, 1000)} alt="" loading="lazy" /></button>
      <div className="ol-apt__row"><h3>{a.k}</h3><span><i>{a.guests} guests</i><i>{a.beds} bed{a.beds > 1 ? "s" : ""}</i><button onClick={() => onOpen(i)}>View listing ↗</button></span></div>
    </article>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  const [apt, setApt] = useState<number | null>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = (s: string) => R.querySelector<HTMLElement>(s)!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.25 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    (window as unknown as { __olLenis?: Lenis | null }).__olLenis = lenis;

    // split statements into words
    R.querySelectorAll<HTMLElement>("[data-fill]").forEach((p) => {
      if (p.dataset.done) return; p.dataset.done = "1";
      p.innerHTML = (p.textContent || "").split(" ").map((w) => `<span class="ol-w">${w}</span>`).join(" ");
    });

    const ctx = gsap.context(() => {
      // rooms: a pinned frame whose photo and labels change per third of the scroll
      ScrollTrigger.create({ trigger: ".ol-rooms", start: "top top", end: "bottom bottom", onUpdate: (s) => setRoom(Math.min(ROOMS.length - 1, Math.floor(s.progress * ROOMS.length))) });
      if (RM) return;
      // hero: CASA and OLEA drift apart and the photo sinks as you leave
      gsap.from(".ol-hero__w", { yPercent: 100, duration: 1.4, stagger: 0.12, ease: "expo.out", delay: 0.2 });
      gsap.from(".ol-hero__side > *", { y: 20, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "power3.out", delay: 0.8 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".ol-hero", start: "top top", end: "bottom top", scrub: true } });
      tl.to(".ol-hero__casa", { xPercent: -30, yPercent: -40, ease: "none" }, 0)
        .to(".ol-hero__olea", { xPercent: 30, yPercent: 40, ease: "none" }, 0)
        .to(".ol-hero__img", { scale: 1.12, yPercent: 12, ease: "none" }, 0)
        .to(".ol-hero__shade", { opacity: 0.7, ease: "none" }, 0);
      // word fills
      gsap.utils.toArray<HTMLElement>("[data-fill]").forEach((p) => {
        gsap.fromTo(p.querySelectorAll(".ol-w"), { opacity: 0.18 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: p, start: "top 75%", end: "bottom 45%", scrub: true } });
      });
      // apartments: two columns at different speeds
      gsap.fromTo(".ol-apts__col--b", { y: 160 }, { y: -160, ease: "none", scrollTrigger: { trigger: ".ol-apts", start: "top bottom", end: "bottom top", scrub: true } });
      ScrollTrigger.batch(".ol-apt", { start: "top 90%", onEnter: (b) => gsap.from(b, { y: 60, autoAlpha: 0, duration: 1.1, stagger: 0.1, ease: "power3.out", overwrite: true }) });
      // arch draws itself, objects float in
      const paths = gsap.utils.toArray<SVGGeometryElement>(".ol-arch *");
      paths.forEach((p) => { const L = p.getTotalLength?.() || 300; p.style.strokeDasharray = `${L}`; p.style.strokeDashoffset = `${L}`; });
      gsap.to(paths, { strokeDashoffset: 0, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".ol-home", start: "top 70%", end: "center 50%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".ol-obj").forEach((el, i) => {
        gsap.fromTo(el, { y: 120 + i * 40, rotate: [-8, 6, -4][i], autoAlpha: 0 }, { y: -20 * i, rotate: [-3, 2, -1][i], autoAlpha: 1, ease: "none", scrollTrigger: { trigger: ".ol-home", start: "top 80%", end: "center 40%", scrub: true } });
      });
      ScrollTrigger.batch(".ol-amen li", { start: "top 92%", onEnter: (b) => gsap.from(b, { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", overwrite: true }) });
    }, R);
    kills.push(() => ctx.revert());

    // header: logo appears once the big title has gone; theme follows the section under it
    const hdr = $(".ol-hdr");
    const lights = [...R.querySelectorAll<HTMLElement>("[data-light]")];
    const onScroll = () => {
      hdr.classList.toggle("is-logo", scrollY > innerHeight * 0.45);
      const y = 30;
      hdr.classList.toggle("is-light", lights.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; e.preventDefault(); setApt(null);
      const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const l = (window as unknown as { __olLenis?: Lenis | null }).__olLenis;
    const on = apt !== null;
    document.documentElement.classList.toggle("ol-locked", on);
    if (l) (on ? l.stop() : l.start());
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setApt(null); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [apt]);

  const colA = APTS.filter((_, i) => i % 2 === 0), colB = APTS.filter((_, i) => i % 2 === 1);
  return (
    <div className="olea" ref={root}>
      <header className="ol-hdr">
        <a href="#top" className="ol-hdr__logo">CASA OLEA</a>
        <nav><a href="#apartments">Apartments</a><a href="#host">About</a><a href="#contact">Contact</a><a href="#apartments" className="ol-book">Book now ↗</a></nav>
      </header>

      <main id="top">
        <section className="ol-hero">
          <img className="ol-hero__img" src={U(HERO, 2400)} alt="A warm living room with an armchair in evening light" />
          <div className="ol-hero__shade" />
          <h1 className="ol-hero__t"><span className="ol-hero__casa"><span className="ol-hero__w">CASA</span></span><span className="ol-hero__olea"><span className="ol-hero__w">OLEA</span></span></h1>
          <div className="ol-hero__side"><p>Boutique apartments in the<br />old town of Porto</p><a href="#apartments" className="ol-book">Book your stay ↗</a></div>
        </section>

        <section className="ol-state">
          <p data-fill>Between quiet minimalism and warm comfort, a place appears where you can arrive, breathe and let go.</p>
        </section>

        <section className="ol-rooms">
          <div className="ol-rooms__sticky">
            {ROOMS.map((r, i) => <img key={r.img} src={U(r.img, 2200)} alt="" className={i === room ? "is-on" : ""} loading="lazy" />)}
            <div className="ol-rooms__tags" key={room}><span>{ROOMS[room].a}</span><span>{ROOMS[room].b}</span></div>
            <div className="ol-rooms__dots">{ROOMS.map((r, i) => <i key={r.img} className={i === room ? "is-on" : ""} />)}</div>
          </div>
        </section>

        <section className="ol-apts" id="apartments">
          <div className="ol-apts__head"><h2>Six apartments, one way of hosting</h2><p>Every apartment is furnished by hand, with vintage pieces, soft light and the things you actually use.</p></div>
          <div className="ol-apts__grid">
            <div className="ol-apts__col">{colA.map((a) => <Card key={a.k} a={a} onOpen={setApt} />)}</div>
            <div className="ol-apts__col ol-apts__col--b">{colB.map((a) => <Card key={a.k} a={a} onOpen={setApt} />)}</div>
          </div>
        </section>

        <section className="ol-home">
          <Arch />
          {OBJECTS.map((id, i) => <img key={id} className={`ol-obj ol-obj--${i}`} src={U(id, 400)} alt="" loading="lazy" />)}
          <h2>Feel at home. Beautifully.</h2>
        </section>

        <section className="ol-host" id="host" data-light>
          <p data-fill>I believe a temporary home deserves just as much care as your own.</p>
          <p className="ol-host__sig">Lena, your host</p>
        </section>

        <section className="ol-amen" data-light>
          <h2>Everything you need, nothing you don&apos;t</h2>
          <ul>{AMENITIES.map(([a, b], i) => <li key={a}><small>0{i + 1}</small><b>{a}</b><span>{b}</span></li>)}</ul>
        </section>
      </main>

      <footer className="ol-foot" id="contact">
        <p className="ol-foot__big">CASA OLEA</p>
        <div><b>Stay</b><span>Rua das Flores, Porto</span><span>Check-in from 3pm</span></div>
        <div><b>Write</b><span>stay@casaolea.example</span><span>Replies within a day</span></div>
        <a href="#apartments" className="ol-book">Book now ↗</a>
        <p className="ol-foot__fine">© 2026 Casa Olea. A fictional brand built for the Motion Library. Photos: Unsplash.</p>
      </footer>

      <aside className={`ol-sheet${apt !== null ? " is-open" : ""}`} aria-hidden={apt === null} role="dialog">
        {apt !== null && (
          <>
            <button className="ol-sheet__x" onClick={() => setApt(null)} aria-label="Close">×</button>
            <img src={U(APTS[apt].img, 1400)} alt="" />
            <div className="ol-sheet__body">
              <h3>{APTS[apt].k}</h3>
              <p className="ol-sheet__chips"><span>{APTS[apt].guests} guests</span><span>{APTS[apt].beds} bed{APTS[apt].beds > 1 ? "s" : ""}</span><span>{APTS[apt].size}</span></p>
              <p>Tall windows, wooden floors and a kitchen you will actually cook in. Linen, towels and a welcome basket are waiting when you arrive.</p>
              <a href="#contact" className="ol-book">Check availability ↗</a>
            </div>
          </>
        )}
      </aside>
      <div className={`ol-scrim${apt !== null ? " is-on" : ""}`} onClick={() => setApt(null)} />
    </div>
  );
}
