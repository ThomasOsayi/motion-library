"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { blurLines } from "@/lib/patterns/blur-lines";
import { cardFan } from "@/lib/patterns/card-fan";
import { stripeTransition } from "@/lib/patterns/stripe-transition";
import { wordmarkRise } from "@/lib/patterns/wordmark-rise";
import { poleFlag } from "@/lib/patterns/pole-flag";
import { weatherBar } from "@/lib/patterns/weather-bar";
import { countUp } from "@/lib/patterns/count-up";
import { Logo, Crest, Arrow, LongArrow, MenuIcon, CloseIcon, ClockIcon, WindIcon, GlobeIcon, Chevron } from "./art";
import {
  WELCOME, HOURS, WEATHER_SAMPLE, NAV, LOGINS, HERO, STORY, COURSES, MEMBERSHIP, TYPES, EVENTS, COMMUNITY, GUESTS,
  HERITAGE, DUAL, FOOTER, MODAL, IMG, type Head,
} from "./content";

/* ---------- small pieces ---------- */
function Heading({ h, level = 3, as = "h2", className = "" }: { h: Head; level?: 1 | 3 | 4; as?: "h1" | "h2" | "h3"; className?: string }) {
  const Tag = as;
  const stack = (caps: string, em: string, cls: string) => (
    <span className={`fm-stack ${cls}`}>
      {caps && <span className="fm-caps">{caps}</span>}
      <span className="fm-em">{em}</span>
    </span>
  );
  return (
    <Tag className={`fm-heading fm-h${level} ${className}`}>
      {stack(h.caps, h.em, "hd")}
      {stack(h.mcaps ?? h.caps, h.mem ?? h.em, "hm")}
    </Tag>
  );
}

function Btn({ children, light = false, mobile, onClick }: { children: ReactNode; light?: boolean; mobile?: ReactNode; onClick?: () => void }) {
  const inner = (label: ReactNode, cls = "") => (
    <a href="#" className={`fm-btn${light ? " is-light" : ""} ${cls}`} onClick={(e) => { e.preventDefault(); onClick?.(); }}>
      <span className="fm-btn-l">{label}</span><span className="fm-btn-a"><Arrow /></span>
    </a>
  );
  return mobile ? <>{inner(children, "fm-only-d")}{inner(mobile, "fm-only-m")}</> : inner(children);
}

function Inset({ src, alt = "" }: { src: string; alt?: string }) {
  return <div className="fm-inset"><img src={src} alt={alt} loading="lazy" /></div>;
}

