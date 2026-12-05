"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const SLIDES: [string, string, string][] = [
  ["Desert Bloom", "Silver pieces shaped by desert markets and old trade routes. (Sample collection.)", "1611652022451-d55126758521"],
  ["Coastal Warmth", "Rose-gold hoops and soft forms from a sunny shoreline. (Sample collection.)", "1652766540048-de0a878a3266"],
  ["Signature", "Everyday pieces that carry the studio's own mark. (Sample collection.)", "1633934542430-0905ccb5f050"],
  ["Night Market", "Bold, layered silver for evenings out. (Sample collection.)", "1689926628786-5eff645e3e23"],
];
const COLL = ["Desert Bloom", "Coastal Warmth", "Signature", "Night Market", "Heritage (Limited)", "Men's Collection", "Talisman Collection"];
const PRODS: [string, string][] = [["Talisman Single Ring", "1621311628038-01cd988520c2"], ["Teardrop Studs", "1711462579127-d25e6ea88244"], ["Silver Hoops", "1765464281313-b3844388b316"], ["Twin Bands", "1791274250438-d14d8b7eaa0b"], ["Sculpted Bangles", "1517857399767-a9dc28f5a734"]];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  const [hc, setHc] = useState(1);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.09 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const id = RM ? 0 : window.setInterval(() => setS((x) => (x + 1) % SLIDES.length), 5500);
    const ctx = gsap.context(() => {
      if (RM) return;
      const drawOnScroll = (sel: string, trig: string) => { R.querySelectorAll<SVGGeometryElement>(sel).forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = `${l}`; p.style.strokeDashoffset = `${l}`; gsap.to(p, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: trig, start: "top 80%", end: "bottom 30%", scrub: true } }); }); };
      R.querySelectorAll<SVGGeometryElement>(".lv-hero-line path").forEach((p) => { const l = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 3, ease: "power2.inOut", delay: 0.3 }); });
      drawOnScroll(".lv-loop path", ".lv-world");
      drawOnScroll(".lv-foot-line path", ".lv-foot");
      gsap.from(".lv-word span", { yPercent: 100, opacity: 0, duration: 1.2, stagger: 0.04, ease: "power4.out", delay: 0.2 });
      gsap.utils.toArray<HTMLElement>(".lv-par").forEach((f, i) => gsap.fromTo(f, { y: 80 + (i % 3) * 50 }, { y: -60, ease: "none", scrollTrigger: { trigger: f.parentElement!, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.from(".lv-world h2", { opacity: 0, letterSpacing: "0.1em", duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: ".lv-world", start: "top 60%" } });
      gsap.utils.toArray<HTMLElement>(".lv-up").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.from(".lv-big-p span", { opacity: 0.12, stagger: 0.03, ease: "none", scrollTrigger: { trigger: ".lv-big-p", start: "top 80%", end: "bottom 50%", scrub: true } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); clearInterval(id); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const Word = ({ c = "" }: { c?: string }) => <span className={`lv-word ${c}`} aria-label="Liora Vale">{"LIORA VALE".split("").map((ch, i) => <span key={i} className={ch === "I" || ch === "L" && i === 6 ? "it" : ""}>{ch === " " ? " " : ch}</span>)}</span>;

  return (
    <div className="lv" ref={root}>
      <p className="lv-ann"><button aria-label="Previous">‹</button>Complimentary returns within 30 days (sample policy)<button aria-label="Next">›</button></p>
      <header className="lv-head"><a href="#" className="lv-logo">LIORA VALE</a><nav><a href="#">Collections</a><a href="#">Catalog</a><a href="#">About</a></nav><a href="#">Cart (0)</a></header>

      <section className="lv-hero">
        {SLIDES.map(([, , img], i) => <img key={img} src={U(img, 2200)} alt="" className={i === s ? "is-on" : ""} />)}
        <svg className="lv-hero-line" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden><path d="M560 40C520 200 640 260 600 420S420 640 520 760 700 860 760 900" fill="none" stroke="#ccac78" strokeWidth="1.2" /></svg>
        <div className="lv-hero-top"><Word /><p>Jewelry from around the world</p></div>
        <div className="lv-hero-b" key={s}><h2>{SLIDES[s][0]}</h2><p>{SLIDES[s][1]}</p><a href="#" className="lv-btn">Explore</a></div>
        <div className="lv-thumbs"><p>Discover other collections</p><div>{[1, 2, 3].map((k) => { const n = (s + k) % SLIDES.length; return <button key={SLIDES[n][2]} onClick={() => setS(n)}><img src={U(SLIDES[n][2], 400)} alt="" /></button>; })}</div></div>
      </section>

      <section className="lv-div">
        <div className="lv-up"><h2>Diversity of beauty</h2><p>We travelled widely and chose pieces of jewelry that each belong to a place, united by shared ideas and craft. Our aim is to show cultural variety and celebrate traditional motifs with careful production. (Sample copy.)</p><p>Explore collections from around the globe and find the piece that suits you.</p><a href="#" className="lv-ul">Start your journey</a></div>
        <figure className="lv-par a"><img src={U("1786052352079-f0eb4ec6aec3", 900)} alt="" /></figure>
        <figure className="lv-par b"><img src={U("1725266698872-5222fbf45404", 700)} alt="" /></figure>
      </section>

      <section className="lv-world">
        <figure className="lv-par c"><img src={U("1777817118010-ee0ded8a7823", 700)} alt="" /></figure>
        <p className="lv-caps lv-up">Cultural roots run deep. Let yourself express your inner world and choose your mood and style with Liora Vale. (Sample copy.)</p>
        <svg className="lv-loop" viewBox="0 0 400 420" aria-hidden><path d="M120 60C180-10 300 40 260 140s-60 160 40 220-240 80-260-40S60 130 120 60z" fill="none" stroke="#000" strokeWidth="1" /></svg>
        <h2>The beauty of the world at your fingertips.</h2>
      </section>

      <section className="lv-disc">
        <h2 className="lv-up">Discover beauty</h2><p className="lv-up">Join a globetrotting journey through places and the stories behind each collection. The map is illustrative.</p>
        <div className="lv-map">
          <svg viewBox="0 0 1440 700" aria-hidden><g fill="#f6efe6" stroke="#d9cbbd" strokeWidth="1">
            <path d="M120 140c80-60 260-70 320-10s20 140-40 170-90 90-150 70-170-170-130-230z" /><path d="M300 380c60-20 110 30 100 100s-30 150-80 160-60-110-60-170 0-80 40-90z" />
            <path d="M620 120c80-40 220-30 280 10s60 90 10 110-150 0-200 30-130-110-90-150z" /><path d="M660 300c60-10 120 40 120 120s-50 160-90 160-80-120-80-180 0-90 50-100z" />
            <path d="M920 140c120-40 320-20 380 60s-20 150-110 160-140 50-200 20-150-200-70-240z" /><path d="M1180 470c50-20 120 10 120 50s-60 60-110 50-60-80-10-100z" /></g>
            {[[760, 420, 1], [900, 260, 3], [700, 190, 2]].map(([x, y, n]) => <circle key={n} cx={x} cy={y} r={hc === n ? 60 : 36} fill="#d6bfa8" opacity={hc === n ? 0.8 : 0.35} style={{ transition: "r .5s, opacity .5s" }} />)}
          </svg>
          <ul>{COLL.map((c, i) => <li key={c} className={hc === i ? "is-on" : ""} onMouseEnter={() => setHc(i)}>{c}</li>)}</ul>
        </div>
        <form className="lv-sub" onSubmit={(e) => e.preventDefault()}><Word c="ghost" /><p>Subscribe to receive updates on new products, promotions and events</p><span><input placeholder="Enter your email" /><button>Subscribe</button></span></form>
      </section>

      <section className="lv-coll">
        <div className="lv-up"><h2>Collections</h2><p>Each collection gathers pieces united by a common theme. Choose items that complement one another to build a cohesive look.</p></div>
        <div className="lv-coll-g">{SLIDES.slice(0, 3).map(([t, , img], i) => <a key={t} href="#" className={`c${i}`}><img src={U(img, 1000)} alt="" /><span>{t}</span></a>)}<div className="lv-coll-x"><h3>Collections</h3><a href="#" className="lv-btn d">Explore more</a></div></div>
      </section>

      <section className="lv-cat">
        <div className="lv-up"><h2>Catalog</h2><p>Choose a single statement piece or an eclectic mix from several collections in our curated catalog.</p><a href="#" className="lv-ul">Browse catalog</a></div>
        <div className="lv-cat-g">{PRODS.map(([n, img]) => <a key={n} href="#" className="lv-tile"><figure><img src={U(img, 600)} alt="" /></figure><p>{n}</p><small>$ 00 (sample)</small></a>)}</div>
      </section>

      <section className="lv-ed">
        <p className="lv-big-p">{"Liora Vale jewelry is built on the cultural heritage of many traditions, yet made for contemporary people and the modern city. Wear it every day to enrich your look and express your personality. Explore our collections for inspiration.".split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>
        <div className="lv-ed-g"><figure className="lv-par d"><img src={U("1585960622850-ed33c41d6418", 900)} alt="" /></figure><figure className="lv-par e"><img src={U("1613966561243-c6959a886009", 900)} alt="" /></figure><figure className="lv-par f"><img src={U("1652766540048-de0a878a3266", 900)} alt="" /></figure></div>
      </section>

      <footer className="lv-foot"><svg className="lv-foot-line" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden><path d="M40 300C80 160 200 80 360 120S640 260 820 160 1200 20 1440 60" fill="none" stroke="#666" strokeWidth="1" /></svg><div><span>E-mail</span><a href="#">hello@liora.example</a></div><p>© 2026 Liora Vale, a fictional brand · Motion Library study</p></footer>
    </div>
  );
}
