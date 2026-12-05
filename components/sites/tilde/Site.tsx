"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

type P = [string, string, string, string, string?];
const POP: P[] = [
  ["Soft Ombre", "Square (XS)", "1610992015762-45dca7fa3a85", "1630843599725-32ead7671867"],
  ["Cherry Lacquer", "Almond", "1748163432725-454f46f68340", "1638668518908-7014917e4507", "New"],
  ["Micro French", "Square (XS)", "1630843599725-32ead7671867", "1643648854897-7b5845b4c04c"],
  ["Petal Pink", "Almond", "1519014816548-bf5fe059798b", "1610992015732-2449b76344bc"],
  ["Ruby Gloss", "Oval", "1707429495962-e8d55b4d5ffe", "1645566372784-7d017ad7643b", "New"],
  ["Forest Chrome", "Almond", "1606168054091-74617220d1db", "1660241657459-554031137e4f"],
  ["Glazed Pearl", "Square (S)", "1599206676335-193c82b13c9e", "1588015810531-dd522c9c8bbb"],
];
const NEW: P[] = [
  ["Holiday Red", "Almond", "1638668518908-7014917e4507", "1748163432725-454f46f68340", "New"],
  ["Candy Stripe", "Stiletto", "1643648855057-ceb71f48ace8", "1777287852750-53eb2ca506e9", "New"],
  ["Gold Leaf", "Almond", "1586973762963-9c610b87803d", "1720343409646-960f6dcccae3", "New"],
  ["Wine Cat Eye", "Square (XS)", "1645566373617-866af9e5c599", "1707429495962-e8d55b4d5ffe", "Sold out"],
  ["Rose Quartz", "Oval", "1643648854897-7b5845b4c04c", "1519014816548-bf5fe059798b", "New"],
  ["Oat Milk", "Square (S)", "1610992015732-2449b76344bc", "1610992015762-45dca7fa3a85"],
];
const COMBO: P[] = [
  ["Build Your Own Bundle", "2 to 4 sets", "1632345031435-8727f6897d53", "1522337660859-02fbefca4702", "Save"],
  ["Duo: Soft Ombre & Oat Milk", "Square (XS)", "1610992015762-45dca7fa3a85", "1610992015732-2449b76344bc", "Save"],
  ["Duo: Cherry & Ruby", "Almond", "1748163432725-454f46f68340", "1707429495962-e8d55b4d5ffe", "Save"],
  ["Trio: Everyday Neutrals", "Mixed", "1630843599725-32ead7671867", "1599206676335-193c82b13c9e", "Save"],
  ["Duo: Forest & Gold", "Almond", "1606168054091-74617220d1db", "1586973762963-9c610b87803d", "Save"],
];
const QUIZ = ["Broken or damaged nails", "Salon visits are too expensive", "They don't last long enough", "I don't have the time"];

const I = {
  search: <svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M13 13l5 5" stroke="currentColor" strokeWidth="1.5" /></svg>,
  user: <svg viewBox="0 0 20 20"><circle cx="10" cy="7" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M3 18c1-4 4-5 7-5s6 1 7 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>,
  heart: <svg viewBox="0 0 20 20"><path d="M10 17S2 12 2 7a4 4 0 018-1 4 4 0 018 1c0 5-8 10-8 10z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>,
  bag: <svg viewBox="0 0 20 20"><path d="M3 6h14l-1 12H4zM7 6V4a3 3 0 016 0v2" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>,
  globe: <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M2 10h16M10 2c3 3 3 13 0 16M10 2c-3 3-3 13 0 16" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>,
};

