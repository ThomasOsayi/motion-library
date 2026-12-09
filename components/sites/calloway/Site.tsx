"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { enterPreset } from "@/lib/patterns/enter-preset";
import { sheetMenu } from "@/lib/patterns/sheet-menu";
import { hideHeader } from "@/lib/patterns/hide-header";
import { promoPopup } from "@/lib/patterns/promo-popup";
import { U, IMG, NAV, HERO, PHILOSOPHY, PROGRAMS, PURPOSE, DIRECTOR, NOTES, CONTACT, FOOTER_MENU, SHOW, FOOTNOTE } from "./content";
import { Fig, Logo, LogoLine, PosterArt } from "./Figures";

gsap.registerPlugin(ScrollTrigger);

const Arrow = () => (
  <svg className="cb-arr" viewBox="0 0 18 18" aria-hidden>
    <path d="M3 3l12 12M15 6v9H6" fill="none" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);
const Chevron = () => (
  <svg viewBox="0 0 12 7" aria-hidden><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
);

function More({ label, dark = false, href = "#programs" }: { label: string; dark?: boolean; href?: string }) {
  return (
    <a href={href} className={`cb-more ${dark ? "is-dark" : ""}`}>
      <span>{label}</span>
      <Arrow />
    </a>
  );
}

function Photo({ id, w, h, alt, className = "", crop }: { id: string; w: number; h?: number; alt: string; className?: string; crop?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={U(id, w, h, crop)} alt={alt} loading="lazy" decoding="async" />;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState<string | null>(null);

  useEffect(() => {
    const R = root.current;
    if (!R) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];

    /* smooth scroll: Lenis on the GSAP ticker */
    if (!RM) {
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (R as HTMLDivElement & { _lenis?: Lenis })._lenis = lenis;
      kills.push(() => { gsap.ticker.remove(tick); gsap.ticker.lagSmoothing(500, 33); lenis.destroy(); });
    }
    const lenis = (R as HTMLDivElement & { _lenis?: Lenis })._lenis;

    /* header slides away on scroll down, back on scroll up */
    const header = R.querySelector<HTMLElement>(".cb-head")!;
    kills.push(hideHeader(header, { after: 160 }));

    /* hero entrance: title floats down 60px (1.2s sine in-out), sub copy follows at .5s, the round button wipes in from the left */
    let started = false;
    const ready = () => {
      if (started) return;
      started = true;
      kills.push(enterPreset([R.querySelector(".cb-hero-title")], { type: "float", y: -60, reduced: RM }));
      kills.push(enterPreset([R.querySelector(".cb-hero-sub")], { type: "float", y: -60, delay: 0.5, reduced: RM }));
      kills.push(enterPreset([R.querySelector(".cb-join")], { type: "reveal", delay: 0.5, ease: "power2.inOut", reduced: RM }));
      // section titles and copy blocks: the same float preset as they enter
      kills.push(enterPreset([...R.querySelectorAll<HTMLElement>("[data-enter=float]")], { type: "float", y: -60, reduced: RM }));
      kills.push(enterPreset([...R.querySelectorAll<HTMLElement>("[data-enter=fade]")], { type: "fade", reduced: RM }));
    };
    const heroImg = R.querySelector<HTMLImageElement>(".cb-hero-media img");
    if (heroImg && !heroImg.complete) heroImg.addEventListener("load", ready, { once: true }); else ready();
    const failSafe = setTimeout(ready, 2500);
    heroImg?.addEventListener("load", () => clearTimeout(failSafe), { once: true });
    if (heroImg?.complete) clearTimeout(failSafe);
    kills.push(() => clearTimeout(failSafe));

    /* "video" backgrounds: slow push on stills (stand-in for the reference's looping studio footage) */
    if (!RM) {
      R.querySelectorAll<HTMLElement>("[data-drift]").forEach((el, i) => {
        const t = gsap.fromTo(el, { scale: 1.08, xPercent: i % 2 ? 1.5 : -1.5 }, { scale: 1, xPercent: 0, duration: 18, ease: "sine.inOut", repeat: -1, yoyo: true });
        kills.push(() => t.kill());
      });
    }

    /* phone sheet menu */
    const sheet = R.querySelector<HTMLElement>(".cb-sheet")!;
    const burger = R.querySelector<HTMLButtonElement>(".cb-burger")!;
    const menu = sheetMenu(sheet, {
      close: ".cb-sheet-x",
      toggles: "[data-sub-toggle]",
      reduced: RM,
      onToggle: (open) => {
        burger.setAttribute("aria-expanded", String(open));
        R.classList.toggle("menu-open", open);
        if (open) lenis?.stop(); else lenis?.start();
      },
    });
    burger.addEventListener("click", menu.open);
    kills.push(() => { burger.removeEventListener("click", menu.open); menu.kill(); });

    /* season poster popup: fades in (1.2s) over a dimmed page ten seconds in, once per session */
    const pop = R.querySelector<HTMLElement>(".cb-pop")!;
    const force = q.get("popup");
    const popup = promoPopup(pop, {
      delay: force === "1" ? 1.5 : 10,
      fade: RM ? 0 : 1.2,
      close: ".cb-pop-x",
      backdrop: ".cb-pop-bg",
      remember: force === "1" ? false : "calloway-season-seen",
      auto: force !== "0",
      onOpen: () => lenis?.stop(),
      onClose: () => lenis?.start(),
    });
    kills.push(popup.kill);

    return () => kills.forEach((k) => k());
  }, []);

  const onSubmit = (k: string) => (e: React.FormEvent) => { e.preventDefault(); setSent(k); };

  return (
    <div className="calloway" ref={root} id="top">
      {/* ---------- header ---------- */}
      <header className="cb-head">
        <a href="#top" className="cb-head-logo"><Logo /></a>
        <nav className="cb-nav" aria-label="Main">
          {NAV.map((n) => (
            <div className="cb-nav-item" key={n.label}>
              <a href={n.href}>{n.label}</a>
              {n.sub && (
                <div className="cb-drop">
                  {n.sub.map((s) => <a href={n.href} key={s}>{s}</a>)}
                </div>
              )}
            </div>
          ))}
        </nav>
        <button className="cb-burger" aria-label="Open menu" aria-expanded="false"><i /><i /><i /></button>
      </header>

      {/* ---------- phone sheet menu ---------- */}
      <div className="cb-sheet" aria-hidden="true">
        <button className="cb-sheet-x" aria-label="Close menu"><svg viewBox="0 0 20 20"><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="1.3" /></svg></button>
        <LogoLine />
        <ul className="cb-sheet-list">
          {NAV.map((n, i) => (
            <li key={n.label}>
              <div className="cb-sheet-row">
                {n.sub && <button data-sub-toggle aria-expanded="false" aria-controls={`cb-sub-${i}`} aria-label={`More ${n.label}`}><Chevron /></button>}
                <a href={n.href}>{n.label}</a>
              </div>
              {n.sub && <ul className="cb-sheet-sub" id={`cb-sub-${i}`}>{n.sub.map((s) => <li key={s}><a href={n.href}>{s}</a></li>)}</ul>}
            </li>
          ))}
        </ul>
        <div className="cb-spin"><Fig i={7} /></div>
      </div>

      <main>
        {/* ---------- hero ---------- */}
        <section className="cb-hero">
          <div className="cb-hero-media"><div data-drift className="cb-drift"><Photo id={IMG.hero} w={1800} alt="A dancer reaching through an arm line in a grey studio" /></div></div>
          <h1 className="cb-hero-title" aria-label={HERO.title.join(" ")}>{HERO.title.map((l) => <span key={l}>{l}</span>)}</h1>
          <div className="cb-join"><a href="#programs" className="cb-join-in"><span>{HERO.join[0]}<br />{HERO.join[1]}</span></a></div>
          <p className="cb-hero-sub">{HERO.sub}</p>
        </section>

        {/* ---------- philosophy split ---------- */}
        <section className="cb-split">
          <div className="cb-split-media"><div data-drift className="cb-drift"><Photo id={IMG.pointe} w={1200} alt="Pointe shoes on a studio floor" /></div></div>
          <div className="cb-split-copy">
            <div data-enter="fade">
              {PHILOSOPHY.map((p) => <p key={p}>{p}</p>)}
              <More label="Learn More" dark href="#director" />
            </div>
            <Photo className="cb-round cb-split-img" id={IMG.barre} w={1000} h={620} alt="A ballet class at the barre, black and white" />
          </div>
        </section>

        {/* ---------- programs ---------- */}
        <section className="cb-titlebar" id="programs"><h2 data-enter="float">{PROGRAMS.title}</h2></section>
        <section className="cb-cols cb-programs">
          <div className="cb-col">
            <h3 className="cb-lead">{PROGRAMS.lead[0]}<br />{PROGRAMS.lead[1]}</h3>
            <More label="Learn More" />
          </div>
          <div className="cb-col"><p className="cb-body18">{PROGRAMS.body}</p></div>
          <div className="cb-col cb-col-img"><Photo className="cb-round" id={IMG.programs} w={700} h={800} alt="A dancer stretching over a block" /></div>
        </section>

        {/* ---------- purpose ---------- */}
        <section className="cb-banner">
          <div className="cb-banner-media"><div data-drift className="cb-drift"><Photo id={IMG.purpose} w={1800} alt="Worn pointe shoes resting against a wall" /></div></div>
          <h2 data-enter="float">{PURPOSE.title[0]}<br />{PURPOSE.title[1]}</h2>
        </section>
        <section className="cb-cols cb-purpose">
          {PURPOSE.cells.map((c, i) =>
            c.kind === "text" ? (
              <div className="cb-col cb-cell" key={i}>
                <Fig i={c.fig} />
                <p>{c.text}</p>
              </div>
            ) : (
              <div className="cb-col cb-col-img cb-cell-img" key={i}>
                <Photo className="cb-round" id={IMG[c.img]} w={700} h={600} alt="Students in class at the barre" />
              </div>
            ),
          )}
        </section>

        {/* ---------- director ---------- */}
        <section className="cb-titlebar is-dark" id="director"><h2 data-enter="float">{DIRECTOR.title}</h2></section>
        <section className="cb-director">
          <div className="cb-director-l"><Photo className="cb-round cb-portrait" id={IMG.director} w={720} h={900} crop="faces" alt="Portrait of the school director, black and white" /></div>
          <div className="cb-director-r">
            <h3 className="cb-lead">{DIRECTOR.lead[0]}<br />{DIRECTOR.lead[1]}</h3>
            <p className="cb-body15">{DIRECTOR.body}</p>
            <More label="Read More" dark href="#director" />
          </div>
        </section>

        {/* ---------- notes (sample, not reviews) ---------- */}
        <section className="cb-titlebar"><h2 data-enter="float">{NOTES.title}</h2><span className="cb-sample">{NOTES.label}</span></section>
        <section className="cb-cols cb-notes">
          {NOTES.items.map((n) => (
            <article className="cb-col cb-note" key={n.by}>
              <Fig i={n.fig} />
              <h3>{n.head}</h3>
              <p className="cb-body15">{n.body}</p>
              <p className="cb-by">{n.by}</p>
            </article>
          ))}
        </section>

        {/* ---------- full-bleed strip ---------- */}
        <section className="cb-strip"><div data-drift className="cb-drift"><Photo id={IMG.strip} w={1800} alt="A dancer bending to tie a pointe shoe" /></div></section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="cb-foot" id="footer">
        <div className="cb-foot-l">
          <div className="cb-foot-top">
            <a href="#top" className="cb-foot-logo"><Logo /></a>
            <div className="cb-foot-menu">
              <p className="cb-foot-h">Menu</p>
              <ul>{FOOTER_MENU.map((m) => <li key={m}><a href="#top">{m}</a></li>)}</ul>
            </div>
            <div className="cb-foot-addr">
              <p className="cb-foot-h">Address</p>
              <p>{CONTACT.place}<br />{CONTACT.lines[0]}<br />{CONTACT.lines[1]}</p>
              <p><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
            </div>
          </div>
          <form className="cb-news" onSubmit={onSubmit("news")}>
            <p className="cb-foot-big">Stay Updated</p>
            <p className="cb-foot-small">Let us glissade into your inbox.</p>
            <label className="cb-field"><span>Email *</span><input type="email" required /></label>
            <button className="cb-submit">{sent === "news" ? "Thank you" : "Submit"}</button>
          </form>
        </div>
        <form className="cb-foot-r" onSubmit={onSubmit("msg")}>
          <p className="cb-foot-big">Ready to take the next step?</p>
          <p className="cb-foot-h">Message us here</p>
          <label className="cb-field"><span>Name *</span><input required /></label>
          <label className="cb-field"><span>Email *</span><input type="email" required /></label>
          <label className="cb-field cb-field-msg"><span>Message</span><textarea rows={3} /></label>
          <button className="cb-submit">{sent === "msg" ? "Thank you" : "Submit"}</button>
        </form>
        <div className="cb-foot-bar">
          <p>Follow us on <a href="#top">Instagram</a></p>
          <p>&copy;2026 Calloway Ballet</p>
          <p><a href="#top">Terms of Service</a> <a href="#top">Privacy Policy.</a></p>
          <p className="cb-footnote">{FOOTNOTE}</p>
        </div>
      </footer>

      {/* ---------- season poster popup ---------- */}
      <div className="cb-pop" aria-label="This season's show">
        <div className="cb-pop-bg" />
        <div className="cb-poster">
          <button className="cb-pop-x" aria-label="Close"><svg viewBox="0 0 20 20"><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="1.4" /></svg></button>
          <p className="cb-poster-by">{SHOW.by}</p>
          <div className="cb-poster-grid">
            <PosterArt />
            <div className="cb-poster-copy">
              <p className="cb-poster-co">{SHOW.company}</p>
              <p className="cb-poster-title">{SHOW.title}</p>
              <ul>{SHOW.dates.map((d) => <li key={d}>{d}</li>)}</ul>
              <p className="cb-poster-venue"><b>{SHOW.venue[0]}</b><br />{SHOW.venue[1]}</p>
              <a href="#footer" className="cb-poster-cta">{SHOW.cta}</a>
              <p className="cb-poster-sample">Sample season poster for this replica</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
