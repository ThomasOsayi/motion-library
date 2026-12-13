"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { zoomWall } from "@/lib/patterns/zoom-wall";
import { BRAND, NAV, PROJECTS, PAGES, PROJECTS_STATEMENT, INTRO_COPY, SECTIONS, QUOTE, FOOTNOTE, type NavId } from "./content";

type View = { kind: "wall" } | { kind: "projects" } | { kind: "page"; id: Exclude<NavId, "Projects"> } | { kind: "project"; i: number };

// 9 columns x 4 rows: every project once, then the first eight again so the repeat period is wider than a laptop screen
const WALL = [...PROJECTS, ...PROJECTS.slice(0, 8)];

const Close = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1 1 11" strokeWidth="1.4" strokeLinecap="round" /></svg>
);
const Lens = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="9.5" cy="6.5" r="5" fill="none" strokeWidth="1.4" /><path d="M5.8 10.2 1 15" strokeWidth="1.4" strokeLinecap="round" /></svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wallApi = useRef<ReturnType<typeof zoomWall> | null>(null);
  const [view, setView] = useState<View>({ kind: "wall" });
  const [menu, setMenu] = useState(false);
  const [cookie, setCookie] = useState(true);
  const [tab, setTab] = useState(0);
  const [slide, setSlide] = useState(0);
  const [filter, setFilter] = useState<string>("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  /* the wall */
  useEffect(() => {
    const S = stage.current!;
    const tiles = [...S.querySelectorAll<HTMLElement>("[data-tile]")];
    const api = zoomWall(S, tiles, {
      cols: 9, rows: 4, w: 150, h: 188, gx: 62, gy: 52, zoom: 2.1, min: 0.95, max: 3.4,
      intro: { from: 0.85 },
      onOpen: (i, rect) => openFromWall(i % PROJECTS.length, rect),
    });
    wallApi.current = api;
    S.focus({ preventScroll: true });
    return () => api.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* pause the wall whenever something covers it */
  useEffect(() => {
    wallApi.current?.pause(view.kind !== "wall" || menu);
    setTab(0); setSlide(0);
    if (overlay.current) overlay.current.scrollTop = 0;
  }, [view, menu]);

  /* close ring follows the project's scroll progress; Escape closes */
  useEffect(() => {
    const O = overlay.current;
    const onScroll = () => {
      if (!O || !ring.current) return;
      const p = O.scrollTop / Math.max(1, O.scrollHeight - O.clientHeight);
      ring.current.style.strokeDashoffset = String(119.4 * (1 - p));
    };
    O?.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { if (menu) setMenu(false); else if (view.kind !== "wall") close(); } };
    addEventListener("keydown", onKey);
    onScroll();
    return () => { O?.removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, menu]);

  /* wall tile -> full-bleed project: the others fade, the picked one grows to cover the screen */
  const openFromWall = (i: number, rect: DOMRect) => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (RM) { setView({ kind: "project", i }); return; }
    R.dataset.leaving = "true";
    const fly = document.createElement("div");
    fly.className = "lw-fly";
    fly.style.cssText = `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`;
    fly.innerHTML = `<img src="${PROJECTS[i].img}" alt="">`;
    R.appendChild(fly);
    gsap.to(fly, {
      left: 0, top: 0, width: innerWidth, height: innerHeight, duration: 1.1, ease: "expo.inOut", delay: 0.25,
      onComplete: () => {
        setView({ kind: "project", i });
        requestAnimationFrame(() => requestAnimationFrame(() => { fly.remove(); delete R.dataset.leaving; }));
      },
    });
  };
  const close = () => { setView({ kind: "wall" }); setMenu(false); };
  const go = (id: NavId) => { setMenu(false); setView(id === "Projects" ? { kind: "projects" } : { kind: "page", id }); };

  const types = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.type)))];
  const list = PROJECTS.filter((p) => (filter === "All" || p.type === filter) && (!query || (p.name + p.place).toLowerCase().includes(query.toLowerCase())));
  const p = view.kind === "project" ? PROJECTS[view.i] : null;
  const next = p ? PROJECTS[(p.id + 1) % PROJECTS.length] : null;
  const activeNav: NavId | null = view.kind === "projects" || view.kind === "project" ? "Projects" : view.kind === "page" ? view.id : null;

  return (
    <div className="lw" ref={root} data-view={view.kind} data-menu={menu}>
      {/* ---------- wall ---------- */}
      <div className="lw-wall">
        <p className="lw-word" aria-hidden="true">{BRAND}</p>
        <div className="lw-stage" ref={stage} tabIndex={0} aria-label="Project wall: drag to move, scroll or pinch to zoom, arrow keys pan, plus and minus zoom">
          {WALL.map((t, i) => (
            <button className="lw-tile" key={i} data-tile={i} tabIndex={-1} aria-label={`${t.name}, ${t.place}`}>
              <img src={t.thumb} alt="" draggable={false} />
            </button>
          ))}
        </div>
        <h1 className="lw-sr">{BRAND}, architecture practice (sample)</h1>
        <ul className="lw-sr">
          {PROJECTS.map((t) => <li key={t.id}><button onClick={() => setView({ kind: "project", i: t.id })}>Open {t.name}</button></li>)}
        </ul>
      </div>

      {/* ---------- header ---------- */}
      <header className="lw-head">
        <button className="lw-logo" onClick={close} aria-label={`${BRAND} home`}>{BRAND}</button>
        <nav className="lw-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n}><button className={activeNav === n ? "is-on" : ""} onClick={() => go(n)}><span>{n}</span></button></li>
            ))}
          </ul>
        </nav>
        <button className="lw-burger" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu"><i /><i /></button>
      </header>

      {/* ---------- phone menu ---------- */}
      <div className="lw-menu" aria-hidden={!menu}>
        <ul>
          {NAV.map((n, i) => <li key={n} style={{ transitionDelay: `${menu ? 0.1 + i * 0.05 : 0}s` }}><button tabIndex={menu ? 0 : -1} onClick={() => go(n)}>{n}</button></li>)}
        </ul>
      </div>

      {/* ---------- overlays ---------- */}
      <div className={`lw-over${view.kind !== "wall" ? " is-open" : ""}${p ? " is-project" : ""}`} ref={overlay} aria-hidden={view.kind === "wall"}>
        {view.kind === "projects" && (
          <div className="lw-page">
            <h1 className="lw-label">Projects</h1>
            <p className="lw-statement">{PROJECTS_STATEMENT}</p>
            <div className="lw-bar">
              <div className="lw-filter">
                <button onClick={() => setFilterOpen(!filterOpen)} aria-expanded={filterOpen}>Filter{filter !== "All" ? `: ${filter}` : ""}</button>
                {filterOpen && (
                  <ul>
                    {types.map((t) => <li key={t}><button className={filter === t ? "is-on" : ""} onClick={() => { setFilter(t); setFilterOpen(false); }}>{t}</button></li>)}
                  </ul>
                )}
              </div>
              <div className={`lw-search${searchOpen ? " is-open" : ""}`}>
                <button onClick={() => setSearchOpen(!searchOpen)} aria-expanded={searchOpen}><Lens /> Search</button>
                <input aria-label="Find a project" placeholder="Find a project" value={query} onChange={(e) => setQuery(e.target.value)} tabIndex={searchOpen ? 0 : -1} />
              </div>
            </div>
            <ul className="lw-grid">
              {list.map((t) => (
                <li key={t.id}>
                  <button onClick={() => setView({ kind: "project", i: t.id })}>
                    <span className="lw-grid__img"><img src={t.thumb} alt="" loading="lazy" /></span>
                    <h2>{t.name}</h2>
                  </button>
                </li>
              ))}
              {!list.length && <li className="lw-none">No projects match.</li>}
            </ul>
            <p className="lw-fn">{FOOTNOTE}</p>
          </div>
        )}

        {view.kind === "page" && (
          <div className="lw-page">
            <h1 className="lw-label">{PAGES[view.id].label}</h1>
            <p className="lw-statement">{PAGES[view.id].statement}</p>
            <div className="lw-cols">{PAGES[view.id].cols.map((c) => <p key={c}>{c}</p>)}</div>
            <ul className="lw-grid lw-grid--mini">
              {PROJECTS.slice(4, 9).map((t) => (
                <li key={t.id}><button onClick={() => setView({ kind: "project", i: t.id })}><span className="lw-grid__img"><img src={t.thumb} alt="" loading="lazy" /></span><h2>{t.name}</h2></button></li>
              ))}
            </ul>
            <p className="lw-fn">{FOOTNOTE}</p>
          </div>
        )}

        {p && next && (
          <article className="lw-proj" key={p.id}>
            <section className="lw-hero">
              <img src={p.img} alt="" />
              <div className="lw-hero__text">
                <h1 className="lw-hero__name">{p.name}</h1>
                <h2 className="lw-hero__title">{p.title}</h2>
              </div>
            </section>
            <section className="lw-intro">
              {INTRO_COPY(p).map((c) => <p key={c.slice(0, 16)}>{c}</p>)}
            </section>
            <section className="lw-info">
              <div className="lw-tabs" role="tablist">
                {["Key info", "Team", "Collaborators"].map((t, i) => (
                  <button key={t} role="tab" aria-selected={tab === i} className={tab === i ? "is-on" : ""} onClick={() => setTab(i)}>{t}</button>
                ))}
              </div>
              {tab === 0 && (
                <dl className="lw-dl">
                  {[["Time span", p.years], ["Size", p.size], ["Status", p.status], ["Location", p.place], ["Type", p.type], ["Client", p.client], ["Partner in charge", p.partner]].map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
              )}
              {tab === 1 && <dl className="lw-dl"><div><dt>Partner in charge</dt><dd>{p.partner}</dd></div><div><dt>Project team</dt><dd>{p.team.map((n) => <span key={n}>{n}</span>)}</dd></div></dl>}
              {tab === 2 && <dl className="lw-dl"><div><dt>Structure</dt><dd>Northline Engineers</dd></div><div><dt>Landscape</dt><dd>Field and Fern</dd></div><div><dt>Contractor</dt><dd>Bouwgroep Oost</dd></div></dl>}
              <p className="lw-note">All names on this page are sample content.</p>
            </section>
            <section className="lw-pair">
              <figure className="lw-pair__big"><img src={p.more[0]} alt="" loading="lazy" /><figcaption>Morning light on the main facade</figcaption></figure>
            </section>
            {SECTIONS(p).map((s, i) => (
              <section className="lw-story" key={s.h}>
                <figure className="lw-story__img"><img src={i ? p.img : p.more[1]} alt="" loading="lazy" /></figure>
                <div className="lw-story__text">
                  <h2>{s.h}</h2>
                  <p>{s.body}</p>
                </div>
              </section>
            ))}
            <section className="lw-quote">
              <blockquote><p>{QUOTE(p).text}</p><cite>{QUOTE(p).by}</cite></blockquote>
            </section>
            <section className="lw-gal">
              <div className="lw-gal__head">
                <h2>From sketch to site</h2>
                <div className="lw-gal__ctrl">
                  <button onClick={() => setSlide((slide + 2) % 3)} aria-label="Previous image">←</button>
                  <span>{slide + 1} <em>of 3</em></span>
                  <button onClick={() => setSlide((slide + 1) % 3)} aria-label="Next image">→</button>
                </div>
              </div>
              <div className="lw-gal__track" style={{ transform: `translateX(${-slide * 72}%)` }}>
                {[p.more[1], p.img, p.more[0]].map((s, i) => <figure key={i} className={slide === i ? "is-on" : ""}><img src={s} alt="" loading="lazy" /></figure>)}
              </div>
            </section>
            <button className="lw-next" onClick={() => setView({ kind: "project", i: next.id })}>
              <span className="lw-label">Next project</span>
              <span className="lw-next__name">{next.name}</span>
              <span className="lw-next__img"><img src={next.thumb} alt="" loading="lazy" /></span>
            </button>
            <p className="lw-fn">{FOOTNOTE}</p>
          </article>
        )}
      </div>

      {p && (
        <button className="lw-close" onClick={close} aria-label="Close project">
          <svg className="lw-close__ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" /><circle ref={ring} className="lw-close__prog" cx="20" cy="20" r="19" /></svg>
          <Close />
        </button>
      )}

      {cookie && (
        <div className="lw-cookie" role="region" aria-label="Cookie notice">
          <strong>Cookie consent</strong>
          <p>Sample banner: this replica sets no cookies.</p>
          <div>
            <button onClick={() => setCookie(false)}>Decline</button>
            <button onClick={() => setCookie(false)}>Allow</button>
          </div>
        </div>
      )}
      <p className="lw-wallnote" aria-hidden={view.kind !== "wall"}>Sample projects · design replica</p>
    </div>
  );
}
