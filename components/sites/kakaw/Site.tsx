"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const TABS = [
  { k: "Sticks", bg: "#c2db6f", t: "What are sticks?", p: "Creamy chocolate bars. Big flavour, just enough for every day.", shape: "stick" },
  { k: "Chunkies", bg: "#ef5ba1", t: "What are chunkies?", p: "Clusters with crunch. Chocolate with protein and bite.", shape: "pouch" },
  { k: "Minis", bg: "#3e6fd8", t: "What are minis?", p: "Mini chocolate bars. Same mouthwatering taste, smaller size.", shape: "mini" },
];
const FLAVOURS = [
  { n: "Raspberry", c: "#e8326e" }, { n: "Sea salt", c: "#5ab7e8" }, { n: "Espresso", c: "#8a5a3c" }, { n: "Orange", c: "#ff9800" }, { n: "Mint", c: "#3fbf8f" },
];
const VALUES = [
  { w: "Delicious", t: "Delicious? Oh yes.", p: "Life's too short for boring chocolate. Big flavour, creamy textures and every bite worth coming back for.", img: "1772986511163-58d3eef073b1" },
  { w: "Fairtrade", t: "Fairtrade you say?", p: "The people harvesting the pods matter just as much as the chocolate. We buy from certified cooperatives.", img: "1745879985235-d3f2ad8b58c3" },
  { w: "Real ingredients", t: "Only the good stuff", p: "Simple, thoughtfully selected ingredients. Nothing you have to look up.", img: "1638194645412-1d0b4c53ffed" },
  { w: "Ethically sourced", t: "Good for people.", p: "Responsibly sourced ingredients help support the farmers and the land they grow on.", img: "1573710661345-610f790e1218" },
];
const BEST = [
  { n: "72% Dark Chocolate Stick with Raspberry 35g", u: "Unit · 35g", p: "$3.90", s: "stick", c: "#c2db6f" },
  { n: "72% Dark Protein Chunkies with Raspberry 37g", u: "Unit · 37g", p: "$4.20", s: "pouch", c: "#ef5ba1" },
  { n: "Mini 72% Dark Bars with Raspberry 90g", u: "Bag · 90g", p: "$8.70", s: "pouchg", c: "#c2db6f" },
];
const IG = ["1772984968679-1ff172336b77", "1493925410384-84f842e616fb", "1720029106261-0d0396bb270d", "1772985192877-dc4c8b753d56"];

