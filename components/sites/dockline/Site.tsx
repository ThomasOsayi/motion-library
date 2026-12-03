"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Nav from "./Nav";
import Calc from "./Calc";
import Platform from "./Platform";
import { ContactForm, Faq } from "./Faq";
import { Icon, Logo, Mark, Notch } from "./bits";
import { BACKERS, CONTACT, CTA, FILM, FOOT, HERO_TITLES, MARKS, PATHS, PLATFORM, QUOTE, STEPS, img } from "./content";
import { makeScrollFilm } from "@/lib/patterns/scroll-film";
import { makeCharSweep } from "@/lib/patterns/char-sweep";

gsap.registerPlugin(ScrollTrigger);

const LIME = "#abff02", INK = "#052424";
const ss = (t: number) => { const c = Math.max(0, Math.min(1, t)); return c * c * (3 - 2 * c); };

/* Dockline's own procedural tail for the film: the photos sink to black while a point cloud gathers
   into a slowly turning wireframe trailer, then light beams sweep a dark grid (stands in for the
   reference's rendered "digital twin" frames). */
function makeOverlay() {
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // trailer box edges (x: length, y: height, z: depth), plus ribs along the length
  const L = 1.5, Hh = 0.34, D = 0.3, ribs = 7;
  const segs: [number[], number[]][] = [];
  const c = (x: number, y: number, z: number) => [x, y, z];
  for (let i = 0; i <= ribs; i++) {
    const x = -L + (2 * L * i) / ribs;
    segs.push([c(x, -Hh, -D), c(x, Hh, -D)], [c(x, Hh, -D), c(x, Hh, D)], [c(x, Hh, D), c(x, -Hh, D)], [c(x, -Hh, D), c(x, -Hh, -D)]);
  }
  for (const [y, z] of [[-Hh, -D], [Hh, -D], [Hh, D], [-Hh, D]]) segs.push([c(-L, y, z), c(L, y, z)]);
  const pts = Array.from({ length: 420 }, () => {
    const sg = segs[Math.floor(rnd() * segs.length)], t = rnd();
    const tgt = sg[0].map((v, k) => v + (sg[1][k] - v) * t);
    return { tgt, from: [(rnd() - 0.5) * 6, (rnd() - 0.5) * 3.5, (rnd() - 0.5) * 3], s: rnd() };
  });
  return (ctx: CanvasRenderingContext2D, p: number, w: number, h: number) => {
    const dim = ss((p - 0.4) / 0.14);
    if (dim > 0) { ctx.fillStyle = `rgba(1,3,4,${0.95 * dim})`; ctx.fillRect(0, 0, w, h); }
    const ang = -0.75 + p * 1.1, tilt = 0.42, f = Math.min(w, h * 1.6) * 0.5;
    const proj = (v: number[]) => {
      const x1 = v[0] * Math.cos(ang) - v[2] * Math.sin(ang), z1 = v[0] * Math.sin(ang) + v[2] * Math.cos(ang);
      const y1 = v[1] * Math.cos(tilt) - z1 * Math.sin(tilt), z2 = v[1] * Math.sin(tilt) + z1 * Math.cos(tilt);
      const k = f / (z2 + 3.2 - (p - 0.45) * 2.2);
      return [w / 2 + x1 * k * 0.95, h * 0.45 + y1 * k * 0.95];
    };
    const cloud = ss((p - 0.42) / 0.08) * (1 - ss((p - 0.78) / 0.07));
    if (cloud > 0) {
      const gather = ss((p - 0.46) / 0.16), r = Math.max(1, w / 900);
      ctx.fillStyle = `rgba(185,215,245,${0.85 * cloud})`;
      for (const pt of pts) {
        const v = pt.tgt.map((t, k) => pt.from[k] + (t - pt.from[k]) * gather);
        const [x, y] = proj(v); ctx.fillRect(x, y, r * (0.6 + pt.s), r * (0.6 + pt.s));
      }
      const wire = ss((p - 0.56) / 0.08) * cloud;
      if (wire > 0) {
        ctx.strokeStyle = `rgba(150,190,230,${0.45 * wire})`; ctx.lineWidth = Math.max(1, w / 1400); ctx.beginPath();
        for (const [a0, b0] of segs) { const [x0, y0] = proj(a0), [x1, y1] = proj(b0); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }
        ctx.stroke();
      }
    }
    const beams = ss((p - 0.7) / 0.08), a = ss((p - 0.8) / 0.1);
    if (a > 0) {
      const cell = (Math.max(w, h) / 13) * (1 + (p - 0.8) * 0.6), gap = cell * 0.06;
      const ox = (w / 2) % cell - cell, oy = (h / 2) % cell - cell;
      ctx.strokeStyle = `rgba(255,255,255,${0.075 * a})`; ctx.lineWidth = Math.max(1, w / 1600);
      ctx.beginPath();
      for (let x = ox; x < w + cell; x += cell) for (let y = oy; y < h + cell; y += cell) {
        if (ctx.roundRect) ctx.roundRect(x + gap, y + gap, cell - gap * 2, cell - gap * 2, cell * 0.08); else ctx.rect(x + gap, y + gap, cell - gap * 2, cell - gap * 2);
      }
      ctx.stroke();
    }
    if (beams > 0) {
      ctx.globalCompositeOperation = "lighter";
      const cx = w / 2, cy = h * 0.46, R = Math.hypot(w, h) * 0.6;
      for (let i = 0; i < 6; i++) {
        const ang2 = (i / 6) * Math.PI * 2 + p * 1.6 + 0.3, sp = 0.04;
        const g = ctx.createRadialGradient(cx, cy, R * 0.12, cx, cy, R);
        g.addColorStop(0, "rgba(200,220,230,0)"); g.addColorStop(0.35, `rgba(200,220,230,${0.16 * beams})`); g.addColorStop(1, "rgba(200,220,230,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R, ang2 - sp, ang2 + sp); ctx.closePath(); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    }
  };
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)");
    const FINE = matchMedia("(hover: hover) and (pointer: fine)");
    const kills: (() => void)[] = [];
    const mm = gsap.matchMedia(); kills.push(() => mm.revert());

    /* ---------- smooth scroll (fine pointers only) ---------- */
    let lenis: Lenis | null = null;
    if (!RM.matches && FINE.matches) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { offset: -20, duration: 1.4 });
      else t.scrollIntoView({ behavior: RM.matches ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    const lock = new MutationObserver(() => { const on = document.documentElement.classList.contains("dl-lock"); if (on) lenis?.stop(); else lenis?.start(); });
    lock.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] }); kills.push(() => lock.disconnect());

    /* ---------- hero: canvas film scrubbed by scroll + char-sweep captions ---------- */
    const hero = $("[data-hero]"), canvas = $<HTMLCanvasElement>("canvas", hero);
    const film = makeScrollFilm(canvas, { frames: FILM, mode: "stills", xfade: 0.4, span: 0.62, overlay: makeOverlay() });
    kills.push(() => film.destroy());
    const titles = $$(".hero-title", hero).map((el) => makeCharSweep(el, { mode: "cycle", lead: LIME, rest: "#fff" }));
    const heroST = ScrollTrigger.create({
      trigger: hero, start: "top top", end: "bottom bottom",
      onUpdate: (s) => {
        film.set(s.progress);
        const t = s.progress - 0.03, d = Math.floor(t * 3), c = t * 3 - d;
        titles.forEach((ti, k) => ti.set(k === d ? (k === titles.length - 1 ? Math.min(c, 0.6) : c) : k === titles.length - 1 && d > k ? 0.6 : 0)); // the last caption holds
      },
    });
    heroST.update(); kills.push(() => heroST.kill());
    if (RM.matches) { titles.forEach((t) => t.set(0)); titles[2].set(0.55); }
    // exit parallax: the stage sinks at half speed as the next section slides over it
    const stage = $(".hero-stage", hero);
    gsap.fromTo(stage, { yPercent: 0 }, { yPercent: 50, ease: "none", scrollTrigger: { trigger: hero, start: "bottom bottom", end: "bottom top", scrub: true } });
    let rz = 0;
    const onResize = () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => film.resize()); };
    addEventListener("resize", onResize); kills.push(() => removeEventListener("resize", onResize));

    /* scroll indicator: follows the cursor on fine pointers, chars shimmer, fades out over 500px */
    const ind = $(".scroll-ind", hero), indChars = makeCharSweep($(".scroll-ind p", hero), { mode: "reveal", rest: "#fff", from: "#fff", lead: "#fff" }).chars;
    if (FINE.matches && !RM.matches) {
      const m = { x: innerWidth / 2, y: innerHeight * 0.7 }, dmp = { ...m };
      let moved = false, live = true;
      const mv = (e: PointerEvent) => { m.x = e.clientX; m.y = e.clientY; if (!moved) { moved = true; gsap.to(ind, { autoAlpha: 1, duration: 1.4, ease: "expo.out" }); } };
      addEventListener("pointermove", mv); kills.push(() => removeEventListener("pointermove", mv));
      const follow = () => { if (!live) return; dmp.x += (m.x - dmp.x) * 0.12; dmp.y += (m.y - dmp.y) * 0.12; ind.style.transform = `translate(${dmp.x + 24}px, ${dmp.y}px)`; };
      gsap.ticker.add(follow); kills.push(() => gsap.ticker.remove(follow));
      const shimmer = gsap.timeline({ repeat: -1, repeatDelay: 0.3 }).to(indChars, { color: "#8a8a8a", stagger: 0.02, duration: 0.8 }).to(indChars, { color: "#fff", stagger: 0.02, duration: 0.8 }, 0.8);
      kills.push(() => shimmer.kill());
      const fade = gsap.timeline({ scrollTrigger: { start: 0, end: 500, scrub: true, onLeave: () => { live = false; }, onEnterBack: () => { live = true; } } })
        .to(indChars, { opacity: 0, duration: 0.4, ease: "expo.out", stagger: 0.02 });
      kills.push(() => { fade.scrollTrigger?.kill(); fade.kill(); });
    }
    const mob = $(".scroll-mob", hero);
    const mobST = ScrollTrigger.create({ start: 0, end: 50, onToggle: (s) => gsap.to(mob, { opacity: s.isActive ? 1 : 0, duration: 0.4 }) });
    kills.push(() => mobST.kill());

    /* ---------- section titles: light grey -> lime edge -> ink, scrubbed ---------- */
    $$(".t-rev").forEach((el) => {
      const dark = el.classList.contains("is-inv");
      const sw = makeCharSweep(el, { mode: "reveal", from: dark ? "rgba(255,255,255,.18)" : "#ddd", lead: LIME, rest: dark ? "#fff" : INK, width: 0.18 });
      if (RM.matches) { sw.set(1); return; }
      // played once on entry (like a CSS keyframe run per char), not scrubbed
      const o = { p: 0 };
      const tw = gsap.to(o, { p: 1, duration: Math.min(2.2, 0.8 + sw.chars.length * 0.014), ease: "power1.inOut", paused: true, onUpdate: () => sw.set(o.p) });
      const st = ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => tw.play() });
      kills.push(() => { st.kill(); tw.kill(); });
    });

    /* ---------- entrances ---------- */
    if (!RM.matches) {
      $$("[data-rise]").forEach((g) => {
        const items = $$(":scope > *", g);
        gsap.set(items, { y: 60, autoAlpha: 0 });
        ScrollTrigger.batch(items, { start: "top 92%", once: true, onEnter: (b) => gsap.to(b, { y: 0, autoAlpha: 1, duration: 1.2, ease: "expo.out", stagger: 0.1 }) });
      });
      $$("[data-fade]").forEach((g) => {
        const items = $$(":scope > *", g);
        gsap.set(items, { autoAlpha: 0 });
        ScrollTrigger.create({ trigger: g, start: "top 85%", once: true, onEnter: () => gsap.to(items, { autoAlpha: 1, duration: 0.9, ease: "power2.out", stagger: { each: 0.04, from: "random" } }) });
      });
    }

    /* ---------- feature steps: word scrub on desktop, sticky media swaps with the active step ---------- */
    const steps = $("[data-steps]"), media = $$(".st-m", steps), blocks = $$(".st-b", steps), count = $(".st-n b", steps);
    const dots = $$(".st-dot", steps);
    let active = -1;
    const setActive = (k: number) => {
      if (k === active) return; active = k;
      media.forEach((m, i) => m.classList.toggle("is-on", i === k));
      blocks.forEach((b, i) => b.classList.toggle("is-on", i === k));
      dots.forEach((b, i) => b.classList.toggle("is-on", i === k));
      count.textContent = String(k + 1).padStart(2, "0");
    };
    setActive(0);
    mm.add("(min-width: 1024px)", () => {
      const sts = blocks.map((b, k) => {
        const sw = makeCharSweep($(".st-body", b), { mode: "reveal", from: "#d6d6d6", lead: INK, rest: INK, width: 0.02 });
        const sw2 = makeCharSweep($(".st-title", b), { mode: "reveal", from: "#d6d6d6", lead: INK, rest: INK, width: 0.02 });
        if (RM.matches) { sw.set(1); sw2.set(1); }
        return [
          ScrollTrigger.create({ trigger: b, start: "top 80%", end: "bottom 55%", onUpdate: (s) => { if (!RM.matches) { sw2.set(Math.min(1, s.progress * 4)); sw.set(s.progress); } } }),
          ScrollTrigger.create({ trigger: b, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(k) }),
        ];
      }).flat();
      return () => sts.forEach((s) => s.kill());
    });
    mm.add("(max-width: 1023px)", () => {
      const list = $(".st-list", steps);
      const onS = () => setActive(Math.round(list.scrollLeft / (blocks[1].offsetLeft - blocks[0].offsetLeft || 1)));
      list.addEventListener("scroll", onS, { passive: true });
      const nav = (d: number) => () => list.scrollTo({ left: (blocks[1].offsetLeft - blocks[0].offsetLeft) * Math.max(0, Math.min(blocks.length - 1, active + d)), behavior: RM.matches ? "auto" : "smooth" });
      const [pv, nx] = $$(".st-arr", steps), fp = nav(-1), fn = nav(1);
      pv.addEventListener("click", fp); nx.addEventListener("click", fn);
      return () => { list.removeEventListener("scroll", onS); pv.removeEventListener("click", fp); nx.removeEventListener("click", fn); };
    });

    /* ---------- testimonial photo drifts inside its frame ---------- */
    if (!RM.matches) {
      const q = $("[data-quote]");
      gsap.fromTo($(".q-img", q), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: q, start: "top bottom", end: "bottom top", scrub: true } });
    }

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { kills.forEach((k) => k()); ScrollTrigger.getAll().forEach((s) => s.kill()); };
  }, []);

  return (
    <div className="dockline" ref={root}>
      <Nav />
      <main>
        {/* ---------- hero film ---------- */}
        <section className="hero" data-hero id="top" aria-label="Dockline">
          <div className="hero-stage">
            <canvas aria-hidden="true" />
            <div className="hero-copy">
              {HERO_TITLES.map((t) => <h2 key={t} className="hero-title">{t}</h2>)}
            </div>
            <div className="scroll-ind" aria-hidden="true"><p>Scroll to explore</p></div>
            <div className="scroll-mob" aria-hidden="true"><span className="scroll-mob-l"><i /></span><p>Scroll to explore</p></div>
          </div>
        </section>

        {/* ---------- logo wall ---------- */}
        <section className="logos sec-white">
          <Notch cut className="c-white" />
          <h2 className="h2 t-rev">Running the yards behind names you see on the road</h2>
          <div className="logo-grid" data-fade>
            {MARKS.map((m) => <span key={m.name} className={`mk ${m.f}`}>{m.name}</span>)}
          </div>
          <p className="fine">Wordmarks are invented for this replica.</p>
        </section>

        {/* ---------- three entry paths ---------- */}
        <section className="paths">
          <h2 className="h2 t-rev">{PATHS.title[0]}<br />{PATHS.title[1]}</h2>
          <div className="cards" data-rise>
            {PATHS.cards.map((c) => (
              <article key={c.n} className="card">
                <div className="card-txt">
                  <p className="eyebrow">{c.n} {c.eyebrow}</p>
                  <h3 className="card-h">{c.title}</h3>
                  <p className="card-p">{c.desc}</p>
                </div>
                <img className="card-img" src={c.img} alt="" loading="lazy" />
                <a href="#calc" className="card-cta"><span className="ul">{c.cta}</span></a>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- ROI calculator ---------- */}
        <section className="calc-sec" id="calc">
          <p className="kicker">Yard Savings Calculator</p>
          <h2 className="h2 t-rev">How much is your<br />yard leaking?</h2>
          <Calc />
        </section>

        {/* ---------- intro ---------- */}
        <section className="why" id="why">
          <p className="kicker">Why Dockline</p>
          <h2 className="h2 t-rev">Meet the Dockline<br />Yard Control System</h2>
          <p className="why-p">The Dockline Yard Control System (YCS) pairs camera vision with decision software to turn noisy, radio-run yards into sites that track and steer themselves. Here is what changes:</p>
        </section>

        {/* ---------- feature steps ---------- */}
        <section className="steps" data-steps>
          <div className="st-media">
            <div className="st-frame">
              {STEPS.map((s, k) => (
                <div key={s.title} className={`st-m${k === 0 ? " is-on" : ""}`}>
                  <img src={s.img} alt="" loading="lazy" />
                  <div className="hud" aria-hidden="true">
                    <span className="hud-box" />
                    <span className="hud-tag">{s.hud[0]}</span>
                    <span className="hud-tag is-b">{s.hud[1]}</span>
                    <span className="hud-line" />
                  </div>
                </div>
              ))}
              <svg className="st-notch" viewBox="0 0 30 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C0 30 30 40 30 70V230C30 260 0 270 0 300Z" fill="#fff" /></svg>
              <div className="st-arrows"><button type="button" className="arr st-arr" aria-label="Previous step"><Icon n="chevL" /></button><button type="button" className="arr st-arr is-light" aria-label="Next step"><Icon n="chevR" /></button></div>
            </div>
          </div>
          <div className="st-n" aria-hidden="true"><b>01</b></div>
          <div className="st-dots" aria-hidden="true">{STEPS.map((s, k) => <span key={s.title} className="st-dot">{String(k + 1).padStart(2, "0")}</span>)}</div>
          <div className="st-list">
            {STEPS.map((s) => (
              <div key={s.title} className="st-b">
                <p className="st-title">{s.title}</p>
                <p className="st-body">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- platform tabs + expandable cards ---------- */}
        <section className="platform" id="platform">
          <p className="kicker">{PLATFORM.eyebrow}</p>
          <h3 className="h3 t-rev">{PLATFORM.title[0]}<br />{PLATFORM.title[1]}</h3>
          <p className="plat-lede">{PLATFORM.lede}</p>
          <Platform />
        </section>

        {/* ---------- backers ---------- */}
        <section className="backers">
          <p className="kicker">{BACKERS.eyebrow}</p>
          <h2 className="h2 t-rev">{BACKERS.title[0]}<br />{BACKERS.title[1]}<br />{BACKERS.title[2]}</h2>
          <div className="logo-grid is-5" data-fade>
            {BACKERS.marks.map((m) => <span key={m.name} className={`mk ${m.f}`}>{m.name}</span>)}
          </div>
          <Notch className="c-white" />
        </section>

        {/* ---------- testimonial over photo ---------- */}
        <section className="quote" data-quote>
          <div className="q-media"><img className="q-img" src={img("quote.jpg")} alt="" loading="lazy" /></div>
          <figure className="q-in">
            <p className="q-note">{QUOTE.note}</p>
            <blockquote className="q-text">{QUOTE.text}</blockquote>
            <figcaption><span>{QUOTE.name}</span><span>{QUOTE.role}</span></figcaption>
          </figure>
        </section>

        {/* ---------- contact ---------- */}
        <section className="contact sec-white" id="contact">
          <Notch cut className="c-white" />
          <h2 className="h2c t-rev">{CONTACT.title[0]}<br />{CONTACT.title[1]}</h2>
          <div className="contact-grid">
            <div className="contact-l">
              <p className="contact-p">{CONTACT.lede}</p>
              <ul className="contact-list">{CONTACT.list.map((l) => <li key={l}>{l}</li>)}</ul>
              <p className="contact-trust">{CONTACT.trusted}</p>
              <div className="contact-marks">{MARKS.slice(0, 6).map((m) => <span key={m.name} className={`mk ${m.f}`}>{m.name}</span>)}</div>
            </div>
            <ContactForm />
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="faq-sec">
          <Faq />
          <Notch className="c-white" />
        </section>

        {/* ---------- CTA + footer ---------- */}
        <section className="cta-sec">
          <svg className="cta-paths" viewBox="0 0 1280 700" preserveAspectRatio="none" aria-hidden="true">
            <path d="M120 700V300C120 260 140 240 180 240H330C370 240 390 220 390 180V0" />
            <path d="M0 520L60 600" />
          </svg>
          <h2 className="h1 t-rev is-inv">{CTA.title[0]}<br />{CTA.title[1]}</h2>
          <a href="#contact" className="cta-btn"><span className="ul">{CTA.button}</span></a>
        </section>
      </main>
      <footer className="foot">
        <div className="foot-l">
          <a href="#top" className="foot-logo" aria-label="Dockline home"><Mark className="foot-mark" /><span>Dockline</span></a>
          <div className="foot-badge"><b>{FOOT.badge[0]}</b><span>{FOOT.badge[1]}</span><span>{FOOT.badge[2]}</span></div>
        </div>
        <div className="foot-cols">
          {FOOT.cols.map((c) => (
            <div key={c.h} className="foot-col"><p className="foot-h">{c.h}</p>{c.links.map((l) => <a key={l} href="#top">{l}</a>)}</div>
          ))}
          <div className="foot-col">
            <p className="foot-h">Reach us</p>
            <p className="foot-r">{FOOT.reach[0]}</p><p className="foot-r is-dim">{FOOT.reach[1]}</p>
            <div className="foot-soc"><a href="#top" aria-label="LinkedIn (sample)"><Icon n="in" /></a><a href="#top" aria-label="X (sample)"><Icon n="x" /></a><a href="#top" aria-label="YouTube (sample)"><Icon n="yt" /></a></div>
          </div>
        </div>
        <div className="foot-b">
          <p>© 2026 Dockline. Fictional company.<br /><span>{FOOT.note}</span></p>
          <p className="foot-made"><Logo /></p>
        </div>
      </footer>
    </div>
  );
}
