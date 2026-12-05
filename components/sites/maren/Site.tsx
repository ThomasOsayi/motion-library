"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

const HERO = ["1568038479111-87bf80659645", "1493775379751-a6c3940f3cbc", "1633381521050-26bb467d9d5a", "1612928414075-bc722ade44f1", "1637308596973-231d1a9221f5", "1536180838057-b604200e6f36", "1574015974293-817f0ebebb74", "1495914510314-ba3164b1321f"];
// grid cells: 7 columns x 4 rows; each image takes 1 or 2 columns
const SIZES: [number, number][] = [[2, 1], [1, 1], [1, 2], [2, 1], [1, 1], [1, 1], [1, 2], [2, 1]];
const LAYOUTS: [number, number][][] = [
  [[0, 0], [4, 0], [5, 1], [2, 3], [6, 0], [0, 2], [3, 1], [5, 3]],
  [[1, 1], [6, 2], [0, 0], [4, 0], [3, 3], [2, 0], [5, 2], [0, 3]],
  [[3, 0], [1, 2], [6, 1], [0, 1], [5, 0], [4, 3], [2, 2], [5, 3]],
];
const TEAM: [string, string, string, string][] = [
  ["Maren", "@maren.hair (sample)", "Founder of the studio, working across cuts and colour and building each style around the person in the chair. (Sample bio.)", "1647462741351-4e7a5e7317c7"],
  ["Ines", "@ines.colours (sample)", "Known for precision. Specialises in blondes, extensions and blowouts that last. (Sample bio.)", "1726555147209-78e56a920874"],
  ["Tove", "@tove.cuts (sample)", "Edgy, fashion-forward shapes or something timeless. Cuts, colour and trends. (Sample bio.)", "1599332069800-fcf11ed035ff"],
];