function Carousel({ imgs, alts }: { imgs: string[]; alts: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  return (
    <div className="fm-car">
      <div className="fm-car-track" ref={track} data-lenis-prevent-horizontal onScroll={(e) => { const t = e.currentTarget; setCur(Math.round(t.scrollLeft / (t.clientWidth || 1))); }}>
        {imgs.map((s, i) => <div className="fm-car-slide" key={s}><img src={s} alt={alts[i] ?? ""} loading="lazy" /></div>)}
      </div>
      <div className="fm-car-dots" role="tablist">
        {imgs.map((s, i) => (
          <button key={s} type="button" className="fm-car-dot" aria-label={`Show image ${i + 1}`} aria-current={cur === i ? "true" : undefined}
            onClick={() => { const t = track.current; if (t) t.scrollTo({ left: i * t.clientWidth, behavior: "smooth" }); }} />
        ))}
      </div>
    </div>
  );
}

function Newsletter({ title, done, onDone, idp }: { title: Head; done: boolean; onDone: () => void; idp: string }) {
  return (
    <form className="fm-form" onSubmit={(e) => { e.preventDefault(); onDone(); }} aria-describedby={`${idp}-note`}>
      <label className="fm-vh" htmlFor={`${idp}-email`}>Email address</label>
      <input id={`${idp}-email`} type="email" placeholder="Email address" required disabled={done} />
      <button type="submit" aria-label="Subscribe" disabled={done}><Arrow /></button>
      <span className="fm-vh">{title.em}</span>
    </form>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const wipeRef = useRef<ReturnType<typeof stripeTransition> | null>(null);
  const modalRef = useRef<HTMLDialogElement>(null);
  const flagRef = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState(false);
  const [footDone, setFootDone] = useState(false);
  const [modalDone, setModalDone] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];

    // Lenis smooth scroll (the reference runs Lenis with its defaults), driving ScrollTrigger
    if (!reduced) {
      const lenis = new Lenis({ autoRaf: true });
      lenis.on("scroll", ScrollTrigger.update);
      lenisRef.current = lenis;
      kills.push(() => { lenis.destroy(); lenisRef.current = null; });
    }

    // anchor offset = sticky info bar (+ the cream header above 1400px)
    const top = el.querySelector<HTMLElement>(".fm-top")!;
    const setTop = () => el.style.setProperty("--fm-top-h", `${Math.round(top.getBoundingClientRect().height)}px`);
    setTop();
    const ro = new ResizeObserver(setTop); ro.observe(top);
    kills.push(() => ro.disconnect());

    kills.push(weatherBar(el.querySelector<HTMLElement>(".fm-meta")!, { sample: WEATHER_SAMPLE }));
    kills.push(blurLines(el.querySelectorAll<HTMLElement>(".fm-stack"), { reduced }));
    kills.push(countUp(el, { selector: "[data-count]", from: 1, duration: 3.2, ease: "power4.out", stagger: 0.2, delayBy: "index", threshold: 0.35 }));

    // membership card fan: panel and photo start stacked, then fan out
    const stage = el.querySelector<HTMLElement>(".fm-mc-stage")!;
    const panel = stage.querySelector<HTMLElement>(".fm-mc-panel")!, photo = stage.querySelector<HTMLElement>(".fm-mc-media")!;
    const W = () => innerWidth;
    kills.push(cardFan(stage, {
      cards: [panel, photo],
      from: [
        () => (W() <= 767 ? "translate3d(0,-14rem,0) rotate(0deg)" : "translate(50%) rotate(-2deg)"),
        () => (W() <= 767 ? "rotate(0deg)" : "translate(-50%) rotate(2deg)"),
      ],
      to: [
        () => (W() <= 767 ? "rotate(-4deg)" : W() <= 1439 ? "translate(12vw) rotate(-4deg)" : "rotate(-4deg)"),
        () => (W() <= 767 ? "rotate(8deg)" : W() <= 1439 ? "translate(-12vw) rotate(4deg)" : "rotate(4deg)"),
      ],
      reduced,
    }));

    // giant wordmarks fitted edge to edge; the footer one sets letter by letter
    kills.push(wordmarkRise(el.querySelector<HTMLElement>(".fm-hero-wm span")!, { reduced }));
    kills.push(wordmarkRise(el.querySelector<HTMLElement>(".fm-foot-wm span")!, { rise: true, reduced }));

    kills.push(poleFlag(flagRef.current!, { fill: "#f3eada", stroke: "#213f30", reduced }));
    const wipe = stripeTransition({ colors: ["#0d1a0f", "#101d11"], reduced });
    wipeRef.current = wipe;
    kills.push(() => wipe.destroy());

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const onResize = () => { if (innerWidth > 1400) setMenu(false); };
    addEventListener("keydown", onKey); addEventListener("resize", onResize);
    kills.push(() => { removeEventListener("keydown", onKey); removeEventListener("resize", onResize); });
    const t = setTimeout(() => ScrollTrigger.refresh(), 800);
    kills.push(() => clearTimeout(t));
    return () => kills.reverse().forEach((k) => k());
  }, []);

  // pause smooth scroll while the drawer or the dialog is open
  useEffect(() => {
    const l = lenisRef.current;
    if (menu || modal) l?.stop(); else l?.start();
    document.documentElement.classList.toggle("fm-locked", menu || modal);
    return () => document.documentElement.classList.remove("fm-locked");
  }, [menu, modal]);

  useEffect(() => {
    const d = modalRef.current; if (!d) return;
    if (modal && !d.open) d.showModal();
    if (!modal && d.open) d.close();
  }, [modal]);

  const go = async (id: string, wipe = false) => {
    setMenu(false);
    const target = id === "top" ? 0 : document.getElementById(`fm-${id}`);
    const jump = (immediate: boolean) => {
      const off = parseFloat(getComputedStyle(root.current!).getPropertyValue("--fm-anchor")) || 0;
      const l = lenisRef.current;
      if (l) l.scrollTo(target as HTMLElement | number, { offset: typeof target === "number" ? 0 : -off, immediate, force: true });
      else if (typeof target === "number") scrollTo(0, 0);
      else if (target) scrollTo({ top: target.getBoundingClientRect().top + scrollY - off, behavior: immediate ? "auto" : "smooth" });
    };
    if (wipe && wipeRef.current) { await wipeRef.current.cover(); jump(true); await wipeRef.current.reveal(); }
    else requestAnimationFrame(() => requestAnimationFrame(() => jump(false)));
  };

  const navLinks = (cls: string) => NAV.map((n) => (
    <a key={n.label} href={`#fm-${n.to}`} className={cls} onClick={(e) => { e.preventDefault(); go(n.to, n.wipe); }}>{n.label}</a>
  ));

  return (
    <div className="fallowmere" ref={root}>
      {/* ---------- sticky info bar + header ---------- */}
      <div className="fm-top">
        <div className="fm-ann">
          <div className="fm-promo">
            <span className="fm-marq"><span className="fm-marq-track"><span className="fm-marq-item">{WELCOME}</span><span className="fm-marq-item" aria-hidden="true">{WELCOME}</span></span></span>
          </div>
          <div className="fm-meta" title="Sample conditions for a fictional club">
            <div className="fm-meta-i"><ClockIcon /><span>{HOURS}</span></div>
            <span className="fm-div" aria-hidden="true" />
            <div className="fm-meta-i"><span className="fm-wicon" data-wb-icon /><span data-wb-temp>18°C</span></div>
            <span className="fm-div" aria-hidden="true" />
            <div className="fm-meta-i"><WindIcon /><span data-wb-wind>14 KM/H WNW</span><span className="fm-sample">sample</span></div>
          </div>
        </div>
        <header className="fm-head">
          <div className="fm-head-main">
            <a href="#" className="fm-logo" aria-label="Fallowmere Country Club, back to top" onClick={(e) => { e.preventDefault(); go("top"); }}><Logo /></a>
            <nav className="fm-nav" aria-label="Primary">{navLinks("fm-ul")}<a href="#" className="fm-ul" onClick={(e) => e.preventDefault()}>FR</a></nav>
          </div>
          <div className="fm-head-act">
            <div className="fm-login">
              <button type="button" className="fm-hbtn is-dark" aria-haspopup="true"><span>Member Login</span><Chevron /></button>
              <div className="fm-login-menu" role="menu">{LOGINS.map((l) => <a key={l} href="#" role="menuitem" onClick={(e) => e.preventDefault()}>{l}</a>)}</div>
            </div>
            <a href="#" className="fm-hbtn is-accent" onClick={(e) => { e.preventDefault(); go("contact", true); }}>Inquire Now</a>
          </div>
          <button className="fm-toggle" type="button" aria-expanded={menu} aria-controls="fm-drawer" onClick={() => setMenu((m) => !m)}>
            <span className="fm-vh">Menu</span><MenuIcon />
          </button>
        </header>
      </div>

      {/* ---------- drawer menu ---------- */}
      <div className={`fm-scrim${menu ? " is-open" : ""}`} onClick={() => setMenu(false)} aria-hidden="true" />
      <nav id="fm-drawer" className={`fm-drawer${menu ? " is-open" : ""}`} aria-label="Primary" aria-hidden={!menu} inert={!menu} data-lenis-prevent>
        <div className="fm-drawer-bar">
          <a href="#" className="fm-logo" aria-label="Fallowmere Country Club" onClick={(e) => { e.preventDefault(); go("top"); }}><Logo /></a>
          <button className="fm-close" type="button" onClick={() => setMenu(false)}><span className="fm-vh">Close</span><CloseIcon /></button>
        </div>
        <div className="fm-drawer-body">
          <div className="fm-panel fm-panel-main">
            <div className="fm-panel-head"><p className="fm-panel-label">Menu</p><button className="fm-close is-inline" type="button" onClick={() => setMenu(false)}><span className="fm-vh">Close</span><CloseIcon /></button></div>
            <div className="fm-panel-links">{navLinks("fm-ul")}</div>
          </div>
          <div className="fm-panel">
            <p className="fm-panel-label">Member Login</p>
            <div className="fm-panel-links">{LOGINS.map((l) => <a key={l} href="#" className="fm-ul" onClick={(e) => e.preventDefault()}>{l}</a>)}</div>
          </div>
          <div className="fm-langs"><GlobeIcon /><a href="#" className="fm-ul" onClick={(e) => e.preventDefault()}>Français</a></div>
          <div className="fm-drawer-cta"><Btn light onClick={() => go("contact", true)}>Inquire Now</Btn></div>
        </div>
      </nav>

      {/* ---------- hero ---------- */}
      <section className="fm-hero" aria-label="Hero">
        <div className="fm-hero-media" aria-hidden="true"><div className="fm-hero-scrim" /></div>
        <div className="fm-hero-content">
          <div className="fm-hero-heads"><Heading h={HERO} level={1} as="h1" /></div>
          <div className="fm-hero-wm-area">
            <div className="fm-hero-subrow">
              <p className="fm-hero-sub is-est">Est. 1908, Wendle Water</p>
              <p className="fm-hero-sub">{"Two lakeside 18-hole courses,\n410 acres and a century of club traditions."}</p>
              <p className="fm-hero-sub is-right">{"Established 1908\nWendle Water"}</p>
            </div>
            <div className="fm-hero-wm"><span>FALLOWMERE</span></div>
          </div>
          <div className="fm-hero-acts">
            <div className="fm-hero-act"><Btn mobile="Call the club" onClick={() => go("contact", true)}>Call us: sample line</Btn></div>
            <div className="fm-hero-act"><Btn mobile="Inquire" onClick={() => go("contact", true)}>Inquire about membership</Btn></div>
          </div>
        </div>
      </section>

      {/* ---------- dark band: story + courses ---------- */}
      <div className="fm-band-dark">
        <section className="fm-story" id="fm-story">
          <div className="fm-story-text">
            <div className="fm-story-head fm-shead"><p className="fm-eyebrow">{STORY.eyebrow}</p><Heading h={STORY.head} /></div>
            <div className="fm-bodies">{STORY.body.map((p) => <p key={p} className="fm-t2">{p}</p>)}</div>
            <div className="fm-cta"><Btn onClick={() => go("contact", true)}>{STORY.cta}</Btn></div>
          </div>
          <div className="fm-story-media"><Inset src={`${IMG}/story.jpg`} alt="Parkland trees beside a fairway" /></div>
        </section>

        <section className="fm-courses" id="fm-courses">
          <div className="fm-courses-detail">
            <div className="fm-courses-media">
              <div className="fm-only-dk fm-abs"><Inset src={COURSES.detail} alt="Golfers walking a links fairway" /></div>
              <div className="fm-car-wrap"><Carousel imgs={[COURSES.detail, ...COURSES.gallery]} alts={["Golfers on a fairway", "A ball on the fairway below the flag", "Ball beside the cup", "Ball rolling toward the hole"]} /></div>
            </div>
            <div className="fm-courses-text">
              <div className="fm-courses-head fm-shead"><p className="fm-eyebrow">{COURSES.eyebrow}</p><Heading h={COURSES.head} /></div>
              <div className="fm-stats">
                <div className="fm-stats-row is-3">
                  {COURSES.stats3.map((s) => (
                    <div className="fm-stat" key={s.l}><p className="fm-stat-l">{s.l}</p><p className="fm-stat-v"><span data-count={s.v} data-sep={s.sep === false ? "0" : undefined}>{s.sep === false ? s.v : s.v.toLocaleString("en-US")}</span></p></div>
                  ))}
                </div>
                <div className="fm-stats-row is-2">
                  {COURSES.stats2.map((s) => (
                    <div className="fm-stat" key={s.l}><p className="fm-stat-l">{s.l}</p><p className="fm-stat-v"><span data-count={s.v}>{s.v.toLocaleString("en-US")}</span><span>{s.suf}</span></p></div>
                  ))}
                </div>
              </div>
              <div className="fm-bodies fm-courses-bodies">
                {COURSES.body.map((p) => <p key={p} className="fm-t2 fm-only-dk">{p}</p>)}
                {COURSES.mbody.map((p) => <p key={p} className="fm-t2 fm-only-mb">{p}</p>)}
              </div>
              <div className="fm-courses-ctas">{COURSES.ctas.map((c) => <div className="fm-cta" key={c}><Btn onClick={() => go("contact", true)}>{c}</Btn></div>)}</div>
            </div>
          </div>
          <div className="fm-courses-gallery">
            <div className="fm-cg-wide"><Inset src={COURSES.gallery[0]} alt="A ball on the fairway below the flag" /></div>
            <div className="fm-cg-pair">
              <div className="fm-cg-item"><Inset src={COURSES.gallery[1]} alt="Ball beside the cup" /></div>
              <div className="fm-cg-item"><Inset src={COURSES.gallery[2]} alt="Ball rolling toward the hole" /></div>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- cream band ---------- */}
      <div className="fm-band-cream">
        <section className="fm-mc" id="fm-membership">
          <div className="fm-mc-stage">
            <div className="fm-mc-panel">
              <div className="fm-mc-frame">
                <div className="fm-mc-head">
                  <p className="fm-eyebrow">{MEMBERSHIP.eyebrow}</p>
                  <h2 className="fm-heading fm-h3 fm-mc-title">
                    <span className="fm-stack"><span className="fm-em">{MEMBERSHIP.em}</span><span className="fm-caps">{MEMBERSHIP.caps}</span></span>
                  </h2>
                </div>
                <div className="fm-mc-body">
                  {MEMBERSHIP.body.map((p, i) => <p key={p} className={`fm-t2${i ? " fm-only-dk" : ""}`}>{p}</p>)}
                </div>
              </div>
              <div className="fm-mc-cta"><Btn light onClick={() => go("contact", true)}>{MEMBERSHIP.cta}</Btn></div>
            </div>
            <div className="fm-mc-media"><img src={MEMBERSHIP.img} alt="Golfer finishing a swing on the tee" /></div>
          </div>
        </section>

        <section className="fm-types fm-panelb" aria-label="Membership types">
          <div className="fm-row2">
            <div className="fm-types-media fm-fill"><Inset src={TYPES.img} alt="Putter lined up behind a ball" /></div>
            <div className="fm-types-content fm-col">
              <div className="fm-shead"><p className="fm-eyebrow">{TYPES.eyebrow}</p><Heading h={TYPES.head} /></div>
              <div className="fm-types-list">
                {TYPES.items.map((it) => <div className="fm-type" key={it.t}><h3 className="fm-type-t">{it.t}</h3><p className="fm-t2">{it.d}</p></div>)}
              </div>
              <div className="fm-cta"><Btn onClick={() => go("contact", true)}>{TYPES.cta}</Btn></div>
            </div>
          </div>
        </section>

        <section className="fm-events fm-panelb" id="fm-events">
          <div className="fm-events-top">
            <div className="fm-events-text fm-col">
              <div className="fm-shead"><p className="fm-eyebrow">{EVENTS.eyebrow}</p><Heading h={EVENTS.head} /></div>
              <div className="fm-bodies">{EVENTS.body.map((p) => <p key={p} className="fm-t2">{p}</p>)}</div>
              <div className="fm-cta"><Btn onClick={() => go("contact", true)}>{EVENTS.cta}</Btn></div>
            </div>
            <div className="fm-events-media fm-fill">
              <div className="fm-only-dk fm-abs"><Inset src={EVENTS.main} alt="Flower-lined aisle for an outdoor ceremony" /></div>
              <div className="fm-car-wrap"><Carousel imgs={[EVENTS.main, ...EVENTS.gallery]} alts={["Flower-lined aisle", "Two chairs dressed for a ceremony on the lawn", "A couple walking on a hillside", "A couple with balloons and guests"]} /></div>
            </div>
          </div>
          <div className="fm-events-gallery">
            <div className="fm-eg-pair">
              <div className="fm-eg-item"><Inset src={EVENTS.gallery[0]} alt="Two chairs dressed for a ceremony on the lawn" /></div>
              <div className="fm-eg-item"><Inset src={EVENTS.gallery[1]} alt="A couple walking on a hillside" /></div>
            </div>
            <div className="fm-eg-item"><Inset src={EVENTS.gallery[2]} alt="A couple with balloons and guests" /></div>
          </div>
        </section>

        <section className="fm-community fm-panelb" id="fm-community">
          <div className="fm-row2">
            <div className="fm-community-media fm-fill"><Inset src={COMMUNITY.img} alt="A long table laid for a celebration" /></div>
            <div className="fm-col">
              <div className="fm-shead"><p className="fm-eyebrow">{COMMUNITY.eyebrow}</p><Heading h={COMMUNITY.head} /></div>
              <div className="fm-bodies">{COMMUNITY.body.map((p) => <p key={p} className="fm-t2">{p}</p>)}</div>
              <div className="fm-cta"><Btn onClick={() => go("contact", true)}>{COMMUNITY.cta}</Btn></div>
            </div>
          </div>
        </section>

        <section className="fm-guests fm-panelb" id="fm-guests">
          <div className="fm-row2">
            <div className="fm-guests-text fm-col">
              <div className="fm-shead"><p className="fm-eyebrow">{GUESTS.eyebrow}</p><Heading h={GUESTS.head} /></div>
              <div className="fm-bodies">{GUESTS.body.map((p) => <p key={p} className="fm-t2">{p}</p>)}</div>
              <div className="fm-cta"><Btn onClick={() => go("contact", true)}>{GUESTS.cta}</Btn></div>
            </div>
            <div className="fm-guests-media fm-fill"><Inset src={GUESTS.img} alt="Golfer swinging on a fairway" /></div>
          </div>
        </section>
      </div>

      {/* ---------- heritage + two doors ---------- */}
      <section className="fm-her-wrap" aria-label="Heritage">
        <div className="fm-her">
          <div className="fm-her-stripes" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <span key={i} />)}</div>
          <div className="fm-her-card">
            <div className="fm-her-head"><p className="fm-eyebrow">{HERITAGE.eyebrow}</p><Heading h={HERITAGE.head} /></div>
            <div className="fm-her-rule" aria-hidden="true" />
            <div className="fm-her-bodies">{HERITAGE.body.map((p) => <p key={p} className="fm-t2">{p}</p>)}</div>
          </div>
        </div>
        <div className="fm-dual">
          {DUAL.map((d) => (
            <a key={d.title} href="#" className="fm-dual-card" onClick={(e) => { e.preventDefault(); go("contact", true); }}>
              <div className="fm-dual-media">
                <img src={d.img} alt="" loading="lazy" />
                <div className="fm-dual-copy"><p className="fm-dual-tag">{d.tag}</p><div className="fm-dual-row"><p className="fm-dual-title">{d.title}</p><span className="fm-dual-arrow"><LongArrow /></span></div></div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer className="fm-foot" id="fm-contact">
        <div className="fm-foot-inner">
          <div className="fm-foot-rule is-top" aria-hidden="true" />
          <div className="fm-foot-main">
            <div className="fm-foot-upper">
              <div className="fm-crest-wrap"><Crest /></div>
              <div className="fm-foot-right">
                <div className="fm-foot-grid">
                  <div className="fm-fcol">
                    <div className="fm-cell is-title"><h3 className="fm-ftitle">Contact</h3></div>
                    <div className="fm-cell is-body">{FOOTER.contact.map((c, i) => (i === 0 ? <p key={c}>{c}</p> : <a key={c} href="#" className="fm-ul" onClick={(e) => e.preventDefault()}>{c}</a>))}</div>
                  </div>
                  <div className="fm-fcol">
                    <div className="fm-cell is-title"><h3 className="fm-ftitle">Quick Links</h3></div>
                    <div className="fm-cell is-body">{navLinks("fm-ul")}</div>
                  </div>
                  <div className="fm-fcol is-split">
                    <div className="fm-split">
                      <div className="fm-cell is-title"><h3 className="fm-ftitle">Member Login</h3></div>
                      <div className="fm-cell is-body">{LOGINS.map((l) => <a key={l} href="#" className="fm-ul" onClick={(e) => e.preventDefault()}>{l}</a>)}</div>
                    </div>
                    <div className="fm-split">
                      <div className="fm-cell is-title"><h3 className="fm-ftitle">Legal</h3></div>
                      <div className="fm-cell is-body">{FOOTER.legal.map((l) => <a key={l} href="#" className="fm-ul" onClick={(e) => e.preventDefault()}>{l}</a>)}</div>
                    </div>
                  </div>
                </div>
                <div className={`fm-nl${footDone ? " is-success" : ""}`}>
                  <div className="fm-cell is-title"><p className="fm-eyebrow">Newsletter</p></div>
                  <div className="fm-nl-body">
                    <h3 className="fm-heading fm-h3 fm-nl-title">
                      {footDone ? <span className="fm-stack-static"><span className="fm-em">Thank you for signing up.</span></span> : <span className="fm-stack"><span className="fm-em">Stay in the loop.</span></span>}
                    </h3>
                    {!footDone && <Newsletter idp="fm-fnl" title={{ caps: "", em: "Stay in the loop." }} done={footDone} onDone={() => setFootDone(true)} />}
                    <p className="fm-t3" id="fm-fnl-note">{footDone ? "Sample form: nothing was sent." : "News, events and updates from the Club."}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fm-foot-brand">
            <div className="fm-foot-wm-clip">
              <div className="fm-foot-wm"><span>FALLOWMERE</span></div>
              <div className="fm-foot-rule" aria-hidden="true" />
            </div>
            <div className="fm-foot-bottom">
              <p className="fm-copy"><span>© 2026 Fallowmere Country Club.</span> <span>All rights reserved.</span></p>
              <div className="fm-foot-meta">
                <p className="fm-designed">Design replica after <a href="https://www.elmridgecc.com" target="_blank" rel="noopener noreferrer" className="fm-ul">elmridgecc.com</a>. Fictional club; figures, hours and weather are samples.</p>
                <div className="fm-social">{FOOTER.social.map((s) => <a key={s} href="#" className="fm-ul" onClick={(e) => e.preventDefault()}>{s}</a>)}</div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ---------- pin flag + newsletter dialog ---------- */}
      <button ref={flagRef} className="fm-flag" type="button" aria-haspopup="dialog" aria-controls="fm-modal" aria-expanded={modal} aria-label="Open newsletter signup" onClick={() => setModal(true)} />
      <dialog ref={modalRef} id="fm-modal" className="fm-modal" aria-labelledby="fm-modal-title" data-lenis-prevent
        onClose={() => setModal(false)} onClick={(e) => { if (e.target === e.currentTarget) setModal(false); }}>
        <div className="fm-modal-panel">
          <button className="fm-modal-close" type="button" aria-label="Close newsletter signup" onClick={() => setModal(false)}><CloseIcon s={32} /></button>
          <div className="fm-modal-media" aria-hidden="true"><img src={MODAL.img} alt="" loading="lazy" /></div>
          <div className="fm-modal-content">
            <div className="fm-modal-head">
              <p className="fm-eyebrow">{MODAL.eyebrow}</p>
              <h2 id="fm-modal-title" className="fm-heading fm-h4 fm-modal-title"><span className="fm-stack-static"><span className="fm-caps">{MODAL.head.caps}</span><span className="fm-em">{MODAL.head.em}</span></span></h2>
            </div>
            <div className="fm-modal-body">{MODAL.body.map((p) => <p key={p} className="fm-t2">{p}</p>)}</div>
            <div className="fm-modal-form">
              <label className="fm-modal-label" htmlFor="fm-mnl-email">email</label>
              {modalDone ? <p className="fm-t2">Thank you. This is a sample form, so nothing was sent.</p> : <Newsletter idp="fm-mnl" title={MODAL.head} done={modalDone} onDone={() => setModalDone(true)} />}
              <p className="fm-t3">News, events and updates from the Club.</p>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
