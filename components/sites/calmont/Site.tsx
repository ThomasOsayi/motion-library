"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { collageShrink } from "@/lib/patterns/collage-shrink";
import { leanSlider } from "@/lib/patterns/lean-slider";
import { ratchetSlides } from "@/lib/patterns/ratchet-slides";
import { windowReveal } from "@/lib/patterns/window-reveal";
import Nav, { Wordmark } from "./Nav";
import Meadow from "./Meadow";
import { IMG, HERO, HELP, MISSION, PHILOSOPHY, PROMISE, END, FOOTER } from "./content";

const Chev = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CircleArrow = () => (
  <svg viewBox="0 0 512 512" width="14" height="14" aria-hidden="true">
    <circle cx="256" cy="256" r="224" fill="none" stroke="currentColor" strokeWidth="48" />
    <path d="M140 256h190M262 170l86 86-86 86" fill="none" stroke="currentColor" strokeWidth="48" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** heading split into letters inside unbreakable words, for the 20ms-per-letter rise */
function Chars({ text, start = 0 }: { text: string; start?: number }) {
  let n = start;
  return (
    <>
      {text.split(/(\s+)/).map((w, i) =>
        /^\s+$/.test(w) ? w : (
          <span key={i} className="cm-w">
            {Array.from(w).map((ch, j) => <span key={j} className="cm-c" style={{ "--i": n++ } as React.CSSProperties}>{ch}</span>)}
          </span>
        ),
      )}
    </>
  );
}

function Footer() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <footer className="cm-foot">
      <div className="cm-foot__grid">
        <div className="cm-foot__form">
          <h2 className="cm-foot__title">{FOOTER.title[0]}<br />{FOOTER.title[1]}</h2>
          <p className="cm-foot__sub">{FOOTER.sub}</p>
          <form onSubmit={submit} className="cm-form">
            <input aria-label="Name" placeholder="Name" name="name" autoComplete="name" />
            <input aria-label="Email" placeholder="Email" name="email" type="email" autoComplete="email" />
            <button type="submit">{FOOTER.cta}</button>
            <p className="cm-form__note" aria-live="polite">{sent ? "Thank you. This is a sample form, so nothing was sent." : ""}</p>
          </form>
        </div>
        <div className="cm-foot__cols">
          <div>
            <h3>About</h3>
            <ul>{FOOTER.about.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul>{FOOTER.services.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul>
          </div>
          <div className="cm-foot__brand">
            <Wordmark className="cm-word--foot" />
            <p>{FOOTER.meaning}</p>
          </div>
        </div>
      </div>
      <div className="cm-foot__legal">
        <p className="cm-foot__label">{FOOTER.label}</p>
        {FOOTER.notes.map((n) => <p key={n}>{n}</p>)}
        <p>{FOOTER.credit}</p>
      </div>
      <div className="cm-foot__giant" aria-hidden="true">CALMONT</div>
    </footer>
  );
}

export default function Site() {
  const R = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = R.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 767px)").matches;
    root.classList.toggle("cm-rm", RM);
    const kills: (() => void)[] = [];

    // hero picture fades in once it has arrived
    const heroImg = root.querySelector<HTMLImageElement>(".cm-collage__media img");
    const ready = () => root.querySelector(".cm-collage__frame")?.classList.add("is-ready");
    if (heroImg?.complete && heroImg.naturalWidth) ready(); else { heroImg?.addEventListener("load", ready, { once: true }); heroImg?.addEventListener("error", ready, { once: true }); }
    const readyT = window.setTimeout(ready, 4000);
    kills.push(() => clearTimeout(readyT));

    // house entrance: rise 22px + fade, 700ms cubic-bezier(.16,1,.3,1), (order - 1) x 120ms, replays on every entry;
    // off on phones like the reference
    if (!RM && !phone) {
      root.classList.add("cm-ent-on");
      const io = new IntersectionObserver((es) => {
        for (const e of es) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) el.classList.add("is-in");
          else if (e.intersectionRatio === 0) el.classList.remove("is-in");
        }
      }, { rootMargin: "0px 0px -12% 0px", threshold: [0, 0.01] });
      root.querySelectorAll<HTMLElement>("[data-ent]:not([data-ent-frame])").forEach((el) => io.observe(el));
      kills.push(() => io.disconnect());
    }

    // collage hero
    const col = root.querySelector<HTMLElement>(".cm-collage")!;
    const back = root.querySelector<HTMLElement>(".cm-bdh");
    if (!RM) {
      kills.push(collageShrink(col, {
        shrink: 0.7, arrive: 0.75, hold: 0.02, head: 0.1, release: 0.85, zoom: 1.25, satpar: 120, radius: [0, 32],
        onFrame: (p) => { if (back && !phone) back.classList.toggle("is-in", p > 0.02); },
      }));
    } else { col.classList.add("is-shrinking"); back?.classList.add("is-in"); }

    // How we help slider
    const sl = root.querySelector<HTMLElement>(".cm-slider");
    if (sl) kills.push(leanSlider(sl, { lean: 0.8, reduced: RM }));

    // pinned slides with the promise window as the finale
    const hs = root.querySelector<HTMLElement>(".cm-slides")!;
    const stage = root.querySelector<HTMLElement>(".cm-reveal")!;
    const phil = root.querySelector<HTMLElement>(".cm-phil__img img");
    if (!RM) {
      const wr = windowReveal(stage, { blur: 24, radius: 16, zoom: [1.45, 1] });
      kills.push(() => wr.kill());
      kills.push(ratchetSlides(hs, {
        count: 3, entry: 10, travel: 200, exit: 10, threshold: 0.28, spring: { k: 130, c: 26 },
        finale: { span: 300, setProgress: wr.setProgress },
        onRail: (pos) => {
          // the philosophy picture trails the rail like a deeper layer
          if (phil) phil.style.transform = `translate3d(${((1 - pos) * -0.16 * innerWidth).toFixed(1)}px,0,0) scale(1.18)`;
        },
      }));
    }

    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="calmont" ref={R}>
      <Nav />
      <main>
        {/* ---------- collage hero ---------- */}
        <section className="cm-collage" aria-label="Introduction">
          <div className="cm-collage__sticky" data-cs="sticky">
            <div className="cm-collage__plane" data-cs="plane">
              <div className="cm-collage__sats" aria-hidden="true">
                {IMG.sats.map((s) => (
                  <div key={s.cls} className={`cm-sat cm-sat--${s.cls}`} data-cs="sat" data-depth={s.depth}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt="" loading="eager" decoding="async" />
                  </div>
                ))}
              </div>
            </div>
            <div className="cm-collage__backdrop">
              <h2 className="cm-bdh">
                <Chars text={HERO.backdrop.lead} />
                <em><Chars text={HERO.backdrop.em} start={HERO.backdrop.lead.replace(/\s/g, "").length} /></em>
                <Chars text={HERO.backdrop.tail} start={(HERO.backdrop.lead + HERO.backdrop.em).replace(/\s/g, "").length} />
              </h2>
            </div>
            <div className="cm-collage__proxy" data-cs="proxy" aria-hidden="true" />
            <div className="cm-collage__frame" data-cs="frame">
              <div className="cm-collage__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG.hero} srcSet={`${IMG.heroSm} 900w, ${IMG.hero} 2000w`} sizes="100vw" alt="Misty hills at dusk above a field of wildflowers" fetchPriority="high" />
              </div>
              <div className="cm-collage__lock" data-cs="lock">
                <div className="cm-hero">
                  <p className="cm-hero__eyebrow" data-ent="2">{HERO.eyebrow}</p>
                  <h1 className="cm-hero__title" data-ent="2">{HERO.title[0]}<br />{HERO.title[1]}</h1>
                  <div className="cm-hero__low">
                    <p className="cm-hero__sub" data-ent="3">{HERO.sub}</p>
                    <div data-ent="5"><a href="#" className="cm-btn cm-btn--fill" onClick={(e) => e.preventDefault()}>{HERO.cta}</a></div>
                  </div>
                </div>
              </div>
              <a href="#" className="cm-collage__btn" data-cs="btn" onClick={(e) => e.preventDefault()}>
                <span>{HERO.button}</span><CircleArrow />
              </a>
            </div>
          </div>
        </section>

        {/* ---------- how we help ---------- */}
        <section className="cm-help" aria-labelledby="cm-help-t">
          <h2 id="cm-help-t" className="cm-help__title" data-ent="2">{HELP.title}</h2>
          <div className="cm-slider">
            <div className="cm-slider__stage" data-ls="stage">
              <div className="cm-slider__rail" data-ls="rail">
                {HELP.cards.map((c) => (
                  <article key={c.title} className="cm-card" data-ls="card">
                    <div className="cm-card__in" data-ent="1">
                      <div className="cm-card__head">
                        <h3>{c.title}</h3>
                        <a href="#" className="cm-card__btn" onClick={(e) => e.preventDefault()}>Explore</a>
                      </div>
                      <p>{c.body}</p>
                      <div className="cm-card__img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.img} alt="" loading="lazy" decoding="async" data-ls="par" draggable={false} />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="cm-slider__foot">
              <div className="cm-slider__btns">
                <button type="button" className="cm-slider__btn" data-ls="prev" aria-label="Previous"><Chev dir="l" /></button>
                <button type="button" className="cm-slider__btn" data-ls="next" aria-label="Next"><Chev dir="r" /></button>
              </div>
              <div className="cm-slider__track"><span data-ls="marker" /></div>
            </div>
          </div>
        </section>

        {/* ---------- pinned slides: mission, philosophy, promise (window into the sea) ---------- */}
        <section className="cm-slides" aria-label="Our mission, philosophy and promise">
          <div className="cm-slides__sticky" data-rs="sticky">
            <div className="cm-slides__rail" data-rs="rail">
              <div className="cm-slide cm-mission">
                <div className="cm-mission__in">
                  <p className="cm-eyebrow" data-ent="1">{MISSION.eyebrow}</p>
                  <h2 className="cm-h2" data-ent="2">{MISSION.title}</h2>
                  <p className="cm-body" data-ent="3">{MISSION.body}</p>
                  <p className="cm-body cm-body--b" data-ent="3">{MISSION.strong}</p>
                  <div data-ent="4"><a href="#" className="cm-btn cm-btn--line" onClick={(e) => e.preventDefault()}>{MISSION.cta}</a></div>
                </div>
                <Meadow className="cm-meadow" />
              </div>

              <div className="cm-slide cm-phil">
                <div className="cm-phil__text">
                  <p className="cm-eyebrow" data-ent="1">{PHILOSOPHY.eyebrow}</p>
                  <h2 className="cm-h3" data-ent="2">{PHILOSOPHY.title}</h2>
                  <p className="cm-body" data-ent="3">{PHILOSOPHY.body}</p>
                  <p className="cm-body cm-body--b" data-ent="3">{PHILOSOPHY.strong}</p>
                  <div data-ent="4"><a href="#" className="cm-btn cm-btn--line" onClick={(e) => e.preventDefault()}>{PHILOSOPHY.cta}</a></div>
                </div>
                <div className="cm-phil__img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={IMG.philosophy} alt="A lone tree on a rolling hill in morning haze" loading="lazy" decoding="async" />
                </div>
              </div>

              <div className="cm-slide cm-slide--finale">
                <div className="cm-reveal">
                  <div className="cm-reveal__film" data-wr="film">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={IMG.sea} srcSet={`${IMG.seaSm} 1200w, ${IMG.sea} 2400w`} sizes="100vw" alt="Calm sea under a bright sun" loading="lazy" decoding="async" />
                  </div>
                  <svg className="cm-reveal__mask" data-wr="mask" aria-hidden="true" preserveAspectRatio="none">
                    <path data-wr="hole" fillRule="evenodd" />
                  </svg>
                  <div className="cm-reveal__window" data-wr="window" aria-hidden="true" />
                  <div className="cm-reveal__content">
                    <div className="cm-glass cm-promise__lead">
                      <p className="cm-eyebrow" data-ent="1">{PROMISE.eyebrow}</p>
                      <h2 className="cm-h4" data-ent="2">{PROMISE.title}</h2>
                    </div>
                    <div className="cm-glass cm-promise__list">
                      <ul>{PROMISE.list.map((l, i) => <li key={l} data-ent={String(2 + i)}>{l}</li>)}</ul>
                      <div data-ent="6"><a href="#" className="cm-btn cm-btn--line" onClick={(e) => e.preventDefault()}>{PROMISE.cta}</a></div>
                    </div>
                  </div>
                  <div className="cm-end" data-frame="end">
                    <p className="cm-end__eyebrow" data-ent-frame="1" style={{ "--o": 1 } as React.CSSProperties}>{END.eyebrow}</p>
                    <h2 className="cm-end__title" data-ent-frame="1" style={{ "--o": 2 } as React.CSSProperties}>{END.title[0]}<br />{END.title[1]}</h2>
                    <p className="cm-end__sub" data-ent-frame="1" style={{ "--o": 3 } as React.CSSProperties}>{END.sub[0]}<br />{END.sub[1]}</p>
                    <div className="cm-end__panel" data-ent-frame="1" style={{ "--o": 4 } as React.CSSProperties}>
                      {END.cols.map((c) => (
                        <div key={c.t} className="cm-end__col"><h3>{c.t}</h3><p>{c.b}</p></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
