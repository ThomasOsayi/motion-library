"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { centerWidenStack } from "@/lib/patterns/center-widen-stack";
import { proximityScaleColumn } from "@/lib/patterns/proximity-scale-column";
import { curtainReveal } from "@/lib/patterns/curtain-split-reveal";
import { scrollThemeFlip } from "@/lib/patterns/scroll-theme-flip";
import Nav from "./Nav";
import MapRange from "./MapRange";
import { Wordmark, SubBrand, BtnArrow, Close, Stars, Social, PartnerBadge, MiniMap, Mark } from "./art";
import { IMG, HERO, INTRO, STATS, TRIPS, REGIONS, TEAM, REVIEWS, PARTNERS, CONTACT, FOOTER } from "./content";

gsap.registerPlugin(ScrollTrigger);

const prevent = (e: React.MouseEvent) => e.preventDefault();

/* ---- masked line + word heading rise (words start x -30, y 2em, rotate .8 inside per-line masks) ---- */
function splitHeading(el: HTMLElement) {
  const text = el.textContent || "";
  el.textContent = "";
  const words = text.split(/\s+/).filter(Boolean).map((w) => {
    const s = document.createElement("span"); s.className = "tl-w"; s.textContent = w; el.appendChild(s); el.appendChild(document.createTextNode(" ")); return s;
  });
  const lines: HTMLElement[][] = [];
  let top = -1;
  words.forEach((w) => { if (!lines.length || Math.abs(w.offsetTop - top) > 4) { lines.push([]); top = w.offsetTop; } lines[lines.length - 1].push(w); });
  el.textContent = "";
  lines.forEach((ln) => {
    const mask = document.createElement("span"); mask.className = "tl-mask";
    const line = document.createElement("span"); line.className = "tl-line";
    ln.forEach((w, i) => { line.appendChild(w); if (i < ln.length - 1) line.appendChild(document.createTextNode(" ")); });
    mask.appendChild(line); el.appendChild(mask);
  });
  return { words, restore: () => { el.textContent = text; } };
}

