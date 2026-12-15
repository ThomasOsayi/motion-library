"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { cardFanCarousel } from "@/lib/patterns/card-fan-carousel";
import { peekList } from "@/lib/patterns/peek-list";
import { discCursor } from "@/lib/patterns/disc-cursor";
import { flipMarquee } from "@/lib/patterns/flip-marquee";
import Header, { Ico, Logo } from "./Header";
import {
  img, HERO, INTRO, DESTS, DEST_BG, TRIP_TYPES, MONTHS, JOURNEY, ITIN, NOTES, STAYS_INTRO, STAYS, CLOSE, NEWS, CTA, FOOTER,
} from "./content";
import { ArrowL, ArrowR, Down, Ornament, Pin, Play, Ring, Sparkle, Social, Close } from "./icons";

gsap.registerPlugin(ScrollTrigger);

/** Outline pill with a label and a round dashed-ring arrow (fills on hover). */
const Btn = ({ children, href = "#top", fill = false, onClick, icon = true }: { children: string; href?: string; fill?: boolean; onClick?: () => void; icon?: boolean }) => (
  <a href={href} className={`er-btn${fill ? " er-btn--fill" : ""}`} onClick={(e) => { if (onClick) { e.preventDefault(); onClick(); } }}>
    <span className="er-btn__label">{children}</span>
    {icon && <Ico />}
  </a>
);
const Bare = ({ children, href = "#top", icon }: { children: string; href?: string; icon?: React.ReactNode }) => (
  <a href={href} className="er-bare">{icon}<span className="er-bare__l">{children}</span></a>
);
/** Serif heading where the middle part is set in the italic. */
const Ital = ({ parts, as: As = "h3", c = "" }: { parts: readonly string[]; as?: "h1" | "h2" | "h3"; c?: string }) => (
  <As className={`er-serif ${c}`}>{parts[0]} <i>{parts[1]}</i>{parts[2] ? ` ${parts[2]}` : ""}</As>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<"type" | "month">("type");
  const [note, setNote] = useState(0);
  const [stay, setStay] = useState(0);
  const [film, setFilm] = useState<number | null>(null);
  const [joined, setJoined] = useState(false);

  const plan = () => {
    const el = document.getElementById("plan");
    const l = (root.current as (HTMLDivElement & { lenis?: Lenis | null }) | null)?.lenis;
    if (el) { if (l) l.scrollTo(el, { offset: -60 }); else el.scrollIntoView({ behavior: "smooth" }); }
  };

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // the reference only runs smooth scroll, parallax, reveals and the cursor on fine-pointer screens 960px and up
    const motion = matchMedia("(min-width: 960px) and (hover: hover) and (pointer: fine)").matches && !RM;
    R.dataset.motion = String(motion);
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (motion) {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    (R as HTMLDivElement & { lenis?: Lenis | null }).lenis = lenis;
    const q = <T extends Element = HTMLElement>(s: string) => [...R.querySelectorAll(s)] as T[];

    /* destinations: fanned cards over a sliding panorama, 6s autoplay, 1.5s transitions */
    const sec = R.querySelector<HTMLElement>(".er-dest")!;
    const fan = cardFanCarousel({
      slides: q(".er-dest__slide"),
      backgrounds: q(".er-dest__bgslide"),
      bullets: q(".er-dest__bullet"),
      prev: sec.querySelector<HTMLElement>(".er-dest__prev"),
      next: sec.querySelector<HTMLElement>(".er-dest__next"),
      hoverEl: sec,
      progressEl: sec.querySelector<HTMLElement>(".er-dest__pag"),
      reduced: RM,
    });
    kills.push(() => fan.kill());

    const ctx = gsap.context(() => {
      if (!motion) return;
      /* hero: copy and photo drift down 300px as the hero scrolls away */
      const hero = R.querySelector(".er-hero")!;
      gsap.to([".er-hero__main", ".er-hero__bg"], { y: 300, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });

      /* intro montage parallax (primary 5 to -5, secondary -5 to 5 yPercent) */
      const m = R.querySelector(".er-montage")!;
      gsap.fromTo(".er-montage__primary", { yPercent: 5 }, { yPercent: -5, ease: "none", scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".er-montage__secondary img", { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true } });

      /* big film still: inset 20% opens to full as it reaches the bottom, then the frame drifts 30% */
      const v = R.querySelector<HTMLElement>(".er-film")!;
      const vi = v.querySelector<HTMLElement>(".er-film__media")!;
      vi.style.clipPath = "inset(20%)";
      ScrollTrigger.create({
        trigger: v, start: "center bottom", end: "bottom bottom", scrub: true,
        onUpdate: (s) => { vi.style.clipPath = `inset(${(20 * (1 - s.progress)).toFixed(3)}%)`; },
      });
      gsap.to(".er-film__container", { yPercent: 30, ease: "none", scrollTrigger: { trigger: v, start: "bottom bottom", end: "bottom top", scrub: true } });

      /* journey photos rise 20% inside their frames */
      q(".er-journey__img").forEach((f) => gsap.to(f.querySelector("img"), { yPercent: 20, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } }));

      /* reveals: script kickers unblur (1.4s expo.out), headings rise 40px out of a 20px blur (1.6s), the rest
         fades up 40px in batches (2s expo.out, .15s stagger); below the fold they wait for top 80% */
      const below = (el: Element) => el.getBoundingClientRect().top + scrollY > innerHeight;
      q(".er-hr").forEach((el) => gsap.fromTo(el, { autoAlpha: 0, filter: "blur(5px)" }, { autoAlpha: 1, filter: "blur(0px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, once: true, start: below(el) ? "top 80%" : "top bottom" } }));
      q(".er-hd").forEach((el) => gsap.fromTo(el, { autoAlpha: 0, y: 40, filter: "blur(20px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, once: true, start: below(el) ? "top 80%" : "top bottom" } }));
      gsap.set(".er-fi", { autoAlpha: 0, y: 40 });
      ScrollTrigger.batch(".er-fi", {
        batchMax: 10, once: true,
        start: (s: ScrollTrigger) => (below(s.trigger as Element) ? "top bottom-=150px" : "top bottom"),
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 2, ease: "expo.out", stagger: 0.15 }),
      } as ScrollTrigger.BatchVars);
      q(".er-cards").forEach((c) => {
        const cards = c.querySelectorAll(".er-card");
        gsap.set(cards, { autoAlpha: 0, y: 40 });
        gsap.to(cards, { autoAlpha: 1, y: 0, duration: 2, ease: "expo.out", stagger: 0.15, clearProps: "all", scrollTrigger: { trigger: c, once: true, start: below(c) ? "top bottom-=150px" : "top bottom" } });
      });
    }, R);

    /* huge type band that reverses with the scroll direction */
    kills.push(flipMarquee(R.querySelector<HTMLElement>(".er-journey__marquee")!, { track: ".er-mq__scroll", collection: ".er-mq__set", speed: 15, scrollShift: 10, copies: 2, reduced: RM }));
    /* trip types: two photos peek out of each hovered word */
    if (!RM) kills.push(peekList(R.querySelector<HTMLElement>(".er-peek")!, { item: ".er-peek__item", left: ".er-peek__img--l", right: ".er-peek__img--r" }));
    /* "View" disc over the destination titles */
    if (motion) kills.push(discCursor({ size: "var(--er-py-lg)", bg: "#fff", color: "#5c5448", font: "var(--er-sans)", fontSize: "calc(.9 * var(--er-r))", parent: R }));

    requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    addEventListener("load", onLoad);
    return () => {
      removeEventListener("load", onLoad);
      kills.forEach((k) => k());
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  /* planner notes autoplay-free slider; stays slider keys */
  const nNotes = NOTES.items.length;
  const nStays = STAYS.length;
  const stayRel = (i: number) => { let r = i - stay; if (r > nStays / 2) r -= nStays; if (r < -nStays / 2) r += nStays; return r; };

  return (
    <div className="emberroad" ref={root} id="top">
      <Header onPlan={plan} />

      {/* ---------------- hero ---------------- */}
      <section className="er-hero">
        <div className="er-hero__main">
          <div className="er-hero__content">
            <h2 className="er-hero__h er-serif er-hd">{HERO.lines[0]} <span className="er-hero__line"><i>{HERO.lines[1]}</i> {HERO.lines[2]}</span></h2>
            <h1 className="er-hero__desc er-fi">{HERO.desc[0]} <br className="er-dbr" />{HERO.desc[1]}</h1>
          </div>
          <a href="#intro" className="er-hero__scroll er-fi"><span className="er-hero__circle"><Down /></span><span>Scroll to discover</span></a>
        </div>
        <div className="er-hero__bg" aria-hidden="true">
          {HERO.imgs.map((h, i) => <img key={h} src={img(h)} alt="" className="er-hero__kb" style={{ animationDelay: `${i === 0 ? -1.6 : i * 7}s` }} fetchPriority={i === 0 ? "high" : "auto"} />)}
        </div>
      </section>

      {/* ---------------- intro + montage ---------------- */}
      <section className="er-intro er-px er-py-xl" id="intro">
        <div className="er-intro__grid">
          <div className="er-intro__text">
            <h2 className="er-hand er-hr">{INTRO.hand}</h2>
            <p className="er-serif er-fs-xl er-hd">{INTRO.text}</p>
            <div className="er-fi er-mt-btn"><Btn href="#ideas">{INTRO.cta}</Btn></div>
          </div>
          <div className="er-intro__media">
            <div className="er-montage">
              <div className="er-montage__primary"><img src={img("intro1")} alt="Blue-painted stairway with woven baskets in a Moroccan hill town" loading="lazy" /></div>
              <div className="er-montage__secondary"><img src={img("intro2")} alt="Textiles drying on a rooftop" loading="lazy" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- destinations carousel ---------------- */}
      <section className="er-dest" id="destinations" aria-roledescription="carousel" aria-label="Destinations">
        <div className="er-dest__fg">
          {DESTS.map((d) => (
            <div className="er-dest__slide" key={d.id}>
              <a href="#destinations" className="er-dest__title" data-fan-title data-cursor="View">{d.name}</a>
              <div className="er-dest__imgs">
                {d.imgs.map((m, k) => <div className="er-dest__card" data-fan-card key={m}><img src={img(m)} alt={`${d.name} travel scene ${k + 1}`} loading="lazy" /></div>)}
              </div>
            </div>
          ))}
        </div>
        <div className="er-dest__bg" aria-hidden="true">
          {DEST_BG.map((b) => <div className="er-dest__bgslide" key={b}><img src={img(b)} alt="" loading="lazy" /></div>)}
        </div>
        <div className="er-dest__foot">
          <div className="er-dest__pag">
            {DESTS.map((d, i) => (
              <button className="er-dest__bullet" key={d.id} aria-label={`Show ${d.name}`}>
                <span className="er-dest__prog" /><span className="er-dest__num">{String(i + 1).padStart(2, "0")}</span><span className="er-dest__lbl">{d.name}</span>
              </button>
            ))}
          </div>
          <div className="er-dest__nav">
            <button className="er-dest__prev er-round" aria-label="Previous destination"><Ico left /></button>
            <button className="er-dest__next er-round" aria-label="Next destination"><Ico /></button>
          </div>
        </div>
      </section>

      {/* ---------------- this way for ideas ---------------- */}
      <section className="er-px er-py-xl er-ideas" id="ideas">
        <div className="er-center">
          <h2 className="er-hand er-hr">Your next trip</h2>
          <Ital parts={["This way for", "ideas"]} c="er-fs-3xl er-hd" />
        </div>
        <div className="er-tabs">
          <div className="er-tabs__nav er-fi">
            <div className="er-tabs__pill" role="tablist">
              <button role="tab" aria-selected={tab === "type"} className={tab === "type" ? "is-active" : ""} onClick={() => { setTab("type"); setTimeout(() => ScrollTrigger.refresh(), 100); }}>By Trip Type</button>
              <button role="tab" aria-selected={tab === "month"} className={tab === "month" ? "is-active" : ""} onClick={() => { setTab("month"); setTimeout(() => ScrollTrigger.refresh(), 100); }}>By Month</button>
            </div>
          </div>
          <div className="er-tabs__content er-fi">
            <div className={`er-tabs__pane${tab === "type" ? " is-active" : ""}`}>
              <div className="er-peek">
                {TRIP_TYPES.map((t) => (
                  <a href="#itineraries" className="er-peek__item" key={t.title}>
                    <span className="er-peek__title">{t.title}</span>
                    <img src={img(t.a)} alt="" className="er-peek__img er-peek__img--l" loading="lazy" />
                    <img src={img(t.b)} alt="" className="er-peek__img er-peek__img--r" loading="lazy" />
                  </a>
                ))}
              </div>
              <div className="er-center er-mt-md"><Bare href="#itineraries" icon={<Sparkle />}>Not sure yet? Start with an idea</Bare></div>
            </div>
            <div className={`er-tabs__pane${tab === "month" ? " is-active" : ""}`}>
              <div className="er-months">
                {MONTHS.map((m) => <a href="#itineraries" className="er-months__item" key={m}><span className="er-months__t">{m}</span><Ico /></a>)}
              </div>
              <div className="er-center er-mt-md"><Bare href="#itineraries" icon={<Sparkle />}>Not sure yet? Start with an idea</Bare></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- film still that opens up ---------------- */}
      <section className="er-film" aria-label="On the road">
        <div className="er-film__container">
          <div className="er-film__media"><img src={img("film")} alt="Sandstone rock rising out of red dunes" loading="lazy" /></div>
        </div>
      </section>

      {/* ---------------- journey ---------------- */}
      <section className="er-journey">
        <div className="er-journey__imgs" aria-hidden="true">
          {JOURNEY.imgs.map((j) => <div className="er-journey__img" key={j}><img src={img(j)} alt="" loading="lazy" /></div>)}
        </div>
        <div className="er-journey__marquee">
          <div className="er-mq__scroll">
            <div className="er-mq__set"><p className="er-mq__p">{JOURNEY.marquee[0]} <i>{JOURNEY.marquee[1]}</i> {JOURNEY.marquee[2]}</p></div>
          </div>
        </div>
        <div className="er-journey__content er-px">
          <div className="er-journey__col">
            <h2 className="er-hand er-hr">{JOURNEY.hand}</h2>
            <div className="er-journey__body er-fi"><p>{JOURNEY.body}</p></div>
            <div className="er-fi er-mt-btn"><Btn href="#stays">{JOURNEY.cta}</Btn></div>
          </div>
        </div>
      </section>

      {/* ---------------- itineraries ---------------- */}
      <section className="er-px er-py-xl er-itin" id="itineraries">
        <div className="er-center">
          <h2 className="er-hand er-hr">{ITIN.hand}</h2>
          <Ital parts={ITIN.title} c="er-fs-2xl er-tb-8 er-hd" />
          <div className="er-rich er-tb-30 er-fi"><p>{ITIN.body}</p></div>
        </div>
        <div className="er-cards">
          {ITIN.cards.map((c) => (
            <a className="er-card" href="#plan" key={c.title} onClick={(e) => { e.preventDefault(); plan(); }}>
              <div className="er-card__img">
                {c.badge && <span className="er-card__badge">Planner pick</span>}
                <img src={img(c.img)} alt={`${c.title}, ${c.where}`} loading="lazy" />
              </div>
              <div className="er-card__body">
                <span className="er-tag"><Pin />{c.where}</span>
                <span className="er-card__h">{c.title}</span>
                <span className="er-card__d">{c.nights} nights · From $ {c.price} per person · sample price</span>
                <span className="er-btn er-btn--light"><span className="er-btn__label">More info</span></span>
              </div>
            </a>
          ))}
        </div>
        <div className="er-center er-mt-md er-fi"><Btn href="#itineraries">View all itineraries</Btn></div>
        <div className="er-divider" />
        <Ital parts={NOTES.title} as="h2" c="er-fs-2xl er-center er-hd" />
        <div className="er-notes">
          <div className="er-notes__main er-fi">
            <span className="er-notes__label">{NOTES.label}</span>
            <div className="er-notes__view"><div className="er-notes__track" style={{ transform: `translate3d(${-note * 100}%,0,0)` }}>
              {NOTES.items.map((n, i) => (
                <figure className="er-notes__slide" key={i} aria-hidden={i !== note}>
                  <blockquote className="er-notes__q">{n.q}</blockquote>
                  <figcaption className="er-notes__ref">{n.who}</figcaption>
                </figure>
              ))}
            </div></div>
            <div className="er-notes__nav">
              <button className="er-round er-round--light" aria-label="Previous note" onClick={() => setNote((note - 1 + nNotes) % nNotes)}><Ico left /></button>
              <button className="er-round er-round--light" aria-label="Next note" onClick={() => setNote((note + 1) % nNotes)}><Ico /></button>
            </div>
          </div>
          <div className="er-notes__img er-fi"><img src={img(NOTES.img)} alt="A traveller resting on a dune at sunrise" loading="lazy" /></div>
        </div>
        <div className="er-facts er-fi">
          {NOTES.facts.map((f) => <div className="er-facts__item" key={f.k}><span className="er-facts__k">{f.k}</span> <span>{f.v}</span></div>)}
        </div>
        <div className="er-divider" />
      </section>

      {/* ---------------- stays ---------------- */}
      <section className="er-stays" id="stays">
        <div className="er-stays__intro er-px er-center">
          <h2 className="er-hand er-hr">{STAYS_INTRO.hand}</h2>
          <Ital parts={STAYS_INTRO.title} c="er-fs-3xl er-hd" />
          <div className="er-rich er-tb-30 er-fi"><p>{STAYS_INTRO.body}</p></div>
        </div>
        <div className="er-stays__slider">
          <div className="er-stays__track">
            {STAYS.map((s, i) => {
              const r = stayRel(i);
              return (
                <div key={s.name} className={`er-stays__slide${r === 0 ? " is-active" : ""}`} style={{ "--rel": r, opacity: r === 0 ? 1 : Math.abs(r) <= 2 ? 0.5 : 0, zIndex: 10 - Math.abs(r) } as React.CSSProperties} aria-hidden={r !== 0}>
                  <div className="er-stays__top">
                    <h3 className="er-stays__title er-serif">{s.name}</h3>
                    <span className="er-tag"><Pin />{s.where}</span>
                  </div>
                  <div className="er-stays__img"><img src={img(s.img)} alt={s.name} loading="lazy" /></div>
                  <div className="er-stays__bottom">
                    <p className="er-stays__desc">{s.desc}</p>
                    <Btn href="#plan" icon={false} onClick={plan}>More info</Btn>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="er-stays__prev er-round" aria-label="Previous stay" onClick={() => setStay((stay - 1 + nStays) % nStays)}><Ico left /></button>
          <button className="er-stays__next er-round" aria-label="Next stay" onClick={() => setStay((stay + 1) % nStays)}><Ico /></button>
        </div>
      </section>

      <div className="er-ornate" aria-hidden="true"><Ornament /></div>

      {/* ---------------- get up close ---------------- */}
      <section className="er-px er-py-xl er-close">
        <div className="er-center">
          <h2 className="er-hand er-hr">{CLOSE.hand}</h2>
          <Ital parts={CLOSE.title} c="er-fs-3xl er-hd" />
          <div className="er-rich er-tb-30 er-fi">{CLOSE.body.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <div className="er-films">
          {CLOSE.films.map((f, i) => (
            <button className="er-films__slide er-fi" key={f} onClick={() => setFilm(i)} aria-label={`Open sample film still ${i + 1}`}>
              <img src={img(f)} alt="" loading="lazy" />
              <span className="er-play"><span className="er-play__ring"><Ring /></span><Play /></span>
            </button>
          ))}
        </div>
        <p className="er-films__note">{CLOSE.label}</p>
      </section>

      <div className="er-ornate" aria-hidden="true"><Ornament /></div>

      {/* ---------------- journal ---------------- */}
      <section className="er-px er-py-xl er-news" id="journal">
        <h2 className="er-serif er-fs-3xl er-center er-tb-10 er-hd">{NEWS.title[0]} <i>{NEWS.title[1]}</i> {NEWS.title[2]}</h2>
        <div className="er-news__grid">
          <div className="er-news__featured">
            <a className="er-ncard er-fi" href="#journal">
              <div className="er-ncard__img"><img src={img(NEWS.featured.img)} alt="" loading="lazy" /></div>
              <div className="er-ncard__h">{NEWS.featured.title}</div>
              <div className="er-ncard__tags"><span>{NEWS.featured.tags.join(", ")}</span></div>
            </a>
          </div>
          <div className="er-news__list">
            {NEWS.items.map((n) => (
              <a className="er-ncard er-fi" href="#journal" key={n.title}>
                <div className="er-ncard__img"><img src={img(n.img)} alt="" loading="lazy" /></div>
                <div className="er-ncard__h">{n.title}</div>
                <div className="er-ncard__tags">{n.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </a>
            ))}
            <div className="er-fi"><Btn href="#journal">View all articles</Btn></div>
          </div>
        </div>
      </section>

      {/* ---------------- call to action ---------------- */}
      <section className="er-cta er-px" id="plan">
        <div className="er-cta__main">
          <div className="er-cta__h"><Ital parts={CTA.title} as="h2" c="er-fs-3xl er-hd" /></div>
          <div className="er-cta__b">
            <p className="er-fi">{CTA.body}</p>
            <div className="er-fi er-mt-btn"><Btn href="#plan">{CTA.btn}</Btn></div>
          </div>
        </div>
        <div className="er-cta__bg"><img src={img(CTA.img)} alt="" loading="lazy" /></div>
      </section>

      {/* ---------------- footer ---------------- */}
      <footer className="er-foot er-px">
        <div className="er-foot__top er-foot__sec">
          <h2 className="er-serif er-fs-xl">Sign up for news &amp; updates</h2>
          <form className="er-news-signup" onSubmit={(e) => { e.preventDefault(); setJoined(true); }}>
            <input type="email" required placeholder={joined ? "Thank you. This sample form sends nothing." : "Subscribe to our newsletter"} aria-label="Email address for newsletter subscription" disabled={joined} />
            <button type="submit" className="er-round er-round--light" aria-label="Subscribe"><Ico /></button>
          </form>
        </div>
        <div className="er-foot__mid er-foot__sec">
          <a href="#top" className="er-foot__logo"><Logo /></a>
          <div className="er-foot__col"><p className="er-foot__sub">Destinations</p><ul>{FOOTER.locations.map((l) => <li key={l}><a href="#destinations">{l}</a></li>)}</ul></div>
          <div className="er-foot__col"><p className="er-foot__sub">Contact</p><ul>{FOOTER.contact.map((l) => <li key={l}><a href="#plan">{l}</a></li>)}</ul></div>
          <div className="er-foot__col"><p className="er-foot__sub">Connect</p><ul className="er-foot__social">{FOOTER.social.map((s) => <li key={s}><a href="#top" aria-label={s}><Social k={s} /></a></li>)}</ul></div>
          <p className="er-foot__disc">{FOOTER.note}</p>
        </div>
        <div className="er-foot__bottom er-foot__sec">
          <ul>{FOOTER.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
          <div className="er-foot__bsec">
            <span>© 2026 Ember Road (fictional)</span>
            <button className="er-round er-round--light er-foot__toplink" aria-label="Back to top" onClick={() => { const l = (root.current as HTMLDivElement & { lenis?: Lenis | null })?.lenis; if (l) l.scrollTo(0); else scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span className="er-ico er-ico--up" aria-hidden="true"><span className="er-ico__ring"><Ring /></span><ArrowR /></span>
            </button>
          </div>
        </div>
      </footer>

      {/* phones: fixed Plan Your Trip bar */}
      <a href="#plan" className="er-mcta" onClick={(e) => { e.preventDefault(); plan(); }}><span>Plan Your Trip</span><ArrowR /></a>

      {/* film still lightbox */}
      {film !== null && (
        <div className="er-lb" role="dialog" aria-label="Sample film still" onClick={() => setFilm(null)}>
          <div className="er-lb__frame" onClick={(e) => e.stopPropagation()}>
            <img src={img(CLOSE.films[film])} alt="" />
            <p>Sample still. The reference plays a short film here.</p>
            <button className="er-lb__x" aria-label="Close" onClick={() => setFilm(null)}><Close /></button>
            <button className="er-lb__p" aria-label="Previous" onClick={() => setFilm((film - 1 + CLOSE.films.length) % CLOSE.films.length)}><ArrowL /></button>
            <button className="er-lb__n" aria-label="Next" onClick={() => setFilm((film + 1) % CLOSE.films.length)}><ArrowR /></button>
          </div>
        </div>
      )}
    </div>
  );
}
