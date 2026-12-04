"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, MAP, HERO, ICE, GLACIER, FOG, TRIPS, CAMPS } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Mark() {
  return <svg className="ns9-mark" viewBox="0 0 60 26" aria-hidden><path d="M2 24 L20 6 L27 13 L34 4 L58 24 L40 18 L30 22 L20 16Z" /></svg>;
}
function Scribble({ className = "" }: { className?: string }) {
  return <svg className={`ns9-scrib ${className}`} viewBox="0 0 300 60" aria-hidden><path pathLength={1} d="M4 40 C60 10 120 54 180 30 C220 14 250 22 296 8 M20 50 C90 36 170 52 260 40" /></svg>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [trip, setTrip] = useState(1);
  const [film, setFilm] = useState(false);
  const [tab, setTab] = useState(false);
  const [menu, setMenu] = useState(false);
  const stats = useRef<HTMLDivElement>(null);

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
    const ctx = gsap.context(() => {
      if (RM) return;
      // place name rises letter by letter, photo settles
      gsap.from(".ns9-hero h1 span", { yPercent: 105, duration: 1.3, stagger: 0.05, ease: "power4.out", delay: 0.3 });
      gsap.fromTo(".ns9-hero img", { scale: 1.2 }, { scale: 1, duration: 2.6, ease: "power2.out" });
      gsap.to(".ns9-hero img", { yPercent: 16, ease: "none", scrollTrigger: { trigger: ".ns9-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".ns9-hero h1", { yPercent: 40, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".ns9-hero", start: "top top", end: "bottom top", scrub: true } });

      gsap.utils.toArray<SVGPathElement>(".ns9-scrib path").forEach((p) => {
        gsap.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 85%" } });
      });
      gsap.fromTo(".ns9-intro-big .ns9-w", { opacity: 0.12 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".ns9-intro-big", start: "top 75%", end: "bottom 50%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".ns9-fade").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 30, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.from(".ns9-trip", { y: 80, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ns9-trips-row", start: "top 85%" } });
      gsap.fromTo(".ns9-sign path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: "power1.inOut", scrollTrigger: { trigger: ".ns9-sign", start: "top 85%" } });

      // camps: ice slats wipe across, then a pinned sideways run of camp cards
      gsap.timeline({ scrollTrigger: { trigger: ".ns9-slats", start: "top bottom", end: "bottom top", scrub: true } })
        .fromTo(".ns9-slat", { yPercent: (i) => (i % 2 ? 100 : -100) }, { yPercent: 0, stagger: 0.03, ease: "none", duration: 0.5 }, 0)
        .fromTo(".ns9-slats h2", { opacity: 0, letterSpacing: "0.4em" }, { opacity: 1, letterSpacing: "0.06em", ease: "none", duration: 0.4 }, 0.2);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px)", () => {
        const track = R.querySelector<HTMLElement>(".ns9-camp-track")!;
        const dist = () => track.scrollWidth - innerWidth;
        gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ".ns9-camps", start: "top top", end: () => "+=" + dist() * 1.2, pin: true, scrub: 1, invalidateOnRefresh: true } });
      });
      gsap.fromTo(".ns9-press img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ns9-press", start: "top bottom", end: "bottom top", scrub: true } });

      // route letters drift apart over the fog
      gsap.fromTo(".ns9-route-big span:first-child", { xPercent: 10 }, { xPercent: -14, ease: "none", scrollTrigger: { trigger: ".ns9-route", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".ns9-route-big span:last-child", { xPercent: -10 }, { xPercent: 14, ease: "none", scrollTrigger: { trigger: ".ns9-route", start: "top bottom", end: "bottom top", scrub: true } });

      // flight: arc draws, plane follows it, the numbers count
      const arc = R.querySelector<SVGPathElement>(".ns9-arc")!;
      const plane = R.querySelector<SVGGElement>(".ns9-plane")!;
      const len = arc.getTotalLength();
      const o = { p: 0 };
      const nums = [...stats.current!.querySelectorAll<HTMLElement>("[data-n]")];
      gsap.timeline({ scrollTrigger: { trigger: ".ns9-flight", start: "top top", end: "+=120%", pin: true, scrub: 1 } })
        .to(o, { p: 1, ease: "none", duration: 1, onUpdate: () => {
          arc.style.strokeDashoffset = String(len * (1 - o.p));
          const pt = arc.getPointAtLength(len * o.p); const pt2 = arc.getPointAtLength(Math.min(len, len * o.p + 1));
          plane.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${(Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI})`);
          nums.forEach((n) => { const v = +n.dataset.n! * o.p; n.textContent = n.dataset.f === "t" ? `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(Math.floor(v % 60)).padStart(2, "0")}` : Math.round(v).toLocaleString("en-US"); });
        } });
      arc.style.strokeDasharray = String(len);
      gsap.from(".ns9-foot-word", { yPercent: 60, opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".ns9-foot", start: "top 70%" } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const intro = "Vast, majestic and unimaginably beautiful: setting foot on the high interior of the ice remains a rare and extraordinary experience.";
  const [cx, cy] = MAP.ct; const [wx, wy] = MAP.wf;
  const arcD = `M${cx} ${cy} Q ${Math.max(cx, wx) + 160} ${(cy + wy) / 2} ${wx} ${wy}`;

  return (
    <div className="ns9" ref={root}>
      <header className="ns9-head">
        <nav className={menu ? "is-on" : ""}>{["Experience", "Operation", "About"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
        <a href="#" className="ns9-logo" onClick={(e) => e.preventDefault()}><Mark /><span>Ninety South</span></a>
        <div className="ns9-head-r"><a href="#">Rates</a><a href="#">Enquire</a><button className="ns9-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><i /><i /></button></div>
      </header>

      <button className={`ns9-tab ${tab ? "is-on" : ""}`} onClick={() => setTab(!tab)}><span>How it works</span><b>{tab ? "−" : "+"}</b></button>
      <aside className={`ns9-panel ${tab ? "is-on" : ""}`}>
        <h3>How it works</h3>
        <ol><li><b>01</b>Choose a trip and dates.</li><li><b>02</b>Fly south from Cape Town on a private jet.</li><li><b>03</b>Land on a blue ice runway and settle into camp.</li><li><b>04</b>Explore with guides, then fly home.</li></ol>
        <small>Sample process for a fictional operator.</small>
      </aside>

      <section className="ns9-hero">
        <img src={U(HERO, 2200)} alt="" />
        <div className="ns9-hero-shade" />
        <p className="ns9-tagline">Luxury and adventure in the most remote place on Earth</p>
        <button className="ns9-film" onClick={() => setFilm(true)}>Watch film <i>&#9656;</i></button>
        <h1 aria-label="Antarctica">{"ANTARCTICA".split("").map((c, i) => <span key={i}>{c}</span>)}</h1>
      </section>

      <section className="ns9-intro">
        <div className="ns9-lines" aria-hidden>{Array.from({ length: 9 }).map((_, i) => <i key={i} />)}</div>
        <div className="ns9-intro-k"><Scribble /><em>The last continent</em></div>
        <h2 className="ns9-intro-big">{intro.split(" ").map((w, i) => <span className="ns9-w" key={i}>{w} </span>)}</h2>
        <div className="ns9-season ns9-fade">
          <h3>Our season</h3>
          <p>Between November and February, in the short polar summer, we fly guests south to the ice. Each camp holds only a dozen guests, and a large team on the ground works around the clock for your safety and comfort. Sample copy for a fictional operator.</p>
        </div>
      </section>

      <section className="ns9-trips">
        <div className="ns9-trips-h"><h2>Our trips</h2><Scribble className="ns9-scrib-under" /></div>
        <div className="ns9-trips-row">
          {TRIPS.map((t, i) => (
            <article key={t.t} className={`ns9-trip ${i === trip ? "is-on" : ""}`} onMouseEnter={() => setTrip(i)} onClick={() => setTrip(i)}>
              <img src={U(t.img, 1200)} alt="" />
              <div className="ns9-trip-txt">
                <h3>{t.t}</h3>
                <div className="ns9-trip-meta"><b>{t.p}</b><span>{t.s}</span></div>
                <p>{t.d}</p>
                <a href="#">View trip</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ns9-founder">
        <blockquote className="ns9-fade">After two decades on the ice, it still inspires me to bring people into the heart of the most remote continent on Earth. The place cannot help but have a powerful effect on you: it is a reconnection with nature in its purest form.</blockquote>
        <svg className="ns9-sign" viewBox="0 0 260 70" aria-hidden><path pathLength={1} d="M6 50 C20 10 30 10 34 46 C38 20 50 18 52 40 C60 30 70 34 74 44 C90 20 104 26 110 40 C130 10 150 40 160 36 C180 30 200 44 254 30" /></svg>
        <small>Elin Marsh, founder (fictional)</small>
      </section>

      <section className="ns9-slats">
        {Array.from({ length: 6 }).map((_, i) => (
          <div className="ns9-slat" key={i} style={{ left: `${(i * 100) / 6}%` }}><img src={U(ICE, 1800)} alt="" style={{ left: `${-i * 100}%` }} /></div>
        ))}
        <h2>Our camps</h2>
      </section>
      <section className="ns9-camps">
        <img className="ns9-camps-bg" src={U(ICE, 2000)} alt="" />
        <div className="ns9-camp-track">
          {CAMPS.map((c) => (
            <article className="ns9-camp" key={c.t}>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              <img src={U(c.img, 1000)} alt="" />
              <small>{c.c}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="ns9-press">
        <img src={U(GLACIER, 2000)} alt="" />
        <div className="ns9-press-in">
          <small>Sample press quote</small>
          <blockquote>&hellip;the coldest, driest, highest, windiest place on the planet. But its beauty is what will break your heart.</blockquote>
          <cite>A travel editor, paraphrased for layout</cite>
        </div>
      </section>

      <section className="ns9-route">
        <img src={U(FOG, 2000)} alt="" />
        <div className="ns9-route-big" aria-hidden><span>CPT</span><span>&mdash;</span><span>BIR</span></div>
        <div className="ns9-coords"><span>33&deg; 58&prime; S, 18&deg; 36&prime; E<small>Cape Town</small></span><span>71&deg; 31&prime; S, 8&deg; 48&prime; E<small>Blue ice runway</small></span></div>
        <div className="ns9-route-txt"><h2>To the end of the earth</h2><p>An endless sea of icebergs below, a business class cabin around you, and a landing on a runway of blue ice in the polar sunshine.</p></div>
      </section>

      <section className="ns9-flight">
        <svg className="ns9-map" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <defs><radialGradient id="ns9-glow"><stop offset="0" stopColor="#7dd3fc" stopOpacity="0.5" /><stop offset="1" stopColor="#7dd3fc" stopOpacity="0" /></radialGradient></defs>
          <path d={MAP.d} className="ns9-land" />
          <path d={arcD} className="ns9-arc" />
          <circle cx={cx} cy={cy} r="5" className="ns9-dot" /><circle cx={wx} cy={wy} r="22" fill="url(#ns9-glow)" /><circle cx={wx} cy={wy} r="5" className="ns9-dot" />
          <text x={cx + 14} y={cy + 4} className="ns9-lbl">Cape Town</text>
          <text x={wx - 14} y={wy + 26} className="ns9-lbl" textAnchor="end">Blue ice runway</text>
          <text x="720" y="470" className="ns9-ocean">Southern Ocean</text>
          <g className="ns9-plane"><path d="M-10 0 L10 0 M2 -7 L-2 0 L2 7 M-8 -3 L-10 0 L-8 3" /></g>
        </svg>
        <div className="ns9-stats" ref={stats}>
          <div><b data-n="330" data-f="t">00:00</b><small>hrs flight time</small></div>
          <div><b data-n="4220">0</b><small>km, sample distance</small></div>
          <div><b>-5&deg;C</b><small>average summer temperature on the ice</small></div>
        </div>
      </section>

      <footer className="ns9-foot">
        <div className="ns9-foot-top">
          <Mark />
          {[["Contact", ["travel@ninetysouth.example", "Schedule a call"]], ["Trips", TRIPS.map((t) => t.t)], ["Camps", CAMPS.map((c) => c.t)], ["About", ["Founders", "Aviation", "Journal"]]].map(([h, l]) => (
            <div key={h as string}><h4>{h as string}</h4>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>
          ))}
          <div className="ns9-foot-btns"><a href="#">Dates &amp; rates</a><a href="#">Enquire now</a><a href="#" className="ns9-wide">Newsletter</a></div>
        </div>
        <div className="ns9-foot-word">Ninety South</div>
        <div className="ns9-foot-bar"><em>&ldquo;We all have our own white south.&rdquo; Ernest Shackleton</em><span>Ninety South is a fictional operator. Design replica for study, photos from Unsplash.</span></div>
      </footer>

      {film && (
        <div className="ns9-modal" onClick={() => setFilm(false)}>
          <div className="ns9-modal-in"><img src={U(GLACIER, 1600)} alt="" /><span>Film placeholder for the design study</span><button onClick={() => setFilm(false)}>Close</button></div>
        </div>
      )}
    </div>
  );
}
