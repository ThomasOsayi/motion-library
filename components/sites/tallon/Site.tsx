"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { tadamReveal, lineIndex } from "@/lib/patterns/tadam-reveal";
import { wipeStack } from "@/lib/patterns/wipe-stack";
import { pillHeader } from "@/lib/patterns/pill-header";
import { glideSlider } from "@/lib/patterns/glide-slider";
import { Wordmark, FootMark, ArrowBox, Social, CertMark } from "./art";
import { NAV, HERO, STORY, LATEST, PROCESS, APPROACH, FOOT, CERTS, PROJECT, PROJECT_BATH } from "./content";

type View = { kind: "home" } | { kind: "project"; id: string };
type Go = (v: View, hash?: string) => void;

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
const reducedNow = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* words in overflow masks, line index written by lineIndex() */
function Split({ text, className, as: Tag = "p", children }: { text: string; className?: string; as?: "p" | "h1" | "h2" | "h3"; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => (ref.current ? lineIndex(ref.current, ".tl-w") : undefined), [text]);
  const words = text.split(" ");
  return (
    <Tag ref={ref as never} className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="tl-w"><span className="tl-wc">{w}</span></span>{i < words.length - 1 ? " " : ""}
        </span>
      ))}
      {children}
    </Tag>
  );
}

function Pill({ children, onClick, href = "#", light = false, className = "" }: { children: ReactNode; onClick?: (e: React.MouseEvent) => void; href?: string; light?: boolean; className?: string }) {
  return (
    <a className={`tl-pill${light ? " tl-pill--light" : ""} ${className}`} href={href} onClick={onClick}>
      <span>{children}</span>
    </a>
  );
}

function projectFor(id: string) {
  const h = HERO.find((x) => x.id === id);
  const f = LATEST.items.find((x) => x.id === id);
  const title = h?.title ?? f?.title ?? PROJECT.title;
  const bath = title.startsWith("Bathroom");
  const known = HERO.some((x) => x.id === id) || LATEST.items.some((x) => x.id === id);
  return {
    ...PROJECT,
    id,
    title,
    hero: known ? `/tallon/wide-${id}.jpg` : PROJECT.hero,
    tags: bath ? PROJECT_BATH.tags : PROJECT.tags,
    lead: bath ? PROJECT_BATH.lead : PROJECT.lead,
    desc: bath ? PROJECT_BATH.desc : PROJECT.desc,
  };
}

/* ---------------- Home ---------------- */

