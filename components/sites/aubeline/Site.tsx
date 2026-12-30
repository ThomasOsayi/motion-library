"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHAPTERS, BASE_SKY, FORM, NIGHT } from "./content";
import { Wordmark, Insta, Note, SoundIcon, Cross } from "./art";
import { daySkyGradient } from "@/lib/patterns/day-sky-gradient";
import { tickProgressRail } from "@/lib/patterns/tick-progress-rail";
import { speedScrubParallax } from "@/lib/patterns/speed-scrub-parallax";
import { chapterAmbience, mostVisible, type Ambience } from "@/lib/patterns/chapter-ambience";
import { ArrowDotButton, arrowDotButtonCss } from "@/lib/patterns/arrow-dot-button";

gsap.registerPlugin(ScrollTrigger);

const TICKS = 33;

const BTN_CSS =
  arrowDotButtonCss(".aubeline .au-btn", { bg: "#232323", ink: "ivory", hoverBg: "#8c5a4b" }) +
  arrowDotButtonCss(".aubeline .au-btn-neg", { bg: "ivory", ink: "#232323", hoverBg: "#232323", hoverInk: "ivory" });

function Socials({ className }: { className: string }) {
  return (
    <div className={className}>
      <a className="au-social" href="#sec1" aria-label="Photo feed (sample link)"><Insta /></a>
      <a className="au-social" href="#sec1" aria-label="Short videos (sample link)"><Note /></a>
    </div>
  );
}

