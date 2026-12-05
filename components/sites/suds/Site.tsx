"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const ALL = ["Ceramic Coating", "3-Step Paint Sealant", "Otter Bath", "Ultra Shine", "Wax to Seal", "Triple Foam Wash", "Rain Repellent", "Wheel Bright & Tire Shine", "Bug Breakdown", "Foam Wash", "Power Blow Dry"];
const PLANS = [
  { n: "Lucky Otter", has: 10, u: "$29.99", s: "$15", dark: false, tall: 1 },
  { n: "Ceramic Otter", has: 11, u: "$39.99", s: "$22", dark: true, tall: 2, badge: "Longest protection", note: "Add up to 4 additional vehicles for 40% or more off the regular price!" },
  { n: "Good", has: 3, u: "$19.99", s: "$10", dark: false, tall: 0 },
];
const TILES = [
  { t: "Ceramic Otter Wash", img: "1633014041037-f5446fb4ce99" },
  { t: "Free vacuums (most locations) & air tools", img: "1735012316426-0494b0d1352b" },
  { t: "Friendly team at every site", img: "1543857182-68106299b6b2" },
  { t: "Suds app", mascot: true },
];

function Otter({ cls = "" }: { cls?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`sd-otter ${cls}`} aria-hidden>
      <ellipse cx="100" cy="150" rx="62" ry="44" fill="#8a5a33" />
      <circle cx="100" cy="88" r="56" fill="#a26b3f" />
      <ellipse cx="100" cy="104" rx="34" ry="26" fill="#f2d3a9" />
      <circle cx="56" cy="46" r="13" fill="#8a5a33" /><circle cx="144" cy="46" r="13" fill="#8a5a33" />
      <g className="sd-shades"><rect x="58" y="70" width="36" height="22" rx="8" fill="#111" /><rect x="106" y="70" width="36" height="22" rx="8" fill="#111" /><path d="M94 78h12" stroke="#111" strokeWidth="4" /><path d="M64 74l10 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" /></g>
      <ellipse cx="100" cy="100" rx="9" ry="6" fill="#3a2414" />
      <path d="M88 114q12 10 24 0" stroke="#3a2414" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M60 30q40-26 80 0l-6 12q-34-18-68 0z" fill="#ffc400" /><path d="M60 30q-14 6-20 18l20-6z" fill="#ffc400" />
      <rect x="120" y="120" width="44" height="64" rx="8" fill="#7d00b7" transform="rotate(14 142 152)" /><rect x="126" y="128" width="32" height="44" rx="4" fill="#fff" transform="rotate(14 142 152)" />
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"u" | "s">("u");
  const [zip, setZip] = useState("");

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.fromTo(".sd-hero img", { scale: 1.15 }, { scale: 1, duration: 2, ease: "power3.out" });
      gsap.from(".sd-hero h1 span", { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "back.out(1.4)", delay: 0.2 });
      gsap.from(".sd-find, .sd-rating, .sd-near", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1, delay: 0.6 });
      gsap.utils.toArray<HTMLElement>(".sd-plans").forEach((el) => {
        gsap.from(el.querySelectorAll(".sd-plan"), { y: 80, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%" } });
      });
      gsap.from(".sd-tile", { y: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".sd-tiles", start: "top 80%" } });
      gsap.to(".sd-tile .sd-otter", { rotate: 6, y: -10, duration: 1.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      // merch banner: the colour wave slides in and the mascot drops on
      gsap.fromTo(".sd-wave", { xPercent: 30 }, { xPercent: 0, ease: "power2.out", scrollTrigger: { trigger: ".sd-merch", start: "top 85%", end: "center center", scrub: true } });
      gsap.from(".sd-merch .sd-otter", { y: -200, rotate: -40, duration: 1.2, ease: "bounce.out", scrollTrigger: { trigger: ".sd-merch", start: "top 60%" } });
      gsap.from(".sd-rev", { y: 60, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".sd-revs", start: "top 75%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  const Toggle = () => (
    <div className="sd-toggle" role="tablist"><button role="tab" aria-selected={mode === "u"} className={mode === "u" ? "is-on" : ""} onClick={() => setMode("u")}>Unlimited</button><button role="tab" aria-selected={mode === "s"} className={mode === "s" ? "is-on" : ""} onClick={() => setMode("s")}>Single Wash</button><i style={{ transform: `translateX(${mode === "u" ? 0 : 100}%)` }} /></div>
  );
  const Plans = () => (
    <div className="sd-plans">
      {PLANS.map((p) => (
        <article key={p.n} className={`sd-plan t${p.tall}${p.dark ? " is-dark" : ""}`}>
          {p.badge && <span className="sd-badge">{p.badge}</span>}
          <div className="sd-plan-top">
            <h3>{p.n}{p.n !== "Good" && <sup>®</sup>}</h3>
            {p.dark && <p>Enhance the look and durability of your vehicle with our ceramic coating, offering a deeper shine, a smoother finish and stronger protection.</p>}
            <div className="sd-price"><b key={mode}>{mode === "u" ? p.u : p.s}</b><small>{mode === "u" ? "/month" : "/wash"} · sample</small></div>
            <a href="#" className="sd-buy">Purchase Now →</a>
          </div>
          {p.note && mode === "u" && <p className="sd-note">{p.note}</p>}
          <ul>{ALL.map((f, i) => { const ok = p.dark || (p.n === "Lucky Otter" ? i > 0 : i >= ALL.length - p.has); return <li key={f} className={ok ? "" : "is-no"}><i>{ok ? "✓" : "✕"}</i>{f}</li>; })}</ul>
        </article>
      ))}
    </div>
  );

  return (
    <div className="sd" ref={root}>
      <section className="sd-hero">
        <img src={U("1633014041037-f5446fb4ce99", 2200)} alt="" />
        <header className="sd-head">
          <a href="#" className="sd-logo"><span>Suds</span><small>CAR WASH</small></a>
          <nav>{["Why Membership", "Why Suds", "Locations", "Careers ⌄", "More ⌄", "Support ⌄", "Sign In ⌄"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
          <button className="sd-burger" aria-label="Menu"><i /><i /><i /></button>
        </header>
        <h1><span>Don&rsquo;t Drive</span><span>Dirty</span></h1>
        <form className="sd-find" onSubmit={(e) => e.preventDefault()}><input placeholder="Enter Zip Code" value={zip} onChange={(e) => setZip(e.target.value)} /><button>Find My Plan →</button></form>
        <a href="#" className="sd-near">Find Nearby Locations</a>
        <p className="sd-rating"><b>G</b> ★★★★★ Rating placeholder</p>
      </section>

      <section className="sd-pick">
        <h2>Pick The Car Wash That Works For You</h2>
        <Toggle />
        <Plans />
      </section>

      <section className="sd-benefits">
        <h2>Membership Benefits</h2>
        <div className="sd-bar"><p>Get a fast, high-quality wash with water-saving technology, unlimited membership plans and premium protection, <b>keeping your car spotless and shiny every day!</b></p><a href="#">Find Car Wash →</a></div>
        <div className="sd-tiles">
          {TILES.map((t) => <figure key={t.t} className={`sd-tile${t.mascot ? " is-purple" : ""}`}>{t.img ? <img src={U(t.img, 900)} alt="" /> : <Otter />}<figcaption>{t.t}</figcaption></figure>)}
        </div>
      </section>

      <section className="sd-merch">
        <img src={U("1543857182-68106299b6b2", 1400)} alt="" />
        <svg className="sd-wave" viewBox="0 0 900 573" preserveAspectRatio="none" aria-hidden><path d="M320 0 C 180 160, 380 300, 220 573 H900 V0z" fill="#1d4fd8" /><path d="M260 0 C 120 160, 320 300, 160 573 H220 C 380 300, 180 160, 320 0z" fill="#fff" /><path d="M200 0 C 60 160, 260 300, 100 573 H160 C 320 300, 120 160, 260 0z" fill="#f79239" /><path d="M140 0 C 0 160, 200 300, 40 573 H100 C 260 300, 60 160, 200 0z" fill="#ffc400" /></svg>
        <Otter />
        <div className="sd-merch-t"><h2><small>Limited Edition</small>Suds Merch</h2><p>Limited quantities available.</p><a href="#">Shop Now →</a><span>Create your merch account and start shopping ↗</span></div>
      </section>

      <section className="sd-revs">
        <div className="sd-revs-l"><h2>What Our Customers Are Saying</h2><p>Real reviews go here. These cards are placeholders until verified customer reviews are connected.</p></div>
        <div className="sd-rev-cols">{[0, 1, 2].map((c) => <div key={c} className={`sd-rev-col c${c}`}>{[0, 1].map((k) => <article key={k} className="sd-rev"><i>&ldquo;</i><p>Sample review text. Replace with a real customer&rsquo;s words before launch.</p><span><b>{"ABC"[c]}</b>Customer name</span></article>)}</div>)}</div>
      </section>

      <section className="sd-pick is-2"><Toggle /><Plans /></section>

      <footer className="sd-foot">
        <div><h2>Suds Car Wash ©</h2><p>A fictional brand for a Motion Library study.</p><form onSubmit={(e) => e.preventDefault()}><input placeholder="Email for wash deals" /><button>Sign up</button></form></div>
        <nav><p>Company</p><div>{["Refer-A-Friend", "Charitable Giving", "Fundraising", "Terms of Use", "Commercial Accounts", "New & Coming Locations"].map((l) => <a key={l} href="#">{l}</a>)}</div><div>{["About", "Newsroom", "Privacy Policy", "Your Privacy Choices", "Terms of Service", "Cookie Settings"].map((l) => <a key={l} href="#">{l}</a>)}</div></nav>
      </footer>
    </div>
  );
}
