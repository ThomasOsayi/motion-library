"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* drawn merch, my own: tee / hoodie / cap / tote / bottle */
function Merch({ k, tint = "#ff6a3d" }: { k: number; tint?: string }) {
  const g = `fg${k}${tint.slice(1)}`;
  return (
    <svg viewBox="0 0 240 240" className="fj-merch" aria-hidden>
      <defs><linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stopColor="#f3efe8" /><stop offset="1" stopColor={tint} /></linearGradient></defs>
      {k === 0 && <path d="M70 40l30-12c6 12 34 12 40 0l30 12 34 34-26 22-14-10v126H76V86l-14 10-26-22z" fill={`url(#${g})`} stroke="#d8d2c8" strokeWidth="2" />}
      {k === 1 && <path d="M80 36c10-14 70-14 80 0l38 26 18 100-24 6-8-60v124H56V108l-8 60-24-6 18-100zM96 40c4 26 44 26 48 0" fill={`url(#${g})`} stroke="#d8d2c8" strokeWidth="2" />}
      {k === 2 && <g><path d="M40 140c0-56 36-80 80-80s80 24 80 80z" fill={`url(#${g})`} stroke="#d8d2c8" strokeWidth="2" /><path d="M30 140h190c0 14-30 22-70 18H40c-10 0-10-18-10-18z" fill={tint} /></g>}
      {k === 3 && <g><path d="M60 80h120l10 140H50z" fill={`url(#${g})`} stroke="#d8d2c8" strokeWidth="2" /><path d="M90 80c0-40 60-40 60 0" fill="none" stroke="#d8d2c8" strokeWidth="6" /></g>}
      {k === 4 && <g><rect x="90" y="20" width="60" height="30" rx="8" fill={tint} /><rect x="76" y="50" width="88" height="170" rx="22" fill={`url(#${g})`} stroke="#d8d2c8" strokeWidth="2" /></g>}
      <text x="120" y={k === 2 ? 118 : 120} textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f151d" fontFamily="inherit">FJ</text>
    </svg>
  );
}