function EmailForm({ id, alt, button, neg }: { id: string; alt?: boolean; button: string; neg?: boolean }) {
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); };
  if (done) return <div className="au-done" role="status">{FORM.done}</div>;
  return (
    <form className="au-form" onSubmit={submit} noValidate>
      <label className="au-label" htmlFor={id}>{FORM.label}</label>
      <input id={id} className={`au-input${alt ? " is-alt" : ""}`} type="email" name="email" autoComplete="email" />
      <div className="au-submit">
        <a className={`au-small${alt ? " is-white" : ""}`} href="#privacy" onClick={(e) => e.preventDefault()}>{FORM.privacy}</a>
        <ArrowDotButton type="submit" label={button} className={neg ? "au-btn-neg" : "au-btn"} />
      </div>
    </form>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  const amb = useRef<Ambience | null>(null);
  const [active, setActive] = useState(0);
  const [sound, setSound] = useState(false);
  const [modal, setModal] = useState<"closed" | "shown" | "open">("closed");

  useEffect(() => {
    const el = root.current!, mn = main.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sections = [...mn.querySelectorAll<HTMLElement>("section[data-ch]")];
    const kills: (() => void)[] = [];

    // the sky: two custom properties tweened per chapter (1s, linear)
    kills.push(daySkyGradient(el, {
      base: BASE_SKY,
      chapters: CHAPTERS.slice(1).map((c, i) => ({ el: sections[i + 1], colors: c.sky! })),
      reduced: RM,
    }));

    // ruler of ticks driven by whole-story progress
    kills.push(tickProgressRail(el.querySelector<HTMLElement>(".au-ticks")!, {
      trigger: mn, query: "(min-width: 992px)", inDur: RM ? 0 : 0.25, outDur: RM ? 0 : 0.2,
    }));

    // drifting photos
    if (!RM) kills.push(speedScrubParallax(mn, { range: 60, mobileRem: 8, query: "(min-width: 768px)", scrub: 0.25 }));

    // night: header turns ivory late, the rail fades out earlier
    const foot = el.querySelector<HTMLElement>(".au-footer")!;
    const hd = el.querySelector<HTMLElement>(".au-header")!;
    const rail = el.querySelector<HTMLElement>(".au-rail")!;
    const s1 = ScrollTrigger.create({
      trigger: foot, start: "top 5%",
      onEnter: () => gsap.to(hd, { color: "#fffff0", duration: RM ? 0 : 0.25, ease: "power1.inOut", overwrite: true }),
      onLeaveBack: () => gsap.to(hd, { color: "#232323", duration: RM ? 0 : 0.3, ease: "power1.inOut", overwrite: true }),
    });
    const s2 = ScrollTrigger.create({
      trigger: foot, start: "top 60%",
      onEnter: () => gsap.to(rail, { opacity: 0, duration: 0.3, overwrite: true, onComplete: () => { rail.style.visibility = "hidden"; } }),
      onLeaveBack: () => { rail.style.visibility = ""; gsap.to(rail, { opacity: 1, duration: 0.3, overwrite: true }); },
    });
    kills.push(() => { s1.kill(); s2.kill(); });

    // active chapter label + sound crossfade
    const onScroll = () => {
      const mid = innerHeight / 2;
      let a = 0;
      sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) a = i; });
      setActive(a);
      if (amb.current?.started) amb.current.setActive(mostVisible(sections));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    kills.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); });

    amb.current = chapterAmbience({ voices: CHAPTERS.map((c) => c.voice), master: 0.45 });
    kills.push(() => amb.current?.destroy());

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => kills.forEach((k) => k());
  }, []);

  // modal: display, then slide up from 100% (.4s ease); closing slides down then hides
  useEffect(() => {
    if (modal !== "shown") return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setModal("open")));
    return () => cancelAnimationFrame(r);
  }, [modal]);
  useEffect(() => {
    if (modal === "closed") return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") closeModal(); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });
  const openModal = () => setModal("shown");
  const closeModal = () => {
    setModal("shown");
    const t = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 400;
    setTimeout(() => setModal("closed"), t);
  };

  const toggleSound = () => {
    const a = amb.current;
    if (!a) return;
    if (!a.started) {
      a.start(mostVisible([...main.current!.querySelectorAll("section[data-ch]")]));
      setSound(true);
    } else {
      a.setMuted(!a.muted);
      setSound(!a.muted);
    }
  };

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const t = document.getElementById(id);
    if (!t) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: t.getBoundingClientRect().top + scrollY, behavior: RM ? "auto" : "smooth" });
  };

  return (
    <div className="aubeline" ref={root}>
      <style>{BTN_CSS}</style>
      <div className="au-sky" aria-hidden />

      <header className="au-header">
        <div className="au-pad au-header-in">
          <Socials className="au-socials" />
          <a className="au-logo" href="#sec1" onClick={jump("sec1")} aria-label="Aubeline, back to sunrise"><Wordmark /></a>
          <div className="au-player">
            <Socials className="au-socials is-ml" />
            <button type="button" className="au-toggle" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? "Mute the ambient sound" : "Play a generated ambient sound"}>
              <span className="au-toggle-ic"><SoundIcon on={sound} /></span>
            </button>
          </div>
        </div>
      </header>

      <main className="au-main" ref={main}>
        <div className="au-rail">
          <div className="au-rail-in">
            <div className="au-ticks" aria-hidden>{Array.from({ length: TICKS }, (_, i) => <i key={i} />)}</div>
            <nav className="au-rail-links" aria-label="Times of day">
              {CHAPTERS.map((c, i) => (
                <a key={c.id} href={`#${c.id}`} onClick={jump(c.id)} className={i === active ? "is-current" : ""} aria-current={i === active ? "true" : undefined}>{c.label}</a>
              ))}
            </nav>
          </div>
        </div>

        {CHAPTERS.map((c) => (
          <section key={c.id} id={c.id} data-ch className={`au-ch au-${c.id}`}>
            <div className="au-pad">
              <div className="au-wrap">
                <div className={`au-content ${c.wrapCls}`}>
                  <div className="au-script">{c.script}</div>
                  <div className="au-stack">
                    <h1 className="au-h">{c.title}</h1>
                    <div className="au-desc">
                      <div className={c.bodyCls}>
                        {c.body.length > 1 && c.id === "sec3"
                          ? c.body.map((b, k) => <p key={k}>{b}</p>)
                          : <p>{c.body.map((b, k) => <span key={k}>{b}{k < c.body.length - 1 && <br />}</span>)}</p>}
                      </div>
                      {c.cta && <ArrowDotButton label="Get Early Access" className="au-btn" href="#access" onClick={(e) => { e.preventDefault(); openModal(); }} />}
                    </div>
                    {c.form && (
                      <div className="au-formwrap">
                        <div>{FORM.lead}</div>
                        <EmailForm id="au-email-gold" button={FORM.join} />
                      </div>
                    )}
                  </div>
                </div>
                {c.photos.map((p) => (
                  <div key={p.src} className={`au-ph ${p.cls}`} data-speed={p.speed}>
                    <img className={p.shape === "wide" ? "au-img-wide" : "au-img-tall"} src={p.src} alt={p.alt} width={640} height={960} loading={c.id === "sec1" ? "eager" : "lazy"} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

        {modal !== "closed" && (
          <div className={`au-modal${modal === "open" ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Get early access">
            <div className="au-modal-wrap" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
              <div className="au-modal-holder">
                <div className="au-modal-head">
                  <Socials className="au-socials is-modal" />
                  <button type="button" className="au-close" onClick={closeModal} aria-label="Close"><Cross /></button>
                </div>
                <div className="au-modal-mid">
                  <div className="au-stack">
                    <h1 className="au-h">{NIGHT.title}</h1>
                    <div className="au-desc"><div className="au-ftext"><p>{NIGHT.line}</p><div>{NIGHT.sub}</div></div></div>
                    <div className="au-fform"><EmailForm id="au-email-modal" button={NIGHT.modalButton} /></div>
                  </div>
                </div>
                <div className="au-modal-foot">
                  <span className="au-flink">{NIGHT.credit}</span>
                  <div className="au-legal-links"><a className="au-flink" href="#privacy">{NIGHT.legal}</a><a className="au-flink" href="#cookies">{NIGHT.legal2}</a></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <section className="au-footer" id="night">
        <div className="au-night" aria-hidden>
          <picture>
            <source media="(max-width: 767px)" srcSet="/aubeline/night-m.jpg" />
            <img src="/aubeline/night.jpg" alt="" width={1920} height={817} loading="lazy" />
          </picture>
        </div>
        <div className="au-pad au-z2">
          <div className="au-wrap">
            <div className="au-content is-midday">
              <div className="au-stack">
                <h1 className="au-h">{NIGHT.title}</h1>
                <div className="au-desc"><div className="au-ftext"><p>{NIGHT.line}</p><div>{NIGHT.sub}</div></div></div>
                <div className="au-fform"><EmailForm id="au-email-night" alt neg button={NIGHT.button} /></div>
              </div>
            </div>
            <div className="au-legal">
              <span className="au-flink">{NIGHT.credit}: a fictional label, stock models</span>
              <div className="au-legal-links"><a className="au-flink" href="#privacy">{NIGHT.legal}</a></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
