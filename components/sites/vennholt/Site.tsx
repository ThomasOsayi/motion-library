"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, CHAPTERS, FLAVORS, INGREDIENTS, POLAROIDS } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Crest({ className = "" }: { className?: string }) {
  return (
    <svg className={`vh-crest ${className}`} viewBox="0 0 40 46" aria-hidden>
      <path d="M8 12 L12 4 L16 10 L20 2 L24 10 L28 4 L32 12Z" />
      <path d="M6 14 H34 V30 C34 38 28 43 20 45 C12 43 6 38 6 30Z" />
      <path d="M13 22 L20 18 L27 22 V30 L20 34 L13 30Z" className="vh-crest-in" />
    </svg>
  );
}

function Bottle() {
  return (
    <svg className="vh-bottle" viewBox="0 0 120 400" aria-label="Vennholt bottle">
      <defs>
        <linearGradient id="vh-glass" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0.35" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.25" /><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="0.85" stopColor="#000" stopOpacity="0.3" /></linearGradient>
      </defs>
      <rect x="44" y="0" width="32" height="20" rx="3" className="vh-cap" />
      <path d="M46 20 H74 V80 C74 104 104 116 104 150 V378 C104 390 96 398 84 398 H36 C24 398 16 390 16 378 V150 C16 116 46 104 46 80Z" className="vh-liquid" />
      <path d="M46 20 H74 V60 H46Z" className="vh-neck" />
      <rect x="18" y="200" width="84" height="130" className="vh-lab" />
      <g transform="translate(60 236) scale(0.9)"><path d="M-12 -10 L-8 -18 L-4 -12 L0 -20 L4 -12 L8 -18 L12 -10Z M-14 -8 H14 V6 C14 12 8 16 0 18 C-8 16 -14 12 -14 6Z" className="vh-lab-crest" /></g>
      <text x="60" y="282" textAnchor="middle" className="vh-lab-t">VENNHOLT</text>
      <text x="60" y="298" textAnchor="middle" className="vh-lab-s vh-lab-flavor">KOLA</text>
      <path d="M18 312 C34 300 50 318 66 306 C80 296 92 310 102 304 V330 H18Z" className="vh-lab-sky" />
      <path d="M46 20 H74 V80 C74 104 104 116 104 150 V378 C104 390 96 398 84 398 H36 C24 398 16 390 16 378 V150 C16 116 46 104 46 80Z" fill="url(#vh-glass)" />
    </svg>
  );
}

