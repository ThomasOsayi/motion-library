"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Mark, LongArrow } from "./art";
import { EXPLORE, PREPARE } from "./content";

const stop = (e: React.MouseEvent) => e.preventDefault();
const iv = (i: number) => ({ "--i": i } as CSSProperties);

/* Desktop: a dark bar with two grey tabs, the mark in the middle and a pale CONTACT US block. Hovering
   EXPLORE opens a mega panel (fade + 8px drop, 300ms) whose rows open a second column that widens from 0
   to 25rem (320ms); PREPARE opens a list under its own tab. Both close 200ms after the pointer leaves.
   Phones: mark + burger; the overlay blurs the page and slides panels in from the right (320ms). */
export default function Nav({ onContact, onMenu }: { onContact: () => void; onMenu: (open: boolean) => void }) {
  const [mega, setMega] = useState<null | "explore" | "prepare">(null);
  const [sel, setSel] = useState<number | null>(null);
  const [mOpen, setMOpen] = useState(false);
  const [panel, setPanel] = useState("main");
  const [prev, setPrev] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prepRef = useRef<HTMLAnchorElement>(null);
  const [prepLeft, setPrepLeft] = useState(0);

  const open = (m: "explore" | "prepare") => {
    if (timer.current) clearTimeout(timer.current);
    if (m === "prepare" && prepRef.current) setPrepLeft(prepRef.current.getBoundingClientRect().left);
    if (mega !== m) { setSel(null); setMega(m); }
  };
  const leave = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { setMega(null); setSel(null); }, 200);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  useEffect(() => {
    onMenu(mOpen);
    if (!mOpen) { setPanel("main"); setPrev([]); return; }
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMOpen(false); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [mOpen, onMenu]);

  const go = (to: string) => { setPrev((p) => [...p.filter((x) => x !== to), panel]); setPanel(to); };
  const back = (to: string) => { setPrev((p) => p.filter((x) => x !== to && x !== panel).concat(panel)); setPanel(to); };
  const cls = (id: string) => `tl-mpanel${panel === id ? " is-active" : prev.includes(id) ? " is-prev" : ""}`;
  const tab = (id: string) => (panel === id && mOpen ? 0 : -1);
  const subs = EXPLORE.map((e, i) => ({ ...e, i })).filter((e) => e.sub);

  return (
    <header className={`tl-nav${mOpen ? " is-mopen" : ""}`}>
      <div className="tl-nav__bar">
        <div className="tl-nav__left">
          <a href="#" className={`tl-nav__link${mega === "explore" ? " is-on" : ""}`} onClick={stop}
            onMouseEnter={() => open("explore")} onMouseLeave={leave} onFocus={() => open("explore")}
            aria-haspopup="true" aria-expanded={mega === "explore"}>Explore with the experts</a>
          <a href="#" ref={prepRef} className={`tl-nav__link is-prep${mega === "prepare" ? " is-on" : ""}`} onClick={stop}
            onMouseEnter={() => open("prepare")} onMouseLeave={leave} onFocus={() => open("prepare")}
            aria-haspopup="true" aria-expanded={mega === "prepare"}>Prepare</a>
        </div>
        <a href="#top" className="tl-nav__logo" aria-label="Talus Mountain Guides home" onClick={(e) => { e.preventDefault(); setMOpen(false); scrollTo({ top: 0 }); }}><Mark size={50} /></a>
        <a href="#contact" className="tl-btn-main tl-nav__cta" onClick={(e) => { e.preventDefault(); onContact(); }}>Contact us</a>
        <button className={`tl-burger${mOpen ? " is-open" : ""}`} aria-label={mOpen ? "Close menu" : "Open menu"} aria-expanded={mOpen} onClick={() => setMOpen((v) => !v)}>
          <span className="is-l" /><span className="is-s" /><span className="is-l" />
        </button>
      </div>

      {/* desktop mega menus */}
      <section className={`tl-mega is-explore${mega === "explore" ? " is-open" : ""}`} onMouseEnter={() => open("explore")} onMouseLeave={leave} aria-hidden={mega !== "explore"}>
        <div className={`tl-mega__primary${sel !== null ? " has-selection" : ""}`}>
          {EXPLORE.map((e, i) => (
            <a key={e.label} href="#" onClick={stop} style={iv(i)} tabIndex={mega === "explore" ? 0 : -1}
              className={`tl-opt tl-anim${sel === i ? " is-selected" : ""}`}
              onMouseEnter={() => setSel(e.sub ? i : null)} onFocus={() => setSel(e.sub ? i : null)}>
              <span className="tl-opt__t">{e.label}</span>{e.sub && <LongArrow />}
            </a>
          ))}
        </div>
        <div className={`tl-mega__secondary${sel !== null && EXPLORE[sel].sub ? " is-open" : ""}`}>
          {EXPLORE.map((e, i) => e.sub && (
            <div key={e.label} className={`tl-mega__panel${sel === i ? " is-active" : ""}`}>
              {e.sub.map((s, j) => <a key={s} href="#" onClick={stop} className="tl-opt tl-anim" style={iv(j)} tabIndex={sel === i ? 0 : -1}><span className="tl-opt__t">{s}</span></a>)}
            </div>
          ))}
        </div>
      </section>
      <section className={`tl-mega is-prepare${mega === "prepare" ? " is-open" : ""}`} style={{ left: prepLeft }} onMouseEnter={() => open("prepare")} onMouseLeave={leave} aria-hidden={mega !== "prepare"}>
        <div className="tl-mega__list">
          {PREPARE.map((p, i) => <a key={p} href="#" onClick={stop} className="tl-opt tl-anim" style={iv(i)} tabIndex={mega === "prepare" ? 0 : -1}><span className="tl-opt__t">{p}</span></a>)}
        </div>
      </section>

      {/* mobile overlay with sliding panels */}
      <div className={`tl-moverlay${mOpen ? " is-open" : ""}`} aria-hidden={!mOpen} onClick={(e) => { if (e.target === e.currentTarget) setMOpen(false); }}>
        <div className={`${cls("main")} is-main`}>
          <button className="tl-mbtn tl-anim" style={iv(0)} tabIndex={tab("main")} onClick={() => go("explore")}>Explore with the experts</button>
          <button className="tl-mbtn tl-anim" style={iv(1)} tabIndex={tab("main")} onClick={() => go("prepare")}>Prepare</button>
          <button className="tl-mbtn tl-anim is-contact" style={iv(2)} tabIndex={tab("main")} onClick={() => { setMOpen(false); onContact(); }}>Contact us</button>
        </div>
        <div className={cls("explore")}>
          <button className="tl-mbtn tl-anim" style={iv(0)} tabIndex={tab("explore")} onClick={() => back("main")}>Back</button>
          <button className="tl-mbtn tl-anim" style={iv(1)} tabIndex={tab("explore")}>All options</button>
          {EXPLORE.map((e, i) => (
            <button key={e.label} className="tl-mbtn tl-anim" style={iv(i + 2)} tabIndex={tab("explore")} onClick={() => e.sub && go(`sub-${i}`)}>
              <span>{e.label}</span>{e.sub && <LongArrow />}
            </button>
          ))}
        </div>
        {subs.map((e) => (
          <div key={e.label} className={cls(`sub-${e.i}`)}>
            <button className="tl-mbtn tl-anim" style={iv(0)} tabIndex={tab(`sub-${e.i}`)} onClick={() => back("explore")}>Back</button>
            {e.sub!.map((s, j) => <button key={s} className="tl-mbtn tl-anim" style={iv(j + 1)} tabIndex={tab(`sub-${e.i}`)}>{s}</button>)}
          </div>
        ))}
        <div className={cls("prepare")}>
          <button className="tl-mbtn tl-anim" style={iv(0)} tabIndex={tab("prepare")} onClick={() => back("main")}>Back</button>
          {PREPARE.map((p, j) => <button key={p} className="tl-mbtn tl-anim" style={iv(j + 1)} tabIndex={tab("prepare")}>{p}</button>)}
        </div>
      </div>
    </header>
  );
}