function Carousel({ title, items, it = false }: { title: React.ReactNode; items: P[]; it?: boolean }) {
  const [i, setI] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [added, setAdded] = useState("");
  const max = Math.max(0, items.length - 4);
  return (
    <section className="tl-car">
      <h2 className={it ? "is-it" : ""}>{title}</h2>
      <div className="tl-car-v">
        <div className="tl-car-t" style={{ transform: `translateX(calc(${-i} * (var(--card) + 16px)))` }}>
          {items.map(([n, s, a, b, tag]) => (
            <article key={n} className="tl-card">
              <a href="#" className="tl-card-img"><img src={U(a)} alt="" /><img src={U(b)} alt="" className="b" />{tag && <span className={`tl-tag${tag === "Sold out" ? " so" : ""}`}>{tag}</span>}</a>
              <button className={`tl-heart${liked[n] ? " is-on" : ""}`} onClick={() => setLiked({ ...liked, [n]: !liked[n] })} aria-label="Wishlist">{I.heart}</button>
              <h3>{n}</h3>
              <p className="tl-meta"><b>{s.toUpperCase()}</b> · more shapes</p>
              <p className="tl-price">$00 <small>sample price</small></p>
              <button className={`tl-add${added === n ? " is-done" : ""}`} onClick={() => { setAdded(n); setTimeout(() => setAdded(""), 1400); }}>{tag === "Sold out" ? "Notify me" : added === n ? "Added ✓" : "Add to cart"}</button>
            </article>
          ))}
        </div>
      </div>
      <div className="tl-car-c"><button onClick={() => setI(Math.max(0, i - 1))} aria-label="Previous">←</button><span className="tl-prog"><i style={{ width: `${((i + 4) / items.length) * 100}%` }} /></span><button onClick={() => setI(Math.min(max, i + 1))} aria-label="Next">→</button></div>
    </section>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [gift, setGift] = useState(false);
  const [step, setStep] = useState(0);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false; try { seen = sessionStorage.getItem("tl-gift") === "1"; } catch { /* storage blocked */ }
    const t = seen ? 0 : window.setTimeout(() => setGift(true), 7000);
    const sl = window.setInterval(() => setSlide((x) => (x + 1) % 2), 5000);
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.utils.toArray<HTMLElement>(".tl-car").forEach((c) => gsap.from(c.querySelectorAll(".tl-card"), { y: 40, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 80%" } }));
      gsap.utils.toArray<HTMLElement>(".tl-banner img").forEach((im) => gsap.fromTo(im, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.from(".tl-story h2, .tl-story p, .tl-story .tl-btn", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".tl-story", start: "top 75%" } });
      gsap.from(".tl-word", { yPercent: 40, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".tl-foot", start: "top 85%" } });
    }, R);
    return () => { ctx.revert(); clearTimeout(t); clearInterval(sl); };
  }, []);

  const close = () => { setGift(false); try { sessionStorage.setItem("tl-gift", "1"); } catch { /* storage blocked */ } };

  return (
    <div className="tl" ref={root}>
      <p className="tl-ann">Free shipping over $00 (sample threshold)</p>
      <header className="tl-head">
        <a href="#" className="tl-logo">TILDE NAILS</a>
        <nav><a href="#">Press-on nails</a><a href="#">Accessories</a><a href="#">Help</a></nav>
        <div className="tl-ic">{I.search}{I.globe}{I.user}{I.heart}<span className="tl-bag">{I.bag}<i>0</i></span></div>
      </header>
      <p className="tl-rate">★★★★★ Review rating placeholder</p>

      <section className="tl-hero">
        {["1632345031435-8727f6897d53", "1637264718120-e70224dc0662"].map((img, i) => <img key={img} src={U(img, 2000)} alt="" className={i === slide ? "is-on" : ""} />)}
        <div className="tl-hero-t"><h1>Salon nails in minutes</h1><p>Reusable press-ons, no salon chair needed.</p><a href="#" className="tl-btn l">Shop now</a></div>
        <div className="tl-dots">{[0, 1].map((d) => <button key={d} className={d === slide ? "is-on" : ""} onClick={() => setSlide(d)} aria-label={`Slide ${d + 1}`} />)}</div>
      </section>
      <p className="tl-uni">New to press-ons? <a href="#">Learn at our Nail School</a></p>

      <Carousel title="Popular" items={POP} />

      <section className="tl-banner"><img src={U("1645566372784-7d017ad7643b", 2000)} alt="" /><div><h2>New collection</h2><p>Wrapped in red</p><a href="#" className="tl-btn l">Shop now</a></div></section>

      <Carousel title="New in" items={NEW} />
      <Carousel title="Bestsellers" items={[...POP].reverse()} />

      <section className="tl-ugc">
        <h2>Seen on you</h2>
        <div className="tl-ugc-g">{[["1720343409646-960f6dcccae3", "Cherry Lacquer"], ["1637264718120-e70224dc0662", "Soft Ombre"], ["1588359953494-0c215e3cedc6", "Oat Milk"], ["1604902396830-aca29e19b067", "Petal Pink"], ["1690749072212-373daf1d58ca", "Glazed Pearl"]].map(([img, p]) => <article key={img}><figure><img src={U(img, 600)} alt="" /><span className="tl-play">▶</span></figure><div className="tl-ugc-p"><img src={U(img, 120)} alt="" /><p>{p}<br /><small>$00 sample</small></p><a href="#">Add</a></div></article>)}</div>
      </section>

      <Carousel title={<>Save on <em>Combos</em></>} items={COMBO} />

      <section className="tl-story">
        <div><p className="tl-k">The story behind</p><h2>Tilde Nails</h2><p>Tilde Nails is a fictional brand made for this study: beautiful nails in minutes, with salon-looking results and a lighter footprint, made reusable on purpose.</p><a href="#" className="tl-btn">About us</a></div>
        <figure><img src={U("1632345031435-8727f6897d53", 1200)} alt="" /></figure>
        <ul className="tl-usp">{["Customer count placeholder", "Reusable sets", "Ships in 1 to 2 days (sample)", "Nail help from our team"].map((u, i) => <li key={u}><span>{["♡", "↺", "▭", "?"][i]}</span>{u}</li>)}</ul>
      </section>

      <section className="tl-banner big"><img src={U("1606168054091-74617220d1db", 2000)} alt="" /><div><h2>Learn at<br /><em>Nail School</em></h2><p>Tips and tricks for long-lasting results</p><a href="#" className="tl-btn l">Learn</a></div></section>

      <footer className="tl-foot">
        <p className="tl-word">TILDE NAILS</p>
        <div className="tl-fp">
          <div className="tl-fc"><div><b>Shop</b><a href="#">Press-on nails</a><a href="#">Accessories</a><a href="#">Gift cards</a></div><div><b>Support</b><a href="#">Instructions</a><a href="#">Nail school</a><a href="#">FAQ</a><a href="#">Returns</a><a href="#">Shipping</a></div></div>
          <div className="tl-soc"><a href="#">Social one ↗</a><a href="#">Social two ↗</a><a href="#">Social three ↗</a></div>
          <h3>Want 10% off? <small>(sample offer)</small></h3><p>Join our newsletter for launches and offers.</p>
          <form onSubmit={(e) => e.preventDefault()}><input placeholder="Email" /><button aria-label="Subscribe">→</button></form>
          <p className="tl-legal">Terms · Privacy · Cookies · © 2026 Tilde Nails, a fictional brand · Motion Library study</p>
        </div>
      </footer>

      {gift && (
        <div className="tl-modal" onClick={close}>
          <div className="tl-gift" onClick={(e) => e.stopPropagation()}>
            <div className="tl-gift-t">
              {step === 0 ? <>
                <h3>You&rsquo;ve got a gift 🎁</h3><p>As a new visitor you get a <b>welcome gift</b>. What&rsquo;s your biggest challenge when doing your nails?</p>
                {QUIZ.map((q) => <button key={q} onClick={() => setStep(1)}>{q}</button>)}
              </> : <><h3>Thanks!</h3><p>Your welcome offer would appear here. (Sample flow, no code issued.)</p><button onClick={close}>Start shopping</button></>}
              <a href="#" onClick={(e) => { e.preventDefault(); close(); }}>No thanks, I don&rsquo;t want a gift</a>
            </div>
            <figure><img src={U("1637264718120-e70224dc0662", 600)} alt="" /></figure>
          </div>
        </div>
      )}
    </div>
  );
}
