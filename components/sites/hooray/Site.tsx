"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { notifyPill } from "@/lib/patterns/notify-pill";
import { BRAND, NAV, PANEL, HERO, MANIFESTO, FOUNDERS, NEWS, JOBS, FOOTER, COOKIE, FOOTNOTE } from "./content";

/* ---------- icons ---------- */
const Arrow = ({ c = "" }: { c?: string }) => (
  <svg className={c} viewBox="0 0 17 14" fill="none" aria-hidden="true"><path d="M1 7h14M9.5 1.5 15 7l-5.5 5.5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Down = () => (
  <svg viewBox="0 0 12 15" fill="none" aria-hidden="true"><path d="M6 1v12M1.5 9 6 13.5 10.5 9" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Bolt = () => (
  <svg viewBox="0 0 21 24" aria-hidden="true"><path d="M12.6 0 0 13.7h8.3L6.2 24 21 9.4h-8.6L12.6 0Z" /></svg>
);
/** Original wordmark: the brand set in the page face with a tick through the o. */
const Wordmark = () => (
  <span className="hy-mark" aria-label={BRAND}>
    Hoor<span className="hy-mark__a">a</span>y
  </span>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [sent, setSent] = useState<"" | "panel" | "foot">("");
  const [cookie, setCookie] = useState(true);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element>(s: string) => R.querySelector(s) as T;
    const $$ = <T extends Element>(s: string) => [...R.querySelectorAll(s)] as T[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;
    const kills: (() => void)[] = [];
    gsap.registerPlugin(ScrollTrigger);

    /* smooth scroll */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ duration: 1.2 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); gsap.ticker.lagSmoothing(500, 33); lenis!.destroy(); });
    }
    $$<HTMLAnchorElement>("[data-go]").forEach((a) => {
      const on = (e: Event) => {
        e.preventDefault();
        const t = R.querySelector(a.getAttribute("href")!) as HTMLElement;
        if (!t) return;
        if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView();
      };
      a.addEventListener("click", on);
      kills.push(() => a.removeEventListener("click", on));
    });

    /* notify pill + panel */
    const np = notifyPill(R, { pill: $<HTMLElement>(".hy-pill"), overlay: $<HTMLElement>(".hy-overlay"), input: $<HTMLElement>(".hy-panel input"), threshold: 60 });
    kills.push(np.kill);

    /* loader: a coral disc grows out of black, then the page settles in */
    const loader = $<HTMLDivElement>(".hy-loader");
    const intro = () => {
      R.dataset.ready = "true";
      if (!RM) gsap.fromTo($$(".hy-hero__line"), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.1 });
      if (!RM) gsap.fromTo(".hy-hero__sub, .hy-hero__scroll", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.1, delay: 0.45 });
    };
    if (RM) { loader.remove(); intro(); }
    else {
      gsap.timeline({ onComplete: () => { loader.remove(); } })
        .fromTo(".hy-loader__disc", { scale: 0.03 }, { scale: 1, duration: 1.5, ease: "expo.inOut", delay: 0.2 })
        .add(intro, "-=0.45")
        .to(loader, { opacity: 0, duration: 0.3 }, "-=0.1");
    }

    /* header tone and active nav from the section under the header / mid screen */
    const secs = $$<HTMLElement>("[data-tone]");
    const navIdx: Record<string, number> = { manifesto: 0, team: 1, news: 2, jobs: 3 };
    const bg = $<HTMLDivElement>(".hy-bg");
    let lastA = -2;
    const onScroll = () => {
      const y = 46;
      let tone = "dark";
      let a = -1;
      for (const s of secs) {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) tone = s.dataset.tone!;
        if (r.top <= innerHeight * 0.5 && r.bottom > innerHeight * 0.5 && s.id in navIdx) a = navIdx[s.id];
      }
      R.dataset.tone = tone;
      if (a !== lastA) { lastA = a; setActive(a); }
      // hero background: coral to ink as the hero leaves
      const p = Math.min(1, Math.max(0, (scrollY - innerHeight * 0.1) / (innerHeight * 0.3)));
      bg.style.opacity = String(1 - p);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    /* reveals */
    if (!RM) {
      $$<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      $$<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.fromTo(el.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 85%" } });
      });
    }

    /* 3D */
    (async () => {
      const [{ spinScene, buildHero, buildDisc, buildPostbox, buildMegaphone, manifestoMeshes, MANIFESTO_STATES, env, lights }, { morphObjects }] = await Promise.all([
        import("./scenes"),
        import("@/lib/patterns/morph-objects"),
      ]);
      if (!alive) return;
      const heroP = () => Math.min(1.5, scrollY / innerHeight);
      kills.push(spinScene($(".hy-hero__gl"), buildHero, {
        z: 13, float: 0.12, tilt: 0.45, scroll: heroP,
        onScroll: (g, p) => { g.position.y = p * 5 + Math.sin(performance.now() / 1100) * 0.12 * (RM ? 0 : 1); g.rotation.x = p * 0.9; g.scale.setScalar(0.82 * (1 + p * 0.5)); },
      }));
      const m = morphObjects($(".hy-man__gl"), manifestoMeshes(), MANIFESTO_STATES, {
        speed: 4, z: 10, fov: 30, env, spin: 0.35,
        lights,
      });
      kills.push(m.kill);
      const pts = $$<HTMLElement>(".hy-man__point");
      const pick = () => {
        let s = 0;
        pts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * 0.62) s = i + 1; });
        m.setState(s);
        pts.forEach((p, i) => p.classList.toggle("is-on", i + 1 === s || (s === 0 && i === 0)));
      };
      addEventListener("scroll", pick, { passive: true });
      pick();
      kills.push(() => removeEventListener("scroll", pick));
      kills.push(spinScene($(".hy-found__gl"), buildDisc, { z: 9, float: 0.1, tilt: 0.3 }));
      kills.push(spinScene($(".hy-news__gl"), buildPostbox, { z: 13, float: 0.05, tilt: 0.25 }));
      kills.push(spinScene($(".hy-jobs__gl"), buildMegaphone, { z: 10, float: 0.12, tilt: 0.3 }));
    })();

    return () => {
      alive = false;
      kills.forEach((k) => k());
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const [who, setWho] = useState(0);
  const submit = (where: "panel" | "foot") => (e: React.FormEvent) => { e.preventDefault(); setSent(where); };

  return (
    <div className="hy" ref={root} data-ready="false" data-tone="dark">
      <div className="hy-loader" aria-hidden="true"><div className="hy-loader__disc" /></div>
      <div className="hy-bg" aria-hidden="true" />

      {/* ---------- header ---------- */}
      <header className="hy-head">
        <div className="hy-head__row">
          <div className="hy-head__col">
            <a href="#top" data-go className="hy-head__home">
              <Wordmark />
            </a>
            <nav className="hy-head__nav" aria-label="Sections">
              <ul>
                {NAV.map((n, i) => (
                  <li key={n.id} data-active={active === i}>
                    <a href={`#${n.id}`} data-go>{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="hy-pill-wrap">
            <button className="hy-pill" aria-expanded="false" aria-controls="hy-panel">
              <span className="hy-pill__label">Get notified</span>
              <span className="hy-ball" aria-hidden="true"><span className="hy-ball__x" /></span>
            </button>
          </div>
        </div>
        <aside className="hy-panel" id="hy-panel" aria-label="Get notified">
          <div className="hy-panel__in">
            <p className="hy-panel__title">{PANEL.title.map((l) => <span key={l}>{l}</span>)}</p>
            <form className="hy-panel__form" onSubmit={submit("panel")}>
              <label className="hy-sr" htmlFor="hy-email-a">Email</label>
              <input id="hy-email-a" type="email" required placeholder={PANEL.placeholder} />
              <button className="hy-panel__go" aria-label="Sign up"><Arrow /></button>
              {sent === "panel" && <span className="hy-ok" role="status">{PANEL.success}</span>}
            </form>
            <p className="hy-panel__note">{PANEL.note}</p>
          </div>
        </aside>
        <div className="hy-overlay" aria-hidden="true" />
      </header>

      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="hy-hero" data-tone="dark">
          <canvas className="hy-hero__gl" aria-hidden="true" />
          <h1 className="hy-hero__title">
            {HERO.title.map((l) => <span className="hy-mask" key={l}><span className="hy-hero__line">{l}</span></span>)}
          </h1>
          <p className="hy-hero__sub">{HERO.sub.map((l) => <span key={l}>{l} </span>)}</p>
          <a href="#manifesto" data-go className="hy-hero__scroll" aria-label="Scroll to manifesto"><Down /></a>
        </section>

        {/* ---------- manifesto ---------- */}
        <section className="hy-man" id="manifesto" data-tone="dark">
          <div className="hy-bookmark" aria-hidden="true" />
          <div className="hy-man__cols">
            <div className="hy-man__left">
              <div className="hy-man__sticky">
                <h2 className="hy-man__title">{MANIFESTO.title.map((l) => <span key={l}>{l}</span>)}</h2>
                <canvas className="hy-man__gl" aria-hidden="true" />
              </div>
            </div>
            <div className="hy-man__copy">
              {MANIFESTO.points.map((p) => (
                <div className="hy-man__point" key={p.title[0]}>
                  <h3 className="hy-man__ptitle">{p.title.map((l) => <span key={l}>{l}</span>)}</h3>
                  <div className="hy-man__body">{p.body.map((b) => <p key={b.slice(0, 20)}>{b}</p>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- founders ---------- */}
        <section className="hy-found" id="team" data-tone="light">
          <div className="hy-rect hy-rect--light" aria-hidden="true" />
          <canvas className="hy-found__gl" aria-hidden="true" />
          <div className="hy-found__cols">
            <div className="hy-found__col">
              <h2 className="hy-found__title" data-rise>{FOUNDERS.title}</h2>
              <ul className="hy-found__list" data-stagger>
                {FOUNDERS.people.map((p, i) => (
                  <li key={p.name} data-active={who === i}>
                    <button onMouseEnter={() => setWho(i)} onFocus={() => setWho(i)} onClick={() => setWho(i)}>
                      <span className="hy-found__name">{p.name}</span>
                    </button>
                    <span className="hy-found__div" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="hy-found__images" aria-hidden="true">
              {FOUNDERS.people.map((p, i) => (
                <div className="hy-found__img" key={p.name} data-active={who === i}>
                  <img src={p.img} alt="" />
                </div>
              ))}
            </div>
            <div className="hy-found__bio">
              <h3 className="hy-found__biolabel">{FOUNDERS.bioLabel}</h3>
              <div className="hy-found__bios" aria-live="polite">
                {FOUNDERS.people.map((p, i) => (
                  <p key={p.name} data-active={who === i}>
                    {p.bio} {p.link && <>Before this: <a href="#team" onClick={(e) => e.preventDefault()}>{p.link}</a>.</>}
                  </p>
                ))}
              </div>
              <p className="hy-sample">Sample people for a fictional company.</p>
            </div>
          </div>
        </section>

        {/* ---------- news ---------- */}
        <section className="hy-news" id="news" data-tone="dark">
          <div className="hy-rect hy-rect--dark" aria-hidden="true" />
          <div className="hy-news__gl-wrap" aria-hidden="true"><canvas className="hy-news__gl" /></div>
          <div className="hy-news__in">
            <h2 className="hy-news__title" data-rise>{NEWS.title.map((l) => <span key={l}>{l} </span>)}</h2>
            <ul className="hy-news__list" data-stagger>
              {NEWS.items.map((n) => (
                <li key={n.outlet}>
                  <p className="hy-news__outlet">{n.outlet}</p>
                  <h3 className="hy-news__head">{n.title.map((l) => <span key={l}>{l} </span>)}</h3>
                  <a className="hy-btn" href="#news" onClick={(e) => e.preventDefault()}>
                    <span className="hy-btn__label">{NEWS.cta}</span>
                    <span className="hy-btn__ico"><Arrow /></span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="hy-sample hy-sample--dark">Sample headlines from fictional outlets.</p>
          </div>
        </section>

        {/* ---------- jobs ---------- */}
        <section className="hy-jobs" id="jobs" data-tone="light">
          <div className="hy-rect hy-rect--light" aria-hidden="true" />
          <div className="hy-jobs__cols">
            <div className="hy-jobs__colt">
              <h2 className="hy-jobs__title" data-rise>{JOBS.title.map((l) => <span key={l}>{l}</span>)}</h2>
            </div>
            <div className="hy-jobs__colb">
              <div className="hy-jobs__gl-wrap" aria-hidden="true"><canvas className="hy-jobs__gl" /></div>
              <h3 className="hy-jobs__sub">{JOBS.benefitsLabel}</h3>
              <ul className="hy-jobs__benefits" data-stagger>
                {JOBS.benefits.map((b) => <li key={b}>• {b}</li>)}
              </ul>
            </div>
            <div className="hy-jobs__coll">
              <ul className="hy-jobs__list" data-stagger>
                {JOBS.roles.map((r) => (
                  <li key={r}>
                    <a href="#jobs" onClick={(e) => e.preventDefault()}>
                      <span className="hy-jobs__label">{r}</span>
                      <span className="hy-jobs__ico">
                        <svg className="hy-jobs__circle" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="20" /><circle className="hov" cx="21" cy="21" r="20" /></svg>
                        <Arrow />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a className="hy-btn" href="#jobs" onClick={(e) => e.preventDefault()}>
                <span className="hy-btn__label">{JOBS.cta}</span>
                <span className="hy-btn__ico"><Arrow /></span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="hy-foot" data-tone="dark">
        <svg className="hy-foot__facet" viewBox="0 0 1571 1792" aria-hidden="true"><path d="M0 0h1060l511 1046-874 746L0 1286Z" /></svg>
        <div className="hy-foot__content">
          <h2 className="hy-foot__title">{FOOTER.title}</h2>
          <form className="hy-foot__form" onSubmit={submit("foot")}>
            <label className="hy-sr" htmlFor="hy-email-b">Email</label>
            <input id="hy-email-b" type="email" required placeholder={FOOTER.placeholder} />
            <button className="hy-ball hy-ball--big" aria-label="Sign up"><span className="hy-ball__x" /></button>
          </form>
          <p className="hy-foot__note" role="status">{sent === "foot" ? PANEL.success : FOOTER.note}</p>
        </div>
        <div className="hy-foot__base">
        <div className="hy-foot__fig" aria-hidden="true">
          <div className="hy-foot__device">
            <div className="hy-foot__bar">
              <span className="hy-foot__icons"><i /><i /><i /></span>
              <span className="hy-foot__brand">{BRAND}</span>
              <span className="hy-foot__icons"><i /><i /><i /></span>
            </div>
          </div>
        </div>
        <nav className="hy-foot__nav" aria-label="Footer">
          <span className="hy-foot__bolt"><Bolt /></span>
          {FOOTER.links.map((l) => <a key={l} href="#top" data-go>{l}</a>)}
          <span className="hy-foot__sp" />
          {FOOTER.right.map((l) => <a key={l} href="#top" data-go>{l}</a>)}
        </nav>
        </div>
        <p className="hy-foot__fn">{FOOTNOTE}</p>
      </footer>

      {cookie && (
        <div className="hy-cookie" role="region" aria-label="Cookie notice">
          <span>{COOKIE.text}</span>
          <button onClick={() => setCookie(false)}>{COOKIE.ok}</button>
        </div>
      )}
    </div>
  );
}
