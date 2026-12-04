"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, HERO, CAPTIONS, NAVY_L, NAVY_R, HOME, BUTLER, TRUST, ACTIVE, DINING, EVENTS, CTA } from "./content";

gsap.registerPlugin(ScrollTrigger);

const Mark = () => (
  <svg className="lm-sun" viewBox="0 0 20 14" aria-hidden><path d="M2 12a8 8 0 0116 0z" /><path d="M10 1v2M3.5 3.5l1.4 1.4M16.5 3.5l-1.4 1.4" /></svg>
);
const Go = ({ t, light = false }: { t: string; light?: boolean }) => (
  <a href="#" className={`lm-go${light ? " is-l" : ""}`}><span><svg viewBox="0 0 12 12"><path d="M2 6h8M7 3l3 3-3 3" /></svg></span>{t}</a>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [cap, setCap] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCap((c) => (c + 1) % CAPTIONS.length), 3200);
    return () => clearInterval(id);
  }, []);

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
      // header hides going down, comes back going up, on cream once past the film
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (s) => {
          const y = s.scroll();
          R.classList.toggle("is-solid", y > innerHeight * 0.8);
          R.classList.toggle("is-hid", s.direction === 1 && y > 200);
        },
      });
      if (RM) return;
      gsap.fromTo(".lm-hero img", { scale: 1.12 }, { scale: 1, duration: 3, ease: "power2.out" });
      gsap.to(".lm-hero img", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".lm-hero", start: "top top", end: "bottom top", scrub: true } });

      // handwriting draws in line by line
      gsap.utils.toArray<HTMLElement>(".lm-note p").forEach((el, i) => {
        gsap.fromTo(el, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "power1.inOut", delay: i * 0.25, scrollTrigger: { trigger: ".lm-note", start: "top 70%" } });
      });
      gsap.fromTo(".lm-sig path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: "power1.inOut", delay: 1.4, scrollTrigger: { trigger: ".lm-note", start: "top 70%" } });

      // split words rise in each serif heading
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        gsap.from(el.querySelectorAll(".lm-w"), { yPercent: 100, opacity: 0, duration: 1.2, stagger: 0.04, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });

      mm.add("(min-width: 900px)", () => {
        // navy: two columns of photos travel at different speeds past the centred line
        gsap.fromTo(".lm-col-r", { y: 300 }, { y: -500, ease: "none", scrollTrigger: { trigger: ".lm-navy", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".lm-col-l", { y: 0 }, { y: -120, ease: "none", scrollTrigger: { trigger: ".lm-navy", start: "top bottom", end: "bottom top", scrub: true } });

        // a portrait photo grows to fill the screen, then the line appears
        const g = gsap.timeline({ scrollTrigger: { trigger: ".lm-grow", start: "top top", end: "bottom bottom", scrub: true } });
        g.fromTo(".lm-grow-box", { width: 634, height: () => Math.min(1000, innerHeight * 1.05), left: 67, top: () => innerHeight * 0.06 }, { width: () => innerWidth - 14, height: () => innerHeight - 14, left: 7, top: 7, ease: "power1.inOut", duration: 1 })
          .fromTo(".lm-grow-box img", { scale: 1.2 }, { scale: 1, ease: "none", duration: 1 }, 0)
          .fromTo(".lm-grow-t .lm-w", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.03, duration: 0.4 }, 0.7);

        gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
          const d = +el.dataset.par!;
          gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      gsap.utils.toArray<HTMLElement>(".lm-full img, .lm-cta img, .lm-dish img, .lm-ev img").forEach((el) => {
        gsap.fromTo(el, { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const W = ({ t, i = "" }: { t: string; i?: string }) => (
    <>
      {t.split(" ").map((w, k) => <span key={k}><span className="lm-wm"><span className="lm-w">{w}</span></span>{" "}</span>)}
      {i && <em>{i.split(" ").map((w, k) => <span key={k}><span className="lm-wm"><span className="lm-w">{w}</span></span>{" "}</span>)}</em>}
    </>
  );

  return (
    <div className="lm" ref={root}>
      <header className="lm-head">
        <nav className="lm-nav-l">
          <a href="#" className="lm-menu"><i /><i /><i /> Menu</a><span className="lm-bar" />
          <a href="#">Villas</a><a href="#">Dining</a><a href="#">Activities</a>
        </nav>
        <a href="#" className="lm-logo"><Mark />LUMEA</a>
        <nav className="lm-nav-r"><a href="#">EN</a><a href="#">Book now</a></nav>
      </header>

      <section className="lm-hero">
        <img src={U(HERO, 2200)} alt="" />
        <p className="lm-cap" key={cap}>{CAPTIONS[cap]}</p>
        <button className="lm-sound"><svg viewBox="0 0 14 12" aria-hidden><path d="M1 4h3l4-3v10L4 8H1z" /></svg>Sound on</button>
      </section>

      <section className="lm-note">
        <div className="lm-hand">
          <p>We found this island by accident, on a boat that took a wrong turn.</p>
          <p>We stayed for the afternoon, then for the rest of our lives.</p>
          <p>It&rsquo;s a very personal part of our lives,</p>
          <p>and we are honoured to share it with you.</p>
        </div>
        <svg className="lm-sig" viewBox="0 0 260 120" aria-hidden>
          <path pathLength={1} d="M20 80c20-40 30-50 34-38s-10 40-4 40 16-30 26-32-4 26 6 24 14-20 22-18M120 60l14 0M127 52v16M150 30c-4 30-6 50 0 60M150 60c20-10 30-20 24-26s-26 30-8 34 30-10 40-14" />
        </svg>
      </section>

      <section className="lm-navy">
        <div className="lm-col lm-col-l">{NAVY_L.map((n) => <img key={n} src={U(n, 1000)} alt="" />)}</div>
        <div className="lm-col lm-col-r">{NAVY_R.map((n) => <img key={n} src={U(n, 1000)} alt="" />)}</div>
        <div className="lm-navy-t"><h2 className="lm-h60">Lumea is a world of its own.<br />A place you don&rsquo;t just visit.<br /><em>You belong.</em></h2></div>
      </section>

      <section className="lm-home">
        <h2 className="lm-h60" data-words><W t="The art of coming home, where" i="every corner feels familiar" /></h2>
        <div className="lm-body" data-up>
          <p>From the moment you arrive, the world outside fades. The air is lighter here, and the warmth of your villa invites you to kick off your shoes and stay a while. It&rsquo;s why our guests return season after season, because the heart of the island remembers you.</p>
          <Go t="Find your home" />
        </div>
      </section>

      <section className="lm-grow">
        <div className="lm-grow-stage">
          <div className="lm-grow-box">
            <img src={U(HOME.grow, 2000)} alt="" />
            <h2 className="lm-h60 lm-grow-t"><W t="More than paradise, it's the feeling of being exactly" i="where you're meant to be" /></h2>
          </div>
        </div>
      </section>

      <section className="lm-butler">
        <div className="lm-butler-main">
          <img src={U(BUTLER.main, 1200)} alt="" />
          <Go t="Discover the story of Lumea" light />
        </div>
        <img className="lm-butler-small" data-par="50" src={U(BUTLER.small, 700)} alt="" />
        <div className="lm-butler-t">
          <h2 className="lm-h60" data-words><W t="An invisible" i="thread of care," /><br /><W t="always one step ahead" /></h2>
          <p data-up>Your personal host is the guardian of your peace. It&rsquo;s beyond service; it&rsquo;s a quiet, intuitive care that anticipates your morning coffee or your child&rsquo;s favourite treat, before the thought even crosses your mind. You&rsquo;re in the hands of a team that looks out for you, quietly in the background.</p>
        </div>
      </section>

      <section className="lm-full">
        <img src={U(TRUST, 2000)} alt="" />
        <h2 className="lm-h60" data-words><W t="For the first time in years, nothing to manage. Just time, and each other." /></h2>
      </section>

      <section className="lm-active">
        <img className="lm-active-small" data-par="40" src={U(ACTIVE.small, 700)} alt="" />
        <div className="lm-active-t">
          <h2 className="lm-h60" data-words><W t="Freedom in its purest form," i="following your rhythm" /></h2>
          <p data-up>Everything at Lumea begins with play, the spirit of joy and adventure. Chase the rush of the ocean or sink into the stillness of the spa. Spend the afternoon on the courts or gathered with family under the palms. There are no schedules here. Your time is finally your own again.</p>
        </div>
        <div className="lm-active-main">
          <img src={U(ACTIVE.main, 1200)} alt="" />
          <Go t="Step into adventure" light />
        </div>
      </section>

      <section className="lm-dining">
        <h2 className="lm-h80" data-words><W t="A symphony of flavours &" i="shared moments" /></h2>
        <div className="lm-dishes">
          {DINING.map((d) => (
            <a key={d.n} href="#" className="lm-dish"><img src={U(d.img, 700)} alt="" /><h3>{d.n}</h3></a>
          ))}
        </div>
        <div className="lm-body" data-up>
          <p>From fine dining under the stars to toes-in-the-sand lunches, every meal is an expression of care. Explore one of the island&rsquo;s wine cellars or let the music carry you into the night. It&rsquo;s never just dinner; it&rsquo;s a celebration of being together.</p>
          <Go t="Explore all dining" />
        </div>
      </section>

      <section className="lm-events">
        <h2 className="lm-h80" data-words><W t="Moments made" i="to be remembered" /></h2>
        <div className="lm-body" data-up>
          <p>We take pride in the extraordinary. From guest chefs to island celebrations, there is always something gathering on the horizon.</p>
          <Go t="See what awaits" />
        </div>
        <div className="lm-evs">
          {EVENTS.map((e) => (
            <a key={e.t} href="#" className="lm-ev">
              <span className="lm-ev-img"><img src={U(e.img, 800)} alt="" /><i>{e.tag}</i></span>
              <small>{e.d}</small>
              <h3>{e.t}</h3>
              <span className="lm-go lm-go-s"><span><svg viewBox="0 0 12 12"><path d="M2 6h8M7 3l3 3-3 3" /></svg></span>Read more</span>
            </a>
          ))}
        </div>
      </section>

      <section className="lm-cta">
        <div className="lm-cta-box">
          <img src={U(CTA, 2000)} alt="" />
          <div>
            <h2 className="lm-h60">A secret held for you.<br /><em>Your island is waiting.</em></h2>
            <a href="#" className="lm-book">Book your stay</a>
          </div>
        </div>
      </section>

      <footer className="lm-foot">
        <p className="lm-lab">Sitemap</p>
        <div className="lm-map">
          {["Villas", "Dining", "Activities", "Wellbeing", "Spa", "Kids Club", "Events & News", "Celebrations", "Journal", "Gallery", "Sustainability"].map((n, i) => (
            <a key={n} href="#"><small>{String(i + 1).padStart(2, "0")}</small>{n}</a>
          ))}
        </div>
        <div className="lm-foot-row">
          <div><p className="lm-lab">Contact</p><p>hello@lumea.example<br />+000 0000 000<br />Contact &amp; Location</p></div>
          <div><p className="lm-lab">Socials</p><p>Instagram<br />Facebook<br />YouTube</p></div>
          <div className="lm-awards">{["Award placeholder", "Award placeholder", "Partner placeholder", "Partner placeholder"].map((a, i) => <span key={i}>{a}</span>)}</div>
        </div>
        <div className="lm-foot-bot"><span>Privacy Policy</span><span>A fictional island, built as a Motion Library study</span></div>
      </footer>
    </div>
  );
}
