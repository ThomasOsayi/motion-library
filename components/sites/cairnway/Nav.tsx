"use client";

import { useEffect, useRef, useState } from "react";
import { hideHeader } from "@/lib/patterns/hide-header";
import { Logo, Chev } from "./art";
import { NAV } from "./content";

const stop = (e: React.MouseEvent) => e.preventDefault();

/** Pill nav: hides on any scroll down, returns on any scroll up (.6s ease); dropdowns fade in 200ms. */
export default function Nav({ onMenu }: { onMenu?: (open: boolean) => void }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current!;
    const kill = hideHeader(el, { after: 0, minDelta: 1, cls: "is-hidden" });
    return kill;
  }, []);
  useEffect(() => {
    onMenu?.(open);
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open, onMenu]);

  return (
    <header ref={ref} className={`cw-nav${open ? " is-open" : ""}`}>
      <div className="cw-nav__bar">
        <a href="#top" className="cw-nav__logo" aria-label="Cairnway home" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0 }); }}><Logo /></a>
        <nav className="cw-nav__menu" aria-label="Main">
          {NAV.map((n, i) => (
            <div key={i} className={`cw-nav__item${n.items ? " has-drop" : ""}`}
              onMouseEnter={() => n.items && setSub(i)} onMouseLeave={() => setSub(null)}>
              <a href="#" onClick={stop} className="cw-nav__link" aria-haspopup={n.items ? "true" : undefined} aria-expanded={n.items ? sub === i : undefined}
                onFocus={() => n.items && setSub(i)}>
                <span className="cw-nav__txt">{n.label.map((l, j) => <span key={j}>{l}</span>)}</span>
                {n.items && <span className="cw-nav__chev"><Chev /></span>}
              </a>
              {n.items && (
                <div className={`cw-drop${sub === i ? " is-on" : ""}`}>
                  <div className="cw-drop__in">
                    {n.items.map((t) => <a key={t} href="#" onClick={stop} onBlur={() => setSub(null)}><span>{t}</span></a>)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="cw-nav__lang"><span className="cw-flag-dot" aria-hidden="true" />EN</div>
        <a href="#contact" className="cw-nav__cta">CONTACT US</a>
        <button className="cw-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span /><span /><span />
        </button>
      </div>
      <div className="cw-mmenu" aria-hidden={!open}>
        {NAV.map((n, i) => (
          <div key={i} className="cw-mmenu__grp" style={{ "--i": i } as React.CSSProperties}>
            <a href="#" onClick={stop} tabIndex={open ? 0 : -1}>{n.label.join(" ")}</a>
            {n.items && <div className="cw-mmenu__sub">{n.items.map((t) => <a key={t} href="#" onClick={stop} tabIndex={open ? 0 : -1}>{t}</a>)}</div>}
          </div>
        ))}
        <a href="#contact" className="cw-nav__cta is-m" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>CONTACT US</a>
      </div>
    </header>
  );
}
