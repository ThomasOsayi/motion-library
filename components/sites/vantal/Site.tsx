"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

// "film" frames scrubbed by scroll, standing in for the reference's scroll-driven video
const FILM = ["1536924430914-91f9e2041b83", "1548918901-9b31223c5c3a", "1556560957-f425eaa1e6b2", "1596993100471-c3905dafa78e", "1635500574974-114cb4f49759", "1713746834155-1d7a431db637"];
const PRODS: [string, string][] = [
  ["FORMA A1 001", "1588768897961-332c50c55d18"], ["FORMA A1 002", "1711223499758-8aef018b720e"], ["FORMA A1 003", "1710407625705-fe00b2ecf9e7"], ["FORMA A2 001", "1674835255169-8f4a0a514af7"],
  ["FORMA A2 002", "1686165862816-ed104011f9a9"], ["FORMA B1 001", "1634046873488-4c088fd62ed3"], ["FORMA B1 002", "1591843336309-cbf414ad7978"], ["FORMA B2 001", "1647895078643-45fbee45d51f"],
];
const CARDS: [string, string, string, string][] = [
  ["FORMA B2", "001", "1548918901-9b31223c5c3a", "#ececec"],
  ["FORMA A1", "003", "1578432156830-0ca0d7913b7f", "#d9d6d0"],
  ["FORMA B1", "004", "1599839509293-a346b218fdde", "#111"],
];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [frame, setFrame] = useState(0);
  const [cart, setCart] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      // pinned film: scroll scrubs through frames, each frame slowly pushing in
      ScrollTrigger.create({ trigger: ".vt-film", start: "top top", end: "bottom bottom", onUpdate: (s) => { setFrame(Math.min(FILM.length - 1, Math.floor(s.progress * FILM.length))); } });
      if (RM) return;
      gsap.fromTo(".vt-film-in", { scale: 1 }, { scale: 1.15, ease: "none", scrollTrigger: { trigger: ".vt-film", start: "top top", end: "bottom bottom", scrub: true } });
      // product strip slides sideways while pinned
      const strip = R.querySelector<HTMLElement>(".vt-strip")!;
      if (innerWidth >= 900) gsap.to(strip, { x: () => -(strip.scrollWidth - innerWidth + 30), ease: "none", scrollTrigger: { trigger: ".vt-list", start: "top top", end: () => `+=${strip.scrollWidth - innerWidth}`, scrub: true, pin: true, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".vt-card").forEach((c, i, all) => { if (i < all.length - 1) gsap.to(c.querySelector(".vt-card-in"), { scale: 0.9, filter: "brightness(.5)", ease: "none", scrollTrigger: { trigger: all[i + 1], start: "top bottom", end: "top top", scrub: true } }); gsap.from(c.querySelectorAll("h2 span"), { yPercent: 100, duration: 1, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: c, start: "top 60%" } }); });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="vt" ref={root}>
      <header className="vt-head"><a href="#" className="vt-logo"><svg viewBox="0 0 60 16" aria-hidden><path d="M2 2l8 12 8-12M24 8a6 6 0 1012 0 6 6 0 10-12 0M40 8a6 6 0 1012 0 6 6 0 10-12 0M36 8h4" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>VANTAL EYEWEAR</a><button className="vt-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /></button><nav><button>Search</button><button>Cart ({cart})</button></nav></header>
      <nav className={`vt-menu${menu ? " is-open" : ""}`}><div className="vt-menu-h"><span>Menu</span><button onClick={() => setMenu(false)}>Close</button></div>{["home", "shop", "login", "register", "about", "press", "privacy policy", "terms of service", "returns/exchanges", "size guide", "order/shipping", "contact us"].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}</nav>

      <section className="vt-film">
        <div className="vt-film-pin"><div className="vt-film-in">{FILM.map((f, i) => <img key={f} src={U(f, 2000)} alt="" className={i === frame ? "is-on" : ""} />)}</div><p className="vt-count">{String(frame + 1).padStart(2, "0")} / {String(FILM.length).padStart(2, "0")}</p></div>
      </section>

      <section className="vt-list">
        <div className="vt-list-h"><span>Style</span><a href="#">Shop the collection →</a></div>
        <div className="vt-strip">{PRODS.map(([n, img]) => <article key={n} className="vt-prod"><figure><img src={U(img, 700)} alt="" /><button onClick={() => setCart(cart + 1)}>Quick add +</button></figure><p><span>{n}</span><span>$000.00</span></p></article>)}</div>
      </section>

      {CARDS.map(([n, num, img, bg], i) => (
        <section key={n + num} className="vt-card" style={{ zIndex: i + 2 }}>
          <div className="vt-card-in" style={{ background: bg, color: bg === "#111" ? "#fff" : "#000" }}>
            <div className="vt-card-t"><p>Fashion frames with a sharp, sculpted profile. Sample product copy for this study.</p><h2><span>{n}</span><span>{num}</span></h2><a href="#" className="vt-shop">Shop now</a></div>
            <figure><img src={U(img, 1400)} alt="" /></figure>
          </div>
        </section>
      ))}

      <footer className="vt-foot"><p className="vt-big">VANTAL</p><div><a href="#">Instagram</a><a href="#">Press</a><a href="#">Contact</a></div><small>© 2026 Vantal Eyewear, a fictional brand · Motion Library study</small></footer>
      <a href="#" className="vt-badge" aria-label="Collection badge"><svg viewBox="0 0 100 100"><path d="M100 0v100H0z" fill="#ffe500" /><text x="62" y="78" fontSize="11" fontWeight="700" transform="rotate(-45 62 78)">NEW DROP</text></svg></a>
    </div>
  );
}
