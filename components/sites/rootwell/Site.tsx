"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { focusLoopCarousel } from "@/lib/patterns/focus-loop-carousel";
import { blurLineSequence } from "@/lib/patterns/blur-line-sequence";
import { HERO, NAV, NAV_R, COURSES, DIFFERENT, SEQUENCE, SIDES, PROFILES, FAQ, CTA, FOOT } from "./content";

gsap.registerPlugin(ScrollTrigger, SplitText);

function Arrow() {
  return (
    <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
      <path d="M2 1v6.5h7.5M7 5l2.5 2.5L7 10" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
function Chevron({ dir = 1 }: { dir?: 1 | -1 }) {
  return <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>;
}
function Btn({ label, href = "#top", light }: { label: string; href?: string; light?: boolean }) {
  return (
    <a className={`rw-btn${light ? " -light" : ""}`} href={href}>
      <span className="rw-btn-t"><span data-l={label}>{label}</span></span>
      <span className="rw-btn-a"><Arrow /></span>
    </a>
  );
}
function Logo() {
  return <span className="rw-logo" aria-label="Rootwell Institute">RWI</span>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [diff, setDiff] = useState(0);
  const [faq, setFaq] = useState(-1);
  const [course, setCourse] = useState(0);
  const diffApi = useRef<{ go: (i: number) => void } | null>(null);

  useEffect(() => {
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      const raf = (t: number) => { lenis!.raf(t); id = requestAnimationFrame(raf); };
      let id = requestAnimationFrame(raf);
      lenis.on("scroll", ScrollTrigger.update);
      kills.push(() => { cancelAnimationFrame(id); lenis?.destroy(); });
    }
    (el as HTMLElement & { __lenis?: Lenis | null }).__lenis = lenis;

    // header ink follows the section under it (data-header light / dark)
    const header = el.querySelector<HTMLElement>(".rw-header")!;
    const zones = Array.from(el.querySelectorAll<HTMLElement>("[data-header]"));
    const onHead = () => {
      const y = 37;
      let tone = "dark";
      for (const z of zones) { const r = z.getBoundingClientRect(); if (r.top <= y && r.bottom > y) { tone = z.dataset.header!; break; } }
      header.dataset.tone = tone;
    };
    onHead(); addEventListener("scroll", onHead, { passive: true });
    kills.push(() => removeEventListener("scroll", onHead));

    // hero: photo slideshow standing in for the reference's film (crossfade with a slow push in)
    const slides = Array.from(el.querySelectorAll<HTMLElement>(".rw-hero-slide"));
    let si = 0;
    slides[0]?.classList.add("is-on");
    const sid = reduced ? 0 : window.setInterval(() => {
      slides[si].classList.remove("is-on"); si = (si + 1) % slides.length; slides[si].classList.add("is-on");
    }, 5200);
    kills.push(() => clearInterval(sid));

    // hero stats: each block rises in 1.2s after the last, its bar fills, the number counts up and three dots ping-pong
    const blocks = Array.from(el.querySelectorAll<HTMLElement>(".rw-stat"));
    const timers: number[] = [];
    const playBlock = (b: HTMLElement) => {
      const bar = b.querySelector<HTMLElement>(".rw-bar i")!;
      bar.style.transition = "none"; bar.style.width = "0%"; void bar.offsetWidth;
      bar.style.transition = "width 1.5s ease-in-out"; bar.style.width = "100%";
      const num = b.querySelector<HTMLElement>(".rw-num")!;
      const target = Number(num.dataset.target), suffix = num.dataset.suffix ?? "";
      const t0 = performance.now();
      const step = (t: number) => { const p = Math.min(1, (t - t0) / 2000); num.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : ""); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
      const dots = Array.from(b.querySelectorAll<HTMLElement>(".rw-dots i"));
      let i = 0, dir = 1;
      const tick = () => { dots.forEach((d, k) => d.classList.toggle("on", k <= i)); i += dir; if (i >= dots.length - 1) dir = -1; else if (i <= 0) dir = 1; timers.push(window.setTimeout(tick, 400)); };
      tick();
    };
    const mobile = innerWidth < 768;
    if (reduced) blocks.forEach((b) => { b.style.opacity = "1"; const n = b.querySelector<HTMLElement>(".rw-num")!; n.textContent = n.dataset.target! + (n.dataset.suffix ?? ""); });
    else if (!mobile) blocks.forEach((b, i) => timers.push(window.setTimeout(() => { b.classList.add("is-in"); timers.push(window.setTimeout(() => playBlock(b), 500)); }, 300 + i * 1200)));
    else {
      let k = 0;
      const cycle = () => { timers.forEach(clearTimeout); blocks.forEach((b) => b.classList.remove("is-in")); blocks[k].classList.add("is-in"); playBlock(blocks[k]); k = (k + 1) % blocks.length; };
      cycle(); const cid = window.setInterval(cycle, 5000); kills.push(() => clearInterval(cid));
    }
    kills.push(() => timers.forEach(clearTimeout));

    // courses: centre-focus loop with a header pill that matches the active card and a rolling unit counter
    const viewport = el.querySelector<HTMLElement>(".rw-courses-view")!;
    const track = el.querySelector<HTMLElement>(".rw-courses-track")!;
    const pill = el.querySelector<HTMLElement>(".rw-seminar")!;
    const count = pill.querySelector<HTMLElement>(".rw-count-v")!;
    let first = true;
    const car = focusLoopCarousel(viewport, track, {
      reduced,
      onActive: (i, card) => {
        pill.style.width = `${card.getBoundingClientRect().width}px`;
        setCourse(i);
        const v = String(COURSES.items[i].units);
        if (first || reduced) { count.textContent = v; first = false; return; }
        gsap.timeline().to(count, { yPercent: -100, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => { count.textContent = v; gsap.set(count, { yPercent: 100 }); } })
          .to(count, { yPercent: 0, opacity: 1, duration: 0.35, ease: "power2.out" });
      },
    });
    kills.push(car.destroy);

    // what sets us apart: lines leave upwards out of focus while the next slide's lines arrive out of depth
    const dslides = Array.from(el.querySelectorAll<HTMLElement>(".rw-dslide"));
    const splitCache = new Map<HTMLElement, HTMLElement[]>();
    const lines = (s: HTMLElement) => {
      if (!splitCache.has(s)) {
        const sp = new SplitText(s.querySelectorAll(".rw-dslide-title, .rw-dslide-text"), { type: "lines" });
        splitCache.set(s, sp.lines as HTMLElement[]);
      }
      return splitCache.get(s)!;
    };
    const titleBar = el.querySelector<HTMLElement>(".rw-ctl-title")!;
    const mainImg = el.querySelector<HTMLImageElement>(".rw-main img")!;
    let cur = 0, busy = false, auto = 0;
    const show = (ni: number) => {
      ni = (ni + dslides.length) % dslides.length;
      if (ni === cur || busy) return;
      busy = true;
      const out = dslides[cur], inn = dslides[ni];
      setDiff(ni);
      gsap.timeline({ defaults: { duration: 0.32, ease: "power3.inOut" } }).to(titleBar, { autoAlpha: 0, yPercent: 40 })
        .add(() => { titleBar.textContent = DIFFERENT.slides[ni].control; }).to(titleBar, { autoAlpha: 1, yPercent: 0 });
      gsap.to(mainImg, { autoAlpha: 0, duration: 0.32, ease: "power3.inOut", onComplete: () => { mainImg.src = DIFFERENT.slides[ni].img; gsap.to(mainImg, { autoAlpha: 1, duration: 0.34, ease: "power3.out" }); } });
      const ol = lines(out), il = lines(inn), ob = out.querySelector(".rw-btn"), ib = inn.querySelector(".rw-btn");
      inn.classList.add("is-active");
      gsap.set(inn, { autoAlpha: 0, yPercent: 6 });
      gsap.set(il, { opacity: 0, yPercent: 30, z: -120, rotateX: 10, filter: "blur(18px)" });
      if (ib) gsap.set(ib, { opacity: 0, yPercent: 35, filter: "blur(18px)" });
      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: () => {
        out.classList.remove("is-active"); gsap.set([...ol, ...il], { clearProps: "all" }); if (ob) gsap.set(ob, { clearProps: "all" }); if (ib) gsap.set(ib, { clearProps: "all" }); gsap.set(out, { clearProps: "opacity,visibility,transform" }); cur = ni; busy = false;
      } });
      tl.to(ol, { opacity: 0, yPercent: -25, z: -140, rotateX: -10, filter: "blur(12px)", duration: 0.36, stagger: 0.06 }, 0)
        .to(out, { autoAlpha: 0, duration: 0.28 }, 0)
        .to(inn, { autoAlpha: 1, yPercent: 0, duration: 0.32, ease: "power3.out" }, 0.12)
        .to(il, { opacity: 1, yPercent: 0, z: 0, rotateX: 0, filter: "blur(0px)", duration: 0.48, stagger: 0.07, ease: "power3.out" }, 0.18);
      if (ob) tl.to(ob, { opacity: 0, yPercent: -20, filter: "blur(12px)", duration: 0.28 }, 0.05);
      if (ib) tl.to(ib, { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.42, ease: "power3.out" }, 0.3);
      restart();
    };
    const restart = () => { clearInterval(auto); if (!reduced) auto = window.setInterval(() => show(cur + 1), 8000); };
    diffApi.current = { go: show };
    dslides[0].classList.add("is-active");
    restart();
    kills.push(() => clearInterval(auto));

    // pinned sequence of statements and feelings
    if (!reduced) {
      const sec = el.querySelector<HTMLElement>(".rw-seq")!;
      const texts = Array.from(sec.querySelectorAll<HTMLElement>(".rw-seq-p"));
      const bars = Array.from(sec.querySelectorAll<HTMLElement>(".rw-load i"));
      const words = Array.from(sec.querySelectorAll<HTMLElement>(".rw-word"));
      const ctx = gsap.context(() => {
        kills.push(blurLineSequence({
          root: sec, pin: sec.querySelector<HTMLElement>(".rw-seq-pin")!, counter: sec.querySelector<HTMLElement>(".rw-circle span")!, end: "+=4000",
          steps: [
            { type: "lines", el: texts[0], bar: bars[0], count: 1 },
            { type: "lines", el: texts[1], bar: bars[1], count: 2 },
            { type: "words", groups: [[words[2], words[3]], [words[1], words[4]], [words[0], words[5]]] },
            { type: "lines", el: texts[2], bar: bars[2], count: 3 },
          ],
        }));
      }, el);
      kills.push(() => ctx.revert());
    }

    // profile slider: 3.5 per view, arrows and a progress rule
    const pv = el.querySelector<HTMLElement>(".rw-prof-track")!;
    const prog = el.querySelector<HTMLElement>(".rw-prof-progress i")!;
    const onP = () => { const max = pv.scrollWidth - pv.clientWidth; prog.style.width = `${max > 0 ? Math.max(8, (pv.scrollLeft / max) * 100) : 100}%`; };
    pv.addEventListener("scroll", onP, { passive: true }); onP();
    kills.push(() => pv.removeEventListener("scroll", onP));

    // headings and blocks rise in once
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.2 });
    el.querySelectorAll("[data-rise]").forEach((n) => io.observe(n));
    kills.push(() => io.disconnect());

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const el = root.current!;
    const lenis = (el as HTMLElement & { __lenis?: Lenis | null }).__lenis;
    if (menu) lenis?.stop(); else lenis?.start();
  }, [menu]);

  const profStep = (d: number) => {
    const t = root.current!.querySelector<HTMLElement>(".rw-prof-track")!;
    const c = t.firstElementChild as HTMLElement;
    t.scrollBy({ left: d * (c.offsetWidth + 12), behavior: "smooth" });
  };

  return (
    <div className={`rootwell${menu ? " menu-open" : ""}`} ref={root} id="top">
      <header className="rw-header" data-tone="light">
        <a href="#top" className="rw-logo-link"><Logo /></a>
        <nav className="rw-links">{NAV.map((n) => <a key={n} href="#courses" className="rw-hlink">{n}</a>)}</nav>
        <div className="rw-right">
          {NAV_R.map((n) => <a key={n} href="#contact" className="rw-hlink">{n}</a>)}
          <a href="#top" className="rw-login"><Arrow /><span>Student Login</span></a>
        </div>
        <button className="rw-burger" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>
          <span className="rw-hlink">{menu ? "Close" : "Menu"}</span>
          <span className="rw-burger-lines"><i /><i /></span>
        </button>
      </header>
      <div className="rw-mmenu" aria-hidden={!menu}>
        <div className="rw-mmenu-list">{["Home", ...NAV.slice(0, 3), "About", "Articles", "Contact"].map((n) => <a key={n} href="#top" onClick={() => setMenu(false)}>{n}</a>)}</div>
        <div className="rw-mmenu-follow"><span>Follow Us</span><div>{FOOT.socials.map((s) => <a key={s} href="#top" className="rw-soc">{s}</a>)}</div></div>
        <Btn label="Student Login" light />
      </div>

      <main>
        <section className="rw-hero" data-header="light">
          <div className="rw-hero-bg">
            {HERO.slides.map((s, i) => (
              <picture className="rw-hero-slide" key={s}><source media="(max-width: 767px)" srcSet={HERO.slidesM[i]} /><img src={s} alt="" /></picture>
            ))}
            <div className="rw-hero-overlay" />
          </div>
          <div className="rw-hero-in">
            <div className="rw-stats">
              {HERO.stats.map((s, i) => (
                <div className="rw-stat" key={s.label}>
                  <div className="rw-bar"><i /></div>
                  <div className="rw-stat-label">{s.label}</div>
                  <div className="rw-stat-row">
                    <div className="rw-num" data-target={s.value} data-suffix={s.suffix ?? ""}>0</div>
                    <div className="rw-dots">{[0, 1, 2].map((k) => <i key={k} className={k <= i ? "on" : ""} />)}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rw-hero-bottom">
              <div className="rw-hero-left">
                <h1 className="rw-h1">{HERO.title}</h1>
                <p className="rw-hero-p">{HERO.text}</p>
              </div>
              <a href="#courses" className="rw-hero-btn"><span>{HERO.cta}</span><Arrow /></a>
            </div>
          </div>
        </section>

        <section className="rw-courses" id="courses" data-header="dark">
          <div className="rw-wrap rw-courses-head">
            <h2 className="rw-h2" data-rise>{COURSES.title}</h2>
            <Btn label={COURSES.cta} />
          </div>
          <div className="rw-slider">
            <div className="rw-seminar"><span>Seminars</span><span className="rw-count"><span className="rw-count-v">{COURSES.items[0].units}</span> Units</span></div>
            <div className="rw-courses-view">
              <div className="rw-courses-track">
                {COURSES.items.map((c, i) => (
                  <div className="rw-course" key={c.title} data-card data-units={c.units} aria-current={course === i}>
                    <div className="rw-course-card">
                      <div className="rw-course-img"><img src={c.img} alt="" draggable={false} /></div>
                      <div className="rw-course-title">{c.title}</div>
                    </div>
                    <div className="rw-module">
                      <div className="rw-module-label">Module Overview</div>
                      <p>{c.text}</p>
                      <a href="#courses" className="rw-module-link">Explore Course</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rw-diff" data-header="dark">
          <div className="rw-wrap">
            <h2 className="rw-h2 rw-center" data-rise>{DIFFERENT.title}</h2>
            <div className="rw-diff-flex">
              <div className="rw-diff-left">
                <div className="rw-controls">
                  <button aria-label="Previous" onClick={() => diffApi.current?.go(diff - 1)}><Chevron dir={-1} /></button>
                  <div className="rw-ctl-title">{DIFFERENT.slides[0].control}</div>
                  <button aria-label="Next" onClick={() => diffApi.current?.go(diff + 1)}><Chevron /></button>
                </div>
                <div className="rw-dslides">
                  {DIFFERENT.slides.map((s) => (
                    <div className="rw-dslide" key={s.control}>
                      <div className="rw-dslide-title">{s.title}</div>
                      <div className="rw-dslide-text">{s.text}</div>
                      <Btn label={DIFFERENT.cta} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="rw-diff-right">
                <div className="rw-thumbs">
                  {DIFFERENT.slides.map((s, i) => (
                    <button key={s.img} className={`rw-thumb${diff === i ? " is-active" : ""}`} onClick={() => diffApi.current?.go(i)} aria-label={s.control}><img src={s.img} alt="" /></button>
                  ))}
                </div>
                <div className="rw-main"><img src={DIFFERENT.slides[0].img} alt="" /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="rw-seq" data-header="light">
          <div className="rw-seq-pin">
            <div className="rw-seq-bg"><picture><source media="(max-width: 767px)" srcSet={SEQUENCE.bgM} /><img src={SEQUENCE.bg} alt="" /></picture><div /></div>
            <div className="rw-circle"><span>1</span></div>
            <div className="rw-seq-stage">
              <div className="rw-seq-box"><p className="rw-seq-p">{SEQUENCE.lines[0]}</p></div>
              <div className="rw-seq-box"><p className="rw-seq-p">{SEQUENCE.lines[1]}</p></div>
              <div className="rw-words">{SEQUENCE.words.map((w) => <div className="rw-word" key={w}><span>{w}</span><i /></div>)}</div>
              <div className="rw-seq-box"><p className="rw-seq-p">{SEQUENCE.lines[2]}</p></div>
            </div>
            <div className="rw-load">{[0, 1, 2].map((k) => <div key={k}><i /></div>)}</div>
          </div>
        </section>

        <section className="rw-sides" data-header="dark">
          <div className="rw-side -l">
            <div className="rw-side-title" data-rise>{SIDES.title}</div>
            <div className="rw-tags">{SIDES.tags.map((t) => <span key={t} className="rw-tag">{t}</span>)}</div>
          </div>
          <div className="rw-side -r">
            <div className="rw-md" data-rise>{SIDES.text}</div>
            <Btn label={SIDES.cta} />
          </div>
        </section>

        <section className="rw-prof" data-header="dark">
          <div className="rw-wrap rw-center rw-prof-head">
            <div className="rw-caption">{PROFILES.caption}</div>
            <h2 className="rw-h2" data-rise>{PROFILES.title}</h2>
          </div>
          <div className="rw-prof-track">
            {PROFILES.items.map((p) => (
              <article className="rw-pcard" key={p.name}>
                <div className="rw-pcard-in">
                  <img src={p.img} alt="" draggable={false} />
                  <span className="rw-sample">Sample profile</span>
                  <div className="rw-author">
                    <span className="rw-avatar"><img src={p.thumb} alt="" /></span>
                    <span><b>{p.name}</b><em>{p.role}</em></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="rw-wrap rw-prof-ctrl">
            <div className="rw-prof-progress"><i /></div>
            <p className="rw-prof-note">{PROFILES.note}</p>
            <div className="rw-arrows">
              <button aria-label="Previous" onClick={() => profStep(-1)}><Chevron dir={-1} /></button>
              <button aria-label="Next" onClick={() => profStep(1)}><Chevron /></button>
            </div>
          </div>
        </section>

        <section className="rw-faq" data-header="dark" id="contact">
          <div className="rw-faq-l">
            <h2 className="rw-faq-title" data-rise>{FAQ.title}</h2>
            <div className="rw-faq-help"><p>{FAQ.help[0]}</p><p>{FAQ.help[1]}</p><Btn label={FAQ.cta} /></div>
          </div>
          <div className="rw-faq-r">
            {FAQ.items.map((f, i) => (
              <div className={`rw-qa${faq === i ? " is-open" : ""}`} key={f.q}>
                <button className="rw-q" onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}><span>{f.q}</span><i /></button>
                <div className="rw-a"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="rw-cta" data-header="light">
          <picture className="rw-cta-bg"><source media="(max-width: 767px)" srcSet={CTA.bgM} /><img src={CTA.bg} alt="" /></picture>
          <p className="rw-cta-small">{CTA.small}</p>
          <h2 className="rw-cta-title" data-rise>{CTA.title}</h2>
          <a href="#contact" className="rw-btn -white"><span className="rw-btn-t"><span data-l={CTA.cta}>{CTA.cta}</span></span><span className="rw-btn-a"><Arrow /></span></a>
        </section>
      </main>

      <footer className="rw-foot" data-header="light">
        <div className="rw-foot-logo"><Logo /></div>
        <div className="rw-foot-col"><span>Discover</span>{FOOT.discover.map((d) => <a key={d} href="#top">{d}</a>)}</div>
        <div className="rw-foot-col"><span>Legals</span>{FOOT.legal.map((d) => <a key={d} href="#top">{d}</a>)}</div>
        <div className="rw-foot-soc">{FOOT.socials.map((s) => <a key={s} href="#top" className="rw-soc">{s}</a>)}</div>
        <div className="rw-foot-contact"><span>Contact</span>{FOOT.contact.map((c) => <p key={c}>{c}</p>)}</div>
        <p className="rw-foot-note">{FOOT.note}</p>
      </footer>
    </div>
  );
}
