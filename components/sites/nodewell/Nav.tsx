"use client";

import { useEffect, useState } from "react";
import { BRAND, NAV } from "./content";

const no = (e: React.MouseEvent) => e.preventDefault();

export function Wordmark() {
  return (
    <span className="nw-logo">
      <span className="nw-logo__word">{BRAND.name}<b>{BRAND.tag}</b></span>
      <span className="nw-logo__dots" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} className={i === 4 ? "is-accent" : ""} />)}</span>
    </span>
  );
}

const Chat = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#3ddc84" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M8.5 10.5h7M8.5 13.5h4.5" stroke="#3ddc84" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const Search = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M16 16l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
);

export default function Nav({ shown }: { shown: boolean }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<number | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setDrop(null); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("nw-lock", open); return () => document.documentElement.classList.remove("nw-lock"); }, [open]);
  return (
    <header className={`nw-head${shown ? " is-shown" : ""}${open ? " is-open" : ""}`}>
      <div className="nw-head__pill" onMouseLeave={() => setDrop(null)}>
        <nav className="nw-head__bar" aria-label="Main">
          <a href="#top" className="nw-head__logo" aria-label="Nodewell IT, home"><Wordmark /></a>
          <ul className="nw-head__links">
            {NAV.items.map((it, i) => (
              <li key={it.label} onMouseEnter={() => setDrop(it.menu ? i : null)} className={drop === i ? "is-drop" : ""}>
                <a href="#" onClick={no} className="nw-head__link" aria-expanded={it.menu ? drop === i : undefined}>
                  {it.label}{it.badge && <sup>{it.badge}</sup>}{it.menu && <span className="nw-caret" aria-hidden="true">▾</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="nw-head__right">
            <button type="button" className="nw-head__icon" aria-label="Search (sample)"><Search /></button>
            <a href="#contact" className="nw-cta"><Chat /><span>{NAV.cta}</span></a>
            <button type="button" className="nw-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              <i /><i />
            </button>
          </div>
        </nav>
        <div className={`nw-drop${drop !== null ? " is-open" : ""}`} aria-hidden={drop === null}>
          {drop !== null && (
            <div className="nw-drop__in" key={drop}>
              <p className="nw-drop__h">{NAV.items[drop].label}</p>
              <ul>
                {NAV.items[drop].links.map(([t, d]) => (
                  <li key={t}><a href="#" onClick={no}><span>{t}</span>{d && <small>{d}</small>}</a></li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="nw-mob" aria-hidden={!open}>
          <div className="nw-mob__in">
          <ul>
            {NAV.items.map((it) => (
              <li key={it.label}><a href="#" onClick={(e) => { no(e); setOpen(false); }}>{it.label}{it.badge && <sup>{it.badge}</sup>}</a></li>
            ))}
          </ul>
          <a href="#contact" className="nw-cta nw-cta--wide" onClick={() => setOpen(false)}><Chat /><span>{NAV.cta}</span></a>
          </div>
        </div>
      </div>
    </header>
  );
}