function Featured() {
  const mask = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [vis, setVis] = useState(4);
  const [step, setStep] = useState(0);
  const drag = useRef({ down: false, x: 0, start: 0, moved: false });
  const n = TRIPS.length;
  const max = Math.max(0, n - vis);

  useEffect(() => {
    const m = () => {
      const w = innerWidth;
      setVis(w <= 767 ? 1 : w <= 991 ? 2 : w < 1280 ? 3 : 4);
      const s = track.current!.children;
      if (s.length > 1) setStep(Math.round((s[1] as HTMLElement).offsetLeft - (s[0] as HTMLElement).offsetLeft));
    };
    m(); addEventListener("resize", m);
    return () => removeEventListener("resize", m);
  }, []);
  useEffect(() => { setI((x) => Math.min(x, max)); }, [max]);

  const x = -Math.min(i, max) * step;
  const onDown = (e: React.PointerEvent) => {
    if (max === 0 || e.button !== 0) return;
    drag.current = { down: true, x: e.clientX, start: x, moved: false };
    track.current!.style.transition = "none";
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current; if (!d.down) return;
    const dx = e.clientX - d.x; if (Math.abs(dx) > 20) d.moved = true;
    let nx = d.start + dx; const minX = -max * step;
    if (nx > 0) nx *= 0.25; if (nx < minX) nx = minX + (nx - minX) * 0.25;
    track.current!.style.transform = `translate3d(${nx}px,0,0)`;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current; if (!d.down) return; d.down = false;
    track.current!.style.transition = "transform 300ms ease";
    const dx = e.clientX - d.x;
    if (d.moved && step) setI((v) => Math.max(0, Math.min(max, Math.round((-d.start - dx) / step))));
    track.current!.style.transform = "";
  };
  const cur = Math.min(i, max);
  return (
    <div className="tl-feat__gallery">
      <div className="tl-feat__mask" ref={mask} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}>
        <div className="tl-feat__track tl-stagger" ref={track} style={{ transform: `translate3d(${x}px,0,0)` }}>
          {TRIPS.map((t) => (
            <article key={t.title} className="tl-card tl-stagger__item">
              <a href="#" onClick={prevent} className="tl-card__base" draggable={false}>
                <img src={t.img} alt="" className="tl-card__img" draggable={false} />
                <span className="tl-card__over">
                  <span className="tl-card__t">{t.title}</span>
                  <span className="tl-card__p">{t.text}</span>
                  <span className="tl-card__price">{t.price} <em>sample price</em></span>
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
      {max > 0 && (
        <div className="tl-feat__controls">
          <button className={`tl-ig-btn${cur === 0 ? " is-disabled" : ""}`} aria-label="Previous trips" onClick={() => setI(Math.max(0, cur - 1))}><BtnArrow dir={-1} /></button>
          <button className={`tl-ig-btn${cur >= max ? " is-disabled" : ""}`} aria-label="Next trips" onClick={() => setI(Math.min(max, cur + 1))}><BtnArrow /></button>
          <div className="tl-ig-progress" aria-hidden="true">
            {TRIPS.map((_, j) => {
              const active = j >= cur && j <= cur + vis - 1;
              const current = j === Math.min(cur + Math.floor(vis / 2), n - 1);
              return <i key={j} style={{ opacity: current ? 1 : active ? 0.55 : 0.25 }} />;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Reviews() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [vis, setVis] = useState(3);
  useEffect(() => { const m = () => setVis(innerWidth <= 767 ? 1 : 3); m(); addEventListener("resize", m); return () => removeEventListener("resize", m); }, []);
  const max = REVIEWS.length - vis;
  return (
    <div className="tl-reviews">
      <div className="tl-reviews__head">
        <span className="tl-reviews__score">4.9</span>
        <span className="tl-reviews__meta"><b>Guest reviews</b><span><Stars /> <small>(sample)</small></span></span>
        <a href="#" onClick={prevent} className="tl-reviews__btn">Leave a review</a>
      </div>
      <div className="tl-reviews__wrap">
        {i > 0 && <button className="tl-reviews__arrow is-prev" aria-label="Previous reviews" onClick={() => setI(i - 1)}><svg viewBox="0 0 24 24" width="18" height="18"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>}
        <div className="tl-reviews__mask">
          <div className="tl-reviews__track" style={{ "--ri": Math.min(i, max), "--rv": vis } as CSSProperties}>
            {REVIEWS.map((r, j) => (
              <figure key={r.name} className={`tl-review${open === j ? " is-open" : ""}`}>
                <figcaption><b>{r.name}</b> <span className="tl-review__dot" aria-hidden="true" /><small>{r.ago} · Sample quote</small></figcaption>
                <Stars />
                <blockquote>{r.text}</blockquote>
                <button onClick={() => setOpen(open === j ? null : j)}>{open === j ? "Hide" : "Read more"}</button>
              </figure>
            ))}
          </div>
        </div>
        {i < max && <button className="tl-reviews__arrow is-next" aria-label="Next reviews" onClick={() => setI(i + 1)}><svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>}
      </div>
      <p className="tl-reviews__note">Sample quotes written for this design replica, not real guest reviews.</p>
    </div>
  );
}

function ContactOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open, onClose]);
  return (
    <div className={`tl-contact${open ? " is-open" : ""}`} aria-hidden={!open} role="dialog" aria-label="Contact Talus Mountain Guides" id="contact">
      <img src={IMG.contact} alt="" className="tl-contact__bg" />
      <button className="tl-contact__close" aria-label="Close contact" onClick={onClose} tabIndex={open ? 0 : -1}><Close /></button>
      <div className="tl-contact__content">
        <div className="tl-contact__grid">
          <div className="tl-contact__info">
            <h2 className="tl-h2 is-gold">{CONTACT.name}</h2>
            <p className="tl-p">{CONTACT.text}</p>
            <MiniMap />
            <p className="tl-eyebrow is-ash">{CONTACT.address}</p>
          </div>
          <form className="tl-contact__form" onSubmit={submit}>
            <h2 className="tl-h2">Get in touch</h2>
            <label>Name<input name="name" autoComplete="name" tabIndex={open ? 0 : -1} /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required tabIndex={open ? 0 : -1} /></label>
            <label>Message<textarea name="msg" rows={5} placeholder="Your message here." required tabIndex={open ? 0 : -1} /></label>
            <button type="submit" className="tl-btn-main is-wide" tabIndex={open ? 0 : -1}>Submit</button>
            <p className="tl-contact__sent" aria-live="polite">{sent ? "Thanks. This is a sample form, so nothing was sent." : ""}</p>
          </form>
        </div>
        <div className="tl-contact__foot"><span>{CONTACT.email}</span><span>{CONTACT.phone}</span><span className="tl-contact__sample">Sample contact details</span></div>
      </div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [contact, setContact] = useState(false);
  const [region, setRegion] = useState<string | null>(null);
  const [locked, setLocked] = useState<string | null>(null);
  const [mobileMap, setMobileMap] = useState(false);
  const lock = (on: boolean) => { document.documentElement.style.overflow = on ? "hidden" : ""; };
  const onMenu = useCallback((open: boolean) => lock(open), []);
  const openContact = useCallback(() => { setContact(true); lock(true); }, []);
  const closeContact = useCallback(() => { setContact(false); lock(false); }, []);

  useEffect(() => {
    const R = root.current!;
    const q = (s: string) => R.querySelector<HTMLElement>(s)!;
    const qa = (s: string) => [...R.querySelectorAll<HTMLElement>(s)];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 992px)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    R.classList.toggle("is-reduced", reduce);
    setMobileMap(innerWidth <= 768);

    /* page wipe: gold and dark panels cover the page, then leave to the left (.55s power3.out, dark first) */
    const wipe = q(".tl-wipe");
    const revealed = new Promise<void>((res) => {
      if (reduce) { wipe.style.display = "none"; res(); return; }
      const panels = qa(".tl-wipe i");
      gsap.set(panels, { xPercent: 0 });
      const tw = gsap.to(panels, { xPercent: -105, duration: 0.55, ease: "power3.out", stagger: { each: 0.06, from: "end" }, delay: 0.1, onComplete: () => { wipe.style.display = "none"; res(); } });
      kills.push(() => tw.kill());
    });

    /* masked heading words */
    const heads = qa(".tl-ah");
    if (reduce) heads.forEach((h) => h.classList.add("is-ready"));
    else {
      const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1500))]);
      let splits: ({ h: HTMLElement } & ReturnType<typeof splitHeading>)[] = [];
      const ready = fontsReady.then(() => {
        if (!alive) return;
        splits = heads.map((h) => ({ h, ...splitHeading(h) }));
        splits.forEach((s) => { gsap.set(s.words, { x: -30, y: "2em", rotate: 0.8 }); s.h.classList.add("is-ready"); });
      });
      kills.push(() => splits.forEach((s) => { gsap.killTweensOf(s.words); s.restore(); s.h.classList.remove("is-ready"); }));
      const both = Promise.all([ready, revealed]);
      both.then(() => {
        if (!alive) return;
        const heroS = splits.find((s) => s.h.classList.contains("tl-hero__h1"));
        if (heroS) gsap.to(heroS.words, { x: 0, y: 0, rotate: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 });
        const io = new IntersectionObserver((es) => es.forEach((e) => {
          if (!e.isIntersecting) return;
          const s = splits.find((x) => x.h === e.target); io.unobserve(e.target);
          if (s) gsap.to(s.words, { x: 0, y: 0, rotate: 0, duration: 1, ease: "power3.out", stagger: { each: Math.min(0.2, 1.6 / s.words.length) }, overwrite: true });
        }), { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });
        splits.forEach((s) => s !== heroS && io.observe(s.h));
        kills.push(() => io.disconnect());
      });
    }
    /* hero: pinned 4200px, layer 2 and 3 open from a centre slit (scrub 1.2) */
    if (desk) kills.push(centerWidenStack(q(".tl-hero"), [q(".tl-hero__layer.is-v2"), q(".tl-hero__layer.is-v3")], { distance: 4200, scrub: 1.2, reduced: reduce }));

    /* team column: pinned proximity scaling */
    const teamSlides = qa(".tl-team__slide");
    if (desk) {
      kills.push(proximityScaleColumn({ pin: q(".tl-team"), mask: q(".tl-team__mask"), track: q(".tl-team__track"), slides: teamSlides,
        cardH: () => Math.min(800, innerHeight), minScale: 0.5, falloff: 0.55, slowness: 3, eps: 1, reduced: reduce }));
    } else {
      kills.push(proximityScaleColumn({ pin: q(".tl-team__media"), mask: q(".tl-team__mask"), track: q(".tl-team__track"), slides: teamSlides,
        cardH: () => Math.round(q(".tl-team__mask").clientHeight * 0.72), minScale: 0.35, falloff: 0.4, slowness: 1.6, eps: 0.5, startHold: 0.07, reduced: reduce }));
    }

    /* curtain halves part from the centre at 40% in view */
    kills.push(curtainReveal(qa(".tl-curtain"), { threshold: 0.4, reduced: reduce }));

    /* dark to light theme past half the page */
    kills.push(scrollThemeFlip(R, { threshold: 0.5, cls: "is-light" }));

    /* stats count up (1500ms ease-out quad, 300ms apart) */
    const stats = q(".tl-stats");
    const nums = qa(".tl-stat__n");
    const fmt = (v: number, s: string) => v.toLocaleString("en-US") + s;
    if (!reduce) {
      nums.forEach((el) => { el.textContent = fmt(0, el.dataset.suf || ""); });
      const timers: ReturnType<typeof setTimeout>[] = []; const rafs: number[] = [];
      const io = new IntersectionObserver((es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        nums.forEach((el, k) => timers.push(setTimeout(() => {
          const to = +(el.dataset.count || 0), suf = el.dataset.suf || "", t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / 1500), e = 1 - Math.pow(1 - p, 2);
            el.textContent = fmt(Math.floor(e * to), suf);
            if (p < 1) rafs.push(requestAnimationFrame(tick)); else el.textContent = fmt(to, suf);
          };
          rafs.push(requestAnimationFrame(tick));
        }, k * 300)));
      }, { threshold: 0.3, rootMargin: "0px 0px -20% 0px" });
      io.observe(stats);
      kills.push(() => { io.disconnect(); timers.forEach(clearTimeout); rafs.forEach(cancelAnimationFrame); nums.forEach((el) => { el.textContent = fmt(+(el.dataset.count || 0), el.dataset.suf || ""); }); });
    }

    /* trip cards stagger in: from scale .7 and +-30px, 1s power3.out, .1 apart as they enter */
    const items = qa(".tl-stagger__item");
    if (!reduce) {
      items.forEach((el, k) => gsap.set(el, { opacity: 0, scale: 0.7, x: (k % 2 === 0 ? -1 : 1) * 30, y: (k % 3 === 0 ? -1 : 1) * 30 }));
      let queue: HTMLElement[] = [], raf = 0;
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) { queue.push(e.target as HTMLElement); io.unobserve(e.target); } });
        if (!raf) raf = requestAnimationFrame(() => {
          raf = 0; const b = queue.sort((a, c) => items.indexOf(a) - items.indexOf(c)); queue = [];
          gsap.to(b, { opacity: 1, x: 0, y: 0, scale: 1, duration: 1, ease: "power3.out", stagger: { each: 0.1 }, overwrite: true, clearProps: "transform" });
        });
      }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
      items.forEach((el) => io.observe(el));
      kills.push(() => { io.disconnect(); cancelAnimationFrame(raf); gsap.set(items, { clearProps: "all" }); });
    }

    /* map pins drop in when the map reaches 50% of the viewport */
    const pins = qa(".tl-pin");
    if (!reduce) {
      gsap.set(pins, { opacity: 0, y: 14, scale: 0.6, transformOrigin: "50% 80%", transformBox: "fill-box" });
      const st = ScrollTrigger.create({ trigger: q(".tl-map__svg"), start: "top 50%", once: true,
        onEnter: () => gsap.to(pins, { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out", stagger: 0.25, overwrite: "auto" }) });
      kills.push(() => st.kill());
    }

    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 400);
    addEventListener("load", refresh);
    document.fonts?.ready.then(() => { if (alive) refresh(); });
    kills.push(() => { clearTimeout(t); removeEventListener("load", refresh); });

    return () => { alive = false; kills.reverse().forEach((k) => k()); document.documentElement.style.overflow = ""; };
  }, []);

  useEffect(() => {
    if (!mobileMap) return;
    const off = (e: MouseEvent) => {
      const t = e.target as Element;
      if (!t.closest(".tl-map__panel") && !t.closest(".tl-region")) { setLocked(null); setRegion(null); }
    };
    document.addEventListener("click", off);
    return () => document.removeEventListener("click", off);
  }, [mobileMap]);

  const reg = REGIONS.find((r) => r.id === (locked ?? region));

  return (
    <div ref={root} className="talus" id="top">
      <div className="tl-wipe" aria-hidden="true"><i className="is-gold" /><i className="is-dark" /></div>
      <Nav onContact={openContact} onMenu={onMenu} />

      <main>
        {/* ---------- hero ---------- */}
        <section className="tl-hero" aria-label="Talus Mountain Guides">
          <div className="tl-hero__layer is-v1">
            <img src={IMG.hero[0]} alt="" className="tl-hero__img is-desk tl-kb" />
            <img src={IMG.heroM} alt="" className="tl-hero__img is-mob tl-kb" />
          </div>
          <div className="tl-hero__layer is-v2"><img src={IMG.hero[1]} alt="" className="tl-hero__img tl-kb is-b" /></div>
          <div className="tl-hero__layer is-v3"><img src={IMG.hero[2]} alt="" className="tl-hero__img tl-kb is-c" /></div>
          <div className="tl-hero__grad" />
          <h1 className="tl-hero__h1 tl-ah">{HERO.title}</h1>
        </section>

        {/* ---------- intro, stats, second intro ---------- */}
        <section className="tl-intro">
          <div className="tl-intro__grid">
            <div className="tl-cell is-text is-br is-bb"><h2 className="tl-h2 tl-ah">{INTRO.lead}</h2></div>
            <div className="tl-cell is-bb is-hide-m" />
            <div className="tl-cell is-hide-m" />
            <div className="tl-cell is-img is-bl">
              <div className="tl-curtain is-sq"><img src={IMG.intro1} alt="A guide on a rock spur above a mountain valley" /></div>
            </div>
          </div>

          <div className="tl-stats">
            {STATS.map((s) => (
              <div key={s.label} className="tl-stat">
                <div className="tl-stat__n tl-h1" data-count={s.value} data-suf={s.suffix}>{s.value.toLocaleString("en-US") + s.suffix}</div>
                <div className="tl-stat__b">
                  <div className="tl-eyebrow is-gold">{s.label}</div>
                  <p className="tl-p is-centre">{s.text}</p>
                </div>
              </div>
            ))}
            <p className="tl-stats__note">Sample figures for a fictional company.</p>
          </div>

          <div className="tl-intro__grid is-second">
            <div className="tl-cell is-br is-bb is-hide-m" />
            <div className="tl-cell is-text2 is-bb">
              <h2 className="tl-h2 tl-ah">{INTRO.title}</h2>
              {INTRO.body.map((p) => <p key={p} className="tl-p">{p}</p>)}
            </div>
            <div className="tl-cell is-img2">
              <div className="tl-curtain is-wide"><img src={IMG.intro2} alt="Two walkers heading up a green valley towards snowy peaks" /></div>
            </div>
            <div className="tl-cell is-bl is-hide-m" />
          </div>
        </section>

        {/* ---------- featured trips ---------- */}
        <section className="tl-feat">
          <div className="tl-combo">
            <h3 className="tl-eyebrow is-lg is-gold tl-ah">Trips worth checking out</h3>
            <h2 className="tl-h1 tl-ah">Featured Trips</h2>
          </div>
          <Featured />
        </section>

        {/* ---------- map ---------- */}
        <section className="tl-map">
          <div className="tl-combo">
            <h3 className="tl-eyebrow is-lg is-gold tl-ah">Where we guide</h3>
            <h2 className="tl-h1 tl-ah">Where we go in the Varden</h2>
          </div>
          <div className="tl-map__stage">
            <div className="tl-map__svgwrap">
              <MapRange active={locked} onEnter={(id) => { if (!mobileMap && !locked) setRegion(id); }} onPick={(id) => { setLocked(id); setRegion(id); }} />
            </div>
            <div className="tl-map__panel">
              <h3 className="tl-eyebrow is-sm is-gold">{reg ? reg.title : "Explore the map"}</h3>
              <p className="tl-p">{reg ? reg.text : mobileMap ? "Tap a region to see trips and details." : "Hover a region to see trips and details."}</p>
              {reg && <a href="#" onClick={prevent} className="tl-map__link">See trips in this region</a>}
            </div>
            <p className="tl-map__note">Invented range map drawn for this replica.</p>
          </div>
        </section>

        {/* ---------- team split gallery ---------- */}
        <section className="tl-team">
          <div className="tl-team__grid">
            <div className="tl-team__copy">
              <div className="tl-team__text">
                <h3 className="tl-eyebrow is-lg is-gold">{TEAM.eyebrow}</h3>
                <div className="tl-curtain is-text"><h2 className="tl-h2">{TEAM.text}</h2></div>
                <a href="#" onClick={prevent} className="tl-btn-resp">{TEAM.cta}</a>
              </div>
            </div>
            <div className="tl-team__media">
              <div className="tl-team__mask">
                <div className="tl-team__track">
                  {TEAM.slides.map((s) => (
                    <figure key={s.name} className="tl-team__slide">
                      <img src={s.img} alt={`${s.name}, ${s.role}`} />
                      <figcaption><b>{s.name}</b><span>{s.role}</span></figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- testimonials ---------- */}
        <section className="tl-testi">
          <div className="tl-combo">
            <h3 className="tl-eyebrow is-lg is-gold tl-ah">Testimonials</h3>
            <h2 className="tl-h1 tl-ah">Hear From Those Who&rsquo;ve Joined Us</h2>
          </div>
          <Reviews />
        </section>

        {/* ---------- partner marquee ---------- */}
        <section className="tl-partners" aria-label="Sample partners">
          <div className="tl-partners__mask">
            <div className="tl-partners__track">
              {[0, 1].map((g) => (
                <div key={g} className="tl-partners__group" aria-hidden={g === 1}>
                  {PARTNERS.map((p, i) => <PartnerBadge key={p} name={p} i={i} />)}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="tl-footer">
        <div className="tl-footer__mask">
          <div className="tl-footer__info">
            <div className="tl-footer__logos">
              <Wordmark sub="Guiding the Varden" />
              <span className="tl-footer__badge"><b>55</b><span>Years<br />guiding</span></span>
            </div>
            <div className="tl-footer__col">
              <strong>{FOOTER.company}</strong>
              <span>{FOOTER.address.map((a) => <span key={a}>{a}<br /></span>)}</span>
              <p>{FOOTER.blurb}</p>
              <a href="#" onClick={prevent} className="tl-legal">Members login</a>
            </div>
            <div className="tl-footer__col">
              <strong>Contact us</strong>
              <a href="#" onClick={prevent} className="tl-legal">{CONTACT.phone}</a>
              <span>{CONTACT.email}</span>
              <strong className="is-gap">Reservations and enquiries</strong>
              <span>{FOOTER.hours[0]}</span>
              <span className="tl-footer__social">
                {(["fb", "ig", "chat", "trip"] as const).map((k) => <a key={k} href="#" onClick={prevent} aria-label={`Sample ${k} link`}><Social kind={k} /></a>)}
              </span>
            </div>
          </div>
          <div className="tl-footer__brands">
            {FOOTER.brands.map((b) => <a key={b} href="#" onClick={prevent}><SubBrand name={b} /></a>)}
          </div>
          <div className="tl-footer__credits">
            <span>&copy; 2026 Talus Mountain Guides Ltd (sample). All rights reserved | <a href="#" onClick={prevent} className="tl-legal">Privacy &amp; cookies policy</a></span>
            <span className="tl-footer__note"><Mark size={14} /> {FOOTER.note}</span>
          </div>
        </div>
      </footer>

      <ContactOverlay open={contact} onClose={closeContact} />
    </div>
  );
}
