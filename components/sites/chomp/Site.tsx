"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const U = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const FAN = ["1466978913421-dad2ebd01d17", "1607013251379-e6eecfffe234", "1529565214304-a882ebc5a8e6"];
const CITIES = [
  { c: "Lisbon", img: "1615525155940-ceda4d065bf4", t: "Sun-ripened tomatoes that bring natural sweetness and balance.", x: 1178, y: 776, r: 6 },
  { c: "Oslo", img: "1598221859931-648936114e1e", t: "Crispy edges, soft buns, packed to stay hot.", x: 524, y: 986, r: -5 },
  { c: "Austin", img: "1568901839061-11e2837cd2b7", t: "Grilled to perfection. Juicy, smoky, unforgettable.", x: 967, y: 1213, r: 7 },
  { c: "Perth", img: "1599231091952-5274031ead92", t: "Fresh lettuce, sharp cheddar, one big bite.", x: 223, y: 1563, r: -4 },
  { c: "Osaka", img: "1619683257259-8c27ee530308", t: "Smashed thin, stacked tall, wrapped tight.", x: 1041, y: 1921, r: 6 },
];
const ROUTE = "M-40 300 C 300 420, 520 180, 820 330 S 1300 560, 1480 470 C 1200 760, 700 640, 420 860 S 80 1180, 320 1300 S 1100 1240, 1300 1500 S 900 1900, 500 1800 S -40 2100, 200 2300";

