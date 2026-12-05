"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 2000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const SLIDES: [string, string, string, string][] = [
  ["fire, water & alfresco", "This backyard reimagines outdoor living with a heated pool, a sunken fire lounge and a dining pavilion under one roof line.", "Town one", "1706164971299-cfa23ec76083"],
  ["cliffside infinity", "A modern landscape that sits on the edge of the ridge, with an infinity edge pool pointing at the view.", "Town two", "1631752674874-9994662712af"],
  ["welcome home", "Stone steps, a lawn for the kids and a covered kitchen so the whole family can stay outside longer.", "Town three", "1564013799919-ab600027ffc6"],
  ["paradise in the city", "Privacy planting, a plunge pool and a lounge deck tucked behind a city lot.", "Town four", "1769732169411-31ecab4d0f73"],
];

const Arrow = () => <span className="fb-arr"><i />→</span>;
const Soc = () => <div className="fb-soc">{["f", "i", "h"].map((s) => <a key={s} href="#" aria-label={`Social ${s}`}><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" /><text x="10" y="14" textAnchor="middle" fontSize="10" fill="currentColor">{s}</text></svg></a>)}</div>;

/* site plan line drawing, my own: house footprint, pool, patio grid, tree canopies */
const Plan = () => (
  <svg className="fb-plan" viewBox="0 0 700 420" aria-hidden>
    <g fill="none" stroke="#9a9a9a" strokeWidth="1">
      <path className="d" d="M300 40h220v240H300zM300 120h-60v100h60M520 90h40v60h-40" />
      <path className="d" d="M180 300h200v70H180z M190 310h180v50H190z" />
      <path className="d" d="M60 40h220M60 380h560M620 40v340M40 40v340" strokeDasharray="4 6" />
      <path className="d" d="M400 300h120v80H400z M410 300v80M430 300v80M450 300v80M470 300v80M490 300v80M510 300v80" />
      <path className="d" d="M120 60c20-10 60-10 80 0M100 90h120M100 110h120M100 130h120M100 150h120" />
      {[[110, 230, 58], [215, 75, 44], [560, 300, 38], [620, 120, 70], [250, 330, 30]].map(([x, y, r], i) => <circle key={i} className="d" cx={x} cy={y} r={r} />)}
      {[[110, 230], [215, 75], [560, 300], [620, 120]].map(([x, y], i) => <circle key={`c${i}`} className="dot" cx={x} cy={y} r="3" fill="#333" stroke="none" />)}
      <path className="d" d="M330 60h60v40h-60zM420 60h70v70h-70zM330 150h160v100H330z" />
    </g>
  </svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [s, setS] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".fb-hero h1 span", { yPercent: 100, opacity: 0, duration: 1.3, stagger: 0.12, ease: "power4.out", delay: 0.2 });
      gsap.fromTo(".fb-hero img", { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      gsap.to(".fb-hero img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".fb-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".fb-rise").forEach((el) => gsap.from(el.children, { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%" } }));
      gsap.utils.toArray<HTMLElement>(".fb-par").forEach((f) => gsap.fromTo(f.querySelector("img"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.fromTo(".fb-intro-img", { clipPath: "inset(18% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "none", scrollTrigger: { trigger: ".fb-intro-img", start: "top bottom", end: "top 30%", scrub: true } });
      // the site plan draws itself as the section scrolls through
      const paths = R.querySelectorAll<SVGGeometryElement>(".fb-plan .d");
      paths.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = `${l}`; p.style.strokeDashoffset = `${l}`; });
      gsap.to(paths, { strokeDashoffset: 0, ease: "none", stagger: 0.05, scrollTrigger: { trigger: ".fb-design", start: "top 75%", end: "bottom 60%", scrub: true } });
      gsap.from(".fb-plan .dot", { scale: 0, transformOrigin: "center", stagger: 0.1, scrollTrigger: { trigger: ".fb-design", start: "center 70%" } });
      ScrollTrigger.create({ trigger: ".fb-end", start: "top 60%", onToggle: (st) => { R.classList.toggle("is-end", st.isActive); }, end: "+=99999" });
      gsap.from(".fb-foot h3", { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".fb-end", start: "top 30%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="fb" ref={root}>
      <a href="#" className="fb-logo">Fernbrook<small>landscapes</small></a>
      <a href="#" className="fb-start">Start Your Backyard Resort <Arrow /></a>
      <aside className="fb-side">
        <button className={`fb-burger${menu ? " is-x" : ""}`} onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /><i /></button>
        <p className="fb-scroll">scroll<span>↓</span></p>
        <Soc />
      </aside>
      <nav className={`fb-menu${menu ? " is-open" : ""}`}>{["home", "projects", "process", "about", "careers", "property care", "contact"].map((n, i) => <a key={n} href="#" className={i === 0 ? "is-cur" : ""} onClick={() => setMenu(false)}>{n}</a>)}<Soc /></nav>

      <main className="fb-main">
        <section className="fb-hero"><img src={U("1706164971299-cfa23ec76083", 2200)} alt="" /><h1><span>get away</span><span>every day</span></h1></section>

        <section className="fb-intro">
          <div className="fb-intro-t fb-rise">
            <p className="fb-big">get away every day</p>
            <h3>live more of what you love</h3>
            <p>Fernbrook Landscapes is a fictional home resort specialist serving the towns around the lake.</p>
            <p>We create outdoor living spaces designed to help you make the most of your life at home, sharing great times with the people you care about most.</p>
            <a href="#" className="fb-link">Find Out More About Us <Arrow /></a>
          </div>
          <figure className="fb-intro-img fb-par"><img src={U("1694885161486-6390b35de012", 1600)} alt="" /><figcaption><b>★</b>rating<br />placeholder</figcaption></figure>
        </section>

        <section className="fb-wide fb-par"><img src={U("1719324924230-63781a3f18b9", 2200)} alt="" /><a href="#" className="fb-view">View<br />Project</a></section>

        <section className="fb-feat">
          <div className="fb-track" style={{ transform: `translateX(${-s * 100}%)` }}>
            {SLIDES.map(([t, d, loc, img]) => <article key={t}><img src={U(img, 2000)} alt="" /><div className="fb-feat-t"><p>Featured Project</p><h3>{t}</h3><p className="fb-d">{d}</p><p className="fb-loc"><span>location</span><span>{loc} (sample)</span></p></div></article>)}
          </div>
          <div className="fb-ctrl"><span className="fb-dash">{SLIDES.map((_, i) => <i key={i} className={i === s ? "is-on" : ""} onClick={() => setS(i)} />)}</span><button onClick={() => setS((s + 1) % SLIDES.length)} aria-label="Next project">→</button></div>
        </section>

        <section className="fb-design">
          <div className="fb-rise"><h2>design is just the beginning</h2><a href="#" className="fb-link">Our Process <Arrow /></a></div>
          <Plan />
        </section>

        <section className="fb-cta fb-par"><img src={U("1761637824276-a75efae3adcf", 2200)} alt="" /><div className="fb-rise"><h2>start the process today</h2><a href="#" className="fb-link w">Get In Touch <Arrow /></a></div></section>
        <div className="fb-end" />
      </main>

      <footer className="fb-foot">
        <div className="fb-foot-l">
          <h3>inspired by nature</h3><h3>guided by experience</h3><h3>defined by character</h3>
          <a href="#" className="fb-link sm">If you have any questions or unique requests regarding your landscape please contact us <Arrow /></a>
          <div className="fb-cols">
            <div><b>Contact</b><p>000.000.0000</p><p>hello@fernbrook.example</p><p>1 Sample Road, Lake Town</p></div>
            <div><a href="#">Home</a><a href="#">Projects</a><a href="#">Process</a></div>
            <div><a href="#">About</a><a href="#">Careers</a><a href="#">Property Care</a></div>
            <div><a href="#">Blog</a></div>
          </div>
          <p className="fb-legal"><span>© 2026 Fernbrook, a fictional brand</span><a href="#">privacy policy</a><a href="#">accessibility policy</a><a href="#">terms and conditions</a></p>
        </div>
        <div className="fb-foot-r"><span className="fb-logo2">Fernbrook</span><Soc /><small>Motion Library study</small></div>
      </footer>
    </div>
  );
}