/* original generative "paintings" for the exhibition wall */
function Art({ s }: { s: number }) {
  const r = (n: number) => { const x = Math.sin(s * 99 + n * 13.7) * 10000; return Math.round((x - Math.floor(x)) * 100) / 100; };
  const q = (n: number) => Math.round(n);
  const pal = [["#ffd400", "#ff7a00", "#2a3cff", "#20b04a", "#ff2e63"], ["#7dff3a", "#3a1cff", "#ff8a00", "#ffd8e8", "#d10070"], ["#ffe14d", "#ff3d00", "#00a2ff", "#1d1d8f", "#9dff00"]][s % 3];
  return (
    <svg viewBox="0 0 400 400" className="mr-art-svg" aria-hidden>
      <defs><linearGradient id={`sk${s}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal[0]} /><stop offset="1" stopColor={pal[1]} /></linearGradient></defs>
      <rect width="400" height="400" fill={`url(#sk${s})`} />
      <circle cx={q(80 + r(1) * 240)} cy={q(70 + r(2) * 60)} r={q(38 + r(3) * 20)} fill={pal[0]} stroke={pal[1]} strokeWidth="6" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${q(80 + r(1) * 240)} ${q(70 + r(2) * 60)}l${q(Math.cos(i / 1.9) * 80)} ${q(Math.sin(i / 1.9) * 80)}`} stroke={pal[1]} strokeWidth="3" />)}
      <path d={`M0 ${q(260 + r(4) * 40)}C120 ${q(200 + r(5) * 60)} 260 ${q(300 - r(6) * 60)} 400 ${q(240 + r(7) * 40)}V400H0z`} fill={pal[3]} />
      {s % 2 === 0 && Array.from({ length: 3 }, (_, i) => { const x = q(60 + i * 130 + r(30 + i) * 40); const w = q(70 + r(40 + i) * 60); const h = q(120 + r(50 + i) * 120); return <g key={`m${i}`}><path d={`M${x - w} 400Q${x - w} ${400 - h} ${x} ${400 - h}Q${x + w} ${400 - h} ${x + w} 400z`} fill={pal[4]} stroke={pal[2]} strokeWidth="5" />{Array.from({ length: 9 }, (_, k) => <circle key={k} cx={q(x - w * 0.6 + (k % 3) * w * 0.6)} cy={q(400 - h * 0.75 + Math.floor(k / 3) * h * 0.25)} r={q(5 + r(k) * 6)} fill={pal[0]} />)}</g>; })}
      {s % 2 === 1 && Array.from({ length: 4 }, (_, i) => { const x = q(40 + i * 95 + r(10 + i) * 30); const h = q(90 + r(20 + i) * 150); return <g key={i}><path d={`M${x} 400V${400 - h}c0-${30} 40-${30} 40 0V400z`} fill={pal[2]} stroke={pal[4]} strokeWidth="4" />{Array.from({ length: 6 }, (_, k) => <circle key={k} cx={x + 8 + (k % 2) * 24} cy={q(400 - h + 20 + k * (h / 7))} r="4" fill={pal[0]} />)}</g>; })}
      <path d={`M0 400V${q(340 + r(8) * 20)}Q200 ${q(300 + r(9) * 30)} 400 350V400z`} fill={pal[4]} opacity=".85" />
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [lay, setLay] = useState(0);
  const [hov, setHov] = useState(-1);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const id = RM ? 0 : window.setInterval(() => setLay((l) => (l + 1) % LAYOUTS.length), 2600);
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".mr-cell", { opacity: 0, duration: 0.01, stagger: 0.12, delay: 0.2 });
      gsap.fromTo(".mr-head", { y: () => (innerWidth >= 900 ? 316 : 0) }, { y: 0, ease: "none", scrollTrigger: { start: 0, end: 316, scrub: true, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".mr-type").forEach((el) => {
        const txt = el.textContent || ""; el.dataset.full = txt;
        ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => { const o = { n: 0 }; gsap.to(o, { n: txt.length, duration: Math.min(1.6, txt.length / 90), ease: "none", onUpdate: () => { el.textContent = txt.slice(0, Math.round(o.n)); } }); } });
        el.textContent = "";
      });
      gsap.utils.toArray<HTMLElement>(".mr-art").forEach((a) => gsap.from(a, { opacity: 0, duration: 0.01, scrollTrigger: { trigger: a, start: "top 85%" } }));
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); clearInterval(id); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="mr" ref={root}>
      <header className="mr-head" style={{ ["--top" as string]: "316px" }}>
        <a href="#" className="mr-logo">MAREN</a>
        <a href="#team" className="mr-hl">HAIR</a>
        <a href="#art" className="mr-hl">&amp; ART</a>
        <span>SAMPLE STREET 00, CITY</span>
      </header>
      <footer className="mr-bar"><a href="#info">INFO</a><a href="#">HELLO@MAREN.EXAMPLE</a><a href="#">@MAREN.HAIRART (SAMPLE)</a><a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>UP ↑</a></footer>

      <section className="mr-hero">
        <div className="mr-grid">
          {HERO.map((img, i) => { const [c, r] = LAYOUTS[lay][i]; const [w, h] = SIZES[i]; return <figure key={img} className="mr-cell" style={{ left: `calc(${c} * var(--cw))`, top: `calc(${r} * var(--ch))`, width: `calc(${w} * var(--cw))`, height: `calc(${h} * var(--ch))` }}><img src={U(img, 600)} alt="" /></figure>; })}
        </div>
        <div className="mr-intro">
          <p className="mr-tag">THE SEAMLESS BLEND OF HAIRDRESSING<br />&amp; ART AT A CONCEPT STUDIO (FICTIONAL)</p>
          <div className="mr-center"><p className="mr-c">CREATIVE, AUTHENTIC &amp; SOULFUL</p><p className="mr-type">ENTER A QUIET SANCTUARY AWAY FROM THE DAILY GRIND, A CREATIVE REFUGE FOR YOUR SPIRIT, INTELLECT AND HAIR. LEAVE FEELING STIMULATED, REVIVED, AND WITH A PERSONAL HAIRSTYLE THAT MIRRORS YOUR CHARACTER AND FASHION.</p></div>
        </div>
      </section>

      <section className="mr-team" id="team">
        <p className="mr-type mr-lead">A HANDPICKED TEAM OF INDEPENDENT, SKILLED STYLISTS. EACH BRINGS A UNIQUE STYLE, ATTENTIVE TO YOUR VISION, BLENDING CREATIVITY AND EXPERTISE TO CRAFT YOUR BEST LOOK.</p>
        <a href="#" className="mr-see">/ SEE OUR STYLISTS</a>
        <div className="mr-rows">
          {TEAM.map(([n, h, b, img], i) => <article key={n} className={`mr-row${hov === i ? " is-on" : ""}`} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(-1)}><p>{n.toUpperCase()}<br />{h.toUpperCase()}</p><p className="mr-type">{b.toUpperCase()}</p><figure><img src={U(img, 600)} alt="" /></figure></article>)}
        </div>
      </section>

      <section className="mr-ex" id="art">
        <div className="mr-ex-h"><span>/ CURRENT EXHIBITION</span><a href="#" className="mr-hl">SEE ALL ▸</a></div>
        <div className="mr-wall">{[0, 1, 2, 3, 4, 5, 6, 7].map((s) => <figure key={s} className={`mr-art a${s}`}><Art s={s + 1} /><figcaption>WORK {String(s + 1).padStart(2, "0")} · ORIGINAL ILLUSTRATION</figcaption></figure>)}</div>
      </section>

      <section className="mr-info" id="info">
        <span className="mr-logo">MAREN</span>
        <form onSubmit={(e) => e.preventDefault()}><p>FOR SALON ENQUIRIES OR QUESTIONS ABOUT OUR ART &amp; EXHIBITIONS, WRITE TO HELLO@MAREN.EXAMPLE OR USE THE FORM:</p><input placeholder="NAME" /><input placeholder="E-MAIL" /><textarea placeholder="YOUR MSG" rows={4} /><button>SUBMIT</button></form>
        <div><p className="mr-dim">BOOK</p>{TEAM.map(([n]) => <a key={n} href="#">{n.toUpperCase()}</a>)}</div>
        <p className="mr-legal">MOTION LIBRARY STUDY · A FICTIONAL STUDIO</p>
      </section>
    </div>
  );
}
