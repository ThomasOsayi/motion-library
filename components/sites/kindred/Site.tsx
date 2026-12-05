"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const AREAS: [string, string, string][] = [
  ["Education", "Education is the cornerstone of opportunity and a powerful force for lasting change. From early learning to scholarships, we support learners at every stage. (Sample copy.)", "1627423896085-e3e694d88e40"],
  ["Health", "Health restores dignity and unlocks potential for every person, family and community. We work to widen access and strengthen care. (Sample copy.)", "1536064479547-7ee40b74b807"],
  ["Livelihoods", "Sustainable livelihoods give families the means to prosper. We invest in food systems, skills and resilience. (Sample copy.)", "1709207514988-e0da51dda5b9"],
  ["Preparedness", "Preparedness protects what matters most. We help communities anticipate, withstand and recover from crises. (Sample copy.)", "1648141499388-34177db06fba"],
  ["Legacy", "Heritage connects generations. We help keep culture, craft and stories alive for those who come next. (Sample copy.)", "1789698978866-c318d558ead5"],
];
const STATS: [string, string, string][] = [["00 Million", "Treatments delivered (sample)", "1741707039536-113e200f9e0d"], ["0.0 Million", "People supported (sample)", "1683173909220-666cf974b8de"], ["000,000+", "Learners reached (sample)", "1789699053240-0c97c383c82f"]];
const SLIDES: [string, string][] = [["Shaping future leaders.", "A postgraduate scholarship that builds a new generation of economists, researchers and policy makers. (Sample programme.)"], ["Healthy mothers, healthy futures.", "Training and equipment for maternal care in rural clinics. (Sample programme.)"], ["Farming for tomorrow.", "Climate-smart training for smallholder farmers. (Sample programme.)"]];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState(0);
  const [stat, setStat] = useState(0);
  const [sl, setSl] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: ".kf-what", start: "top top", end: "bottom bottom", onUpdate: (s) => setArea(Math.min(AREAS.length - 1, Math.floor(s.progress * AREAS.length))) });
      ScrollTrigger.create({ trigger: ".kf-stats", start: "top top", end: "bottom bottom", onUpdate: (s) => setStat(Math.min(STATS.length - 1, Math.floor(s.progress * STATS.length))) });
      if (RM) return;
      gsap.from(".kf-hero h1, .kf-hero .kf-link", { y: 40, opacity: 0, duration: 1.1, stagger: 0.12, ease: "power3.out", delay: 0.3 });
      gsap.fromTo(".kf-hero img", { scale: 1.15 }, { scale: 1, duration: 2.6, ease: "power2.out" });
      gsap.utils.toArray<HTMLElement>(".kf-up").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.utils.toArray<HTMLElement>(".kf-par img").forEach((im) => gsap.fromTo(im, { yPercent: -8, scale: 1.12 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: im.parentElement!, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.fromTo(".kf-media", { clipPath: "inset(10% 10% 10% 10%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".kf-media", start: "top bottom", end: "top top", scrub: true } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const Arrow = () => <i className="kf-arr">→</i>;

  return (
    <div className="kf" ref={root}>
      <header className="kf-head"><a href="#" className="kf-logo"><svg viewBox="0 0 30 24" aria-hidden><path d="M2 22C8 10 16 4 28 2M6 22c5-8 11-12 20-14M11 22c4-5 8-7 14-8" fill="none" stroke="#c4f264" strokeWidth="2.2" strokeLinecap="round" /></svg></a><nav><a href="#">What we do ⌄</a><a href="#">About us ⌄</a><a href="#">Insight &amp; resources ⌄</a><a href="#">Impact</a><a href="#">Contact</a></nav><a href="#" className="kf-btn"><Arrow />Get involved</a></header>

      <section className="kf-hero"><img src={U("1627423893729-3a79f48ff473", 2200)} alt="" /><span className="kf-dot">■</span><p className="kf-wel">Welcome</p><div><h1>Building a better future. One person, one community, one purpose at a time.</h1><a href="#" className="kf-link"><Arrow />What we do</a></div></section>

      <section className="kf-about">
        <span className="kf-dot d">■</span><p className="kf-k">About us</p><h2 className="kf-up">Kindred Roots<br /><em>Foundation</em></h2>
        <div className="kf-pics"><figure className="kf-par"><img src={U("1789699140353-f4656d15fde5", 800)} alt="" /><figcaption>Founder name (placeholder)</figcaption></figure><figure className="kf-par"><img src={U("1621353880594-70b5fd44ecb3", 800)} alt="" /><figcaption>Founder name (placeholder)</figcaption></figure></div>
        <div className="kf-about-t kf-up"><p className="big">What began as a small spark has grown into a movement. Kindred Roots is a fictional foundation working to nurture potential, widen opportunity and build pathways out of poverty.</p><p>From scholarships to clinics to climate-smart farming, our work aims for real change in people&rsquo;s lives. (Sample copy.)</p><a href="#" className="kf-link d"><Arrow />Our story</a></div>
      </section>

      <section className="kf-slider"><div className="kf-slide" key={sl}><p className="kf-sl-h"><span>■</span>Programme {sl + 1} <em>0{sl + 1} / 0{SLIDES.length}</em><b><button onClick={() => setSl((sl + SLIDES.length - 1) % SLIDES.length)} aria-label="Previous">‹</button><button onClick={() => setSl((sl + 1) % SLIDES.length)} aria-label="Next">›</button></b></p><h3>{SLIDES[sl][0]}</h3><p>{SLIDES[sl][1]}</p><a href="#" className="kf-link"><Arrow />Apply here</a></div></section>

      <section className="kf-what">
        <div className="kf-what-pin">
          <span className="kf-dot d">■</span><p className="kf-k">What we do</p>
          <div className="kf-what-t" key={area}><h3>{AREAS[area][1].split(".")[0]}.</h3><p>{AREAS[area][1].split(".").slice(1).join(".").trim()}</p><a href="#" className="kf-link d"><Arrow />More information</a></div>
          <ul>{AREAS.map(([n], i) => <li key={n} className={i === area ? "is-on" : ""}>{n}<i style={{ transform: `scaleX(${i === area ? 1 : 0})` }} /></li>)}</ul>
          <figure>{AREAS.map(([, , img], i) => <img key={img} src={U(img, 900)} alt="" className={i === area ? "is-on" : ""} />)}</figure>
        </div>
      </section>

      <section className="kf-media"><img src={U("1487546331507-fcf8a5d27ab3", 2200)} alt="" /></section>

      <section className="kf-stats">
        <div className="kf-stats-pin">{STATS.map(([, , img], i) => <img key={img} src={U(img, 2000)} alt="" className={i === stat ? "is-on" : ""} />)}<span className="kf-dot">■</span><p className="kf-k w">Our impact</p><div className="kf-nums">{STATS.map(([n, l], i) => <p key={l} className={i === stat ? "is-on" : ""}><b>{n}</b><small>{l}</small></p>)}</div><a href="#" className="kf-link"><Arrow />View all stats</a></div>
      </section>

      <section className="kf-cta"><span className="kf-dot d">■</span><p className="kf-k">Join our mission</p><h2 className="kf-up">Collaborate<br /><em>with us</em></h2><div className="kf-up"><p className="big">Over the years we have helped open opportunities for many people, from education to livelihoods. (Sample copy.)</p><p>This impact is only possible through shared effort and long-term collaboration.</p><div className="kf-links"><a href="#" className="kf-btn"><Arrow />Get involved</a><a href="#" className="kf-link d"><Arrow />Our mission</a></div></div>
        <div className="kf-offices"><p className="kf-k">Location details</p>{[["Head office", "1 Sample Road, City"], ["Regional office", "2 Sample Avenue, City"], ["Partner office", "3 Sample Street, City"]].map(([a, b]) => <p key={a}><b>{a}</b>{b}</p>)}</div>
      </section>

      <footer className="kf-foot"><div><b className="kf-flogo">KINDRED ROOTS<br />FOUNDATION</b><form onSubmit={(e) => e.preventDefault()}><small>Newsletter</small><p>Join our mailing list to stay up to date.</p><button><Arrow />Join our community</button></form></div><div className="kf-fc">{[["What we do", ["Education", "Health", "Livelihoods", "Preparedness"]], ["About us", ["Our story", "Team", "Partners", "Impact"]], ["Legal", ["Privacy policy", "Terms", "Cookies"]]].map(([h, l]) => <div key={h as string}><b>{h as string}</b>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>)}</div><small className="kf-legal">© 2026 Kindred Roots Foundation, a fictional organisation · Motion Library study</small></footer>
    </div>
  );
}
