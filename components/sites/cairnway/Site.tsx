"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { scrubSplit, loadSplit } from "@/lib/patterns/scrub-split";
import { ridgeParallax, ridgeIntro } from "@/lib/patterns/ridge-parallax";
import { driftDisc } from "@/lib/patterns/drift-disc";
import { shrinkStack } from "@/lib/patterns/shrink-stack";
import { foliagePart, keyframe, type Keys } from "@/lib/patterns/foliage-part";
import { TornEdge } from "@/lib/patterns/torn-edge";
import Nav from "./Nav";
import { Logo, Mark, Arrow, Check, UpArrow, Icon, Hiker, LineRange, MapDoodles, Flag, XMark, SmallArrow, Compass } from "./art";
import { IMG, HERO, SIGN, CONCERNS, OFFERS, PRINCIPLES, ABOUT, RESOURCES, CTA, FOOTER } from "./content";

gsap.registerPlugin(ScrollTrigger);

const v = (o: Record<string, string | number>) => o as CSSProperties;
const prevent = (e: React.MouseEvent) => e.preventDefault();

/** scroll-progress keyframe driver for one section (Webflow "while scrolling in view", smoothed) */
function sectionKeys(section: HTMLElement, smoothing: number, apply: (p: number) => void) {
  const k = 1 - smoothing;
  let p = 0, raf = 0, on = false, last = performance.now();
  const loop = (t: number) => {
    const dt = Math.min(64, t - last); last = t;
    const r = section.getBoundingClientRect(), vh = innerHeight;
    const target = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    p += (target - p) * (1 - Math.pow(1 - k, dt / 16.67));
    apply(p);
    raf = on ? requestAnimationFrame(loop) : 0;
  };
  const io = new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }, { rootMargin: "300px 0px" });
  io.observe(section);
  return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); };
}

