"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { cardParade } from "@/lib/patterns/card-parade";
import { shapeRain, strokeCircles } from "@/lib/patterns/shape-rain";
import {
  U, NAV, MORE, KICKER, HERO_LINES, HERO_TEXT, HERO_LINK, HERO_PHOTOS, OFFERS, PLANTS, TRUST, STORY,
  BUSINESS, TIPS, FOOT, type Product,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

const C = { coral: "#f37a6f", teal: "#2b8487", dark: "#073835", lilac: "#cfaddb", pink: "#f2d7d1", cream: "#f8f4ef", leaf: "#0c5a55" };

/* ---------- drawn shapes (all original) ---------- */
// scalloped disc: n round lobes around a circle
const scallop = (cx: number, cy: number, R: number, n: number, bulge = 1.15) => {
  const pt = (i: number) => [cx + R * Math.cos((i / n) * Math.PI * 2 - Math.PI / 2), cy + R * Math.sin((i / n) * Math.PI * 2 - Math.PI / 2)];
  const chord = 2 * R * Math.sin(Math.PI / n), r = (chord / 2) * bulge;
  let d = `M${pt(0).map((v) => v.toFixed(2)).join(" ")}`;
  for (let i = 1; i <= n; i++) d += `A${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${pt(i).map((v) => v.toFixed(2)).join(" ")}`;
  return d + "Z";
};
// n rounded petals (ellipses) around a centre
const Petals = ({ n, cx, cy, len, wid, fill, rot = 0 }: { n: number; cx: number; cy: number; len: number; wid: number; fill: string; rot?: number }) => (
  <g fill={fill}>
    {Array.from({ length: n }).map((_, i) => (
      <ellipse key={i} cx={cx} cy={cy - len / 2} rx={wid / 2} ry={len / 2} transform={`rotate(${rot + (i * 360) / n} ${cx} ${cy})`} />
    ))}
  </g>
);
const Bloom = ({ fill = C.dark }: { fill?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden><path d={scallop(50, 50, 40, 15, 1.3)} fill={fill} /><circle cx="50" cy="50" r="38" fill={fill} /></svg>
);
const Tulip = ({ fill = C.pink }: { fill?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden><path d="M17 34 L29 9 L41 27 L50 7 L59 27 L71 9 L83 34 C88 64 76 94 50 94 C24 94 12 64 17 34Z" fill={fill} /></svg>
);
const Heart = ({ fill = C.coral }: { fill?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden><path d="M50 90 C22 70 6 54 6 34 C6 19 17 9 31 9 C40 9 46 14 50 22 C54 14 60 9 69 9 C83 9 94 19 94 34 C94 54 78 70 50 90Z" fill={fill} /></svg>
);
const Daisy = ({ fill = C.teal, eye = C.cream, n = 6 }: { fill?: string; eye?: string; n?: number }) => (
  <svg viewBox="0 0 100 100" aria-hidden><Petals n={n} cx={50} cy={50} len={44} wid={26} fill={fill} rot={12} /><circle cx="50" cy="50" r="12" fill={fill} /><circle cx="50" cy="50" r="7" fill={eye} /></svg>
);
const Lotus = ({ fill = C.pink }: { fill?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden fill={fill}>
    <path d="M50 70 C40 56 38 34 50 12 C62 34 60 56 50 70Z" />
    <path d="M48 70 C32 62 22 44 26 22 C40 32 48 50 48 70Z" /><path d="M52 70 C68 62 78 44 74 22 C60 32 52 50 52 70Z" />
    <path d="M47 72 C34 74 18 70 8 58 C22 52 38 58 47 72Z" /><path d="M53 72 C66 74 82 70 92 58 C78 52 62 58 53 72Z" />
    <path d="M44 74 C38 82 28 88 18 88 C22 78 34 72 44 74Z" /><path d="M56 74 C62 82 72 88 82 88 C78 78 66 72 56 74Z" />
  </svg>
);
const Burst = ({ fill = C.coral }: { fill?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden><path d={scallop(50, 50, 34, 9, 1.9)} fill={fill} /><circle cx="50" cy="50" r="30" fill={fill} /><circle cx="50" cy="50" r="9" fill={C.dark} /></svg>
);
const Squiggle = () => (
  <svg viewBox="0 0 264 142" aria-hidden><path d="M8 110 C40 20 70 20 84 70 S120 132 146 76 S196 8 222 52 S250 110 256 96" fill="none" stroke={C.coral} strokeWidth="9" strokeLinecap="round" /></svg>
);
const MiniFlower = () => (
  <svg className="ws-mini" viewBox="0 0 20 20" aria-hidden>
    {Array.from({ length: 5 }).map((_, i) => (
      <ellipse key={i} cx="10" cy="5.2" rx="2.7" ry="4.6" fill="none" stroke="currentColor" strokeWidth="1.4" transform={`rotate(${i * 72} 10 10)`} />
    ))}
    <circle cx="10" cy="10" r="1.6" fill="currentColor" />
  </svg>
);
// scalloped ring with an arrow, used by the underlined text links and the back-to-top button
const CircleArrow = ({ up = false }: { up?: boolean }) => (
  <svg className="ws-carrow" viewBox="0 0 40 40" aria-hidden>
    <path className="ws-circles" d={scallop(20, 20, 16.5, 18, 1.25)} fill="none" stroke="currentColor" strokeWidth="1.5" />
    <g transform={up ? "rotate(-90 20 20)" : undefined}>
      <path d="M13 20h13M21 15l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);
const Basket = () => (
  <svg viewBox="0 0 24 22" aria-hidden><path d="M1.5 8.5h21l-2.4 10.2a2.6 2.6 0 01-2.5 2H6.4a2.6 2.6 0 01-2.5-2z" fill="currentColor" /><path d="M7 9l3.2-7M17 9l-3.2-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
);
const Person = () => (
  <svg viewBox="0 0 20 24" aria-hidden><circle cx="10" cy="6" r="5.4" fill="currentColor" /><path d="M0.8 23.5c0-6 4-10 9.2-10s9.2 4 9.2 10z" fill="currentColor" /></svg>
);
const Chevron = () => <svg viewBox="0 0 10 6" aria-hidden><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>;
const Insta = () => <svg viewBox="0 0 24 24" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" /></svg>;
const Fb = () => <svg viewBox="0 0 24 24" aria-hidden><path d="M13.4 21v-7.6h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 00-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21z" fill="currentColor" /></svg>;

// Wildstem wordmark: stacked for the top of the page, one line once scrolled
const LogoStack = () => (
  <svg className="ws-logo-stack" viewBox="0 0 124 108" aria-label="Wildstem">
    <text x="2" y="38" className="ws-logo-t">wild</text>
    <path d="M6 66 C10 52 24 48 50 50" fill="none" stroke={C.coral} strokeWidth="4.5" strokeLinecap="round" />
    <text x="2" y="102" className="ws-logo-t">stem</text>
    <g transform="translate(86 4) scale(.34)"><Petals n={5} cx={50} cy={50} len={42} wid={22} fill={C.teal} /><circle cx="50" cy="50" r="9" fill={C.cream} /></g>
  </svg>
);
const LogoLine = () => (
  <svg className="ws-logo-line" viewBox="0 0 200 40" aria-label="Wildstem">
    <path d="M4 37 C30 34 70 34 140 36" fill="none" stroke={C.coral} strokeWidth="3" strokeLinecap="round" />
    <text x="2" y="30" className="ws-logo-t" fontSize="31">wildstem</text>
    <g transform="translate(168 2) scale(.3)"><Petals n={5} cx={50} cy={50} len={42} wid={22} fill={C.teal} /><circle cx="50" cy="50" r="9" fill={C.cream} /></g>
  </svg>
);

/* ---------- footer rain shapes: thick strokes, sampled into collision circles ---------- */
const arc = (cx: number, cy: number, R: number, a0: number, a1: number, n: number) =>
  Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + R * Math.cos(a), cy - R * Math.sin(a)] as [number, number]; });
const W_PTS: [number, number][] = [[32, 32], [92, 196], [150, 84], [208, 196], [268, 32]];
const S_PTS: [number, number][] = [...arc(90, 90, 56, 20, 270, 30), ...arc(90, 202, 56, 90, -160, 30).slice(1)];
const O_PTS: [number, number][] = arc(110, 110, 80, 0, 360, 36);
const poly = (p: [number, number][]) => "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
const FLOWER_C: [number, number, number][] = [
  ...Array.from({ length: 6 }, (_, i) => [130 + 74 * Math.cos((i * Math.PI) / 3), 130 + 74 * Math.sin((i * Math.PI) / 3), 52] as [number, number, number]),
  [130, 130, 48],
];
const RAIN = [
  { key: "w", cls: "ws-r-w", vb: [300, 230] as [number, number], circles: strokeCircles(W_PTS, 30), draw: <path d={poly(W_PTS)} fill="none" stroke={C.coral} strokeWidth="60" strokeLinecap="round" strokeLinejoin="round" /> },
  { key: "s", cls: "ws-r-s", vb: [180, 300] as [number, number], circles: strokeCircles(S_PTS, 28), draw: <path d={poly(S_PTS)} fill="none" stroke={C.lilac} strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" /> },
  { key: "f", cls: "ws-r-f", vb: [260, 260] as [number, number], circles: FLOWER_C, draw: <g fill={C.teal}>{FLOWER_C.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}<circle cx="130" cy="130" r="20" fill={C.cream} /></g> },
  { key: "o", cls: "ws-r-o", vb: [220, 220] as [number, number], circles: strokeCircles(O_PTS, 30), draw: <circle cx="110" cy="110" r="80" fill="none" stroke={C.pink} strokeWidth="60" /> },
];

/* ---------- conseil: a row of flat flowers on leafy stems ---------- */
const FlowerRow = () => {
  const leaves = (x: number) => (
    <g fill={C.leaf}>
      <path d={`M${x - 8} 300 C${x - 14} 250 ${x + 6} 214 ${x + 30} 196 C${x + 46} 232 ${x + 40} 272 ${x + 34} 300Z`} />
      <path d={`M${x - 14} 300 C${x - 30} 270 ${x - 56} 254 ${x - 76} 252 C${x - 74} 274 ${x - 66} 290 ${x - 60} 300Z`} />
    </g>
  );
  return (
    <svg viewBox="0 0 1300 300" aria-hidden preserveAspectRatio="xMidYMax meet">
      {/* pompom */}
      {leaves(150)}
      <path d={scallop(130, 104, 50, 22, 1.5)} fill={C.lilac} /><circle cx="130" cy="104" r="48" fill={C.lilac} />
      {/* starry lily */}
      {leaves(400)}
      <g transform="translate(345 70) scale(1.1)"><Lotus fill={C.coral} /></g>
      {/* daisy */}
      {leaves(660)}
      <g transform="translate(588 46) scale(1.25)"><Petals n={9} cx={50} cy={50} len={46} wid={20} fill={C.pink} /><circle cx="50" cy="50" r="13" fill={C.pink} /><circle cx="50" cy="50" r="8" fill={C.teal} /></g>
      {/* tulip */}
      {leaves(905)}
      <g transform="translate(838 34) scale(1.25)"><Tulip fill={C.coral} /></g>
      {/* five petals */}
      {leaves(1160)}
      <g transform="translate(1088 38) scale(1.25)"><Petals n={6} cx={50} cy={50} len={44} wid={26} fill={C.lilac} rot={8} /><circle cx="50" cy="50" r="12" fill={C.lilac} /><circle cx="50" cy="50" r="7" fill={C.teal} /></g>
    </svg>
  );
};

const ProductRow = ({ items }: { items: Product[] }) => (
  <div className="ws-row">
    {items.map((p) => (
      <article className="ws-card" key={p.id}>
        <a href="#" className="ws-fig" aria-label={p.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={U(p.id, 700)} alt={p.alt} loading="lazy" />
        </a>
        <h3><a href="#">{p.name}</a></h3>
        <span className="ws-price">{p.price}</span>
      </article>
    ))}
  </div>
);

const CARD_ICONS = [<Heart key="a" fill={C.dark} />, <Tulip key="b" fill="#fff" />, <Burst key="c" fill={C.coral} />, <Lotus key="d" fill={C.pink} />];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [menu, setMenu] = useState(false);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    let raf = 0;
    let lenis: Lenis | null = null;
    if (!RM) {
      // smooth scroll: 0.82 s with an exponential ease-out, like the reference
      lenis = new Lenis({ duration: 0.82, easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    /* ---------- header: cream bar past 50px, hides going down and returns going up (50px tolerance) ---------- */
    let lastY = scrollY, acc = 0;
    const onScroll = () => {
      const y = scrollY, d = y - lastY; lastY = y;
      R.classList.toggle("is-scrolled", y > 50);
      if ((d > 0 && acc < 0) || (d < 0 && acc > 0)) acc = 0;
      acc += d;
      if (acc > 50) R.classList.remove("is-head-in");
      if (acc < -50 || y <= 50) R.classList.add("is-head-in");
    };
    R.classList.add("is-head-in");
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    /* ---------- first paint: page shows at 0.2 s, everything after the hero fades in (0.8 s power4.out) ---------- */
    const after = R.querySelectorAll<HTMLElement>(".ws-main > :not(.ws-hero)");
    if (!RM) {
      gsap.set(R, { autoAlpha: 0 });
      gsap.set(after, { opacity: 0 });
      const intro = gsap.timeline({ delay: 0.2 })
        .set(R, { autoAlpha: 1 })
        .to(after, { opacity: 1, duration: 0.8, ease: "power4.out", clearProps: "opacity" }, 0.5);
      kills.push(() => { intro.kill(); gsap.set([R, ...after], { clearProps: "opacity,visibility" }); });
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (RM) return;
      /* ---------- hero: headline lines slide against each other, photo frames drift down into a fanned stack ---------- */
      const hero = R.querySelector<HTMLElement>(".ws-hero")!;
      const lines = R.querySelectorAll<HTMLElement>(".ws-h1 > span");
      const frames = R.querySelectorAll<HTMLElement>(".ws-gallery > .ws-frame");
      mm.add("(min-width: 768px)", () => {
        const rnd = (s: number) => Math.round(((Math.sin(s * 91.7) + 1) / 2) * 20 - 10);
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom center", scrub: true, invalidateOnRefresh: true },
        })
          .fromTo(lines[1], { xPercent: 20 }, { xPercent: -50, duration: 0.5 }, 0)
          .fromTo(lines[2], { xPercent: -25 }, { xPercent: 50, duration: 0.5 }, 0)
          .fromTo(frames[0], { scale: 0.5, y: () => -hero.offsetHeight + 0.4 * innerHeight, x: () => -0.35 * innerWidth, rotate: rnd(1) },
            { scale: 1, y: 0, x: 0, rotate: -18, ease: "power2.inOut" }, 0)
          .fromTo(frames[1], { scale: 0.5, y: () => -hero.offsetHeight + innerHeight, x: () => -0.3 * innerWidth, rotate: rnd(2) },
            { scale: 1, y: 0, x: 0, rotate: -6, ease: "power2.inOut" }, 0)
          .fromTo(frames[2], { scale: 0.65, y: () => -hero.offsetHeight + 0.5 * innerHeight, x: () => 0.4 * innerWidth, rotate: rnd(3) },
            { scale: 1, y: 0, x: 0, rotate: 4, ease: "power2.inOut" }, 0);
      });

      /* ---------- data-prllx: rotate / scale / yPercent tied linearly to the element passing the screen ---------- */
      R.querySelectorAll<HTMLElement>("[data-prllx]").forEach((el) => {
        const [from, to, start, end] = JSON.parse(el.dataset.prllx!);
        gsap.fromTo(el, from, { ...to, ease: "none", scrollTrigger: { trigger: el.parentElement, start: start ?? "top bottom", end: end ?? "bottom top", scrub: true } });
      });
    }, R);
    kills.push(() => { ctx.revert(); mm.revert(); });

    /* ---------- why trust us: four tilted colour cards parade across the sticky title ---------- */
    const trust = R.querySelector<HTMLElement>(".ws-trust")!;
    const parade = cardParade({
      section: trust,
      track: trust.querySelector<HTMLElement>(".ws-track")!,
      cards: Array.from(trust.querySelectorAll<HTMLElement>(".ws-vcard")),
      seed: 11,
    });
    kills.push(parade.kill);

    /* ---------- footer: giant shapes rain in and pile up ---------- */
    const foot = R.querySelector<HTMLElement>(".ws-foot")!;
    const rain = shapeRain(foot, RAIN.map((s) => ({ el: foot.querySelector<HTMLElement>(`.${s.cls}`)!, vb: s.vb, circles: s.circles })), { gravity: 1500, kick: 1100 });
    kills.push(rain.kill);

    // refresh once fonts and images settle
    const refresh = () => { if (alive) ScrollTrigger.refresh(); };
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh);
    kills.push(() => removeEventListener("load", refresh));

    return () => {
      alive = false;
      kills.forEach((k) => k());
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // menu open: lock scroll
  useEffect(() => {
    const l = lenisRef.current;
    if (menu) { l?.stop(); document.documentElement.style.overflow = "hidden"; } else { l?.start(); document.documentElement.style.overflow = ""; }
    return () => { document.documentElement.style.overflow = ""; };
  }, [menu]);
  // "More" submenu closes on an outside click
  useEffect(() => {
    if (!more) return;
    const off = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest(".ws-sub")) setMore(false); };
    const t = setTimeout(() => document.addEventListener("click", off), 150);
    return () => { clearTimeout(t); document.removeEventListener("click", off); };
  }, [more]);

  const toTop = (e: React.MouseEvent) => {
    e.preventDefault();
    const l = lenisRef.current;
    if (l) l.scrollTo(0, { duration: 1.5, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
    else scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div ref={root} className={`wildstem${menu ? " is-menu" : ""}`}>
      {/* ---------- header ---------- */}
      <header className="ws-head">
        <div className="ws-head-in">
          <a href="#" className="ws-brand" aria-label="Wildstem home"><LogoStack /><LogoLine /></a>
          <nav className="ws-nav" aria-label="Main">
            <ul>
              {NAV.map((n) => <li key={n}><a href="#" className="ws-navlink"><span>{n}</span></a></li>)}
            </ul>
            <div className={`ws-sub${more ? " is-open" : ""}`}>
              <button type="button" onClick={() => setMore((v) => !v)} aria-expanded={more}>
                <span>More...</span><span>Close</span><i><Chevron /></i>
              </button>
              <div className="ws-submenu">
                <ul>{MORE.map((m) => <li key={m}><a href="#">{m}</a></li>)}</ul>
                <div className="ws-socials"><a href="#" aria-label="Instagram"><Insta /></a><a href="#" aria-label="Facebook"><Fb /></a></div>
              </div>
            </div>
          </nav>
          <div className="ws-account">
            <a href="#" aria-label="Basket"><Basket /><b>0</b></a>
            <a href="#" aria-label="Account"><Person /></a>
            <button type="button" className="ws-toggle" aria-label="Menu" onClick={() => setMenu((v) => !v)}><i /><i /><i /></button>
          </div>
        </div>
      </header>
      <div className="ws-menu" aria-hidden={!menu}>
        <ul>{[...NAV, ...MORE].map((n) => <li key={n}><a href="#" onClick={() => setMenu(false)}>{n}</a></li>)}</ul>
      </div>

      <main className="ws-main">
        {/* ---------- hero ---------- */}
        <section className="ws-hero">
          <div className="ws-wrap">
            <span className="ws-kicker">{KICKER}</span>
            <h1 className="ws-h1">
              <span><span>{HERO_LINES[0]}</span><i className="ws-vec"><Bloom /></i></span>
              <span><span>{HERO_LINES[1]}</span><i className="ws-vec"><Tulip /></i></span>
              <span><span>{HERO_LINES[2]}</span><i className="ws-vec"><Heart /></i></span>
            </h1>
            <p className="ws-lede">{HERO_TEXT.before} <strong>{HERO_TEXT.pill}</strong>{HERO_TEXT.after}</p>
            <div className="ws-link ws-link-red"><a href="#">{HERO_LINK} <CircleArrow /></a></div>
          </div>
          <div className="ws-gal-box" aria-hidden>
            <div className="ws-gallery">
              {HERO_PHOTOS.map((p) => (
                <div className="ws-frame" key={p.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={U(p.id, 900)} alt={p.alt} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- offers ---------- */}
        <section className="ws-products ws-offers">
          <div className="ws-wrap">
            <h2>{OFFERS.title} <span className="ws-emo">{OFFERS.emoji}</span></h2>
            <div className="ws-link"><a href="#">{OFFERS.link} <CircleArrow /></a></div>
            <ProductRow items={OFFERS.items} />
            <p className="ws-sample">Sample products and prices</p>
          </div>
        </section>

        {/* ---------- plants ---------- */}
        <section className="ws-products ws-plants">
          <div className="ws-wrap">
            <h2>{PLANTS.title} <span className="ws-emo">{PLANTS.emoji}</span> {PLANTS.tail} <span className="ws-emo">{PLANTS.emoji2}</span></h2>
            <div className="ws-link"><a href="#">{PLANTS.link} <CircleArrow /></a></div>
            <ProductRow items={PLANTS.items} />
            <p className="ws-sample">Sample products and prices</p>
          </div>
        </section>

        {/* ---------- why trust us: sticky title, card parade ---------- */}
        <section className="ws-reassure">
          <div className="ws-trust">
            <div className="ws-stage">
              <div className="ws-intro">
                <h2>{TRUST.title}</h2>
                <p>{TRUST.text}</p>
              </div>
              <div className="ws-track">
                {TRUST.cards.map((c, i) => (
                  <div className="ws-vcard" key={c.title}>
                    <div className="ws-vcard-in">
                      <i className="ws-vcard-ico">{CARD_ICONS[i]}</i>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ws-story">
            <div className="ws-wrap">
              <svg className="ws-arc" viewBox="0 0 1000 404" aria-label={STORY.arc}>
                <defs>
                  <path id="ws-arc1" d="M70 250 Q500 -10 930 250" />
                  <path id="ws-arc2" d="M200 380 Q500 160 800 380" />
                </defs>
                <text><textPath href="#ws-arc1" startOffset="50%" textAnchor="middle">From the stem</textPath></text>
                <text><textPath href="#ws-arc2" startOffset="50%" textAnchor="middle">to your door</textPath></text>
              </svg>
              <p>{STORY.text}</p>
              <a href="#" className="ws-btn"><span>{STORY.cta}</span><MiniFlower /></a>
            </div>
            <div className="ws-sv ws-sv-green"><div data-prllx='[{"rotate":-30},{"rotate":30}]'><Daisy fill={C.teal} /></div></div>
            <div className="ws-sv ws-sv-lilac"><div data-prllx='[{"rotate":0},{"rotate":-10}]'><Tulip fill={C.lilac} /></div></div>
            <div className="ws-sv ws-sv-line"><div data-prllx='[{"rotate":10},{"rotate":-10}]'><Squiggle /></div></div>
          </div>
        </section>

        {/* ---------- business panel ---------- */}
        <section className="ws-biz">
          <div className="ws-biz-in">
            <div className="ws-biz-img">
              <div className="ws-arch">
                <div className="ws-arch-v" data-prllx='[{"scale":0.95},{"scale":1}]'>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={U(BUSINESS.img, 1000)} alt={BUSINESS.alt} loading="lazy" />
                </div>
              </div>
              <div className="ws-bv ws-bv-lilac"><div data-prllx='[{"rotate":0},{"rotate":20},"top top","bottom top"]'><Tulip fill={C.lilac} /></div></div>
              <div className="ws-bv ws-bv-green"><div><Daisy fill={C.teal} eye={C.dark} /></div></div>
            </div>
            <div className="ws-biz-text">
              <h3>{BUSINESS.title}</h3>
              <p>{BUSINESS.text}</p>
              <ul>{BUSINESS.list.map((l) => <li key={l}>{l}</li>)}</ul>
              <p>{BUSINESS.after}</p>
              <a href="#" className="ws-btn"><span>{BUSINESS.cta}</span><MiniFlower /></a>
            </div>
          </div>
          <div className="ws-bv ws-bv-red"><div><Burst fill={C.coral} /></div></div>
        </section>

        {/* ---------- tips panel with the flower row ---------- */}
        <section className="ws-tips">
          <div className="ws-tips-in">
            <h3>{TIPS.title}</h3>
            <p>{TIPS.text}</p>
            <a href="#" className="ws-btn ws-btn-dark"><span>{TIPS.cta}</span><MiniFlower /></a>
          </div>
          <div className="ws-flowers"><div data-prllx='[{"yPercent":0},{"yPercent":30}]'><FlowerRow /></div></div>
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="ws-foot">
        <div className="ws-foot-in">
          <button type="button" className="ws-top" aria-label="Back to top" onClick={toTop}><CircleArrow up /></button>
          <div className="ws-foot-cols">
            <div className="ws-foot-primary">
              {[FOOT.products, FOOT.about].map((b) => (
                <div className="ws-foot-block" key={b.label}>
                  <span className="ws-label">{b.label}</span>
                  <ul>{b.links.map((l) => <li key={l}><a href="#" className="ws-ul"><span>{l}</span></a></li>)}</ul>
                </div>
              ))}
              <div className="ws-foot-social"><a href="#" aria-label="Instagram"><Insta /></a><a href="#" aria-label="Facebook"><Fb /></a></div>
            </div>
            <div className="ws-foot-sub">
              <ul>{FOOT.legal.map((l) => <li key={l}><a href="#" className="ws-ul"><span>{l}</span></a></li>)}</ul>
              <ul><li>{FOOT.copy}</li><li>Photos: Unsplash</li></ul>
              <p className="ws-note">{FOOT.note}</p>
            </div>
          </div>
        </div>
        <div className="ws-rain" aria-hidden>
          {RAIN.map((s) => (
            <div key={s.key} className={`ws-rshape ${s.cls}`}>
              <svg viewBox={`0 0 ${s.vb[0]} ${s.vb[1]}`}>{s.draw}</svg>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
