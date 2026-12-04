"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const MARQ = ["Bowls", "Events", "Drinks", "Functions", "Live Music", "Weekly Specials"];
const EVENTS = [
  { d: "Friday December 11", t: "Trivia Night", k: "Teams of six", c: "a" },
  { d: "Saturday December 12", t: "Jazz on the Green", k: "Live from 4pm", c: "b" },
  { d: "Sunday December 13", t: "Barefoot Bowls Social", k: "All welcome", c: "c" },
  { d: "Wednesday December 16", t: "Members Raffle", k: "Draw at 7pm", c: "d" },
  { d: "Friday December 18", t: "Comedy Night", k: "Three acts", c: "e" },
  { d: "Sunday December 20", t: "Kids Movie Day", k: "Free popcorn", c: "f" },
  { d: "Thursday December 24", t: "Christmas Eve Carols", k: "Bistro open late", c: "g" },
];
const IG = ["1554380941-a6b8e92f7a76", "1770658118825-3bc745f79f42", "1784987609016-f9644a4e1218", "1502998070258-dc1338445ac2"];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#" className={`bb-logo${light ? " is-l" : ""}`}>
      <svg viewBox="0 0 60 50" aria-hidden><path d="M44 10C30 2 8 10 8 28c0 14 16 20 30 12" fill="none" stroke="#91b536" strokeWidth="5" strokeLinecap="round" /><path d="M36 20c6-6 14-6 18-2-6 0-10 2-14 8z" fill={light ? "#fff" : "#415b41"} /><circle cx="49" cy="18" r="1.4" fill="#91b536" /></svg>
      <span><b>CLUB BELLBIRD</b><i>where good friends meet</i></span>
    </a>
  );
}
const Star = () => <svg viewBox="0 0 20 20" className="bb-star" aria-hidden><path d="M10 1l2.7 5.6 6.1.9-4.4 4.3 1 6.1L10 15l-5.4 2.9 1-6.1L1.2 7.5l6.1-.9z" /></svg>;
const Btn = ({ t, v = "g" }: { t: string; v?: "g" | "o" | "l" | "w" }) => <a href="#" className={`bb-btn is-${v}`}><span>{t}</span></a>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dot, setDot] = useState(0);

  useEffect(() => {
    const t = track.current!;
    const on = () => setDot(Math.round(t.scrollLeft / (t.scrollWidth - t.clientWidth || 1) * (EVENTS.length - 1)));
    t.addEventListener("scroll", on, { passive: true });
    const id = setInterval(() => {
      if (document.hidden) return;
      const card = t.querySelector<HTMLElement>(".bb-ev");
      const step = card ? card.offsetWidth + 16 : 300;
      t.scrollTo({ left: t.scrollLeft + step >= t.scrollWidth - t.clientWidth + 4 ? 0 : t.scrollLeft + step, behavior: "smooth" });
    }, 4000);
    return () => { t.removeEventListener("scroll", on); clearInterval(id); };
  }, []);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ start: 40, end: "max", toggleClass: { targets: ".bb-head", className: "is-up" } });
      if (RM) return;
      gsap.fromTo(".bb-hero-img img", { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "power3.out" });
      gsap.from(".bb-hero-t > *", { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.3 });
      gsap.from(".bb-badge", { scale: 0, rotate: -30, duration: 1, ease: "back.out(1.7)", delay: 0.8 });
      gsap.to(".bb-badge-ring", { rotate: 360, duration: 24, ease: "none", repeat: -1 });
      gsap.to(".bb-hero-img img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".bb-hero", start: "top top", end: "bottom top", scrub: true } });

      // the word band runs on its own and leans on scroll speed
      const mq = gsap.to(".bb-mq-row", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
      ScrollTrigger.create({ trigger: ".bb-mq", start: "top bottom", end: "bottom top", onUpdate: (s) => { gsap.to(mq, { timeScale: 1 + Math.min(Math.abs(s.getVelocity()) / 300, 5), duration: 0.2, overwrite: true }); gsap.to(mq, { timeScale: 1, duration: 1, delay: 0.25 }); } });

      // arch and quarter images open upward
      gsap.utils.toArray<HTMLElement>("[data-arch]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
        gsap.fromTo(el.querySelector("img"), { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
        gsap.fromTo(el, { y: 80 }, { y: -60, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".bb-copy").forEach((el) => {
        gsap.from(el.children, { y: 34, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%" } });
      });
      gsap.from(".bb-ev", { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".bb-evs", start: "top 80%" } });
      gsap.fromTo(".bb-cta", { scaleX: 0.86, borderRadius: 200 }, { scaleX: 1, borderRadius: 100, ease: "none", scrollTrigger: { trigger: ".bb-cta", start: "top bottom", end: "center 60%", scrub: true } });
      gsap.from(".bb-ig figure", { y: 80, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".bb-ig", start: "top 85%" } });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const go = (i: number) => {
    const t = track.current!; setDot(i);
    t.scrollTo({ left: (t.scrollWidth - t.clientWidth) * (i / (EVENTS.length - 1)), behavior: "smooth" });
  };

  return (
    <div className="bb" ref={root}>
      <header className="bb-head">
        <div className="bb-top"><a href="#">Club Wattle Venue <i>→</i></a><nav><a href="#">Become A Member</a><a href="#">Online Raffles</a><a href="#">Function Enquiry</a></nav></div>
        <div className="bb-main">
          <Logo />
          <nav><a href="#">Drink &amp; Dine</a><a href="#">Memberships</a><a href="#">What&rsquo;s On <i>⌄</i></a><a href="#">Bowls</a><a href="#">Contact Us <i>⌄</i></a></nav>
          <Btn t="Book A Table" />
          <button className="bb-burger" aria-label="Menu"><i /><i /><i /></button>
        </div>
      </header>

      <section className="bb-hero">
        <div className="bb-hero-img"><img src={U("1770909752798-e0972fc69ac7", 2200)} alt="" /></div>
        <div className="bb-hero-t">
          <h1>Welcome to Club Bellbird</h1>
          <h2>Beyond a club,<br />it&rsquo;s a community</h2>
          <p>We&rsquo;re a lively, family-friendly club where everyone belongs. Come in and discover a place to relax, have fun and catch up with friends and family.</p>
          <div className="bb-btns"><Btn t="Explore our Bistro & Bars" v="l" /><Btn t="Book a Table" v="w" /></div>
        </div>
        <a href="#" className="bb-badge">
          <svg className="bb-badge-ring" viewBox="0 0 200 200" aria-hidden><defs><path id="bbring" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" /></defs><text><textPath href="#bbring">SISTER VENUE · TEN MINUTES AWAY · SISTER VENUE · TEN MINUTES AWAY ·</textPath></text></svg>
          <span><small>★ ★ ★ ★ ★</small><em>Go to</em>Club Wattle</span>
        </a>
      </section>

      <section className="bb-mq" aria-label="Bowls, events, drinks, functions, live music, weekly specials">
        <div className="bb-mq-row">{[0, 1].map((k) => <div key={k} aria-hidden>{MARQ.map((m) => <span key={m}>{m}</span>)}</div>)}</div>
      </section>

      <section className="bb-split bb-bistro">
        <div className="bb-copy">
          <h2 className="bb-k">Where locals meet</h2>
          <h3 className="bb-h">Experience our Bistro &amp; Bar</h3>
          <p>Life is better with great food and good company. Our bistro serves up fresh, generous meals for every taste, seven days a week. With a newly renovated bar and a relaxed room, it&rsquo;s the easy choice for a casual lunch, a family dinner or a drink with friends.</p>
          <div className="bb-btns"><Btn t="Explore What's On" /><Btn t="Book a Table" v="o" /></div>
          <ul className="bb-feat"><li><Star />Seven days a week</li><li><Star />Family friendly room</li><li><Star />Lunch &amp; dinner</li></ul>
        </div>
        <figure className="bb-arch" data-arch><img src={U("1494346480775-936a9f0d0877", 1200)} alt="" /></figure>
        <figure className="bb-qtr" data-arch><img src={U("1502998070258-dc1338445ac2", 800)} alt="" /></figure>
      </section>

      <section className="bb-split bb-bowls">
        <figure className="bb-wide" data-arch><img src={U("1742416180117-f1b563cd1f7a", 1400)} alt="" /></figure>
        <div className="bb-copy">
          <h2 className="bb-k">Moments to remember</h2>
          <h3 className="bb-h">The perfect place to play bowls</h3>
          <p>Whether you&rsquo;re a seasoned player or a first timer, our greens are a great way to have fun and get social. With two covered greens, the weather never gets in the way of a good game. We host social days and competitions that are all about joining in.</p>
          <Btn t="View Upcoming Bowls Events" />
        </div>
      </section>

      <section className="bb-events">
        <div className="bb-ev-head bb-copy">
          <div><h2 className="bb-k">Events near you</h2><h3 className="bb-h">What&rsquo;s on at <span>Club Bellbird</span></h3></div>
          <Btn t="View All Events" />
        </div>
        <div className="bb-evs" ref={track}>
          {EVENTS.map((e) => (
            <article key={e.t} className="bb-ev">
              <div className={`bb-poster p-${e.c}`}><small>{e.k}</small><b>{e.t}</b><span>{e.d}</span><i>Sample event</i></div>
              <h4>{e.t}</h4>
            </article>
          ))}
        </div>
        <div className="bb-dots">{EVENTS.map((e, i) => <button key={e.t} className={i === dot ? "is-on" : ""} onClick={() => go(i)} aria-label={`Event ${i + 1}`} />)}</div>
      </section>

      <section className="bb-split bb-member">
        <figure className="bb-mem-img" data-arch><img src={U("1776775451865-384d785eb96d", 1200)} alt="" /></figure>
        <div className="bb-copy c">
          <h2 className="bb-k">The next-level membership</h2>
          <h3 className="bb-h">Unlock rewards at two venues</h3>
          <p>Step up your social life with a Club Bellbird membership. Every visit earns points you can spend on food and drinks, member promotions and birthday rewards. One membership gives you access to the perks at both Club Bellbird and Club Wattle.</p>
          <Btn t="Join Today" />
        </div>
      </section>

      <section className="bb-split bb-host">
        <div className="bb-copy c">
          <h2 className="bb-k">Host with us</h2>
          <h3 className="bb-h">Let&rsquo;s make your next event amazing</h3>
          <p>Planning a special occasion? Our function rooms can be shaped to your needs. From birthdays and corporate events to family reunions, our team will help you create a day to remember with catering and spaces to suit.</p>
          <Btn t="Learn More" />
        </div>
        <figure className="bb-host-img" data-arch><img src={U("1768851142332-75f3d1b47452", 1200)} alt="" /></figure>
      </section>

      <section className="bb-cta-wrap">
        <div className="bb-cta">
          <div><h2 className="bb-k">Find your next event</h2><h3>We look forward to welcoming you</h3><p>Check out our upcoming events and start planning your visit today.</p></div>
          <Btn t="Explore What's On" v="l" />
        </div>
      </section>

      <section className="bb-ig">{IG.map((i, k) => <figure key={i} className={k % 2 ? "s" : "t"} data-par={k % 2 ? "" : undefined}><img src={U(i, 700)} alt="" /></figure>)}</section>

      <footer className="bb-foot">
        <div className="bb-foot-top">
          <div><Logo light /><span className="bb-soc">f ◎ ♪</span></div>
          <nav>
            <div><p>Quick links</p>{["Home", "Drink & Dine", "Memberships", "What's On", "Functions", "Bowls"].map((l) => <a key={l} href="#">{l}</a>)}</div>
            <div><p>Resources</p>{["Annual report", "Financial report", "Voting information", "Annual meeting", "Careers", "Newsletters"].map((l) => <a key={l} href="#">{l}</a>)}</div>
            <div><p>Contact us</p><a href="#">00 0000 0000</a><a href="#">1 Sample Street, Bellbird</a><a href="#">hello@clubbellbird.example</a></div>
          </nav>
        </div>
        <div className="bb-foot-bot"><span>© 2026 Club Bellbird, a fictional club</span><nav><a href="#">Self exclusion</a><a href="#">Responsible service</a><a href="#">Sustainability</a><a href="#">Facilities</a></nav><span>Motion Library study</span></div>
      </footer>
    </div>
  );
}
