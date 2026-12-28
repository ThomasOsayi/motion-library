"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { NAV, SLIDES, GALLERY, PLANS, LINES, AMENITIES, STEPS, QUOTES, FAQS, CONTACT } from "./content";
import { HookArrow, Icon, StepIcon, Cloud, Social, RoomLines } from "./art";
import { Scribble, scribbleCss, scribblesIn } from "@/lib/patterns/scribble-underline";
import { circleSwitch } from "@/lib/patterns/circle-switch";
import { galleryGather } from "@/lib/patterns/gather-gallery";
import { wobbleTrack } from "@/lib/patterns/wobble-track";
import { ringQuotes } from "@/lib/patterns/ring-quotes";

gsap.registerPlugin(ScrollTrigger);

function Btn({ label, href = "#tp-plan", dark, className = "", onClick }: { label: string; href?: string; dark?: boolean; className?: string; onClick?: React.MouseEventHandler }) {
  return (
    <a className={`tp-btn${dark ? " is-dark" : ""} ${className}`} href={href} onClick={onClick}>
      <span className="tp-ib is-left"><HookArrow /></span>
      <span className="tp-tb">{label}</span>
      <span className="tp-ib is-right"><HookArrow /></span>
    </a>
  );
}

function Slider({ items, render, per, className }: { items: number; render: (i: number) => React.ReactNode; per: () => number; className: string }) {
  const [i, setI] = useState(0);
  const [pp, setPp] = useState(3);
  const vp = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const r = () => setPp(per());
    r(); addEventListener("resize", r);
    return () => removeEventListener("resize", r);
  }, [per]);
  const max = Math.max(0, items - pp);
  const idx = Math.min(i, max);
  useEffect(() => {
    const t = track.current!, first = t.children[0] as HTMLElement | undefined;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    t.style.transform = `translate3d(${-idx * (first.offsetWidth + gap)}px,0,0)`;
  }, [idx, pp]);
  useEffect(() => {
    const el = vp.current!;
    let sx = 0, on = false;
    const d = (e: PointerEvent) => { on = true; sx = e.clientX; };
    const u = (e: PointerEvent) => { if (!on) return; on = false; const dx = e.clientX - sx; if (Math.abs(dx) > 40) setI((v) => Math.max(0, Math.min(max, Math.min(v, max) + (dx < 0 ? 1 : -1)))); };
    el.addEventListener("pointerdown", d); addEventListener("pointerup", u);
    return () => { el.removeEventListener("pointerdown", d); removeEventListener("pointerup", u); };
  }, [max]);
  return (
    <div className={`tp-slider ${className}`}>
      <div className="tp-slider-vp" ref={vp}>
        <div className="tp-slider-track" ref={track}>{Array.from({ length: items }, (_, k) => <div key={k} className={`tp-slide${k === idx ? " is-active" : ""}`}>{render(k)}</div>)}</div>
      </div>
      <div className="tp-slider-foot">
        <div className="tp-slider-arrows">
          <button type="button" aria-label="Previous slide" disabled={idx === 0} onClick={() => setI(Math.max(0, idx - 1))}><svg viewBox="0 0 20 20"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
          <button type="button" aria-label="Next slide" disabled={idx >= max} onClick={() => setI(Math.min(max, idx + 1))}><svg viewBox="0 0 20 20"><path d="m7.5 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
        </div>
        <ul className="tp-slider-pages">
          {Array.from({ length: max + 1 }, (_, k) => <li key={k}><button type="button" aria-label={`Go to slide ${k + 1}`} className={k === idx ? "is-active" : ""} onClick={() => setI(k)} /></li>)}
        </ul>
      </div>
    </div>
  );
}

