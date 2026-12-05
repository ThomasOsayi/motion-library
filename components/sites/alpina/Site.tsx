"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const SERV: [string, string, string, string][] = [
  ["Precision Implantology", "Implant planning guided by digital imaging and careful long-term follow-up. (Sample copy.)", "1606811856475-5e6fcdc6e509", "r"],
  ["Full-Arch Rehabilitation", "Full-arch work planned as one protocol, restoring function, stability and balance. (Sample copy.)", "1643660527098-559f89e45a92", "l"],
  ["Smile Architecture", "Smile design guided by facial proportions, movement and natural harmony. (Sample copy.)", "1662837625427-970713d74aa6", "r"],
  ["Digital Planning & In-House Lab", "A connected digital workflow, from 3D scans to restorations made on site. (Sample copy.)", "1643660527190-4f401370f788", "l"],
];
const PLACES: [string, string][] = [["City one", "1h"], ["City two", "2h"], ["City three", "1.5h"], ["City four", "3h"], ["City five", "2h"], ["City six", "2.5h"], ["City seven", "3h"], ["City eight", "1h"], ["City nine", "4h"], ["City ten", "3.5h"], ["City eleven", "2h"], ["City twelve", "0.5h"], ["City thirteen", "10h"], ["City fourteen", "3h"]];

function Dots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const g = c.getContext("2d")!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0; const dpr = Math.min(2, devicePixelRatio || 1);
    const pts = Array.from({ length: 260 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.2, v: 0.00004 + Math.random() * 0.00012, a: 0.25 + Math.random() * 0.5 }));
    const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; c.style.width = w + "px"; c.style.height = h + "px"; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);
    let sy = scrollY;
    const draw = () => {
      const dy = (scrollY - sy) / h; sy = scrollY;
      g.clearRect(0, 0, w, h);
      for (const p of pts) { if (!RM) { p.y -= p.v * 16 + dy * p.r * 0.35; if (p.y < 0) p.y += 1; if (p.y > 1) p.y -= 1; } g.globalAlpha = p.a; g.fillStyle = "#003934"; g.beginPath(); g.arc(p.x * w, p.y * h, p.r, 0, 7); g.fill(); }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="ap-dots" aria-hidden />;
}

