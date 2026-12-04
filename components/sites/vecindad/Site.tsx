"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { City } from "./city";

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;
const AERIAL = "1776066361497-f8e5bcb9b686";

const ROUTES = [
  { t: "The plaza", d: "Where the estate meets: market on Saturdays, football every evening.", x: 0, z: 0, r: 100, th: 0.4, ph: 0.9 },
  { t: "The painted walls", d: "Each end wall carries a mural, painted with the people who live behind it.", x: 46, z: -24, r: 60, th: 1.3, ph: 1.05 },
  { t: "The long block", d: "The oldest building on the estate, four floors and forty homes.", x: -48, z: 24, r: 66, th: -0.9, ph: 0.95 },
  { t: "The ring road", d: "Buses, taxis and the 6 a.m. bread van all come round this way.", x: 0, z: 98, r: 90, th: 0.1, ph: 1.1 },
];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const city = useRef<City | null>(null);
  const [started, setStarted] = useState(false);
  const [night, setNight] = useState(false);
  const [now, setNow] = useState(true);
  const [route, setRoute] = useState(-1);
  const [film, setFilm] = useState(false);

  useEffect(() => {
    let dead = false;
    import("./city").then(({ mountCity }) => { if (!dead) city.current = mountCity(cv.current!); });
    const c = cv.current!;
    let drag = false, px = 0, py = 0;
    const down = (e: PointerEvent) => { drag = true; px = e.clientX; py = e.clientY; c.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!drag || !city.current) return;
      const v = city.current.view;
      v.theta -= (e.clientX - px) * 0.005; v.phi = Math.min(1.25, Math.max(0.35, v.phi - (e.clientY - py) * 0.004));
      px = e.clientX; py = e.clientY;
    };
    const up = () => { drag = false; };
    const wheel = (e: WheelEvent) => { if (!city.current) return; e.preventDefault(); const v = city.current.view; v.radius = Math.min(280, Math.max(60, v.radius + e.deltaY * 0.15)); };
    c.addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up); c.addEventListener("wheel", wheel, { passive: false });

    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!RM) {
      gsap.from(".vc-w", { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "power4.out", delay: 0.2 });
      gsap.from(".vc-pill", { width: 0, duration: 1.4, ease: "power4.inOut", delay: 0.4 });
      gsap.from(".vc-intro-b > *", { opacity: 0, y: 20, duration: 0.8, stagger: 0.1, delay: 1 });
    }
    return () => { dead = true; city.current?.dispose(); c.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); c.removeEventListener("wheel", wheel); };
  }, []);

  const start = () => {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = root.current!;
    const pill = r.querySelector<HTMLElement>(".vc-pill")!;
    const box = pill.getBoundingClientRect();
    const tl = gsap.timeline({ onComplete: () => setStarted(true) });
    if (RM) { tl.set(".vc-intro", { autoAlpha: 0 }); }
    else {
      // words part, the photo grows to fill the screen, then gives way to the model
      tl.to(".vc-left", { xPercent: -140, opacity: 0, duration: 0.9, ease: "power3.in" }, 0)
        .to(".vc-right", { xPercent: 140, opacity: 0, duration: 0.9, ease: "power3.in" }, 0)
        .to(".vc-intro-b, .vc-intro small", { opacity: 0, duration: 0.4 }, 0)
        .set(pill, { position: "fixed", left: box.left, top: box.top, width: box.width, height: box.height, margin: 0, zIndex: 3 }, 0.5)
        .to(pill, { left: 0, top: 0, width: innerWidth, height: innerHeight, borderRadius: 0, duration: 1.1, ease: "power3.inOut" }, 0.5)
        .to(".vc-intro", { autoAlpha: 0, duration: 0.8 }, 1.7);
    }
    const v = city.current?.view;
    if (v) gsap.fromTo(v, { radius: 320, phi: 0.12, theta: 1.2 }, { radius: 165, phi: 0.95, theta: 0.5, duration: RM ? 0.01 : 4.2, ease: "power2.inOut", delay: RM ? 0 : 1.4 });
  };

  const setMode = (k: "night" | "murals", val: number) => {
    const c = city.current; if (!c) return;
    gsap.to(c.mode, { [k]: val, duration: 1.2, ease: "power2.inOut", onUpdate: c.applyMode });
  };
  const toggleNight = () => { setNight(!night); setMode("night", night ? 0 : 1); };
  const toggleEra = () => { setNow(!now); setMode("murals", now ? 0 : 1); };
  const nextRoute = () => {
    const c = city.current; if (!c) return;
    const i = (route + 1) % ROUTES.length; setRoute(i);
    const s = ROUTES[i];
    gsap.to(c.target, { x: s.x, z: s.z, duration: 2.4, ease: "power2.inOut" });
    gsap.to(c.view, { radius: s.r, theta: s.th, phi: s.ph, duration: 2.4, ease: "power2.inOut" });
  };

  return (
    <div className={`vc ${started ? "is-on" : ""} ${night ? "is-night" : ""}`} ref={root}>
      <canvas ref={cv} className="vc-city" aria-label="A 3D model of a housing estate. Drag to look around, scroll to zoom." />

      <section className="vc-intro">
        <h1>
          <span className="vc-left"><span className="vc-ln"><span className="vc-w">Fly</span></span><span className="vc-ln"><span className="vc-w">to</span></span></span>
          <span className="vc-pill"><img src={U(AERIAL, 1600)} alt="Apartment buildings among trees, from above" /></span>
          <span className="vc-right"><small>[ a fictional estate ]</small><span className="vc-ln"><span className="vc-w">Vecindad</span></span></span>
        </h1>
        <div className="vc-intro-b">
          <button className="vc-go" onClick={start}>Discover <i /></button>
          <p>Vecindad is more than buildings.<br />A neighbourhood, modelled for study.</p>
        </div>
      </section>

      <nav className="vc-top">
        <button className="vc-chip" onClick={() => setFilm(true)}><i className="vc-play" />Watch the story</button>
        <button className={`vc-chip ${route >= 0 ? "is-on" : ""}`} onClick={nextRoute}>Routes {route >= 0 ? `${route + 1}/${ROUTES.length}` : ""}</button>
        <button className="vc-icon" onClick={toggleNight} aria-pressed={night} aria-label="Day or night">{night ? "☾" : "☀"}</button>
      </nav>

      {route >= 0 && (
        <aside key={route} className="vc-route">
          <small>Route · {String(route + 1).padStart(2, "0")}</small>
          <b>{ROUTES[route].t}</b>
          <p>{ROUTES[route].d}</p>
          <button onClick={nextRoute}>Next stop →</button>
        </aside>
      )}

      <div className="vc-era">
        <button onClick={toggleEra} aria-label="Earlier">‹</button>
        <span>[ {now ? "Now" : "Before the murals"} ]</span>
        <button onClick={toggleEra} aria-label="Later">›</button>
      </div>
      <small className="vc-cred">Model drawn in three.js · a fictional estate</small>
      <small className="vc-hint">Drag to look · scroll to zoom</small>

      {film && (
        <div className="vc-film" onClick={() => setFilm(false)}>
          <div><img src={U(AERIAL, 1600)} alt="" /><span>Film placeholder. Click to close.</span></div>
        </div>
      )}
    </div>
  );
}
