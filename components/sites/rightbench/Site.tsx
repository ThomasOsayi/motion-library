"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { confettiPop } from "@/lib/patterns/confetti-pop";
import { peekMascot } from "@/lib/patterns/peek-mascot";
import {
  ProofUiStyles, useInViewClass, TraitAxes, CityClocks, SeniorityLadder, MilestoneTrack, HandledList, ScoreBars,
} from "@/lib/patterns/proof-ui-cards";
import { Wordmark, Mark, Owl, Chev, LockI, CheckDot, Ck, DrawCk, Shield, LinkedIn, IndIcon, Seal } from "./art";
import {
  NAV, HERO, NOTES, HERO_CARD, STATS, HUB, LOGOS, PROBLEM, STANDARD, ROLES, READY, CANDS, STEPS, WALL, TEASE, PRICE, FAQ,
  CLOSER, PEEK_LINES, FOOT, P,
} from "./content";

const prevent = (e: React.MouseEvent) => e.preventDefault();
const cv = (o: Record<string, string | number>) => o as CSSProperties;

/* add `cls` to every element matching `sel` once it is `threshold` in view, after `delay` ms (mirrors the reference's IO reveals) */
function useReveal(root: React.RefObject<HTMLElement | null>, sel: string, o: { cls?: string; threshold?: number; delay?: number; rootMargin?: string; stagger?: boolean } = {}) {
  useEffect(() => {
    const r = root.current; if (!r) return;
    const els = [...r.querySelectorAll<HTMLElement>(sel)];
    const cls = o.cls ?? "in";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add(cls)); return; }
    if (o.stagger) els.forEach((e) => { const i = e.parentElement ? [...e.parentElement.children].indexOf(e) : 0; e.style.transitionDelay = `${Math.min(i, 5) * 70}ms`; });
    const ts: number[] = [];
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target as HTMLElement;
      if (o.delay) ts.push(window.setTimeout(() => t.classList.add(cls), o.delay)); else t.classList.add(cls);
      io.unobserve(t);
    }), { threshold: o.threshold ?? 0.3, rootMargin: o.rootMargin });
    els.forEach((e) => io.observe(e));
    return () => { io.disconnect(); ts.forEach(clearTimeout); };
  }, [root, sel, o.cls, o.threshold, o.delay, o.rootMargin, o.stagger]);
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="w wide nr">
        <a className="logo" href="#top" onClick={prevent} aria-label="Rightbench home"><Wordmark /></a>
        <nav className={open ? "gl open" : "gl"} aria-label="Main">
          {NAV.links.map((l) => l === "Industries" ? (
            <span className="ix" key={l}>
              <a href="#" onClick={prevent} aria-haspopup="true">{l}</a>
              <span className="ix-menu">
                {NAV.industries.map(([t, s], i) => (
                  <a href="#" onClick={prevent} key={t}><span className="ix-i"><IndIcon i={i} /></span><span>{t}<em>{s}</em></span></a>
                ))}
                <a className="ix-all" href="#" onClick={prevent}>See every industry ›</a>
              </span>
            </span>
          ) : <a href="#" onClick={prevent} key={l}>{l}</a>)}
          <a className="si-m" href="#" onClick={prevent}>{NAV.signIn}</a>
        </nav>
        <div className="gr">
          <a className="si" href="#" onClick={prevent}>{NAV.signIn}</a>
          <a className="btn primary sm" href="#" onClick={prevent}>{NAV.cta}</a>
        </div>
        <button className="burger" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}><span /><span /></button>
      </div>
    </header>
  );
}

