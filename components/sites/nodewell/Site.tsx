"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { particleGlobe } from "@/lib/patterns/particle-globe";
import { inkWipe } from "@/lib/patterns/ink-wipe";
import { percentLoader } from "@/lib/patterns/percent-loader";
import { dotGridRipple } from "@/lib/patterns/dot-grid-ripple";
import { driftCarousel, layerTilt } from "@/lib/patterns/drift-carousel";
import Nav, { Wordmark } from "./Nav";
import Method from "./Method";
import Audit from "./Audit";
import { Clock, DotBlob, DotCloud, Scramble, reducedMotion } from "./Bits";
import { CITIES, CLOSING, CONTACT, FOOTER, HERO, LINKS, MARKS, PHASES, QUOTES, SOCIAL } from "./content";

const no = (e: React.MouseEvent) => e.preventDefault();

function Loader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return percentLoader(el, {
      phases: PHASES.length, sessionKey: "nw_intro_seen",
      skip: reducedMotion() || matchMedia("(max-width: 767px)").matches || new URLSearchParams(location.search).get("intro") === "0",
      onDone,
    });
  }, [onDone]);
  return (
    <div ref={ref} className="nw-loader" aria-hidden="true">
      <div className="nw-loader__count"><span data-pl="count">000</span><span className="nw-loader__pct">%</span></div>
      <div className="nw-loader__phases">
        {PHASES.map((p, i) => (
          <div key={p.n} data-pl="phase" className={`nw-loader__ph${i === PHASES.length - 1 ? " is-last" : ""}`}><i /><span>{p.name}</span></div>
        ))}
      </div>
    </div>
  );
}

/* status badge over the globe: "online · bristol" scrambles, then resolves letter by letter */
function Status() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[], txt = Array.from(HERO.status);
    if (reducedMotion()) return;
    const POOL = "あいうえおかきくけこさしすせそ가나다라마바사人大小天地中";
    const done = kids.map(() => false), timers: number[] = [];
    timers.push(window.setTimeout(() => {
      kids.forEach((k, i) => {
        if (!/[a-z]/i.test(txt[i])) return;
        const spin = () => { if (done[i]) return; k.textContent = POOL[(Math.random() * POOL.length) | 0]; timers.push(window.setTimeout(spin, 70 + 40 * Math.random())); };
        spin();
      });
    }, 2850));
    kids.forEach((k, i) => timers.push(window.setTimeout(() => { done[i] = true; k.textContent = txt[i]; }, 3450 + 45 * i)));
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <div className="nw-status">
      <span className="nw-badge"><i className="nw-pulse" /><span ref={ref} aria-label={HERO.status}>{Array.from(HERO.status).map((c, i) => <span key={i} aria-hidden="true">{c}</span>)}</span></span>
    </div>
  );
}

