"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { DiagonalFrame } from "@/lib/patterns/diagonal-frame";
import { printScatter, drawHairline } from "@/lib/patterns/print-scatter";
import { U, BRAND, FIGURES, HERO, PIECES, CATEGORIES, STUDIO, ARCHIVE, CONTACT, FOOTNOTE, type Piece } from "./content";

gsap.registerPlugin(ScrollTrigger);

type View = "home" | "shop" | "studio" | "archive";
const VIEWS: View[] = ["shop", "studio", "archive"];
const ease = "power3.inOut";
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* a piece card: photo fades in once decoded, measurements under it, "View" appears on hover */
function Product({ p, cta = true }: { p: Piece; cta?: boolean }) {
  const [ok, setOk] = useState(false);
  return (
    <a href="#" className="or-prod" onClick={(e) => e.preventDefault()}>
      <div className="or-prod-img">
        <img
          src={U(p.id, 640, 960)}
          alt={p.name}
          loading="lazy"
          decoding="async"
          ref={(el) => { if (el?.complete && el.naturalWidth && !ok) setOk(true); }}
          onLoad={() => setOk(true)}
          style={{ opacity: ok ? 1 : 0 }}
        />
      </div>
      <div className="or-prod-desc">
        <p>{p.name}</p>
        <p>{p.size}</p>
      </div>
      {cta && <span className="or-prod-cta">View</span>}
    </a>
  );
}

function Footer({ onTop }: { onTop: () => void }) {
  return (
    <footer className="or-foot">
      <div className="or-foot-details">
        <h3>{BRAND.full}, ©2026</h3>
        <div className="or-foot-detail">
          <h4>{BRAND.full}</h4>
          <div className="or-foot-info">
            <p>{CONTACT.tagline}</p>
            <a href="#" className="or-ul is-on" onClick={(e) => e.preventDefault()}>Shipping &amp; Returns</a>
          </div>
        </div>
        <div className="or-foot-detail">
          <h4>Contact</h4>
          <div className="or-foot-info"><span>E.</span><div><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></div>
          <div className="or-foot-info"><span>I.</span><div><a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.insta}</a></div></div>
        </div>
        <button className="or-foot-top" onClick={onTop}>
          <svg viewBox="0 0 8 10" aria-hidden><path d="M4 0 8 4.4 7.3 5.1 4.5 2.3V10h-1V2.3L.7 5.1 0 4.4Z" /></svg>
          <span>top</span>
        </button>
        <p className="or-foot-note">{FOOTNOTE}</p>
      </div>
      <div className="or-foot-vert" />
      <div className="or-foot-hor" />
    </footer>
  );
}

function Home() {
  return (
    <>
      <div className="or-hero">
        <div className="or-panel or-left"><h1><span>{BRAND.first}</span></h1></div>
        <div className="or-imagery">
          <DiagonalFrame className="or-vid" src={U(HERO.id, 1100, 880)} alt={HERO.alt} mat="5.5% 6.2%" eager />
        </div>
        <div className="or-panel or-right"><h1><span>{BRAND.second}</span></h1></div>
        <div className="or-vert or-vert-r" />
        <div className="or-vert or-vert-l" />
        <div className="or-hor" />
      </div>
      <section className="or-shop">
        <div className="or-grid">{PIECES.slice(0, 4).map((p) => <Product key={p.name} p={p} />)}</div>
      </section>
    </>
  );
}

