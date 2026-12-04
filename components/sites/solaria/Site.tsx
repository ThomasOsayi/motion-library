"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const IMG = {
  hero: "1605346434674-a440ca4dc4c0",
  lobby: "1789389668815-69ac2f5eb23f",
  book: "1742821855309-d26c83bdfe1d",
  small: "1559081623-8ce23ec117d5",
  view: "1679694100239-b97f31462bf7",
  rooms: "1685592437742-3b56edb46b15",
  r1: "1771775529036-2a9dc65ca54b", r2: "1793668207505-fc49f3a9ebea", rBig: "1782854356665-000b01a48016",
  row: ["1788170396985-cc3f6772cddd", "1602081115720-72e5b0a254b8", "1793622216067-64753b732274", "1788170410368-ee893ba154a1"],
  dish: "1709200094252-5b3881bf5e22", terrace: "1783442619190-c3165983db3d", dining: "1674657704103-b153830ba294",
  sky: "1756397391675-dce7c5faf9cc", skySmall: "1552596130-3d9c6ccc526a", bay: "1785878707833-0b6b0e7c27cb",
  c1: "1788170425769-f384ccfc5e95", c2: "1793600582181-ba75a2cbc309", c3: "1793946686690-4ac1e9e46ab5", c4: "1778008382272-760ea2ba0596",
  foot: "1781406290683-1ebf225cd920",
};

const Mono = ({ big = false }: { big?: boolean }) => (
  <span className={`sr-mono${big ? " is-big" : ""}`} aria-hidden>
    {big && <span className="sr-mono-side">Grand Hotel Solaria</span>}
    <b>S</b>
    {big && <small>1888</small>}
  </span>
);

