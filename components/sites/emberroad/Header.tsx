"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ABOUT, DESTS, INSPIRATION, InspNode, img, SEARCH_SUGGEST, TRIP_TYPES, NEWS, ITIN, STAYS } from "./content";
import { ArrowL, ArrowR, Burger, Close, Heart, Pin, Ring, Search, Sparkle } from "./icons";

/** Round icon with the dashed ring (the reference's .btn__icon). */
export const Ico = ({ left = false }: { left?: boolean }) => (
  <span className="er-ico" aria-hidden="true"><span className="er-ico__ring"><Ring /></span>{left ? <ArrowL /> : <ArrowR />}</span>
);

export const Logo = () => <span className="er-logo">EMBER ROAD</span>;

type DD = "dest" | "about" | "insp" | null;

export default function Header({ onPlan }: { onPlan: () => void }) {
  const head = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [dd, setDd] = useState<DD>(null);
  const [bgH, setBgH] = useState(0);
  const [country, setCountry] = useState(0);
  const [insp1, setInsp1] = useState<number | null>(null);
  const [insp2, setInsp2] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [path, setPath] = useState<number[]>([]);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const block = useRef(false);
  const tmr = useRef(0);
  const panels = useRef<Record<string, HTMLDivElement | null>>({});

  /* white bar after 100px (rAF-throttled plain scroll listener); scrolling closes dropdowns and blocks hover 250ms */
  useEffect(() => {
    let raf = 0;
    const tick = () => { raf = 0; setScrolled(scrollY > 100); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onWheel = () => {
      block.current = true; setDd(null);
      clearTimeout(tmr.current);
      tmr.current = window.setTimeout(() => (block.current = false), 250);
    };
    tick();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("scroll", onWheel, { passive: true });
    addEventListener("wheel", onWheel, { passive: true });
    addEventListener("touchmove", onWheel, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll); removeEventListener("scroll", onWheel);
      removeEventListener("wheel", onWheel); removeEventListener("touchmove", onWheel);
      cancelAnimationFrame(raf); clearTimeout(tmr.current);
    };
  }, []);

  const open = (k: Exclude<DD, null>) => {
    if (block.current) return;
    const el = panels.current[k];
    const hh = head.current?.querySelector<HTMLElement>(".er-head__bar")?.offsetHeight ?? 0;
    setBgH((el?.scrollHeight ?? 0) + hh);
    setDd(k);
  };
  const close = () => { setDd(null); setCountry(0); setInsp1(null); setInsp2(null); };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { close(); setMenu(false); setSearch(false); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    const lock = menu || search;
    const lenis = (document.querySelector(".emberroad") as HTMLElement & { lenis?: { stop(): void; start(): void } })?.lenis;
    if (lock) lenis?.stop(); else lenis?.start();
    document.documentElement.style.overflow = lock ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menu, search]);

  /* mobile drill-down tree */
  type MNode = { label: string; img?: string; badge?: string; kids?: MNode[] };
  const tree: MNode[] = useMemo(() => {
    const ins = (n: InspNode): MNode => ({ label: n.label, kids: n.kids?.length ? [{ label: `${n.label} overview` }, ...n.kids.map(ins)] : undefined });
    return [
      { label: "Destinations", kids: [{ label: "All destinations", img: "bg6" }, ...DESTS.filter((d) => d.imgs.length || d.soon).map((d) => ({ label: d.name, img: d.feature, badge: d.soon ? "Coming soon" : undefined }))] },
      { label: "About Us", kids: ABOUT.flat().map((l) => ({ label: l })) },
      { label: "Inspiration", kids: [...INSPIRATION.map(ins), { label: "View all inspiration" }] },
      { label: "Trip Finder" },
      { label: "Journal" },
    ];
  }, []);
  const levels: MNode[][] = [tree];
  let titles: string[] = [];
  path.forEach((i) => { const cur = levels[levels.length - 1][i]; if (cur?.kids) { levels.push(cur.kids); titles = [...titles, cur.label]; } });

  /* local sample search */
  const index = useMemo(() => [
    ...DESTS.map((d) => ({ t: d.name, k: "Destination", d: d.soon ? "Coming soon" : "Sample destination overview" })),
    ...TRIP_TYPES.map((x) => ({ t: x.title, k: "Trip type", d: "Holiday type" })),
    ...ITIN.cards.map((c) => ({ t: c.title, k: "Itinerary", d: `${c.where}, ${c.nights} nights (sample)` })),
    ...STAYS.map((s) => ({ t: s.name, k: "Stay", d: s.where })),
    ...[NEWS.featured, ...NEWS.items].map((n) => ({ t: n.title, k: "Journal", d: n.tags.join(", ") })),
  ], []);
  const results = q.trim() ? index.filter((r) => (r.t + " " + r.d).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 12) : [];

  const cls = ["er-head", !scrolled ? "is-inverted" : "is-scrolled", dd ? "is-dd" : ""].join(" ");

  return (
    <>
      <header ref={head} className={cls} onMouseLeave={close}>
        <div className="er-head__bg" style={{ height: dd ? bgH : 0 }} />
        <div className="er-head__bar">
          <div className="er-head__side er-head__left">
            <button className="er-head__burger" aria-label="Open menu" onClick={() => { setMenu(true); setPath([]); }}><Burger /></button>
            <ul className="er-head__nav">
              <li className={`er-dd${dd === "dest" ? " is-active" : ""}`}>
                <a href="#destinations" onMouseMove={() => dd !== "dest" && open("dest")} onFocus={() => open("dest")}>Destinations</a>
                <div className="er-dd__panel" ref={(e) => { panels.current.dest = e; }}>
                  <nav className="er-mega">
                    <ul className="er-mega__countries">
                      {DESTS.filter((d) => d.links.length).map((d, i) => (
                        <li key={d.id} className={`er-mega__country${country === i ? " is-active" : ""}`} onMouseEnter={() => innerWidth >= 1200 && setCountry(i)} onFocus={() => setCountry(i)}>
                          <a href="#destinations" className="er-mega__clink">
                            <span>{d.name}</span>
                            {d.soon && <span className="er-badge">Coming soon</span>}
                            <Ico />
                          </a>
                          <div className="er-mega__details">
                            <ul className="er-mega__links">{d.links.map((l) => <li key={l}><a href="#destinations">{l}</a></li>)}</ul>
                            <div className="er-mega__fwrap">
                              <a className="er-mega__feature" href="#destinations">
                                <img src={img(d.feature)} alt={`${d.name}, sample destination preview`} loading="lazy" />
                                <span className="er-mega__fcontent">
                                  <span className="er-mega__eyebrow">Step inside</span>
                                  <span className="er-mega__ftitle">{d.name}</span>
                                  <span className="er-mega__ficon"><ArrowR /></span>
                                </span>
                              </a>
                            </div>
                          </div>
                        </li>
                      ))}
                      <li className="er-mega__all" onMouseEnter={() => setCountry(-1)}>
                        <a href="#destinations" className="er-bare"><Pin /><span className="er-bare__l">View all destinations</span></a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </li>
              <li className={`er-dd${dd === "about" ? " is-active" : ""}`}>
                <a href="#intro" onMouseEnter={() => open("about")} onFocus={() => open("about")}>About Us</a>
                <div className="er-dd__panel" ref={(e) => { panels.current.about = e; }}>
                  <nav className="er-imega er-imega--about">
                    {ABOUT.map((col, i) => (
                      <div className="er-imega__level" key={i}>
                        <ul className="er-imega__links">{col.map((l) => <li key={l}><a href="#intro"><span>{l}</span><Ico /></a></li>)}</ul>
                      </div>
                    ))}
                  </nav>
                </div>
              </li>
              <li className={`er-dd${dd === "insp" ? " is-active" : ""}`}>
                <a href="#ideas" onMouseEnter={() => open("insp")} onFocus={() => open("insp")}>Inspiration</a>
                <div className="er-dd__panel" ref={(e) => { panels.current.insp = e; }}>
                  <nav className="er-imega" onMouseLeave={() => { setInsp1(null); setInsp2(null); }}>
                    <div className="er-imega__level">
                      <ul className="er-imega__list">
                        {INSPIRATION.map((n, i) => (
                          <li key={n.label} className={insp1 === i ? "is-active" : ""}>
                            <a href="#ideas" className="er-imega__trigger" onMouseEnter={() => { if (innerWidth >= 1200) { setInsp1(i); setInsp2(null); } }} onFocus={() => { setInsp1(i); setInsp2(null); }}>
                              <span>{n.label}</span><Ico />
                            </a>
                          </li>
                        ))}
                      </ul>
                      <a href="#ideas" className="er-bare er-imega__all"><Sparkle /><span className="er-bare__l">View all inspiration</span></a>
                    </div>
                    <div className="er-imega__level">
                      {insp1 !== null && (
                        <ul className="er-imega__list er-imega__list--2" key={insp1}>
                          {INSPIRATION[insp1].kids?.map((n, j) => (
                            <li key={n.label} className={insp2 === j ? "is-active" : ""}>
                              <a href="#ideas" className="er-imega__trigger" onMouseEnter={() => setInsp2(n.kids ? j : null)} onFocus={() => setInsp2(n.kids ? j : null)}>
                                <span>{n.label}</span>{n.kids && <Ico />}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="er-imega__level">
                      {insp1 !== null && insp2 !== null && INSPIRATION[insp1].kids?.[insp2]?.kids && (
                        <ul className="er-imega__links er-imega__list--3" key={`${insp1}-${insp2}`}>
                          {INSPIRATION[insp1].kids![insp2].kids!.map((n) => <li key={n.label}><a href="#ideas"><span>{n.label}</span><Ico /></a></li>)}
                        </ul>
                      )}
                    </div>
                  </nav>
                </div>
              </li>
              <li><a href="#itineraries" onMouseEnter={close}>Trip Finder</a></li>
              <li><a href="#journal" onMouseEnter={close}>Journal</a></li>
            </ul>
          </div>
          <a className="er-head__logo" href="#top" aria-label="Ember Road home" onMouseEnter={close}><Logo /></a>
          <div className="er-head__side er-head__right" onMouseEnter={close}>
            <a href="#plan" className="er-btn er-btn--fill er-head__plan" onClick={(e) => { e.preventDefault(); onPlan(); }}><span className="er-btn__label">Plan Your Trip</span></a>
            <div className="er-head__actions">
              <a href="#plan" aria-label="Saved trips" onClick={(e) => e.preventDefault()}><Heart /></a>
              <button aria-label="Search" onClick={() => { setSearch(true); setMenu(false); }}><Search /></button>
            </div>
          </div>
        </div>
      </header>
      <div className={`er-head__backdrop${dd ? " is-on" : ""}`} onMouseEnter={close} />

      {/* mobile slide-in menu with drill-down levels */}
      <div className={`er-menu${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <div className="er-menu__head">
          <div className="er-menu__l"><button aria-label="Close menu" onClick={() => setMenu(false)}><Close /></button></div>
          <a href="#top" className="er-menu__logo" onClick={() => setMenu(false)}><Logo /></a>
          <div className="er-menu__r">
            <a href="#plan" aria-label="Saved trips" onClick={(e) => e.preventDefault()}><Heart /></a>
            <button aria-label="Search" onClick={() => { setMenu(false); setSearch(true); }}><Search /></button>
          </div>
        </div>
        <nav className="er-menu__nav">
          {levels.map((lv, d) => (
            <ul key={d + (titles[d - 1] ?? "")} className={`er-menu__ul${d === levels.length - 1 ? " is-active" : " is-past"}`} style={{ zIndex: d + 1 }}>
              {d > 0 && (
                <li className="er-menu__title">
                  <button onClick={() => setPath((p) => p.slice(0, -1))} aria-label="Back to previous menu"><Ico left /></button>
                  <span>{titles[d - 1]}</span>
                </li>
              )}
              {lv.map((n, i) => (
                <li key={n.label}>
                  <a href="#top" className="er-menu__link" onClick={(e) => { if (n.kids) { e.preventDefault(); setPath((p) => [...p.slice(0, d), i]); } else setMenu(false); }}>
                    {n.img && <span className="er-menu__img"><img src={img(n.img)} alt="" loading="lazy" /></span>}
                    <span className="er-menu__label">{n.label}{n.badge && <span className="er-badge">{n.badge}</span>}</span>
                    {n.kids && <Ico />}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </nav>
        <div className="er-menu__foot">
          <a href="#plan" className="er-btn er-btn--fill" onClick={(e) => { e.preventDefault(); setMenu(false); onPlan(); }}><span className="er-btn__label">Plan Your Trip</span><Ico /></a>
        </div>
      </div>
      <button className={`er-menu__backdrop${menu ? " is-on" : ""}`} aria-label="Close menu" tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)} />

      {/* search overlay (local sample index) */}
      <div className={`er-search${search ? " is-open" : ""}`} aria-hidden={!search} inert={!search} role="dialog" aria-label="Search Ember Road">
        <div className="er-search__head">
          <span />
          <Logo />
          <button aria-label="Close search" onClick={() => setSearch(false)}><Close /></button>
        </div>
        <div className="er-search__main">
          <h2 className="er-search__h">What are you looking for?</h2>
          <form className="er-search__form" onSubmit={(e) => e.preventDefault()}>
            <Search />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search destinations, stays or ideas" aria-label="Search Ember Road" autoFocus={search} />
            <button type="submit" className="er-search__go">Search <ArrowR /></button>
          </form>
          <p className="er-search__status">{q.trim() ? (results.length ? `${results.length} result${results.length === 1 ? "" : "s"} found` : `No results for "${q.trim()}". Try a destination, a stay or a different word.`) : "Search across the sample pages of this replica."}</p>
          {!q.trim() && (
            <div className="er-search__sugg">
              <p>Explore a destination</p>
              <div>{SEARCH_SUGGEST.map((s) => <button key={s} onClick={() => setQ(s)}>{s} <ArrowR /></button>)}</div>
            </div>
          )}
          <ul className="er-search__results">
            {results.map((r) => (
              <li key={r.k + r.t}><a href="#top" onClick={() => setSearch(false)}><span className="er-search__k">{r.k}</span><span><b>{r.t}</b><small>{r.d}</small></span><ArrowR /></a></li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
