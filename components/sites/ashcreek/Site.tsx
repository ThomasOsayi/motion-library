"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const RANGES = [
  { n: "Red Label", score: "2-7", side: "l", tone: "red", p: "Chosen early for their breeding, Red Label carries the Ash Creek flavour and tenderness in a more approachable cut. A gentle, balanced marbling, practical sizes and full beef flavour." },
  { n: "Ash Creek", score: "2-9", side: "r", tone: "black", p: "Our signature range. Deep flavour, generous richness and an eating experience the whole name is built on. Paddock to plate, it delivers the marbling and tenderness chefs ask for first." },
  { n: "Ember", score: "9+", side: "l", tone: "ember", p: "The rarest expression of our herd. Produced in deliberately small numbers for occasions and tables where only the extraordinary will do. Its careful handling from paddock to processing brings out the highest marbling." },
];
const NEWS = [
  { d: "24/11/2026", t: "Ash Creek named regional exporter of the year", p: "Sample news story. The family business was recognised for its export growth and the care it takes from paddock to port. Replace with real news when available.", img: "1791153123586-cac8f3ad289e" },
  { d: "18/11/2026", t: "What the marble score actually tells you", p: "A short guide to how marbling is graded, what the numbers mean on the plate and how to choose the right score for the meal you have in mind.", img: "1764994880917-b46601e402ab" },
  { d: "09/11/2026", t: "Marble score versus yield grade: how the grades compare", p: "Two grading systems, one goal. We explain how each one works and why the best kitchens look at both when they buy.", img: "1774029991779-0654d1da02f1" },
];

// red brush texture panel drawn as strokes
function Brush({ c }: { c: string }) {
  const strokes = Array.from({ length: 18 }, (_, i) => {
    const y = 10 + i * 22;
    const a = (Math.sin(i * 1.7) * 40).toFixed(1);
    return <path key={i} d={`M-20 ${y}c60 ${a} 120 ${-Number(a)} 200 ${(i % 3) * 8}s140 ${a} 240 -6`} strokeWidth={6 + (i % 4) * 5} />;
  });
  return <svg className={`ak-brush ${c}`} viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden>{strokes}</svg>;
}

function Box({ tone, label }: { tone: string; label: string }) {
  return (
    <div className={`ak-box is-${tone}`}>
      <div className="f front"><b>AC</b><span>{label}</span><small>Ash Creek Wagyu</small></div>
      <div className="f back" /><div className="f top"><b>AC</b></div><div className="f bottom" /><div className="f left" /><div className="f right"><span>{label}</span></div>
    </div>
  );
}