const words = (t: string) => t.split(" ").map((w, i) => <span key={i}><span className="sr-wm"><span className="sr-w">{w}</span></span>{" "}</span>);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [offer, setOffer] = useState(true);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.08 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.fromTo(".sr-hero > img", { scale: 1.12 }, { scale: 1, duration: 3.2, ease: "power2.out" });
      gsap.from(".sr-hero .sr-mono", { opacity: 0, y: 30, duration: 1.4, delay: 0.4, ease: "power3.out" });
      gsap.fromTo(".sr-wave path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, delay: 0.3, ease: "power2.inOut" });

      gsap.to(".sr-hero > img", { yPercent: 30, ease: "none", scrollTrigger: { trigger: ".sr-hero", start: "top top", end: "bottom top", scrub: true } });

      // headings and centred paragraphs come up line by line
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
        gsap.from(el.querySelectorAll(".sr-w"), { yPercent: 100, opacity: 0, duration: 1, stagger: 0.012, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-script]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });
      // every framed photo opens from a slight inset and eases its zoom
      gsap.utils.toArray<HTMLElement>(".sr-ph").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(8% 6% 8% 6%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 40%", scrub: true } });
        gsap.fromTo(el.querySelector("img"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      mm.add("(min-width: 900px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
          const d = +el.dataset.par!;
          gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      gsap.fromTo(".sr-foot-img img", { scale: 1.15, opacity: 0.4 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: ".sr-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const Ph = ({ id, c, w = 1000, par }: { id: string; c: string; w?: number; par?: number }) => (
    <figure className={`sr-ph ${c}`} data-par={par}><img src={U(id, w)} alt="" /></figure>
  );

  return (
    <div className="sr" ref={root}>
      <header className="sr-head">
        <div className="sr-head-l">
          <button className="sr-menu"><i /><span>Menu</span><i /></button>
          <span className="sr-lang">EN ⌄</span>
          <a href="#">Rooms &amp; Suites</a>
          <a href="#">Terrace Restaurant</a>
        </div>
        <a href="#" className="sr-logo"><Mono /></a>
        <div className="sr-head-r">
          <a href="#">Sky Lounge Bar</a>
          <a href="#">Contact</a>
          <span className="sr-sound" aria-hidden>◀</span>
          <a href="#" className="sr-book">Book now</a>
        </div>
      </header>
      <a href="#" className="sr-club"><svg viewBox="0 0 24 24" aria-hidden><path d="M4 20V8l8-5 8 5v12M9 20v-6h6v6" /></svg><b>Members Club</b><small>Already a member? Sign in</small></a>

      <section className="sr-hero">
        <img src={U(IMG.hero, 2200)} alt="" />
        <div className="sr-hero-shade" />
        <svg className="sr-wave" viewBox="0 0 1440 183" preserveAspectRatio="none" aria-hidden><path pathLength={1} d="M0 120C240 40 420 160 720 92s520-60 720 20" /></svg>
        <Mono big />
        <span className="sr-scroll">Scroll down<i /></span>
      </section>

      <section className="sr-intro">
        <h2 className="sr-h" data-lines>{words("Grand hospitality on the Porto Celeste seafront")}</h2>
        <p className="sr-intro-p" data-up>Along the noble promenade of the Lungomare Corallo, the Grand Hotel Solaria is a historic five-star home that keeps the truest spirit of the city.</p>
        <span className="sr-badge"><svg viewBox="0 0 40 40" aria-hidden><path d="M8 34V10h4v20h8V10h4v24zM28 10h4v24h-4z" /></svg><small>A fictional member hotel</small></span>
      </section>

      <section className="sr-arte">
        <Ph id={IMG.lobby} c="sr-lobby" w={2200} />
        <p className="sr-centre" data-lines>{words("The rooms of the hotel reveal an elegance that never fades. Classic spaces speak through fine materials, calm light and a welcome that is never hurried. It is a quiet kind of luxury, the kind that for more than a century has charmed travellers, artists and families alike.")}</p>
        <Ph id={IMG.book} c="sr-book-ph" par={40} />
        <div className="sr-arte-t">
          <p className="sr-script" data-script>The art of welcome</p>
          <p className="sr-p" data-up>Since 1888 the hotel has welcomed travellers from every corner of the world, keeping an identity tied closely to the city: a historic home that makes hospitality its calling.</p>
        </div>
        <Ph id={IMG.small} c="sr-small" par={-30} />
        <h2 className="sr-h sr-blue sr-persp" data-lines>{words("An exclusive view over the bay of Porto Celeste")}</h2>
        <p className="sr-p sr-persp-p" data-up>The Grand Hotel Solaria stands where the story of the city began. Facing the promenade and the old harbour fort, it looks out over the very spot where the town was first founded.</p>
        <Ph id={IMG.view} c="sr-view" w={1400} />
      </section>

      <section className="sr-rooms">
        <div className="sr-band">
          <h2 className="sr-h" data-lines>{words("Rooms & Suites")}</h2>
          <p className="sr-centre-w" data-up>The rooms of the Grand Hotel Solaria bring back the charm of a classic stay: high ceilings, antique pieces, soft fabrics and windows that open onto the sea.</p>
        </div>
        <Ph id={IMG.rooms} c="sr-rooms-wide" w={2200} />
        <div className="sr-lux">
          <p className="sr-script" data-script>Luxury Stay</p>
          <p className="sr-p" data-up>In the top suites and the grand presidential apartment, this calling grows: wide rooms, collections of antiques and the sea view turn each one into a private home.</p>
          <Ph id={IMG.r1} c="sr-r1" par={30} />
          <Ph id={IMG.r2} c="sr-r2" par={60} />
          <Ph id={IMG.rBig} c="sr-rbig" w={1400} />
        </div>
        <p className="sr-centre" data-lines>{words("In every room, inlaid woods, marble and gold leaf celebrate the culture of beauty that the city has always cherished.")}</p>
        <div className="sr-row">{IMG.row.map((r) => <Ph key={r} id={r} c="sr-row-i" w={700} />)}</div>
      </section>

      <section className="sr-rest">
        <h2 className="sr-h sr-blue" data-lines>{words("Terrace Restaurant")}</h2>
        <Ph id={IMG.dish} c="sr-dish" par={30} />
        <Ph id={IMG.terrace} c="sr-terrace" />
        <p className="sr-p sr-rest-p" data-up>Set on the ninth floor, the terrace restaurant is a meeting point between tradition and creativity: the chef reworks regional recipes with care, served with the whole bay laid out below.</p>
        <Ph id={IMG.dining} c="sr-wide" w={2200} />
      </section>

      <section className="sr-dining">
        <div className="sr-band">
          <h2 className="sr-h" data-lines>{words("Dining Experience")}</h2>
          <p className="sr-centre-w" data-up>Every moment of the day is a chance to taste the character of the region. Here food meets a view that stretches from the volcano to the islands, following the coast as it fades into the open sea.</p>
        </div>
        <div className="sr-sky">
          <p className="sr-script sr-script-2" data-script>Sky Lounge Solarium<br /><span>and Cocktail Bar</span></p>
          <p className="sr-p sr-sky-p" data-up>At the highest point of the hotel, the sky lounge offers the widest view over the bay. At sunset it becomes a living room above the water, mixing the great classic cocktails with local botanicals and a small menu to match.</p>
          <Ph id={IMG.sky} c="sr-sky-tall" w={1100} />
          <Ph id={IMG.skySmall} c="sr-sky-small" par={40} />
        </div>
        <Ph id={IMG.bay} c="sr-wide" w={2200} />
      </section>

      <section className="sr-conc">
        <h2 className="sr-h sr-blue" data-lines>{words("Our concierge")}</h2>
        <p className="sr-p sr-conc-p" data-up>Beyond the usual routes there is another city, keeper of old skills: craft workshops, hidden chapels, historic tailors and quiet corners that make Porto Celeste unique. Our concierge opens the door to its most private side, turning every wish to know it into a privilege.</p>
        <Ph id={IMG.c1} c="sr-c1" par={30} />
        <Ph id={IMG.c2} c="sr-c2" par={60} />
        <Ph id={IMG.c3} c="sr-c3" par={20} />
        <Ph id={IMG.c4} c="sr-c4" par={50} />
        <p className="sr-script sr-soul" data-script>The soul of the city</p>
      </section>

      <footer className="sr-foot">
        <div className="sr-foot-img">
          <img src={U(IMG.foot, 2200)} alt="" />
          <div className="sr-foot-t">
            <p><b>GRAND HOTEL SOLARIA</b><br />Lungomare Corallo 00, Porto Celeste<br />T +00 000 000 000 · hello@solaria.example</p>
            <Mono big />
          </div>
        </div>
        <p className="sr-legal">A fictional hotel, built as a Motion Library study · Privacy · Cookies</p>
      </footer>

      {offer && (
        <aside className="sr-offer">
          <button onClick={() => setOffer(false)} aria-label="Close">×</button>
          <img src={U(IMG.dish, 400)} alt="" />
          <div><h4>Festive season</h4><p>Our chef has prepared a set menu for the holidays, served on the terrace.</p><a href="#">Find out more</a></div>
        </aside>
      )}
    </div>
  );
}