function PlanCard({ p }: { p: (typeof PLANS)[number] }) {
  return (
    <div className="tp-card">
      <div className="tp-card-img">
        <div className="tp-card-tags">
          <div className="tp-avail"><span className="tp-avail-dot" />Available (sample)</div>
          <div className="tp-tag-row">
            <div className="tp-tag"><Icon k="bed" /> {p.beds} Bed</div>
            <div className="tp-tag"><Icon k="bath" /> {p.baths} Baths</div>
            <div className="tp-tag"><Icon k="ft" /> {p.ft} ft<sup>2</sup></div>
          </div>
        </div>
        <img src={p.img} alt={`Sample photo for the ${p.name} floor plan`} loading="lazy" />
      </div>
      <div className="tp-card-title-line">
        <div className="tp-card-title">{p.name}</div>
        <div className="tp-price"><Icon k="price" /><span>{p.price}</span></div>
      </div>
      <p className="tp-card-desc">{p.body}</p>
      <Btn label="Explore Details" />
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"hero" | "light" | "dark">("hero");
  const [menu, setMenu] = useState(false);
  const [slide, setSlide] = useState(0);
  const [zone, setZone] = useState<string | null>(null);
  const [bright, setBright] = useState(65);
  const [faq, setFaq] = useState(-1);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DESK = matchMedia("(min-width: 992px)").matches;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM && DESK) {
      lenis = new Lenis();
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // header colour mode follows the section under it
    const header = R.querySelector<HTMLElement>(".tp-header")!;
    const secs = [...R.querySelectorAll<HTMLElement>("[data-section]")];
    const onScroll = () => {
      const y = (header.offsetHeight || 80) + 1;
      let m: string | null = null;
      for (const s of secs) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) { m = s.dataset.section!; break; } }
      setMode((m as "hero" | "light" | "dark") ?? "light");
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    kills.push(scribblesIn(R));

    const thumbs = [...R.querySelectorAll<HTMLElement>(".tp-thumb")];
    const sw = circleSwitch({ current: R.querySelector(".tp-bg-current")!, next: R.querySelector(".tp-bg-next")!, thumbs, srcs: SLIDES.map((s) => s.img), onChange: (i) => { setSlide(i); setZone(null); } });
    kills.push(sw.kill);

    if (!RM) {
      const g = (c: string) => R.querySelector<HTMLElement>(`.tp-ph--${c}`)!;
      kills.push(galleryGather({ title: R.querySelector(".tp-middle")!, pin: R.querySelector(".tp-gallery")!, center: g("center"), left: [g("lt"), g("lm"), g("lb")], right: [g("rt"), g("rm"), g("rb")] }));
      const ap = R.querySelector<HTMLElement>(".tp-apartments")!;
      kills.push(wobbleTrack({
        section: ap, sticky: ap.querySelector(".tp-ap-sticky")!, title: ap.querySelector(".tp-ap-heading")!, track: ap.querySelector(".tp-ap-track")!,
        cards: [...ap.querySelectorAll<HTMLElement>(".tp-ap-track .tp-card")], bg: ap.querySelector<HTMLElement>(".tp-ap-bg"), scribbles: [...ap.querySelectorAll<HTMLElement>(".tp-ap-heading [data-scribble]")],
      }));
      const ctx = gsap.context(() => {
        // closer than you think: the photo settles from 1.15 while the clouds drift and the pin drops in
        const fs = R.querySelector<HTMLElement>(".tp-fs")!;
        gsap.fromTo(fs.querySelector(".tp-fs-img img"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: fs, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(fs.querySelectorAll(".tp-cloud"), { x: (i) => [-40, 30, -20][i] }, { x: (i) => [40, -40, 30][i], ease: "none", scrollTrigger: { trigger: fs, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(fs.querySelector(".tp-pin"), { y: -60, opacity: 0, duration: 0.9, ease: "back.out(2)", scrollTrigger: { trigger: fs, start: "top 40%" } });
        // the big CTA photo eases in under its lilac card
        const cta = R.querySelector<HTMLElement>(".tp-cta")!;
        gsap.fromTo(cta.querySelector(".tp-cta-bg img"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: cta, start: "top bottom", end: "top top", scrub: true } });
        gsap.from(cta.querySelector(".tp-cta-card"), { y: 80, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: cta, start: "top 55%" } });
        // sides: big photos rise into place
        R.querySelectorAll<HTMLElement>(".tp-side-big img").forEach((im) => gsap.fromTo(im, { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
      }, R);
      kills.push(() => ctx.revert());
    }

    // distance bars fill once
    const lines = R.querySelector<HTMLElement>(".tp-lines")!;
    const bars = [...lines.querySelectorAll<HTMLElement>(".tp-bar-on")];
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      bars.forEach((b, i) => { b.style.transition = "width 900ms cubic-bezier(0.22, 1, 0.36, 1)"; b.style.transitionDelay = `${i * 140}ms`; b.style.width = LINES[i].w; });
      io.disconnect();
    }), { threshold: 0.35 });
    io.observe(lines);
    kills.push(() => io.disconnect());

    const rq = ringQuotes([...R.querySelectorAll<HTMLElement>(".tp-author")], [...R.querySelectorAll<HTMLElement>(".tp-quote")]);
    kills.push(rq.kill);

    const lamp = R.querySelector(".tp-lamp-glow");
    const lio = new IntersectionObserver(([e]) => lamp?.classList.toggle("in-view", !!e?.isIntersecting), { threshold: 0.01 });
    if (lamp) lio.observe(lamp);
    kills.push(() => lio.disconnect());

    const refresh = () => ScrollTrigger.refresh();
    addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    kills.push(() => removeEventListener("load", refresh));
    return () => {
      kills.forEach((k) => k());
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const close = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest(".tp-menu-wrap")) setMenu(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [menu]);

  const toTop = (e: React.MouseEvent) => { e.preventDefault(); if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.6 }); else scrollTo({ top: 0, behavior: "smooth" }); };
  const t = bright / 100;

  return (
    <div ref={root} className={`tp is-${mode}`}>
      <style>{scribbleCss}</style>
      <header className="tp-header">
        <div className="tp-header-grid">
          <a href="#tp-top" className="tp-logo" onClick={toTop}>Twelve Pines</a>
          <div className="tp-menu-wrap">
            <div className={`tp-menu-fs${menu ? " is-open" : ""}`}>
              <div className="tp-menu-links">{NAV.map((n) => <a key={n} href="#tp-top" onClick={(e) => { e.preventDefault(); setMenu(false); }} className="tp-mlink">{n}</a>)}</div>
              <a href="#tp-footer" className="tp-contact-btn" onClick={() => setMenu(false)}>Contact</a>
            </div>
            <div className="tp-menu">
              <button type="button" className={`tp-menu-link${menu ? " is-open" : ""}`} onClick={() => setMenu(!menu)} aria-expanded={menu}>
                <span className="tp-burger"><i /><i /></span>
                <span>{menu ? "Close" : "Menu"}</span>
              </button>
              <a href="#tp-plan" className="tp-tour">Schedule a Tour</a>
            </div>
          </div>
          <div className="tp-apply"><Btn label="Apply Now" className="tp-btn--head" /></div>
        </div>
      </header>

      <main id="tp-top">
        <section className="tp-hero" data-section="hero" data-slide={slide} onMouseLeave={() => setZone(null)}>
          <div className="tp-hero-bg">
            <img className="tp-bg tp-bg-current" src={SLIDES[0].img} alt={SLIDES[slide].alt} fetchPriority="high" />
            <img className="tp-bg tp-bg-next" src={SLIDES[1].img} alt="" />
          </div>
          <div className="tp-hero-mask">
            {SLIDES.map((s, si) => (
              <svg key={si} className={`tp-zones${si === slide ? " is-on" : ""}`} viewBox="0 0 2000 1125" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <defs><radialGradient id="tp-glow"><stop offset="0" stopColor="#fff6b0" /><stop offset=".45" stopColor="#fff27d" stopOpacity=".55" /><stop offset="1" stopColor="#fff27d" stopOpacity="0" /></radialGradient></defs>
                {s.zones.map((z) => z.light ? (
                  <path key={z.id} d={z.d} className="tp-zone-light" style={{ fillOpacity: 0.2 + t * 0.7, filter: `drop-shadow(0 0 ${8 + t * 20}px rgba(255,242,125,${0.2 + t * 0.5}))` }} />
                ) : (
                  <path key={z.id} d={z.d} className={`tp-zone${zone === z.id ? " is-active" : ""}`} onMouseEnter={() => setZone(z.id)} onMouseLeave={() => setZone(null)} />
                ))}
              </svg>
            ))}
          </div>
          <div className="tp-hero-overlay" />
          <div className="tp-tips" aria-hidden="true">
            {SLIDES[slide].zones.filter((z) => !z.light).map((z) => (
              <div key={z.id} className={`tp-tip${zone === z.id ? " is-active" : ""}${z.flip ? " is-flip" : ""}`} style={{ left: `${z.tx}%`, top: `${z.ty}%` }}>
                <HookArrow /><span>{z.tip}</span>
              </div>
            ))}
          </div>
          <div className={`tp-bright${slide === 0 ? " is-on" : ""}`}>
            <Icon k="sun" className="tp-bright-icon" />
            <input className="tp-bright-range" type="range" min="0" max="100" value={bright} onChange={(e) => setBright(+e.target.value)} aria-label="Lamp brightness"
              style={{ background: `linear-gradient(to top, #fff 0%, #fff ${bright}%, rgba(255,255,255,.25) ${bright}%, rgba(255,255,255,.25) 100%)` }} />
          </div>
          <div className="tp-hero-wrap">
            <div className="tp-heading">
              <h1 className="tp-h1">Live <Scribble v={2} className="tp-scr-white">better,</Scribble><br />closer to Halden State</h1>
              <p className="tp-p">Freshly furnished and fully renovated. Minutes from the main quad. Designed for focused mornings, late nights and balanced student living.</p>
            </div>
            <div className="tp-thumbs">
              {SLIDES.map((s, i) => <button key={i} type="button" className="tp-thumb" aria-label={`Show photo ${i + 1}`}><span className="tp-thumb-media"><img src={s.img} alt="" /></span></button>)}
            </div>
          </div>
        </section>

        <section className="tp-dynamic" data-section="light">
          <div className="tp-middle"><h2 className="tp-h2 tp-second">Everything student<br />living <Scribble v={0}>should be</Scribble></h2></div>
          <div className="tp-gallery">
            <div className="tp-stage">
              {(["rt", "lt", "center", "lm", "rm", "lb", "rb"] as const).map((k) => (
                <div key={k} className={`tp-ph tp-ph--${k}`}><img src={GALLERY[k]} alt="" loading="lazy" /></div>
              ))}
            </div>
          </div>
        </section>

        <section className="tp-sides" data-section="light">
          <div className="tp-sides-row">
            <div className="tp-side-left">
              <h2 className="tp-h2 tp-smaller">Made for<br /><Scribble v={1}>everyday</Scribble> living</h2>
              <div className="tp-small">
                <div className="tp-small-img"><img src="/twelvepines/private.jpg" alt="A window desk with a globe lamp in soft light" loading="lazy" /></div>
                <div className="tp-caption"><span className="tp-dot" /><div><div className="tp-cap-title">Private space</div><div className="tp-cap-txt">Your own room to reset and focus</div></div></div>
              </div>
            </div>
            <div className="tp-side-big"><img src="/twelvepines/room-2.jpg" alt="A bright bedroom with a bench at the foot of the bed and a gallery wall" loading="lazy" /></div>
          </div>
          <div className="tp-sides-row tp-sides-row--b">
            <div className="tp-side-big"><img src="/twelvepines/aerial.jpg" alt="An aerial view of garden-style apartment buildings among trees" loading="lazy" /></div>
            <div className="tp-side-left">
              <div className="tp-small tp-small--right">
                <div className="tp-small-img"><img src="/twelvepines/shared.jpg" alt="Friends relaxing together on a rooftop lounge" loading="lazy" /></div>
                <div className="tp-caption"><span className="tp-dot" /><div><div className="tp-cap-title">Shared spaces</div><div className="tp-cap-txt">Room to connect, relax and live beyond your apartment</div></div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="tp-apartments" data-section="light" id="tp-plans">
          <div className="tp-ap-sticky">
            <div className="tp-ap-bg" />
            <div className="tp-ap-heading"><h2 className="tp-h2 tp-smaller">Where student life<br />feels <Scribble v={3}>balanced</Scribble></h2></div>
            <div className="tp-ap-viewport tp-only-desk"><div className="tp-ap-track">{PLANS.map((p) => <PlanCard key={p.name} p={p} />)}</div></div>
            <Slider className="tp-only-mob tp-ap-slider" items={PLANS.length} per={() => 1} render={(i) => <PlanCard p={PLANS[i]} />} />
          </div>
        </section>

        <section className="tp-fs" data-section="light">
          <div className="tp-fs-box">
            <h2 className="tp-h2 tp-white"><Scribble v={2} className="tp-scr-white">Closer</Scribble> than<br />you think</h2>
            <div className="tp-fs-items" aria-hidden="true">
              <Cloud className="tp-cloud tp-cloud--a" /><Cloud className="tp-cloud tp-cloud--b" /><Cloud className="tp-cloud tp-cloud--c" />
              <span className="tp-pin"><Icon k="pin" /></span>
            </div>
            <div className="tp-fs-img"><img src="/twelvepines/aerial.jpg" alt="An aerial view of the apartment community among trees" loading="lazy" /></div>
          </div>
        </section>

        <section className="tp-need" data-section="light">
          <div className="tp-wrap">
            <h2 className="tp-h2 tp-need-h">Everything you<br /><Scribble v={0}>need</Scribble>, within reach</h2>
            <div className="tp-need-sides">
              <div className="tp-lines">
                <p className="tp-p tp-black">From campus to everyday essentials, everything is closer than you think. (Sample walking times.)</p>
                <div className="tp-lines-list">
                  {LINES.map((l) => (
                    <div key={l.title} className="tp-line">
                      <div className="tp-line-top"><span>{l.title}</span><span className="tp-line-time">{l.time}</span></div>
                      <div className="tp-bar"><div className="tp-bar-on" /><div className="tp-bar-back" /></div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="tp-md">Planned around your routine, so everything feels easy and connected. From lectures to late night snacks, you are always close to what matters, without long commutes or planning around distance.</p>
            </div>
          </div>
        </section>

        <section className="tp-amen" data-section="light">
          <div className="tp-wrap tp-wrap--slider">
            <div className="tp-amen-head">
              <h2 className="tp-h2 tp-middle-spec">Just <Scribble v={0}>outside</Scribble><br />your door</h2>
              <Btn label="Discover Amenities" />
            </div>
            <Slider className="tp-amen-slider" items={AMENITIES.length} per={() => (innerWidth < 768 ? 1 : innerWidth < 992 ? 2 : 3)} render={(i) => (
              <div className="tp-amen-card">
                <img src={AMENITIES[i].img} alt={AMENITIES[i].title} loading="lazy" />
                <div className="tp-amen-shade" />
                <div className="tp-amen-over"><div className="tp-amen-title">{AMENITIES[i].title}</div><p className="tp-p">{AMENITIES[i].body}</p></div>
              </div>
            )} />
          </div>
        </section>

        <section className="tp-how" data-section="light" id="tp-plan">
          <div className="tp-wrap tp-basic tp-how-flex">
            <div className="tp-how-left">
              <div className="tp-how-sticky">
                <div><div className="tp-small-cap">Simple move-in</div><h2 className="tp-h2 tp-smaller">How it <Scribble v={1}>works</Scribble></h2></div>
                <div className="tp-how-cta tp-only-desk"><p className="tp-p tp-black">Sounds like a fit?<br />Apply now or book a tour.</p><Btn label="Schedule a Tour" /></div>
              </div>
            </div>
            <div className="tp-how-cards">
              {STEPS.map((s) => (
                <div key={s.title} className="tp-how-card" style={{ background: s.color }}>
                  <div className="tp-how-icon"><StepIcon k={s.icon} /></div>
                  <div><div className="tp-how-title">{s.title}</div><p className="tp-p tp-black">{s.body}</p></div>
                </div>
              ))}
            </div>
            <div className="tp-how-cta tp-only-mob"><p className="tp-p tp-black">Sounds like a fit?<br />Apply now or book a tour.</p><Btn label="Schedule a Tour" /></div>
          </div>
        </section>

        <section className="tp-testi" data-section="light">
          <div className="tp-wrap tp-basic">
            <h2 className="tp-h2 tp-bigger"><Scribble v={1}>Student</Scribble> stories<br />in their words</h2>
            <div className="tp-testi-cms">
              <div className="tp-authors">
                {QUOTES.map((q) => (
                  <button key={q.name} type="button" className="tp-author">
                    <span className="tp-author-circle" data-ring><img src={q.img} alt="" /></span>
                    <span className="tp-author-name">{q.name}</span>
                  </button>
                ))}
              </div>
              <div className="tp-quotes">{QUOTES.map((q) => <div key={q.name} className="tp-quote"><div className="tp-quote-txt">{q.text}</div></div>)}</div>
            </div>
            <p className="tp-sample-note">Sample quotes and stock portraits written for this design replica, not real residents.</p>
          </div>
        </section>

        <section className="tp-faqs" data-section="light">
          <div className="tp-wrap tp-basic">
            <div className="tp-faq-head"><h2 className="tp-h2 tp-smaller">Frequently asked questions</h2></div>
            <div className="tp-faq-sides">
              <div className="tp-faq-left">
                <div className="tp-faq-cap">Everything you might want to know before moving in.</div>
                <div className="tp-faq-bottom"><p className="tp-p tp-black">Did not find what you were<br />looking for?</p><Btn label="Explore FAQ" /></div>
              </div>
              <div className="tp-faq-list">
                {FAQS.map((f, i) => (
                  <div key={f.q} className={`tp-acc${faq === i ? " is-open" : ""}`} onClick={() => setFaq(faq === i ? -1 : i)}>
                    <div className="tp-acc-head"><div className="tp-acc-title">{f.q}</div><span className="tp-acc-icon" /></div>
                    <div className="tp-acc-body"><div><p>{f.a}</p></div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <section data-section="dark">
        <section className="tp-cta">
          <div className="tp-cta-abs">
            <div className="tp-cta-card">
              <div className="tp-cta-txt">Find your place.<br />Make it yours.</div>
              <div className="tp-cta-flex"><Btn label="Schedule a Tour" dark /><span className="tp-cta-icon"><StepIcon k="moon" /></span></div>
            </div>
          </div>
          <div className="tp-cta-bg"><img src="/twelvepines/lounge.jpg" alt="A lounge with armchairs and framed art" loading="lazy" /></div>
        </section>
        <footer className="tp-footer" id="tp-footer">
          <div className="tp-footer-wrap">
            <div className="tp-footer-top">
              <div className="tp-footer-cap"><div className="tp-cap-f">Twelve Pines</div><div className="tp-cap-f">Your space. <Scribble v={3}>Your pace.</Scribble></div></div>
              <div className="tp-footer-menu">
                <div><div className="tp-f-title">Discover</div><div className="tp-f-links">{["Apartments", "Amenities", "Location", "Gallery", "How to apply", "Contact"].map((l) => <a key={l} className="tp-f-link" href="#tp-top" onClick={(e) => e.preventDefault()}>{l}</a>)}</div></div>
                <div><div className="tp-f-title">Contact (sample)</div><div className="tp-f-links"><div className="tp-f-link">{CONTACT.address[0]}<br />{CONTACT.address[1]}</div><div className="tp-f-link">{CONTACT.phone}</div><div className="tp-f-link">{CONTACT.email}</div></div></div>
                <div><div className="tp-f-title">Office hours</div><div className="tp-f-links">{CONTACT.hours.map((h) => <div key={h} className="tp-f-link">{h}</div>)}</div></div>
                <div><div className="tp-f-title">Legal</div><div className="tp-f-links">{["Privacy Policy", "Accessibility", "Equal Housing", "Disclosures"].map((l) => <a key={l} className="tp-f-link" href="#tp-top" onClick={(e) => e.preventDefault()}>{l}</a>)}</div></div>
              </div>
            </div>
            <div className="tp-back">
              <a href="#tp-top" className="tp-f-link" onClick={toTop}>Back to top</a>
              <div className="tp-socials">{(["ig", "fb", "tt"] as const).map((k) => <a key={k} href="#tp-footer" onClick={(e) => e.preventDefault()} aria-label={`Social (sample) ${k}`}><Social k={k} /></a>)}</div>
            </div>
          </div>
          <div className="tp-ill"><RoomLines /></div>
          <div className="tp-last"><span>&copy; Twelve Pines Student Living (fictional)</span><span>Design replica after 21oaks.org</span><span>Photos: Unsplash</span></div>
        </footer>
      </section>
    </div>
  );
}