function Shop() {
  const [cat, setCat] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const pick = (c: string | null) => {
    if (c === cat) return;
    const g = grid.current;
    if (!g || matchMedia("(prefers-reduced-motion: reduce)").matches) return setCat(c);
    gsap.to(g, { autoAlpha: 0, duration: 0.4, ease, onComplete: () => { setCat(c); gsap.to(g, { autoAlpha: 1, duration: 0.6, ease, delay: 0.05 }); } });
  };
  const list = cat ? PIECES.filter((p) => p.cat === cat) : PIECES;
  return (
    <section className="or-shopall">
      <header className="or-shop-head">
        <h2>{cat ?? "Shop all"}</h2>
        <span className="or-shop-count">{list.length}</span>
        <button className={`or-ul ${cat === null ? "is-on" : ""}`} onClick={() => pick(null)}>View all</button>
        <ul>
          {CATEGORIES.map((c) => (
            <li key={c}><button className={`or-ul ${cat === c ? "is-on" : ""}`} onClick={() => pick(c)}>{c}</button></li>
          ))}
        </ul>
      </header>
      <div className="or-grid or-grid-all" ref={grid}>
        {list.length ? list.map((p) => <Product key={p.name} p={p} />) : <p className="or-empty">Commissions open each spring. Write to us for a slot.</p>}
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section className="or-studio">
      <div className="or-studio-img">
        <DiagonalFrame src={U(STUDIO.portrait.id, 900, 1100)} alt={STUDIO.portrait.alt} className="or-studio-frame" />
      </div>
      <div className="or-studio-text">
        {STUDIO.sections.map((s) => (
          <div className="or-studio-sec" key={s.n}>
            <span className="or-n">{s.n}</span>
            <div>
              <h4>{s.h}</h4>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Archive() {
  return (
    <section className="or-archive">
      <div className="or-panel or-left or-arch-title"><h1><span>Archive</span></h1></div>
      <div className="or-arch-mid" />
      <div className="or-arch-list">
        {ARCHIVE.map((a, i) => (
          <figure key={a.name} className="or-arch-item">
            <DiagonalFrame src={U(a.id, 900, 1000)} alt={a.name} className="or-arch-frame" />
            <figcaption><span>{i + 1}</span>{a.name}, {a.year}</figcaption>
          </figure>
        ))}
      </div>
      <div className="or-vert or-vert-r" />
      <div className="or-vert or-vert-l" />
    </section>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const pre = useRef<HTMLDivElement>(null);
  const lenis = useRef<Lenis | null>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const busy = useRef(false);
  const [view, setView] = useState<View>("home");
  const [intro, setIntro] = useState(true);
  const [menu, setMenu] = useState(false);

  /* ---------- loader: fader, hairline, the scattered prints, then the page assembles out of the centre ---------- */
  useIso(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 480px)").matches;
    const u = innerWidth / 1920;
    let alive = true;

    if (desk && !RM) {
      lenis.current = new Lenis({ lerp: 0.1 });
      const raf = (t: number) => lenis.current?.raf(t * 1000);
      gsap.ticker.add(raf);
      lenis.current.on("scroll", ScrollTrigger.update);
      lenis.current.stop();
      R.dataset.raf = "1";
      (R as unknown as { _raf: typeof raf })._raf = raf;
    }

    const navLis = R.querySelectorAll(".or-nav-main li");
    const navEnds = R.querySelectorAll(".or-logo, .or-inquire");
    const navIntro = gsap.timeline({ paused: true })
      .fromTo(navLis, { autoAlpha: 0 }, { autoAlpha: 1, stagger: { from: "center", amount: 0.1 }, duration: 0.6, ease: "power2.inOut" }, 0.2)
      .fromTo(navEnds, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "power2.inOut" }, 0.8);
    const shop = R.querySelector<HTMLElement>(".or-shop");
    const done = () => {
      if (!alive) return;
      setIntro(false);
      lenis.current?.start();
      R.classList.remove("is-intro");
    };

    if (RM) {
      gsap.set([navLis, navEnds], { autoAlpha: 1 });
      done();
      return () => { alive = false; };
    }

    const items = gsap.utils.toArray<HTMLElement>(".or-pre li", pre.current);
    const images = gsap.utils.toArray<HTMLElement>(".or-pre .or-fig", pre.current);
    const frame = R.querySelector<HTMLElement>(".or-vid");
    const line = R.querySelector<HTMLElement>(".or-hero .or-hor");
    const tl = printScatter({
      items, images, unit: u, assemble: desk, overlay: pre.current,
      frame, line, navLine: R.querySelector<HTMLElement>(".or-nav-hor"),
      rules: [R.querySelector<HTMLElement>(".or-hero .or-vert-l")!, R.querySelector<HTMLElement>(".or-hero .or-vert-r")!],
      panels: [R.querySelector<HTMLElement>(".or-hero .or-left h1")!, R.querySelector<HTMLElement>(".or-hero .or-right h1")!],
    });
    if (shop && desk) gsap.set(shop, { autoAlpha: 0 });
    if (!desk) {
      // phones: the page waits under the prints and fades up with the nav as the overlay goes
      const pageEls = [page.current, R.querySelector(".or-nav")];
      tl.fromTo(pageEls, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease }, 2).call(() => { navIntro.play(); }, undefined, 2.2);
    }
    const hair = desk ? line : pre.current!.querySelector<HTMLElement>(".or-pre-line");
    if (hair) gsap.set(hair, { scaleX: 0 });

    const imgs = images.map((el) => el.querySelector("img")!).filter(Boolean);
    const ready = Promise.all([
      document.fonts?.ready,
      ...imgs.map((img) => (img.complete ? Promise.resolve() : new Promise<void>((r) => { img.onload = () => r(); img.onerror = () => r(); }))),
      new Promise((r) => setTimeout(r, 300)),
    ]);
    const timeout = new Promise((r) => setTimeout(r, 6000));
    const fade = gsap.to(pre.current!.querySelector(".or-pre-fader"), { autoAlpha: 0, duration: 0.6, ease });
    fade.then(() => {
      if (!alive) return;
      if (hair) drawHairline(hair);
      Promise.race([ready, timeout]).then(() => {
        if (!alive) return;
        tl.eventCallback("onComplete", () => {
          done();
          if (!desk) return;
          navIntro.play();
          if (shop) gsap.timeline().fromTo(shop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, ease }, 1.3).to(line, { y: 1, duration: 1, ease }, 1.3);
        });
        tl.play();
      });
    });

    return () => {
      alive = false;
      tl.kill(); fade.kill(); navIntro.kill();
      const raf = (R as unknown as { _raf?: (t: number) => void })._raf;
      if (raf) gsap.ticker.remove(raf);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  /* ---------- mobile menu timeline ---------- */
  useEffect(() => {
    const R = root.current!;
    menuTl.current = gsap.timeline({ paused: true })
      .set(R.querySelector(".or-mob"), { autoAlpha: 1 }, 0)
      .fromTo(R.querySelector(".or-mob-bg"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0)
      .fromTo(R.querySelectorAll(".or-mob li"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, stagger: 0.1, ease: "power2.inOut" }, 0.3)
      .fromTo(R.querySelector(".or-mob-foot"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power2.inOut" }, 1);
    return () => { menuTl.current?.kill(); };
  }, []);
  useEffect(() => {
    if (!menuTl.current) return;
    if (menu) menuTl.current.timeScale(1).play(); else menuTl.current.timeScale(1.6).reverse();
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  /* ---------- footer rules draw in, per view ---------- */
  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const hor = R.querySelector(".or-foot-hor"), vert = R.querySelector(".or-foot-vert");
      if (RM) { gsap.set([hor, vert], { scale: 1 }); return; }
      gsap.timeline({ scrollTrigger: { trigger: ".or-foot", start: "top 90%" } })
        .fromTo(hor, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease, transformOrigin: "left center" }, 0)
        .fromTo(vert, { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease, transformOrigin: "center top" }, 0.3);
    }, R);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(id); ctx.revert(); };
  }, [view]);

  /* ---------- page transition: the page fades out, the next one fades up from the top ---------- */
  const go = useCallback((v: View) => {
    setMenu(false);
    if (v === view || busy.current) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const P = page.current!;
    const swap = () => {
      lenis.current ? lenis.current.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
      setView(v);
      requestAnimationFrame(() => {
        if (RM) { busy.current = false; return; }
        const shop = P.querySelector(".or-shop");
        const tl = gsap.timeline({ onComplete: () => { busy.current = false; } }).fromTo(P, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease });
        if (shop) tl.fromTo(shop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, ease }, 0.2);
      });
    };
    busy.current = true;
    if (RM) return swap();
    gsap.to(P, { autoAlpha: 0, duration: 0.5, ease: "power1.out", onComplete: swap });
  }, [view]);

  const top = () => (lenis.current ? lenis.current.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: "smooth" }));
  const label = (v: View) => v[0].toUpperCase() + v.slice(1);

  return (
    <div className="oriel is-intro" ref={root}>
      {intro && (
        <div className="or-pre" ref={pre} aria-hidden>
          <div className="or-pre-fader" />
          <div className="or-pre-line" />
          {[0, 1].map((half) => (
            <div className={half ? "or-pre-bottom" : "or-pre-top"} key={half}>
              <ul>
                {FIGURES.slice(half * 4, half * 4 + 4).map((id, n) => (
                  <li key={id}>
                    <div className="or-fig"><img src={U(id, 520, 380)} alt="" /></div>
                    <p>
                      Fig. <span className="or-d">{half ? 8 - n : n + 1}</span>
                      <span className="or-m">{half ? 6 - n : n + 1}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <nav className={`or-nav ${menu ? "is-open" : ""}`}>
        <div className="or-nav-main">
          <a href="#" className={`or-logo or-ul ${view === "home" ? "is-on" : ""}`} onClick={(e) => { e.preventDefault(); go("home"); }}>
            <span>{BRAND.full}</span>
          </a>
          <ul>
            {VIEWS.map((v) => (
              <li key={v}>
                <a href="#" className={`or-ul ${view === v ? "is-on" : ""}`} onClick={(e) => { e.preventDefault(); go(v); }}>{label(v)}</a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${CONTACT.email}?subject=Inquiry`} className="or-inquire or-ul">Inquire</a>
          <button className="or-burger" aria-label="toggle menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <svg viewBox="0 0 16 12" className={menu ? "is-x" : ""} aria-hidden>
              <rect className="or-bl or-bl-t" y="0" width="16" height="1" />
              <rect className="or-bl or-bl-m" y="5.5" width="16" height="1" />
              <rect className="or-bl or-bl-b" y="11" width="16" height="1" />
            </svg>
          </button>
        </div>
        <div className="or-mob">
          <ul>
            {(["home", ...VIEWS] as View[]).map((v) => (
              <li key={v}>
                <a href="#" className={`or-ul ${view === v ? "is-on" : ""}`} onClick={(e) => { e.preventDefault(); go(v); }}>
                  {v === "home" ? BRAND.short : label(v)}
                </a>
              </li>
            ))}
          </ul>
          <div className="or-mob-foot">
            <a href="#" onClick={(e) => e.preventDefault()}>Shipping &amp; Returns</a>
            <a href="#" onClick={(e) => e.preventDefault()}>FAQ</a>
          </div>
          <div className="or-mob-bg" />
        </div>
        <div className="or-nav-hor" />
      </nav>

      <main className={`or-page or-v-${view}`} ref={page}>
        {view === "home" && <Home />}
        {view === "shop" && <Shop />}
        {view === "studio" && <Studio />}
        {view === "archive" && <Archive />}
        <Footer onTop={top} />
      </main>
    </div>
  );
}