function Quote({ q, expanded, onToggle }: { q: (typeof QUOTES)[number]; expanded: boolean; onToggle: () => void }) {
  const zone = useRef<HTMLDivElement>(null), card = useRef<HTMLElement>(null), src = useRef<HTMLDivElement>(null);
  const stars = useRef<HTMLParagraphElement>(null), text = useRef<HTMLParagraphElement>(null), foot = useRef<HTMLElement>(null);
  const long = q.text.length > 110;
  useEffect(() => {
    if (!zone.current || matchMedia("(hover: none)").matches) return;
    return layerTilt(zone.current, [[card.current, 0.22], [src.current, 0.05], [stars.current, 0.07], [text.current, 0.1], [foot.current, 0.06]], { reduced: reducedMotion() });
  }, []);
  // clamp to three lines; expanding tweens the quote and the card together (0.6 s expo.inOut)
  const first = useRef(true);
  useEffect(() => {
    const t = text.current, c = card.current;
    if (!t || !c || !long) return;
    const lh = parseFloat(getComputedStyle(t).lineHeight) * 3;
    if (first.current || reducedMotion()) { first.current = false; t.style.maxHeight = expanded ? "" : `${lh}px`; return; }
    const h0 = c.offsetHeight;
    t.style.maxHeight = "none";
    const full = t.offsetHeight, hFull = c.offsetHeight;
    t.style.maxHeight = `${lh}px`;
    const hClamp = c.offsetHeight;
    t.style.maxHeight = `${expanded ? lh : full}px`;
    c.style.height = `${h0}px`;
    gsap.timeline({ onComplete: () => { c.style.height = ""; if (expanded) t.style.maxHeight = ""; } })
      .to(c, { height: expanded ? hFull : hClamp, duration: 0.6, ease: "expo.inOut" }, 0)
      .to(t, { maxHeight: expanded ? full : lh, duration: 0.6, ease: "expo.inOut" }, 0);
  }, [expanded, long]);
  const initials = q.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("");
  return (
    <div ref={zone} className="nw-q">
      <article ref={card} className={`nw-q__card${long ? " is-long" : ""}`} onClick={long ? onToggle : undefined} data-cursor-hover>
        <div ref={src} className="nw-q__src"><span className="nw-q__mark" aria-hidden="true">“</span><span>sample quote</span></div>
        <p ref={stars} className="nw-q__stars" aria-label="5 out of 5 stars (sample)">★★★★★</p>
        <p ref={text} className="nw-q__text">“{q.text}”</p>
        {long && <span className="nw-q__more">{expanded ? "← click to collapse" : <Scramble text="click to read more →" cycles={8} cycleMs={50} stagger={20} />}</span>}
        <footer ref={foot} className="nw-q__foot"><span className="nw-q__av" aria-hidden="true">{initials}</span><span className="nw-q__who">{q.name} <i>·</i> {q.role}</span></footer>
      </article>
    </div>
  );
}

function Carousel() {
  const row = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => { if (row.current) return driftCarousel(row.current, { loop: 50, reduced: reducedMotion() }); }, []);
  return (
    <div className="nw-car" data-hero-carousel aria-label="Sample client quotes, written for this replica">
      <div ref={row} className="nw-car__row">
        {[0, 1].map((d) => QUOTES.map((q, i) => <Quote key={`${d}-${i}`} q={q} expanded={open === i} onToggle={() => setOpen((o) => (o === i ? null : i))} />))}
      </div>
    </div>
  );
}

function Stats() {
  return (
    <div className="nw-stats" data-hero-stats>
      <div className="nw-marks" aria-hidden="true">
        <div className="nw-marks__row">{[0, 1, 2, 3].map((k) => MARKS.map((m, i) => <span key={`${k}-${i}`} className={`nw-mark nw-mark--${m.s}`}>{m.t}</span>))}</div>
      </div>
      <div className="nw-stats__pill">
        <div className="nw-stats__in">
          {HERO.stats.map((s) => <span key={s} className="nw-stats__item">{s}<i aria-hidden="true">·</i></span>)}
          <span className="nw-stats__item"><b className="nw-star" aria-hidden="true">★</b>{HERO.rating}<small>sample rating</small></span>
        </div>
        <svg className="nw-stats__frame" preserveAspectRatio="none" aria-hidden="true">
          <rect x="0" y="0" width="100%" height="100%" rx="8" ry="8" className="nw-stats__edge" />
          <rect x="0" y="0" width="100%" height="100%" rx="8" ry="8" pathLength={100} className="nw-stats__spark" />
        </svg>
      </div>
    </div>
  );
}

