"use client";

import { useEffect, useRef, useState } from "react";
import { CTAS, MENU } from "./content";
import { Icon, Logo } from "./bits";

/* Floating frosted pill. Desktop: hover-intent dropdowns (list on the left, detail on the right).
   Below 1024px: logo + burger, and a frosted drawer from the right with sliding sub-menus. */
export default function Nav() {
  const [open, setOpen] = useState(-1); // which dropdown
  const [entry, setEntry] = useState(0); // highlighted row in the open dropdown
  const [drawer, setDrawer] = useState(false);
  const [sub, setSub] = useState(-1); // drawer sub-menu
  const timer = useRef(0);
  const root = useRef<HTMLElement>(null);

  const show = (i: number) => { clearTimeout(timer.current); if (i !== open) setEntry(0); setOpen(i); };
  const hide = () => { clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(-1), 180); };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(-1); setDrawer(false); } };
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); clearTimeout(timer.current); };
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("dl-lock", drawer); if (!drawer) setSub(-1); }, [drawer]);
  useEffect(() => () => document.documentElement.classList.remove("dl-lock"), []);

  const g = open >= 0 ? MENU[open] : null;
  const e = g?.entries[entry];

  return (
    <header className={`hdr${open >= 0 ? " is-open" : ""}`} ref={root} onMouseLeave={hide}>
      <div className="hdr-in">
        <a href="#top" className="hdr-logo" aria-label="Dockline home"><Logo /></a>
        <nav className="hdr-nav" aria-label="Main">
          <ul>
            {MENU.map((m, i) => (
              <li key={m.label}>
                <button type="button" className={`hdr-trig${open === i ? " is-on" : ""}`} aria-expanded={open === i}
                  onMouseEnter={() => show(i)} onFocus={() => show(i)} onClick={() => (open === i ? setOpen(-1) : show(i))}>
                  {m.label}<Icon n="chev" />
                </button>
              </li>
            ))}
            <li><a href="#why" className="hdr-trig" onMouseEnter={hide}>Company</a></li>
          </ul>
        </nav>
        <div className="hdr-cta" onMouseEnter={hide}>
          {CTAS.map((c) => (
            <a key={c.kind} href={c.href} className={`cta cta--${c.kind}`}>
              <span className="ul">{c.words.map((w) => <span key={w}>{w}</span>)}</span>
            </a>
          ))}
        </div>
        <button type="button" className="burger" aria-label="Toggle menu" aria-expanded={drawer} aria-controls="dl-drawer" onClick={() => setDrawer((v) => !v)}>
          <i /><i />
        </button>
      </div>

      <div className="dd" aria-hidden={open < 0} onMouseEnter={() => clearTimeout(timer.current)}>
        {g && (
          <div className="dd-in" key={open}>
            <ul className="dd-list">
              {g.entries.map((x, i) => (
                <li key={x.label}>
                  <button type="button" className={i === entry ? "is-on" : ""} onMouseEnter={() => setEntry(i)} onFocus={() => setEntry(i)}>
                    <span>{x.label}</span><Icon n="chevR" />
                  </button>
                </li>
              ))}
            </ul>
            {e && (
              <div className="dd-detail" key={entry}>
                <p className="dd-t">{e.title}</p>
                <p className="dd-d">{e.desc}</p>
                <div className="dd-links">{e.links.map((l) => <a key={l} href="#platform">{l}<Icon n="arrow" /></a>)}</div>
              </div>
            )}
          </div>
        )}
      </div>

      <div id="dl-drawer" className={`drawer${drawer ? " is-open" : ""}`} aria-hidden={!drawer} inert={!drawer}>
        <div className="drawer-top">
          {sub < 0 ? <Logo /> : <button type="button" className="drawer-back" onClick={() => setSub(-1)}><Icon n="back" />{MENU[sub].label}</button>}
          <button type="button" className="drawer-x" aria-label="Close menu" onClick={() => setDrawer(false)}><Icon n="x" /></button>
        </div>
        <div className="drawer-body">
          <div className={`drawer-pane${sub >= 0 ? " is-out" : ""}`}>
            {MENU.map((m, i) => <button type="button" key={m.label} onClick={() => setSub(i)}>{m.label}<Icon n="chevR" /></button>)}
            <a href="#why" onClick={() => setDrawer(false)}>Company</a>
          </div>
          <div className={`drawer-pane is-sub${sub >= 0 ? " is-in" : ""}`}>
            {sub >= 0 && MENU[sub].entries.map((x) => <a key={x.label} href="#platform" onClick={() => setDrawer(false)}>{x.label}</a>)}
          </div>
        </div>
        <div className="drawer-cta">
          {CTAS.map((c) => <a key={c.kind} href={c.href} className={`dcta dcta--${c.kind}`} onClick={() => setDrawer(false)}>{c.words.join(" ")}</a>)}
        </div>
      </div>
      <button type="button" className={`drawer-scrim${drawer ? " is-open" : ""}`} aria-label="Close menu" tabIndex={-1} onClick={() => setDrawer(false)} />
    </header>
  );
}
