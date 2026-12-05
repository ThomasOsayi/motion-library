"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

/* my own product drawing: clear bottle with suspended capsules */
function Bottle({ tint = "#ffd84a", label = "Daylit", kind = 0 }: { tint?: string; label?: string; kind?: number }) {
  return (
    <svg viewBox="0 0 200 260" className="dl-bottle" aria-hidden>
      <ellipse cx="100" cy="246" rx="62" ry="8" fill="rgba(20,43,111,.12)" />
      {kind === 1 ? <path d="M40 60h120v170q0 12-12 12H52q-12 0-12-12z" fill="#3d6b3a" /> : <path d="M48 70q0-14 14-14h76q14 0 14 14v158q0 14-14 14H62q-14 0-14-14z" fill="rgba(255,255,255,.55)" stroke="rgba(20,43,111,.25)" strokeWidth="2" />}
      <rect x="66" y="30" width="68" height="30" rx="6" fill={kind === 1 ? "#2d4f2b" : "rgba(255,255,255,.8)"} stroke="rgba(20,43,111,.25)" strokeWidth="2" />
      {kind !== 1 && Array.from({ length: 9 }, (_, i) => <rect key={i} x={64 + (i % 3) * 26} y={96 + Math.floor(i / 3) * 38} width="16" height="34" rx="8" fill={tint} stroke="rgba(0,0,0,.08)" transform={`rotate(${(i * 37) % 50 - 25} ${72 + (i % 3) * 26} ${113 + Math.floor(i / 3) * 38})`} />)}
      <text x="100" y={kind === 1 ? 140 : 214} textAnchor="middle" fontSize="18" fontWeight="600" fill={kind === 1 ? "#ffe35a" : "#142b6f"} fontFamily="inherit">{label}</text>
    </svg>
  );
}

