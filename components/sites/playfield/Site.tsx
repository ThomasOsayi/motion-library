"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const STORIES: [string, string, string, string, string][] = [
  ["A child discovering the fun of being active", "one kick at a time.", "#ff3b4f", "#fff", "1622659097972-68f1d8c1829f"],
  ["A child building their confidence", "one smile at a time.", "#bfe0ff", "#2b4be0", "1763639700458-38a0fd25335d"],
  ["A child learning perseverance and teamwork", "one pass at a time.", "#2b8cff", "#0b1b66", "1642434319381-318cea2d4ca0"],
];
const HELP: [string, string, string][] = [["Make a donation", "One-time or monthly, there are several ways to support young people. (Sample.)", "1638364729288-442e77e8c4a4"], ["Raffle tickets", "Take part in our raffles and support programmes at the same time. (Sample.)", "1745012010615-47abbeb3e906"], ["Auctions", "Bid on items each month and contribute directly to our initiatives. (Sample.)", "1562552052-4e9f2d8e8a4e"], ["Volunteer", "Give your time at events and camps. (Sample.)", "1502086223501-7ea6ecd79368"]];

/* my own doodle mascot: a little runner with a stick */
const Runner = ({ c = "" }: { c?: string }) => <svg className={`pf-doodle ${c}`} viewBox="0 0 160 200" aria-hidden><circle cx="92" cy="34" r="20" fill="#fff" stroke="#0b1b66" strokeWidth="4" /><path d="M86 28h14M84 40q8 6 16 0" stroke="#0b1b66" strokeWidth="3" fill="none" /><path d="M70 60h44l6 60H64z" fill="#ff3b4f" stroke="#0b1b66" strokeWidth="4" strokeLinejoin="round" /><path d="M72 120l-20 50M108 120l24 44M72 70l-36 20M112 70l30-16" stroke="#0b1b66" strokeWidth="8" strokeLinecap="round" /><path d="M142 54l8 90" stroke="#fff" strokeWidth="6" strokeLinecap="round" /><path d="M150 144q-14 6-24 0" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" /></svg>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".pf-hero h1 span", { yPercent: 110, duration: 1, stagger: 0.12, ease: "back.out(1.6)", delay: 0.3 });
      gsap.from(".pf-hero-note", { x: 60, opacity: 0, duration: 1, delay: 0.7 });
      // small photo grows to fill the blue statement section
      gsap.fromTo(".pf-grow", { width: 140, height: 140, borderRadius: 8 }, { width: () => innerWidth - 40, height: () => innerHeight - 40, borderRadius: 18, ease: "none", scrollTrigger: { trigger: ".pf-behind", start: "top top", end: "+=900", scrub: true, pin: true, invalidateOnRefresh: true } });
      gsap.to(".pf-behind h2", { opacity: 0, y: -60, ease: "none", scrollTrigger: { trigger: ".pf-behind", start: "top top", end: "+=500", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".pf-story").forEach((s) => {
        gsap.from(s.querySelector(".pf-panel"), { yPercent: 30, rotate: -3, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: s, start: "top 75%" } });
        gsap.fromTo(s.querySelector("figure img"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".pf-doodle").forEach((d, i) => gsap.to(d, { y: -14, rotate: i % 2 ? 6 : -6, duration: 1.2 + i * 0.2, yoyo: true, repeat: -1, ease: "sine.inOut" }));
      gsap.from(".pf-stat", { y: 120, rotate: (i) => [-6, 3, -2, 5][i % 4], opacity: 0, duration: 1, stagger: 0.1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".pf-stats", start: "top 70%" } });
      gsap.to(".pf-logos", { xPercent: -50, duration: 24, ease: "none", repeat: -1 });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="pf" ref={root}>
      <header className="pf-head"><a href="#" className="pf-logo"><b>PF</b><span>Playfield<br />Kids<br />Foundation</span></a><nav><a href="#">Our programmes</a><a href="#">Grants</a><a href="#">How to help</a><span>☰</span></nav><a href="#" className="pf-raffle">Raffle</a><a href="#" className="pf-donate">Donate ♥</a></header>

      <section className="pf-hero"><img src={U("1622659097509-4d56de14539e", 2000)} alt="" /><h1><span>Play to</span><span>thrive</span></h1><p className="pf-hero-note">For years, Playfield Kids Foundation (fictional) has helped young people discover the benefits of sport and an active life. (Sample copy.)</p></section>

      <section className="pf-behind"><h2>Behind every field and every programme, there is a story of a child discovering their strength.</h2><figure className="pf-grow"><img src={U("1544333323-ec9ed3218dd1", 1800)} alt="" /></figure></section>

      {STORIES.map(([t, s, bg, fg, img], i) => (
        <section key={t} className={`pf-story s${i}`}>
          <div className="pf-panel" style={{ background: bg, color: fg }}><h3>{t}</h3><p>{s}</p></div>
          <figure><img src={U(img, 1200)} alt="" /></figure>
          {i === 0 && <Runner c="r1" />}
        </section>
      ))}

      <section className="pf-impact"><figure><img src={U("1679555845901-510f8898455e", 400)} alt="" /></figure><h2>These stories come together to create a real impact:</h2>
        <div className="pf-stats">{[["$00.0 M", "invested in programmes (sample figure)"], ["0,000+", "organisations supported (sample figure)"], ["0M+", "children reached (sample figure)"], ["00", "years of play (sample figure)"]].map(([n, l]) => <article key={l} className="pf-stat"><b>{n}</b><p>{l}</p></article>)}</div>
      </section>

      <section className="pf-help"><h2>How you can help</h2><div className="pf-arr"><button onClick={() => setH(Math.max(0, h - 1))} aria-label="Previous">←</button><button onClick={() => setH(Math.min(1, h + 1))} aria-label="Next">→</button></div>
        <div className="pf-help-v"><div className="pf-help-t" style={{ transform: `translateX(${-h * 33.4}%)` }}>{HELP.map(([t, d, img]) => <a key={t} href="#" className="pf-hcard"><h4>{t}</h4><p>{d}</p><figure><img src={U(img, 700)} alt="" /><i>→</i></figure></a>)}</div></div>
      </section>

      <section className="pf-camp"><img src={U("1502086223501-7ea6ecd79368", 2000)} alt="" /><div><h3>End-of-year campaign</h3><p>Sample campaign copy: help send kids to a week of camp outdoors.</p><a href="#">♥ Donate now</a></div></section>

      <section className="pf-news"><div className="pf-news-h"><h2>News &amp; stories</h2><a href="#">See all news</a></div><div className="pf-news-g">{[["Programmes", "Sample news headline about a new programme", "1777613017000-b517b56efc3e"], ["Events", "Sample news headline about a community event", "1777489689168-497290f235d5"], ["Fundraising", "Sample news headline about a fundraiser", "1566308356054-9a2d0164508f"]].map(([tag, t, img]) => <a key={t} href="#"><figure><img src={U(img, 700)} alt="" /><em>{tag}</em></figure><small>00.00.2026</small><p>{t}</p></a>)}</div></section>

      <section className="pf-partners"><h2>Partners and supporters</h2><div className="pf-logos-w"><div className="pf-logos">{Array.from({ length: 12 }, (_, i) => <span key={i}>Partner logo<br />placeholder</span>)}</div></div></section>

      <footer className="pf-foot"><figure><img src={U("1777489689168-497290f235d5", 2000)} alt="" /></figure><div className="pf-fb"><a href="#" className="pf-logo"><b>PF</b><span>Playfield<br />Kids<br />Foundation</span></a><nav><a href="#">About the foundation</a><a href="#">Board</a><a href="#">Annual reports</a><a href="#">News</a></nav><nav><a href="#">Partners</a><a href="#">Contact</a><a href="#">FAQ</a></nav><form onSubmit={(e) => e.preventDefault()}><small>Newsletter</small><h4>Stay in the game</h4><button>→ Sign up</button></form></div><p className="pf-legal">© 2026 Playfield Kids Foundation, a fictional charity · Motion Library study</p></footer>
    </div>
  );
}