function Principles() {
  const [i, setI] = useState(0);
  const n = PRINCIPLES.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % n), 6500);
    return () => clearTimeout(t);
  }, [i, n]);
  return (
    <div className="cw-quotes" aria-roledescription="carousel" aria-label="Our working principles">
      <button className="cw-quotes__btn is-prev" aria-label="Previous principle" onClick={() => go(-1)}><svg viewBox="0 0 12 22" width="12" height="22"><path d="M10 2L2 11l8 9" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
      <div className="cw-quotes__stage">
        {PRINCIPLES.map((q, j) => (
          <figure key={j} className={`cw-quote${j === i ? " is-on" : ""}`} aria-hidden={j !== i}>
            <blockquote>&ldquo;{q}&rdquo;</blockquote>
            <figcaption>Cairnway working principle {String(j + 1).padStart(2, "0")}</figcaption>
          </figure>
        ))}
      </div>
      <button className="cw-quotes__btn is-next" aria-label="Next principle" onClick={() => go(1)}><svg viewBox="0 0 12 22" width="12" height="22"><path d="M2 2l8 9-8 9" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
      <div className="cw-quotes__dots">{PRINCIPLES.map((_, j) => <button key={j} aria-label={`Principle ${j + 1}`} className={j === i ? "is-on" : ""} onClick={() => setI(j)} />)}</div>
    </div>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <div className="cw-contact" id="contact">
      <div className="cw-ccard-w">
        <h3 className="cw-h3 cw-split" data-split="chars">{CTA.card.title}</h3>
        <p className="cw-script cw-script--md cw-split" data-split="words">{CTA.card.script}</p>
        {CTA.card.text.map((t) => <p key={t} className="cw-contact__p">{t}</p>)}
        <div className="cw-contact__rows">
          <span>Contact us</span>
          {CTA.card.rows.map(([k, val]) => <span key={k}><em>{k}</em> <a href="#" onClick={prevent}>{val}</a></span>)}
        </div>
        <p className="cw-sample">Sample contact details.</p>
      </div>
      <form className="cw-form" onSubmit={submit}>
        <label>Name<input name="name" placeholder="Your name" autoComplete="name" /></label>
        <label>Phone<input name="phone" placeholder="+41  Your phone number" autoComplete="tel" /></label>
        <label>Email<input name="email" type="email" placeholder="Your e-mail*" autoComplete="email" required /></label>
        <label>Message<textarea name="msg" rows={3} placeholder="Your message*" required /></label>
        <label className="cw-form__check"><input type="checkbox" required /> I am not a robot</label>
        <button type="submit" className="cw-disc cw-disc--send"><span className="cw-disc__face">SEND</span></button>
        <p className="cw-form__note" aria-live="polite">{sent ? "Thank you. This is a sample form, so nothing was sent." : ""}</p>
      </form>
      <div className="cw-herewego"><SmallArrow className="cw-herewego__arrow" /><span className="cw-script">{CTA.hereWeGo}</span></div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const onMenu = useCallback((open: boolean) => { if (open) lenisRef.current?.stop(); else lenisRef.current?.start(); }, []);
  const [top, setTop] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const q = <T extends Element = HTMLElement>(s: string) => R.querySelector<T & HTMLElement>(s)!;
    const qa = (s: string) => [...R.querySelectorAll<HTMLElement>(s)];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 990px)").matches;
    const kills: (() => void)[] = [];
    R.classList.toggle("is-reduced", reduce);

    // Lenis on desktop only (the reference skips it under 990px): duration 2.3, expo out
    if (!reduce && desk) {
      const lenis = new Lenis({ duration: 2.3, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis.destroy(); lenisRef.current = null; });
    }

    // back-to-top button grows in after 5% of the page
    const onScroll = () => setTop(scrollY > (document.documentElement.scrollHeight - innerHeight) * 0.05);
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    /* ---------- page load: curtain lifts, nav unblurs, the landscape rises ---------- */
    const curtain = q(".cw-curtain");
    if (reduce) curtain.style.display = "none";
    else {
      const tl = gsap.timeline();
      tl.to(".cw-curtain__panel", { yPercent: -101, opacity: 0, duration: 0.5, ease: "power3.in" }, 0.15)
        .to(".cw-curtain__bg", { yPercent: -101, duration: 1, ease: "power3.out" }, 0.15)
        .set(curtain, { display: "none" })
        .fromTo(".cw-nav__bar", { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "power3.out", clearProps: "filter" }, 0.55);
      kills.push(() => tl.kill());
    }
    kills.push(ridgeIntro(q(".cw-stack"), { delay: 1.15, duration: 1, reduced: reduce }));

    // hero headline: chars drop from -100% (.4s, .05s apart) at .8s / 1s, then the script words at 1.2s (.2s apart)
    const d0 = reduce ? 0 : 0.15;
    kills.push(loadSplit(q(".cw-h1__l1"), { type: "chars", from: -100, delay: d0 + 0.8, each: 0.05, duration: 0.4, reduced: reduce }));
    kills.push(loadSplit(q(".cw-h1__l2"), { type: "chars", from: -100, delay: d0 + 1, each: 0.05, duration: 0.4, mask: true, reduced: reduce }));
    kills.push(loadSplit(q(".cw-h1__script"), { type: "words", from: -100, delay: d0 + 1.2, each: 0.2, duration: 0.7, reduced: reduce }));

    // hero parallax: far plane sinks 80%, the ridge 45%, the ledge stays; the disc lags (125%), the masthead strip rises
    kills.push(ridgeParallax(q(".cw-scene"), {
      reduced: reduce || !desk,
      layers: [{ el: q(".cw-l-far"), y: 80 }, { el: q(".cw-l-ridge"), y: 45 }, { el: q(".cw-l-front"), y: 0 }, { el: q(".cw-disc-w"), y: 125 }, { el: q(".cw-logos"), y: -70 }],
      fades: [{ el: q(".cw-l-ridge"), to: 0.5 }, { el: q(".cw-l-far"), to: 0.3 }, { el: q(".cw-hero__overlay"), to: 1 }, { el: q(".cw-logos"), to: 1 }],
    }));
    if (reduce || !desk) gsap.set([".cw-logos", ".cw-hero__overlay"], { opacity: 1 });
    kills.push(driftDisc(q(".cw-scene"), q(".cw-disc--hero"), { x: [-80, 80], y: [-120, 90], smoothing: 0.98, rest: [0.4, 0.5], tilt: 15, hoverTilt: 8, reduced: reduce || !desk }));

    /* ---------- scroll-scrubbed split headings (IX3 defaults: top bottom -> bottom 90%, scrub .8) ---------- */
    qa(".cw-split").forEach((el) => {
      const t = el.dataset.split as "chars" | "words";
      const script = el.classList.contains("cw-script");
      kills.push(scrubSplit(el, script
        ? { type: "words", from: 100, duration: 1, amount: 0.3, end: "top 80%", reduced: reduce }
        : t === "words" ? { type: "words", from: 100, duration: 0.25, amount: 0.1, reduced: reduce }
          : { type: "chars", from: 100, duration: 0.15, amount: 0.1, reduced: reduce }));
    });
    qa(".cw-split-drop").forEach((el) => kills.push(scrubSplit(el, { type: "words", mask: true, from: -100, duration: 0.25, each: 0.05, end: "bottom 100%", scrub: 0.9, reduced: reduce })));

    /* ---------- signpost: the post swings in, then the two concern cards slide in out of a blur ---------- */
    const sign = q(".cw-sign");
    if (!reduce && desk) {
      const head = q(".cw-sign__head"), post = q(".cw-post"), boards = q(".cw-post__boards");
      const L = q(".cw-scard.is-l"), Rr = q(".cw-scard.is-r"), path = q(".cw-sign__path");
      const K = {
        hs: [[0.15, 0.85], [0.4, 1]] as Keys, hy: [[0.15, 0], [0.4, 4]] as Keys,
        po: [[0.12, 0], [0.4, 1]] as Keys, pr: [[0.25, -30], [0.5, 0]] as Keys, ps: [[0.25, 0.95], [0.5, 1]] as Keys,
        lx: [[0.45, -30], [0.63, -12], [0.66, 0]] as Keys, lr: [[0.45, -2], [0.66, 2.909]] as Keys, lo: [[0.45, 0], [0.63, 1]] as Keys, lb: [[0.45, 10], [0.63, 0]] as Keys,
        rx: [[0.5, 30], [0.65, 0]] as Keys, rr: [[0.5, 3], [0.65, -4.6]] as Keys, ro: [[0.5, 0], [0.65, 1]] as Keys, rb: [[0.5, 12], [0.65, 0]] as Keys,
        dp: [[0.63, 0], [0.7, 1]] as Keys,
      };
      kills.push(sectionKeys(sign, 0.8, (p) => {
        head.style.transform = `translateY(${keyframe(p, K.hy)}rem) scale(${keyframe(p, K.hs)})`;
        post.style.opacity = String(keyframe(p, K.po));
        boards.style.transform = `rotateY(${keyframe(p, K.pr)}deg) scale(${keyframe(p, K.ps)})`;
        const lb = keyframe(p, K.lb), rb = keyframe(p, K.rb);
        L.style.transform = `translateX(${keyframe(p, K.lx)}%) rotate(${keyframe(p, K.lr)}deg)`;
        L.style.opacity = String(keyframe(p, K.lo)); L.style.filter = lb > 0.2 ? `blur(${lb.toFixed(1)}px)` : "";
        Rr.style.transform = `translateX(${keyframe(p, K.rx)}%) rotate(${keyframe(p, K.rr)}deg)`;
        Rr.style.opacity = String(keyframe(p, K.ro)); Rr.style.filter = rb > 0.2 ? `blur(${rb.toFixed(1)}px)` : "";
        path.style.opacity = String(keyframe(p, K.dp));
      }));
    }

    /* ---------- concerns: sticky cards that shrink to .5 and fade by half-way as the next covers them ---------- */
    kills.push(shrinkStack(qa(".cw-ccard"), { scaleTo: 0.5, fadeBy: 0.5, smoothing: 0.95, extra: [{ el: q(".cw-disc--prog"), fadeBy: 0.4 }], reduced: reduce }));

    /* ---------- about rows breathe 0.9 / 0.95 -> 1 -> 0.9 in a wave ---------- */
    if (!reduce) {
      const rows = qa(".cw-row");
      const RK: Keys[] = [[[0, 0.95], [0.3, 1], [0.6, 0.9]], [[0.1, 0.9], [0.4, 1], [0.7, 0.9]], [[0.2, 0.9], [0.5, 1], [0.8, 0.9]], [[0.4, 0.9], [0.6, 1], [0.9, 0.9]]];
      kills.push(sectionKeys(q(".cw-rows"), 0.5, (p) => rows.forEach((r, i) => { r.style.transform = `scale(${keyframe(p, RK[i]).toFixed(4)})`; })));
      // the hover picture leans with the pointer (-5 to 5 degrees across the row)
      rows.forEach((r) => {
        const mv = (e: PointerEvent) => { const b = r.getBoundingClientRect(); r.style.setProperty("--lean", `${(((e.clientX - b.left) / b.width) * 10 - 5).toFixed(2)}deg`); };
        r.addEventListener("pointermove", mv);
        kills.push(() => r.removeEventListener("pointermove", mv));
      });
    }

    /* ---------- forest: the bushes part and the badge fades in late, then they blur as the next section arrives ---------- */
    kills.push(foliagePart(q(".cw-forest"), {
      reduced: reduce, left: q(".cw-bush.is-l"), right: q(".cw-bush.is-r"), part: 50, smoothing: 0.5,
      keys: [{ el: q(".cw-disc--more"), k: [[0, 0], [0.4, 0], [0.74, 1]] }],
      blur: { els: [q(".cw-bush.is-l"), q(".cw-bush.is-r")], from: 0.62, to: 0.8, max: 8 },
    }));

    /* ---------- resources: "Come along" and its loop fade out and back in as the stack passes ---------- */
    if (!reduce) {
      const loop = q(".cw-come__loop"), word = q(".cw-come__word");
      kills.push(sectionKeys(q(".cw-res"), 0.5, (p) => {
        word.style.opacity = String(keyframe(p, [[0.45, 1], [0.55, 0]]));
        loop.style.opacity = String(keyframe(p, [[0.45, 1], [0.55, 0], [0.67, 0], [0.72, 1]]));
      }));
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    addEventListener("load", onLoad);
    kills.push(() => removeEventListener("load", onLoad));
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="cairnway" ref={root} id="top">
      <div className="cw-curtain" aria-hidden="true"><div className="cw-curtain__bg" /><div className="cw-curtain__panel"><Mark size={64} /></div></div>
      <Nav onMenu={onMenu} />

      <main>
        {/* ================= HERO ================= */}
        <section className="cw-hero">
          <div className="cw-hero__head">
            <h1 className="cw-h1" aria-label={`${HERO.l1} ${HERO.l2} ${HERO.script}`}>
              <span className="cw-h1__l1">{HERO.l1}</span>
              <span className="cw-h1__l2">{HERO.l2}</span>
              <span className="cw-h1__script">{HERO.script}</span>
            </h1>
          </div>
          <div className="cw-scene">
            <div className="cw-stack">
              <div className="cw-disc-w">
                <a href="#why" className="cw-disc cw-disc--hero"><span className="cw-disc__face">{HERO.disc[0]}<br />{HERO.disc[1]}</span></a>
              </div>
              <img className="cw-l cw-l-far" src={IMG.far} alt="" />
              <img className="cw-l cw-l-ridge" src={IMG.ridge} alt="Rocky alpine ridges above a green valley" />
              <div className="cw-l cw-l-front">
                <img src={IMG.front} alt="" />
                <Hiker className="cw-hiker" />
              </div>
              <div className="cw-hero__overlay" />
            </div>
            <div className="cw-logos">
              <span className="cw-logos__label">{HERO.featured}</span>
              <span className="cw-logos__rule" />
              <div className="cw-logos__row">{HERO.mastheads.map((m, i) => <span key={m} className={`cw-mast m${i}`}>{m}</span>)}</div>
              <span className="cw-logos__note">sample mastheads</span>
            </div>
          </div>
        </section>

        {/* ================= SIGNPOST ================= */}
        <section className="cw-sign" id="why">
          <TornEdge className="cw-torn" seed={5} fill="#fbf6f2" fibreColor="#e9e2d6" height={70} />
          <div className="cw-sign__sticky">
            <LineRange className="cw-sign__lines" />
            <div className="cw-sign__head">
              <h2 className="cw-h2 cw-split" data-split="chars">{SIGN.title}</h2>
              <p className="cw-sign__sub">{SIGN.sub}</p>
            </div>
            <div className="cw-post">
              <div className="cw-post__pole" />
              <div className="cw-post__boards">
                <div className="cw-board is-l"><span className="cw-board__tag">{SIGN.left.tag}</span><span className="cw-board__word">{SIGN.left.word}</span><i /><i /></div>
                <div className="cw-board is-r"><span className="cw-board__tag">{SIGN.right.tag}</span><span className="cw-board__word">{SIGN.right.word}</span><i /><i /></div>
              </div>
            </div>
            {SIGN.cards.map((c, i) => (
              <article key={c.n} className={`cw-scard ${i ? "is-r" : "is-l"}`}>
                <span className="cw-num">{c.n}</span>
                <h3 className="cw-scard__t">{c.title[0]}<br />{c.title[1]}</h3>
                <ul>{c.rows.map((r) => <li key={r}><Check />{r}</li>)}</ul>
                <Icon name={c.icon} className="cw-scard__icon" />
              </article>
            ))}
            <svg className="cw-sign__path" viewBox="0 0 600 400" aria-hidden="true"><path d="M250 0c-20 90 60 140 150 160s80 120-40 120-210-60-150-140 200 40 160 260" /></svg>
          </div>
        </section>

        {/* ================= CONCERNS ================= */}
        <section className="cw-concerns">
          <svg className="cw-dash cw-dash--c" viewBox="0 0 300 900" aria-hidden="true"><path d="M260 0C120 120 20 260 60 520s40 320 10 380" /></svg>
          <div className="cw-head">
            <p className="cw-script cw-split" data-split="words">{CONCERNS.script}</p>
            <h2 className="cw-h2 cw-h2--light cw-split" data-split="chars">{CONCERNS.title[0]}<br />{CONCERNS.title[1]}</h2>
            <p className="cw-lead">{CONCERNS.text[0]}<br />{CONCERNS.text[1]}</p>
          </div>
          <div className="cw-ccards">
            <a href="#" onClick={prevent} className="cw-disc cw-disc--prog"><span className="cw-disc__face">{CONCERNS.disc[0]}<br />{CONCERNS.disc[1]}</span></a>
            {CONCERNS.cards.map((c) => (
              <div key={c.n} className="cw-ccard">
                <article className={`cw-ccard__face t-${c.tone}`} style={v({ "--px": `${c.peak[0] * 100}%`, "--py": `${c.peak[1] * 100}%`, "--na": c.alpha })}>
                  <span className="cw-ccard__big" aria-hidden="true">{c.n}</span>
                  <img className="cw-ccard__img" src={c.img} alt="" loading="lazy" />
                  <span className="cw-ccard__line" aria-hidden="true" /><span className="cw-ccard__dot" aria-hidden="true" />
                  <div className="cw-ccard__txt">
                    <p className="cw-script cw-script--sm">{c.script}</p>
                    <h3 className="cw-h3">{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                  <a href="#" onClick={prevent} className="cw-ccard__more">LEARN MORE</a>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* ================= OFFERS ================= */}
        <section className="cw-offers" style={v({ "--grass": `url(${IMG.grass})` })}>
          <svg className="cw-dash cw-dash--o" viewBox="0 0 300 900" aria-hidden="true"><path d="M20 0c120 80 240 140 200 320S80 620 120 900" /></svg>
          <div className="cw-head">
            <p className="cw-script cw-split" data-split="words">{OFFERS.script}</p>
            <h2 className="cw-h2 cw-h2--light cw-split" data-split="chars">{OFFERS.title[0]}<br />{OFFERS.title[1]}</h2>
            <p className="cw-lead cw-split" data-split="words">{OFFERS.text}</p>
          </div>
          <div className="cw-ogrid">
            <img className="cw-cloth" src={IMG.cloth} alt="" loading="lazy" />
            <Compass className="cw-compass" />
            {OFFERS.cards.map((c, i) => (
              <a key={c.n} href="#" onClick={prevent} className={`cw-ocard t-${c.tone} o${i + 1}`}>
                <span className="cw-num">{c.n}</span>
                <Icon name={c.icon} className="cw-ocard__icon" />
                {c.badge && <span className="cw-ocard__badge">WATCH<br />INTRO</span>}
                <h4 className="cw-h4">{c.title.map((t, j) => <span key={j}>{t}<br /></span>)}</h4>
                <span className="cw-ocard__foot"><span>LEARN MORE</span><span className="cw-pill"><Arrow /></span></span>
              </a>
            ))}
          </div>
          <Principles />
          <img className="cw-clouds" src={IMG.clouds} alt="" loading="lazy" />
        </section>

        {/* ================= ABOUT ================= */}
        <section className="cw-about" style={v({ "--hills": `url(${IMG.hills})` })}>
          <div className="cw-about__in">
            <div className="cw-people">
              <figure className="cw-person a"><span className="cw-person__name">{ABOUT.names[0]}<SmallArrow /></span><img src="/cairnway/p1.jpg" alt="Sample portrait of a consultant" loading="lazy" /></figure>
              <figure className="cw-person b"><span className="cw-person__name">{ABOUT.names[1]}<SmallArrow /></span><img src="/cairnway/p2.jpg" alt="Sample portrait of a consultant" loading="lazy" /></figure>
            </div>
            <h2 className="cw-h2 cw-h2--light cw-h2--left cw-split" data-split="chars">{ABOUT.title}</h2>
            <p className="cw-about__p">{ABOUT.text}</p>
            <p className="cw-script cw-script--left cw-split" data-split="words">{ABOUT.script}</p>
            <div className="cw-rows">
              {ABOUT.rows.map((r, i) => (
                <div key={r.n} className={`cw-row t-${r.tone}`} tabIndex={0}>
                  <span className="cw-row__n">{r.n}</span>
                  <h4 className="cw-row__t">{r.title[0]}<br />{r.title[1]}</h4>
                  <p className="cw-row__tags">{r.tags.map((t) => <span key={t}>{t}<br /></span>)}</p>
                  <img className="cw-row__pic" src={CONCERNS.cards[i].img} alt="" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FOREST ================= */}
        <section className="cw-forest">
          <div className="cw-forest__sticky" style={v({ "--forest": `url(${IMG.forest})` })}>
            <svg className="cw-dash cw-dash--f" viewBox="0 0 800 400" aria-hidden="true"><path d="M0 60c160-40 300 10 420 30M520 60c-80 40-60 140 20 200s60 160 0 200" /></svg>
            <a href="#" onClick={prevent} className="cw-disc cw-disc--more"><span className="cw-disc__face">MORE ABOUT<br />CAIRNWAY</span></a>
            <img className="cw-bush is-l" src={IMG.bushL} alt="" loading="lazy" />
            <img className="cw-bush is-r" src={IMG.bushR} alt="" loading="lazy" />
          </div>
        </section>

        {/* ================= RESOURCES ================= */}
        <section className="cw-res">
          <div className="cw-res__grid">
            <div className="cw-res__head">
              <h2 className="cw-h2 cw-h2--light cw-h2--left cw-split" data-split="chars">{RESOURCES.title}</h2>
              <p>{RESOURCES.text}</p>
            </div>
            <div className="cw-rcards">
              {RESOURCES.cards.map((c, i) => (
                <a key={c.n} href="#" onClick={prevent} className={`cw-rcard t-${c.tone} r${i + 1}`}>
                  <span className="cw-num">{c.n}</span>
                  <h4 className="cw-h4">{c.title.map((t, j) => <span key={j}>{t}<br /></span>)}</h4>
                  <p>{c.text}</p>
                  <Icon name={c.icon} className="cw-rcard__icon" />
                  <span className="cw-ocard__foot"><span>LEARN MORE</span><span className="cw-pill"><Arrow /></span></span>
                </a>
              ))}
            </div>
          </div>
          <div className="cw-come" aria-hidden="true">
            <svg className="cw-come__loop" viewBox="0 0 260 360"><path d="M250 40c-40 40-120 60-150 20S110-10 130 60s-20 140-60 200-30 100 0 100" /></svg>
            <span className="cw-come__word cw-script">{RESOURCES.script[0]}<br />{RESOURCES.script[1]}</span>
          </div>
          <img className="cw-ledge" src={IMG.ledge} alt="" loading="lazy" />
        </section>

        {/* ================= CTA ================= */}
        <section className="cw-cta">
          <MapDoodles className="cw-cta__map" />
          <svg className="cw-dash cw-dash--cta" viewBox="0 0 1280 700" preserveAspectRatio="none" aria-hidden="true"><path d="M240 0c40 120 160 180 200 300s-40 160-180 200M640 420c120-60 200-80 260-60" /></svg>
          <div className="cw-cta__top">
            <h3 className="cw-h3 cw-split-drop">{CTA.title[0]}<br />{CTA.title[1]}</h3>
            <XMark className="cw-cta__x" />
            <p className="cw-cta__side">{CTA.side}</p>
          </div>
          <div className="cw-cta__big">
            <h2 className="cw-huge cw-split" data-split="chars">{CTA.big[0]}<br />{CTA.big[1]}<br /><em>{CTA.bigIt}</em></h2>
            <p className="cw-cta__sub cw-split" data-split="words">{CTA.sub}</p>
            <p className="cw-cta__go">{CTA.go}</p>
          </div>
          <div className="cw-summit">
            <svg className="cw-dash cw-dash--s" viewBox="0 0 400 300" aria-hidden="true"><path d="M380 0c10 80-40 100-120 100S150 120 150 220" /></svg>
            <span className="cw-summit__word" aria-hidden="true">{CTA.word}</span>
            <p className="cw-hand" aria-label={CTA.hand.join(" ")}><span>{CTA.hand[0]}</span><span>{CTA.hand[1]}</span><span>{CTA.hand[2]}</span><SmallArrow className="cw-hand__arrow" /></p>
            <Flag className="cw-flag" />
            <img className="cw-summit__img" src={IMG.summit} alt="A rocky summit rising out of the clouds" loading="lazy" />
          </div>
          <Contact />
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="cw-foot">
        <LineRange className="cw-foot__lines" />
        <p className="cw-foot__big">{FOOTER.big}</p>
        <nav className="cw-foot__nav" aria-label="Footer">{FOOTER.nav.map((n) => <a key={n} href="#" onClick={prevent}>{n}</a>)}</nav>
        <div className="cw-foot__row">
          <Logo dark sub />
          <p>{FOOTER.text}</p>
        </div>
        <div className="cw-foot__row cw-foot__row--b">
          <div className="cw-foot__social"><a href="#" onClick={prevent} aria-label="LinkedIn (sample)">in</a><a href="#" onClick={prevent} aria-label="Book (sample)"><Icon name="book" /></a></div>
          <div className="cw-foot__legal">{FOOTER.legal.map((l) => <a key={l} href="#" onClick={prevent}>{l}</a>)}</div>
        </div>
        <p className="cw-foot__note">{FOOTER.note}</p>
      </footer>

      <button className={`cw-top${top ? " is-on" : ""}`} aria-label="Back to top" onClick={() => (lenisRef.current ? lenisRef.current.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" }))}><UpArrow /></button>
    </div>
  );
}