function HeroCard() {
  const c = HERO_CARD;
  return (
    <article className="pc hero-pc pu-wait">
      <header><span className="pav"><img src={c.img} alt="" width={240} height={240} /></span><div><h3>{c.name}</h3><p>{c.role}</p></div></header>
      <div className="pc-row"><span className="badge">{c.badge}</span><span className="gm"><i />{c.chip}</span></div>
      <p className="lab">{c.lab1}</p>
      <ScoreBars bars={c.bars} />
      <div className="tin"><p className="lab">{c.lab2}</p><p className="tt">{c.sample}</p></div>
      <p className="lab l3">{c.lab3}</p>
      <div className="cset">{c.traits.map((t) => <span key={t}>{t}</span>)}</div>
      <p className="intro"><span className="plb" aria-hidden="true" />{c.intro}</p>
    </article>
  );
}

function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const buddy = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const st = stage.current, b = buddy.current, cd = card.current; if (!st || !b || !cd) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const owl = b.querySelector<SVGElement>(".rb-owl");
    const pop = confettiPop(b, { origin: ["50%", "30%"], emoji: ["🦉", "✨", "💚", "🎉", "⭐"] });
    // tilt toward the cursor
    const fine = matchMedia("(pointer:fine)").matches;
    const move = (e: MouseEvent) => { const r = st.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.3; owl?.style.setProperty("--rt", `${(x * 8).toFixed(2)}deg`); };
    const leave = () => owl?.style.setProperty("--rt", "0deg");
    if (fine) { st.addEventListener("mousemove", move); st.addEventListener("mouseleave", leave); }
    // first sight: a little jump, confetti, then a slow idle bob
    let seen = false; const ts: number[] = [];
    const act = () => {
      b.classList.remove("bucking"); void b.offsetWidth; b.classList.add("bucking"); pop(38);
      ts.push(window.setTimeout(() => b.classList.remove("bucking"), 950));
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !seen) { seen = true; if (!reduced) ts.push(window.setTimeout(() => { act(); ts.push(window.setTimeout(() => b.classList.add("stayup"), 1000)); }, 900)); }
      else if (!e.isIntersecting && seen && e.boundingClientRect.top > 0) seen = false;
    }), { threshold: 0.4 });
    io.observe(b);
    b.addEventListener("mouseenter", act);
    // the candidate card's score bars fill once it is 35% in view
    const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { cd.querySelector(".pc")?.classList.add("pu-vis"); io2.disconnect(); } }), { threshold: 0.35 });
    io2.observe(cd);
    return () => { io.disconnect(); io2.disconnect(); ts.forEach(clearTimeout); pop.destroy(); st.removeEventListener("mousemove", move); st.removeEventListener("mouseleave", leave); b.removeEventListener("mouseenter", act); };
  }, []);
  return (
    <section className="hero" id="top">
      <div className="w">
        <p className="kick rise">{HERO.kick}</p>
        <h1 className="rise r2">{HERO.title[0]}<em className="sw">{HERO.title[1].replace(/ /g, "\u00a0")}<svg className="swoosh" viewBox="0 0 320 34" preserveAspectRatio="none" aria-hidden="true"><path d="M4 23 C 64 10, 142 5, 222 12 S 298 25, 316 11" /></svg></em></h1>
        <p className="big rise r3">{HERO.lines.map((l) => <span className="ln" key={l}>{l} </span>)}</p>
        <div className="pick rise r3">
          <p className="ask">{HERO.ask}</p>
          <div className="chips">{HERO.chips.map((c) => <a href="#" onClick={prevent} key={c}>{c}</a>)}</div>
          <p className="fine">{HERO.fine}</p>
        </div>
        <div className="ctas rise r4"><a className="btn pine" href="#" onClick={prevent}>{HERO.cta} <span aria-hidden="true">›</span></a></div>
      </div>
      <div className="w wide">
        <div className="stage" ref={stage} aria-label="Sample shortlist">
          <span className="grid" aria-hidden="true" /><span className="glow" aria-hidden="true" />
          <div className="buddy" ref={buddy} aria-hidden="true">
            <span className="disc"><i /><i /></span>
            <Owl />
            <span className="floor" />
          </div>
          {NOTES.map((n) => (
            <div className={`note ${n.cls}`} key={n.name}>
              <span className="av"><img src={n.img} alt="" width={240} height={240} /></span>
              <div><b>{n.name}</b><span>{n.role}</span></div><span className="tg">{n.tag}</span>
            </div>
          ))}
          <div className="hero-card" ref={card}><HeroCard /></div>
        </div>
      </div>
    </section>
  );
}