function Hero({ ready }: { ready: boolean }) {
  const sec = useRef<HTMLElement>(null), box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const globe = useRef<ReturnType<typeof particleGlobe> | null>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    if (!box.current || !cv.current) return;
    const g = particleGlobe(box.current, cv.current, { mask: "/nodewell/land.png", cities: CITIES, links: LINKS, reduced: reducedMotion(), onReady: () => setLit(true) });
    globe.current = g;
    return () => { g.destroy(); globe.current = null; };
  }, []);
  useEffect(() => { globe.current?.setEnabled(ready); }, [ready]);
  // desktop entrance after the loader: words unblur (1.2 s, 1.2 s spread), stats and quotes rise 24px
  useEffect(() => {
    const s = sec.current;
    if (!s || reducedMotion() || matchMedia("(max-width: 767px)").matches) return;
    gsap.registerPlugin(SplitText);
    const h = s.querySelector<HTMLElement>(".nw-hero__title"), p = s.querySelector<HTMLElement>(".nw-hero__sub");
    if (!h || !p) return;
    gsap.set([h, p], { opacity: 0 });
    gsap.set(["[data-hero-stats]", "[data-hero-carousel]"], { y: 24, opacity: 0 });
    if (!ready) return;
    const a = SplitText.create(h, { type: "words" }), b = SplitText.create(p, { type: "words" });
    gsap.set([h, p], { opacity: 1 });
    gsap.set([...a.words, ...b.words], { opacity: 0, filter: "blur(10px)" });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    const word = { opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: { amount: 1.2, from: "start" as const } };
    tl.to(a.words, word, 0.6).to(b.words, word, 1.4)
      .to("[data-hero-stats]", { y: 0, opacity: 1, duration: 1.2 }, 2)
      .to("[data-hero-carousel]", { y: 0, opacity: 1, duration: 1.2 }, 2.6)
      .call(() => { gsap.set([...a.words, ...b.words], { clearProps: "filter" }); });
    return () => { tl.kill(); a.revert(); b.revert(); };
  }, [ready]);
  return (
    <section ref={sec} className="nw-hero" id="top">
      <div ref={box} className={`nw-globe${lit ? " is-lit" : ""}`}>
        <canvas ref={cv} aria-label="A dotted globe with lines from Bristol and Toronto to client offices" role="img" />
        {lit && ready && <div className="nw-globe__frame"><Status /></div>}
      </div>
      <div className="nw-hero__copy">
        <h1 className="nw-hero__title nw-h-xl">{HERO.title}</h1>
        <p className="nw-hero__sub">{HERO.sub}</p>
        <Stats />
        <Carousel />
      </div>
    </section>
  );
}

function Chrome({ light }: { light: boolean }) {
  const bar = useRef<HTMLSpanElement>(null), num = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const tick = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (num.current) num.current.textContent = `${String(Math.round(p * 100)).padStart(3, "0")}%`;
      if (bar.current) bar.current.style.transform = `translate(-50%, ${p * 56}px)`;
    };
    tick();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    return () => { removeEventListener("scroll", tick); removeEventListener("resize", tick); };
  }, []);
  return (
    <>
      <button type="button" className="nw-lang" aria-label="Language: English (sample)">en</button>
      <div className={`nw-scroll${light ? " is-light" : ""}`} aria-hidden="true">
        <div className="nw-scroll__line"><span ref={bar} /></div>
        <span ref={num} className="nw-scroll__num">000%</span>
      </div>
      <a href="/" className="nw-replica">
        <span className="nw-replica__mark">ML</span>
        <span className="nw-replica__txt"><b>motion library</b><small>design replica ↗</small></span>
      </a>
    </>
  );
}

