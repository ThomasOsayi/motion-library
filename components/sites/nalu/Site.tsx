"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const FLAVS = [
  { n: "Natural Pure", c: "#f3e6b3", f: "coconut", a: "#d9c79a" },
  { n: "Golden Pineapple", c: "#f1e7a8", f: "pineapple", a: "#e8b92e" },
  { n: "Ruby Watermelon", c: "#f4d8d8", f: "watermelon", a: "#e0566b" },
  { n: "Lychee Bloom", c: "#f6e6ea", f: "lychee", a: "#d98aa3" },
  { n: "Mango Sun", c: "#f8e3b0", f: "mango", a: "#f29b26" },
];
const BADGES = [
  { b: "500", s: "mg", p: "of potassium", c: "y", x: "62%", y: "8%" },
  { b: "100%", s: "", p: "natural hydration", c: "d", x: "80%", y: "40%" },
  { b: "0", s: "gm", p: "of sugar", c: "d", x: "16%", y: "70%" },
  { b: "45", s: "kcal", p: "per 200ml", c: "y", x: "22%", y: "12%" },
];

function Palm({ c = "#ffe386", cls = "" }: { c?: string; cls?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={`nl-palm ${cls}`} aria-hidden>
      <path d="M150 300c4-60 4-120-6-170" stroke="#463721" strokeWidth="10" fill="none" opacity=".0" />
      {[0, 50, 100, 150, 200, 250, 310].map((r, i) => (
        <path key={i} d="M150 130 C 190 110, 240 120, 285 160 C 240 140, 210 150, 175 150 C 205 165, 230 185, 245 215 C 210 185, 180 170, 150 150 Z" fill={c} transform={`rotate(${r} 150 140)`} />
      ))}
    </svg>
  );
}
function Coconut({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 440 440" className="nl-coco" aria-hidden>
      <defs>
        <radialGradient id="nlshell" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#a8643a" /><stop offset=".55" stopColor="#7a4022" /><stop offset="1" stopColor="#3d1d0e" /></radialGradient>
        <pattern id="nlfib" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 7h14M0 2h9M5 12h9" stroke="#2c140a" strokeWidth="1.2" opacity=".45" /></pattern>
        <radialGradient id="nlmeat" cx=".45" cy=".4" r=".7"><stop offset="0" stopColor="#ffffff" /><stop offset=".7" stopColor="#f1efe9" /><stop offset="1" stopColor="#cfcac0" /></radialGradient>
      </defs>
      <g className="nl-bot">
        <path d="M40 230 Q 220 252 400 230 Q 400 400 220 410 Q 40 400 40 230z" fill="url(#nlshell)" />
        <path d="M40 230 Q 220 252 400 230 Q 400 400 220 410 Q 40 400 40 230z" fill="url(#nlfib)" />
        <path d="M40 232 Q 220 200 400 232 Q 220 262 40 232z" fill="#2c140a" />
        <g className="nl-meat" style={{ opacity: 0 }}><ellipse cx="220" cy="238" rx="168" ry="44" fill="#3d1d0e" /><ellipse cx="220" cy="240" rx="150" ry="36" fill="url(#nlmeat)" /><path d="M120 236c30-14 60 10 90-4s50-10 80 4" stroke="#e2ded4" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
      </g>
      <g className="nl-top" style={{ transformOrigin: "380px 232px" }}>
        <path d="M40 232 Q 40 40 220 30 Q 400 40 400 232 L380 222 L360 238 L340 220 L318 240 L298 222 L276 240 L254 222 L232 242 L210 222 L188 240 L166 222 L144 240 L122 222 L100 238 L80 220 L60 238z" fill="url(#nlshell)" />
        <path d="M40 232 Q 40 40 220 30 Q 400 40 400 232 L380 222 L360 238 L340 220 L318 240 L298 222 L276 240 L254 222 L232 242 L210 222 L188 240 L166 222 L144 240 L122 222 L100 238 L80 220 L60 238z" fill="url(#nlfib)" />
        <ellipse cx="150" cy="110" rx="60" ry="26" fill="#fff" opacity=".08" transform="rotate(-24 150 110)" />
        <circle cx="300" cy="200" r="7" fill="#2c140a" opacity={open ? 0 : 0.6} />
      </g>
    </svg>
  );
}
function Can({ f }: { f: (typeof FLAVS)[number] }) {
  return (
    <svg viewBox="0 0 160 300" className="nl-can" aria-hidden>
      <defs><linearGradient id={`nlcan-${f.f}`} x1="0" x2="1"><stop offset="0" stopColor="#d9d6cf" /><stop offset=".25" stopColor="#ffffff" /><stop offset=".7" stopColor="#f2efe8" /><stop offset="1" stopColor="#c9c5bc" /></linearGradient></defs>
      <rect x="18" y="8" width="124" height="14" rx="6" fill="#bdb9b0" />
      <rect x="12" y="18" width="136" height="268" rx="20" fill={`url(#nlcan-${f.f})`} />
      <rect x="12" y="150" width="136" height="110" fill={f.c} opacity=".9" />
      <path d="M80 70v26M80 70c-10-8-22-6-28 2M80 70c10-8 22-6 28 2M80 70c-6-10-4-18 2-22M80 70c6-10 18-12 22-8" stroke="#463721" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <text x="80" y="122" textAnchor="middle" fill="#463721" fontSize="24" fontFamily="var(--nl-disp)" letterSpacing="4">NALU</text>
      <text x="80" y="140" textAnchor="middle" fill={f.a} fontSize="9" fontFamily="var(--nl-body)" letterSpacing="2">{f.f.toUpperCase()}</text>
      <circle cx="80" cy="205" r="34" fill={f.a} opacity=".85" />
      <circle cx="80" cy="205" r="20" fill="#fff" opacity=".5" />
      <text x="80" y="276" textAnchor="middle" fill="#463721" fontSize="7" fontFamily="var(--nl-body)">330 ml</text>
    </svg>
  );
}
const Oval = ({ t }: { t: string }) => (
  <a href="#" className="nl-oval"><svg viewBox="0 0 160 46" preserveAspectRatio="none" aria-hidden><path d="M8 26C6 10 60 4 96 5s58 8 56 20-50 18-84 17S10 40 8 26z" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg><span>{t}</span></a>
);
const Scallop = ({ c, flip = false }: { c: string; flip?: boolean }) => (
  <svg className={`nl-scal${flip ? " is-f" : ""}`} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden><path d={`M0 0H1440V40${Array.from({ length: 13 }, (_, i) => `A55 40 0 0 1 ${1440 - (i + 1) * 110.77} 40`).join("")}Z`} fill={c} /></svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [word, setWord] = useState(0);
  const [basket, setBasket] = useState("");
  const [box, setBox] = useState(0);

  useEffect(() => { const id = setInterval(() => setWord((w) => (w + 1) % 3), 1800); return () => clearInterval(id); }, []);
  useEffect(() => { if (!basket) return; const id = setTimeout(() => setBasket(""), 1800); return () => clearTimeout(id); }, [basket]);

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
    const tilt = (e: PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      gsap.to(".nl-hero .nl-coco", { rotate: -18 + x * 16, x: x * 30, y: y * 20, duration: 1, ease: "power3.out" });
    };
    if (FINE && !RM) addEventListener("pointermove", tilt);
    const ctx = gsap.context(() => {
      const num = R.querySelector<HTMLElement>(".nl-count b")!;
      const lbl = R.querySelector<HTMLElement>(".nl-count span")!;
      if (RM) return;
      gsap.from(".nl-hero h1 .nl-l", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "power4.out", delay: 0.2 });
      gsap.from(".nl-hero .nl-coco", { scale: 0.4, rotate: -90, opacity: 0, duration: 1.4, ease: "back.out(1.4)", delay: 0.3 });
      gsap.from(".nl-hero .nl-palm", { rotate: -30, scale: 0.6, opacity: 0, duration: 1.6, ease: "power3.out", delay: 0.4 });
      gsap.from(".nl-hero-r, .nl-bul", { opacity: 0, y: 20, duration: 1, stagger: 0.1, delay: 0.8 });
      gsap.to(".nl-hero .nl-palm", { rotate: 8, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" });

      // the coconut splits, shows its water, closes and turns into a can
      const st = gsap.timeline({ scrollTrigger: { trigger: ".nl-split", start: "top top", end: "bottom bottom", scrub: 0.6,
        onUpdate: (s) => {
          const p = s.progress;
          if (p < 0.62) { lbl.textContent = "Whole coconut"; num.textContent = String(Math.round(p / 0.62 * 100)).padStart(3, "0"); }
          else { lbl.textContent = "Canned"; num.textContent = String(Math.round((p - 0.62) / 0.38 * 100)).padStart(3, "0"); }
          R.querySelector<HTMLElement>(".nl-count i")!.style.transform = `scaleX(${p < 0.62 ? p / 0.62 : (p - 0.62) / 0.38})`;
        } } });
      st.fromTo(".nl-split .nl-coco", { rotate: -20, scale: 1 }, { rotate: 0, scale: 1.1, duration: 1 }, 0)
        .to(".nl-split .nl-top", { y: -200, rotate: -28, duration: 1.2, ease: "power2.inOut" }, 0.6)
        .fromTo(".nl-split .nl-meat", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.9)
        .to(".nl-split-t .nl-a", { xPercent: -120, opacity: 0, duration: 1 }, 1)
        .to(".nl-split-t .nl-b", { xPercent: 120, opacity: 0, duration: 1 }, 1)
        .to(".nl-split-p", { opacity: 0, duration: 0.5 }, 1)
        .fromTo(".nl-badge", { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.6, stagger: 0.3, ease: "back.out(2)" }, 1.6)
        .to(".nl-badge", { scale: 0, duration: 0.4, stagger: 0.1 }, 3.6)
        .to(".nl-split .nl-top", { y: 0, rotate: 0, duration: 0.8 }, 3.6)
        .to(".nl-split .nl-meat", { opacity: 0, duration: 0.5 }, 3.9)
        .to(".nl-split .nl-coco", { scale: 0.6, rotate: 30, opacity: 0, duration: 0.8 }, 4.3)
        .fromTo(".nl-split .nl-can-wrap", { scaleX: 0.1, scaleY: 0.6, opacity: 0, rotate: -20 }, { scaleX: 1, scaleY: 1, opacity: 1, rotate: 8, duration: 1, ease: "back.out(1.4)" }, 4.7)
        .fromTo(".nl-can-copy", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, 5.2)
        .to({}, { duration: 1.2 });

      gsap.from(".nl-keep .nl-l", { yPercent: 110, duration: 1, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: ".nl-keep", start: "top 70%" } });
      gsap.fromTo(".nl-keep-row", { xPercent: 10 }, { xPercent: -30, ease: "none", scrollTrigger: { trigger: ".nl-keep", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".nl-pure h2 .nl-w", { yPercent: 100, opacity: 0, duration: 0.8, stagger: 0.04, ease: "power3.out", scrollTrigger: { trigger: ".nl-pure", start: "top 65%" } });
      gsap.to(".nl-sun", { rotate: 360, duration: 20, ease: "none", repeat: -1 });
      gsap.from(".nl-flav", { y: 100, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".nl-flavs", start: "top 80%" } });
      gsap.utils.toArray<HTMLElement>(".nl-photo").forEach((el, i) => {
        gsap.from(el, { y: 200, rotate: (i - 1) * 20, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".nl-best", start: "top 60%" }, delay: i * 0.1 });
      });
      gsap.from(".nl-best h2 .nl-l", { yPercent: 110, duration: 1, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: ".nl-best", start: "top 70%" } });
      gsap.to(".nl-rev-row", { xPercent: -50, duration: 45, ease: "none", repeat: -1 });
      gsap.from(".nl-boxes > *", { y: 120, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".nl-boxes", start: "top 80%" } });
      gsap.from(".nl-foot-word span", { yPercent: 120, duration: 1, stagger: 0.07, ease: "back.out(1.6)", scrollTrigger: { trigger: ".nl-foot", start: "top 70%" } });
      gsap.from(".nl-foot .nl-palm", { y: 200, rotate: (i) => (i ? 30 : -30), duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".nl-foot", start: "top 70%" } });
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => gsap.to(el, { y: -16, rotate: i % 2 ? 6 : -6, duration: 2.6 + i * 0.3, yoyo: true, repeat: -1, ease: "sine.inOut" }));
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); removeEventListener("pointermove", tilt); };
  }, []);

  const W = ({ t }: { t: string }) => <>{t.split(" ").map((w, i) => <span key={i}><span className="nl-w">{w}</span>{" "}</span>)}</>;

  return (
    <div className="nl" ref={root}>
      <header className="nl-head">
        <a href="#" className="nl-logo" aria-label="Nalu"><Palm c="#463721" /></a>
        <div className="nl-hr"><span className="nl-bag">◫</span><button className="nl-menu-btn" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button></div>
      </header>
      <div className={`nl-menu${menu ? " is-open" : ""}`}>
        <nav>{["Home", "Our Story", "Flavours", "Benefits", "Contact"].map((n) => <a key={n} href="#" onClick={() => setMenu(false)}>{n}</a>)}</nav>
        <p>nalu coconut co. · cold pressed, never concentrated</p>
      </div>

      <section className="nl-hero">
        <h1><span className="nl-lm"><span className="nl-l">Paradise in</span></span><span className="nl-lm"><span className="nl-l">every sip.</span></span></h1>
        <Palm cls="p-hero" />
        <Coconut />
        <div className="nl-bul"><svg viewBox="0 0 60 60" className="nl-arrow" aria-hidden><path d="M50 5C30 6 12 20 14 48M6 40l8 10 9-9" fill="none" stroke="#463721" strokeWidth="2" strokeLinecap="round" /></svg><ul><li>Rich in electrolytes</li><li>No added sugar</li></ul></div>
        <div className="nl-hero-r"><p>Quench your thirst with pure coconut water, packed with natural electrolytes and zero added sugar, for a cool sip every time.</p><Oval t="Discover flavours" /></div>
      </section>

      <section className="nl-split">
        <div className="nl-split-stage">
          <div className="nl-split-t"><h2 className="nl-a">The real</h2><h2 className="nl-b">Source of<br />every sip.</h2></div>
          <p className="nl-split-p">For centuries, coconuts have carried their own perfectly balanced source of refreshment.</p>
          <div className="nl-split-c"><Coconut open /><div className="nl-can-wrap"><Can f={FLAVS[0]} /></div></div>
          {BADGES.map((b) => <div key={b.p} className={`nl-badge is-${b.c}`} style={{ left: b.x, top: b.y }}><b>{b.b}<small>{b.s}</small></b><span>{b.p}</span></div>)}
          <div className="nl-can-copy"><p className="l">One green coconut, opened and pressed within a day of harvest. 100% raw, with 500mg of potassium.</p><div className="r"><p>Five flavours, each one pressed with real fruit. Mango, lychee, pineapple and two more worth meeting.</p><Oval t="Explore flavours" /></div></div>
          <div className="nl-count"><span>Whole coconut</span><b>000</b><i /></div>
        </div>
      </section>

      <section className="nl-keep">
        <h2><span className="nl-lm"><span className="nl-l">Keep</span></span><span className="nl-lm"><span className="nl-l">sipping..</span></span></h2>
        <div className="nl-keep-row">{[...FLAVS, ...FLAVS].map((f, i) => <div key={i} className="nl-keep-can" style={{ rotate: `${(i % 3 - 1) * 8}deg` }}><Can f={f} /></div>)}</div>
      </section>

      <section className="nl-pure">
        <Scallop c="#463721" flip />
        <svg className="nl-doodle d1" viewBox="0 0 120 120" aria-hidden><path d="M20 60l30-40 50 20-10 60-50 10z M50 20l-10 80 M30 50l60 10" fill="none" stroke="#ece2b1" strokeWidth="2" opacity=".5" /></svg>
        <h2><W t="Pure coconut water." /><br /><W t="Naturally hydrating," /><br /><W t="refreshingly" /><span className="nl-rot">{["pure", "fresh", "clean"].map((w, i) => <em key={w} className={i === word ? "is-on" : ""}>{w}</em>)}</span><W t=", from" /><br /><W t="nature's source." /></h2>
        <p className="nl-love">that&rsquo;s why people love to drink it!</p>
        <div className="nl-flav-head"><h2>Explore all</h2><svg className="nl-sun" viewBox="0 0 100 100" aria-hidden>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M50 50L50 4" stroke="#ece2b1" strokeWidth="2" transform={`rotate(${i * 22.5} 50 50)`} />)}<circle cx="50" cy="50" r="18" fill="#463721" stroke="#ece2b1" strokeWidth="2" /></svg><h2>flavours</h2></div>
        <div className="nl-flavs">
          {FLAVS.slice(0, 3).map((f) => (
            <article key={f.n} className="nl-flav"><div className="nl-flav-img" style={{ background: f.c }}><Can f={f} /></div><div className="nl-flav-b"><span>{f.n}</span><button aria-label={`Add ${f.n}`} onClick={() => setBasket(f.n)}>+</button></div></article>
          ))}
        </div>
        <div className={`nl-toast${basket ? " is-on" : ""}`}>Added to basket · {basket}</div>
      </section>

      <section className="nl-best">
        <Scallop c="#463721" />
        <h2><span className="nl-lm"><span className="nl-l">You deserve the best</span></span><span className="nl-lm"><span className="nl-l">for your health.</span></span></h2>
        <div className="nl-best-l"><p>We want to make healthy, simple nutrition easy to reach, so you can feel better, perform better and enjoy life every single day.</p><Oval t="Get your drink" /></div>
        <figure className="nl-photo ph1"><img src={U("1771945484043-3a17fbf57a4b")} alt="" /></figure>
        <figure className="nl-photo ph2"><img src={U("1637576306143-0262e56c5231")} alt="" /></figure>
        <figure className="nl-photo ph3"><img src={U("1778090970328-3908def01b6e")} alt="" /></figure>
      </section>

      <section className="nl-rev">
        <div className="nl-rev-h"><h2>Sippers say!</h2><div><button aria-label="Previous">←</button><button aria-label="Next">→</button></div></div>
        <div className="nl-rev-band"><div className="nl-rev-row">{[0, 1].map((k) => <div key={k} aria-hidden={k === 1}>{Array.from({ length: 6 }, (_, i) => <article key={i}><i /><i /><h3>Sample review {i + 1}</h3><p>@placeholder</p></article>)}</div>)}</div></div>
      </section>

      <section className="nl-boxes">
        <div className="nl-box y"><i /><i /><small>Straight from the shell</small><h2>The box of<br />health.</h2></div>
        <div className="nl-box b"><i /><i /><small>Natural pure coco water</small><div className="nl-box-can"><Can f={FLAVS[box]} /></div><button className="l" aria-label="Previous" onClick={() => setBox((box + FLAVS.length - 1) % FLAVS.length)}>←</button><button className="r" aria-label="Next" onClick={() => setBox((box + 1) % FLAVS.length)}>→</button><span>{FLAVS[box].n}</span></div>
      </section>

      <footer className="nl-foot">
        <Scallop c="#463721" flip />
        <Palm cls="pf1" /><Palm cls="pf2" />
        <span className="nl-fruit f1" data-float>●</span><span className="nl-fruit f2" data-float>●</span>
        <h2 className="nl-foot-word" aria-label="Nalu">{"NALU".split("").map((c, i) => <span key={i}>{c}</span>)}</h2>
        <div className="nl-foot-pill"><span>© 2026 Nalu, a fictional brand</span><span>Motion Library study</span><span>Made under the sun</span></div>
      </footer>
    </div>
  );
}