function Hero({ go }: { go: Go }) {
  const view = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const bgs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!view.current) return;
    const s = glideSlider(view.current, {
      cells: ".tl-hcard",
      autoPlay: 3500,
      prev: prev.current,
      next: next.current,
      reduced: reducedNow(),
      onChange: (i) => bgs.current?.querySelectorAll("img").forEach((im, k) => im.classList.toggle("is-sel", k === i)),
    });
    return () => s.destroy();
  }, []);
  return (
    <section className="tl-hero" data-tadam>
      <div className="tl-hero-grid">
        <div className="tl-hero-left">
          <div className="tl-arrows">
            <button ref={prev} type="button" aria-label="Previous project"><ArrowBox dir={-1} /></button>
            <button ref={next} type="button" aria-label="Next project"><ArrowBox dir={1} /></button>
          </div>
          <div className="tl-hero-view" ref={view}>
            {HERO.map((s) => (
              <div className="tl-hcard" key={s.id}>
                <div className="tl-hcard-tt"><h4 className="tl-hcard-title">{s.title}</h4></div>
                <div className="tl-frame tl-hcard-img"><img src={s.card} alt={s.alt} draggable={false} /></div>
                <p className="tl-hcard-p">{s.text}</p>
                <div className="tl-hcard-lk">
                  <a className="tl-ul" href={`?project=${s.id}`} onClick={(e) => { e.preventDefault(); go({ kind: "project", id: s.id }); }}>Discover the project</a>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="tl-frame tl-hero-right" ref={bgs}>
          {HERO.map((s, i) => <img key={s.id} className={`tl-hero-bg${i === 0 ? " is-sel" : ""}`} src={s.bg} alt={s.alt} />)}
        </div>
      </div>
    </section>
  );
}

function Story({ go }: { go: Go }) {
  return (
    <section className="tl-story" id="about" data-tadam-scroll="300">
      <div className="tl-story-grid">
        <div className="tl-story-top">
          <p className="tl-story-tag">{STORY.tag[0]}<br />{STORY.tag[1]}</p>
          <div className="tl-frame tl-story-img"><img src={STORY.img} alt="Sample: a sunlit joinery workshop bench" /></div>
        </div>
        <Split as="h2" className="tl-h2 tl-story-title" text={STORY.title}>
          <span className="tl-story-lk"><Pill onClick={(e) => { e.preventDefault(); go({ kind: "home" }, "approach"); }}>{STORY.cta}</Pill></span>
        </Split>
      </div>
    </section>
  );
}

function Latest({ go }: { go: Go }) {
  const tall = useRef<HTMLDivElement>(null);
  const mview = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px)");
    let kill: (() => void) | null = null;
    let slider: { destroy: () => void } | null = null;
    const set = () => {
      kill?.(); slider?.destroy(); kill = null; slider = null;
      if (mq.matches && tall.current) kill = wipeStack(tall.current, { panels: ".tl-lt-panel", items: ".tl-lt-item" });
      if (!mq.matches && mview.current) slider = glideSlider(mview.current, { cells: ".tl-ltm-item", autoPlay: false, reduced: reducedNow() });
    };
    set();
    mq.addEventListener("change", set);
    return () => { mq.removeEventListener("change", set); kill?.(); slider?.destroy(); };
  }, []);
  const open = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); go({ kind: "project", id }); };
  return (
    <>
      <div className="tl-ltm" id="projects-m">
        <p className="tl-ltm-title">{LATEST.title[0]}<br />{LATEST.title[1]}</p>
        <div className="tl-ltm-view" ref={mview}>
          {LATEST.items.map((it) => (
            <div className="tl-ltm-item" key={it.id}>
              <h3 className="tl-ltm-h">{it.title}</h3>
              <Pill className="tl-ltm-pill" href={`?project=${it.id}`} onClick={open(it.id)}>Discover the project</Pill>
              <div className="tl-ltm-img"><img src={it.main} alt={it.alt} draggable={false} /></div>
            </div>
          ))}
        </div>
        <div className="tl-ltm-all"><a className="tl-ul" href="#projects-m">{LATEST.all}</a></div>
      </div>
      <div className="tl-lt" id="projects">
        <div className="tl-lt-tall" ref={tall}>
          <div className="tl-lt-stage">
            {LATEST.items.map((it) => (
              <div className="tl-lt-panel" key={it.id}><img src={it.main} alt={it.alt} /></div>
            ))}
            <div className="tl-lt-content">
              <p className="tl-lt-title">{LATEST.title[0]}<br />{LATEST.title[1]}</p>
              <div className="tl-lt-all"><a className="tl-ul" href="#projects">{LATEST.all}</a></div>
              {LATEST.items.map((it) => (
                <div className="tl-lt-item" key={it.id}>
                  <Pill className="tl-lt-pill" href={`?project=${it.id}`} onClick={open(it.id)}>Discover the project</Pill>
                  <h3 className="tl-h3 tl-lt-h">{it.title}</h3>
                  <div className="tl-lt-second"><img src={it.second} alt="" /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Process() {
  const [open, setOpen] = useState(0);
  const imgs = useRef<(HTMLDivElement | null)[]>([]);
  const bodies = useRef<(HTMLDivElement | null)[]>([]);
  const first = useRef(true);
  useEffect(() => {
    const dur = reducedNow() ? 0 : 0.4;
    PROCESS.steps.forEach((_, i) => {
      const h = i === open ? "auto" : 0;
      [imgs.current[i], bodies.current[i]].forEach((el) => {
        if (!el) return;
        if (first.current) gsap.set(el, { height: h });
        else gsap.to(el, { height: h, duration: dur, ease: "power1.out", overwrite: true });
      });
    });
    first.current = false;
  }, [open]);
  return (
    <section className="tl-proc" data-tadam-scroll="0">
      <div className="tl-proc-head" data-tadam-scroll="0">
        <p className="tl-proc-l">{PROCESS.left}</p>
        <p className="tl-proc-r">{PROCESS.right[0]}<br />{PROCESS.right[1]}</p>
      </div>
      <div className="tl-proc-grid">
        <div className="tl-proc-left">
          {PROCESS.steps.map((s, i) => (
            <div className="tl-proc-pic" key={s.n} ref={(el) => { imgs.current[i] = el; }} data-open={i === open ? "1" : "0"}>
              <p className="tl-proc-cap">({s.title})</p>
              <div className="tl-frame tl-proc-img"><img src={s.img} alt={`Sample step photo: ${s.title}`} loading="lazy" /></div>
            </div>
          ))}
        </div>
        <div className="tl-proc-right">
          {PROCESS.steps.map((s, i) => (
            <div className="tl-step" key={s.n} data-tadam-scroll="0" data-open={i === open ? "1" : "0"} onClick={() => setOpen(i)}
              role="button" tabIndex={0} aria-expanded={i === open} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(i); } }}>
              <div className="tl-step-head">
                <div><span className="tl-tag">{s.n}</span></div>
                <Split className="tl-step-title" text={s.title} />
              </div>
              <div className="tl-step-body" ref={(el) => { bodies.current[i] = el; }}>
                <div />
                <div className="tl-step-text"><p>{s.text}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Approach({ go }: { go: Go }) {
  const sec = useRef<HTMLElement>(null);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const s = sec.current, im = img.current;
    if (!s || !im || reducedNow()) return;
    let raf = 0;
    const upd = () => {
      raf = 0;
      if (innerWidth <= 600) { im.style.transform = ""; return; }
      const r = s.getBoundingClientRect();
      const t = (innerHeight - r.top) / (innerHeight + r.height);
      const tt = t < 0 ? 0 : t > 1 ? 1 : t;
      const range = r.height * 0.3;
      im.style.transform = `translate3d(0, ${((tt - 0.5) * range).toFixed(1)}px, 0) scale(1.3)`;
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", req); removeEventListener("resize", req); };
  }, []);
  return (
    <section className="tl-appr" id="approach" ref={sec} data-tadam-scroll="0">
      <div className="tl-appr-grid">
        <div className="tl-appr-card" data-tadam-scroll="100">
          <Split as="h3" className="tl-h3 tl-appr-title" text={APPROACH.title} />
          <div className="tl-appr-lk"><Pill onClick={(e) => { e.preventDefault(); go({ kind: "home" }, "about"); }}>{APPROACH.cta}</Pill></div>
          <p className="tl-appr-sub">{APPROACH.text}</p>
        </div>
      </div>
      <img ref={img} className="tl-appr-img" src={APPROACH.img} alt="Sample: bright kitchen with a window over the sink" />
    </section>
  );
}

/* ---------------- Project page ---------------- */

function Project({ id, go }: { id: string; go: Go }) {
  const p = projectFor(id);
  return (
    <>
      <section className="tl-sp" data-tadam>
        <div className="tl-sp-head">
          <div />
          <div>
            <div className="tl-sp-gh">
              <div className="tl-sp-tags">{p.tags.map((t) => <span className="tl-tag tl-sp-tag" key={t}>{t}</span>)}</div>
              <div className="tl-sp-facts">{p.facts.map(([k, v]) => <p key={k}><strong>{k}:</strong> {v}</p>)}</div>
            </div>
            <Split as="h1" className="tl-h1 tl-sp-title" text={p.title} />
          </div>
        </div>
        <div className="tl-sp-grid">
          <aside className="tl-sp-aside">
            <div className="tl-sp-ph"><img src={p.designer.img} alt="Sample designer portrait (stock photo)" /></div>
            <h2 className="tl-sp-name">{p.designer.name}<span>{p.designer.role}</span></h2>
            <div className="tl-sp-dtags"><span className="tl-tag tl-sp-tag">{p.designer.tag}</span></div>
            <p className="tl-sp-desc">{p.designer.text}</p>
            <div className="tl-sp-cl"><a className="tl-sp-contact" href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>Start a project</a></div>
          </aside>
          <div className="tl-sp-content">
            <section className="tl-m-large" data-tadam-scroll="200"><img src={p.hero} alt={`${p.title}, sample project`} /></section>
            <section className="tl-m-wys" data-tadam-scroll="0"><p className="tl-wys-h1">{p.lead}</p></section>
            <section className="tl-m-desc" data-tadam-scroll="0">
              <div><p className="tl-m-desc-d">{p.desc[0]}</p></div>
              <h2 className="tl-m-desc-t">{p.desc[1]}</h2>
            </section>
            {p.duos.map((d, k) => (
              <section className="tl-m-duo" key={k}>
                {d.map((x) => (
                  <div className="tl-m-duo-i" data-tadam-scroll="0" key={x.img}>
                    <img src={x.img} alt="" loading="lazy" />
                    <p className="tl-cap">{x.cap}</p>
                  </div>
                ))}
              </section>
            ))}
            <section className="tl-m-mat" data-tadam-scroll="0">
              <h2 className="tl-h3 tl-m-mat-t">(The materials)</h2>
              <div className="tl-m-mat-g">
                {p.materials.map((m) => (
                  <div className="tl-m-mat-c" key={m.name}>
                    <div className="tl-m-mat-im"><img src={m.img} alt="" loading="lazy" /></div>
                    <div className="tl-m-mat-in"><p><strong>{m.name}</strong><br />{m.ref}</p></div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
      <section className="tl-others" data-tadam-scroll="0">
        <Split as="h2" className="tl-h3 tl-others-t" text="Other projects" />
        <div className="tl-others-lk"><Pill onClick={(e) => { e.preventDefault(); go({ kind: "home" }, "projects"); }}>See more</Pill></div>
        <div className="tl-others-scroll">
          <div className="tl-others-g">
            {p.others.map((o) => (
              <a className="tl-oc" key={o.title} href={`?project=${o.id}`} onClick={(e) => { e.preventDefault(); go({ kind: "project", id: o.id }); }}>
                <div className="tl-oc-im"><img src={o.img} alt="" loading="lazy" /></div>
                <div className="tl-oc-d"><p>{o.title}</p><span>more info</span></div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="tl-mq" data-tadam-scroll="0">
        <a className="tl-mq-c" href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>
          <span className="tl-mq-grey" />
          <div className="tl-mq-track" aria-label={p.marquee}>
            <div className="tl-mq-run">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} aria-hidden="true">{p.marquee}<svg viewBox="0 0 30 22" width="30" aria-hidden="true"><path d="M2 11h25M18 3l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              ))}
            </div>
          </div>
        </a>
      </section>
    </>
  );
}

/* ---------------- Footer ---------------- */

function Footer({ go }: { go: Go }) {
  return (
    <footer className="tl-foot" id="contact">
      <div className="tl-foot-g">
        <div className="tl-foot-logo"><a href="?" onClick={(e) => { e.preventDefault(); go({ kind: "home" }); }}><FootMark /></a></div>
        <nav className="tl-foot-menu" aria-label="Footer">
          {FOOT.menu.map((m) => <a key={m} className="tl-foot-ml" href="#contact">{m}</a>)}
        </nav>
        <div className="tl-foot-br">{FOOT.branches.map((b) => <a key={b} className="tl-foot-bl" href="#contact">{b}</a>)}</div>
        <div className="tl-foot-certs">{CERTS.map((c) => <a key={c.id} className="tl-foot-cl" href="#contact" aria-label={c.name}><CertMark id={c.id} label={c.name} /></a>)}</div>
        <div className="tl-foot-soc">
          {(["yt", "fb", "ig", "tt"] as const).map((k) => <a key={k} href="#contact" aria-label={`Social link (sample) ${k}`}><Social k={k} /></a>)}
        </div>
        <div className="tl-foot-det">{FOOT.details.map((d, i) => <p key={i}>{d || "\u00a0"}</p>)}</div>
        <div className="tl-foot-copy"><p>{FOOT.note}</p></div>
        <div className="tl-foot-cta">
          <h3 className="tl-foot-ct">{FOOT.cta[0]}<br />{FOOT.cta[1]}</h3>
          <Pill light href="#contact">{FOOT.ctaBtn}</Pill>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Shell ---------------- */

function Page({ view, go }: { view: View; go: Go }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? tadamReveal(root.current, { reduced: reducedNow(), loadDelay: 10 }) : undefined), []);
  return (
    <div ref={root}>
      <main>
        {view.kind === "home" ? (
          <>
            <Hero go={go} />
            <Story go={go} />
            <Latest go={go} />
            <Process />
            <Approach go={go} />
          </>
        ) : (
          <Project id={view.id} go={go} />
        )}
      </main>
      <Footer go={go} />
    </div>
  );
}

function readView(): View {
  const q = new URLSearchParams(location.search).get("project");
  return q ? { kind: "project", id: q } : { kind: "home" };
}

export default function Site() {
  const [view, setView] = useState<View>({ kind: "home" });
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const [nav, setNav] = useState(0);
  const header = useRef<HTMLElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useIso(() => {
    setView(readView());
    setReady(true);
  }, []);

  // load curtain: the grey sheet fades away (1.2s) once the page is up
  useEffect(() => {
    const c = curtain.current;
    if (!c) return;
    const skip = new URLSearchParams(location.search).get("intro") === "0" || reducedNow();
    if (skip) { c.className = "tl-curtain is-gone"; return; }
    const t = setTimeout(() => (c.className = "tl-curtain is-load"), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const h = header.current;
    if (!h) return;
    const t = setTimeout(() => (h.dataset.in = "1"), 10);
    const kill = pillHeader(h, { small: 30, mid: 200, show: 550, media: "(min-width: 1024px)" });
    return () => { clearTimeout(t); kill(); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("tl-noscroll", menu);
    return () => document.documentElement.classList.remove("tl-noscroll");
  }, [menu]);

  useEffect(() => {
    const onPop = () => { setView(readView()); setNav((n) => n + 1); };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  const go: Go = useCallback((v, hash) => {
    setMenu(false);
    const sameHome = v.kind === "home" && view.kind === "home";
    if (sameHome) {
      if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: reducedNow() ? "auto" : "smooth" });
      else scrollTo({ top: 0, behavior: reducedNow() ? "auto" : "smooth" });
      return;
    }
    if (busy.current) return;
    busy.current = true;
    const c = curtain.current;
    const swap = () => {
      const url = v.kind === "project" ? `?project=${v.id}` : location.pathname;
      history.pushState(null, "", url);
      setView(v);
      setNav((n) => n + 1);
      requestAnimationFrame(() => {
        if (hash) document.getElementById(hash)?.scrollIntoView();
        else scrollTo(0, 0);
        if (c) c.className = reducedNow() ? "tl-curtain is-gone" : "tl-curtain is-load";
        busy.current = false;
      });
    };
    if (!c || reducedNow()) { swap(); return; }
    c.className = "tl-curtain is-open";
    setTimeout(swap, 750);
  }, [view]);

  const navClick = (to: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (to === "projects") go({ kind: "home" }, innerWidth >= 1024 ? "projects" : "projects-m");
    else if (to === "about") go({ kind: "home" }, "about");
    else { setMenu(false); document.getElementById("contact")?.scrollIntoView({ behavior: reducedNow() ? "auto" : "smooth" }); }
  };

  return (
    <div className="tallon" data-menu={menu ? "open" : "closed"}>
      <div ref={curtain} className="tl-curtain" aria-hidden="true" />
      <header ref={header} className="tl-header">
        <div className="tl-header-c">
          <a className="tl-header-logo" href="?" aria-label="Tallon home" onClick={(e) => { e.preventDefault(); go({ kind: "home" }); }}>
            <Wordmark />
          </a>
          <div className="tl-header-r">
            <nav className="tl-nav" aria-label="Main">
              {NAV.map((n) => (
                <div className="tl-nav-i" key={n.to}><a className="tl-nav-a" href={`#${n.to}`} onClick={navClick(n.to)}>{n.label}</a></div>
              ))}
            </nav>
            <button type="button" className="tl-menu-btn" aria-expanded={menu} aria-controls="tl-menu" onClick={() => setMenu((m) => !m)}>
              <span className="tl-mb-off">(menu)</span><span className="tl-mb-on">(close)</span>
            </button>
          </div>
        </div>
      </header>
      <div className="tl-menu" id="tl-menu" aria-hidden={!menu}>
        <div className="tl-menu-c">
          <nav className="tl-menu-g">
            {NAV.map((n) => <a key={n.to} className="tl-menu-a" href={`#${n.to}`} tabIndex={menu ? 0 : -1} onClick={navClick(n.to)}>{n.label}</a>)}
          </nav>
          <div className="tl-menu-det">{FOOT.details.map((d, i) => <p key={i}>{d || "\u00a0"}</p>)}</div>
        </div>
      </div>
      {ready && <Page key={`${view.kind}-${view.kind === "project" ? view.id : ""}-${nav}`} view={view} go={go} />}
    </div>
  );
}