function Burger({ face = true }: { face?: boolean }) {
  return (
    <svg viewBox="0 0 400 400" className="ch-burger" aria-hidden>
      <defs>
        <radialGradient id="bun" cx=".4" cy=".3" r=".8"><stop offset="0" stopColor="#f7c25c" /><stop offset=".6" stopColor="#d98a2b" /><stop offset="1" stopColor="#a65a17" /></radialGradient>
        <linearGradient id="patty" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b3a1f" /><stop offset="1" stopColor="#2f1609" /></linearGradient>
      </defs>
      <path d="M58 280c0 40 60 62 142 62s142-22 142-62z" fill="url(#bun)" />
      <path d="M50 250c20 26 280 26 300 0l8 20c-30 30-286 30-316 0z" fill="#3a1d0c" />
      <rect x="48" y="226" width="304" height="42" rx="21" fill="url(#patty)" />
      <path d="M60 222l40 26 30-20 34 30 30-26 36 28 30-24 40 26 40-30 8 8-30 30-40-16-38 22-34-24-36 26-30-24-36 22-36-20-44 18z" fill="#ffc21c" />
      <path d="M44 214c26 22 50-6 74 10s46-10 70 6 48-12 72 2 52-6 72-14c4 10-2 18-14 24-26 10-46-4-70 8s-48-6-72 6-50-12-72-2-56 0-72-14c-8-8-8-20 12-26z" fill="#3fa535" />
      <ellipse cx="130" cy="206" rx="50" ry="14" fill="#e3301f" /><ellipse cx="270" cy="206" rx="52" ry="14" fill="#e3301f" />
      <path d="M56 196c0-92 66-142 144-142s144 50 144 142c0 14-288 14-288 0z" fill="url(#bun)" />
      {[[120, 100], [160, 80], [210, 76], [255, 92], [290, 120], [140, 130], [230, 120], [185, 108]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="6" ry="3" fill="#fff4dc" transform={`rotate(${i * 25} ${x} ${y})`} />)}
      {face && (
        <g className="ch-eyes">
          <ellipse cx="160" cy="138" rx="22" ry="28" fill="#fff" stroke="#1b1b1b" strokeWidth="4" /><ellipse cx="240" cy="138" rx="22" ry="28" fill="#fff" stroke="#1b1b1b" strokeWidth="4" />
          <circle className="ch-pupil" cx="166" cy="144" r="10" fill="#1b1b1b" /><circle className="ch-pupil" cx="246" cy="144" r="10" fill="#1b1b1b" />
          <path d="M132 96q20-18 40-6M268 96q-20-18-40-6" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
const Hand = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 160 160" className={`ch-hand${flip ? " is-f" : ""}`} aria-hidden>
    <path d="M30 120c-24-10-28-44-6-56 4-24 30-30 42-14 10-16 36-12 40 6 20-2 32 22 18 38 12 16 0 40-22 36-14 18-46 14-56-4-8 2-14 0-16-6z" fill="#fff" stroke="#e3231c" strokeWidth="8" strokeLinejoin="round" />
    <path d="M66 50c-2 20 0 32 6 44M106 58c-6 16-8 28-6 40" fill="none" stroke="#e3231c" strokeWidth="6" strokeLinecap="round" />
  </svg>
);
const Fries = () => (
  <svg viewBox="0 0 120 140" className="ch-stk" aria-hidden><g stroke="#e3231c" strokeWidth="5" strokeLinejoin="round">
    {[20, 38, 56, 74, 92].map((x, i) => <rect key={x} x={x} y={10 + (i % 2) * 10} width="12" height="70" rx="3" fill="#ffc21c" transform={`rotate(${(i - 2) * 6} ${x} 80)`} />)}
    <path d="M14 60h92l-12 74H26z" fill="#fff" /><circle cx="46" cy="94" r="5" fill="#e3231c" /><circle cx="74" cy="94" r="5" fill="#e3231c" /><path d="M48 112q12 10 24 0" fill="none" />
  </g></svg>
);
const Mini = () => (
  <svg viewBox="0 0 120 120" className="ch-stk" aria-hidden><g stroke="#e3231c" strokeWidth="5" strokeLinejoin="round">
    <path d="M18 56c0-26 20-40 42-40s42 14 42 40z" fill="#fff" /><rect x="14" y="58" width="92" height="14" rx="7" fill="#fff" /><path d="M20 78h80c0 18-18 24-40 24s-40-6-40-24z" fill="#fff" />
    <circle cx="46" cy="40" r="4" fill="#e3231c" /><circle cx="74" cy="40" r="4" fill="#e3231c" /><path d="M36 102l-6 14M84 102l6 14" />
  </g></svg>
);
const Lettuce = () => <svg viewBox="0 0 200 160" className="ch-ing ing-l" aria-hidden><path d="M20 90c-10-40 30-80 70-70 20-20 60-14 70 10 30 0 44 30 30 54 10 30-20 56-50 44-20 24-70 22-84-4-30 4-46-14-36-34z" fill="#5fbf3a" /><path d="M40 100c40-20 80-30 140-30M90 40c0 30 6 50 20 70M60 70c10 10 30 20 50 24" fill="none" stroke="#c9f08a" strokeWidth="5" strokeLinecap="round" /></svg>;
const Tomato = () => <svg viewBox="0 0 160 160" className="ch-ing ing-t" aria-hidden><circle cx="80" cy="80" r="74" fill="#e8321e" /><circle cx="80" cy="80" r="60" fill="#ff5a3d" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="80" cy="44" rx="14" ry="22" fill="#ffb199" transform={`rotate(${a} 80 80)`} />)}<circle cx="80" cy="80" r="12" fill="#e8321e" /></svg>;
const Cheese = () => <svg viewBox="0 0 200 120" className="ch-ing ing-c" aria-hidden><path d="M10 40l150-30 34 60-150 40z" fill="#ffd21f" /><path d="M44 110l-6 8M120 92c4 10 4 18-2 22" stroke="#f0b400" strokeWidth="10" strokeLinecap="round" /><circle cx="90" cy="50" r="8" fill="#f0b400" /><circle cx="140" cy="60" r="5" fill="#f0b400" /></svg>;
const Patty = () => <svg viewBox="0 0 200 130" className="ch-ing ing-p" aria-hidden><ellipse cx="100" cy="70" rx="94" ry="54" fill="#5a2e14" /><ellipse cx="100" cy="62" rx="90" ry="48" fill="#7b4220" />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(30 + ((i * 37) % 140)).toFixed(0)} cy={(30 + ((i * 23) % 60)).toFixed(0)} r="3" fill="#3b1a08" />)}</svg>;
const Wave = ({ c, flip = false }: { c: string; flip?: boolean }) => (
  <svg className={`ch-wave${flip ? " is-flip" : ""}`} viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden><path d="M0 120C200 20 380 40 560 110S940 230 1140 160 1360 40 1440 60V300H0z" fill={c} /></svg>
);
const Plane = () => <svg viewBox="0 0 80 80" className="ch-plane" aria-hidden><path d="M8 44l24-6 16-28 8 2-8 28 22-2 6-10 6 2-4 16 4 16-6 2-6-10-22-2 8 28-8 2-16-28-24-6z" fill="#fff" stroke="#e3231c" strokeWidth="3" strokeLinejoin="round" /></svg>;