function Pack({ s, c = "#c2db6f", f = "#e8326e" }: { s: string; c?: string; f?: string }) {
  if (s === "stick" || s === "mini") {
    const w = s === "mini" ? 70 : 54, h = s === "mini" ? 150 : 300;
    return (
      <svg viewBox={`0 0 ${w + 20} ${h + 20}`} className={`kk-pack is-${s}`} aria-hidden>
        <path d={`M10 14 l4 -4 h${w - 8} l4 4 v${h - 8} l-4 4 h-${w - 8} l-4 -4z`} fill="#3a2117" />
        <rect x="10" y={h * 0.62} width={w} height={h * 0.22} fill={c} />
        <circle cx={10 + w / 2} cy={h * 0.73} r={w * 0.22} fill={f} />
        <text x={10 + w / 2} y={h * 0.35} fill="#fff4e3" fontSize={s === "mini" ? 11 : 12} textAnchor="middle" transform={`rotate(-90 ${10 + w / 2} ${h * 0.35})`} fontFamily="var(--kk-disp)">KAKAW</text>
        <path d={`M10 14 h${w}`} stroke="#fff4e3" strokeWidth="1" strokeDasharray="3 3" opacity=".5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 260" className="kk-pack is-pouch" aria-hidden>
      <path d="M20 20 h160 l6 220 q-86 18 -172 0z" fill={s === "pouchg" ? "#a7cf4f" : "#e8418f"} />
      <rect x="20" y="20" width="160" height="22" fill="#3a2117" />
      <text x="100" y="92" textAnchor="middle" fill="#3a2117" fontSize="22" fontFamily="var(--kk-disp)">KAKAW</text>
      <text x="100" y="130" textAnchor="middle" fill="#fff4e3" fontSize="30" fontFamily="var(--kk-disp)">{s === "pouchg" ? "minis" : "chunkies"}</text>
      <path d="M100 150c-30-30-60 5-30 35l30 25 30-25c30-30 0-65-30-35z" fill="#3a2117" />
      <circle cx="160" cy="210" r="14" fill="#fff4e3" /><text x="160" y="214" textAnchor="middle" fontSize="8" fill="#3a2117" fontFamily="var(--kk-disp)">72%</text>
    </svg>
  );
}
// chocolate drips hanging from an edge
function Drips({ c = "#2f1b12", n = 7, seed = 1, cls = "" }: { c?: string; n?: number; seed?: number; cls?: string }) {
  return (
    <svg className={`kk-drips ${cls}`} viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden>
      <path d="M0 0h400v14H0z" fill={c} />
      {Array.from({ length: n }, (_, i) => {
        const x = 20 + ((i * 57 + seed * 31) % 360), h = 30 + ((i * 41 + seed * 17) % 70), w = 12 + ((i * 13) % 14);
        return <path key={i} className="kk-drip" d={`M${x - w} 10 q${w * 0.3} 0 ${w * 0.6} ${h * 0.6} q${w * 0.15} ${h * 0.4} ${w * 0.4} ${h * 0.4} q${w * 0.25} 0 ${w * 0.4} -${h * 0.4} q${w * 0.3} -${h * 0.6} ${w * 0.6} -${h * 0.6}z`} fill={c} style={{ transformOrigin: `${x}px 10px` }} />;
      })}
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [fl, setFl] = useState(2);
  const [val, setVal] = useState(0);
  const [qty, setQty] = useState([1, 1, 1]);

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
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: ".kk-values", start: "top top", end: "bottom bottom", onUpdate: (s) => setVal(Math.min(VALUES.length - 1, Math.floor(s.progress * VALUES.length))) });
      if (RM) return;
      gsap.fromTo(".kk-hero-img img", { scale: 1.2 }, { scale: 1, duration: 2, ease: "power3.out" });
      gsap.from(".kk-hero h1 .kk-l", { yPercent: 110, duration: 1, stagger: 0.12, ease: "back.out(1.4)", delay: 0.3 });
      gsap.from(".kk-new", { y: 80, opacity: 0, duration: 1, ease: "power3.out", delay: 0.5 });
      gsap.to(".kk-burst", { rotate: 360, duration: 12, ease: "none", repeat: -1 });
      // drips grow down from every edge as it enters view
      gsap.utils.toArray<SVGElement>(".kk-drips").forEach((d) => {
        gsap.fromTo(d.querySelectorAll(".kk-drip"), { scaleY: 0.1 }, { scaleY: 1, duration: 1.6, stagger: 0.07, ease: "elastic.out(1, 0.6)", scrollTrigger: { trigger: d, start: "top 92%" } });
      });
      gsap.fromTo(".kk-state .kk-w", { opacity: 0.12 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".kk-state", start: "top 75%", end: "bottom 50%", scrub: true } });
      gsap.to(".kk-blob", { rotate: 360, duration: 8, ease: "none", repeat: -1, stagger: 1 });
      gsap.from(".kk-prod-head h2", { yPercent: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".kk-prod", start: "top 75%" } });
      gsap.to(".kk-mq-row", { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
      gsap.to(".kk-rev-row", { xPercent: -50, duration: 50, ease: "none", repeat: -1 });
      gsap.from(".kk-card", { y: 80, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".kk-cards", start: "top 80%" } });
      gsap.from(".kk-offer .kk-w", { yPercent: 100, opacity: 0, duration: 0.8, stagger: 0.06, ease: "back.out(1.6)", scrollTrigger: { trigger: ".kk-offer", start: "top 75%" } });
      gsap.from(".kk-ig figure", { y: 100, rotate: (i) => (i % 2 ? 6 : -6), opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".kk-ig", start: "top 85%" } });
      gsap.from(".kk-mark span", { yPercent: 100, duration: 1, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: ".kk-mark", start: "top 95%" } });
      // story: the photo card opens from the middle of a blurred bean field
      const st = gsap.timeline({ scrollTrigger: { trigger: ".kk-story", start: "top top", end: "bottom bottom", scrub: true } });
      st.fromTo(".kk-story-card", { width: "36%", height: "60%", borderRadius: 40 }, { width: "calc(100% - 96px)", height: "calc(100% - 140px)", borderRadius: 20, ease: "power2.inOut", duration: 1 })
        .fromTo(".kk-story-t", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5 }, 0.7)
        .to({}, { duration: 0.5 });
      mm.add("(min-width: 900px)", () => {
        gsap.fromTo(".kk-val-img", { rotate: -14 }, { rotate: -4, ease: "none", scrollTrigger: { trigger: ".kk-values", start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const T = TABS[tab];
  const Word = ({ t, g = false }: { t: string; g?: boolean }) => <>{t.split(" ").map((w, i) => <span key={i}><span className={`kk-w${g ? " is-g" : ""}`}>{w}</span>{" "}</span>)}</>;

  return (
    <div className="kk" ref={root}>
      <header className="kk-head">
        <a href="#" className="kk-logo">KAKAW<small>c h o c o l a t</small></a>
        <nav><a href="#">Shop▾</a><a href="#">About</a><a href="#">Wholesale</a><a href="#">FAQ</a><a href="#">FR</a><span className="kk-ico">◯</span><span className="kk-ico">⌕</span><a href="#" className="kk-cart">Cart <i>◫</i></a></nav>
      </header>

      <section className="kk-hero">
        <div className="kk-hero-img"><img src={U("1772986511163-58d3eef073b1", 2200)} alt="" /></div>
        <h1><span className="kk-lm"><span className="kk-l">Pause mode: on</span></span><span className="kk-lm"><span className="kk-l">Flavour: loud</span></span></h1>
        <aside className="kk-new">
          <svg className="kk-burst" viewBox="0 0 100 100" aria-hidden><path d="M50 0l8 14 15-7 2 16 16 2-7 15 14 8-14 8 7 15-16 2-2 16-15-7-8 14-8-14-15 7-2-16-16-2 7-15L0 50l14-8-7-15 16-2 2-16 15 7z" fill="#e8262b" /><text x="50" y="54" textAnchor="middle" fill="#fff4e3" fontSize="13" fontFamily="var(--kk-disp)" transform="rotate(-18 50 50)">TRY THIS</text></svg>
          <h3>This just in</h3>
          <div className="kk-new-img"><Pack s="pouch" /></div>
          <p>Mini sugar free dark chocolate with raspberry 90g</p>
          <a href="#" className="kk-btn is-lime">Discover</a>
          <Drips n={4} seed={3} cls="d-new" />
        </aside>
        <Drips n={9} seed={1} cls="d-hero" />
      </section>

      <section className="kk-state">
        <p>
          <Word t="For" /> <Word t="cravings." g /> <Word t="For" /> <Word t="sharing." g /><i className="kk-blob b1" /><br />
          <Word t="For days that end" /><i className="kk-blob b2" /><Word t={"in “Y.”"} /><br />
          <Word t="Better-for-you" g /> <Word t="chocolate" /><i className="kk-blob b3" /><br />
          <Word t="for your daily pause." />
        </p>
      </section>

      <section className="kk-prod" style={{ ["--bg" as string]: T.bg }}>
        <div className="kk-prod-head">
          <h2>Our products</h2>
          <div className="kk-tabs">{TABS.map((t, i) => <button key={t.k} className={i === tab ? "is-on" : ""} onClick={() => setTab(i)}>{t.k}</button>)}</div>
          <div className="kk-what"><h3>{T.t}</h3><p>{T.p}</p><Drips c="#2f1b12" n={3} seed={tab + 4} cls="d-what" /></div>
        </div>
        <div className="kk-car">
          <button className="kk-arr" aria-label="Previous" onClick={() => setFl((fl + FLAVOURS.length - 1) % FLAVOURS.length)}>‹</button>
          <div className="kk-car-row">
            {[-2, -1, 0, 1, 2].map((o) => {
              const f = FLAVOURS[(fl + o + FLAVOURS.length) % FLAVOURS.length];
              return <div key={o} className={`kk-slot${o === 0 ? " is-c" : ""}`}><div className="kk-slot-bg" /><Pack s={T.shape} f={f.c} c={T.bg === "#c2db6f" ? "#a7cf4f" : "#c2db6f"} /><span>{f.n}</span></div>;
            })}
          </div>
          <button className="kk-arr" aria-label="Next" onClick={() => setFl((fl + 1) % FLAVOURS.length)}>›</button>
        </div>
        <div className="kk-dots">{FLAVOURS.map((f, i) => <i key={f.n} className={i === fl ? "is-on" : ""} />)}</div>
        <a href="#" className="kk-btn is-cream">Cure the craving</a>
      </section>

      <section className="kk-values">
        <div className="kk-val-stage">
          <div className="kk-val-card">
            <figure className="kk-val-img">{VALUES.map((v, i) => <img key={v.img} className={i === val ? "is-on" : ""} src={U(v.img, 700)} alt="" />)}</figure>
            <div className="kk-val-words">{VALUES.map((v, i) => <h2 key={v.w} className={i === val ? "is-on" : ""}>{v.w}</h2>)}</div>
            <div className="kk-val-tag">{VALUES.map((v, i) => <div key={v.t} className={i === val ? "is-on" : ""}><h3>{v.t}</h3><p>{v.p}</p></div>)}<Drips c="#91624d" n={3} seed={7} cls="d-tag" /></div>
            <img className="kk-val-pod" src={U("1543840312-56c8bf2c350d", 500)} alt="" />
          </div>
        </div>
      </section>

      <section className="kk-mq"><div className="kk-mq-row">{[0, 1].map((k) => <div key={k} aria-hidden={k === 1}>{["Seriously delicious", "Creamy chocolate bars", "Mouthwatering flavours", "Treat yourself", "Share the joy"].map((m) => <span key={m}>{m}</span>)}</div>)}</div></section>

      <section className="kk-best">
        <div className="kk-best-head"><h2>Our best<br />sellers</h2><a href="#" className="kk-btn is-lime">View all products</a></div>
        <div className="kk-cards">
          {BEST.map((b, i) => (
            <article key={b.n} className="kk-card">
              <div className="kk-card-img"><Pack s={b.s} c={b.c} /></div>
              <h3>{b.n}</h3>
              <p className="kk-unit">{b.u}<br />{b.p} · Quantity {qty[i]}</p>
              <div className="kk-buy"><button onClick={() => setQty(qty.map((q, j) => (j === i ? Math.max(1, q - 1) : q)))}>-</button><button className="is-l" onClick={() => setQty(qty.map((q, j) => (j === i ? q + 1 : q)))}>+</button><a href="#" className="kk-add">Add to cart</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="kk-story">
        <div className="kk-story-stage">
          <img className="kk-story-bg" src={U("1545567724-9b16e57c906d", 2000)} alt="" />
          <div className="kk-story-card"><img src={U("1507576164121-220762647800", 2000)} alt="" /></div>
          <div className="kk-story-t">
            <h2>Kakaw cacao<br />food of the gods</h2>
            <p>Kakaw is one of the oldest words for cacao. Every great chocolate begins with the cacao tree: its pods hold beans that are fermented, dried and roasted into something worth slowing down for.</p>
            <div><a href="#" className="kk-btn is-cream">Let us tell you a story</a><a href="#" className="kk-btn is-lime">Discover our chocolate</a></div>
          </div>
        </div>
      </section>

      <section className="kk-rev">
        <h2>Our happy<br />customers</h2>
        <div className="kk-rev-band"><div className="kk-rev-row">{[0, 1].map((k) => <div key={k} aria-hidden={k === 1}>{Array.from({ length: 6 }, (_, i) => <article key={i}><p>&ldquo;Sample review. Replace with a real customer quote.&rdquo;</p><h3>Name {i + 1}</h3></article>)}</div>)}</div></div>
      </section>

      <section className="kk-offer">
        <h2><Word t="Get" /> <Word t="15% off" g /> <Word t="your" /><br /><Word t="first order" /></h2>
        <form onSubmit={(e) => e.preventDefault()}><input placeholder="Enter your email" /><button>Sign up</button></form>
      </section>

      <section className="kk-ig">
        <h2>Follow us <a href="#">@kakawchoc</a></h2>
        <div>{IG.map((i) => <figure key={i}><img src={U(i, 700)} alt="" /></figure>)}</div>
      </section>

      <footer className="kk-foot">
        <div className="kk-foot-top">
          <div><h3>Kakaw chocolat</h3><p>1 Sample Street, Fictional City</p><a href="#">hello@kakaw.example</a></div>
          <div><h3>Navigation</h3>{["Shop", "About", "Wholesale", "Contact", "FAQ", "Shipping & Returns", "Locations"].map((l) => <a key={l} href="#">{l}</a>)}</div>
          <div><h3>Socials</h3><a href="#">Instagram</a><a href="#">Facebook</a></div>
          <div><h3>Get 15% off</h3><p>Subscribe to our newsletter</p><form onSubmit={(e) => e.preventDefault()}><input placeholder="Your email" /><button>Sign up</button></form></div>
        </div>
        <h2 className="kk-mark" aria-label="Kakaw">{"KAKAW".split("").map((c, i) => <span key={i}>{c}</span>)}</h2>
        <div className="kk-foot-bot"><span>© 2026 Kakaw, a fictional brand</span><a href="#">Privacy policy</a><span>Motion Library study</span></div>
      </footer>
    </div>
  );
}
