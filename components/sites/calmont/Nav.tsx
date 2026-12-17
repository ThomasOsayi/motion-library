"use client";

import { useEffect, useRef, useState } from "react";
import { NAV } from "./content";

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const Wordmark = ({ className = "" }: { className?: string }) => <span className={`cm-word ${className}`}>CALMONT</span>;

const GRACE = 140;

/** Pill menu: one shared drop panel that grows out of the bar under the hovered item (left, width and height
 *  glide together, 988ms expo out, folding back in 342ms), sticky with a corner morph and a 25% shrink;
 *  below 1025px a burger that crosses into an X, an overlay with rising rows and brown sub sheets. */
export default function Nav() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const sep = useRef<HTMLDivElement>(null);
  const measures = useRef<(HTMLDivElement | null)[]>([]);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(-1);
  const [shown, setShown] = useState(-1);
  const [dropping, setDropping] = useState(false);
  const [closing, setClosing] = useState(false);
  const [mOpen, setMOpen] = useState(false);
  const [sheet, setSheet] = useState(-1);
  const leaveT = useRef(0), closeT = useRef(0), inT = useRef(0);

  // sticky: the bar scrolls up with the page until it meets the top, then pins and morphs (684ms expo)
  useEffect(() => {
    const el = root.current!;
    let raf = 0;
    const set = () => {
      raf = 0;
      const y = scrollY;
      el.style.setProperty("--cm-nav-y", Math.max(0, 19 - y) + "px");
      el.classList.toggle("is-stuck", y >= 19);
    };
    el.classList.add("is-settling");
    set();
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("is-settling")));
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  const place = (i: number) => {
    const b = bar.current, d = drop.current, m = measures.current[i], li = items.current[i];
    if (!b || !d || !m || !li) return;
    const br = b.getBoundingClientRect(), lr = li.getBoundingClientRect();
    const w = m.offsetWidth, h = m.offsetHeight;
    const cx = lr.left + lr.width / 2 - br.left;
    d.style.left = Math.max(-br.left + 8, cx - w / 2).toFixed(1) + "px";
    d.style.width = w + "px";
    d.style.height = h + "px";
    if (sep.current) sep.current.style.top = "4px";
  };

  const isOpen = useRef(false);
  const openDrop = (i: number) => {
    clearTimeout(leaveT.current); clearTimeout(closeT.current);
    const d = drop.current;
    if (d && !isOpen.current) {
      // a fresh open grows straight down under the item; only a move between items glides sideways
      d.classList.add("is-fresh");
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.remove("is-fresh")));
    }
    isOpen.current = true;
    setClosing(false); setDropping(true); setActive(i);
    place(i);
    clearTimeout(inT.current);
    setShown(-1);
    inT.current = window.setTimeout(() => setShown(i), 16);
  };
  const leave = () => {
    clearTimeout(leaveT.current);
    leaveT.current = window.setTimeout(() => {
      isOpen.current = false;
      setClosing(true); setShown(-1); setActive(-1);
      if (drop.current) drop.current.style.height = "0px";
      closeT.current = window.setTimeout(() => { setDropping(false); setClosing(false); }, 380);
    }, GRACE);
  };

  useEffect(() => {
    document.documentElement.style.overflow = mOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (sheet >= 0) setSheet(-1); else if (mOpen) setMOpen(false); else leave();
    };
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [mOpen, sheet]);

  const prevent = (e: React.MouseEvent) => e.preventDefault();

  return (
    <div ref={root} className={`cm-nav${dropping ? " is-dropping" : ""}${closing ? " is-closing" : ""}${mOpen ? " is-m-open" : ""}${sheet >= 0 ? " is-tier2" : ""}`}>
      <div ref={bar} className="cm-nav__bar" onMouseLeave={leave} onMouseEnter={() => clearTimeout(leaveT.current)}>
        <a href="#" className="cm-nav__logo" onClick={prevent} aria-label="Calmont Wealth home"><Wordmark /></a>
        <ul className="cm-nav__links">
          {NAV.items.map((it, i) => (
            <li key={it.label} ref={(e) => { items.current[i] = e; }} className={active === i ? "is-open" : ""} onMouseEnter={() => openDrop(i)}>
              <a href="#" className="cm-nav__link" onClick={prevent} onFocus={() => openDrop(i)} aria-haspopup="true" aria-expanded={active === i}>{it.label}</a>
            </li>
          ))}
        </ul>
        <a href="#" className="cm-nav__cta" onClick={prevent}>{NAV.cta}</a>
        <button type="button" className="cm-burger" aria-label="Open menu" aria-expanded={mOpen} onClick={() => setMOpen(true)}><span /><span /><span /></button>

        <div className="cm-nav__dropclip">
          <div ref={drop} className="cm-nav__drop">
            <div className="cm-nav__drop-in">
              <div ref={sep} className="cm-nav__sep" />
              {NAV.items.map((it, i) => (
                <div key={it.label} className={`cm-nav__pad${active === i ? " is-active" : ""}${shown === i ? " is-in" : ""}`}>
                  <ul>{it.links.map((l) => <li key={l}><a href="#" className="cm-nav__sublink" onClick={prevent} tabIndex={active === i ? 0 : -1}>{l}</a></li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          {NAV.items.map((it, i) => (
            <div key={it.label} ref={(e) => { measures.current[i] = e; }} className="cm-nav__pad cm-nav__measure" aria-hidden="true">
              <ul>{it.links.map((l) => <li key={l}><span className="cm-nav__sublink">{l}</span></li>)}</ul>
            </div>
          ))}
        </div>
      </div>

      <div className="cm-mnav" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!mOpen}>
        <div className="cm-mnav__bar">
          <a href="#" className="cm-nav__logo" onClick={prevent} tabIndex={mOpen ? 0 : -1}><Wordmark /></a>
          <button type="button" className="cm-burger is-x" aria-label="Close menu" tabIndex={mOpen ? 0 : -1} onClick={() => { setSheet(-1); setMOpen(false); }}><span /><span /><span /></button>
        </div>
        <div className="cm-mnav__body">
          <nav className="cm-mnav__nav">
            <ul className="cm-mnav__list">
              {NAV.items.map((it, i) => (
                <li key={it.label}>
                  <a href="#" className="cm-mnav__link" tabIndex={mOpen ? 0 : -1} onClick={(e) => { e.preventDefault(); setSheet(i); }}>{it.label}</a>
                  <button type="button" className="cm-mnav__more" aria-label={`Open ${it.label}`} tabIndex={mOpen ? 0 : -1} onClick={() => setSheet(i)}><Arrow /></button>
                </li>
              ))}
            </ul>
          </nav>
          {NAV.items.map((it, i) => (
            <div key={it.label} className={`cm-mnav__sheet${sheet === i ? " is-open" : ""}`}>
              <button type="button" className="cm-mnav__back" aria-label="Back" tabIndex={sheet === i ? 0 : -1} onClick={() => setSheet(-1)}><Arrow /></button>
              <ul className="cm-mnav__s-list">
                {it.links.map((l) => <li key={l}><a href="#" className="cm-mnav__s-link" onClick={prevent} tabIndex={sheet === i ? 0 : -1}>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
