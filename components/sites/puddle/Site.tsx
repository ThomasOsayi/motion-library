"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

const Bottle = ({ c1 = "#ff4fc3", c2 = "#d7ff4a", label = "FURBOOST" }) => (
  <svg viewBox="0 0 160 360" className="pd-bottle" aria-hidden>
    <path d="M62 10h36v40H62z" fill={c1} /><path d="M50 30h50v16H50z" fill={c1} />
    <path d="M30 70q0-20 20-20h60q20 0 20 20v270q0 14-14 14H44q-14 0-14-14z" fill={c1} />
    <path d="M30 110h100v80q-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0z" fill={c2} />
    <text x="80" y="150" textAnchor="middle" fontSize="16" fontWeight="800" fill={c1} transform="rotate(-8 80 150)">PUDDLE</text>
    <text x="80" y="270" textAnchor="middle" fontSize="13" fontWeight="800" fill={c2}>{label}</text>
    <circle cx="80" cy="225" r="20" fill="none" stroke={c2} strokeWidth="3" /><circle cx="73" cy="221" r="2.5" fill={c2} /><circle cx="87" cy="221" r="2.5" fill={c2} /><path d="M72 231q8 6 16 0" stroke={c2} strokeWidth="2.5" fill="none" />
  </svg>
);
const ING = [
  (k: number) => <svg key={k} viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" fill="#6b3d1e" /><circle cx="30" cy="30" r="17" fill="#fff8ec" /><circle cx="30" cy="30" r="9" fill="#efe2c8" /></svg>,
  (k: number) => <svg key={k} viewBox="0 0 60 60"><path d="M30 56V24" stroke="#3f8a35" strokeWidth="3" />{[-50, -25, 0, 25, 50].map((r) => <path key={r} d="M30 50C26 34 28 18 30 6c2 12 4 28 0 44z" fill="#5cb04a" transform={`rotate(${r} 30 50)`} />)}</svg>,
  (k: number) => <svg key={k} viewBox="0 0 60 60">{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx="30" cy="14" rx="5" ry="13" fill="#ffb21f" transform={`rotate(${i * 36} 30 30)`} />)}<circle cx="30" cy="30" r="7" fill="#c2410c" /></svg>,
  (k: number) => <svg key={k} viewBox="0 0 60 60"><path d="M30 16c-14-8-26 4-24 18 2 16 14 22 24 18 10 4 22-2 24-18 2-14-10-26-24-18z" fill="#e8343a" /><path d="M30 16c0-6 4-10 8-11" stroke="#5b3a1e" strokeWidth="3" fill="none" /><path d="M34 10c6-4 12-2 14 0-6 4-10 3-14 0z" fill="#5cb04a" /></svg>,
  (k: number) => <svg key={k} viewBox="0 0 60 60">{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="30" cy="13" rx="4" ry="12" fill="#fff" stroke="#e7e7e7" transform={`rotate(${i * 30} 30 30)`} />)}<circle cx="30" cy="30" r="7" fill="#ffd21f" /></svg>,
];
const PRODS: [string, string, string, string][] = [
  ["Disco Wash 2-in-1", "Shampoo and conditioner in one", "1552053831-71594a27632d", "#ffb21f"],
  ["Jet Set Wipes", "For the dog on the go", "1587300003388-59208cc962cb", "#3fd6c8"],
  ["Paw Butter Balm", "Like lip balm, for paws and nose", "1543466835-00a7907e9de1", "#ff8a3d"],
  ["Weekend Spray", "Good smells for good dogs", "1558788353-f76d92427f16", "#7dd36b"],
  ["Face Cleanser", "Faces need washing too", "1666014920246-51aa3b6f5909", "#ff4fc3"],
  ["Puppy Party Wash", "Gentle for little ones", "1517849845537-4d257902454a", "#62b5ff"],
];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [cart, setCart] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".pd-hero h1", { y: 80, opacity: 0, duration: 1.2, ease: "power4.out", delay: 0.3 });
      gsap.from(".pd-hero .pd-bottle", { y: 300, rotate: -60, duration: 1.4, ease: "back.out(1.2)", delay: 0.2 });
      gsap.to(".pd-hero-img img", { scale: 1.12, yPercent: 8, ease: "none", scrollTrigger: { trigger: ".pd-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.from(".pd-wave path", { attr: { d: "M0 120C360 120 1080 120 1440 120V160H0z" }, duration: 1.4, ease: "elastic.out(1,.5)", scrollTrigger: { trigger: ".pd-wave", start: "top 90%" } });
      // pinned ingredient storm: the bottle spins in place while ingredients fly past at different depths
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".pd-ing", start: "top top", end: "+=1800", scrub: true, pin: ".pd-ing-in" } });
      tl.fromTo(".pd-ing .pd-bottle", { rotate: -12, scale: 0.7 }, { rotate: 12, scale: 1.05, ease: "none" }, 0);
      gsap.utils.toArray<HTMLElement>(".pd-fly").forEach((f) => { const d = Number(f.dataset.d); tl.fromTo(f, { y: 500 * d, rotate: -90 * d }, { y: -900 * d, rotate: 180 * d, ease: "none" }, 0); });
      gsap.from(".pd-card", { y: 80, opacity: 0, rotate: (i) => (i % 2 ? 3 : -3), duration: 0.9, stagger: 0.08, ease: "back.out(1.4)", scrollTrigger: { trigger: ".pd-grid", start: "top 80%" } });
      gsap.utils.toArray<HTMLElement>(".pd-blob").forEach((b) => gsap.to(b, { rotate: 360, duration: 30, ease: "none", repeat: -1 }));
      gsap.utils.toArray<HTMLElement>(".pd-float").forEach((f, i) => gsap.fromTo(f, { y: 160 + i * 40, rotate: i % 2 ? 8 : -8 }, { y: -120, rotate: i % 2 ? -4 : 4, ease: "none", scrollTrigger: { trigger: ".pd-social", start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.to(".pd-spark", { scale: 1.4, opacity: 0.4, duration: 1.2, stagger: { each: 0.3, repeat: -1, yoyo: true }, ease: "sine.inOut" });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="pd" ref={root}>
      <header className="pd-head"><a href="#" className="pd-logo"><span>PUDDLE</span><span>PUP CLUB</span></a><nav><a href="#">About us</a><a href="#">The science</a><a href="#" className="pd-shop">Shop now</a><span className="pd-cart">🛁<i>{cart}</i></span></nav></header>

      <section className="pd-hero">
        <figure className="pd-hero-img"><img src={U("1587300003388-59208cc962cb", 2000)} alt="" /></figure>
        <Bottle c1="#ffe94a" c2="#3fd6ff" label="DISCO WASH" />
        <h1>Vet-made grooming essentials for your best friend <small>(sample claim)</small></h1>
        <a href="#" className="pd-cta">Shop now</a>
        <svg className="pd-wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden><path d="M0 120C240 40 480 160 720 90S1200 20 1440 100V160H0z" fill="#8fe6ff" /></svg>
      </section>

      <section className="pd-ing">
        <div className="pd-ing-in">
          <div className="pd-ing-t"><h2>Non-toxic, no fuss</h2><p>Our formulas skip harsh stuff and stick to gentle ingredients. Sample copy: replace with reviewed product claims before launch.</p><a href="#" className="pd-btn">Our science</a></div>
          <Bottle />
          {Array.from({ length: 18 }, (_, k) => <span key={k} className="pd-fly" data-d={(0.6 + ((k * 37) % 10) / 10).toFixed(1)} style={{ left: `${(k * 53) % 92 + 3}%`, top: `${40 + ((k * 29) % 60)}%`, width: 64 + ((k * 17) % 60) }}>{ING[k % ING.length](k)}</span>)}
        </div>
      </section>

      <section className="pd-best">
        <h2>Meet our best in show</h2>
        <div className="pd-grid">{PRODS.map(([n, d, img, bg]) => <article key={n} className="pd-card"><figure style={{ background: bg }}><img src={U(img, 700)} alt="" /><span className="pd-mini"><Bottle c1="#ff4fc3" c2={bg} label="" /></span></figure><h3>{n}</h3><p>{d}</p><b>$00 <small>sample</small></b><button onClick={() => setCart(cart + 1)}>Add to cart</button></article>)}</div>
      </section>

      <section className="pd-all"><h2>Shop all</h2><div className="pd-all-g"><a href="#" className="pd-frame"><span className="pd-blob s1" /><img src={U("1552053831-71594a27632d", 700)} alt="" /></a><a href="#" className="pd-frame"><span className="pd-blob s2" /><img src={U("1517849845537-4d257902454a", 700)} alt="" /></a></div></section>

      <section className="pd-two">{[["Dogs deserve better", "Sample copy about choosing gentler ingredients for dogs.", "Our approach"], ["We give a yip", "Sample giving pledge placeholder. Add the real programme details.", "Giving back"]].map(([t, d, b]) => <article key={t}><h3>{t}</h3><p>{d}</p><a href="#" className="pd-btn">{b}</a></article>)}</section>

      <section className="pd-social">
        <h2>New-gen dog care = good vibes only</h2><p className="pd-ig"><a href="#">@puddlepupclub</a> for cute puppy content (sample handle)</p>
        {[["New-gen dog care has arrived", "1587300003388-59208cc962cb", "l"], ["", "1543466835-00a7907e9de1", "r"], ["Good for pups and the planet", "1558788353-f76d92427f16", "l2"], ["Join the club!", "1552053831-71594a27632d", "r2"]].map(([t, img, c]) => <figure key={img} className={`pd-float ${c}`}>{t && <figcaption>{t}</figcaption>}<img src={U(img, 600)} alt="" /></figure>)}
        {Array.from({ length: 8 }, (_, k) => <i key={k} className="pd-spark" style={{ left: `${(k * 41) % 90 + 5}%`, top: `${(k * 23) % 80 + 15}%` }}>✦</i>)}
      </section>

      <footer className="pd-foot"><div><a href="#">The science</a><a href="#">About us</a><a href="#">Giving back</a></div><div><a href="#">FAQ</a><a href="#">Shipping + returns</a><a href="#">Contact us</a></div><form onSubmit={(e) => e.preventDefault()}><b>Have a muddy dog? Join the club!</b><span><input placeholder="Email" /><button>Subscribe</button></span></form><p>© 2026 Puddle Pup Club, a fictional brand · Motion Library study</p></footer>
    </div>
  );
}