function Birds({ className }: { className: string }) {
  return (
    <svg className={`vh-birds ${className}`} viewBox="0 0 120 50" aria-hidden>
      {[[10, 30, 1], [40, 14, 0.8], [62, 24, 0.9], [88, 10, 0.7]].map(([x, y, s], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 8 C6 0 10 2 14 8 C18 2 22 0 28 8 C22 5 18 6 14 12 C10 6 6 5 0 8Z" className="vh-bird" />
      ))}
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const [flavor, setFlavor] = useState(0);
  const [ingr, setIngr] = useState(0);

  useEffect(() => { const id = setInterval(() => setIngr((i) => (i + 1) % INGREDIENTS.length), 1400); return () => clearInterval(id); }, []);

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
      const bottle = R.querySelector<HTMLElement>(".vh-bottle-wrap")!;
      const setFl = (i: number) => {
        const f = FLAVORS[i];
        R.style.setProperty("--liquid", f.liquid); R.style.setProperty("--cap", f.cap);
        R.querySelector(".vh-lab-flavor")!.textContent = f.key.toUpperCase();
      };
      setFl(0);

      // the whole story is one scrubbed timeline across a tall track; the stage is sticky
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { trigger: ".vh-track", start: "top top", end: "bottom bottom", scrub: RM ? true : 1,
        onUpdate: (s) => {
          const t = s.progress * tl.duration();
          const ch = t < 1 ? 0 : t < 2 ? 1 : t < 3 ? 2 : t < 4 ? 3 : t < 9 ? 4 : t < 10.2 ? 5 : 6;
          setChapter(ch);
          if (t >= 4 && t < 9) { const fi = Math.min(4, Math.floor(t - 4)); setFlavor(fi); setFl(fi); } else if (t < 4) setFl(0);
          R.style.setProperty("--prog", String(s.progress));
        } } });

      // 0 to 1: hero lifts away, the city rises in red
      tl.to(".vh-hero-title", { yPercent: -120, opacity: 0, duration: 0.6 }, 0.2)
        .to(".vh-tags, .vh-seal", { opacity: 0, duration: 0.4 }, 0.2)
        .to(".vh-hex", { scale: 1.6, opacity: 0, duration: 0.8 }, 0.2)
        .to(bottle, { yPercent: 120, opacity: 0, duration: 0.7 }, 0.3)
        .fromTo(".vh-city", { yPercent: 100 }, { yPercent: 0, duration: 0.8 }, 0.35)
        .fromTo(".vh-b1", { x: -300, y: 60, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.8 }, 0.4)
        // 1 to 2: city drops, the brewery hill comes up with its line
        .to(".vh-city", { yPercent: 100, duration: 0.6 }, 1.3)
        .fromTo(".vh-village", { yPercent: 100 }, { yPercent: 0, duration: 0.8 }, 1.45)
        .fromTo(".vh-village-h", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 1.7)
        .to(".vh-b1", { x: 300, y: -80, duration: 1.2 }, 1.2)
        .to(".vh-smoke i", { y: -60, scale: 1.8, opacity: 0, duration: 0.8, stagger: 0.15 }, 1.8)
        // 2 to 3: into the recipe room
        .to(".vh-village, .vh-village-h", { opacity: 0, duration: 0.4 }, 2.55)
        .fromTo(".vh-recipe", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 2.6)
        .fromTo(".vh-outline path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "none" }, 2.8)
        .fromTo(".vh-recipe-h", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 2.8)
        .fromTo(".vh-claims li", { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.3 }, 3.2)
        // 4 to 9: five flavour panels, the real bottle returns
        .to(".vh-recipe", { opacity: 0, duration: 0.4 }, 3.7)
        .set(bottle, { yPercent: 0, xPercent: 0 }, 3.7)
        .fromTo(bottle, { opacity: 0, y: 200, rotate: 8, x: () => (innerWidth > 860 ? innerWidth * 0.14 : 0) }, { opacity: 1, y: () => (innerWidth > 860 ? 0 : -innerHeight * 0.2), rotate: 0, duration: 0.6, immediateRender: false }, 3.8);
      FLAVORS.forEach((_, i) => {
        const at = 4 + i;
        tl.fromTo(`.vh-panel-${i}`, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.5, ease: "power3.inOut" }, at - 0.25)
          .fromTo(`.vh-panel-${i} .vh-giant`, { xPercent: 30 }, { xPercent: -30, duration: 1.4, ease: "none" }, at - 0.25)
          .fromTo(`.vh-panel-${i} .vh-fl-txt`, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, at)
          .to(bottle, { rotate: i % 2 ? 4 : -4, duration: 0.5 }, at - 0.2);
      });
      // 9 to 10: the deposit loop, the bottle shrinks onto the circle and runs around it
      tl.to(".vh-panels", { opacity: 0, duration: 0.3 }, 8.95)
        .to(bottle, { opacity: 0, y: -120, scale: 0.6, duration: 0.35 }, 8.95)
        .fromTo(".vh-loop", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 9)
        .fromTo(".vh-ring", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "none" }, 9.1)
        .fromTo(".vh-loop-step", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, stagger: 0.15, duration: 0.25 }, 9.2)
        .to(".vh-orbit", { rotate: 360, duration: 1, ease: "none" }, 9.3)
        // 10 to 11: get ready
        .to(".vh-loop", { opacity: 0, duration: 0.3 }, 10.35)
        .fromTo(".vh-ready", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 10.4)
        .fromTo(".vh-ready-h span", { yPercent: 110 }, { yPercent: 0, stagger: 0.1, duration: 0.4, ease: "power4.out" }, 10.45)
        .fromTo(".vh-pol", { y: (i) => (i < 2 ? -300 : 300), rotate: (i) => [-30, 25, 20, -25][i], opacity: 0 }, { y: 0, rotate: (i) => [-8, 6, 5, -7][i], opacity: 1, stagger: 0.08, duration: 0.5, ease: "back.out(1.4)" }, 10.55)
        .to({}, { duration: 0.4 }, 11.1);

      if (RM) return;
      gsap.to(".vh-seal", { rotate: 360, repeat: -1, duration: 16, ease: "none" });
      gsap.to(".vh-bird", { y: -3, yoyo: true, repeat: -1, duration: 0.35, stagger: 0.1, ease: "sine.inOut" });
      gsap.from(".vh-about-col", { y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".vh-about", start: "top 75%" } });
      gsap.fromTo(".vh-foot-sky", { yPercent: 40 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".vh-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const jump = (i: number) => {
    const track = root.current!.querySelector<HTMLElement>(".vh-track")!;
    const ends = [0, 1.2, 2.2, 3.2, 4.2, 9.5, 10.8];
    const top = track.offsetTop + (track.offsetHeight - innerHeight) * (ends[i] / 11.5);
    window.scrollTo({ top, behavior: "smooth" });
  };
  const f = FLAVORS[flavor];

  return (
    <div className="vh" ref={root}>
      <header className="vh-head">
        <a href="#" className="vh-logo" onClick={(e) => e.preventDefault()}><Crest /><span><b>Vennholt</b>Kola</span></a>
        <a href="#about" className="vh-skip">Skip the story</a>
        <div className="vh-lang"><span>DA</span><span>DE</span><b>EN</b></div>
      </header>

      <div className="vh-track">
        <div className="vh-stage">
          {/* chapter 0 */}
          <svg className="vh-hex" viewBox="0 0 200 200" aria-hidden><path d="M100 10 L178 55 V145 L100 190 L22 145 V55Z" /><path d="M100 40 L152 70 V130 L100 160 L48 130 V70Z" /><path d="M60 20 L70 4 L80 16 L100 0 L120 16 L130 4 L140 20" /></svg>
          <h1 className="vh-hero-title"><span>Be local,</span> <b>Vennholt</b>Kola</h1>
          <p className="vh-tags">#natural &nbsp; #madehere &nbsp; #local</p>
          <Birds className="vh-b0" />
          <span className="vh-seal" aria-hidden><svg viewBox="0 0 100 100"><path id="vh-sealp" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" fill="none" /><text><textPath href="#vh-sealp">BREWED HERE · SINCE 1889 · SAMPLE ·</textPath></text><circle cx="50" cy="50" r="22" /></svg></span>

          {/* chapter 1: the city in red */}
          <svg className="vh-city" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden>
            <path d="M0 420 V300 C120 300 160 250 230 250 C300 250 330 300 380 300 H520 V230 L540 180 L560 230 V300 H640 V260 H700 V210 H720 V160 C730 150 750 150 760 160 V210 H780 V260 H840 V300 H960 V220 H990 V180 H1010 V140 H1030 V180 H1050 V220 H1110 V180 H1130 V140 H1150 V180 H1170 V220 H1230 V300 H1440 V420Z" />
            <path d="M380 330 C460 300 520 300 600 330 H380Z M600 330 C680 300 740 300 820 330Z" className="vh-bridge" />
            <path d="M300 240 V150 L292 130 C300 118 312 118 318 130 L310 150 V240Z M296 150 C280 120 285 100 300 95 C315 100 320 120 304 150Z" />
          </svg>
          <Birds className="vh-b1" />

          {/* chapter 2: the brewery on the hill */}
          <div className="vh-village">
            <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMax slice" aria-hidden>
              <path d="M0 500 V330 C200 300 400 340 720 320 C1000 300 1200 340 1440 310 V500Z" className="vh-hill2" />
              <path d="M0 500 V380 H1440 V500Z" />
              <path d="M560 380 V250 L660 200 L760 250 V380Z M760 380 V220 H800 V120 H830 V220 H880 V380Z" />
              <circle cx="660" cy="255" r="16" className="vh-win" />
              <rect x="590" y="300" width="22" height="40" className="vh-win" /><rect x="630" y="300" width="22" height="40" className="vh-win" /><rect x="700" y="300" width="22" height="40" className="vh-win" />
              <rect x="810" y="250" width="40" height="12" className="vh-win" /><rect x="810" y="280" width="40" height="12" className="vh-win" />
              <text x="660" y="290" textAnchor="middle" className="vh-year">1889</text>
              <path d="M300 380 V330 L310 300 L320 330 V380Z M330 380 V340 L340 315 L350 340 V380Z M1100 380 V340 L1112 300 L1124 340 V380Z" />
              <circle cx="380" cy="350" r="16" /><rect x="378" y="350" width="4" height="30" />
              <circle cx="1180" cy="352" r="14" /><rect x="1178" y="352" width="4" height="28" />
              <rect x="420" y="320" width="120" height="34" className="vh-sign" /><text x="480" y="343" textAnchor="middle" className="vh-sign-t">VENNHOLT</text><rect x="478" y="354" width="4" height="26" />
            </svg>
            <span className="vh-smoke" aria-hidden><i /><i /><i /></span>
          </div>
          <h2 className="vh-village-h">Up north in Vennholt,<br /><b>the brewery</b> has bottled soda <b>since 1889.</b><small>(sample history)</small></h2>

          {/* chapter 3: recipe */}
          <div className="vh-recipe">
            <h2 className="vh-recipe-h">What&apos;s in the bottle?<b>Only natural ingredients.</b></h2>
            <span className="vh-chip" key={ingr}>{INGREDIENTS[ingr]}</span>
            <svg className="vh-outline" viewBox="0 0 120 400" aria-hidden><path pathLength={1} d="M46 20 H74 V80 C74 104 104 116 104 150 V378 C104 390 96 398 84 398 H36 C24 398 16 390 16 378 V150 C16 116 46 104 46 80Z M18 200 H102 M18 330 H102 M44 2 H76 V20 H44Z" /></svg>
            <ul className="vh-claims"><li>No artificial colours</li><li>No artificial flavours</li><li>No preservatives</li><li>Less sugar, with stevia</li></ul>
          </div>

          {/* chapters 4 to 8: flavours */}
          <div className="vh-panels">
            {FLAVORS.map((x, i) => (
              <section key={x.key} className={`vh-panel vh-panel-${i}`} style={{ background: x.bg, color: x.ink, ["--stroke" as string]: x.ink }}>
                <span className="vh-giant">{x.key}</span>
                {i % 2 === 0 && <Birds className="vh-pb" />}
                <div className="vh-fl-txt">
                  <small>{i + 1} / 5 · One family, five characters {x.tag && <em>{x.tag}</em>}</small>
                  <h3><b>{x.line.split(" ")[0]}</b>{x.line.split(" ")[1]}</h3>
                  {x.sub && <h4>{x.sub}</h4>}
                  <p>&ldquo;{x.note}&rdquo;</p>
                  <small className="vh-sig">Tasting note, sample copy</small>
                  <a href="#" className="vh-shop" onClick={(e) => e.preventDefault()}>View in the webshop</a>
                </div>
              </section>
            ))}
          </div>

          {/* chapter 5: deposit loop */}
          <div className="vh-loop">
            <svg viewBox="0 0 400 400" className="vh-loop-svg" aria-hidden><circle cx="200" cy="200" r="150" className="vh-ring" pathLength={1} /></svg>
            <div className="vh-orbit"><span className="vh-mini"><Bottle /></span></div>
            <p className="vh-loop-c">A returnable bottle<br />never gets thrown away.<b>It comes back.</b></p>
            {[["01", "Filled in Vennholt"], ["02", "Delivered in a returnable crate"], ["03", "Enjoyed here"], ["04", "Returned, washed, reused"]].map(([n, t], i) => (
              <span key={n} className={`vh-loop-step vh-ls${i}`}><b>{n}</b>{t}</span>
            ))}
          </div>

          {/* chapter 6: get ready */}
          <div className="vh-ready">
            {POLAROIDS.map((p, i) => <figure key={p} className={`vh-pol vh-pol${i}`}><img src={U(p, 500)} alt="" /></figure>)}
            <h2 className="vh-ready-h"><span>Vennholt</span><span>Get ready!</span></h2>
            <button className="vh-again" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Watch the story again</button>
          </div>

          <div className="vh-bottle-wrap"><Bottle /></div>

          <nav className="vh-dots" aria-label="Chapters">{CHAPTERS.map((c, i) => <button key={c} className={i === chapter ? "is-on" : ""} onClick={() => jump(i)} aria-label={c} />)}</nav>
          <div className="vh-chap"><b>{String(chapter + 1).padStart(2, "0")}</b> / 07 &nbsp;{CHAPTERS[chapter]}{chapter === 4 && <> · {f.key}</>}</div>
          <i className="vh-progress" />
        </div>
      </div>

      <section className="vh-about" id="about">
        <small>About</small>
        <h2>Two local houses,<br /><b>one bottle.</b></h2>
        <div className="vh-about-grid">
          <div className="vh-about-col"><b className="vh-yr">1971</b><h3>The family grocer</h3><small>Harbour Street</small><p>A family company founded in 1971, now run by the second generation. It owns the brand and looks after the idea, the design, the marketing and the selling of the range. Sample history.</p></div>
          <div className="vh-about-col"><b className="vh-yr">1889</b><h3>Vennholt Brewery</h3><small>Vennholt</small><p>Run by the same family for five generations, it makes and bottles the sodas in town and handles delivery to shops and restaurants. Sample history.</p></div>
        </div>
        <ol className="vh-values">
          <li><b>01</b><h3>Local</h3><p>Made and bottled in town, sold within a day&apos;s drive.</p></li>
          <li><b>02</b><h3>Circular</h3><p>A range sold only in reusable crates and glass bottles, washed after each use.</p></li>
          <li><b>03</b><h3>Fair</h3><p>Fair pay along the way, built on trust between the two houses and every shop that sells it.</p></li>
        </ol>
      </section>

      <footer className="vh-foot">
        <p>Join us on</p>
        <div className="vh-social"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a></div>
        <svg className="vh-foot-sky" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <path d="M0 300 V200 C120 200 160 150 230 150 C300 150 330 200 380 200 H520 V130 L540 80 L560 130 V200 H640 V160 H700 V110 H720 V60 C730 50 750 50 760 60 V110 H780 V160 H840 V200 H960 V120 H990 V80 H1010 V40 H1030 V80 H1050 V120 H1110 V80 H1130 V40 H1150 V80 H1170 V120 H1230 V200 H1440 V300Z" />
        </svg>
        <div className="vh-foot-bar"><span>Vennholt Kola is a fictional brand. Design replica for study.</span><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">&uarr;</button></div>
      </footer>
    </div>
  );
}
