"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { NAV, MARQUEE, FACTS, STORIES, TOPICS, FAQ, LOCAL, NIGHTS, MEDIA } from "./content";
import { Star, ArrowUpRight, ArrowDown, Plus, HollowPint, MediaMark } from "./art";
import { fogBanks } from "@/lib/patterns/fog-bank";
import { decodeFacts } from "@/lib/patterns/decode-facts";
import { flashlight } from "@/lib/patterns/flashlight";
import { spiritPass } from "@/lib/patterns/spirit-pass";
import { caseFileTrack } from "@/lib/patterns/case-file-track";
import { focusIndex } from "@/lib/patterns/focus-index";
import { glitchBurst } from "@/lib/patterns/glitch-burst";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const phaseOf = (r: DOMRect) => clamp((innerHeight / 2 - r.top - r.height / 2) / ((innerHeight + r.height) / 2), -1, 1);

function Fog({ kind, dark }: { kind: "ambient" | "seam" | "crossing"; dark?: boolean }) {
  return (
    <div className={`fog-bank fog-bank--${kind}${dark ? " fog-bank--dark" : ""}`} aria-hidden="true">
      <span className="fog-wisp" />
      <span className="fog-wisp" />
      <span className="fog-wisp" />
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <div className="mf-faq">
      {FAQ.map((f, i) => (
        <FaqItem key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  );
}

function FaqItem({ q, a, open, onToggle }: { q: string; a: string[]; open: boolean; onToggle: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(open);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = box.current!, ans = body.current!;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm || !el.animate) { setShown(open); return; }
    const from = el.getBoundingClientRect().height;
    setShown(true);
    requestAnimationFrame(() => {
      const to = head.current!.getBoundingClientRect().height + (open ? ans.getBoundingClientRect().height : 0);
      el.style.overflow = "hidden";
      const h = el.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: open ? 620 : 420, easing: "cubic-bezier(.22,.8,.22,1)" });
      ans.animate(
        open
          ? [{ opacity: 0, transform: "translateY(-8px)", filter: "blur(4px)" }, { opacity: 1, transform: "translateY(2px)", filter: "blur(0)", offset: 0.75 }, { opacity: 1, transform: "none", filter: "blur(0)" }]
          : [{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: "translateY(-6px)", filter: "blur(3px)" }],
        { duration: open ? 550 : 260, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" },
      );
      h.onfinish = () => { el.style.overflow = ""; if (!open) setShown(false); };
    });
  }, [open]);
  return (
    <div ref={box} className="mf-faq-item" data-expanded={open}>
      <button ref={head} type="button" className="mf-faq-q" aria-expanded={open} onClick={onToggle}>
        {q}
        <span aria-hidden="true"><Plus /></span>
      </button>
      <div ref={body} className="mf-faq-a" hidden={!shown} inert={!open}>
        {a.map((p, i) => (i === a.length - 1 && a.length > 1 ? <p key={i}><strong>{p}</strong></p> : <p key={i}>{p}</p>))}
      </div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [box, setBox] = useState(false);
  const [boxShown, setBoxShown] = useState(false);
  const [night, setNight] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const [story, setStory] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const jumpRef = useRef<(y: number) => void>(() => {});
  const trackRef = useRef<ReturnType<typeof caseFileTrack> | null>(null);
  const [loading, setLoading] = useState(true);

  // menu / box office open and close keep the element mounted through the exit
  const [menuShown, setMenuShown] = useState(false);
  useEffect(() => {
    if (menu) { setMenuShown(true); return; }
    const t = setTimeout(() => setMenuShown(false), 600);
    return () => clearTimeout(t);
  }, [menu]);
  useEffect(() => {
    if (box) { setBoxShown(true); return; }
    const t = setTimeout(() => setBoxShown(false), 500);
    return () => clearTimeout(t);
  }, [box]);
  useEffect(() => {
    const R = root.current!;
    R.classList.toggle("menu-open", menu);
    R.classList.toggle("modal-open", box);
    document.documentElement.style.overflow = menu || box ? "hidden" : "";
    if (menu || box) lenisRef.current?.stop(); else lenisRef.current?.start();
  }, [menu, box]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setBox(false); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    const R = root.current!;
    let alive = true;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const TOUCH = matchMedia("(hover: none), (pointer: coarse)").matches;
    const small = () => innerWidth <= 760;
    const q = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!location.hash) scrollTo(0, 0);

    // loader: fonts + load + a 1.6s floor decide readiness, a 3.6s ceiling keeps anyone from waiting
    const intro = !RM && q.get("intro") !== "0";
    if (!intro) { setLoading(false); R.classList.remove("is-loading"); }
    else {
      const loader = R.querySelector<HTMLElement>(".mf-loader")!;
      const loaded = new Promise<void>((r) => (document.readyState === "complete" ? r() : addEventListener("load", () => r(), { once: true })));
      const floor = new Promise((r) => setTimeout(r, 1600));
      const ceiling = new Promise((r) => setTimeout(r, 3600));
      Promise.race([Promise.all([loaded, document.fonts?.ready, floor]), ceiling]).then(() => {
        if (!alive) return;
        loader.classList.add("is-parting");
        setTimeout(() => alive && R.classList.remove("is-loading"), 260);
        setTimeout(() => alive && setLoading(false), 1500);
      });
    }

    kills.push(fogBanks(R));
    kills.push(flashlight(R.querySelector<HTMLElement>(".mf-flashlight")!));
    const glitch = glitchBurst(R);
    kills.push(glitch.kill);
    const meter = R.querySelector<HTMLElement>('[data-topic="meter"]');
    const onMeter = () => glitch.fire(900);
    if (meter && !TOUCH) meter.addEventListener("pointerenter", onMeter);
    kills.push(() => meter?.removeEventListener("pointerenter", onMeter));

    const tickets = R.querySelector<HTMLElement>(".mf-tickets")!;
    kills.push(spiritPass(tickets, tickets.querySelector<HTMLElement>(".mf-button-large")!, { small }));

    const facts = R.querySelector<HTMLElement>(".mf-facts")!;
    if (!RM) kills.push(decodeFacts(facts, { ready: () => !R.classList.contains("is-loading") }));

    // word-by-word read of the intro statement
    const words = [...R.querySelectorAll<HTMLElement>(".mf-read .w")];

    // reveals run both ways: shown at 12% in view, reset only once fully out, remembering the edge it left by
    if (!RM) R.classList.add("motion-ready");
    const targets = R.querySelectorAll(".reveal, .mf-story-content");
    const enter = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")), { threshold: 0.12, rootMargin: "0px 0px -25px 0px" });
    const exit = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) return;
      e.target.classList.remove("in-view");
      e.target.classList.toggle("from-above", e.boundingClientRect.top < 0);
    }), { threshold: 0 });
    targets.forEach((t) => { enter.observe(t); exit.observe(t); });
    kills.push(() => { enter.disconnect(); exit.disconnect(); });

    const progress = R.querySelector<HTMLElement>(".mf-progress")!;
    const hero = R.querySelector<HTMLElement>(".mf-hero")!;
    const heroMedia = R.querySelector<HTMLElement>(".mf-hero-media")!;
    const heroTitle = R.querySelector<HTMLElement>(".mf-hero h1")!;
    const haunted = R.querySelector<HTMLElement>(".mf-haunted")!;
    const asterisk = R.querySelector<HTMLElement>(".mf-asterisk");
    const introEl = R.querySelector<HTMLElement>(".mf-intro")!;
    const readBlock = R.querySelector<HTMLElement>(".mf-read")!;
    const wordmark = R.querySelector<HTMLElement>(".mf-taproom-mark");
    const tapFrame = R.querySelector<HTMLElement>(".mf-taproom .mf-window");
    const windows = [...R.querySelectorAll<HTMLElement>(".mf-window")].map((f) => ({ f, m: f.querySelector("img") as HTMLElement }));
    const ticketBg = { f: tickets, m: R.querySelector<HTMLElement>(".mf-ticket-bg img")! };
    const sky = R.querySelector<HTMLElement>(".mf-story--sky")!;

    const stories = R.querySelector<HTMLElement>(".mf-stories")!;
    const pin = R.querySelector<HTMLElement>(".mf-stories-pin")!;
    const panels = [...R.querySelectorAll<HTMLElement>(".mf-story")];
    const track = caseFileTrack({
      section: stories, pin, track: R.querySelector<HTMLElement>(".mf-track")!, panels,
      media: panels.map((p) => [...p.querySelectorAll<HTMLElement>(".mf-story-bg")]),
      mist: R.querySelector<HTMLElement>(".mf-stories-pin > .fog-bank--crossing"),
      onChange: (i) => { setStory(i); pin.classList.toggle("history-active", i === 1); },
    });
    trackRef.current = track;
    const highlights = focusIndex(R.querySelector<HTMLElement>(".mf-highlights")!, { onEnter: (id) => id === "meter" && glitch.fire() });

    let heroH = 1, range = 1, scheduled = false;
    const fitHaunted = () => {
      haunted.style.fontSize = "";
      const cs = getComputedStyle(haunted);
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const w = ctx.measureText(haunted.textContent ?? "").width + (parseFloat(cs.letterSpacing) || 0) * ((haunted.textContent ?? "").length - 1);
      if (w > heroTitle.clientWidth) haunted.style.fontSize = `${(parseFloat(cs.fontSize) * heroTitle.clientWidth) / w}px`;
    };
    const measure = () => {
      fitHaunted();
      heroH = hero.offsetHeight;
      track.measure();
      range = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      tick();
    };
    const render = () => {
      scheduled = false;
      if (!alive) return;
      const y = Math.max(0, scrollY);
      progress.style.transform = `scaleX(${clamp(y / range)})`;
      if (RM) return;
      highlights.update();
      if (!TOUCH && y < heroH + 200) {
        heroMedia.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(${1 + y * 0.00008})`;
        heroTitle.style.translate = `0 ${y * 0.1}px`;
        heroTitle.style.opacity = String(clamp(1 - y / heroH));
      }
      if (wordmark) {
        const r = wordmark.getBoundingClientRect();
        if (r.bottom > -100 && r.top < innerHeight + 100) wordmark.style.rotate = `${(phaseOf(r) * 10).toFixed(2)}deg`;
      }
      if (small()) {
        track.reset(); pin.classList.remove("history-active");
        panels.forEach((p) => {
          const r = p.getBoundingClientRect();
          if (r.bottom < -100 || r.top > innerHeight + 100) return;
          const ph = phaseOf(r);
          p.querySelectorAll<HTMLElement>(".mf-story-bg").forEach((l) => { l.style.transform = `translate3d(0, ${ph * 36}px, 0)`; });
          (p.querySelector(".mf-story-num") as HTMLElement).style.transform = `translate3d(0, ${ph * -18}px, 0)`;
        });
        const r = sky.getBoundingClientRect();
        sky.style.setProperty("--beam", clamp((innerHeight - r.top) / (innerHeight + r.height) / 0.75).toFixed(3));
        [...windows, ticketBg].forEach((s) => {
          const r2 = s.f.getBoundingClientRect();
          if (r2.bottom < -100 || r2.top > innerHeight + 100) return;
          s.m.style.transform = `translate3d(0, ${phaseOf(r2) * Math.min(s === ticketBg ? 30 : 16, r2.height * 0.06)}px, 0)`;
        });
      } else {
        track.update(y);
        // case file 03: its light breaks the clouds once it settles and holds through the exit
        const start = track.top + track.travel * ((1 + 0.16) / 2), end = track.top + track.travel + pin.clientHeight * 0.5;
        sky.style.setProperty("--beam", clamp((y - start) / (end - start)).toFixed(3));
        if (tapFrame) {
          const r = tapFrame.getBoundingClientRect();
          const img = tapFrame.querySelector("img") as HTMLElement;
          if (r.bottom > -100 && r.top < innerHeight + 100) img.style.transform = `translate3d(0, ${(phaseOf(r) * r.height * 0.09).toFixed(1)}px, 0)`;
        }
      }
      const rr = readBlock.getBoundingClientRect();
      const read = clamp((innerHeight * 0.9 - rr.top) / (rr.height + innerHeight * 0.05));
      words.forEach((w, i) => w.classList.toggle("visible", read > i / words.length));
      const ir = introEl.getBoundingClientRect();
      if (asterisk && ir.top < innerHeight && ir.bottom > 0) asterisk.style.transform = `rotate(${(innerHeight - ir.top) * 0.065}deg)`;
    };
    const tick = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(render); } };

    // inertial wheel scroll on fine pointers (heavier than default: ~.28s to close 63% of the gap)
    let lenis: Lenis | null = null, raf = 0;
    if (!RM && !TOUCH) {
      lenis = new Lenis({ lerp: 0.058, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", tick);
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    jumpRef.current = (dest: number) => {
      dest = clamp(dest, 0, document.documentElement.scrollHeight - innerHeight);
      if (lenis) lenis.scrollTo(dest, { duration: clamp(0.9 + Math.abs(dest - scrollY) / 2500, 0.9, 2), easing: (t) => 1 - (1 - t) ** 4 });
      else scrollTo({ top: dest, behavior: RM ? "instant" : "smooth" });
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || !R.contains(a)) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      e.preventDefault();
      setMenu(false);
      jumpRef.current(el ? el.getBoundingClientRect().top + scrollY : 0);
    };
    R.addEventListener("click", onClick);

    measure();
    document.fonts?.ready.then(() => alive && measure());
    addEventListener("resize", measure);
    addEventListener("load", measure);
    addEventListener("scroll", tick, { passive: true });
    const ro = new ResizeObserver(() => { range = Math.max(1, document.documentElement.scrollHeight - innerHeight); track.measure(); });
    ro.observe(document.body);
    if (q.get("tickets") === "1") setTimeout(() => setBox(true), 600);

    return () => {
      alive = false;
      kills.forEach((k) => k());
      R.removeEventListener("click", onClick);
      removeEventListener("resize", measure);
      removeEventListener("load", measure);
      removeEventListener("scroll", tick);
      ro.disconnect();
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenisRef.current = null;
      document.documentElement.style.overflow = "";
    };
  }, []);

  const goStory = (i: number) => { const t = trackRef.current; if (t) jumpRef.current(t.offsetFor(i)); };
  const openBox = (e: React.MouseEvent) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); setMenu(false); setBox(true); setHeld(false); };

  return (
    <div ref={root} className="mf is-loading">
      {loading && (
        <div className="mf-loader" role="status" aria-live="polite">
          <div className="mf-loader-veil" aria-hidden="true" />
          <div className="mf-loader-lantern" aria-hidden="true" />
          <div className="mf-loader-fog mf-loader-fog--back" aria-hidden="true"><span /><span /></div>
          <div className="mf-loader-title" aria-hidden="true">
            <span className="mf-loader-word mf-loader-word--haunted">HAUNTED</span>
            <span className="mf-loader-word mf-loader-word--city">MARROW FLATS<Star /></span>
          </div>
          <div className="mf-loader-fog mf-loader-fog--front" aria-hidden="true"><span /><span /></div>
          <div className="mf-loader-foot">
            <p className="mf-loader-status">Gathering the mist<span className="mf-dots" aria-hidden="true"><i /><i /><i /></span></p>
            <div className="mf-loader-coords" aria-hidden="true">36°04′ N &nbsp; 113°27′ W</div>
            <div className="mf-loader-progress" aria-hidden="true"><span /></div>
          </div>
        </div>
      )}
      <div className="mf-flashlight" aria-hidden="true" />
      <div className="mf-progress" aria-hidden="true" />
      <div className="glitch" aria-hidden="true"><i /><i /><i /></div>

      <header className="mf-header">
        <a href="#mf-home" className="mf-brand" aria-label="Haunted Marrow Flats, back to the start"><HollowPint className="mf-brand-logo" /></a>
        <div className="mf-actions">
          <a className="mf-button mf-button-small" href="#mf-tickets" onClick={openBox}>Get tickets <span aria-hidden="true"><ArrowUpRight /></span></a>
          <button className="mf-menu-toggle" aria-expanded={menu} aria-controls="mf-nav" onClick={() => setMenu(!menu)}>
            <span className="mf-menu-lines" aria-hidden="true"><i /><i /></span>
            <span>{menu ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      {menuShown && (
        <nav id="mf-nav" className={`mf-nav${menu ? " is-open" : ""}`} aria-label="Site navigation">
          <div className="mf-nav-fog" aria-hidden="true"><span /><span /><span /></div>
          <div className="mf-nav-inner">
            <ol className="mf-nav-list">
              {NAV.map((n, i) => (
                <li key={n.href}>
                  <a href={n.href}>
                    <span className="mf-nav-index" aria-hidden="true">0{i + 1}</span>
                    <span className="mf-nav-label">{n.label}</span>
                    <span className="mf-nav-note">{n.note}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="mf-nav-footer">
              <a className="mf-button mf-nav-cta" href="#mf-tickets" onClick={openBox}>Get tickets <span aria-hidden="true"><ArrowUpRight /></span></a>
              <p className="mf-nav-meet">
                <span className="mf-nav-meet-label">Walks meet at</span>
                <strong>Hollow Pint, 214 Juniper Ave</strong>
                <a href="#mf-taproom">Directions <ArrowUpRight /></a>
              </p>
            </div>
          </div>
        </nav>
      )}

      <main>
        <section className="mf-hero" id="mf-home" aria-labelledby="mf-hero-title">
          <div className="mf-hero-media">
            <img src="/marrow/hero.jpg" alt="An old western main street of wooden storefronts under a full moon" fetchPriority="high" />
          </div>
          <div className="mf-hero-shade" aria-hidden="true" />
          <div className="mf-hero-topline">
            <a className="mf-hero-creator" href="#mf-creator">Experience by <strong>Dell Ashby</strong></a>
          </div>
          <h1 id="mf-hero-title">
            <span className="mf-haunted">HAUNTED</span>
            <span className="mf-city">MARROW FLATS<span className="mf-title-star" aria-hidden="true"><Star /></span></span>
          </h1>
          <div className="mf-hero-bottom">
            <div className="mf-hero-intro">
              <p>
                <span>A seventy five minute guided walk through Marrow Flats&rsquo; ghost stories, mining history and lights over the mesa.</span>
                <span>Starting at Hollow Pint.</span>
              </p>
            </div>
            <a href="#mf-about" className="mf-explore" aria-label="Explore the walk"><span className="mf-round-arrow" aria-hidden="true"><ArrowDown /></span></a>
          </div>
          <div className="mf-hero-coords" aria-hidden="true">36°04′ N &nbsp; 113°27′ W</div>
          <Fog kind="ambient" />
        </section>

        <div className="mf-marquee-shell">
          <div className="mf-marquee" aria-hidden="true">
            <div className="mf-marquee-track">
              {[...MARQUEE, ...MARQUEE].map((m, i) => (
                <span key={i} className="mf-marquee-item"><span>{m}</span><i><Star /></i></span>
              ))}
            </div>
          </div>
        </div>

        <section id="mf-about" className="mf-intro mf-pad">
          <div className="mf-kicker"><span>01 / Welcome to the odd</span><span>Forty minutes past the interstate</span></div>
          <h2 className="mf-read">
            {"SMALL QUIET TOWN.".split(" ").map((w, i) => <span key={i}><span className="w">{w}</span> </span>)}
            <br />
            <span className="mf-mist">{"LONG STRANGE".split(" ").map((w, i) => <span key={i}><span className="w">{w}</span> </span>)}</span>
            <br />
            <span className="w">MEMORY.</span>
          </h2>
          <div className="mf-intro-bottom">
            <figure className="mf-proof reveal">
              <div className="mf-window"><img src="/marrow/hotel.jpg" alt="An old wooden hotel porch glowing with bulb lights at night" loading="lazy" /></div>
              <span className="mf-asterisk" aria-hidden="true"><Star /></span>
            </figure>
            <p className="reveal">Wander the old end of Marrow Flats, where boarding houses, a sealed mine and a few unsettling tales give these sleepy streets a very different reputation.</p>
          </div>
          <div className="mf-facts">
            {FACTS.map((f) => (
              <div key={f.label}>
                <strong>{f.figure}{f.unit && <span>{f.unit}</span>}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
          <Fog kind="seam" />
        </section>

        <section className="mf-stories" id="mf-stories" aria-label="The stories on the walk">
          <div className="mf-stories-pin">
            <div className="mf-stories-heading">
              <span>02 / The strange stuff</span>
              <span className="mf-scroll-hint">Keep scrolling. It gets stranger. <ArrowUpRight /></span>
            </div>
            <div className="mf-track">
              {STORIES.map((s, i) => (
                <article key={s.id} className={`mf-story mf-story--${s.id}`} aria-labelledby={`mf-${s.id}-title`}>
                  <img className="mf-story-bg" src={s.img} alt={s.alt} loading="lazy" />
                  {s.id === "sky" && <div className="mf-story-bg mf-beam" aria-hidden="true"><i /><b /></div>}
                  <div className="mf-story-scrim" />
                  <div className="mf-story-content">
                    <span className="mf-eyebrow">{s.eyebrow}</span>
                    <h2 id={`mf-${s.id}-title`}>{s.lines.map((l) => <span key={l}>{l}<br /></span>)}<em>{s.em}</em></h2>
                    <p>{s.body}</p>
                    <span className="mf-story-tag">{s.tag}</span>
                  </div>
                  <span className="mf-story-num" aria-hidden="true">0{i + 1}</span>
                  <Fog kind="ambient" dark={s.id === "history"} />
                </article>
              ))}
            </div>
            <div className="mf-story-controls">
              <div className="mf-story-tabs" aria-label="Jump to a story">
                {STORIES.map((s, i) => (
                  <button key={s.id} className={story === i ? "is-active" : ""} aria-pressed={story === i} onClick={() => goStory(i)}>
                    <span>0{i + 1}</span> {s.tab}
                  </button>
                ))}
              </div>
              <span className="mf-story-count" aria-live="polite">0{story + 1} / 03</span>
            </div>
            <Fog kind="crossing" />
          </div>
        </section>

        <section className="mf-highlights" aria-labelledby="mf-hl-title">
          <div className="mf-atmo" aria-hidden="true">
            {TOPICS.map((t, i) => (
              <img key={t.id} className={i === 0 ? "is-active" : ""} data-topic-image={t.id} src={t.img} alt="" loading="lazy" style={{ objectPosition: t.pos }} />
            ))}
          </div>
          <div className="mf-hl-content mf-pad">
            <div className="mf-hl-heading"><h2 className="reveal" id="mf-hl-title">YOU&rsquo;LL HEAR<br /><span>ABOUT...</span></h2></div>
            <ol className="mf-topics">
              {TOPICS.map((t, i) => (
                <li key={t.id} className={`mf-topic reveal${i === 0 ? " is-current" : ""}`} data-topic={t.id}>
                  <span className="mf-topic-index" aria-hidden="true">0{i + 1} /</span>
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <Fog kind="seam" />
        </section>

        <section id="mf-taproom" className="mf-taproom mf-pad">
          <div className="mf-kicker"><span>03 / Your night starts here</span><span>Locally brewed. Spirit approved.</span></div>
          <div className="mf-taproom-layout">
            <div>
              <h2 className="reveal">COLD PINTS.<br />CHILLING<br /><span>STORIES.</span></h2>
              <div className="mf-taproom-copy">
                <p>Walks now gather at Hollow Pint. Grab a seat on the patio, order something local, and meet your guide before the lanterns come out.</p>
                <a className="mf-text-link mf-amber-link" href="#mf-plan">Get directions <span aria-hidden="true"><ArrowUpRight /></span></a>
              </div>
            </div>
            <figure className="mf-taproom-photo reveal">
              <div className="mf-window"><img src="/marrow/taproom.jpg" alt="A courtyard beer garden under warm string lights at dusk" loading="lazy" /></div>
              <figcaption><span>Hollow Pint / Marrow Flats</span><span>214 Juniper Ave</span></figcaption>
              <HollowPint className="mf-taproom-mark" />
            </figure>
          </div>
          <Fog kind="seam" dark />
        </section>

        <section className="mf-plan mf-pad" id="mf-plan">
          <div className="mf-kicker"><span>04 / Before you set out</span><span>Fewer mysteries. More useful details.</span></div>
          <div className="mf-plan-layout">
            <div className="mf-plan-title">
              <h2 className="reveal">BEFORE<br />YOU<br /><span>HEAD OUT.</span></h2>
              <a className="mf-button" href="#mf-tickets" onClick={openBox}>Find your night <span aria-hidden="true"><ArrowUpRight /></span></a>
            </div>
            <Faq />
          </div>
          <Fog kind="seam" />
        </section>

        <section className="mf-local mf-pad" id="mf-local">
          <div className="mf-kicker"><span>05 / Keep the night going</span><span>Good food. Odd company.</span></div>
          <div className="mf-local-heading">
            <h2 className="reveal">MORE GOOD<br /><span>HAUNTS.</span></h2>
            <p>Grab a bite, stay for a drink, or keep the oddities coming at these nearby sample spots.</p>
          </div>
          <div className="mf-local-links">
            {LOCAL.map((l) => (
              <a key={l.title} href="#mf-local" onClick={(e) => e.preventDefault()}>
                <span className="mf-local-index">{l.index}</span>
                <h3>{l.title}</h3>
                <span className="mf-local-desc">{l.body}</span>
                <span className="mf-local-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </a>
            ))}
          </div>
          <Fog kind="seam" />
        </section>

        <section className="mf-tickets mf-pad" id="mf-tickets">
          <div className="mf-ticket-bg" aria-hidden="true"><img src="/marrow/inn.jpg" alt="" loading="lazy" /></div>
          <div className="mf-kicker"><span>06 / You in?</span><span>The ordinary can wait.</span></div>
          <div className="mf-spirit-light" aria-hidden="true" />
          <Fog kind="seam" />
          <Fog kind="ambient" />
          <div className="mf-spirit" aria-hidden="true"><i /><i /><i /></div>
          <div className="mf-ticket-content">
            <h2 className="reveal">COME OUT<br /><span>AFTER DARK.</span></h2>
            <p>Pick a night. Round up your people.<br />Meet at Hollow Pint for seventy five minutes on the stranger side of&nbsp;town.</p>
            <a className="mf-button mf-button-large" href="#mf-tickets" onClick={openBox} aria-haspopup="dialog">Get tickets <span aria-hidden="true"><ArrowUpRight /></span></a>
            <span className="mf-ticket-note">See the sample nights in the box office.</span>
            <span className="mf-review">
              <span className="mf-review-score">4.9<span>/5</span></span>
              <span className="mf-review-copy"><strong>Sample rating</strong><span>Design replica, not real reviews</span></span>
            </span>
          </div>
        </section>

        <aside className="mf-creator" id="mf-creator" aria-labelledby="mf-creator-title">
          <div className="mf-creator-copy reveal">
            <img className="mf-creator-portrait" src="/marrow/guide.jpg" alt="Portrait of an older man in a black hat (stock photo standing in for the sample guide)" loading="lazy" />
            <div>
              <span className="mf-creator-label">Walk created by</span>
              <h2 id="mf-creator-title">DELL ASHBY</h2>
              <p>Writer. Night historian. Walk creator. (Sample guide.)</p>
            </div>
          </div>
          <div className="mf-creator-media reveal">
            <span className="mf-creator-media-label">Sample appearances on invented shows</span>
            <ul className="mf-media-list">
              {MEDIA.map((m, i) => <li key={m}><MediaMark name={m} i={i} /></li>)}
            </ul>
          </div>
        </aside>
      </main>

      <footer className="mf-footer">
        <p className="mf-credit">Design replica after hauntedbouldercity.com for the Motion Library. Haunted Marrow Flats, Hollow Pint, Dell Ashby and every place, night, rating and figure are fictional samples.</p>
        <a href="#mf-home">Back to the start <ArrowUpRight /></a>
      </footer>

      {boxShown && (
        <div className={`mf-box${box ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-labelledby="mf-box-title">
          <div className="mf-box-veil" aria-hidden="true" onClick={() => setBox(false)} />
          <div className="mf-box-fog" aria-hidden="true"><span /><span /></div>
          <div className="mf-box-panel">
            <header className="mf-box-head">
              <div>
                <span className="mf-box-eyebrow">The box office</span>
                <h2 id="mf-box-title">PICK YOUR <span>NIGHT.</span></h2>
              </div>
              <button className="mf-box-close" type="button" aria-label="Close the box office" onClick={() => setBox(false)}><Plus /></button>
            </header>
            <div className="mf-box-stage">
              {held ? (
                <div className="mf-box-done">
                  <h3>YOUR SPOT IS HELD. (SAMPLE.)</h3>
                  <p>{night !== null ? `${NIGHTS[night].day} ${NIGHTS[night].date}, ${NIGHTS[night].time}. ` : ""}This is a design replica: nothing was booked, charged or sent anywhere.</p>
                  <button type="button" className="mf-text-link mf-amber-link" onClick={() => setHeld(false)}>Pick another night <span aria-hidden="true"><ArrowUpRight /></span></button>
                </div>
              ) : (
                <>
                  <ul className="mf-nights">
                    {NIGHTS.map((n, i) => (
                      <li key={i}>
                        <button type="button" disabled={n.left === "Sold out"} className={night === i ? "is-picked" : ""} onClick={() => setNight(i)}>
                          <span className="mf-night-day">{n.day}</span>
                          <span className="mf-night-date">{n.date}</span>
                          <span className="mf-night-time">{n.time}</span>
                          <span className="mf-night-left">{n.left}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="mf-box-foot">
                    <span>{night === null ? "Choose a sample night" : `${NIGHTS[night].day} ${NIGHTS[night].date} at ${NIGHTS[night].time}`}</span>
                    <button type="button" className="mf-button" disabled={night === null} onClick={() => setHeld(true)}>Hold my spot <span aria-hidden="true"><ArrowUpRight /></span></button>
                  </div>
                </>
              )}
            </div>
            <p className="mf-box-note"><span>Sample box office. Nothing is sold.</span><span>Hollow Pint &middot; 214 Juniper Ave</span></p>
          </div>
        </div>
      )}
    </div>
  );
}

