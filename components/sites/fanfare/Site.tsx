"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeSpotlightBeams } from "@/lib/patterns/spotlight-beams";
import { tiltStack } from "@/lib/patterns/tilt-stack";
import { makeSlabMenu } from "@/lib/patterns/slab-menu";
import { makeGlobe } from "./globe";
import {
  U, HERO, REEL, REEL_CITIES, REEL_AERIAL, STATEMENT, STATEMENT_IMG, PROJECTS, CLIENTS, SERVICES, NOTES,
  STATS, CITIES, REGIONS, JOURNAL, CONTACT_IMG, MENU,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t: number) => t * t * (3 - 2 * t);
const uOf = () => { const w = innerWidth; return w < 768 ? w / 39 : w < 1200 ? w / 128 : w / 192; };

function Wordmark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1856 266" aria-hidden preserveAspectRatio="xMidYMax meet">
      <text x="0" y="258" textLength="1856" lengthAdjust="spacingAndGlyphs">FANFARE</text>
    </svg>
  );
}

function Roll({ a, b }: { a: string; b?: string }) {
  return (
    <span className="ff-roll">
      <span className="ff-roll-a">{a}</span>
      <span className="ff-roll-b" aria-hidden>{b ?? a}</span>
    </span>
  );
}

function Arrow({ left }: { left?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden style={left ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/* invented sample marks for the client list, each in a different type treatment */
const MARK_STYLES = ["ff-mk-a", "ff-mk-b", "ff-mk-c", "ff-mk-d"];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [note, setNote] = useState(0);
  const [client, setClient] = useState(0);
  const [stat, setStat] = useState(0);
  const [reel, setReel] = useState(-1);
  const [phase, setPhase] = useState(0); // 0 reel, 1 cities, 2 aerial
  const [paused, setPaused] = useState(false);
  const api = useRef<{ menu?: ReturnType<typeof makeSlabMenu>; contact?: ReturnType<typeof makeSlabMenu>; go?: (n: number, dir?: number) => void; lenis?: Lenis | null }>({});
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    const R = root.current!;
    const q = <T extends Element = HTMLElement>(s: string) => R.querySelector(s) as T;
    const qa = <T extends Element = HTMLElement>(s: string) => [...R.querySelectorAll(s)] as T[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (RM) R.classList.add("ff-rm");
    let alive = true;
    const offs: (() => void)[] = [];

    let lenis: Lenis | null = null; let raf = 0;
    if (!RM) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    api.current.lenis = lenis;

    /* spotlight planes */
    const beams = makeSpotlightBeams(q(".ff-beams"), { color: "#9c93e8", delay: 0.5, reduced: RM });
    offs.push(() => beams.destroy());

    /* menus */
    const menu = makeSlabMenu({
      panel: q(".ff-menu"), wipe: q(".ff-menu-wipe"), corner: "tl", tilt: 12,
      slab: (t) => (innerWidth < 768 ? [[0, 0], [100, 0], [100, 100], [0, 100]] : [[0, 0], [100, 0], [100, 100], [62 + t, 100], [0, 2]]),
      duration: RM ? 0.01 : 1,
      onChange: (o) => { setMenuOpen(o); o ? lenis?.stop() : lenis?.start(); },
    });
    const contact = makeSlabMenu({
      panel: q(".ff-contact"), wipe: q(".ff-contact-wipe"), corner: "tr", tilt: 0,
      duration: RM ? 0.01 : 1,
      onChange: (o) => { setContactOpen(o); o ? lenis?.stop() : lenis?.start(); },
    });
    api.current.menu = menu; api.current.contact = contact;
    offs.push(() => { menu.destroy(); contact.destroy(); });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { menu.close(); contact.close(); } };
    addEventListener("keydown", onKey); offs.push(() => removeEventListener("keydown", onKey));

    /* globe */
    offs.push(makeGlobe(q<HTMLCanvasElement>(".ff-globe"), { reduced: RM }));
    const mg = q<HTMLCanvasElement>(".ff-globe-m");
    if (mg) offs.push(makeGlobe(mg, { reduced: RM }));

    const ctx = gsap.context(() => {
      /* intro */
      if (!RM) {
        const tl = gsap.timeline();
        tl.to(".ff-loader", { autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 0.2)
          .from(".ff-tab, .ff-logo", { yPercent: -110, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.4)
          .from(".ff-card, .ff-mcard", { scale: 0, duration: 1.2, ease: "power3.inOut" }, 0.9)
          .from(".ff-hero-wm", { yPercent: 30, autoAlpha: 0, duration: 1.2, ease: "power3.out" }, 0.8)
          .from(".ff-hero h1 .ff-ln > span", { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.08 }, 1.2)
          .from(".ff-hero h2 .ff-ln > span", { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.06 }, 1.6)
          .add(() => { if (alive) setReel(0); }, 5.5);
      } else {
        gsap.set(".ff-loader", { autoAlpha: 0 });
        setReel(0);
      }

      /* reveal lines on scroll */
      if (!RM) {
        qa(".ff-rise").forEach((el) => {
          gsap.from(el.querySelectorAll(".ff-ln > span"), {
            yPercent: 110, duration: 1.1, ease: "power3.out", stagger: 0.07,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
      }

      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 768px)", rm: "(prefers-reduced-motion: reduce)" }, (c) => {
        const { desk, rm } = c.conditions as { desk: boolean; rm: boolean };
        if (!desk || rm) return;

        /* hero: the card grows into a full-screen reel */
        const card = q(".ff-card");
        const wedge = q(".ff-wedge-img");
        const cities = q(".ff-wedge-list");
        let lastPhase = -1, lastReel = -2;
        const hero = (p: number) => {
          const vw = innerWidth, vh = innerHeight, u = uOf();
          const W0 = 52.5 * u, H0 = 33.75 * u;
          const g = ease(clamp(p / 0.3));
          const w = lerp(W0, vw, g), h = lerp(H0, vh, g);
          card.style.width = `${w}px`; card.style.height = `${h}px`;
          card.style.borderRadius = `${lerp(2.4 * u, 0, g)}px`;
          card.style.setProperty("--rot", `${lerp(-2, 0, g)}deg`);
          card.style.setProperty("--tilt", `${1 - g}`);
          card.style.setProperty("--cap", `${Math.max(w * 0.037, 12)}px`);
          const ph = p < 0.62 ? 0 : p < 0.8 ? 1 : 2;
          if (ph !== lastPhase) { lastPhase = ph; setPhase(ph); }
          if (p >= 0.08) {
            const r = p < 0.28 ? 0 : p < 0.45 ? 1 : 2;
            if (r !== lastReel) { lastReel = r; setReel(r); }
          } else lastReel = -2;
          // cities wedge: photo seen through a swinging wedge, city names run past
          const k = clamp((p - 0.6) / 0.22);
          const sw = lerp(-8, 8, k);
          const top = 50 + sw * 0.4, spread = lerp(18, 30, smooth(k));
          wedge.style.clipPath = `polygon(${(top - 2).toFixed(2)}% 0%, ${(top + 2).toFixed(2)}% 0%, ${(50 + spread - sw).toFixed(2)}% 100%, ${(50 - spread - sw).toFixed(2)}% 100%)`;
          cities.style.transform = `translateY(${lerp(30, -62, k)}%)`;
          q(".ff-aerial img").style.transform = `scale(${lerp(1.15, 1.02, clamp((p - 0.78) / 0.22))})`;
        };
        const stH = ScrollTrigger.create({ trigger: ".ff-hero", start: "top top", end: "bottom bottom", onUpdate: (e) => hero(e.progress) });
        hero(0);

        /* statement: photo-filled type drifts */
        const stText = q(".ff-state-text");
        const stS = ScrollTrigger.create({
          trigger: ".ff-state", start: "top bottom", end: "bottom top",
          onUpdate: (e) => {
            stText.style.backgroundPosition = `50% ${(e.progress * 100).toFixed(1)}%`;
          },
        });

        /* clients: name closest to the centre lights up */
        const names = qa(".ff-client");
        let lastC = -1;
        const stC = ScrollTrigger.create({
          trigger: ".ff-clients", start: "top bottom", end: "bottom top",
          onUpdate: () => {
            const mid = innerHeight / 2; let best = 0, bd = 1e9;
            names.forEach((n, i) => { const r = n.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = i; } });
            if (best !== lastC) { lastC = best; setClient(best); }
          },
        });

        /* service cards tilt away as the next covers them */
        const killStack = tiltStack(qa(".ff-svc"), { scale: 0.4, angle: 10, radius: () => 4 * uOf() * 2 });

        /* notes: a wedge of cream opens over the lilac */
        const sheet = q(".ff-notes-sheet");
        const stN = ScrollTrigger.create({
          trigger: ".ff-notes", start: "top top", end: "bottom bottom",
          onUpdate: (e) => {
            const s = clamp(e.progress / 0.7);
            let tx, ty, bx, by;
            if (s < 0.5) { const k = ease(s / 0.5); tx = lerp(0, 40, k); ty = lerp(50, 0, k); bx = tx; by = lerp(50, 100, k); }
            else { const k = ease((s - 0.5) / 0.5); tx = bx = lerp(40, 100, k); ty = 0; by = 100; }
            sheet.style.clipPath = `polygon(${tx.toFixed(2)}% ${ty.toFixed(2)}%, 110% 50%, ${bx.toFixed(2)}% ${by.toFixed(2)}%, 0% 100%, 0% 0%)`;
          },
        });

        /* stats: numbers run through a tilted photo card */
        const cols = qa(".ff-stat-col");
        const scard = q(".ff-stat-card");
        const inner = q(".ff-stat-inner");
        const angles = [-4, 3, -3, 4];
        let lastS = -1;
        const stS2 = ScrollTrigger.create({
          trigger: ".ff-stats", start: "top top", end: "bottom bottom",
          onUpdate: (e) => {
            const n = STATS.length - 1;
            const raw = clamp((e.progress - 0.08) / 0.84) * n;
            const seg = Math.min(Math.floor(raw), n - 1), loc = raw - seg;
            const f = seg + smooth(clamp((loc - 0.2) / 0.6));
            const step = 36 * uOf();
            cols.forEach((c2) => (c2.style.transform = `translateY(${(-f * step).toFixed(1)}px)`));
            const a = lerp(angles[seg], angles[seg + 1], smooth(clamp((loc - 0.2) / 0.6)));
            scard.style.transform = `translate(-50%, -50%) rotate(${a.toFixed(2)}deg)`;
            inner.style.transform = `rotate(${(-a).toFixed(2)}deg)`;
            q(".ff-stat-kicker").style.opacity = `${1 - clamp(e.progress / 0.08)}`;
            const idx = Math.round(f);
            if (idx !== lastS) { lastS = idx; setStat(idx); }
          },
        });

        return () => { stH.kill(); stS.kill(); stC.kill(); killStack(); stN.kill(); stS2.kill(); qa(".ff-card").forEach((el) => el.removeAttribute("style")); };
      });
      mm.add("(max-width: 767px)", () => {
        const names = qa(".ff-client");
        let lastC = -1;
        const st = ScrollTrigger.create({
          trigger: ".ff-clients", start: "top bottom", end: "bottom top",
          onUpdate: () => {
            const mid = innerHeight / 2; let best = 0, bd = 1e9;
            names.forEach((n, i) => { const r = n.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = i; } });
            if (best !== lastC) { lastC = best; setClient(best); }
          },
        });
        return () => st.kill();
      });
      offs.push(() => mm.revert());
    }, R);

    /* hero card pointer tilt + play cursor */
    const card = q(".ff-card");
    const play = q(".ff-play");
    if (FINE && !RM) {
      const qx = gsap.quickTo(play, "x", { duration: 0.5, ease: "power3.out" });
      const qy = gsap.quickTo(play, "y", { duration: 0.5, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--rx", `${(-ny * 10).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(nx * 12).toFixed(2)}deg`);
        qx(e.clientX); qy(e.clientY);
      };
      const enter = () => play.classList.add("is-on");
      const leave = () => play.classList.remove("is-on");
      addEventListener("pointermove", onMove);
      card.addEventListener("pointerenter", enter); card.addEventListener("pointerleave", leave);
      offs.push(() => { removeEventListener("pointermove", onMove); card.removeEventListener("pointerenter", enter); card.removeEventListener("pointerleave", leave); });
    }

    /* projects slider */
    const slides = qa(".ff-slide");
    let cur = 0, busy = false;
    const bar = q(".ff-prog i");
    let auto: gsap.core.Tween | null = null;
    let inView = false;
    const startAuto = () => {
      auto?.kill();
      gsap.set(bar, { scaleX: 0 });
      if (!inView || RM) return;
      auto = gsap.to(bar, { scaleX: 1, duration: 6, ease: "none", onComplete: () => go(cur + 1, 1) });
    };
    const textIn = (s: HTMLElement, d = 0) => {
      gsap.fromTo(s.querySelectorAll(".ff-mask > *"), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power3.out", stagger: 0.06, delay: d });
    };
    const go = (n: number, dir = 1) => {
      if (busy) return;
      const next = (n + slides.length) % slides.length;
      if (next === cur) return;
      busy = true;
      const a = slides[cur], b = slides[next];
      slides.forEach((s) => (s.style.zIndex = "0"));
      a.style.zIndex = "1"; b.style.zIndex = "2"; b.style.visibility = "visible";
      const clip = b.querySelector<HTMLElement>(".ff-slide-clip")!;
      const img = b.querySelector<HTMLElement>(".ff-slide-img")!;
      clip.style.left = dir > 0 ? "auto" : "0"; clip.style.right = dir > 0 ? "0" : "auto";
      img.style.left = dir > 0 ? "auto" : "0"; img.style.right = dir > 0 ? "0" : "auto";
      gsap.to(a.querySelectorAll(".ff-mask > *"), { yPercent: -110, duration: 0.6, ease: "power3.in", stagger: 0.03 });
      gsap.fromTo(clip, { width: "0%" }, {
        width: "100%", duration: RM ? 0.01 : 1.2, ease: "power3.inOut",
        onComplete: () => { a.style.visibility = "hidden"; busy = false; },
      });
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.6, ease: "power3.out" });
      textIn(b, 0.5);
      cur = next; setSlide(next);
      startAuto();
    };
    api.current.go = go;
    slides.forEach((s, i) => (s.style.visibility = i === 0 ? "visible" : "hidden"));
    const stv = ScrollTrigger.create({
      trigger: ".ff-projects", start: "top 60%", end: "bottom 40%",
      onToggle: (e) => { inView = e.isActive; startAuto(); },
    });
    offs.push(() => { stv.kill(); auto?.kill(); });

    /* slider cursor */
    const sl = q(".ff-projects");
    const cur2 = q(".ff-cursor");
    if (FINE) {
      const qx = gsap.quickTo(cur2, "x", { duration: 0.6, ease: "power3.out" });
      const qy = gsap.quickTo(cur2, "y", { duration: 0.6, ease: "power3.out" });
      const mv = (e: PointerEvent) => {
        qx(e.clientX); qy(e.clientY);
        const left = e.clientX < innerWidth / 2;
        cur2.dataset.dir = left ? "prev" : "next";
      };
      const en = () => cur2.classList.add("is-on");
      const lv = () => cur2.classList.remove("is-on");
      const ck = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest("a,button")) return;
        e.clientX < innerWidth / 2 ? go(cur - 1, -1) : go(cur + 1, 1);
      };
      sl.addEventListener("pointermove", mv); sl.addEventListener("pointerenter", en); sl.addEventListener("pointerleave", lv); sl.addEventListener("click", ck);
      offs.push(() => { sl.removeEventListener("pointermove", mv); sl.removeEventListener("pointerenter", en); sl.removeEventListener("pointerleave", lv); sl.removeEventListener("click", ck); });
    }

    /* reel autoplay at rest */
    const reelTimer = setInterval(() => {
      if (!alive || pausedRef.current) return;
      if ((lenis ? lenis.scroll : scrollY) > innerHeight * 0.12) return;
      setReel((r) => (r < 0 ? r : (r + 1) % REEL.length));
    }, 2600);
    offs.push(() => clearInterval(reelTimer));

    const fontsReady = document.fonts?.ready;
    fontsReady?.then(() => alive && ScrollTrigger.refresh());

    return () => {
      alive = false;
      offs.forEach((f) => f());
      ctx.revert();
      cancelAnimationFrame(raf); lenis?.destroy();
      R.classList.remove("ff-rm");
    };
  }, []);

  const toggleMenu = () => { api.current.contact?.close(); api.current.menu?.toggle(); };
  const toggleContact = () => { api.current.menu?.close(); api.current.contact?.toggle(); };
  const p = PROJECTS;

  return (
    <div className={`fanfare${menuOpen ? " is-menu" : ""}${contactOpen ? " is-contact" : ""}`} ref={root}>
      <div className="ff-loader" />

      {/* chrome */}
      <a className="ff-logo" href="#top" aria-label="Fanfare home"><span>FANFARE</span></a>
      <header className="ff-head">
        <button className={`ff-tab ff-tab-menu${menuOpen ? " is-x" : ""}`} onClick={toggleMenu} aria-expanded={menuOpen} aria-label="Menu">
          <span className="ff-burger"><i /><i /></span>
          <span className="ff-tab-label"><Roll a={menuOpen ? "Close" : "Menu"} /></span>
        </button>
        <button className={`ff-tab ff-tab-proj${contactOpen ? " is-x" : ""}`} onClick={toggleContact} aria-expanded={contactOpen}>
          <span className="ff-tab-label"><Roll a={contactOpen ? "Close" : "Got a project?"} /></span>
        </button>
      </header>

      <div className="ff-veil" onClick={() => { api.current.menu?.close(); api.current.contact?.close(); }} />
      <nav className="ff-menu" aria-hidden={!menuOpen}>
        <div className="ff-menu-wipe">
          <ul className="ff-menu-list">
            {MENU.map((m, i) => (
              <li key={m} style={{ ["--i" as string]: i }}>
                <a href={`#${m.toLowerCase()}`} onClick={() => api.current.menu?.close()} tabIndex={menuOpen ? 0 : -1}><span>{m}</span></a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="ff-contact" aria-hidden={!contactOpen}>
        <div className="ff-contact-wipe">
          <div className="ff-contact-in">
            <p className="ff-serif ff-contact-k">Contact</p>
            <h3 className="ff-contact-h">Got a date?<br />Let&apos;s fill the room.</h3>
            <p className="ff-contact-p">Tell us what you are planning, a launch, a summit or a matchday, and a producer will get back to you within two working days.</p>
            <a className="ff-contact-mail" href="mailto:hello@fanfare.example" tabIndex={contactOpen ? 0 : -1}>hello@fanfare.example</a>
          </div>
        </div>
      </div>

      <div className="ff-play" aria-hidden>
        <span className="ff-play-dot">{paused ? <svg viewBox="0 0 10 10"><path d="M3 2l5 3-5 3z" /></svg> : <svg viewBox="0 0 10 10"><path d="M3 2h1.4v6H3zM5.6 2H7v6H5.6z" /></svg>}</span>
        <span className="ff-play-t">{paused ? "Play" : "Pause"}</span>
      </div>
      <div className="ff-cursor" aria-hidden><span className="ff-cursor-n">Next</span><span className="ff-cursor-p">Prev</span></div>

      <main id="top">
        {/* HERO */}
        <section className="ff-hero">
          <div className="ff-hero-pin">
            <div className="ff-beams" />
            <div className="ff-hero-grid">
              <div className="ff-hero-row">
                <h1>{HERO.title.map((l) => <span className="ff-ln" key={l}><span>{l}</span></span>)}</h1>
                <div className="ff-mcard">
                  {REEL.map((r, i) => <img key={r.img} src={U(r.img, 900)} alt="" className={reel === i || (reel < 0 && i === 0) ? "is-on" : ""} />)}
                </div>
                <h2>
                  <span className="ff-ln"><span>We stage rooms, launches and live </span></span>
                  <span className="ff-ln"><span>nights that people keep talking </span></span>
                  <span className="ff-ln"><span>about on the way home.</span></span>
                </h2>
              </div>
              <Wordmark className="ff-hero-wm" />
            </div>

            <div className="ff-card" onClick={() => setPaused((v) => !v)}>
              <div className="ff-card-in">
                <div className={`ff-card-black${reel >= 0 ? " is-off" : ""}`}><span>FANFARE</span></div>
                {REEL.map((r, i) => (
                  <div key={r.img} className={`ff-reel${reel === i && phase === 0 ? " is-on" : ""}`}>
                    <img src={U(r.img, 1800)} alt="" />
                    <p className="ff-reel-cap">{r.cap}</p>
                  </div>
                ))}
                <div className={`ff-wedge${phase === 1 ? " is-on" : ""}`}>
                  <div className="ff-wedge-img"><img src={U(REEL[2].img, 1800)} alt="" /></div>
                  <div className="ff-wedge-list">
                    {REEL_CITIES.map((c, i) => <p key={c} className={i === 2 ? "is-hot" : ""}>{c}</p>)}
                  </div>
                </div>
                <div className={`ff-aerial${phase === 2 ? " is-on" : ""}`}>
                  <img src={U(REEL_AERIAL, 1800)} alt="" />
                  <div className="ff-aerial-bar">
                    <p className="ff-serif">Showreel</p>
                    <span className="ff-mute">Sound off<i /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="ff-state">
          <div className="ff-state-pin">
            <p className="ff-state-text" style={{ backgroundImage: `linear-gradient(rgba(23,12,48,.28), rgba(23,12,48,.28)), url(${U(STATEMENT_IMG, 1800)})` }}>
              {STATEMENT.map((l) => <span key={l}>{l} </span>)}
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="ff-projects" id="projects">
          {p.map((s) => (
            <article className="ff-slide" key={s.title}>
              <div className="ff-slide-clip"><img className="ff-slide-img" src={U(s.img, 1900)} alt="" /></div>
              <div className="ff-slide-shade" />
              <h3 className="ff-slide-title ff-mask"><span>{s.title}</span></h3>
              <div className="ff-slide-meta">
                <p className="ff-serif ff-mask"><span>{s.cat}</span></p>
                <p className="ff-serif ff-mask"><span>{s.city}</span></p>
                <p className="ff-slide-desc ff-mask"><span>{s.desc}</span></p>
              </div>
            </article>
          ))}
          <p className="ff-serif ff-proj-k">Highlight <br />projects</p>
          <div className="ff-prog"><i /></div>
          <a className="ff-btn ff-proj-btn" href="#projects">View our work</a>
          <div className="ff-proj-arrows">
            <button className="ff-sq" aria-label="Previous project" onClick={() => api.current.go?.(slide - 1, -1)}><Arrow left /></button>
            <button className="ff-sq" aria-label="Next project" onClick={() => api.current.go?.(slide + 1, 1)}><Arrow /></button>
          </div>
        </section>

        {/* CLIENTS */}
        <section className="ff-clients">
          <div className="ff-clients-k">
            <p className="ff-serif">We are lucky to have worked with</p>
            <p className="ff-note">Sample list, invented names</p>
          </div>
          <ul className="ff-clients-list">
            {CLIENTS.map((c, i) => <li key={c} className={`ff-client${client === i ? " is-on" : ""}`}>{c}</li>)}
          </ul>
          <div className="ff-clients-mark" aria-hidden>
            {CLIENTS.map((c, i) => <span key={c} className={`${MARK_STYLES[i % 4]}${client === i ? " is-on" : ""}`}>{c}</span>)}
          </div>
        </section>

        {/* SERVICES */}
        <section className="ff-svcs" id="events">
          {SERVICES.map((s, i) => (
            <article className="ff-svc" key={s.name} style={{ background: s.bg, zIndex: i + 1 }} id={s.name.toLowerCase()}>
              <div className="ff-svc-l">
                <h4 className="ff-svc-name">{s.name}</h4>
                <div className="ff-svc-row">
                  <p className="ff-svc-num">{String(i + 1).padStart(2, "0")}</p>
                  <div className="ff-svc-txt">
                    <p className="ff-serif ff-svc-sub">{s.sub}</p>
                    <p className="ff-svc-body">{s.body}</p>
                  </div>
                </div>
                <a className="ff-cta" href={`#${s.name.toLowerCase()}`}>See the work<span className="ff-sq"><Arrow /></span></a>
              </div>
              <div className="ff-svc-img"><img src={U(s.img, 900)} alt="" loading="lazy" /></div>
              <p className="ff-svc-body ff-svc-body-m">{s.body}</p>
            </article>
          ))}
        </section>

        {/* CASE NOTES */}
        <section className="ff-notes">
          <div className="ff-notes-pin">
            <div className="ff-notes-sheet">
              {NOTES.map((n, i) => (
                <div className={`ff-note-slide${note === i ? " is-on" : ""}`} key={n.who + i}>
                  <dl className="ff-notes-meta">{n.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                  <blockquote className="ff-serif ff-notes-q">&ldquo;{n.quote}&rdquo;</blockquote>
                  <div className="ff-notes-who"><b>{n.who}</b><span>{n.role}</span></div>
                  <span className="ff-notes-mark" aria-hidden>Fanfare<br />notes</span>
                  <img className="ff-notes-img" src={U(n.img, 300)} alt="" loading="lazy" />
                </div>
              ))}
              <div className="ff-notes-nav">
                <button className="ff-sq" aria-label="Previous note" onClick={() => setNote((n) => (n + NOTES.length - 1) % NOTES.length)}><Arrow left /></button>
                <button className="ff-sq" aria-label="Next note" onClick={() => setNote((n) => (n + 1) % NOTES.length)}><Arrow /></button>
              </div>
              <p className="ff-notes-count">{String(note + 1).padStart(2, "0")} / {String(NOTES.length).padStart(2, "0")}</p>
              <a className="ff-btn ff-notes-btn" href="#projects">Read the case note</a>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="ff-stats">
          <div className="ff-stats-pin">
            <p className="ff-serif ff-stat-kicker">Where craft meets cue</p>
            <div className="ff-stat-l">
              {STATS.map((s, i) => <p key={s.n} className={stat === i ? "is-on" : ""}>{s.label[0]}<br />{s.label[1]}</p>)}
            </div>
            <div className="ff-stat-col ff-stat-col-out" aria-hidden>
              {STATS.map((s) => <p key={s.n}>{s.n}<sup>{s.sup}</sup></p>)}
            </div>
            <div className="ff-stat-card">
              {STATS.map((s, i) => <img key={s.img} src={U(s.img, 800)} alt="" className={stat === i ? "is-on" : ""} loading="lazy" />)}
              <div className="ff-stat-inner">
                <div className="ff-stat-col ff-stat-col-in">
                  {STATS.map((s) => <p key={s.n}>{s.n}<sup>{s.sup}</sup></p>)}
                </div>
              </div>
            </div>
            <div className="ff-stat-r">
              {STATS.map((s, i) => <p key={s.n} className={stat === i ? "is-on" : ""}>{s.desc}</p>)}
            </div>
            <p className="ff-note ff-stat-note">Sample figures</p>
          </div>
          <div className="ff-stats-m">
            <p className="ff-serif ff-stat-kicker-m">Where craft meets cue</p>
            <div className="ff-stats-row">
              {STATS.map((s) => (
                <div className="ff-stat-m" key={s.n}>
                  <p className="ff-stat-m-n">{s.n}<sup>{s.sup}</sup></p>
                  <img src={U(s.img, 700)} alt="" loading="lazy" />
                  <p className="ff-stat-m-l">{s.label.join(" ")}</p>
                  <p className="ff-stat-m-d">{s.desc}</p>
                </div>
              ))}
            </div>
            <p className="ff-note">Sample figures</p>
          </div>
        </section>

        {/* CITIES */}
        <section className="ff-cities" id="about">
          <ul className="ff-cities-list">{CITIES.map((c) => <li key={c}>{c}</li>)}</ul>
          <div className="ff-cities-side">
            <div className="ff-cities-txt ff-rise">
              <h3><span className="ff-ln"><span>We&apos;ve staged nights</span></span><span className="ff-ln"><span>in some of Europe&apos;s</span></span><span className="ff-ln"><span>loveliest cities.</span></span></h3>
              <p>Bringing crowds, crews and ideas together. Wide reach, tidy delivery. We take the spotlight wherever you need it.</p>
            </div>
            <canvas className="ff-globe" />
          </div>
          <div className="ff-cities-m">
            <ul className="ff-regions">
              {REGIONS.map((r, i) => (
                <li key={r.name} className={i === 0 ? "is-on" : ""}>
                  <p className="ff-serif">{r.name}</p>
                  <span>{r.cities}</span>
                </li>
              ))}
            </ul>
            <canvas className="ff-globe-m" />
          </div>
        </section>

        {/* JOURNAL */}
        <section className="ff-journal" id="journal">
          <div className="ff-journal-head">
            <h3 className="ff-rise"><span className="ff-ln"><span>Inside</span></span><span className="ff-ln"><span>Fanfare</span></span></h3>
            <div className="ff-journal-side">
              <p>Notes from load-ins, site visits and late nights, straight from the people who build the room.</p>
              <a className="ff-btn" href="#journal">Read the journal</a>
            </div>
          </div>
          <div className="ff-journal-list">
            {JOURNAL.map((j) => (
              <a className="ff-post" href="#journal" key={j.title} style={{ ["--c" as string]: j.color }}
                onPointerEnter={(e) => { if (e.pointerType === "mouse" && innerWidth >= 768) (e.currentTarget.closest(".ff-journal") as HTMLElement).classList.add("is-dim"); }}
                onPointerLeave={(e) => (e.currentTarget.closest(".ff-journal") as HTMLElement).classList.remove("is-dim")}>
                <span className="ff-post-circle" />
                <span className="ff-post-dot" />
                <span className="ff-post-in">
                  <span className="ff-post-date">{j.date}</span>
                  <span className="ff-serif ff-post-t">{j.title}</span>
                  <span className="ff-post-b">{j.body}</span>
                </span>
              </a>
            ))}
          </div>
          <a className="ff-btn ff-journal-btn-m" href="#journal">Read the journal</a>
        </section>

        {/* CONTACT */}
        <section className="ff-hello" id="contact">
          <img src={U(CONTACT_IMG, 1900)} alt="" loading="lazy" />
          <button className="ff-hello-t" onClick={toggleContact}>Say hello</button>
        </section>

        {/* FOOTER */}
        <footer className="ff-foot">
          <div className="ff-foot-grid">
            <div className="ff-foot-badge" aria-hidden><span>FF</span></div>
            <div className="ff-foot-main">
              <p className="ff-foot-h">Cue the house<br />lights</p>
              <address>
                Fanfare Studio<br />Rua do Exemplo 12<br />Porto, Portugal<br /><br />
                9 Sample Yard<br />Leeds LS1<br />United Kingdom
              </address>
            </div>
            <div className="ff-foot-col">
              <p className="ff-foot-k">Explore</p>
              {["Home", ...MENU].map((m) => <a key={m} href={m === "Home" ? "#top" : `#${m.toLowerCase()}`} className="ff-serif">{m}</a>)}
            </div>
            <div className="ff-foot-col">
              <p className="ff-foot-k">Connect</p>
              <a href="#top" className="ff-serif">Instagram</a>
              <a href="#top" className="ff-serif">LinkedIn</a>
            </div>
          </div>
          <div className="ff-foot-legal">
            <span>Cookie policy</span><span>Terms of use</span><span>Privacy policy</span>
            <span className="ff-foot-copy">Fanfare is a fictional studio. Design replica for study, photos from Unsplash.</span>
          </div>
          <p className="ff-foot-wm" aria-hidden>FANFARE</p>
        </footer>
      </main>
    </div>
  );
}