const Btn = ({ t, light = false }: { t: string; light?: boolean }) => <a href="#" className={`ak-btn${light ? " is-l" : ""}`}>{t} <i>▸</i></a>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.fromTo(".ak-hero img", { scale: 1.12 }, { scale: 1.02, duration: 3, ease: "power2.out" });
      gsap.from(".ak-hero-foot > *", { opacity: 0, y: 14, duration: 1, stagger: 0.1, delay: 0.5 });
      gsap.to(".ak-hero img", { opacity: 0.3, ease: "none", scrollTrigger: { trigger: ".ak-intro", start: "top bottom", end: "top top", scrub: true } });

      // each gift box turns as its range scrolls past, the brush panel slides the other way
      gsap.utils.toArray<HTMLElement>(".ak-range").forEach((sec, i) => {
        const box = sec.querySelector(".ak-box");
        gsap.fromTo(box, { rotateX: -25, rotateY: i % 2 ? 40 : -40, rotateZ: i % 2 ? -10 : 10, y: 160 }, { rotateX: 15, rotateY: i % 2 ? -25 : 25, rotateZ: i % 2 ? 8 : -8, y: -160, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(sec.querySelector(".ak-brush"), { y: 120 }, { y: -120, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } });
      });

      mm.add("(min-width: 900px)", () => {
        // landscape photo grows from the right column to fill the screen
        const g = gsap.timeline({ scrollTrigger: { trigger: ".ak-grow", start: "top top", end: "bottom bottom", scrub: true } });
        g.fromTo(".ak-grow-box", { left: 760, top: () => innerHeight - 430, width: 648, height: 430 }, { left: 0, top: 0, width: () => innerWidth, height: () => innerHeight, ease: "power1.inOut", duration: 1 })
          .fromTo(".ak-grow-copy", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0)
          .fromTo(".ak-grow-over", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.75);
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>(".ak-sq img, .ak-cta-img img").forEach((el) => {
        gsap.fromTo(el, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".ak-word span", { yPercent: 100, duration: 1.2, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: ".ak-foot", start: "top 70%" } });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="ak" ref={root}>
      <header className="ak-head">
        <a href="#" className="ak-logo">ASH CREEK</a>
        <nav>{["Our Properties", "Our Story", "Our Beef", "Partners", "Insights", "Contact"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
      </header>

      <section className="ak-hero">
        <img src={U("1778357191054-2d6f9c61a274", 2200)} alt="" />
        <div className="ak-hero-foot"><span><svg viewBox="0 0 12 14" aria-hidden><path d="M6 13s5-4.5 5-8A5 5 0 001 5c0 3.5 5 8 5 8z" /><circle cx="6" cy="5" r="1.6" /></svg>High country, fictional</span><span>Legendary Wagyu</span></div>
      </section>

      <section className="ak-intro">
        <p className="ak-lab">Fifth-generation family wagyu</p>
        <div className="ak-intro-r">
          <h2 className="ak-h" data-up>From our family to yours.</h2>
          <div className="ak-cols" data-up>
            <p>Ash Creek is a fifth-generation family business raising wagyu across a large stretch of open grazing country. Guided by the families behind it, the operation blends heritage and precision to raise beef worthy of the most demanding tables.</p>
            <p>From making sure our cattle eat the very best grain to serving an exquisite cut at a restaurant far away, we define quality at each step of our paddock-to-plate promise.</p>
          </div>
          <Btn t="Our Story" />
        </div>
      </section>

      <div className="ak-ranges">
        {RANGES.map((r) => (
          <section key={r.n} className={`ak-range is-${r.side}`}>
            <Brush c={r.side === "l" ? "br-r" : "br-l"} />
            <Box tone={r.tone} label={r.n} />
            <div className="ak-range-t">
              <span className="ak-score"><b>{r.score}</b><small>Marble score</small></span>
              <h3>{r.n}</h3>
              <h4>by Ash Creek</h4>
              <p>{r.p}</p>
              <a href="#" className="ak-link">Explore {r.n}</a>
            </div>
          </section>
        ))}
      </div>

      <section className="ak-grow">
        <div className="ak-grow-stage">
          <div className="ak-grow-copy">
            <p className="ak-lab">Conception to consumption</p>
            <h2 className="ak-h ak-h-lg">Our country&rsquo;s finest wagyu. Raised on open pastures, wanted around the world.</h2>
            <p className="ak-serif">Our brand promise, &lsquo;Together, we grow&rsquo;, reflects a vertically integrated supply chain across a large stretch of grazing land, raising wagyu beef that is sought after on menus abroad.</p>
            <Btn t="Our Properties" />
          </div>
          <div className="ak-grow-box">
            <img src={U("1780176233152-bc86be2e489b", 2200)} alt="" />
            <div className="ak-grow-over">
              <a href="#" className="ak-btn is-l ak-watch">◉ Watch the full video</a>
              <div className="ak-grow-bot">
                <h2 className="ak-h ak-h-w">Our stations roll across some of the best cattle country there is.</h2>
                <p>Every animal we raise carries a lineage of outstanding breeding and care; our duty to excellence runs five generations deep.</p>
                <Btn t="Our Story" light />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ak-split">
        <figure className="ak-sq"><img src={U("1773902665665-0f3077aa9355", 1200)} alt="" /></figure>
        <div className="ak-split-t" data-up>
          <p className="ak-lab">Logistics &amp; supply chain</p>
          <h2 className="ak-h">Vertically integrated for faultless delivery around the world.</h2>
          <p className="ak-serif">When our herds have grown on our grazing country they are finished at our own feedlot. We grow much of their feed, processed on site, with steam-flaked grain on the daily menu.</p>
          <p className="ak-serif">Orders are processed and packed at export-accredited facilities, with a platform that tracks every order and shipment in real time.</p>
          <p className="ak-serif">The result is a dependable supply chain with consistent product. It is the Ash Creek way.</p>
          <Btn t="Our Beef" />
        </div>
      </section>

      <section className="ak-split is-rev">
        <div className="ak-split-t" data-up>
          <p className="ak-lab">Partnering with Ash Creek</p>
          <h2 className="ak-h">Together, we grow.</h2>
          <p className="ak-serif ak-gap">We choose partners the way we choose genetics: for the long term. Ash Creek works with distributors who want to build our brand in their market, not simply move volume.</p>
          <p className="ak-serif">From the high country, our team supplies export markets through trusted distributors, with planning, allocation and logistics shared openly with every partner.</p>
          <Btn t="Become a Partner" />
        </div>
        <figure className="ak-sq"><img src={U("1775222678831-6ff176ab4a58", 1200)} alt="" /></figure>
      </section>

      <section className="ak-news">
        <p className="ak-lab">The latest</p>
        {NEWS.map((n) => (
          <article key={n.t} className="ak-art" data-up>
            <span className="ak-date">{n.d}</span>
            <h3>{n.t}</h3>
            <div><p className="ak-serif">{n.p}</p><a href="#" className="ak-link">Read article</a></div>
            <img src={U(n.img, 400)} alt="" />
          </article>
        ))}
        <div className="ak-news-more"><a href="#" className="ak-btn is-w">View all insights <i>▸</i></a></div>
      </section>

      <section className="ak-cta">
        <div className="ak-cta-card">
          <div className="ak-cta-t">
            <h2 className="ak-h">Start a conversation.</h2>
            <p className="ak-serif">With Ash Creek you&rsquo;ll always get a straight answer. Our business is built on relationships, and we&rsquo;re ready to talk with you, wherever you are and whatever part of our supply chain interests you.</p>
            <Btn t="Let's Talk" />
          </div>
          <figure className="ak-cta-img"><img src={U("1791153123586-cac8f3ad289e", 1200)} alt="" /></figure>
        </div>
      </section>

      <footer className="ak-foot">
        <div className="ak-foot-top">
          <nav>{["Our Properties", "Our Story", "Our Beef", "Partners", "Insights", "Contact"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
          <span className="ak-icons">☏ ✉ ◎ f in</span>
        </div>
        <h2 className="ak-word" aria-label="Ash Creek">{"ASH CREEK".split("").map((c, i) => <span key={i}>{c === " " ? " " : c}</span>)}</h2>
        <div className="ak-foot-bot"><span>© 2026 Ash Creek, a fictional brand</span><span>Privacy policy</span><span>Motion Library study</span></div>
      </footer>
    </div>
  );
}
