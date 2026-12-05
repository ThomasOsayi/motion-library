"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const Mark = () => <svg className="kr-mark" viewBox="0 0 60 52" aria-hidden><path d="M8 50C18 30 26 12 30 2c4 10 12 28 22 48M30 2v48M18 30c8-2 16-2 24 0" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>;
const Fern = () => <svg className="kr-fern" viewBox="0 0 180 30" aria-hidden><path d="M0 15h180" stroke="currentColor" strokeWidth="1" />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${10 + i * 7} 15l-6 -${10 - i * 0.3}M${10 + i * 7} 15l-6 ${10 - i * 0.3}`} stroke="currentColor" strokeWidth=".8" fill="none" />)}</svg>;
const Explore = () => <span className="kr-exp"><i />EXPLORE</span>;
const Fronds = () => (
  <svg className="kr-fronds" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
    {[[120, 900, -30], [380, 920, 15], [1100, 910, -20], [1330, 900, 25], [760, 940, 5]].map(([x, y, r], k) => (
      <g key={k} transform={`translate(${x} ${y}) rotate(${r})`} fill="#3c5a3f" opacity=".85">
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={(i % 2 ? 1 : -1) * (30 + i * 4)} cy={-60 - i * 34} rx={70 - i * 3} ry="12" transform={`rotate(${(i % 2 ? -1 : 1) * 30} ${(i % 2 ? 1 : -1) * (30 + i * 4)} ${-60 - i * 34})`} />)}
        <rect x="-2" y="-460" width="4" height="460" />
      </g>
    ))}
  </svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".kr-word span", { yPercent: 60, opacity: 0, duration: 1.6, stagger: 0.07, ease: "power4.out", delay: 0.2 });
      gsap.from(".kr-bar, .kr-top", { opacity: 0, duration: 1.2, delay: 0.8 });
      // arches: each panel rises with a full round top that flattens as it reaches the top
      gsap.utils.toArray<HTMLElement>(".kr-arch").forEach((a) => gsap.fromTo(a, { borderTopLeftRadius: "50% 340px", borderTopRightRadius: "50% 340px", clipPath: "inset(0 6% 0 6%)" }, { borderTopLeftRadius: "50% 0px", borderTopRightRadius: "50% 0px", clipPath: "inset(0 0% 0 0%)", ease: "none", scrollTrigger: { trigger: a, start: "top bottom", end: "top 10%", scrub: true } }));
      gsap.utils.toArray<HTMLElement>(".kr-rise").forEach((el) => gsap.from(el.children, { y: 50, opacity: 0, duration: 1.2, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%" } }));
      if (innerWidth >= 900) gsap.fromTo(".kr-pw", { x: 0 }, { x: () => -(R.querySelector<HTMLElement>(".kr-pw")!.scrollWidth - innerWidth + 54), ease: "none", scrollTrigger: { trigger: ".kr-pw", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".kr-step h2", { yPercent: 40 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".kr-step", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".kr-serene > img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".kr-serene", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".kr-fronds", { yPercent: 18 }, { yPercent: -4, ease: "none", scrollTrigger: { trigger: ".kr-serene", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".kr-reach", { rotate: -18, y: 160 }, { rotate: -6, y: -40, ease: "none", scrollTrigger: { trigger: ".kr-serene", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".kr-promo.a", { rotate: -16, y: 200 }, { rotate: -5, y: -80, ease: "none", scrollTrigger: { trigger: ".kr-treats", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".kr-promo.b", { rotate: 16, y: 260 }, { rotate: 6, y: -60, ease: "none", scrollTrigger: { trigger: ".kr-treats", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".kr-arc path", { strokeDasharray: 1400, strokeDashoffset: 1400, duration: 2, ease: "power2.inOut", scrollTrigger: { trigger: ".kr-news", start: "top 70%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="kr" ref={root}>
      <button className="kr-side" onClick={() => setMenu(!menu)} aria-label="Menu"><span>{menu ? "CLOSE" : "MENU"}</span><i>≡</i></button>
      <nav className={`kr-menu${menu ? " is-open" : ""}`}>{["Home", "Our Menu", "Promotions", "Outlets", "Contact Us"].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}</nav>

      <section className="kr-hero">
        <div className="kr-hero-bg"><img src={U("1550426758-718ecd2ee558", 2200)} alt="" /></div>
        <div className="kr-top"><span className="kr-cell">WELLNESS AND SPA RETREAT</span><span className="kr-line" /><Mark /><span className="kr-line" /><a href="#" className="kr-cell">● OUR MENU</a><a href="#" className="kr-cell">● CONTACT US</a></div>
        <h1 className="kr-word" aria-label="Kirana">{"KiranA".split("").map((c, i) => <span key={i}>{c}</span>)}</h1>
        <div className="kr-bar"><Fern /><p>Unwind, restore and reconnect</p><span>SCROLL</span></div>
      </section>

      <section className="kr-green kr-arch">
        <div className="kr-rise">
          <h2 className="kr-h">Kirana Spa &amp; Wellness, your quiet spa and wellness retreat</h2>
          <p className="kr-it">Imagine a sanctuary where the wisdom of the past blends seamlessly with modern experiences</p>
          <p className="kr-s">All designed to nurture your well-being.</p>
        </div>
      </section>

      <section className="kr-brown">
        <div className="kr-mh"><span>TREATMENTS</span><a href="#">● BOOK A TREATMENT</a></div>
        <div className="kr-rise c"><h2 className="kr-h">Kirana menu</h2><p className="kr-s w">Choose from our range of spa treatments, from slow stone massage to body wraps and private steam rituals. (Sample menu copy.)</p></div>
        <div className="kr-pw">
          <article className="kr-p1"><figure><img src={U("1696841212541-449ca29397cc", 1600)} alt="" /></figure><div><h3 className="kr-h">Past wisdom</h3><p className="kr-s">Drawing on timeless traditions and age-old remedies, our therapies restore balance to body and mind.</p></div></article>
          <article className="kr-p2"><figure><img src={U("1757940113920-69e3686438d3", 1600)} alt="" /></figure><div><h3 className="kr-h">Modern experiences</h3><p className="kr-s">Blending new techniques with old rituals, we offer treatments made for the way people live now.</p></div></article>
        </div>
      </section>

      <section className="kr-step kr-arch"><h2 className="kr-h">Step into tranquility</h2><figure className="kr-win"><img src={U("1776763255459-99ddd8eebbfc", 800)} alt="" /></figure></section>

      <section className="kr-serene">
        <img src={U("1773924093206-9a433a14bb44", 2200)} alt="" />
        <div className="kr-rise"><h4 className="kr-it">Serene environment designed to soothe your mind and body</h4><p className="kr-s">All designed to nurture your well-being.</p></div>
        <Fronds />
        <a href="#" className="kr-reach"><span className="kr-it">Reach Us</span><i>→</i></a>
      </section>

      <section className="kr-treats">
        <p className="kr-s">Psst, here&rsquo;s a treat from us</p>
        <h2 className="kr-h big">Exclusive<br />treats</h2>
        <a href="#" className="kr-promo a"><figure><img src={U("1761470575018-135c213340eb", 900)} alt="" /></figure><div><h4 className="kr-it">Outlet Promotion</h4><Explore /></div></a>
        <a href="#" className="kr-promo b"><figure><img src={U("1604680124443-5610f57efe0d", 900)} alt="" /></figure><div><h4 className="kr-it">General Promotion</h4><Explore /></div></a>
      </section>

      <section className="kr-news kr-arch">
        <p className="kr-it sm">What&rsquo;s happening at Kirana</p>
        <a href="#" className="kr-ig"><svg viewBox="0 0 50 50" aria-hidden><rect x="3" y="3" width="44" height="44" rx="12" fill="none" stroke="currentColor" strokeWidth="2.5" /><circle cx="25" cy="25" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" /><circle cx="37" cy="13" r="2.5" fill="currentColor" /></svg><span className="kr-h">@kirana.spa</span><small>(sample handle)</small></a>
        <svg className="kr-arc" viewBox="0 0 1100 260" aria-hidden><path d="M60 60C10 120 40 230 300 240h560c200 0 220-120 160-200" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
      </section>

      <footer className="kr-foot">
        <Mark />
        <div className="kr-cg"><a href="#"><h2 className="kr-h">Whatsapp</h2><p>Outlet one: 000-000 0000 · Outlet two: 000-000 0000</p></a><a href="#"><h2 className="kr-h">Call us</h2><p>Outlet one: 000-000 0000 · Outlet two: 000-000 0000</p></a></div>
        <p className="kr-legal">KIRANA SPA, A FICTIONAL BRAND | MOTION LIBRARY STUDY | © 2026</p>
      </footer>
    </div>
  );
}