const STAGES = ["Ideation", "Sourcing", "Sampling", "Production", "Distribution", "Selling"];
const ROWS: [string, string, string, number][] = [
  ["Go beyond boring blanks.", "Design each detail of your product from scratch, or choose from a catalogue of vetted blanks. (Sample copy.)", "blanks", 0],
  ["Find your perfect factory match.", "We vet manufacturers and match you with the one best suited to your product. (Sample copy.)", "map", 1],
  ["Get a full supply chain out of the box.", "Products delivered anywhere, or stored with us. We pick, pack and deliver each order. (Sample copy.)", "dots", 0],
  ["Sell your products directly to people and agents.", "Sell worldwide through a storefront connected to the supply chain. (Sample copy.)", "agent", 1],
];
const FAQ = ["What's the minimum order?", "How fast is this, really?", "What does it cost?", "What if a batch comes back wrong?", "What if I don't have a product yet?"];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [hero, setHero] = useState(0);
  const [stage, setStage] = useState(0);
  const [faq, setFaq] = useState(-1);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = RM ? 0 : window.setInterval(() => setHero((x) => (x + 1) % 5), 2400);
    const b = RM ? 0 : window.setInterval(() => setStage((x) => (x + 1) % STAGES.length), 2000);
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".fj-hero h1 span", { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out", delay: 0.1 });
      gsap.to(".fj-hero-p", { y: -14, rotate: 2, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".fj-logos", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
      gsap.to(".fj-cards", { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
      gsap.utils.toArray<HTMLElement>(".fj-up").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.utils.toArray<HTMLElement>(".fj-row figure").forEach((f) => gsap.fromTo(f, { y: 80, rotate: -2 }, { y: -30, rotate: 0, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.from(".fj-pin", { scale: 0, duration: 0.6, stagger: 0.2, ease: "back.out(3)", scrollTrigger: { trigger: ".fj-rows", start: "top 50%" } });
    }, R);
    return () => { ctx.revert(); clearInterval(a); clearInterval(b); };
  }, []);

  const Logo = ({ c = "" }: { c?: string }) => <a href="#" className={`fj-logo ${c}`}>FORJE</a>;

  return (
    <div className="fj" ref={root}>
      <header className="fj-head"><Logo /><nav><a href="#">Who it&rsquo;s for ⌄</a><a href="#">Past drops ⌄</a><a href="#">Community ⌄</a></nav><span className="fj-globe">◍</span><a href="#">Sign in</a></header>

      <section className="fj-hero">
        <div><p className="fj-back">Backed by <b>investor placeholder</b></p><h1><span>Turn your ideas</span><br /><span>into <em>real products.</em></span></h1><p>Go from prompt to physical product: designed, sourced and delivered with Forje AI. (Fictional product.)</p><div className="fj-ctas"><a href="#" className="fj-btn">Start creating ↗</a><a href="#" className="fj-btn l">Book a demo</a></div><small>Made locally (sample)</small></div>
        <div className="fj-hero-p">{[0, 1, 2, 3, 4].map((k) => <div key={k} className={k === hero ? "is-on" : ""}><Merch k={k} /></div>)}</div>
      </section>

      <section className="fj-banner fj-up"><p>Forje became a merch supplier for <b>event placeholder</b><br /><small>Sample case-study banner. Replace with a real, verified result.</small></p><a href="#">See our work ↗</a></section>

      <section className="fj-buddy"><h2 className="fj-up">Meet your AI manufacturing buddy<br /><em>that brings your visions to life.</em></h2>
        <div className="fj-tracker fj-up"><div className="fj-stages">{STAGES.map((s, i) => <button key={s} className={i === stage ? "is-on" : i < stage ? "done" : ""} onClick={() => setStage(i)}><span>{["✎", "⌕", "✂", "⚙", "⇄", "$"][i]}</span>{s}</button>)}</div><div className="fj-ui"><p className="fj-step">{STAGES[stage]}: sample step description for this stage.</p><div className="fj-ui-g"><div className="fj-ui-prod"><Merch k={0} /></div><div className="fj-ui-list">{["Fabric", "Design", "Finish"].map((x, i) => <p key={x} className={i <= stage % 3 ? "on" : ""}><b>{x}</b><i /></p>)}</div></div></div></div>
        <a href="#" className="fj-btn">Start creating your product ↗</a>
      </section>

      <section className="fj-join"><h2 className="fj-up">Join brands and communities creating with Forje.</h2><div className="fj-logos-w"><div className="fj-logos">{Array.from({ length: 16 }, (_, i) => <span key={i}>Logo placeholder</span>)}</div></div>
        <div className="fj-cards-w"><div className="fj-cards">{[...Array(2)].flatMap((_, r) => [0, 1, 2, 3, 4, 0, 2].map((k, i) => <div key={`${r}${i}`} className="fj-card"><Merch k={k} tint={["#ff6a3d", "#5b6cff", "#1e1e1e", "#e8b23a", "#2d8f6f", "#c43d6b", "#3d82c4"][i]} /></div>))}</div></div>
        <div className="fj-stats"><p><b>00,000+</b><small>Products made (sample)</small></p><p><b>$0.0M+</b><small>Merch sales (sample)</small></p></div><div className="fj-ctas c"><a href="#" className="fj-btn">Start creating</a><a href="#" className="fj-btn l">Book a demo</a></div>
      </section>

      <section className="fj-rows">{ROWS.map(([t, d, kind, side]) => <article key={t} className={`fj-row s${side}`}><div className="fj-up"><h3>{t}</h3><p>{d}</p></div><figure>
        {kind === "blanks" && <div className="fj-rack">{[0, 1, 4, 2].map((k, i) => <Merch key={i} k={k} tint={["#ff6a3d", "#5b6cff", "#c43d6b", "#e8b23a"][i]} />)}</div>}
        {kind === "map" && <div className="fj-mapc">{Array.from({ length: 240 }, (_, i) => <i key={i} style={{ opacity: (i * 7) % 11 > 4 ? 0.5 : 0.08 }} />)}{[["22%", "40%", "Exact spec match"], ["52%", "22%", "Most reliable"], ["68%", "50%", "Fastest"]].map(([x, y, l]) => <span key={l} className="fj-pin" style={{ left: x, top: y }}>{l}</span>)}</div>}
        {kind === "dots" && <div className="fj-mapc dense">{Array.from({ length: 240 }, (_, i) => <i key={i} style={{ opacity: ((i * 13) % 17) > 7 ? 0.6 : 0.06 }} />)}<span className="fj-pin" style={{ left: "45%", top: "40%" }}>Warehouse</span></div>}
        {kind === "agent" && <div className="fj-agent"><div><b>Community store</b><Merch k={1} tint="#5b6cff" /><p>Hoodie · $00</p><span>Buy now</span></div><pre>{`Agent checkout\n→ POST /orders\n  1 × Hoodie`}</pre></div>}
      </figure></article>)}</section>

      <section className="fj-opp fj-up"><div><p className="fj-back">Backed by <b>investor placeholder</b></p><h2>Our opportunity is to <em>reinvent</em> physical creation.</h2><p>AI made software creation open to everyone. We believe physical products are next: products that behave like software, made on demand with less waste. (Sample vision copy.)</p><form onSubmit={(e) => e.preventDefault()}><b>Join the mailing list</b><span><input placeholder="Add your email" /><button aria-label="Join">→</button></span></form></div><div className="fj-team">{["A", "B", "C", "D"].map((n) => <span key={n}><i>◕</i>Founder {n}</span>)}</div></section>

      <section className="fj-faq"><h2 className="fj-up">Frequently asked questions</h2><ul>{FAQ.map((q, i) => <li key={q} className={faq === i ? "is-open" : ""}><button onClick={() => setFaq(faq === i ? -1 : i)}>{q}<span>⌄</span></button><div><p>Sample answer placeholder.</p></div></li>)}</ul></section>

      <section className="fj-close"><h2 className="fj-up">You&rsquo;re the creative director. <em>We&rsquo;re everything else.</em></h2><div className="fj-tags">{["Storefront", "Rewards", "Sourcing & sampling", "Quote comparison", "Manufacturing", "Warehousing", "Distribution", "Compliance", "Customer support", "Returns", "Inventory", "Analytics"].map((t) => <span key={t}>{t}</span>)}</div><div className="fj-ctas c"><a href="#" className="fj-btn">Start creating</a><a href="#" className="fj-btn l">Book a demo</a></div></section>

      <footer className="fj-foot"><Logo c="w" /><form onSubmit={(e) => e.preventDefault()}><input placeholder="Enter your email" /><p>Drop your email and start creating your first product.<button>Start creating ↗</button></p></form>
        <div className="fj-fc">{[["Past drops", ["Drop one", "Drop two"]], ["Resources", ["Latest productions", "No minimum order", "Fulfilment", "About", "Brand kit"]], ["Community", ["Chat", "Support", "Contact"]], ["Social", ["Social one", "Social two", "Social three"]]].map(([h, l]) => <div key={h as string}><b>{h as string}</b>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>)}</div><small>© 2026 Forje, a fictional product · Motion Library study</small></footer>
    </div>
  );
}
