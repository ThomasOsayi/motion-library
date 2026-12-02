"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Iridescence from "./Iridescence";
import Studio from "./Studio";
import Notes, { type NotesHandle } from "./Notes";
import { Swarm, type Block } from "./agents";
import {
  AGENTS,
  CLI_CMDS,
  CLI_PKG,
  CLI_TABLE,
  FAQS,
  FAQ_INTRO,
  FOOTER,
  JOURNAL,
  PRICING_TABLE,
  PRICING_TABLE_MOBILE,
  PRODUCT,
  QUICK_TABLE,
  TOC,
  type Hl,
  type LinkLine,
} from "./content";

/* ---------- small pieces ---------- */

function Mark({ hl, children }: { hl: Hl; children: React.ReactNode }) {
  return (
    <mark data-hl={hl} className="mk">
      {children}
    </mark>
  );
}

function Fn({ n }: { n: number }) {
  return <span className="fn">({n})</span>;
}

function CopyIcon() {
  return (
    <svg className="pill-ic" viewBox="0 0 8 10" aria-hidden="true" data-nobuild>
      <rect x="1.5" y="1.5" width="5" height="7" rx="0.6" fill="none" stroke="currentColor" />
    </svg>
  );
}

function Pill({ pre, bold, post, copy, href }: { pre: string; bold?: string; post?: string; copy: string; href?: string }) {
  const [done, setDone] = useState(false);
  const Tag = href ? "a" : "button";
  return (
    <Tag
      className="pill"
      data-build="pill"
      href={href}
      onClick={() => {
        if (href) return;
        navigator.clipboard?.writeText(copy).catch(() => {});
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      aria-label={`Copy: ${copy}`}
    >
      {!href && <CopyIcon />}
      <span className={done ? "pill-txt hide" : "pill-txt"}>
        {pre}
        {bold && (
          <>
            {" "}
            <b>{bold}</b>
          </>
        )}
        {post && <> {post}</>}
      </span>
      <span className={done ? "pill-done show" : "pill-done"} data-nobuild aria-hidden="true">
        Copied
      </span>
    </Tag>
  );
}

function Logo() {
  return (
    <span className="logo-in">
      <svg className="logo-mark" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="currentColor" />
        <path d="M8.2 4.6v14.8" stroke="var(--chip, #c7eb55)" strokeWidth="1.6" />
        <path d="M11.4 8.3h6.2M11.4 12h7.2M11.4 15.7h4.6" stroke="var(--chip, #c7eb55)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="logo-word">Margin</span>
    </span>
  );
}

function LinkLines({ lines, cls = "lk" }: { lines: LinkLine[]; cls?: string }) {
  return (
    <ul className={cls}>
      {lines.map((l, i) => (
        <li key={i} data-build>
          <a href="#journal" className="link">
            <Mark hl={l.hl}>{l.mark}</Mark>
            {l.rest}
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ---------- page ---------- */

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const swarm = useRef<Swarm | null>(null);
  const notes = useRef<NotesHandle>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [faq, setFaq] = useState(0);
  const [asked, setAsked] = useState("");
  const [answer, setAnswer] = useState("");

  // Lenis smooth scroll bound to GSAP's ticker
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const sbw = () => root.current?.style.setProperty("--sbw", `${innerWidth - document.documentElement.clientWidth}px`);
    sbw();
    addEventListener("resize", sbw);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      removeEventListener("resize", sbw);
    };
  }, []);

  // Agent build: split every [data-build] block, write the hero on load, the rest as it scrolls in
  useEffect(() => {
    const r = root.current;
    const l = layer.current;
    if (!r || !l) return;
    const s = new Swarm(r, l);
    swarm.current = s;
    const els = Array.from(r.querySelectorAll<HTMLElement>("[data-build]"));
    const blocks = new Map<HTMLElement, Block>();
    els.forEach((el) => blocks.set(el, s.split(el)));
    r.classList.add("is-ready");

    const triggers: ScrollTrigger[] = [];
    let io: IntersectionObserver | null = null;
    // keep section triggers in step with layout changes (studio scale, fonts, accordion)
    let rt = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(rt);
      rt = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(r);
    const start = () => {
      // hero: the headline phrases, pills and TOC are written by several agents at once
      const hero = els.filter((e) => e.closest(".hero"));
      hero.forEach((e, i) => s.write(blocks.get(e)!, 60 + i * 55 + Math.random() * 120));

      // IntersectionObserver reads live layout, so blocks start on time even after the
      // studio mock rescales and shifts everything below it (stale ScrollTrigger positions did not)
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            io?.unobserve(en.target);
            s.write(blocks.get(en.target as HTMLElement)!, Math.random() * 120);
          }),
        { rootMargin: "0px 0px -3% 0px" }
      );
      els.filter((e) => !e.closest(".hero")).forEach((e) => io!.observe(e));

      // idle agents drifting through each section as it arrives
      r.querySelectorAll<HTMLElement>("[data-sec]").forEach((sec, i) => {
        triggers.push(
          ScrollTrigger.create({
            trigger: sec,
            start: "top 80%",
            once: true,
            onEnter: () => {
              const rr = sec.getBoundingClientRect();
              const o = r.getBoundingClientRect();
              const top = Math.max(rr.top, 0) - o.top;
              s.wander({ x: 0, y: top + innerHeight * 0.15, w: innerWidth * 0.95, h: innerHeight * 0.75 }, innerWidth < 768 ? 2 : 3);
            },
          })
        );
        // chip colour of logo + reach out follows the section in view
        const hl = sec.dataset.sec!;
        triggers.push(
          ScrollTrigger.create({
            trigger: sec,
            start: "top 50%",
            end: "bottom 50%",
            onToggle: (st) => st.isActive && r.style.setProperty("--logo-hl", `var(--${hl})`),
          })
        );
      });

      // blocks too close to the page end never reach their start line: write them when the bottom is reached
      triggers.push(
        ScrollTrigger.create({
          trigger: r,
          start: "bottom bottom+=2",
          onEnter: () =>
            els.forEach((e) => {
              const b = blocks.get(e)!;
              if (!b.started && e.getBoundingClientRect().top < innerHeight * 1.2) s.write(b, Math.random() * 260);
            }),
        })
      );

      // notes demo: once the first product paragraph is written, an agent selects a phrase and explains it
      const demoEl = r.querySelector<HTMLElement>("[data-demo]");
      const pb = demoEl?.closest<HTMLElement>("[data-build]");
      const b = pb ? blocks.get(pb) : undefined;
      if (b && demoEl) {
        const prev = b.onDone;
        b.onDone = () => {
          prev?.();
          const chars = Array.from(demoEl.querySelectorAll<HTMLElement>(".bc"));
          setTimeout(() => notes.current?.demo(chars), 900);
        };
      }
    };
    // wait for fonts so caret positions are right
    const go = () => requestAnimationFrame(start);
    if (document.fonts?.status === "loaded") go();
    else document.fonts?.ready.then(go);

    // studio frame grows out of its top-left corner
    const clip = r.querySelector<HTMLElement>(".studio-clip");
    let st: gsap.core.Tween | null = null;
    if (clip) {
      gsap.set(clip, { "--cr": "94.8%", "--cb": "94.6%" });
      st = gsap.to(clip, {
        "--cr": "0%",
        "--cb": "0%",
        duration: 1.5,
        ease: "power3.inOut",
        scrollTrigger: { trigger: clip, start: "top 78%", once: true },
      });
    }

    // footer wordmark rises in
    const tw = gsap.fromTo(
      ".margin .wordmark",
      { yPercent: 18 },
      { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".margin .foot", start: "top bottom", end: "bottom bottom", scrub: true } }
    );

    return () => {
      triggers.forEach((t) => t.kill());
      io?.disconnect();
      ro.disconnect();
      clearTimeout(rt);
      tw.scrollTrigger?.kill();
      tw.kill();
      st?.scrollTrigger?.kill();
      st?.kill();
      s.destroy();
    };
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    const t = document.querySelector(`.margin ${href}`);
    if (!t) return;
    e.preventDefault();
    lenisRef.current?.scrollTo(t as HTMLElement, { offset: -40, duration: 1.4 });
  };

  const ask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asked.trim()) return;
    setAnswer(
      `This replica answers offline, so "${asked.trim()}" goes nowhere. In the product, the answer is drafted from the handbook and cites the page it came from.`
    );
    setAsked("");
  };

  return (
    <div ref={root} className="margin" style={{ ["--logo-hl" as string]: "var(--lime)" }}>
      <script
        // hide build blocks before first paint when JS is running (failsafe reveal is in CSS)
        dangerouslySetInnerHTML={{
          __html:
            "if(!document.getElementById('mg-js'))document.head.insertAdjacentHTML('beforeend','<style id=\"mg-js\">.margin [data-build]:not(.is-split){visibility:hidden;animation:mg-failsafe 0s 4s forwards}</style>')",
        }}
      />
      <a href="#product" className="skip">Skip to content</a>
      <Iridescence />

      <header className="nav">
        <a href="#top" className="logo chip" aria-label="Margin home" onClick={(e) => (e.preventDefault(), lenisRef.current?.scrollTo(0, { duration: 1.6 }))}>
          <Logo />
        </a>
        <button
          className="reach chip"
          onClick={(e) => {
            navigator.clipboard?.writeText("hello@margin.example").catch(() => {});
            const s = e.currentTarget.querySelector("span");
            if (s) {
              s.textContent = "Copied";
              setTimeout(() => (s.textContent = "Reach out"), 1400);
            }
          }}
          aria-label="Reach out: copy email address"
        >
          <span>Reach out</span>
        </button>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero" data-sec="lime">
          <div className="pills">
            <Pill pre="COPY" bold="AGENT" post="SETUP & SKILLS" copy="Margin agent setup and skills (sample)" />
            <Pill pre={"npm i -g"} bold={CLI_PKG} copy={`npm i -g ${CLI_PKG}`} />
          </div>
          <nav className="toc" aria-label="Table of contents">
            <p className="toc-l" data-build>TOC</p>
            {TOC.map((t) => (
              <a key={t.label} href={t.href} className="link toc-a" onClick={go(t.href)} data-build>
                {t.label}
              </a>
            ))}
          </nav>
          <h1 className="hero-h">
            <span data-build>Editorial Management</span>{" "}
            <span data-build>
              Systems, for the{" "}
              <Mark hl="magenta">
                agent age. <Fn n={1} />
              </Mark>
            </span>
            <br />
            <br />
            <span data-build>
              <Mark hl="green">
                Self writing campaigns, <Fn n={2} />
              </Mark>
            </span>{" "}
            <span data-build>
              auto{" "}
              <Mark hl="magenta">
                assembling stories, <Fn n={3} />
              </Mark>
            </span>{" "}
            <span data-build>
              AI drafted,{" "}
              <Mark hl="lime">
                human approved. <Fn n={4} />
              </Mark>
            </span>
          </h1>
        </section>

        {/* PRODUCT */}
        <section className="product" id="product" data-sec="magenta">
          {PRODUCT.map((p) => (
            <article key={p.n} className={`prod prod-${p.n}`}>
              <span className="fn-l" data-build>({p.n})</span>
              <p className="copy" data-build>
                <strong>{p.lead} —</strong>{" "}
                {p.n === 1 ? (
                  <>
                    Every workspace ships an <span data-demo>MCP endpoint</span>.{" "}
                    {p.body.replace("Every workspace ships an MCP endpoint. ", "")}
                  </>
                ) : (
                  p.body
                )}
              </p>
              <LinkLines lines={p.links} />
            </article>
          ))}
        </section>

        {/* QUICKSTART */}
        <section className="quick" id="quickstart" data-sec="magenta">
          <div className="quick-in">
            <h2 className="t9" data-build>Quickstart</h2>
            <div className="pills">
              <Pill pre="COPY" bold="AGENT" post="SETUP & SKILLS" copy="Margin agent setup and skills (sample)" />
              <Pill pre={"npm i -g"} bold={CLI_PKG} copy={`npm i -g ${CLI_PKG}`} />
            </div>
            <pre className="table" data-build>{QUICK_TABLE}</pre>
          </div>
        </section>

        {/* AGENTS */}
        <section className="agents" id="agents" data-sec="green">
          <div className="ag-grid">
            {AGENTS.map((a) => (
              <article key={a.key} className="ag">
                <span className="fn-l" data-build>{a.label}</span>
                <h3 className="ct" data-build>
                  {a.title[0]}
                  <br />
                  {a.title[1]}
                </h3>
                <pre className="ascii" data-build aria-hidden="true">{a.art}</pre>
                <div className="ag-paras">
                  {a.paras.map((p) => (
                    <p key={p.lead} className="copy" data-build>
                      <strong>{p.lead} —</strong> {p.body}
                    </p>
                  ))}
                </div>
                <LinkLines lines={a.links} cls="lk sub" />
                <LinkLines lines={a.notes} cls="lk cap" />
              </article>
            ))}
          </div>
          <p className="ag-all sub" data-build>
            <a href="#journal" className="link">
              <Mark hl="magenta">How</Mark> the three agents share the work.
            </a>
          </p>
        </section>

        {/* STUDIO */}
        <section className="studio-sec" id="studio" data-sec="magenta">
          <Studio />
          <p className="label studio-cap" data-build>
            Studio with sample data. Nothing you do here is stored. <a href="#studio" className="link">Open full screen</a>
          </p>
        </section>

        {/* PRICING */}
        <section className="pricing" id="pricing" data-sec="lime">
          <h2 className="t9" data-build>Pricing</h2>
          <p className="label pr-l" data-build>Plans and rates</p>
          <pre className="table pr-t" data-build>{PRICING_TABLE}</pre>
          <pre className="table pr-tm" data-build>{PRICING_TABLE_MOBILE}</pre>
          <div className="pr-cta">
            <a href="#pricing" className="link copy med" data-build>Site plan: Start a project</a>
            <Pill pre="See the rates and a calculator" copy="" href="#pricing" />
          </div>
        </section>

        {/* FAQS */}
        <section className="faqs" id="faqs" data-sec="magenta">
          <div className="faq-side">
            <h2 className="t9" data-build>FAQs</h2>
            <div className="faq-intro">
              {FAQ_INTRO.map((t) => (
                <p key={t} data-build>{t}</p>
              ))}
            </div>
          </div>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div key={i} className={`faq ${faq === i ? "open" : ""}`}>
                <span className="faq-m" aria-hidden="true">{f.m}</span>
                <button className="faq-q" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)} data-build>
                  {f.q}
                </button>
                <div className="faq-p">
                  <div>
                    <div className="faq-a">
                      {f.a.map((a, k) => (
                        <p key={k} className="copy" {...(i === 0 ? { "data-build": "" } : {})}>
                          {a.lead && <strong>{a.lead} — </strong>}
                          {a.body}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <form className="ask" onSubmit={ask}>
              <label className="sr-only" htmlFor="mg-ask">Ask a question about Margin</label>
              <input id="mg-ask" value={asked} onChange={(e) => setAsked(e.target.value)} placeholder="Ask another" autoComplete="off" />
              {answer && <p className="copy ask-a">{answer}</p>}
            </form>
          </div>
        </section>

        {/* CLI */}
        <section className="cli" id="cli" data-sec="lime">
          <div className="cli-l">
            <h2 className="t9" data-build>Command line</h2>
            <div className="pills">
              {CLI_CMDS.map(([a, b]) => (
                <Pill key={b} pre={a} bold={b} copy={`${a} ${b}`} />
              ))}
            </div>
          </div>
          <pre className="table cli-t" data-build>{CLI_TABLE}</pre>
        </section>

        {/* JOURNAL */}
        <section className="journal" id="journal" data-sec="green">
          <div className="jr-grid">
            {JOURNAL.map((j) => (
              <article key={j.title} className="card">
                <p className="card-meta" data-build>
                  <time>{j.date}</time>
                  <span>/ {j.cat}</span>
                </p>
                <h3 className="card-t" data-build>
                  <a href="#journal">{j.title}</a>
                </h3>
                <p className="copy card-b" data-build>{j.body}</p>
                <ul className="tags">
                  {j.tags.map((t) => (
                    <li key={t.label} className={`tag t-${t.hl}`} data-build="pill">
                      {t.label}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <div className="card jr-all">
              <p className="label" data-build>Journal</p>
              <a href="#journal" className="card-t" data-build>Read all (12)</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot" data-sec="green">
        <div className="foot-cols">
          {FOOTER.map((c, i) => (
            <div key={i} className="foot-col" style={{ ["--i" as string]: i }}>
              <p className="label" data-build>{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l} data-build>
                    <a href="#top" className="link">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="wordmark" aria-hidden="true">Margin</div>
      </footer>

      <div className="layer" ref={layer} aria-hidden="true" />
      <Notes ref={notes} swarm={swarm} root={root} />
    </div>
  );
}
