"use client";

import { useEffect, useRef, useState } from "react";
import { scrollTube } from "@/lib/patterns/scroll-tube";
import { nodeDiagram } from "@/lib/patterns/node-diagram";
import { velocityMarquee } from "@/lib/patterns/velocity-marquee";
import { contrastDotCursor } from "@/lib/patterns/contrast-dot-cursor";
import { Logo, Mark, Icon, Wordmark } from "./art";
import { CONTACT, MENU, HERO_LINES, PLATFORMS, WHO, PROBLEM, IMPACT, REASONS, CLIENTS, QUOTES, CTA } from "./content";

type Theme = "light" | "dark";
const HUE: Record<string, string> = { blue: "var(--tw-blue)", yellow: "var(--tw-yellow)", green: "var(--tw-green)", red: "var(--tw-red)" };
const stop = (e: React.MouseEvent) => e.preventDefault();

function HeroLine({ text, verbs }: { text: string; verbs?: string[] }) {
  if (!verbs) return <>{text}</>;
  const re = new RegExp(`(${verbs.join("|")})`);
  return <>{text.split(re).map((part, i) => (verbs.includes(part) ? <span key={i} data-verb="">{part}</span> : <span key={i}>{part}</span>))}</>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<Theme>("light");
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(false);
  const alt: Theme = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    try { const s = localStorage.getItem("tidewire-theme"); if (s === "dark" || s === "light") setTheme(s); } catch {}
  }, []);

  useEffect(() => {
    const el = root.current!;
    const main = el.querySelector("main") as HTMLElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;
    const kills: (() => void)[] = [];
    const timers: number[] = [];

    // hero lines rise through their masks, 900ms, 90ms apart; then the verb highlight starts cycling
    const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-hline]"));
    const verbs = Array.from(el.querySelectorAll<HTMLElement>("[data-verb]"));
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!alive) return;
      lines.forEach((l, i) => { l.style.transition = reduced ? "none" : "transform 900ms cubic-bezier(0.16,1,0.3,1)"; l.style.transitionDelay = `${i * 90}ms`; l.style.transform = "translateY(0)"; });
    }));
    if (!reduced && verbs.length) {
      let i = -1;
      const step = () => { verbs.forEach((v) => v.classList.remove("is-on")); i = (i + 1) % verbs.length; verbs[i].classList.add("is-on"); };
      step();
      timers.push(window.setInterval(step, 2500));
    } else if (verbs[0]) verbs[0].classList.add("is-on");

    // reveals: opacity 0 / y 24 until the top passes 88% of the viewport (700ms, 80ms per sibling)
    const reveals = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!reduced) reveals.forEach((r) => { r.style.opacity = "0"; r.style.transform = "translateY(24px)"; });
    timers.push(window.setTimeout(() => reveals.forEach((r) => { r.style.opacity = "1"; r.style.transform = "none"; r.dataset.shown = "1"; }), 6000));
    const clines = Array.from(el.querySelectorAll<HTMLElement>("[data-cline]"));

    const header = el.querySelector("header") as HTMLElement;
    const slot = el.querySelector<HTMLElement>("[data-logo-slot]")!;
    const blocks = () => Array.from(main.querySelectorAll<HTMLElement>("[data-theme], [data-mode]"));
    const syncHeader = () => {
      const base = (el.getAttribute("data-theme") as Theme) || "light";
      const a = base === "dark" ? "light" : "dark";
      if (menuRef.current) { header.setAttribute("data-theme", a); header.style.setProperty("--menu-fill", "var(--surface-canvas)"); return; }
      const hb = header.getBoundingClientRect();
      const y = hb.top + hb.height / 2;
      let scope: string = base, fill = "var(--surface-canvas)";
      blocks().forEach((b) => {
        const r = b.getBoundingClientRect();
        if (r.top > y || r.bottom < y) return;
        const t = b.getAttribute("data-theme");
        if (t) { scope = t; fill = "var(--surface-canvas)"; return; }
        if (b.getAttribute("data-mode") === "blue") { scope = "light"; fill = "var(--tw-blue)"; }
      });
      header.setAttribute("data-theme", scope);
      header.style.setProperty("--menu-fill", fill);
    };

    const onScroll = () => {
      const vh = innerHeight, y = scrollY;
      const hide = !menuRef.current && y > 100;
      slot.classList.toggle("is-hidden", hide);
      reveals.forEach((r) => {
        if (r.dataset.shown) return;
        const b = r.getBoundingClientRect();
        if (b.top > vh * 0.88 || b.bottom < 0) return;
        r.dataset.shown = "1";
        const sibs = Array.from(r.parentElement?.children ?? []).filter((x) => x.hasAttribute("data-reveal"));
        r.style.transition = "opacity 700ms ease, transform 700ms cubic-bezier(0.16,1,0.3,1)";
        r.style.transitionDelay = `${Math.max(0, sibs.indexOf(r)) * 80}ms`;
        r.style.opacity = "1"; r.style.transform = "translateY(0)";
      });
      if (clines.length) {
        const on = reduced || clines[0].getBoundingClientRect().top < vh * 0.85;
        clines.forEach((c, i) => { c.style.transition = "transform 900ms cubic-bezier(0.16,1,0.3,1)"; c.style.transitionDelay = `${i * 110}ms`; c.style.transform = on ? "translateY(0)" : "translateY(105%)"; });
      }
      syncHeader();
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    (el as unknown as { __syncHeader: () => void }).__syncHeader = syncHeader;

    kills.push(contrastDotCursor(el));

    // integration wall
    const rows = Array.from(el.querySelectorAll<HTMLElement>("[data-marquee]"));
    kills.push(velocityMarquee(rows, { dim: true, reduced }));

    // section 05 diagram
    const conn = el.querySelector<HTMLElement>("[data-conn]")!;
    kills.push(nodeDiagram(conn, conn.querySelector("svg")!, {
      source: conn.querySelector('[data-node="source"]')!, hub: conn.querySelector('[data-node="hub"]')!,
      targets: [0, 1, 2, 3].map((i) => conn.querySelector(`[data-node="t${i}"]`)!),
      hues: ["var(--tw-blue)", "var(--tw-green)", "var(--tw-yellow)", "var(--tw-red)"], trunk: "var(--text-heading)", reduced,
    }));

    // the tube
    const sec = (n: string) => main.querySelector<HTMLElement>(`[data-screen="${n}"]`);
    const wp = (n: string) => main.querySelector<HTMLElement>(`[data-wp="${n}"]`);
    kills.push(scrollTube({
      root: el, main, svg: el.querySelector<SVGSVGElement>("[data-tube]")!, reduced,
      color: "var(--tw-blue)", endColor: "var(--tw-stone)", startHole: "var(--surface-canvas)", endHole: "var(--tw-blue)",
      plan: (g) => {
        const hero = sec("01"), cta = sec("09");
        if (!hero || !cta) return null;
        const mobile = g.W <= 640;
        const gutterLane = g.col(3), inOne = g.col(g.cols - 1), inTwo = g.col(g.cols - 2);
        const lanes = mobile
          ? [{ at: sec("02"), x: g.edgeR }, { at: sec("03"), x: g.edgeR }, { at: sec("04"), x: g.edgeR }, { at: sec("05"), x: g.edgeR },
             { anchor: wp("illo"), x: inTwo }, { at: sec("06"), x: g.edgeR }, { anchor: wp("reasons"), x: g.col(1) },
             { at: sec("07"), x: g.edgeR }, { anchor: wp("clients"), x: inOne }, { at: sec("08"), x: inOne }]
          : [{ at: sec("02"), x: gutterLane }, { at: sec("03"), x: gutterLane }, { at: sec("04"), x: g.edgeR }, { at: sec("05"), x: g.frac(0.8) },
             { at: sec("06"), x: g.frac(0.5) }, { at: sec("07"), x: gutterLane }, { at: sec("08"), x: g.frac(0.76) }];
        return {
          start: [mobile ? g.edgeR : g.frac(0.78), g.top(hero) + hero.offsetHeight * 0.22],
          lanes, end: { el: cta, x: mobile ? inOne : g.frac(0.76) },
        };
      },
    }));

    // menu field: hovering an item paints the right half in that item's colour and dims the others
    const field = el.querySelector<HTMLElement>("[data-menu-field]")!;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-menu-item]"));
    const btn = el.querySelector<HTMLElement>("[data-menu-toggle]")!;
    const onFill: Record<string, string> = { blue: "#262626", yellow: "#262626", green: "#FAFAF9", red: "#FAFAF9" };
    const painted = () => field.offsetWidth > 0;
    const enters = items.map((it) => {
      const f = () => {
        const k = it.dataset.field!;
        field.style.background = HUE[k];
        items.forEach((o) => (o.style.color = o === it ? "var(--text-heading)" : "var(--text-faint)"));
        if (menuRef.current && painted()) btn.style.color = onFill[k];
      };
      it.addEventListener("mouseenter", f);
      return () => it.removeEventListener("mouseenter", f);
    });
    const list = el.querySelector<HTMLElement>("[data-menu-list]")!;
    const leave = () => { field.style.background = ""; items.forEach((o) => (o.style.color = "")); btn.style.color = ""; };
    list.addEventListener("mouseleave", leave);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && menuRef.current) setMenu(false); };
    addEventListener("keydown", onKey);

    return () => {
      alive = false;
      kills.forEach((k) => k()); enters.forEach((k) => k());
      timers.forEach((t) => { clearInterval(t); clearTimeout(t); });
      removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); removeEventListener("keydown", onKey);
      list.removeEventListener("mouseleave", leave);
    };
  }, []);

  // menu open / close: sheet drops from above (900ms), items rise in from 260ms, 60ms apart
  useEffect(() => {
    menuRef.current = menu;
    const el = root.current!;
    document.body.style.overflow = menu ? "hidden" : "";
    const btn = el.querySelector<HTMLElement>("[data-menu-toggle]");
    if (btn && !menu) btn.style.color = "";
    (el as unknown as { __syncHeader?: () => void }).__syncHeader?.();
    if (menu) {
      el.querySelector<HTMLElement>("[data-logo-slot]")?.classList.remove("is-hidden");
      const t = setTimeout(() => el.querySelector<HTMLElement>("[data-menu-item]")?.focus(), 320);
      return () => clearTimeout(t);
    }
    if (scrollY > 100) el.querySelector<HTMLElement>("[data-logo-slot]")?.classList.add("is-hidden");
  }, [menu]);

  useEffect(() => () => { document.body.style.overflow = ""; }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("tidewire-theme", next); } catch {}
    setTheme(next);
  };
  useEffect(() => { (root.current as unknown as { __syncHeader?: () => void })?.__syncHeader?.(); }, [theme]);

  const copyMail = () => {
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 1600); };
    try { navigator.clipboard ? navigator.clipboard.writeText(CONTACT.email).then(done, done) : done(); } catch { done(); }
  };

  const wall = [...PLATFORMS, ...PLATFORMS];
  const wallB = [...PLATFORMS].reverse().concat([...PLATFORMS].reverse());

  return (
    <div ref={root} className={`tidewire${menu ? " is-menu" : ""}`} data-theme={theme}>
      <svg data-tube="" className="tw-tube" aria-hidden="true" />

      <header className="tw-header">
        <div data-wrap="" className="tw-header__in">
          <a data-logo-slot="" href="#top" onClick={stop} className="tw-header__logo" aria-label="Tidewire home"><Logo /></a>
          <button data-menu-toggle="" className="tw-burger" onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}>
            <span data-bar="1" /><span data-bar="2" />
          </button>
        </div>
      </header>

      <div className="tw-menu" data-theme={alt} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!menu}>
        <div className="tw-menu__cols">
          <nav data-menu-list="" className="tw-menu__list">
            {MENU.map((m, i) => (
              <a key={m.n} data-menu-item="" data-field={m.field} href="#" onClick={(e) => { stop(e); setMenu(false); }} className="tw-menu__item" style={{ transitionDelay: menu ? `${260 + i * 60}ms` : "0ms" }} tabIndex={menu ? 0 : -1}>
                <span className="tw-menu__num" style={{ color: `var(--accent-type-${m.field})` }}>{m.n}</span>
                <span className="tw-menu__label">{m.label}</span>
              </a>
            ))}
          </nav>
          <div data-menu-field="" className="tw-menu__field" />
        </div>
        <div data-wrap="" className="tw-menu__foot">
          <div><div className="tw-eyebrow">Email</div><a href={`mailto:${CONTACT.email}`} onClick={stop}>{CONTACT.email}</a></div>
          <div><div className="tw-eyebrow">Phone</div><a href="#" onClick={stop}>{CONTACT.phone}</a></div>
          <div><div className="tw-eyebrow">Office</div><p>{CONTACT.addr[0]}<br />{CONTACT.addr[1]}</p></div>
          <div className="tw-menu__theme">
            <button className="tw-round" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} tabIndex={menu ? 0 : -1}>
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
          </div>
        </div>
      </div>

      <main id="top">
        <section data-screen="01" className="tw-hero">
          <div data-wrap="">
            <div data-g="" className="tw-hero__eyebrow"><div className="tw-front" data-col="wide"><span className="tw-eyebrow">01 / hero</span></div></div>
            <div data-g="">
              <h1 className="tw-front tw-hero__title" data-col="wide">
                {HERO_LINES.map((l, i) => (
                  <span key={i} className="tw-mask"><span data-hline="" style={{ paddingBottom: i === 3 ? "0.12em" : "0.06em" }}><HeroLine {...l} /></span></span>
                ))}
              </h1>
            </div>
            <div data-g="" className="tw-front tw-hero__row">
              <div data-col="half"><a href="#" onClick={stop} className="tw-btn"><span>Talk to us</span><Icon name="arrow-right" size={24} /></a></div>
              <div data-col="half" className="tw-hero__cue"><a data-scroll-cue="" href="#wall" className="tw-cue"><Icon name="arrow-down" size={16} />Scroll</a></div>
            </div>
          </div>
        </section>

        <section id="wall" data-screen="02" className="tw-wall">
          <div data-wrap="" className="tw-wall__label"><span className="tw-eyebrow">02 / twelve integrations, live</span></div>
          <div className="tw-wall__rows">
            {[wall, wallB].map((row, r) => (
              <div key={r} className="tw-wall__clip">
                <div data-marquee={r} data-tube-under="" className="tw-wall__row">
                  {row.map((p, i) => (
                    <div key={i} data-cell="" className="tw-cell">
                      <Wordmark name={p.name} style={p.style} glyph={p.glyph} />
                      <span data-cap="" className="tw-eyebrow tw-cell__cap">{p.name} · {p.sector}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section data-screen="03" className="tw-who">
          <div data-wrap="">
            <div data-g="" className="tw-who__g">
              <div data-col="rail"><span className="tw-eyebrow">03 / who we are</span></div>
              <div data-col="main" className="tw-who__main">
                {WHO.map((p, i) => (
                  <p key={i} data-reveal="" className="tw-lead">
                    {p.map((s, j) => (s.mark ? <span key={j} className="tw-mark">{s.t}</span> : <span key={j}>{s.t}</span>))}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section data-screen="04" data-manifesto="" data-theme={alt} className="tw-problem">
          <div data-wrap="" className="tw-front">
            <div data-g="" className="tw-problem__eb"><div data-col="wide"><span className="tw-eyebrow">04 / the problem</span></div></div>
            <h2 className="tw-problem__title">{PROBLEM.lines.map((l, i) => <span key={i}>{l}{i < 2 && <br />}</span>)}</h2>
            <div data-g="" className="tw-problem__fine">
              <div data-col="fine">
                <span className="tw-dash" aria-hidden="true" />
                {PROBLEM.fine.map((f, i) => <p key={i}>{f}</p>)}
              </div>
            </div>
          </div>
        </section>

        <section data-screen="05" className="tw-impact">
          <div data-wrap="">
            <div data-g="" className="tw-impact__eb"><div data-col="wide"><span className="tw-eyebrow">05 / what we change</span></div></div>
            <div data-g="" className="tw-impact__g">
              <div data-col="half" className="tw-impact__copy">
                <h2 data-reveal="" className="tw-impact__title">{IMPACT.title}</h2>
                {IMPACT.copy.map((c, i) => <p key={i} data-reveal="" className="tw-body">{c}</p>)}
              </div>
              <div data-conn="" data-wp="illo" data-tube-under="" data-col="half" className="tw-conn">
                <svg className="tw-conn__svg" aria-hidden="true" />
                <div className="tw-conn__grid">
                  <div className="tw-node-wrap">
                    <div data-node="source" className="tw-node tw-node--ink"><Icon name="monitor" size={26} /></div>
                    <span className="tw-node__label">Your product</span>
                  </div>
                  <div aria-hidden="true" />
                  <div data-node="hub" className="tw-node tw-node--ink tw-node--hub"><Mark size={34} ink="var(--text-heading)" /></div>
                  <div aria-hidden="true" />
                  <div className="tw-conn__targets">
                    {IMPACT.nodes.map((n, i) => (
                      <div key={n.label} className="tw-node-wrap">
                        <div data-node={`t${i}`} className="tw-node" style={{ borderColor: HUE[n.hue], color: "var(--text-heading)" }}>
                          <Icon name={n.icon as "truck"} size={24} />
                        </div>
                        <span className="tw-node__label tw-node__label--t">{n.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div data-g="" className="tw-cards">
              {IMPACT.cards.map((c) => (
                <div key={c.n} data-col="third" data-reveal="" data-tube-under="" className={`tw-card tw-hover--${c.hover}`}>
                  <span className="tw-card__num">{c.n}</span>
                  <div>
                    <h3>{c.title[0]}<br />{c.title[1]}</h3>
                    <p>{c.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-screen="06" className="tw-why">
          <div data-wrap="">
            <div data-wp="reasons" data-g="" className="tw-why__eb"><div data-col="wide"><span className="tw-eyebrow">06 / why teams call us</span></div></div>
            <div data-reasons="" className="tw-reasons">
              {REASONS.map((r, i) => (
                <div key={i} data-tube-under="" className={`tw-reason tw-reason--${r.tone}`}>
                  <div className="tw-reason__in">
                    <span className="tw-reason__k">Reason {i + 1}</span>
                    <h3>{r.title}</h3>
                    <p>{r.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-screen="07" className="tw-with">
          <div data-wrap="">
            <div data-g="" className="tw-front tw-who__g">
              <div data-col="rail"><span className="tw-eyebrow">07 / who we work with</span></div>
              <p data-col="main" data-reveal="" className="tw-lead tw-lead--loose">
                We mostly work with <span className="tw-mark">seed through growth stage</span> logistics software companies. We own the integration layer so your product and engineering teams stay on the product.
              </p>
            </div>
            <div data-wp="clients" data-clients="" data-g="" className="tw-clients">
              {CLIENTS.map((c) => (
                <div key={c.name} data-col="quarter" data-reveal="" data-tube-under="" className="tw-client">
                  <Wordmark name={c.name} style={c.style} size={24} />
                  <span className="tw-eyebrow">{c.sector} · sample</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-screen="08" data-theme={alt} className="tw-proof">
          <div data-wrap="">
            <div data-g="" className="tw-proof__head">
              <div data-col="half">
                <span className="tw-eyebrow">08 / proof</span>
                <h2 data-reveal="">What our customers<br />are saying</h2>
              </div>
            </div>
            <div className="tw-quotes">
              {QUOTES.map((q, i) => (
                <div key={i} data-tube-under="" className={`tw-quote tw-hover--${q.hover}`}>
                  <blockquote>{q.q}</blockquote>
                  <div className="tw-quote__by">
                    {q.logo !== undefined && <Wordmark name={CLIENTS[q.logo].name} style={CLIENTS[q.logo].style} size={22} />}
                    <span>{q.who}</span>
                    <span>{q.org} · sample quote</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-screen="09" data-mode="blue" className="tw-cta">
          <div data-wrap="">
            <span className="tw-eyebrow tw-eyebrow--ink">09 / talk to us</span>
            <h2>{CTA.map((c, i) => <span key={i} className="tw-mask"><span data-cline="" style={{ paddingBottom: i ? "0.16em" : "0.06em" }}>{c}</span></span>)}</h2>
            <div className="tw-cta__row">
              <a href="#" onClick={stop} className="tw-btn"><span>Talk to us</span><Icon name="arrow-right" size={24} /></a>
              <a href={`mailto:${CONTACT.email}`} onClick={stop} className="tw-uline">{CONTACT.email}</a>
              <a href="#" onClick={stop} className="tw-uline">{CONTACT.phone}</a>
            </div>
          </div>
        </section>
      </main>

      <footer data-theme={alt} className="tw-footer">
        <div data-wrap="">
          <div data-g="" className="tw-footer__g">
            <div data-col="brand"><Logo /><p>We build, run and repair integrations for freight software.</p></div>
            <div data-col="foot" className="tw-footer__col">
              <span className="tw-eyebrow">Navigation</span>
              {MENU.map((m) => <a key={m.n} href="#" onClick={stop}>{m.label}</a>)}
            </div>
            <div data-col="foot" className="tw-footer__col">
              <span className="tw-eyebrow">Company</span>
              <a href="#" onClick={stop}>Terms of service</a><a href="#" onClick={stop}>Privacy policy</a><a href="#" onClick={stop}>Brand hub</a>
              <span className="tw-mono">ISO-27001 (sample)</span>
            </div>
            <div data-col="foot" className="tw-footer__col">
              <span className="tw-eyebrow">Contact</span>
              <button className="tw-copy" onClick={copyMail}><span>{copied ? "Copied" : CONTACT.email}</span><Icon name="copy" size={15} color="var(--tw-blue)" /></button>
              <a href="#" onClick={stop}>{CONTACT.phone}</a>
              <p>{CONTACT.addr[0]}<br />{CONTACT.addr[1]}</p>
            </div>
          </div>
          <div className="tw-footer__bar">
            <div className="tw-footer__legal">
              <span>Copyright 2026 Tidewire (fictional brand)</span>
              <span>Design replica of indisea.com for the Motion Library. Platforms, clients, quotes and contact details are invented samples.</span>
            </div>
            <button className="tw-top" onClick={() => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>Back to top<Icon name="arrow-up" size={14} /></button>
          </div>
        </div>
      </footer>
    </div>
  );
}