const PRODS: [string, string, string, number, string?][] = [
  ["Essential for Women 18+", "Multivitamin", "#ffd84a", 0, "Bestseller"],
  ["Daily Greens", "Gut + Metabolism", "#7dbb5b", 1, "New"],
  ["Synbiotic+", "Gut health", "#f2f0e6", 0],
  ["Prenatal Multivitamin", "Essential for Women", "#ffd84a", 0, "Bestseller"],
  ["Sleep BioSeries", "Relaxation", "#c9b7f0", 0],
  ["Creatine Daily", "Performance", "#ffffff", 0, "New"],
];
const CATS: [string, string][] = [["Multivitamins", "1728727217834-b190862837a3"], ["Pregnancy", "1728727242233-0924178c1fb1"], ["Nutrients", "1707129785947-ddc627a8bab9"], ["Relaxation", "1695990190064-e8ca2ca16af6"], ["Gut health", "1664956618021-73c47736845e"]];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [cart, setCart] = useState(0);
  const [pop, setPop] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false; try { seen = sessionStorage.getItem("dl-pop") === "1"; } catch { /* storage blocked */ }
    const t = seen ? 0 : window.setTimeout(() => setPop(true), 8000);
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".dl-hero-img", { clipPath: "inset(0 100% 0 0 round 0 0 24px 0)", duration: 1.4, ease: "power4.inOut" });
      gsap.from(".dl-hero h1 .w", { yPercent: 110, duration: 1, stagger: 0.05, ease: "power4.out", delay: 0.4 });
      gsap.to(".dl-badge", { rotate: 360, duration: 18, ease: "none", repeat: -1 });
      gsap.from(".dl-prod", { y: 60, opacity: 0, duration: 0.8, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: ".dl-prods", start: "top 80%" } });
      gsap.utils.toArray<HTMLElement>(".dl-bottle").forEach((b, k) => gsap.to(b, { y: -6, duration: 2 + (k % 3) * 0.4, yoyo: true, repeat: -1, ease: "sine.inOut" }));
      gsap.from(".dl-trust li", { y: 30, opacity: 0, duration: 0.7, stagger: 0.07, scrollTrigger: { trigger: ".dl-trust", start: "top 85%" } });
      gsap.fromTo(".dl-idea figure", { clipPath: "circle(20% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "none", scrollTrigger: { trigger: ".dl-idea", start: "top bottom", end: "center center", scrub: true } });
      gsap.from(".dl-pin", { scale: 0, duration: 0.6, stagger: 0.15, ease: "back.out(3)", scrollTrigger: { trigger: ".dl-map", start: "top 70%" } });
      gsap.to(".dl-social-t", { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
      gsap.utils.toArray<HTMLElement>(".dl-up").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
    }, R);
    return () => { ctx.revert(); clearTimeout(t); };
  }, []);

  const close = () => { setPop(false); try { sessionStorage.setItem("dl-pop", "1"); } catch { /* storage blocked */ } };
  const H = (t: string) => t.split(" ").map((w, k) => <span key={k}><span className="dl-wm"><span className={`w${w.startsWith("_") ? " it" : ""}`}>{w.replace("_", "")}</span></span>{" "}</span>);

  return (
    <div className="dl" ref={root}>
      <p className="dl-ann">✿ Gift yourself | Sample sale banner</p>
      <header className="dl-head"><a href="#">Menu</a><a href="#" className="dl-logo">Daylit</a><nav><a href="#">Our standards</a><span>⌕</span><span>◯</span><span className="dl-cart">▢<i>{cart}</i></span></nav></header>

      <section className="dl-hero">
        <figure className="dl-hero-img"><img src={U("1728727267814-792db55ce678", 1400)} alt="" /></figure>
        <div><h1>{H("Put _yourself on the list. Up to 00% off sitewide.")}</h1><small>(sample offer)</small><a href="#" className="dl-pill">Gift yourself</a></div>
      </section>

      <section className="dl-promo">
        <div className="dl-up"><h2>Starter sets</h2><p>Up to 00% off on sets, plus a free gift. Sample promotion copy.</p><a href="#" className="dl-pill">Shop sets</a></div>
        <figure className="dl-promo-img"><img src={U("1707129785947-ddc627a8bab9", 1100)} alt="" /><span className="dl-badge"><svg viewBox="0 0 100 100"><defs><path id="dlc" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs><circle cx="50" cy="50" r="48" fill="#ffd84a" /><text fontSize="10" fill="#142b6f" letterSpacing="2"><textPath href="#dlc">SAMPLE OFFER • FREE GIFT • SAMPLE OFFER •</textPath></text><text x="50" y="57" textAnchor="middle" fontSize="20" fontWeight="700" fill="#142b6f">00%</text></svg></span></figure>
      </section>

      <section className="dl-best">
        <div className="dl-best-h"><h2 className="dl-up">New &amp; bestselling</h2><a href="#">Shop all</a></div>
        <div className="dl-prods-v"><div className="dl-prods" style={{ transform: `translateX(calc(${-i} * (var(--pc) + 16px)))` }}>{PRODS.map(([n, s, tint, kind, tag]) => <article key={n} className="dl-prod"><div className="dl-prod-img">{tag && <em>{tag}</em>}<Bottle tint={tint} kind={kind} label={kind === 1 ? "Greens" : "Daylit"} /><button onClick={() => setCart(cart + 1)}>Add</button></div><h4>{n}</h4><p>{s}</p><b>From $00.00 <s>$00.00</s> <small>sample</small></b></article>)}</div></div>
        <div className="dl-arr"><button onClick={() => setI(Math.max(0, i - 1))} aria-label="Previous">←</button><button onClick={() => setI(Math.min(2, i + 1))} aria-label="Next">→</button></div>
      </section>

      <ul className="dl-trust">{["Capsule count placeholder", "Certification placeholder", "Traceable ingredients", "Research note placeholder", "Made with dietitians (sample)", "Vegan & non-GMO (sample)"].map((x, k) => <li key={x}><svg viewBox="0 0 24 24"><path d={["M4 12l5 5L20 6", "M12 2l8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6z", "M3 12h18M12 3c3 3 3 15 0 18", "M4 20h16M6 20V9l6-5 6 5v11", "M9 3v6l-5 9h16l-5-9V3", "M12 21V9M12 9C9 4 4 5 4 5s1 6 8 4zm0 0c3-5 8-4 8-4s-1 6-8 4z"][k]} fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>{x}</li>)}</ul>

      <section className="dl-idea"><figure><img src={U("1664956618021-73c47736845e", 1200)} alt="" /></figure><div><h2 className="dl-up">A radical idea: supplements that actually work.</h2><p className="dl-up">From research to capsule design, every formula is planned for how it works in the body. (Sample claim wording, to be reviewed.)</p><p className="dl-links"><a href="#">Our science &amp; design</a><a href="#">Our studies</a></p></div></section>

      <section className="dl-trace"><div><h2 className="dl-up">&ldquo;Clean&rdquo; isn&rsquo;t clear enough.</h2><p className="dl-up">We show where ingredients come from. Map and origins below are illustrative.</p></div>
        <div className="dl-map"><svg viewBox="0 0 600 360" aria-hidden><rect width="600" height="360" fill="#ffd84a" /><path d="M60 80c60-30 140-20 180 10s40 80 0 110-120 20-160-10-60-80-20-110zM300 60c80-20 180 10 220 60s0 120-60 140-140 0-180-40-60-140 20-160zM420 260c30-10 60 10 60 40s-40 40-60 20-20-50 0-60z" fill="#ffe680" stroke="#e8be1f" strokeWidth="2" /></svg>{[[22, 30, "Origin one"], [62, 40, "Origin two"], [76, 82, "Origin three"]].map(([x, y, n]) => <span key={n as string} className="dl-pin" style={{ left: `${x}%`, top: `${y}%` }}><i />{n}</span>)}</div>
      </section>

      <section className="dl-find"><h2 className="dl-up">Find your daily</h2><div className="dl-find-g">{CATS.map(([n, img], k) => <a key={n} href="#">{k % 2 === 1 && <em>New</em>}<figure><img src={U(img, 500)} alt="" /></figure><span>{n}</span></a>)}</div></section>

      <section className="dl-quote"><p className="dl-stars">★★★★★</p><blockquote>&ldquo;Sample customer quote. Replace with a verified review, used with <em>permission</em>.&rdquo;</blockquote><cite>Customer name · Product</cite></section>

      <section className="dl-team"><h2 className="dl-up">Scientific advisors</h2><p className="dl-up">Team and credentials below are placeholders.</p><div className="dl-team-g">{["1781888683081-3ac4b43f21db", "1599332069810-36309617bc8c", "1781888684719-6e1302ad68cf", "1573497491208-6b1acb260507"].map((img, k) => <figure key={img}><img src={U(img, 500)} alt="" /><figcaption><b>Advisor {k + 1}</b>Role placeholder</figcaption></figure>)}</div></section>

      <section className="dl-social"><h2>From our community</h2><div className="dl-social-w"><div className="dl-social-t">{[...Array(2)].flatMap((_, r) => ["1707129785947-ddc627a8bab9", "1664956617328-c2491040fa2c", "1729701028046-2bd5b736a6d7", "1664786908163-85ca46f85138", "1734607403132-40350099c752", "1670850757896-e1b6c3e311ea"].map((img) => <figure key={img + r}><img src={U(img, 400)} alt="" /></figure>))}</div></div></section>

      <footer className="dl-foot"><div className="dl-nl"><h3>We have high standards for emails too.</h3><form onSubmit={(e) => e.preventDefault()}><input placeholder="Enter your email" /><button>Subscribe</button></form></div>
        <div className="dl-cols">{[["Shop", ["Multivitamins", "Pregnancy", "Relaxation", "Gut health"]], ["Daylit", ["Our story", "Ingredients", "Studies", "Journal"]], ["More", ["Help", "Returns", "Contact", "Careers"]]].map(([h, l]) => <div key={h as string}><b>{h as string}</b>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>)}</div>
        <p className="dl-fine">© 2026 Daylit, a fictional brand · Motion Library study · Statements here are placeholders and not health claims.</p></footer>

      {pop && <div className="dl-modal" onClick={close}><div className="dl-pop" onClick={(e) => e.stopPropagation()}><button className="dl-x" onClick={close} aria-label="Close">×</button><mark>Gift yourself</mark><h3>Up to 00% off</h3><p><mark>Buy 1, get 00% off</mark><br /><mark>Buy 2, get 00% off</mark><br />Sample offer tiers</p><input placeholder="Email address" /><button className="dl-pill w">Sign up →</button><small>Sample consent text. Add real terms before launch.</small></div></div>}
    </div>
  );
}
