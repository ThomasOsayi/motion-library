"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, GALLERY, CONCIERGE, PREMIUM, NETWORK, PLACES, AMOUNTS, FAQ } from "./content";
import { DOTS } from "./dots";
import type { Pose } from "./card";

gsap.registerPlugin(ScrollTrigger);

function Logo() {
  return (
    <svg className="qy-logo-m" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="10.5" /><path d="M6 16l4-7 2.5 3.5L14 10l4 6" />
    </svg>
  );
}

// dotted globe on a 2D canvas: orthographic projection of land points, spun by scroll
function drawGlobe(cv: HTMLCanvasElement, rot: number, tilt: number) {
  const dpr = Math.min(devicePixelRatio, 2);
  const w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== w * dpr) { cv.width = w * dpr; cv.height = h * dpr; }
  const g = cv.getContext("2d")!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  const R = Math.min(w * 0.46, h * 0.9), cx = w / 2, cy = h * 0.98;
  const grad = g.createRadialGradient(cx - R * 0.3, cy - R * 0.5, R * 0.1, cx, cy, R);
  grad.addColorStop(0, "#1b2a44"); grad.addColorStop(0.7, "#0b1220"); grad.addColorStop(1, "#05070c");
  g.fillStyle = grad; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(140,180,255,0.35)"; g.lineWidth = 1.2; g.stroke();
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  for (let i = 0; i < DOTS.length; i++) {
    const lon = (DOTS[i][0] * Math.PI) / 180 + rot, lat = (DOTS[i][1] * Math.PI) / 180;
    const x = Math.cos(lat) * Math.sin(lon), y0 = Math.sin(lat), z0 = Math.cos(lat) * Math.cos(lon);
    const y = y0 * ct - z0 * st, z = y0 * st + z0 * ct;
    if (z <= 0) continue;
    const a = 0.25 + z * 0.75;
    const warm = (i * 7919) % 13 === 0;
    g.fillStyle = warm ? `rgba(255,214,150,${a})` : `rgba(190,210,235,${a * 0.8})`;
    const r = warm ? 1.7 : 1.1;
    g.fillRect(cx + x * R - r / 2, cy - y * R - r / 2, r, r);
  }
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const cardCv = useRef<HTMLCanvasElement>(null);
  const globe = useRef<HTMLCanvasElement>(null);
  const [place, setPlace] = useState(0);
  const [faq, setFaq] = useState(0);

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

    let card: { pose: Pose; dispose: () => void } | null = null;
    let dead = false;
    const pose: Pose = { rx: -1.2, ry: 0, rz: 0, y: -0.55, s: 1 };
    import("./card").then(({ mountCard }) => { if (dead) return; card = mountCard(cardCv.current!); Object.assign(card.pose, pose); });
    const sync = () => { if (card) Object.assign(card.pose, pose); };

    const gs = { rot: -0.3 };
    const paint = () => drawGlobe(globe.current!, gs.rot, 0.35);
    paint();
    addEventListener("resize", paint);

    const ctx = gsap.context(() => {
      // hero: the card lifts off the plinth, turns over, stands up; photos fly past in depth
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".qy-hero", start: "top top", end: RM ? "+=1" : "+=260%", pin: true, scrub: 1 } });
      tl.to(pose, { rx: -0.25, y: 0.3, s: 1.08, duration: 1, onUpdate: sync }, 0)
        .to(".qy-hero-h", { opacity: 0, y: -60, duration: 0.6 }, 0)
        .to(".qy-plinth", { yPercent: 60, opacity: 0, duration: 0.8 }, 0.1)
        .to(pose, { ry: Math.PI, rz: -Math.PI / 2, duration: 1.2, onUpdate: sync }, 1)
        .to(pose, { ry: Math.PI * 2, rx: -0.12, y: 0.35, s: 1.12, duration: 1, onUpdate: sync }, 2.2)
        .fromTo(".qy-tile", { z: (i) => -2200 - (i % 4) * 300, opacity: 0 }, { z: (i) => 500 - (i % 4) * 120, opacity: 1, duration: 2.6, stagger: 0.05 }, 0.5)
        .to(".qy-hero-cta", { opacity: 0, duration: 0.3 }, 2.5)
        .fromTo(".qy-hero-end", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }, 2.7);
      if (RM) return;

      gsap.from(".qy-hero-h span", { yPercent: 100, opacity: 0, stagger: 0.1, duration: 1.3, ease: "power4.out", delay: 0.2 });

      // globe spins with scroll, booking chips pop in
      gsap.to(gs, { rot: 1.6, ease: "none", onUpdate: paint, scrollTrigger: { trigger: ".qy-earth", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".qy-chip", { scale: 0.6, opacity: 0, stagger: 0.25, duration: 0.7, ease: "back.out(2)", scrollTrigger: { trigger: ".qy-earth", start: "top 40%" } });
      gsap.from(".qy-earth h2 span", { yPercent: 100, opacity: 0, stagger: 0.1, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".qy-earth", start: "top 70%" } });

      // amounts run up one column and down the other
      gsap.fromTo(".qy-col-a", { yPercent: 0 }, { yPercent: -50, ease: "none", scrollTrigger: { trigger: ".qy-fx", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".qy-col-b", { yPercent: -50 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".qy-fx", start: "top bottom", end: "bottom top", scrub: true } });

      gsap.timeline({ scrollTrigger: { trigger: ".qy-conc", start: "top top", end: "+=120%", pin: true, scrub: 1 } })
        .fromTo(".qy-conc-img", { clipPath: "inset(18% 22% 18% 22%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 1 }, 0)
        .fromTo(".qy-conc img", { scale: 1.3 }, { scale: 1, duration: 1 }, 0)
        .from(".qy-conc h2 span", { yPercent: 100, opacity: 0, stagger: 0.12, duration: 0.5 }, 0.4);
      gsap.fromTo(".qy-prem img", { scale: 1.25, yPercent: -8 }, { scale: 1, yPercent: 8, ease: "none", scrollTrigger: { trigger: ".qy-prem", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".qy-prem-mark", { rotate: -40, opacity: 0 }, { rotate: 0, opacity: 0.4, ease: "none", scrollTrigger: { trigger: ".qy-prem", start: "top 80%", end: "center center", scrub: true } });
      gsap.from(".qy-row", { y: 30, opacity: 0, stagger: 0.07, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".qy-rows", start: "top 80%" } });
      gsap.fromTo(".qy-net img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".qy-net", start: "top bottom", end: "bottom top", scrub: true } });
    }, R);
    return () => { dead = true; ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); card?.dispose(); removeEventListener("resize", paint); };
  }, []);

  const col = (k: string) => Array.from({ length: 2 }).flatMap((_, j) => AMOUNTS.map((a, i) => <span key={`${k}${j}${i}`}>{a}</span>));

  return (
    <div className="qy" ref={root}>
      <header className="qy-head">
        <a href="#" className="qy-logo"><Logo /><span>Quarry</span></a>
        <nav><a href="#">Membership</a><a href="#">Partners</a></nav>
        <a href="#" className="qy-pill">Apply for access</a>
      </header>

      <section className="qy-hero">
        <div className="qy-stage" aria-hidden>
          {GALLERY.map((g, i) => (
            <div key={g} className="qy-tile" style={{ left: `${[8, 72, 20, 84, 4, 60, 36, 90, 14, 76, 46, 28][i]}%`, top: `${[12, 18, 64, 58, 40, 76, 8, 34, 82, 4, 88, 30][i]}%` }}>
              <img src={U(g, 500)} alt="" />
            </div>
          ))}
        </div>
        <div className="qy-plinth" aria-hidden><i /></div>
        <canvas ref={cardCv} className="qy-card" />
        <h1 className="qy-hero-h"><span>Built for</span><span>quiet wealth</span></h1>
        <div className="qy-hero-end">
          <h2>The card is only<br />the beginning</h2>
          <a href="#" className="qy-pill qy-pill-l">Apply for access</a>
        </div>
        <a href="#" className="qy-pill qy-pill-l qy-hero-cta">Apply for access</a>
      </section>

      <section className="qy-earth">
        <h2><span>Infrastructure</span><span>for how you move</span></h2>
        <p>At home, abroad and everywhere in between, Quarry is a quieter way to move. A fictional product, built for study.</p>
        <a href="#" className="qy-pill qy-pill-l">Apply for access</a>
        <div className="qy-globe-wrap">
          <canvas ref={globe} className="qy-globe" />
          <span className="qy-chip qy-c1"><i />Transfer settled</span>
          <span className="qy-chip qy-c2"><i />Flight booked</span>
          <span className="qy-chip qy-c3"><i />Hotel confirmed</span>
        </div>
      </section>

      <section className="qy-fx">
        <div className="qy-col qy-col-a" aria-hidden>{col("a")}</div>
        <div className="qy-col qy-col-b" aria-hidden>{col("b")}</div>
        <h2>Spend globally.<br />One rate, shown upfront.</h2>
        <small>Example amounts only.</small>
      </section>

      <section className="qy-conc">
        <div className="qy-conc-img"><img src={U(CONCIERGE, 2000)} alt="A dark room with a sofa and a window" /></div>
        <h2><span>Around the clock</span><span>concierge.</span><span>Anything.</span><span>Any hour.</span></h2>
        <ul className="qy-conc-list"><li>Global support</li><li>Private inventory</li><li>Real people</li></ul>
      </section>

      <section className="qy-prem">
        <img src={U(PREMIUM, 2000)} alt="A chair in a dark room" />
        <svg className="qy-prem-mark" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="10.5" /><path d="M6 16l4-7 2.5 3.5L14 10l4 6" /></svg>
        <small>Premium card</small>
      </section>

      <section className="qy-made">
        <div className="qy-made-h"><h2>Made for the places<br />you already move through.</h2><small>{String(PLACES.length).padStart(2, "0")}</small></div>
        <div className="qy-made-body">
          <ul className="qy-rows">
            {PLACES.map((p, i) => (
              <li key={p.t} className={`qy-row ${i === place ? "is-on" : ""}`} onPointerEnter={() => setPlace(i)} onClick={() => setPlace(i)}>
                <small>{String(i + 1).padStart(2, "0")}</small><h3>{p.t}</h3><p>{p.d}</p>
              </li>
            ))}
          </ul>
          <div className="qy-made-img">{PLACES.map((p, i) => <img key={p.t} className={i === place ? "is-on" : ""} src={U(p.img, 1000)} alt="" />)}</div>
        </div>
      </section>

      <section className="qy-net">
        <img src={U(NETWORK, 2000)} alt="A dim lounge with a lamp" />
        <div className="qy-net-in"><h2>Our network</h2><p>Membership comes with preferred rates and private experiences across a catalogue of partners.</p><a href="#" className="qy-pill qy-pill-l">Apply for access</a></div>
      </section>

      <section className="qy-faq">
        <div className="qy-made-h"><h2>Frequently<br />asked questions</h2><small>{String(FAQ.length).padStart(2, "0")}</small></div>
        <ul>
          {FAQ.map((f, i) => (
            <li key={f.q} className={i === faq ? "is-on" : ""}>
              <small>{f.k}</small>
              <button onClick={() => setFaq(i === faq ? -1 : i)} aria-expanded={i === faq}>{f.q}<i /></button>
              <div className="qy-ans"><p>{f.a}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="qy-foot">
        <div>
          <h2>A quieter way to move<br />through the world</h2>
          <a href="#" className="qy-pill qy-pill-l">Apply for access</a>
        </div>
        <div className="qy-foot-cols">
          <div><small>Card</small><a href="#">Partners</a><a href="#">Benefits</a><a href="#">FAQ</a></div>
          <div><small>Contact</small><a href="#">hello@quarry.example</a><span>Fictional, always closed</span></div>
        </div>
        <p className="qy-foot-bar">Quarry is a fictional product and not a financial service. Design replica for study, photos from Unsplash, card modelled in three.js.</p>
      </footer>
    </div>
  );
}
