"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

const STAMPS: [string, string, number, number, number][] = [
  ["1548957175-84f0f9af659e", "Big mountain trip", 340, 60, -6],
  ["1611083517823-b432dc3b7320", "Beach week", 560, 50, 4],
  ["1616431505321-8adf35f76a58", "The perfect rental car", 20, 290, -4],
  ["1645624845048-57f1b9f56a65", "Family lake holiday", 140, 450, 5],
  ["1507612869432-28bf856d0818", "Summer road trip", 1080, 500, -5],
  ["1629366961667-6c232190f6f7", "Sunset drive", 1190, 130, 6],
];
const POLICY: [string, string, string, string?][] = [
  ["Emergency Medical & Hospital", "Unlimited (sample)", "Cover for treatment if you get sick or injured while travelling. (Sample wording.)", "1520880867055-1e30d1cb001c"],
  ["Illness While Travelling", "Unlimited (sample)", "Cover for medical treatment if you fall ill abroad. (Sample wording.)"],
  ["Trip Cancellation", "Up to $00,000", "Cover for pre-paid, non-refundable costs if you need to cancel. (Sample wording.)"],
  ["Luggage & Belongings", "Up to $0,000", "Cover for bags that are damaged, stolen or lost. (Sample wording.)", "1504836054726-3e36882ddaf9"],
  ["Personal Accident", "$00,000", "Cover if an accident during the trip causes lasting injury. (Sample wording.)"],
  ["Travel Delay", "$0,000", "Cover for accommodation if you are delayed. (Sample wording.)", "1609970105047-d0cbe314122d"],
  ["Personal Liability", "$0,000,000", "Cover if your negligence causes property damage. (Sample wording.)"],
];
const ADDONS: [string, string][] = [["Motorcycle & Moped", "1616432119481-2876a5d92249"], ["Ski & Snow Cover", "1599828586134-fbaff96c63d5"], ["Rental Car Excess", "1616431505321-8adf35f76a58"], ["Boat & Cruise Cover", "1645624845048-57f1b9f56a65"], ["Pet Boarding Cover", "1758653003886-a70e78de253d"]];
const FAQ: Record<string, string[]> = { Travel: ["What does travel insurance cover?", "What does it not cover?", "Am I covered for illness abroad?", "How much does it cost?"], General: ["How do I make a claim?", "Can I change my policy?", "When does cover start?", "How do I cancel?"] };

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [rev, setRev] = useState(0);
  const [on, setOn] = useState(1);
  const [tab, setTab] = useState("Travel");
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".tt-stamp", { scale: 0, rotate: () => gsap.utils.random(-40, 40), duration: 0.8, stagger: 0.08, ease: "back.out(1.8)", delay: 0.2 });
      gsap.utils.toArray<HTMLElement>(".tt-stamp").forEach((s, i) => gsap.to(s, { y: i % 2 ? 12 : -12, duration: 2.6 + i * 0.3, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.2 }));
      gsap.from(".tt-hero h1, .tt-quote", { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.4 });
      gsap.to(".tt-logos", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
      gsap.from(".tt-pol", { y: 60, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: ".tt-polg", start: "top 80%" } });
      gsap.from(".tt-tile", { y: 80, rotate: (i) => (i % 2 ? 4 : -4), opacity: 0, duration: 0.9, stagger: 0.08, ease: "back.out(1.4)", scrollTrigger: { trigger: ".tt-tiles", start: "top 80%" } });
      gsap.from(".tt-post", { y: 50, opacity: 0, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: ".tt-posts", start: "top 80%" } });
      gsap.from(".tt-cta-in", { y: 60, scale: 0.96, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".tt-cta", start: "top 75%" } });
    }, R);
    return () => ctx.revert();
  }, []);

  const Logo = ({ c = "" }: { c?: string }) => <a href="#" className={`tt-logo ${c}`}>Toast</a>;

  return (
    <div className="tt" ref={root}>
      <header className="tt-head"><Logo /><a href="#" className="tt-menu">Menu</a><a href="#" className="tt-login">Login</a><a href="#" className="tt-get">Get insured</a></header>

      <section className="tt-hero">
        {STAMPS.map(([img, cap, x, y, r]) => <figure key={img} className="tt-stamp" style={{ left: x, top: y, rotate: `${r}deg` }}><small>* {cap}</small><span><img src={U(img, 300)} alt="" /></span></figure>)}
        <h1>Travel insurance for every adventure</h1>
        <a href="#" className="tt-quote">Get a quote <i>→</i></a>
        <div className="tt-badges"><span>Award badge placeholder</span><span>Award badge placeholder</span></div>
      </section>

      <section className="tt-press"><div className="tt-logos">{Array.from({ length: 16 }, (_, i) => <span key={i}>Press logo placeholder</span>)}</div></section>

      <section className="tt-revs">
        <div className="tt-revs-h"><h2>For smart people going places</h2><p>★★★★★ Rating summary placeholder</p><div className="tt-arr"><button onClick={() => setRev(Math.max(0, rev - 1))} aria-label="Previous">←</button><button onClick={() => setRev(Math.min(3, rev + 1))} aria-label="Next">→</button></div></div>
        <div className="tt-revs-v"><div className="tt-revs-t" style={{ transform: `translateX(${-rev * 336}px)` }}>{["w", "p", "g", "w", "p", "g"].map((c, i) => <article key={i} className={`tt-rev c-${c}`}>{c === "w" && <figure><img src={U(["1490578474895-699cd4e2cf59", "1532498551838-b7a1cfac622e"][i % 2], 500)} alt="" /></figure>}<p>&ldquo;Sample customer review. Replace with a verified review and its source.&rdquo;</p><small>Customer name</small><b>★★★★★ <em>review source</em></b></article>)}</div></div>
      </section>

      <section className="tt-policy">
        <h2>One policy with all the essentials*</h2><a href="#" className="tt-btn w">Get travel insurance</a>
        <div className="tt-polg">{POLICY.map(([t, lim, d, img]) => <article key={t} className={`tt-pol${img ? " has-img" : ""}`}>{img && <img src={U(img, 600)} alt="" />}<em>{lim}</em><h4>{t}</h4><p>{d}</p></article>)}<article className="tt-pol plum"><h4>+ Other included benefits</h4><p>Sample summary of extra benefits. See the policy wording for limits and conditions.</p></article></div>
      </section>

      <section className="tt-feat">
        <h2>Total peace of mind</h2><p>Get covered in minutes (sample claim)</p>
        <div className="tt-tiles">
          <article className="tt-tile pink"><h5>24/7 emergency assistance</h5><p>Help on the phone whatever the time zone. (Sample.)</p><b>24/7</b></article>
          <article className="tt-tile cyan"><h5>Quick claims process</h5><p>A fully online claims flow. (Sample.)</p><b>easy claims</b></article>
          <article className="tt-tile dark"><h5>$0 excess on add-ons</h5><p>Sample feature copy. Check the policy wording.</p><b>$0 excess</b></article>
          <article className="tt-tile plum"><h5>$000 excess on the rest</h5><p>Sample feature copy.</p><b>$000</b></article>
          <article className="tt-tile green"><h5>Covered in 000 countries</h5><p>Sample feature copy.</p><b>000</b></article>
        </div>
      </section>

      <section className="tt-add">
        <div><h2>Plus more options for the adventurers*</h2><p>Customise your cover to add what you need</p>
          <ul>{ADDONS.map(([t], i) => <li key={t} className={on === i ? "is-on" : ""}><button onClick={() => setOn(i)}><i />{t}</button>{on === i && <p>Sample description of what this add-on covers. Limits and conditions apply.</p>}</li>)}</ul></div>
        <figure>{ADDONS.map(([t, img], i) => <img key={t} src={U(img, 900)} alt="" className={on === i ? "is-on" : ""} />)}</figure>
      </section>

      <section className="tt-blog"><h2>Guiding you every step of the way</h2><p>Insurance can be confusing, so here are simple guides to make things smoother.</p><a href="#" className="tt-btn y">Read the blog</a>
        <div className="tt-posts">{[["1477959858617-67f85cf4f1df", "Entry requirements: a sample checklist"], ["1513407030348-c983a97b98d8", "Sample guide to travelling with medication"], ["1625726411847-8cbb60cc71e6", "Sample guide to travel delays"]].map(([img, t]) => <a key={t} href="#" className="tt-post"><figure><img src={U(img, 700)} alt="" /></figure><span>Travel tips</span><h4>{t}</h4></a>)}</div>
      </section>

      <section className="tt-faq"><h2>Frequently asked questions</h2>
        <div className="tt-faq-g"><div className="tt-tabs">{Object.keys(FAQ).map((k) => <button key={k} className={tab === k ? "is-on" : ""} onClick={() => { setTab(k); setOpen(-1); }}><i />{k}</button>)}</div>
          <ul>{FAQ[tab].map((q, i) => <li key={q} className={open === i ? "is-open" : ""}><button onClick={() => setOpen(open === i ? -1 : i)}>{q}<span>⌄</span></button><div><p>Sample answer. Replace with reviewed wording from the policy documents.</p></div></li>)}</ul></div>
      </section>

      <section className="tt-cta"><div className="tt-cta-in"><div><h2>Get a free quote today</h2><p>It takes a couple of minutes. (Sample.)</p></div><a href="#" className="tt-cta-card"><img src={U("1761472084994-61d80b8f4053", 1000)} alt="" /><span className="tt-logo sm">Toast</span><h3>Travel worry-free with your best mates</h3><i>→</i></a></div></section>

      <footer className="tt-foot"><div><Logo c="big" /><p>© 2026 Toast, a fictional insurer · Motion Library study</p></div>
        {[["Popular destinations", ["Destination one", "Destination two", "Destination three", "Destination four"]], ["Travel insurance", ["International", "Cruise", "Rental car excess", "Ski"]], ["Useful links", ["Policy documents", "Privacy", "Terms", "Support"]]].map(([h, l]) => <div key={h as string}><b>{h as string}</b>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>)}
        <p className="tt-fine">* Sample disclaimer. Benefits, limits and conditions would be set out in the real policy documents.</p>
      </footer>
    </div>
  );
}