/* wire globe: graticule + glowing pins, rotated orthographically */
function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const g = c.getContext("2d")!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const S = 640; const dpr = Math.min(2, devicePixelRatio || 1); c.width = S * dpr; c.height = S * dpr; g.scale(dpr, dpr);
    const R = 300, cx = S / 2, cy = S / 2, tilt = -0.35; let rot = 0, raf = 0, vis = false;
    const pins = Array.from({ length: 18 }, (_, i) => [((i * 47) % 160) - 70, ((i * 83) % 300) - 150]);
    const proj = (lat: number, lon: number) => { const la = lat * Math.PI / 180, lo = lon * Math.PI / 180 + rot; let x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo); const y2 = y * Math.cos(tilt) - z * Math.sin(tilt); z = y * Math.sin(tilt) + z * Math.cos(tilt); y = y2; return [cx + x * R, cy - y * R, z]; };
    const line = (pts: number[][]) => { g.beginPath(); let on = false; for (const [x, y, z] of pts) { if (z < 0) { on = false; continue; } if (!on) { g.moveTo(x, y); on = true; } else g.lineTo(x, y); } g.stroke(); };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(c);
    const draw = () => {
      if (vis || rot === 0) {
        g.clearRect(0, 0, S, S);
        g.fillStyle = "rgba(26,158,143,.06)"; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
        g.strokeStyle = "rgba(0,57,52,.55)"; g.lineWidth = 0.8;
        for (let lat = -75; lat <= 75; lat += 15) line(Array.from({ length: 73 }, (_, i) => proj(lat, i * 5)));
        for (let lon = 0; lon < 360; lon += 15) line(Array.from({ length: 37 }, (_, i) => proj(-90 + i * 5, lon)));
        g.strokeStyle = "#003934"; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
        for (const [la, lo] of pins) { const [x, y, z] = proj(la, lo); if (z > 0) { g.fillStyle = "#1a9e8f"; g.globalAlpha = z; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); g.globalAlpha = 1; } }
        const [hx, hy, hz] = proj(41, 20);
        if (hz > 0) { g.fillStyle = "#003934"; g.beginPath(); g.arc(hx, hy, 7, 0, 7); g.fill(); for (const [la, lo] of pins.slice(0, 8)) { const [x, y, z] = proj(la, lo); if (z > 0) { g.strokeStyle = "rgba(26,158,143,.7)"; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo((hx + x) / 2, Math.min(hy, y) - 60, x, y); g.stroke(); } } }
      }
      if (!RM) rot += 0.0025;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className="ap-globe" aria-hidden />;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.08 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".ap-brand > *", { opacity: 0, y: 20, filter: "blur(8px)", duration: 1.6, stagger: 0.15, ease: "power3.out", delay: 0.3 });
      gsap.fromTo(".ap-hero-img", { scale: 1.15 }, { scale: 1, duration: 3, ease: "power2.out" });
      gsap.to(".ap-hero-img", { yPercent: 18, opacity: 0, ease: "none", scrollTrigger: { trigger: ".ap-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".ap-brand", { yPercent: -60, opacity: 0, ease: "none", scrollTrigger: { trigger: ".ap-hero", start: "top top", end: "60% top", scrub: true } });
      gsap.fromTo(".ap-film", { scale: 0.62, borderRadius: 8 }, { scale: 1, borderRadius: 3, ease: "none", scrollTrigger: { trigger: ".ap-film-w", start: "top bottom", end: "center center", scrub: true } });
      gsap.from(".ap-cta", { y: 40, opacity: 0, duration: 1, scrollTrigger: { trigger: ".ap-cta", start: "top 85%" } });
      gsap.from(".ap-approach p:last-child", { opacity: 0, y: 30, filter: "blur(6px)", duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".ap-approach", start: "top 75%" } });
      gsap.utils.toArray<HTMLElement>(".ap-serv").forEach((s) => {
        gsap.fromTo(s.querySelector("figure"), { y: 120, clipPath: "inset(20% 0 0 0 round 3px)" }, { y: -40, clipPath: "inset(0% 0 0 0 round 3px)", ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(s.querySelectorAll(".ap-serv-t > *"), { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 65%" } });
      });
      gsap.from(".ap-world-t > *", { y: 30, opacity: 0, duration: 1, stagger: 0.1, scrollTrigger: { trigger: ".ap-world", start: "top 60%" } });
      // destinations wheel turns with scroll
      gsap.fromTo(".ap-wheel ul", { y: 120 }, { y: -120, ease: "none", scrollTrigger: { trigger: ".ap-world", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".ap-world-t", { opacity: 0, ease: "none", scrollTrigger: { trigger: ".ap-form", start: "top 95%", end: "top 70%", scrub: true } });
      gsap.from(".ap-form", { x: -60, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".ap-form", start: "top 80%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="ap" ref={root}>
      <Dots />
      <header className="ap-head"><nav><a href="#">Clinical systems</a><a href="#">The experience</a><a href="#">Partners</a></nav><a href="#" className="ap-book">Book consultation</a><span className="ap-lang">EN</span></header>

      <section className="ap-hero">
        <img className="ap-hero-img" src={U("1733614870198-f5ef853d9520", 2400)} alt="" />
        <div className="ap-brand">
          <h1><svg viewBox="0 0 30 20" aria-hidden><path d="M1 2l7 16 7-16 7 16 7-16" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>ALPINA</h1>
          <p className="ap-k">DENTAL</p><p className="ap-sub">Your smile, perfected.</p>
          <a href="#" className="ap-link">Explore aesthetics, hair, skin, confidence →</a>
        </div>
        <p className="ap-scroll">↓ Scroll down to discover</p>
      </section>

      <section className="ap-film-w"><figure className="ap-film"><img src={U("1629909613654-28e377c37b09", 1800)} alt="" /><span className="ap-snd">◐ Sound</span></figure></section>

      <section className="ap-cta"><a href="#" className="ap-glass"><small>Begin here</small>Schedule consultation</a></section>
      <section className="ap-approach"><p className="ap-k">Our approach</p><p>Dental care built on advanced technology, where every smile is planned with precision and care.</p></section>

      {SERV.map(([t, d, img, side]) => (
        <section key={t} className={`ap-serv is-${side}`}>
          <figure><img src={U(img, 1000)} alt="" /></figure>
          <div className="ap-serv-t"><h2>{t}</h2><p>{d}</p><a href="#" className="ap-disc">Discover <i /> →</a></div>
        </section>
      ))}

      <section className="ap-world">
        <div className="ap-world-t"><svg viewBox="0 0 60 120" className="ap-country" aria-hidden><path d="M30 4c8 6 14 18 12 30s8 20 6 34-10 22-14 40c-6-8-14-14-12-28S10 60 14 44 20 10 30 4z" fill="#2f6b62" /></svg><h2>Dental care in one destination,<br />built on international standards</h2><span className="ap-pill">+00 places · one destination (sample)</span></div>
        <div className="ap-wheel"><ul>{PLACES.map(([c, t], i) => <li key={c} style={{ transform: `translateX(${Math.round((i - 6.5) ** 2 * 3.2)}px)` }}><small>{t}</small>{c.toUpperCase()}</li>)}</ul></div>
        <Globe />
        <form className="ap-form" onSubmit={(e) => e.preventDefault()}>
          <h3>Your smile<br /><em>transformation</em></h3><p className="ap-k">Start with your details</p>
          <div className="ap-two"><input placeholder="First name" /><input placeholder="Last name" /></div><input placeholder="Email" /><input placeholder="Phone number" />
          <button>Begin your journey <i /> →</button><a href="#" className="ap-wa">◯ Continue on chat →</a>
        </form>
      </section>

      <footer className="ap-foot"><span>ALPINA</span><p>© 2026 Alpina Dental, a fictional clinic · Motion Library study</p><div><a href="#">IG</a><a href="#">FB</a><a href="#">CH</a></div></footer>
    </div>
  );
}
