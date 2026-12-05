"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const FEATS: [string, string][] = [["Safety first", "A certification process for drivers and vehicles. (Sample copy.)"], ["Purpose-built technology", "Software built for this kind of ride, not adapted from somewhere else."], ["Transparent pricing", "Consistent, clear pricing with no surge. (Sample policy.)"], ["Dedicated support", "A human-centred approach for partners and drivers."], ["Personal connection", "Drivers build relationships with riders through repeat trips."], ["Flexible solutions", "A service model that adapts to each partner's needs."]];
const TABS: [string, string, string][] = [["Partners", "Our partners are care organisations and payers who arrange rides for the people they support. (Sample description.)", "⛨"], ["Credentialed drivers", "Independent drivers who earn on a flexible schedule while helping people who need a ride. (Sample description.)", "▤"], ["Riders", "Members of a care plan who need reliable rides to appointments. (Sample description.)", "●"]];
// abstract tile cartogram: 1 = region
const MAP = ["00000000000110", "11111111111110", "11111111111111", "11111111111110", "01111111111100", "00111111111000", "00011100011000", "00000000001000"];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: ".cr-eco", start: "top top", end: "bottom bottom", onUpdate: (s) => setTab(Math.min(2, Math.floor(s.progress * 3))) });
      if (RM) return;
      gsap.from(".cr-hero-t > *", { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.2 });
      gsap.to(".cr-hero img", { scale: 1.1, yPercent: 8, ease: "none", scrollTrigger: { trigger: ".cr-hero", start: "top top", end: "bottom top", scrub: true } });
      // tiles light up in a sweep as the map scrolls through
      const tiles = gsap.utils.toArray<HTMLElement>(".cr-tile.on");
      gsap.to(tiles, { backgroundColor: "#00f9b8", stagger: { each: 0.02, from: "random" }, ease: "none", scrollTrigger: { trigger: ".cr-map", start: "top 70%", end: "bottom 50%", scrub: true } });
      gsap.from(".cr-feat", { y: 50, opacity: 0, duration: 0.8, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: ".cr-feats", start: "top 80%" } });
      gsap.to(".cr-orbit", { rotate: 360, duration: 40, ease: "none", repeat: -1 });
      gsap.to(".cr-orbit .cr-node", { rotate: -360, duration: 40, ease: "none", repeat: -1 });
      gsap.utils.toArray<HTMLElement>(".cr-ring").forEach((r, i) => gsap.fromTo(r, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: ".cr-eco", start: `top ${80 - i * 10}%`, end: "top top", scrub: true } }));
      gsap.from(".cr-join article", { y: 60, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".cr-join", start: "top 75%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const Logo = ({ c = "" }: { c?: string }) => <a href="#" className={`cr-logo ${c}`}><svg viewBox="0 0 24 18" aria-hidden><path d="M2 4l5 10 5-10 5 10 5-10" fill="none" stroke="#00f9b8" strokeWidth="2.4" strokeLinejoin="round" /></svg>carely</a>;

  return (
    <div className="cr" ref={root}>
      <header className="cr-head"><Logo /><nav><a href="#">About</a><a href="#">Locations</a><a href="#">Partners</a><a href="#">Drivers</a><a href="#">Safety</a></nav><a href="#" className="cr-btn m">Apply to drive</a></header>

      <section className="cr-hero">
        <img src={U("1764173039743-c5c503f1a408", 2200)} alt="" />
        <div className="cr-hero-t"><h1>We care.</h1><p>A fictional rideshare platform for medical rides. Our network of credentialed drivers helps people get to the care they need. (Sample copy.)</p><div><a href="#" className="cr-btn m">Become a partner</a><a href="#" className="cr-btn o">Become a driver</a></div></div>
      </section>

      <section className="cr-mapw"><h2>Rides across the country. <small>(Ride count placeholder.)</small></h2><div className="cr-map">{MAP.map((row, r) => row.split("").map((c, k) => <i key={`${r}${k}`} className={`cr-tile${c === "1" ? (((r * 7 + k * 3) % 5) < 2 ? " on" : " land") : ""}`} />))}</div><p className="cr-legend"><i /> Service area (illustrative)</p></section>

      <section className="cr-diff"><div className="cr-card"><p className="cr-k"><i />Our difference</p><h2>We&rsquo;re raising the bar for medical rides.</h2><div className="cr-feats">{FEATS.map(([t, d], i) => <article key={t} className="cr-feat"><span>{["⛨", "⚇", "↗", "☺", "✿", "◎"][i]}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>

      <section className="cr-eco">
        <div className="cr-eco-pin">
          <div className="cr-eco-t"><p className="cr-k"><i />How it works</p><h2>The Carely<br />ecosystem</h2><ul>{TABS.map(([t, d, ic], i) => <li key={t} className={tab === i ? "is-on" : ""} onClick={() => setTab(i)}><b><span>{ic}</span>{t}</b>{tab === i && <p>{d}</p>}</li>)}</ul></div>
          <div className="cr-rings">{[1, 2, 3, 4].map((n) => <span key={n} className="cr-ring" style={{ width: n * 260, height: n * 260 }} />)}<div className="cr-orbit">{TABS.map(([t, , ic], i) => <span key={t} className={`cr-node n${i}${tab === i ? " is-on" : ""}`}>{ic}</span>)}</div><Logo c="mid" /></div>
        </div>
      </section>

      <section className="cr-join"><p className="cr-k"><i />Let&rsquo;s drive progress together</p><h2>We are looking for drivers and partners to support our mission.</h2><div>{[["Become a partner", "See how we work with partners to help their members reach care.", "1795278789950-c742d0a5a91b", "m"], ["Become a driver", "Find out what it's like to drive with Carely and the service we provide.", "1603477293548-43c3d60f614b", "v"]].map(([t, d, img, c]) => <article key={t}><figure><img src={U(img, 900)} alt="" /></figure><h3>{t}</h3><p>{d}</p><a href="#" className={`cr-btn ${c}`}>Learn more</a></article>)}</div></section>

      <footer className="cr-foot"><div className="cr-fcard"><div><Logo c="dk" /><nav>{["About", "Locations", "Partners", "Drivers", "Safety", "Contact us"].map((n) => <a key={n} href="#">{n}</a>)}</nav></div><form onSubmit={(e) => e.preventDefault()}><b>Subscribe to our newsletter</b><span><input placeholder="Enter your email" /><button>Submit</button></span><small>Sample consent text.</small><b>Follow us</b><span className="cr-soc">in · ◎</span></form><p><a href="#">Privacy policy</a><a href="#">Terms of service</a><span>© 2026 Carely, a fictional service · Motion Library study</span></p></div></footer>
    </div>
  );
}