const Icon = ({ k }: { k: string }) => {
  const p: Record<string, string> = {
    email: "M4 6h16v12H4zM4 7l8 6 8-6",
    phone: "M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z",
    linkedin: "M5 9v10M5 5v.5M9.5 19v-6a3 3 0 0 1 6 0v6M9.5 9.5V19",
    instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM17 6.5v.5",
    facebook: "M14 21v-8h3l.5-3H14V8.5c0-1 .4-1.5 1.5-1.5H17.5V4.2A20 20 0 0 0 15 4c-2.5 0-4 1.5-4 4.2V10H8v3h3v8",
    youtube: "M3 8.5c0-2 1-3 3-3.2C8 5.1 10 5 12 5s4 .1 6 .3c2 .2 3 1.2 3 3.2v7c0 2-1 3-3 3.2-2 .2-4 .3-6 .3s-4-.1-6-.3c-2-.2-3-1.2-3-3.2zM10 9v6l5-3z",
    x: "M4 4l16 16M20 4L4 20",
  };
  return <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={p[k]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
};

function Closing() {
  return (
    <section className="nw-close" id="contact">
      <div className="nw-contact">
        <span className="nw-label">[ <Scramble text={CONTACT.label} /> ]</span>
        <div className="nw-contact__grid">
          {CONTACT.cards.map((c) => (
            <a key={c.kind} href={c.href} onClick={c.href === "#" ? no : undefined} className="nw-ccard" data-cursor-hover>
              <span className="nw-ccard__ic"><Icon k={c.kind} /></span>
              <span className="nw-ccard__txt"><b>{c.title}</b><small>{c.line} · {c.value}</small></span>
              <span className="nw-ccard__go" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>
      <div className="nw-last">
        <DotCloud className="nw-last__cloud" count={4200} />
        <span className="nw-label">[ <Scramble text={CLOSING.label} /> ]</span>
        <h2 className="nw-last__title nw-h-feature">{CLOSING.lead} {CLOSING.rest} <em>{CLOSING.accent}<DotBlob accent /></em></h2>
      </div>
      <div className="nw-follow">
        <span className="nw-label">[ <Scramble text="follow" /> ]</span>
        <ul>{SOCIAL.map((s) => <li key={s}><a href="#" onClick={no}><Icon k={s} /><Scramble text={s} /></a></li>)}</ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="nw-foot">
      <div className="nw-foot__cols">
        {FOOTER.cols.map((c) => (
          <div key={c.h} className="nw-foot__col">
            <h3>{c.h}</h3>
            <ul>{c.links.map((l) => <li key={l}><a href="#" onClick={no}>{l}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="nw-foot__row">
        <div className="nw-foot__clocks">
          {FOOTER.clocks.map((c) => (
            <span key={c.city} className="nw-chip">{c.live && <i className="nw-pulse" />}<b>{c.city}</b> · {c.cc} · {c.role} · <Clock tz={c.tz} /></span>
          ))}
          <span className="nw-foot__stats">{FOOTER.stats.map((s, i) => <span key={s}>{i > 0 && " · "}<b>{s.split(" ")[0]}</b> {s.split(" ").slice(1).join(" ")}</span>)}</span>
        </div>
        <a href="#top" className="nw-foot__logo" aria-label="Back to top"><Wordmark /></a>
      </div>
      <div className="nw-foot__legal">
        <span>© 2026 Nodewell IT · fictional brand · built to keep working</span>
        <span className="nw-foot__links">{FOOTER.legal.map((l) => <a key={l} href="#" onClick={no}>{l}</a>)}</span>
      </div>
      <p className="nw-foot__note">{FOOTER.note}</p>
    </footer>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null), grid = useRef<HTMLCanvasElement>(null);
  const inkHost = useRef<HTMLDivElement>(null), methodBox = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [light, setLight] = useState(false);
  const done = useCallback(() => setReady(true), []);
  const onLight = useCallback((v: boolean) => setLight(v), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const R = reducedMotion();
    const kills: (() => void)[] = [];
    if (grid.current) kills.push(dotGridRipple(grid.current, { reduced: R }));
    if (!R) {
      const lenis = new Lenis({ lerp: 0.09, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis.destroy(); gsap.ticker.lagSmoothing(500, 33); });
    }
    return () => kills.forEach((k) => k());
  }, []);
  // the white of the routine floods up over the end of the hero (built after the rail's pin exists)
  useEffect(() => {
    if (!inkHost.current || !methodBox.current || reducedMotion()) return;
    const id = requestAnimationFrame(() => { ScrollTrigger.refresh(); });
    const kill = inkWipe(inkHost.current, methodBox.current, { color: "#FFFFFF" });
    return () => { cancelAnimationFrame(id); kill(); };
  }, []);

  return (
    <div ref={root} className={`nodewell${ready ? " is-ready" : ""}`}>
      <canvas ref={grid} className="nw-grid" aria-hidden="true" />
      <Nav shown={ready} />
      <Chrome light={light} />
      <main className="nw-main" style={{ visibility: ready ? "visible" : "hidden" }}>
        <div ref={inkHost} className="nw-inkhost"><Hero ready={ready} /></div>
        <div ref={methodBox}><Method onLight={onLight} /></div>
        <Audit />
        <Closing />
      </main>
      <Footer />
      {!ready && <Loader onDone={done} />}
    </div>
  );
}
