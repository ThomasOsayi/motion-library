"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, PAIR, LODGES, CAMPS, GALLERY, STORY, CLOUD, PEOPLE, COVER } from "./content";

gsap.registerPlugin(ScrollTrigger);

const Chip = ({ t, light = false }: { t: string; light?: boolean }) => (
  <a href="#" className={`am-chip${light ? " is-l" : ""}`}><span>{t}</span><i><svg viewBox="0 0 12 12"><path d="M2 6h8M7 3l3 3-3 3" /></svg></i></a>
);

type Stay = { n: string; c: string; img: string; soon?: boolean };
function Cards({ list }: { list: Stay[] }) {
  return (
    <div className="am-cards">
      {list.map((s) => (
        <a key={s.n} href="#" className="am-card">
          <span className="am-card-img">
            <img src={U(s.img, 1000)} alt="" />
            {s.soon ? <em>{s.c}</em> : <><b>{s.c}</b><i>+</i></>}
          </span>
          <h3>{s.n}</h3>
        </a>
      ))}
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [g, setG] = useState(0);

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
      ScrollTrigger.create({ trigger: ".am-hero", start: "bottom 30px", end: "max", toggleClass: { targets: ".am-head", className: "is-dark" } });
      ScrollTrigger.create({ trigger: ".am-cover", start: "top 30px", end: "bottom 30px", toggleClass: { targets: ".am-head", className: "is-over" } });
      // header slips away on the way down and returns on the way up
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => R.querySelector(".am-head")!.classList.toggle("is-hid", s.direction === 1 && s.scroll() > 300) });
      if (RM) return;
      gsap.from(".am-hero-t .am-l", { yPercent: 110, duration: 1.4, stagger: 0.12, ease: "power4.out", delay: 0.2 });
      gsap.from(".am-hero-c > *", { opacity: 0, y: 20, duration: 1, stagger: 0.1, delay: 0.7 });
      gsap.fromTo(".am-hero img", { scale: 1.15 }, { scale: 1, duration: 2.6, ease: "power2.out" });
      gsap.to(".am-hero img", { yPercent: 20, ease: "none", scrollTrigger: { trigger: ".am-hero", start: "top top", end: "bottom top", scrub: true } });

      // serif paragraphs fade up line by line as a block
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
        const d = +el.dataset.par!;
        gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // images open from a smaller crop as they enter
      gsap.utils.toArray<HTMLElement>(".am-card-img, .am-pair figure, .am-story figure").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(12% 8% 12% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true } });
        gsap.fromTo(el.querySelector("img"), { scale: 1.25 }, { scale: 1.02, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.fromTo(".am-gal-track", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".am-gal", start: "top bottom", end: "top top", scrub: true } });
      gsap.fromTo(".am-cover > img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".am-cover", start: "top bottom", end: "bottom bottom", scrub: true } });

      mm.add("(min-width: 900px)", () => {
        gsap.fromTo(".am-people", { x: 0 }, { x: -900, ease: "none", scrollTrigger: { trigger: ".am-comm", start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className={`am${menu ? " is-menu" : ""}`} ref={root}>
      <header className="am-head">
        <button className="am-hbtn" onClick={() => setMenu(true)}>Menu</button>
        <a href="#" className="am-logo"><span>Amani</span><span>River</span><small>Collection</small></a>
        <a href="#" className="am-hbtn">Enquire</a>
      </header>

      <aside className="am-menu" aria-hidden={!menu}>
        <button className="am-close" onClick={() => setMenu(false)}>Close</button>
        <nav className="am-menu-big">{["About", "Accommodation", "Experiences", "Conservation", "Partner Hub"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
        <nav className="am-menu-sm">{["Stories", "Wildlife Journals", "Gallery", "FAQ", "Contact", "Plan Your Stay"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
        <div className="am-menu-stays">{[...LODGES, ...CAMPS].slice(0, 4).map((s) => <a key={s.n} href="#"><img src={U(s.img, 300)} alt="" /><span>{s.n}</span></a>)}</div>
      </aside>
      <div className="am-scrim" onClick={() => setMenu(false)} />

      <section className="am-hero">
        <img src={U(HERO, 2200)} alt="" />
        <h1 className="am-hero-t"><span className="am-ln"><span className="am-l">Unmatched</span></span><span className="am-ln am-ln2"><span className="am-l">Abundance</span></span></h1>
        <div className="am-hero-c">
          <p>A rare chance to experience and protect a wild stretch of river country, full of life.</p>
          <Chip t="Explore Collection" />
        </div>
        <button className="am-play">Play Video</button>
      </section>

      <section className="am-intro">
        <h2 className="am-lab">A thriving wilderness</h2>
        <p className="am-p32" data-up>Along one of the most wildlife-rich stretches of the Amani River, the collection brings together three lodges and three camps. This wilderness has been protected for generations and now enters a new chapter of careful stewardship and long-term care.</p>
      </section>

      <section className="am-pair">
        <p className="am-pair-t" data-up>We stand for balance, where people and wildlife thrive together. Rooted in partnership with neighbouring communities, our ethos means that when our people prosper, so too does our wilderness.</p>
        <figure className="am-pair-l" data-par="-60"><img src={U(PAIR.l, 1100)} alt="" /></figure>
        <figure className="am-pair-r"><img src={U(PAIR.r, 1300)} alt="" /></figure>
      </section>

      <section className="am-acc">
        <h2 className="am-lab">Accommodation</h2>
        <p className="am-p48" data-up>Our lodges and camps each offer a distinct expression of the wilderness, from earthy, nostalgic charm to quiet contemporary comfort. Set along the river, this land is known for what it effortlessly attracts: an extraordinary abundance of wildlife. From every lodge and camp, guests enjoy remarkable vantage points from which to feel the pulse of the bush.</p>
      </section>

      <section className="am-stays">
        <header><h2 className="am-lab">Lodges</h2><p>Amani River Lodge, Kingfisher Lodge and Baobab House offer privacy, generous proportions and distinctive interiors. Each suite opens onto the river, with private plunge pools, indoor and outdoor showers and spacious living areas. Intimate game drives let guests experience remarkable wildlife at a personal pace.</p></header>
        <Cards list={LODGES} />
      </section>
      <section className="am-stays">
        <header><h2 className="am-lab">Camps</h2><p>Marula Camp, Sandbank Camp and Fig Tree Camp are shaped by mindful design and a timeless safari atmosphere, rooted in heritage and a deep connection to the land, with generous communal spaces and an easy pace.</p></header>
        <Cards list={CAMPS} />
      </section>

      <section className="am-quote">
        <p className="am-p48" data-up>&ldquo;There are places you visit, and places that stay with you long after the dust has settled on the road home. This river is the second kind.&rdquo;</p>
        <p className="am-by"><span>From the lodge journal,</span> <span>Amani River Collection</span></p>
      </section>

      <section className="am-gal">
        <div className="am-gal-track">{GALLERY.map((s, i) => <img key={s} className={i === g ? "is-on" : ""} src={U(s, 2000)} alt="" />)}</div>
        <button className="am-gal-prev" onClick={() => setG((g - 1 + GALLERY.length) % GALLERY.length)} aria-label="Previous" />
        <button className="am-gal-next" onClick={() => setG((g + 1) % GALLERY.length)} aria-label="Next" />
        <span className="am-count">{g + 1} / {GALLERY.length}</span>
      </section>

      <section className="am-story">
        <h2 className="am-lab">Our story</h2>
        <p className="am-p32" data-up>With roots reaching back almost a century, our story is one of people and land growing together. Today the reserve follows a simple principle of deep harmony with the land.</p>
        <figure className="am-story-a"><img src={U(STORY.a, 800)} alt="" /></figure>
        <figure className="am-story-b" data-par="40"><img src={U(STORY.b, 800)} alt="" /></figure>
        <div className="am-story-t" data-up><p>Today, under shared community ownership, the collection continues to protect its wilderness and support its people.</p><Chip t="Read about our story" /></div>
      </section>

      <section className="am-cloud">
        {CLOUD.map((c, i) => <img key={c.img} data-par={[50, -40, 80, -60, 40, -70, 60, -50][i]} src={U(c.img, 500)} alt="" style={{ left: c.x, top: c.y, width: c.w, height: c.h }} />)}
        <div className="am-cloud-t">
          <h2 className="am-lab">Conservation</h2>
          <p className="am-h32">Keeping Life in Balance</p>
          <Chip t="Learn about our efforts" />
        </div>
      </section>

      <section className="am-comm">
        <h2 className="am-lab">Community</h2>
        <p className="am-p32" data-up>Our purpose extends beyond the land; it&rsquo;s about people. Working hand in hand with neighbouring communities and local partners, we aim to create lasting social and economic impact.</p>
        <div className="am-people">{[...PEOPLE, ...PEOPLE.slice(0, 4)].map((p, i) => <img key={i} src={U(p.img, 700)} alt="" style={{ height: p.h }} />)}</div>
      </section>

      <section className="am-cover">
        <img src={U(COVER, 2200)} alt="" />
        <div className="am-cover-t" data-up>
          <h2 className="am-lab">Plan a trip</h2>
          <p className="am-p32">Our travel specialists shape every journey to reflect the spirit of the collection, from the first conversation to your return home.</p>
          <p className="am-small">Talk to our team and we&rsquo;ll design an itinerary around your style, interests and timing. Your safari starts here.</p>
          <Chip t="Plan your stay" />
        </div>
      </section>

      <footer className="am-foot">
        <div className="am-foot-cols">
          <div><h4>Explore</h4>{["About", "Accommodation", "Experiences", "Conservation", "Partner Hub"].map((n) => <a key={n} href="#">{n}</a>)}</div>
          <div><h4>Company</h4>{["Stories", "Wildlife Journals", "Gallery", "FAQ", "Contact", "Plan Your Stay"].map((n) => <a key={n} href="#">{n}</a>)}</div>
          <div><h4>North Reserve</h4><p>River Road<br />0000 Example Province</p>{["Instagram", "Facebook", "YouTube"].map((n) => <a key={n} href="#">{n}</a>)}</div>
          <div><h4>South Reserve</h4><p>Amani Private Reserve<br />Example Province</p>{["Instagram", "Facebook"].map((n) => <a key={n} href="#">{n}</a>)}</div>
          <div><h4>Connect</h4><p>Share your contact details if you&rsquo;d like to be part of our community.</p><Chip t="Subscribe" /></div>
        </div>
        <div className="am-foot-bot"><span>Amani River Collection is fictional, built as a Motion Library study.</span><span>Privacy Policy · Terms &amp; Conditions</span></div>
      </footer>
    </div>
  );
}
