"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { footerReveal } from "@/lib/patterns/footer-reveal";
import { tabbedStickyStory } from "@/lib/patterns/tabbed-sticky-story";
import { shearWipe, rowStagger } from "@/lib/patterns/shear-wipe";
import { slantSplitIntro } from "@/lib/patterns/slant-split-intro";
import {
  U, DEEP, NAV, LANG, HERO, TEAM_TITLE, TEAM_INTRO, TEAM, ENGAGE, STATEMENT, EXPERTISE, CASES_BAND, CASES, FIRM, CONTACT, FOOT,
} from "./content";

const PAPER = "#e5e1de";
const INK = "#221f20";

/* Ferrand Hale wordmark: serif FERRAND, a lozenge mark, sans HALE */
const Mark = ({ size = 9 }: { size?: number }) => (
  <i className="fh-mk" aria-hidden style={{ width: size, height: size }} />
);
const Wordmark = ({ className = "" }: { className?: string }) => (
  <span className={`fh-wm ${className}`}>
    <b>FERRAND</b>
    <Mark />
    <span>HALE</span>
  </span>
);
const Lbl = ({ t }: { t: string }) => (
  <h2 className="fh-lbl"><i aria-hidden />{t}</h2>
);
const Arrow = () => <span aria-hidden className="fh-arr">→</span>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 720px)");
    const kills: (() => void)[] = [];
    const html = document.documentElement;
    const prevBg = html.style.background;
    html.style.background = INK;
    kills.push(() => { html.style.background = prevBg; });
    if (!RM) R.classList.add("is-am");

    /* ---------- brand entrance: words out of the lozenge, hairline, panels part along it ---------- */
    kills.push(slantSplitIntro({
      mount: R,
      left: `<b style="font:600 var(--wm-intro) var(--serif);letter-spacing:.04em">FERRAND</b>`,
      right: `<span style="font:500 var(--wm-intro) var(--sans);letter-spacing:.14em">HALE</span>`,
      mark: `<i style="display:block;width:calc(var(--wm-intro) * .42);height:calc(var(--wm-intro) * .42);background:${INK};transform:rotate(45deg)"></i>`,
      gap: "calc(var(--wm-intro) * .5)",
      bg: PAPER, ink: INK, storageKey: "fh-intro",
      // hero lines lift in as the panels part (.65s / .4s / .4s, 0 / 120 / 220ms)
      onOpen: () => requestAnimationFrame(() => requestAnimationFrame(() =>
        R.querySelectorAll("[data-am='hero']").forEach((e) => e.classList.add("am-in")))),
    }));

    /* ---------- header: frosted bar and rule once the page moves (> 12px) ---------- */
    const head = R.querySelector<HTMLElement>(".fh-head")!;
    const onScroll = () => head.classList.toggle("is-stuck", scrollY > 12);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    /* ---------- footer waits under the page when it fits below the header ---------- */
    const foot = R.querySelector<HTMLElement>(".fh-foot")!;
    const spacer = R.querySelector<HTMLElement>(".fh-fspace")!;
    if (!RM) kills.push(footerReveal({ footer: foot, spacer, zIndex: 0, margin: head.offsetHeight }));

    /* ---------- engagement: sticky stage, one block per third of the scroll ---------- */
    const sec = R.querySelector<HTMLElement>("[data-story]")!;
    kills.push(tabbedStickyStory({
      section: sec,
      stage: sec.querySelector<HTMLElement>(".fh-eng-stage")!,
      items: [...sec.querySelectorAll<HTMLElement>("[data-item]")],
      images: [...sec.querySelectorAll<HTMLElement>("[data-plan]")],
      tabs: [...sec.querySelectorAll<HTMLElement>("[data-tab]")],
      zone: sec.querySelector<HTMLElement>(".fh-eng-items")!,
    }));

    if (!RM) {
      /* ---------- portraits and photo bands: page-coloured panel sheared 13deg slides off ---------- */
      kills.push(shearWipe([...R.querySelectorAll<HTMLElement>(".fh-face .fh-pf")], {
        color: PAPER, step: phone.matches ? 40 : 55, duration: phone.matches ? 0.45 : 0.65,
      }));
      kills.push(shearWipe([...R.querySelectorAll<HTMLElement>(".fh-photo")], {
        color: PAPER, step: 0, duration: phone.matches ? 0.45 : 0.7,
      }));
      /* ---------- staged reveals: rules draw, text lifts a few px (row based delays) ---------- */
      const group = (sel: string, step: number, cap: number, byRow = false) =>
        kills.push(rowStagger([...R.querySelectorAll<HTMLElement>(sel)], { step, cap, byRow, className: "am-in" }));
      group("[data-am='photo-txt']", 0, 0);
      group("[data-am='line']", 60, 180, true);
      group("[data-am='eng']", 90, 270);
      group("[data-am='lede'], [data-am='txt']", 0, 0);
      if (!phone.matches) group("[data-am='jalon']", 60, 270);
      else R.querySelectorAll("[data-am='jalon']").forEach((e) => e.classList.add("am-in"));

      /* ---------- photo bands drift at .1 of the scroll, scaled 1.04 ---------- */
      const px = [...R.querySelectorAll<HTMLElement>("[data-parallax]")];
      /* ---------- phone timeline: the thread follows scroll, markers light when it reaches them ---------- */
      const frise = R.querySelector<HTMLElement>(".fh-frise")!;
      const jalons = [...frise.querySelectorAll<HTMLElement>(".fh-jalon")];
      let centres: number[] = [], f0 = 0, f1 = 1, measured = false;
      const measure = () => {
        const r = frise.getBoundingClientRect();
        centres = jalons.map((j) => j.getBoundingClientRect().top - r.top + 12);
        f0 = centres[0]; f1 = centres[centres.length - 1];
        frise.style.setProperty("--f0", `${f0}px`);
        frise.style.setProperty("--f1", `${f1}px`);
        measured = true;
      };
      let raf = 0;
      const frame = () => {
        raf = 0;
        const vh = innerHeight;
        px.forEach((el) => {
          const r = (el.parentElement || el).getBoundingClientRect();
          if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
          const c = r.top + r.height / 2 - vh / 2;
          el.style.transform = `translate3d(0,${(-c * 0.1).toFixed(1)}px,0) scale(1.04)`;
        });
        if (phone.matches) {
          R.classList.add("is-frise");
          if (!measured) measure();
          const r = frise.getBoundingClientRect();
          if (r.bottom < -vh || r.top > vh * 2) return;
          const lineY = vh * 0.62;
          const p = Math.max(0, Math.min(1, (lineY - (r.top + f0)) / Math.max(1, f1 - f0)));
          frise.style.setProperty("--p", p.toFixed(3));
          jalons.forEach((j, i) => j.classList.toggle("is-lit", r.top + centres[i] <= lineY + 1));
        } else R.classList.remove("is-frise");
      };
      const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
      const remeasure = () => { measured = false; ask(); };
      addEventListener("scroll", ask, { passive: true });
      addEventListener("resize", remeasure);
      document.fonts?.ready.then(remeasure);
      frame();
      kills.push(() => { removeEventListener("scroll", ask); removeEventListener("resize", remeasure); cancelAnimationFrame(raf); });
    } else {
      R.querySelectorAll("[data-am]").forEach((e) => e.classList.add("am-in"));
    }

    return () => kills.forEach((k) => k());
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  const em = (parts: string[]) => parts.map((p, i) => (i % 2 ? <strong key={i}><em>{p}</em></strong> : <Fragment key={i}>{p}</Fragment>));

  return (
    <div className="ferrand" ref={root} style={{ ["--wm-intro" as string]: "clamp(30px, 5.2vw, 72px)" }}>
      <header className="fh-head">
        <a href="#top" className="fh-logo" aria-label="Ferrand Hale, home"><Wordmark /></a>
        <button className="fh-burger" type="button" aria-expanded={menu} aria-controls="fh-nav" onClick={() => setMenu((m) => !m)}>
          {menu ? "Close" : "Menu"}
        </button>
        <nav className={`fh-nav ${menu ? "is-open" : ""}`} id="fh-nav" aria-label="Main" onClick={(e) => { if ((e.target as HTMLElement).tagName === "A") setMenu(false); }}>
          {NAV.map((n) => <a key={n} href="#" onClick={(e) => e.preventDefault()}>{n}</a>)}
          <a href="#" className="fh-lang" onClick={(e) => e.preventDefault()}>{LANG}</a>
        </nav>
      </header>

      <main className="fh-main" id="top">
        <section className="fh-hero">
          <h1 className="fh-sig" data-am="hero">{HERO.pre} <em>{HERO.em}</em>.</h1>
          <p className="fh-sub" data-am="hero">{HERO.sub}</p>
          <p className="fh-claim" data-am="hero">{HERO.claim[0]}<strong><em>{HERO.claim[1]}</em></strong>{HERO.claim[2]}</p>
        </section>

        <h2 className="fh-team-t">{TEAM_TITLE}</h2>
        <p className="fh-team-i">{TEAM_INTRO}</p>
        <section className="fh-faces" aria-label="Our lawyers (sample profiles)">
          {TEAM.map((p) => (
            <a key={p.name} className="fh-face" href="#" onClick={(e) => e.preventDefault()}>
              <span className="fh-pf">
                <img src={U(p.img, 500, 625, true)} alt={`Sample portrait for ${p.name}`} loading="lazy" />
                <img className="fh-pf-c" src={U(p.img, 500, 625)} alt="" aria-hidden loading="lazy" />
              </span>
              <span className="fh-face-n">{p.name}</span>
              <span className="fh-face-r">{p.role}</span>
            </a>
          ))}
        </section>

        <section className="fh-eng" data-story aria-labelledby="fh-eng-t">
          <div className="fh-eng-stage">
            <div className="fh-eng-txt">
              <div className="fh-eng-head">
                <h2 className="fh-eng-label" id="fh-eng-t">{ENGAGE.label}</h2>
                <nav className="fh-eng-tabs" aria-label={ENGAGE.label}>
                  {ENGAGE.tabs.map((t, i) => <button key={t} type="button" data-tab className={i === 0 ? "is-on" : ""}>{t}</button>)}
                </nav>
              </div>
              <div className="fh-eng-items">
                {ENGAGE.items.map((it) => (
                  <div className="fh-eng-item" data-item key={it.k}>
                    <span className="fh-eng-k"><Mark size={7} />{it.k}</span>
                    <p className="fh-eng-big">
                      {it.pre}<strong><em>{it.em}</em></strong>{it.rest}
                      {it.suite && <span className="fh-eng-suite">{it.suite}</span>}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <figure className="fh-eng-fig" aria-hidden>
              {ENGAGE.imgs.map((id, i) => <img key={id} data-plan className={i === 0 ? "is-on" : ""} src={U(id, 1000, 1330, true, DEEP)} alt="" loading="lazy" />)}
            </figure>
          </div>
        </section>

        <section className="fh-photo fh-photo--q" aria-label="Statement">
          <div className="fh-photo-img" data-parallax><img src={U(STATEMENT.img, 1800, 1400, true, DEEP)} alt="" loading="lazy" /></div>
          <p className="fh-photo-q" data-am="photo-txt">{STATEMENT.pre}<strong><em>{STATEMENT.em}</em></strong></p>
        </section>

        <section className="fh-band fh-band--high" id="expertise" aria-label={EXPERTISE.label}>
          <Lbl t={EXPERTISE.label} />
          <p className="fh-comp-intro" data-am="txt">{em(EXPERTISE.intro)}</p>
          <div className="fh-comps">
            {EXPERTISE.items.map((c) => (
              <details className="fh-comp" id={c.id} key={c.id} data-am="line">
                <summary><span className="fh-comp-t">{c.t}</span><span className="fh-comp-i" aria-hidden /></summary>
                <div className="fh-comp-c">{c.p.map((p) => <p key={p}>{p}</p>)}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="fh-photo fh-photo--cta" aria-label={CASES_BAND.k}>
          <div className="fh-photo-img" data-parallax><img src={U(CASES_BAND.img, 1800, 1100, true, DEEP)} alt="" loading="lazy" /></div>
          <a className="fh-photo-a" href="#cases" data-am="photo-txt">
            <span className="fh-photo-k">{CASES_BAND.k}</span>
            <span className="fh-photo-l">{CASES_BAND.link} <span aria-hidden>→</span></span>
          </a>
        </section>

        <section className="fh-band fh-band--cases" id="cases" aria-label={CASES.label}>
          <Lbl t={CASES.label} />
          <div className="fh-cases-head">
            <p className="fh-cases-p" data-am="txt">{em(CASES.intro)}</p>
            <a className="fh-link" href="#" onClick={(e) => e.preventDefault()}>{CASES.all} <Arrow /></a>
          </div>
          <div className="fh-refs">
            {CASES.rows.map((r) => (
              <a className="fh-ref" href="#" key={r.t} data-am="line" onClick={(e) => e.preventDefault()}>
                <span className="fh-ref-g" aria-hidden />
                <span className="fh-ref-t">{r.t}</span>
                <span className="fh-ref-c">{r.c}</span>
                <span className="fh-ref-go" aria-hidden>→</span>
              </a>
            ))}
          </div>
          <p className="fh-cases-all"><a className="fh-link" href="#" onClick={(e) => e.preventDefault()}>{CASES.all} <Arrow /></a></p>
        </section>

        <section className="fh-band fh-band--firm" aria-label={FIRM.label}>
          <Lbl t={FIRM.label} />
          <div className="fh-firm">
            <p className="fh-firm-lede" data-am="lede">{FIRM.lede}</p>
            <a className="fh-link" href="#" onClick={(e) => e.preventDefault()}>{FIRM.link} <Arrow /></a>
          </div>
          <div className="fh-quis">
            {FIRM.cols.map((c) => (
              <div className="fh-qui" data-am="eng" key={c.k}><h3>{c.k}</h3><p>{c.d}</p></div>
            ))}
          </div>
          <div className="fh-sectors" data-am="txt">
            <p className="fh-sectors-k" id="fh-sectors-k">{FIRM.sectorsK}</p>
            <p className="fh-sectors-i">{FIRM.sectorsIntro}</p>
            <div className="fh-defile">
              {[0, 1].map((k) => (
                <ul key={k} className="fh-defile-track" aria-labelledby={k ? undefined : "fh-sectors-k"} aria-hidden={k ? true : undefined}>
                  {FIRM.sectors.map((s) => <li key={s}>{s}</li>)}
                </ul>
              ))}
            </div>
          </div>
          <p className="fh-sectors-k fh-frise-k">{FIRM.milestonesK}</p>
          <ol className="fh-frise" aria-label={FIRM.milestonesK}>
            {FIRM.milestones.map((m) => (
              <li className="fh-jalon" data-am="jalon" key={m.y}><span className="fh-jalon-a">{m.y}</span><span className="fh-jalon-d">{m.d}</span></li>
            ))}
          </ol>
        </section>

        <section className="fh-photo fh-photo--contact" aria-label={CONTACT.label}>
          <div className="fh-photo-img" data-parallax><img src={U(CONTACT.img, 1800, 1200, true)} alt="" loading="lazy" /></div>
          <div className="fh-contact">
            <Lbl t={CONTACT.label} />
            <div className="fh-contact-cols">
              {CONTACT.cols.map((c) => (
                <div className="fh-contact-col" data-am="eng" key={c.k}>
                  <span className="fh-contact-k">{c.k}</span>
                  {c.href
                    ? <a className="fh-contact-v" href={c.href} onClick={(e) => e.preventDefault()}>{c.v}</a>
                    : <span className="fh-contact-v">{c.v.split("\n").map((l, i) => <Fragment key={l}>{i ? <br /> : null}{l}</Fragment>)}</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="fh-fspace">
        <footer className="fh-foot">
          <svg className="fh-foot-giant" viewBox="0 0 1000 118" preserveAspectRatio="xMinYMax meet" aria-hidden>
            <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs">
              <tspan className="fh-g-serif">FERRAND</tspan><tspan dx="20" className="fh-g-mk">◆</tspan><tspan dx="20" className="fh-g-sans">HALE</tspan>
            </text>
          </svg>
          <div className="fh-foot-grid">
            <div>
              <Wordmark className="is-foot" />
              <address>{FOOT.address.map((l, i) => <Fragment key={l}>{i > 1 ? <a href="#" onClick={(e) => e.preventDefault()}>{l}</a> : l}<br /></Fragment>)}</address>
            </div>
            <div>
              <h3>The site</h3>
              <ul>{FOOT.site.map((s) => <li key={s}><a href="#" onClick={(e) => e.preventDefault()}>{s}</a></li>)}</ul>
            </div>
            <div>
              <h3>{EXPERTISE.label}</h3>
              <ul>{EXPERTISE.items.map((c) => <li key={c.id}><a href={`#${c.id}`}>{c.t}</a></li>)}</ul>
            </div>
            <div>
              <h3>Regulation</h3>
              <p className="fh-foot-reg">{FOOT.reg}</p>
            </div>
          </div>
          <p className="fh-foot-note">{FOOT.note}</p>
          <div className="fh-foot-base">
            <span>© {FOOT.copy}</span>
            <a href="#" onClick={(e) => e.preventDefault()}>{FOOT.legal}</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
