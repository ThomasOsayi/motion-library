"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

/* hand-drawn doodles, my own line work; .ln paths draw themselves in */
const Sofa = ({ c = "" }: { c?: string }) => <svg className={`cw-doodle ${c}`} viewBox="0 0 320 200" aria-hidden><g className="ln" fill="none" stroke="#2a2a2a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M40 90c-4-30 6-48 30-50h180c24 2 34 20 30 50" /><path d="M20 100c0-14 10-22 24-20 12 2 16 12 16 26v30h200v-30c0-14 4-24 16-26 14-2 24 6 24 20 2 30-2 46-10 54H30c-8-8-12-24-10-54z" /><path d="M70 136c0-20 6-30 22-30h56c10 0 12 8 12 18M160 124c0-10 2-18 12-18h56c16 0 22 10 22 30" /><path d="M86 70c10-6 30-6 44 0M190 70c10-6 30-6 44 0" /><path d="M44 154l-6 30M276 154l6 30M120 154v14M200 154v14" /></g></svg>;
const Lamp = ({ c = "" }: { c?: string }) => <svg className={`cw-doodle ${c}`} viewBox="0 0 140 300" aria-hidden><path d="M44 70l18-58h22l18 58z" fill="#ff6a2b" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round" /><g className="ln" fill="none" stroke="#2a2a2a" strokeWidth="3.2" strokeLinecap="round"><path d="M72 70c-2 50 4 120 0 170M40 290c4-30 20-50 32-50s28 20 32 50M54 260l-8 30M90 260l8 30" /><path d="M30 290h80" /></g><path d="M48 200h48v22H48z" fill="#3a6df0" stroke="#2a2a2a" strokeWidth="3" /></svg>;
const Chair = ({ c = "" }: { c?: string }) => <svg className={`cw-doodle ${c}`} viewBox="0 0 300 300" aria-hidden><path d="M70 120c-10-60 20-90 80-90s90 30 80 90l-20 70H90z" fill="#c9b3f2" opacity=".85" /><g className="ln" fill="none" stroke="#2a2a2a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M70 120c-10-60 20-90 80-90s90 30 80 90" /><path d="M40 150c0-20 20-30 34-20l16 60h120l16-60c14-10 34 0 34 20-2 40-20 70-40 76H80c-20-6-38-36-40-76z" /><path d="M90 226l-16 60M210 226l16 60M110 90c20 10 60 10 80 0" /></g></svg>;
const Plant = ({ c = "" }: { c?: string }) => <svg className={`cw-doodle ${c}`} viewBox="0 0 160 220" aria-hidden><g className="ln" fill="none" stroke="#2a2a2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M40 140h80l-10 74H50z" /><path d="M80 140c0-40-30-60-50-70M80 140c0-50 10-80 40-100M80 140c-6-40-6-80 0-120M80 140c10-30 30-46 60-50" /></g><path d="M30 70c10 0 30 10 30 30-20 0-30-12-30-30zM120 40c-4 14-20 24-30 20 2-14 14-22 30-20zM80 20c8 10 8 26 0 34-8-8-8-24 0-34zM140 90c-10 10-30 14-40 6 8-10 26-12 40-6z" fill="#2fbf71" stroke="#2a2a2a" strokeWidth="2" /></svg>;
const Door = ({ c = "" }: { c?: string }) => <svg className={`cw-doodle ${c}`} viewBox="0 0 200 360" aria-hidden><path d="M60 20h110v320H60z" fill="#3a6df0" /><g className="ln" fill="none" stroke="#2a2a2a" strokeWidth="3.2" strokeLinecap="round"><path d="M20 10v340M60 20h110v320H60zM78 200h74M78 230h74M78 260h74M150 160v20" /></g></svg>;
const Squig = ({ c = "" }: { c?: string }) => <svg className={`cw-squig ${c}`} viewBox="0 0 200 30" aria-hidden><path className="ln" d="M4 20c14-14 24-14 30 0s16 14 30 0 24-14 30 0 16 14 30 0 24-14 30 0 16 14 30 0" fill="none" stroke="#2fbf71" strokeWidth="5" strokeLinecap="round" /></svg>;
const Scallop = ({ c = "" }: { c?: string }) => <svg className={`cw-scal ${c}`} viewBox="0 0 1440 24" preserveAspectRatio="none" aria-hidden><path d={`M0 24${Array.from({ length: 48 }, (_, i) => `a15 15 0 0 1 30 0`).join("")}V24z`} fill="currentColor" /></svg>;

