"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, RIBBON_A, RIBBON_B, DICT_IMG, DICT_IMG2, BAR, LAYERS, PLATES } from "./content";

gsap.registerPlugin(ScrollTrigger);

const STRIPES = ["#b5123a", "#ec3f1c", "#f7882a", "#fbb81c", "#2b9da1"];

function Pincho() {
  return (
    <svg className="pc-pincho" viewBox="0 0 600 520" aria-hidden>
      <g className="pc-board"><path d="M40 430 L520 400 L580 470 L90 500 Z" fill="#2a2d31" /><path d="M90 500 L580 470 L580 480 L90 510 Z" fill="#17191b" /></g>
      <g className="pc-l pc-l0">
        <ellipse cx="305" cy="425" rx="150" ry="26" fill="#9a5a22" />
        <rect x="155" y="360" width="300" height="66" fill="#c98a3c" />
        <ellipse cx="305" cy="360" rx="150" ry="26" fill="#e7b066" />
        <path d="M170 388c30 8 60 4 90 10s70 2 110-4 60 4 70 0" stroke="#a96a2a" strokeWidth="4" fill="none" opacity="0.6" />
      </g>
      <g className="pc-l pc-l1">
        <path d="M150 352c10-30 70-40 155-40s150 10 152 38c2 14-10 16-10 34 0 10-10 12-12 0-2-12-14-10-16 2-4 26-16 26-18 4-2-14-18-14-22 0-6 18-20 16-22-2-2-10-30-8-60-8s-60 0-66 8c-6 20-20 20-22 0-2-12-16-12-18 2-4 20-18 18-18-4 0-12-26-30-23-74z" fill="#f6c94c" />
        <path d="M200 330c40-12 160-14 210-2" stroke="#fde59a" strokeWidth="8" strokeLinecap="round" fill="none" />
        {[[230, 330], [290, 326], [350, 334], [260, 342], [380, 344]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#2b2b2b" />)}
      </g>
      <g className="pc-l pc-l2">
        <ellipse cx="310" cy="300" rx="62" ry="22" fill="#4c7a2b" transform="rotate(-12 310 300)" />
        <ellipse cx="304" cy="294" rx="46" ry="10" fill="#79a843" transform="rotate(-12 304 294)" />
        {[[285, 300], [305, 292], [328, 290]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill="#d9eab0" />)}
      </g>
      <g className="pc-l pc-l3">
        <ellipse cx="312" cy="250" rx="28" ry="34" fill="#f4efe6" />
        <path d="M300 222c-6 14-6 40 2 58" stroke="#d8cfc0" strokeWidth="3" fill="none" />
        <ellipse cx="302" cy="236" rx="7" ry="10" fill="#fff" />
      </g>
      <g className="pc-l pc-l4">
        <path d="M312 420 L312 140" stroke="#d6b27a" strokeWidth="7" strokeLinecap="round" />
        <path d="M312 140c-30-20-40-60-8-70s34 34 8 52" stroke="#d6b27a" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Cazuela() {
  return (
    <svg className="pc-cazuela" viewBox="0 0 600 420" aria-hidden>
      <ellipse cx="300" cy="250" rx="250" ry="70" fill="#1c1c1e" />
      <path d="M50 250c0 70 100 120 250 120s250-50 250-120" fill="#121214" />
      <rect x="20" y="236" width="70" height="22" rx="11" fill="#1c1c1e" /><rect x="510" y="236" width="70" height="22" rx="11" fill="#1c1c1e" />
      <ellipse cx="300" cy="246" rx="222" ry="56" fill="#f2c25a" />
      {[[210, 240], [270, 226], [340, 250], [390, 232], [250, 262], [330, 222]].map(([x, y], i) => <rect key={i} x={x} y={y} width="34" height="24" rx="6" fill="#e9a648" transform={`rotate(${i * 23} ${x + 17} ${y + 12})`} />)}
      <ellipse cx="300" cy="236" rx="20" ry="24" fill="#f4efe6" />
      <path d="M270 236 L210 90 M330 236 L390 90" stroke="#d6b27a" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [layer, setLayer] = useState(-1);
  const [loaded, setLoaded] = useState(false);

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
    const ctx = gsap.context(() => {
      // intro: stripes slide away in alternating directions, the logo stamps in
      const intro = gsap.timeline({ onComplete: () => setLoaded(true) });
      if (RM) { intro.set(".pc-intro", { autoAlpha: 0 }); }
      else {
        intro.from(".pc-intro-logo", { scale: 2.4, rotate: -24, opacity: 0, duration: 0.8, ease: "back.out(1.8)", delay: 0.2 })
          .to(".pc-intro-logo", { scale: 0.9, duration: 0.3, ease: "power2.in" }, "+=0.5")
          .to(".pc-intro-logo", { opacity: 0, duration: 0.2 })
          .to(".pc-stripe", { yPercent: (i) => (i % 2 ? 100 : -100), duration: 0.9, stagger: 0.06, ease: "power3.inOut" }, "-=0.1")
          .set(".pc-intro", { autoAlpha: 0 });
      }

      // pincho: one layer drops per step, list and bar follow; then the cazuela slides in
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".pc-build", start: "top top", end: RM ? "+=1" : "+=420%", pin: true, scrub: 0.6,
        onUpdate: (s) => setLayer(Math.min(LAYERS.length - 1, Math.floor(s.progress * 1.6 * LAYERS.length) - 0)) } });
      LAYERS.forEach((_, i) => tl.fromTo(`.pc-l${i}`, { y: -520, opacity: 0 }, { y: 0, opacity: 1, ease: "bounce.out", duration: 1 }, i * 1.1));
      tl.fromTo(".pc-stamp-1", { scale: 2.2, rotate: -20, opacity: 0 }, { scale: 1, rotate: -6, opacity: 1, ease: "back.out(2)", duration: 0.6 }, 5.6)
        .to(".pc-stage-1", { xPercent: -120, opacity: 0, duration: 1.2, ease: "power2.in" }, 7.2)
        .to(".pc-list", { opacity: 0, x: -40, duration: 0.6 }, 7.2)
        .fromTo(".pc-stage-2", { xPercent: 120, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, 7.8)
        .fromTo(".pc-stamp-2", { scale: 2.2, rotate: 20, opacity: 0 }, { scale: 1, rotate: -4, opacity: 1, ease: "back.out(2)", duration: 0.6 }, 8.8)
        .fromTo(".pc-bar i", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 9.6 }, 0);
      if (RM) return;

      // ribbons slide opposite ways, faster than the page
      gsap.fromTo(".pc-rib-a .pc-rib-in", { xPercent: 0 }, { xPercent: -40, ease: "none", scrollTrigger: { trigger: ".pc-ribbons", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".pc-rib-b .pc-rib-in", { xPercent: -40 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".pc-ribbons", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".pc-dict-card", { rotate: 6, y: 120, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".pc-dict", start: "top 75%" } });
      gsap.from(".pc-dict-photo", { rotate: -20, x: -120, opacity: 0, duration: 1.2, ease: "back.out(1.4)", scrollTrigger: { trigger: ".pc-dict", start: "top 70%" } });
      gsap.fromTo(".pc-script path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", scrollTrigger: { trigger: ".pc-script", start: "top 85%" } });

      // plates: pinned sideways run of tilted cards over a slow giant word
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px)", () => {
        const track = R.querySelector<HTMLElement>(".pc-track")!;
        const dist = () => track.scrollWidth - innerWidth + 80;
        const t = gsap.timeline({ scrollTrigger: { trigger: ".pc-plates", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
        t.to(track, { x: () => -dist(), ease: "none" }, 0).to(".pc-giant", { xPercent: -25, ease: "none" }, 0);
      });
      gsap.utils.toArray<HTMLElement>(".pc-card").forEach((el, i) => {
        el.addEventListener("pointerenter", () => gsap.to(el, { rotate: 0, scale: 1.05, duration: 0.4, ease: "back.out(2)" }));
        el.addEventListener("pointerleave", () => gsap.to(el, { rotate: i % 2 ? 4 : -4, scale: 1, duration: 0.5, ease: "power3.out" }));
      });
      gsap.from(".pc-cta", { scale: 0, rotate: -90, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".pc-cta", start: "top 95%" } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const rib = (items: string[], icon: string) => Array.from({ length: 4 }).flatMap((_, k) => items.map((w, i) => <span key={`${k}${i}`}>{w}<em>{icon}</em></span>));

  return (
    <div className={`pc ${loaded ? "is-loaded" : ""}`} ref={root}>
      <div className="pc-intro" aria-hidden>
        {STRIPES.map((c) => <i key={c} className="pc-stripe" style={{ background: c }} />)}
        <b className="pc-intro-logo">PÍCARO</b>
        <small>¡Vaaamos!</small>
      </div>

      <header className="pc-head">
        <a href="#" className="pc-badge"><b>PÍCARO</b><small>tapas y más</small></a>
        <span className="pc-open"><i />¡Abierto! Until 22:30</span>
        <a href="#" className="pc-find">Find the bar ↗</a>
      </header>

      <section className="pc-hero">
        <h1><span>Small plates,</span><span>long nights.</span></h1>
        <p>A tapas bar for one drink that turns into four. Sample copy for a fictional bar.</p>
      </section>

      <section className="pc-ribbons" aria-hidden>
        <div className="pc-rib pc-rib-a"><div className="pc-rib-in">{rib(RIBBON_A, "◉")}</div></div>
        <div className="pc-rib pc-rib-b"><div className="pc-rib-in">{rib(RIBBON_B, "✱")}</div></div>
      </section>

      <section className="pc-dict">
        <img className="pc-dict-photo" src={U(DICT_IMG, 700)} alt="Pintxos on a plate with toothpicks" />
        <div className="pc-dict-card">
          <h2>PÍCARO</h2>
          <p className="pc-pron">[pí·ca·ro] noun, masculine · <em>almost Spanish</em></p>
          <p>A small place where you come for “just one drink”, then order a tapa, then a second, then something to share, and end up staying much longer than planned. Known for sudden hunger, a lot of “go on then, one more” and evenings that rarely end on time.</p>
          <p className="pc-syn"><b>Synonyms:</b> <span>tasty trap</span>, <span>friends’ table</span>, <span>sudden appetite</span></p>
          <svg className="pc-script" viewBox="0 0 320 120" aria-hidden>
            <path pathLength={1} d="M10 60c20-30 30-30 26 0s16 20 30-8c8-16 20-12 16 6s14 18 28-4 26-14 20 8 18 14 30-6M150 70c10-20 26-20 22 2s16 10 26-6M210 60c6 10 10 24 2 40M230 50c12-10 30 0 16 20s10 20 30-6M20 100c60-10 140-6 260-12" />
          </svg>
        </div>
        <img className="pc-dict-photo2" src={U(DICT_IMG2, 600)} alt="" />
      </section>

      <svg className="pc-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
        <path d="M0 30 Q 30 0 60 30 T 120 30 T 180 30 T 240 30 T 300 30 T 360 30 T 420 30 T 480 30 T 540 30 T 600 30 T 660 30 T 720 30 T 780 30 T 840 30 T 900 30 T 960 30 T 1020 30 T 1080 30 T 1140 30 T 1200 30 T 1260 30 T 1320 30 T 1380 30 T 1440 30 V60 H0Z" />
      </svg>

      <section className="pc-build">
        <small className="pc-kick">Pinchos · Cazuelas</small>
        <h2>One pincho,<br />done right.</h2>
        <ol className="pc-list">
          {LAYERS.map((l, i) => (
            <li key={l.t} className={i === layer ? "is-on" : i < layer ? "is-done" : ""}><small>{String(i + 1).padStart(2, "0")}</small><b>{l.t}</b><span>{l.s}</span></li>
          ))}
        </ol>
        <div className="pc-stage pc-stage-1"><Pincho /><b className="pc-stamp pc-stamp-1">El Clásico</b><p className="pc-stamp-txt">On its bread, pinned on its pick. One or two bites.</p></div>
        <div className="pc-stage pc-stage-2"><small className="pc-kick pc-kick-r">Same idea, another way</small><b className="pc-stamp pc-stamp-2">La Cazuela</b><p className="pc-stamp-txt">On potatoes, served in its little pot.</p><Cazuela /></div>
        <div className="pc-bar"><i /></div>
      </section>

      <section className="pc-plates">
        <div className="pc-plates-h">
          <small className="pc-kick">The house menu</small>
          <h2>Mucho<br />delicioso.</h2>
        </div>
        <div className="pc-giant" aria-hidden>MUCHO DELICIOSO</div>
        <div className="pc-track">
          {PLATES.map((p, i) => (
            <article key={p.n} className="pc-card" style={{ transform: `rotate(${i % 2 ? 4 : -4}deg)`, marginTop: `${[40, 0, 60, 10, 50, 0, 30, 20][i]}px` }}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              <img src={U(p.img, 600)} alt="" />
              <b>{p.n}</b>
            </article>
          ))}
          <a href="#" className="pc-cta"><b>¡Ven a probar!</b><small>Come and taste</small></a>
        </div>
      </section>

      <footer className="pc-foot">
        <img src={U(BAR, 1800)} alt="A busy tapas bar with warm lights" />
        <div className="pc-foot-in">
          <b className="pc-foot-logo">PÍCARO</b>
          <div className="pc-foot-cols">
            <div><small>Hours</small><span>Tue to Sat, 17:00 to 22:30</span><span>Sample hours</span></div>
            <div><small>Find us</small><span>1 Example Street</span><span>Somewhere nice</span></div>
            <div><small>Say hola</small><a href="#">hola@picaro.example</a></div>
          </div>
          <p>Pícaro is a fictional bar. Design replica for study, photos from Unsplash, pincho drawn in SVG.</p>
        </div>
      </footer>
    </div>
  );
}