function Nums() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const r = root.current; if (!r) return;
    const dds = [...r.querySelectorAll<HTMLElement>("dd[data-to]")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = (d: HTMLElement) => {
      const to = +d.dataset.to!, suf = d.dataset.suf ?? ""; let t0 = 0;
      const f = (t: number) => { if (!t0) t0 = t; const k = Math.min(1, (t - t0) / 1700), e = 1 - Math.pow(1 - k, 3); d.textContent = Math.round(to * e).toLocaleString("en-US") + suf; if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    };
    dds.forEach((d) => { d.textContent = "0" + (d.dataset.suf ?? ""); });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target as HTMLElement); io.unobserve(e.target); } }), { threshold: 0.6 });
    dds.forEach((d) => io.observe(d));
    const hov = dds.map((d) => { let busy = false; const h = () => { if (busy) return; busy = true; run(d); setTimeout(() => { busy = false; }, 1800); }; d.parentElement?.addEventListener("mouseenter", h); return () => d.parentElement?.removeEventListener("mouseenter", h); });
    return () => { io.disconnect(); hov.forEach((x) => x()); };
  }, []);
  return (
    <section className="nums" ref={root}>
      <div className="w wide">
        <dl className="sbox">
          {STATS.map((s) => (
            <div className="stat" key={s.k}><dt>{s.k}</dt><dd {...(s.to ? { "data-to": s.to, "data-suf": s.suf } : {})}>{s.v}</dd></div>
          ))}
          <div className="stat hub"><dt>{HUB.k}</dt><dd><span className="gdot" aria-hidden="true" />{HUB.v}</dd></div>
        </dl>
        <p className="smpl">Sample figures for this design replica.</p>
        <div className="logos">
          <p>Picked by owners, founders and office managers at teams like these (sample names)</p>
          {LOGOS.map((row, i) => (
            <ul className="lrow" key={i}>{row.map(([n, s], j) => <li key={n} style={cv({ animationDelay: `${-(i * 7 + j) * 0.8}s` })}><span className={`lg lg-${s}`}>{n}</span></li>)}</ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const root = useRef<HTMLElement>(null);
  useReveal(root, ".pl li", { threshold: 0.3 });
  return (
    <section className="dark problem" ref={root}>
      <div className="w">
        <p className="kick">{PROBLEM.kick}</p>
        <h2>{PROBLEM.title}</h2>
        <ol className="pl">
          {PROBLEM.rows.map(([h, p, a]) => (
            <li key={h}><div><h3>{h}</h3><p>{p}</p></div><span className="ans"><Ck />{a}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Tile({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useInViewClass(ref, { delay: 250, threshold: 0.35 });
  return <article ref={ref} className={`b pu-wait ${className}`}>{children}</article>;
}

function Standard() {
  const root = useRef<HTMLElement>(null);
  useReveal(root, ".bento .b", { cls: "vis", threshold: 0.12, rootMargin: "0px 0px -40px 0px", stagger: true });
  const S = STANDARD;
  const br = (t: string) => t.split("\n").flatMap((x, i) => i ? [<br key={i} />, x] : [x]);
  return (
    <section className="sec std" ref={root}>
      <div className="w">
        <div className="hd"><p className="kick">{S.kick}</p><h2><span className="l1">{S.title[0]}</span> <span className="l1">{S.title[1]}</span></h2><p className="big">{S.lede}</p></div>
        <div className="bento">
          <Tile className="b4 lead">
            <div className="bt"><h3>{S.fit.h}</h3><p>{S.fit.p}</p></div>
            <div className="opm">
              <div className="opm-h">
                <span className="who"><i className="me">You</i><i className="them"><img src={P(13)} alt="" /></i></span>
                <span className="opm-t"><b>Working style</b><em>You and Rosa M.</em></span>
                <span className="gm"><i />Covers your gaps</span>
              </div>
              <TraitAxes meLabel="You" themLabel="Rosa" keys={["Covers your gaps", "Shares your style"]}
                axes={[{ l: "Big picture", r: "Detail", me: 18, them: 78 }, { l: "Quick calls", r: "Careful", me: 24, them: 70 }, { l: "Written", r: "Live", me: 30, them: 26, shared: true }, { l: "Blunt", r: "Gentle", me: 20, them: 24, shared: true }]} />
            </div>
          </Tile>
          <Tile className="b2">
            <div className="bt"><h3>{S.hours.h}</h3><p>{S.hours.p}</p></div>
            <CityClocks cities={[{ cc: "PH", city: "Cebu", tz: "Asia/Manila" }, { cc: "MX", city: "Guadalajara", tz: "America/Mexico_City" }, { cc: "ZA", city: "Cape Town", tz: "Africa/Johannesburg" }]} />
          </Tile>
          <Tile className="b2">
            <div className="bt"><h3>{S.senior.h}</h3><p>{S.senior.p}</p></div>
            <SeniorityLadder keyLabel="Where we place" levels={[{ l: "Entry", h: 26 }, { l: "Junior", h: 26 }, { l: "Mid", h: 60, on: true }, { l: "Senior", h: 80, on: true }, { l: "Lead", h: 100, on: true, hi: true }]} />
          </Tile>
          <Tile className="b2">
            <div className="bt"><h3>{br(S.local.h)}</h3><p>{S.local.p}</p></div>
            <HandledList head="Handled where they live" note="every hire" items={["Contract", "Payroll", "Tax and compliance", "Benefits"]} />
          </Tile>
          <Tile className="b2">
            <div className="bt"><h3>{br(S.plan.h)}</h3><p>{S.plan.p}</p></div>
            <MilestoneTrack now={2} pill="Day 30 · Running solo" phases={["Settle in", "First wins", "Owns it"]}
              stops={[{ x: 0 }, { x: 15.5, label: "14" }, { x: 33.3, label: "30" }, { x: 66.6, label: "60" }, { x: 100, label: "90" }]} />
          </Tile>
          <Tile className="b6 dark guar">
            <div className="bt"><h3>{br(S.guar.h)}</h3><p>{S.guar.p}</p>
              <div className="gchips">{S.guar.chips.map((c) => <span key={c}><i />{c}</span>)}</div></div>
            <div className="seal" aria-hidden="true"><Seal /><span className="sc"><Shield /></span></div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

function Ready() {
  const [tab, setTab] = useState(0);
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useReveal(root, ".cards3", { cls: "vis", threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  useEffect(() => {
    const r = root.current; if (!r) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("pu-vis"); io.unobserve(e.target); } }), { threshold: 0.35 });
    r.querySelectorAll(".cards3 .pc").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [tab]);
  const key = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
    const n = (i + d + ROLES.length) % ROLES.length; setTab(n); tabs.current[n]?.focus(); e.preventDefault();
  };
  return (
    <section className="sec alt ready" ref={root}>
      <div className="w">
        <div className="hd c"><p className="kick">{READY.kick}</p><h2><span className="l1">{READY.title[0]}</span> <span className="l1">{READY.title[1]}</span></h2><p className="big">{READY.lede}</p></div>
        <div className="seg" role="tablist" aria-label="Roles">
          {ROLES.map((r, i) => (
            <button key={r} role="tab" ref={(el) => { tabs.current[i] = el; }} aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={(e) => key(e, i)}>{r}</button>
          ))}
        </div>
        <div className="cards3" role="tabpanel" key={tab}>
          {CANDS[tab].map((c) => (
            <article className="pc snip" key={c.name}>
              <header><span className="pav"><img src={c.img} alt="" width={240} height={240} loading="lazy" /></span><div><h3>{c.name}</h3><p>{c.role}</p></div></header>
              <div className="xp"><span className="yrs">{c.yrs} years in the role</span><span className="prv"><CheckDot />Trialled on the job</span></div>
              <div className="proof"><p className="lab">The work sample</p><p className="pp">{c.proof}</p></div>
              <div className="zg"><p className="lab">Best at</p><div className="ztags">{c.tags.map((t) => <span className="ztag" key={t}><i>#</i>{t}</span>)}</div></div>
              <p className="lock"><LockI />Full profile, intro video and rate</p>
            </article>
          ))}
        </div>
        <div className="foot-r"><a className="btn primary" href="#" onClick={prevent}>{READY.cta}</a><p className="fine">{READY.note}</p></div>
      </div>
    </section>
  );
}

function Steps() {
  const root = useRef<HTMLElement>(null);
  useReveal(root, ".fs", { cls: "vis", threshold: 0.4, delay: 300 });
  return (
    <section className="sec steps" ref={root}>
      <div className="w">
        <div className="hd c"><p className="kick">{STEPS.kick}</p><h2>{STEPS.title}</h2></div>
        <ol className="flow">
          <li className="fs"><span className="fn">01</span>
            <div className="fv call"><span className="cdot" /><b>Fit call</b><span className="wave" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} />)}</span><em>Free</em></div>
            <h3>{STEPS.items[0][0]}</h3><p>{STEPS.items[0][1]}</p></li>
          <li className="fs"><span className="fn">02</span>
            <div className="fv trio"><span className="fan3"><img src={P(13)} alt="" /><img src={P(9)} alt="" /><img src={P(15)} alt="" /></span><span className="tpill"><i />3 finalists in under 3 days</span></div>
            <h3>{STEPS.items[1][0]}</h3><p>{STEPS.items[1][1]}</p></li>
          <li className="fs"><span className="fn">03</span>
            <div className="fv done"><ul>{["Contract", "Payroll", "Benefits", "90-day plan"].map((x) => <li key={x}><DrawCk />{x}</li>)}</ul></div>
            <h3>{STEPS.items[2][0]}</h3><p>{STEPS.items[2][1].split("\n").flatMap((x, i) => i ? [<br key={i} />, x] : [x])}</p></li>
        </ol>
        <p className="c"><a className="more" href="#" onClick={prevent}><span className="mt">{STEPS.more}</span><span className="ma" aria-hidden="true">›</span></a></p>
      </div>
    </section>
  );
}

function Wall() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const w = root.current; if (!w) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { w.classList.add("in"); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { w.classList.add("in"); io.disconnect(); } }), { threshold: 0.25 });
    io.observe(w); return () => io.disconnect();
  }, []);
  return (
    <section className="wallsec" ref={root}>
      <div className="w wide"><div className="wpanel">
        <span className="gtile"><Mark size={40} /></span>
        <h2 className="mega">{WALL.title}</h2>
        <div className="fan">
          {WALL.reviews.map((r, i) => (
            <figure className={`wl w${i + 1}`} key={r.name}>
              <figcaption><span className="av"><img src={r.img} alt="" loading="lazy" /></span><span><b>{r.name}</b>{r.role}</span></figcaption>
              <span className="stars" role="img" aria-label="5 out of 5 stars, sample">★★★★★<small>Sample review</small></span>
              <blockquote>{r.q}</blockquote>
            </figure>
          ))}
        </div>
        <p className="wl-tag">{WALL.tag} <span aria-hidden="true">⚡</span> {WALL.tag2}</p>
        <p className="c"><a className="btn dk" href="#" onClick={prevent}>{WALL.cta}</a></p>
      </div></div>
    </section>
  );
}

function Tease() {
  return (
    <section className="dark tease">
      <div className="w">
        <p className="eb">{TEASE.eb}</p>
        <h2>{TEASE.title}</h2>
        <p className="lede">{TEASE.lede}</p>
        <p className="script">{TEASE.script}</p>
        <a className="btn primary" href="#" onClick={prevent}>{TEASE.cta}</a>
      </div>
      <div className="up" aria-hidden="true"><Owl wave={false} /></div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="sec price">
      <div className="w">
        <div className="hd c"><p className="kick">{PRICE.kick}</p><h2>{PRICE.title}</h2><p className="big"><span className="l1">{PRICE.lede[0]}</span> <span className="l1">{PRICE.lede[1]}</span></p></div>
        <div className="peq">
          {PRICE.cards.map(([l, h, p], i) => [
            <article className={i === 2 ? "pq dk" : "pq"} key={l}><p className="lab">{l}</p><h3>{h}</h3><p>{p}</p></article>,
            i < 2 ? <span className="pop" aria-hidden="true" key={`o${i}`}>{i === 0 ? "+" : "="}</span> : null,
          ])}
        </div>
        <div className="prange"><p className="pr1">{PRICE.range}</p><p className="pr2">{PRICE.range2} <a href="#" onClick={prevent}><span className="mt">{PRICE.link}</span> <span aria-hidden="true">›</span></a></p></div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="sec alt">
      <div className="w">
        <h2 className="c">{FAQ.title}</h2>
        <div className="faq">{FAQ.items.map(([q, a]) => <details key={q}><summary>{q}<span className="pm" aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  );
}

function Footer() {
  const pk = useRef<HTMLDivElement>(null);
  useEffect(() => { if (pk.current) return peekMascot(pk.current, { lines: PEEK_LINES, confetti: { emoji: ["🦉", "✨", "🎉", "💚"], colors: ["#C6E79E", "#AEDA7E", "#183A33", "#E6F3D4", "#FFFFFF"] } }); }, []);
  return (
    <footer className="foot">
      <div className="pk" ref={pk} role="button" tabIndex={0} aria-label="Perch the owl. Click for confetti.">
        <span className="pk-bub" aria-live="polite">{PEEK_LINES[0]}</span>
        <span className="pk-clip"><Owl wave={false} className="pk-char" /></span>
        <span className="pk-feet" aria-hidden="true"><i /><i /></span>
      </div>
      <div className="w wide">
        <div className="ftop">
          <div className="fbrand"><a href="#top" onClick={prevent} aria-label="Rightbench home"><Wordmark light /></a>
            <p className="ftag"><span className="ftk">{FOOT.tag}</span><span className="fts">{FOOT.sub[0]}<br />{FOOT.sub[1]}</span></p></div>
          <div className="fcols">{FOOT.cols.map(([h, ls]) => <nav key={h} aria-label={h}><h4>{h}</h4><ul>{ls.map((l) => <li key={l}><a href="#" onClick={prevent}>{l}</a></li>)}</ul></nav>)}</div>
        </div>
        <div className="fbot"><p>© 2026 Rightbench</p><nav aria-label="Legal">{FOOT.legal.map((l) => <a href="#" onClick={prevent} key={l}>{l}</a>)}</nav><a className="li" href="#" onClick={prevent} aria-label="Rightbench on LinkedIn"><LinkedIn /></a></div>
        <p className="replica">{FOOT.note}</p>
      </div>
    </footer>
  );
}

export default function Site() {
  return (
    <div className="rightbench">
      <ProofUiStyles />
      <Nav />
      <main>
        <Hero />
        <Nums />
        <Problem />
        <Standard />
        <Ready />
        <Steps />
        <Wall />
        <Tease />
        <Pricing />
        <Faq />
        <section className="closer"><div className="w">
          <h2>{CLOSER.title}</h2><p className="big">{CLOSER.lede}</p>
          <div className="ctas"><a className="btn primary" href="#" onClick={prevent}>{CLOSER.a}</a><a className="btn ghost" href="#" onClick={prevent}>{CLOSER.b}</a></div>
          <p className="fine">{CLOSER.fine}</p>
        </div></section>
      </main>
      <Footer />
    </div>
  );
}