const ARTICLES: [string, string, string][] = [
  ["Sample article title about starting therapy", "Therapist name", "1573495804664-b1c0849525af"],
  ["Sample article about anxiety at work", "Therapist name", "1507537362848-9c7e70b7b5c1"],
  ["Sample article about relationships", "Therapist name", "1551847677-dc82d764e1eb"],
  ["Sample article about people pleasing", "Therapist name", "1616740793717-0aca29b92221"],
  ["Sample guide to therapy options", "Therapist name", "1550504630-cc20eca3b23e"],
];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".cw-env-flap", { scaleY: 0, transformOrigin: "50% 0", duration: 1, ease: "back.out(1.4)", delay: 0.2 });
      gsap.from(".cw-note", { y: 120, rotate: 20, opacity: 0, duration: 1.1, ease: "back.out(1.4)", delay: 0.5 });
      gsap.from(".cw-stamp", { scale: 0, rotate: -40, duration: 0.8, ease: "back.out(2)", delay: 0.9 });
      gsap.utils.toArray<SVGGeometryElement>(".ln").forEach((p) => {
        const paths = p.tagName === "g" ? Array.from(p.querySelectorAll<SVGGeometryElement>("path")) : [p];
        paths.forEach((el) => { const l = el.getTotalLength(); el.style.strokeDasharray = `${l}`; el.style.strokeDashoffset = `${l}`; });
        gsap.to(paths, { strokeDashoffset: 0, duration: 1.6, stagger: 0.12, ease: "power2.inOut", scrollTrigger: { trigger: p.closest("svg")!, start: "top 88%" } });
      });
      gsap.from(".cw-title", { y: 60, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".cw-title", start: "top 85%" } });
      gsap.utils.toArray<HTMLElement>(".cw-up").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.utils.toArray<HTMLElement>(".cw-art").forEach((a, i) => gsap.fromTo(a, { y: 80 + (i % 2) * 80 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".cw-arts", start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.from(".cw-step", { y: 80, rotate: (i) => (i - 1) * 4, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".cw-steps", start: "top 80%" } });
      gsap.to(".cw-rings", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="cw" ref={root}>
      <header className="cw-head">
        <a href="#" className="cw-logo"><b>COUCH</b><span>WISE</span></a>
        <nav><a href="#">Find help for..</a><a href="#">Types of therapy</a><a href="#">Articles by therapists</a><a href="#" className="is-on">Find a therapist</a></nav>
        <a href="#" className="cw-pill">I&rsquo;m a therapist</a>
      </header>

      <section className="cw-hero">
        <div className="cw-env">
          <svg className="cw-env-flap" viewBox="0 0 760 140" preserveAspectRatio="none" aria-hidden><path d="M0 0h760L700 18 30 40 0 140z" fill="#2fbf71" /></svg>
          <form className="cw-env-f" onSubmit={(e) => e.preventDefault()}><h2>What do you <span className="cw-u">need help<Squig /></span> with?</h2><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Anxiety" /></form>
          <span className="cw-stamp" aria-hidden />
          <form className="cw-note" onSubmit={(e) => e.preventDefault()}><h2>Where are you based?</h2><label><input value={loc} onChange={(e) => setLoc(e.target.value)} placeholder="e.g. Old Town" />{loc && <button type="button" onClick={() => setLoc("")} aria-label="Clear">×</button>}</label><button className="cw-pill w">Find a therapist</button></form>
        </div>
      </section>

      <div className="cw-over">
        <Scallop c="top" />
        <section className="cw-big"><h1 className="cw-title">Therapy in your city</h1><div className="cw-room"><Lamp c="lamp" /><Sofa c="sofa" /><Plant c="pl" /></div></section>

        <section className="cw-real">
          <h2 className="cw-up">Real connections.<br /><span className="cw-u">Real change.<Squig /></span></h2>
          <Door c="door" />
          <div className="cw-real-t"><p className="cw-up">Your mental health deserves priority. Finding the right therapist starts with a real connection and trust with a professional who gives you a safe space to share, and who is right for you and your needs.</p><p className="cw-up">Couchwise is a fictional directory where you can find a therapist you connect with, built on trust, understanding and growth. Browse profiles today to start your therapy journey.</p><Plant c="pl2" /></div>
        </section>

        <section className="cw-arts">
          <div className="cw-arts-h"><h2 className="cw-up">Latest articles<br />by our therapists</h2><a href="#" className="cw-pill b">See all articles</a><Lamp c="lamp2" /></div>
          <div className="cw-arts-g">{ARTICLES.map(([t, a, img], i) => <a key={t} href="#" className={`cw-art c${i % 2}`}><figure><img src={U(img)} alt="" /></figure><h3>{t}</h3><span>{a}</span></a>)}</div>
        </section>

        <section className="cw-how">
          <h2 className="cw-huge cw-up">The <span className="cw-u">how to&rsquo;s<Squig /></span><br />of therapy</h2>
          <div className="cw-steps">{[["Search for the right therapist", "Use the search bar to find a therapist by concern and location."], ["See what they actually think", "Therapists share articles about their practice, so choosing feels less daunting."], ["Make contact", "Profiles show who each therapist is, from background to approach, before you reach out."]].map(([t, d], i) => <article key={t} className="cw-step"><small>Step {i + 1}</small><Sofa /><h3>{t}</h3><p>{d}</p></article>)}</div>
          <a href="#" className="cw-pill b cw-mid">Find a therapist</a>
        </section>

        <section className="cw-feat"><h2 className="cw-up">Featured in</h2><div className="cw-logos">{[0, 1, 2, 3, 4].map((n) => <span key={n}>Press logo<br />placeholder</span>)}</div></section>
        <div className="cw-rings-w"><div className="cw-rings">{Array.from({ length: 80 }, (_, i) => <i key={i} />)}</div></div>

        <section className="cw-pro">
          <div><h2 className="cw-huge cw-up">Are you a<br /><span className="cw-u">therapist?<Squig /></span></h2><p className="cw-up">Sign up for a free account and see what a Couchwise profile can do. Promote your practice with connection in mind.</p><a href="#" className="cw-pill b">Find out more and sign up</a></div>
          <div className="cw-pro-art"><Plant c="pl3" /><Chair c="chair" /></div>
        </section>

        <footer className="cw-foot">
          <Scallop c="ft" />
          <div className="cw-tabs"><div className="cw-tab"><b>Legal</b>{["Privacy policy", "Terms of use", "Therapist terms", "Cookie policy", "Acceptable use"].map((x) => <a key={x} href="#">{x}</a>)}</div><div className="cw-tab t2"><b>About us</b>{["Learn about therapy", "The blog", "Pricing"].map((x) => <a key={x} href="#">{x}</a>)}<b>Services</b>{["Find a therapist", "Sign up as a therapist"].map((x) => <a key={x} href="#">{x}</a>)}</div></div>
          <p className="cw-foot-w">Real connection<br />Real change</p>
          <p className="cw-legal">© 2026 Couchwise, a fictional directory · Motion Library study</p>
        </footer>
      </div>
    </div>
  );
}