const Word = ({ t, c = "ch-w" }: { t: string; c?: string }) => <>{t.split(" ").map((w, i) => <span key={i}><span className="ch-wm"><span className={c}>{w}</span></span>{" "}</span>)}</>;
const Order = () => <a href="#" className="ch-order"><span>Order Now</span></a>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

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
    const look = (e: PointerEvent) => {
      const dx = (e.clientX / innerWidth - 0.5) * 12, dy = (e.clientY / innerHeight - 0.5) * 12;
      R.querySelectorAll<SVGCircleElement>(".ch-pupil").forEach((p) => p.style.transform = `translate(${dx}px, ${dy}px)`);
    };
    if (FINE) addEventListener("pointermove", look);
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (RM) return;
      // hero: words drop in, burger bounces, wordmark squashes in
      const h = gsap.timeline({ delay: 0.2 });
      h.from(".ch-hero h1 .ch-w", { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "back.out(1.6)" })
        .from(".ch-hero .ch-burger", { scale: 0.3, rotate: -25, opacity: 0, duration: 1, ease: "elastic.out(1, 0.55)" }, 0.3)
        .from(".ch-hero-mark", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.7, ease: "back.out(2.4)" }, 0.8)
        .from(".ch-hero .ch-tag", { scale: 0, rotate: -40, duration: 0.6, stagger: 0.1, ease: "back.out(2)" }, 1)
        .from(".ch-hero-foot p", { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, 1.1);
      gsap.to(".ch-eyes", { scaleY: 0.1, transformOrigin: "50% 45%", duration: 0.08, yoyo: true, repeat: -1, repeatDelay: 3.2 });
      gsap.to(".ch-hero-stage", { yPercent: 18, scale: 0.92, rotate: -4, ease: "none", scrollTrigger: { trigger: ".ch-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".ch-hero h1 .ch-wm:first-child", { xPercent: -14, ease: "none", scrollTrigger: { trigger: ".ch-hero", start: "top top", end: "bottom top", scrub: true } });

      // section heads: sticker pops, words bounce up
      gsap.utils.toArray<HTMLElement>("[data-pop]").forEach((sec) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top 75%" } });
        const q = (s: string) => Array.from(sec.querySelectorAll(s));
        if (q(".ch-tag").length) tl.from(q(".ch-tag"), { scale: 0, rotate: -30, duration: 0.5, ease: "back.out(2.2)" }, 0);
        tl.from(q(".ch-w"), { yPercent: 110, duration: 0.8, stagger: 0.07, ease: "back.out(1.5)" }, 0.1);
        if (q(".ch-p, .ch-order").length) tl.from(q(".ch-p, .ch-order"), { y: 30, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.4);
      });
      // fan of photo cards spreads as it rises
      gsap.utils.toArray<HTMLElement>(".ch-fan figure").forEach((el, i) => {
        gsap.fromTo(el, { y: 200, rotate: 0, x: (1 - i) * 220 }, { y: 0, rotate: (i - 1) * 8, x: 0, ease: "power2.out", scrollTrigger: { trigger: ".ch-fan", start: "top bottom", end: "top 55%", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el) => {
        const s = Number(el.dataset.float);
        gsap.fromTo(el, { y: 120 * s }, { y: -120 * s, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // red section: mascot rises, hands wave
      gsap.from(".ch-mascot", { yPercent: 40, ease: "none", scrollTrigger: { trigger: ".ch-red", start: "top 60%", end: "center center", scrub: true } });
      gsap.to(".ch-mascot .ch-hand", { rotate: (i) => (i ? 12 : -12), duration: 0.5, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.fromTo(".ch-red-burger", { y: -60, rotate: -6 }, { y: 60, rotate: 4, ease: "none", scrollTrigger: { trigger: ".ch-red-low", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".ch-big img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ch-big", start: "top bottom", end: "bottom top", scrub: true } });
      // ingredients fly in around the heading
      const ing = gsap.timeline({ scrollTrigger: { trigger: ".ch-layer", start: "top 85%", end: "center 45%", scrub: true } });
      ing.from(".ch-layer .ing-l", { x: -400, rotate: -90 }, 0).from(".ch-layer .ing-t", { x: 400, rotate: 120 }, 0)
        .from(".ch-layer .ing-c", { x: -500, rotate: 60 }, 0).from(".ch-layer .ing-p", { x: 500, rotate: -60 }, 0);
      mm.add("(min-width: 900px)", () => {
        // travel map: dashed route draws itself and the plane follows it
        gsap.set(".ch-plane", { xPercent: -50, yPercent: -50 });
        gsap.to(".ch-plane", { ease: "none", motionPath: { path: ".ch-route-real", align: ".ch-route-real", autoRotate: 90, alignOrigin: [0.5, 0.5] }, scrollTrigger: { trigger: ".ch-travel", start: "top 30%", end: "bottom bottom", scrub: 0.6 } });
        gsap.utils.toArray<HTMLElement>(".ch-city").forEach((el) => {
          gsap.from(el, { scale: 0.4, rotate: -20, opacity: 0, duration: 0.7, ease: "back.out(1.8)", scrollTrigger: { trigger: el, start: "top 80%" } });
        });
      });
      mm.add("(max-width: 899px)", () => {
        gsap.utils.toArray<HTMLElement>(".ch-city").forEach((el) => {
          gsap.from(el, { y: 60, rotate: -6, opacity: 0, duration: 0.8, ease: "back.out(1.5)", scrollTrigger: { trigger: el, start: "top 85%" } });
        });
      });
      gsap.fromTo(".ch-feel-img", { clipPath: "inset(30% 20% 30% 20% round 30px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".ch-feel", start: "top 80%", end: "center center", scrub: true } });
      gsap.from(".ch-feel .ch-stk-big", { rotate: -40, scale: 0.4, ease: "back.out(2)", duration: 0.8, scrollTrigger: { trigger: ".ch-feel", start: "top 50%" } });
      const f = gsap.timeline({ scrollTrigger: { trigger: ".ch-foot", start: "top 92%" } });
      f.from(".ch-foot-mark span", { yPercent: 100, scaleY: 0.4, duration: 0.8, stagger: 0.08, ease: "back.out(2)" })
        .from(".ch-foot .ch-ing", { y: -400, rotate: 180, duration: 1, stagger: 0.1, ease: "bounce.out" }, 0.3);
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); removeEventListener("pointermove", look); };
  }, []);

  return (
    <div className="ch" ref={root}>
      <header className="ch-head">
        <a href="#" className="ch-logo">CHOMP</a>
        <div className="ch-pills"><a href="#" className="is-r">Burgers</a><a href="#">Menu <i /></a></div>
      </header>

      <section className="ch-hero">
        <h1 aria-label="The burger"><span className="ch-wm"><span className="ch-w">THE</span></span><span className="ch-wm"><span className="ch-w">BURGER</span></span></h1>
        <span className="ch-tag t1">Smashed<br />Fresh</span>
        <span className="ch-tag t2">Bold<br />Flavor</span>
        <div className="ch-hero-stage"><Burger /><span className="ch-hero-mark">CHOMP</span></div>
        <div className="ch-hero-foot">
          <p>Smashed hot on the flat top, our patties lock in all the juice under a caramelised crust.</p>
          <p>Topped with melted cheddar and our house chilli honey glaze, made to answer your cravings since 2011.</p>
        </div>
      </section>

      <section className="ch-classic" data-pop>
        <span className="ch-tag">Top classic</span>
        <h2 className="ch-h"><Word t="juicy cheesy" /><br /><Word t="fully loaded" /></h2>
        <p className="ch-p">Chomp is back and bolder than ever. Built on our roots, we bring you the smashed burger fully loaded, hot and made fresh to order.</p>
        <Order />
        <div className="ch-fan">{FAN.map((f) => <figure key={f}><img src={U(f, 700)} alt="" /></figure>)}</div>
        <figure className="ch-side s1" data-float="0.6"><img src={U("1561758033-d89a9ad46330", 600)} alt="" /></figure>
        <figure className="ch-side s2" data-float="1"><img src={U("1639020715392-2d8346c3acb0", 600)} alt="" /></figure>
      </section>

      <section className="ch-red">
        <Wave c="#f91814" />
        <div className="ch-red-in" data-pop>
          <span className="ch-tag is-y">Experience</span>
          <h2 className="ch-h is-cream"><Word t="food that" /><br /><Word t="feels good" /></h2>
          <span className="ch-stk-wrap a" data-float="0.8"><Fries /></span>
          <span className="ch-stk-wrap b" data-float="1.2"><Mini /></span>
          <figure className="ch-pol p1" data-float="0.5"><img src={U("1572802419224-296b0aeee0d9", 600)} alt="" /></figure>
          <figure className="ch-pol p2" data-float="1"><img src={U("1600688640154-9619e002df30", 600)} alt="" /></figure>
          <div className="ch-mascot"><Hand /><Burger /><Hand flip /></div>
        </div>
        <div className="ch-red-low">
          <ul><li>520 kcal</li><li>High protein</li><li>Fresh ingredients</li></ul>
          <div className="ch-red-burger"><Burger face={false} /><span className="ch-tag is-y">Bold<br />Flavour</span></div>
          <ul className="r"><li>Local beef</li><li>No shortcuts</li><li>True taste</li></ul>
        </div>
      </section>

      <section className="ch-big">
        <Wave c="#f91814" flip />
        <img src={U("1529973565457-a60a2ccf750d", 2000)} alt="" />
        <Wave c="#f5e3cd" />
      </section>

      <section className="ch-layer" data-pop>
        <span className="ch-tag">Pure quality</span>
        <h2 className="ch-h"><Word t="every layer" /><br /><Word t="packed with" /><br /><Word t="signature" /><br /><Word t="flavor" /></h2>
        <Lettuce /><Tomato /><Cheese /><Patty />
      </section>

      <section className="ch-travel">
        <Wave c="#ffd750" />
        <svg className="ch-route" viewBox="0 0 1440 2347" preserveAspectRatio="none" aria-hidden><path className="ch-route-real" d={ROUTE} /></svg>
        <div className="ch-travel-h" data-pop>
          <span className="ch-tag">Take away</span>
          <h2 className="ch-h is-white"><Word t="quality that" /><br /><Word t="travels with you" /></h2>
          <p className="ch-p">Freshly packed smash burgers, ready to go wherever you crave. From our flat top to any corner of town, every layer stays hot and juicy.</p>
        </div>
        <Plane />
        {CITIES.map((c) => (
          <figure key={c.c} className="ch-city" style={{ ["--x" as string]: `${c.x}px`, ["--y" as string]: `${c.y}px`, ["--r" as string]: `${c.r}deg` }}>
            <span className="ch-tag sm">{c.c}&rdquo;</span>
            <div><img src={U(c.img, 500)} alt="" /></div>
            <figcaption>{c.t}</figcaption>
          </figure>
        ))}
        <p className="ch-route-note">Sample route, fictional delivery cities</p>
      </section>

      <section className="ch-feel" data-pop>
        <Wave c="#f5e3cd" />
        <div className="ch-feel-t">
          <span className="ch-tag">Feel it</span>
          <h2 className="ch-h"><Word t="feel the" /><br /><Word t="change" /></h2>
          <p className="ch-p">Smashed for the bold, built for the hungry. Dive into a proper craft burger where every crispy edge and juicy layer rules.</p>
          <Order />
        </div>
        <figure className="ch-feel-img"><img src={U("1708968975117-1780bea81f4a", 1200)} alt="" /></figure>
        <span className="ch-stk-big"><Mini /></span>
      </section>

      <footer className="ch-foot">
        <div className="ch-foot-top">
          <nav>{["Home", "Burgers", "Sauces", "Contact"].map((n) => <a key={n} href="#">{n}</a>)}</nav>
          <p>© 2026 Chomp, a fictional brand</p>
        </div>
        <p className="ch-foot-sub">Smashed patties · toasted buns · est. 2011</p>
        <div className="ch-foot-markwrap">
          <Tomato /><Cheese /><Lettuce />
          <h2 className="ch-foot-mark" aria-label="Chomp">{"CHOMP".split("").map((c, i) => <span key={i}>{c}</span>)}</h2>
        </div>
      </footer>
    </div>
  );
}
