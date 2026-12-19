"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { hideHeader } from "@/lib/patterns/hide-header";
import { progressSlider } from "@/lib/patterns/progress-slider";
import { Logo, User, Globe, Caret, Plus, ArrowUR, ChevL, ChevR } from "./art";
import { MENU, CASES } from "./content";

type Which = "menu" | "user" | "lang" | null;
const stop = (e: React.MouseEvent) => e.preventDefault();

/** Header: logo that flips white / ink by the section under it, two pill CTAs, and a 460px menu box whose
 *  white panel grows (height .4s cubic-bezier(.72,.01,0,1)) into the main menu, the user menu or the
 *  language menu; phones get a full-screen white sheet that fades in. Hides on scroll down (.4s). */
export default function Header({ onOpen }: { onOpen?: (open: boolean) => void }) {
  const ref = useRef<HTMLElement>(null);
  const menusRef = useRef<HTMLDivElement>(null);
  const panels = useRef<Record<string, HTMLDivElement | null>>({});
  const subs = useRef<(HTMLDivElement | null)[]>([]);
  const [open, setOpen] = useState<Which>(null);
  const [sub, setSub] = useState<number | null>(null);
  const [hoverT, setHoverT] = useState<number | null>(null);
  const [hoverM, setHoverM] = useState<number | null>(null);
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [h, setH] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current!;
    const kill = hideHeader(el, { after: 115, minDelta: 1, cls: "is-hidden" });
    // logo colour: what section sits under the logo (60px above its centre, like the reference)
    const logo = el.querySelector<HTMLElement>(".cb-logo")!;
    const check = () => {
      const r = logo.getBoundingClientRect();
      const y = Math.max(1, r.top + r.height / 2 - 60);
      const hit = document.elementsFromPoint(r.left + r.width / 2, y).find((n) => n instanceof HTMLElement && n.dataset.tone) as HTMLElement | undefined;
      setTone(hit?.dataset.tone === "dark" ? "dark" : "light");
    };
    check();
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    return () => { kill(); removeEventListener("scroll", check); removeEventListener("resize", check); };
  }, []);

  // menu box height on desktop: the open panel's height, plus the open sub-menu
  const measure = useCallback(() => {
    if (!open || innerWidth <= 1000) { setH(null); return; }
    const p = panels.current[open];
    if (!p) return;
    // panel height with every sub-menu closed (sub-menus are height 0 until opened)
    const openSubs = subs.current.reduce((a, s) => a + (s?.offsetHeight ?? 0), 0);
    const base = open === "menu" ? p.offsetHeight - openSubs : p.offsetHeight;
    const extra = sub !== null && open === "menu" ? (subs.current[sub]?.scrollHeight ?? 0) : 0;
    setH(Math.min(base + extra, innerHeight - 37.5));
  }, [open, sub]);
  useLayoutEffect(() => { measure(); }, [measure]);
  useEffect(() => { addEventListener("resize", measure); return () => removeEventListener("resize", measure); }, [measure]);

  useEffect(() => {
    onOpen?.(!!open);
    document.documentElement.classList.toggle("cb-menu-open", !!open);
    if (!open) { setSub(null); return; }
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open, onOpen]);
  useEffect(() => () => document.documentElement.classList.remove("cb-menu-open"), []);

  // featured stories slider inside the menu
  useEffect(() => {
    const root = panels.current.menu?.querySelector<HTMLElement>(".cb-mslider");
    if (!root) return;
    const s = progressSlider({
      viewport: root.querySelector<HTMLElement>(".cb-slider__vp")!, track: root.querySelector<HTMLElement>(".cb-slider__track")!,
      cells: [...root.querySelectorAll<HTMLElement>(".cb-mcard")], fill: root.querySelector<HTMLElement>(".cb-progress__fill"),
      prev: root.querySelector<HTMLButtonElement>(".cb-prev"), next: root.querySelector<HTMLButtonElement>(".cb-next"),
    }, { duration: 650 });
    const t = setTimeout(s.refresh, 500);
    return () => { clearTimeout(t); s.kill(); };
  }, []);

  const toggle = (w: Exclude<Which, null>) => (e: React.MouseEvent) => { e.preventDefault(); setOpen((o) => (o === w ? null : w)); };
  const tState = (i: number, w: Which) => {
    const c = [];
    if (open === w) c.push("is-active"); else if (open) c.push("is-inactive");
    if (hoverT !== null) c.push(hoverT === i ? "is-hov" : "is-unhov");
    return c.join(" ");
  };

  return (
    <header ref={ref} className={`cb-header${open ? " is-open" : ""}`}>
      <div className="cb-menus__overlay" onClick={() => setOpen(null)} />
      <div className="cb-header__inner">
        <a href="#top" className={`cb-logo is-${tone}`} aria-label="Corbel Talent home" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0 }); }}><Logo /></a>
        <div className="cb-header__btns">
          <a href="#cta" className="cb-btn cb-btn--sm cb-btn--purple"><span>Hire Talent</span></a>
          <a href="#cta" className="cb-btn cb-btn--sm cb-btn--green"><span>Find A Job</span></a>
        </div>
        <div className="cb-header__menu">
          <div className="cb-toggles" onMouseLeave={() => setHoverT(null)}>
            <div className="cb-toggle cb-toggle--menu">
              <a href="#" className={`cb-tg ${tState(0, "menu")}`} onClick={toggle("menu")} onMouseEnter={() => setHoverT(0)} aria-label="Toggle menu" aria-expanded={open === "menu"}>
                <span className="cb-tg__lines"><i /><i /></span><span className="cb-tg__txt">Menu</span>
              </a>
            </div>
            <div className="cb-toggle">
              <a href="#" className={`cb-tg ${tState(1, "user")}`} onClick={toggle("user")} onMouseEnter={() => setHoverT(1)} aria-label="Toggle account menu" aria-expanded={open === "user"}>
                <span className="cb-tg__icons"><User /><span className="cb-tg__caret"><Caret /></span></span>
              </a>
            </div>
            <div className="cb-toggle">
              <a href="#" className={`cb-tg cb-tg--lang ${tState(2, "lang")}`} onClick={toggle("lang")} onMouseEnter={() => setHoverT(2)} aria-label="Toggle language menu" aria-expanded={open === "lang"}>
                <span className="cb-tg__icons"><Globe /><span className="cb-tg__txt">EN</span><span className="cb-tg__caret"><Caret /></span></span>
              </a>
            </div>
          </div>
          <div ref={menusRef} className="cb-menus" style={h !== null ? { height: h } : undefined}>
            <div ref={(n) => { panels.current.menu = n; }} className={`cb-menu cb-menu--main${open === "menu" ? " is-active" : ""}`} data-lenis-prevent="" aria-hidden={open !== "menu"}>
              <nav className="cb-mainmenu" aria-label="Main" onMouseLeave={() => setHoverM(null)}>
                <ul>
                  {MENU.map((m, i) => {
                    const c = ["cb-mi"];
                    if (m.items) c.push("has-sub");
                    if (sub === i) c.push("is-active"); else if (sub !== null) c.push("is-inactive");
                    if (hoverM !== null) c.push(hoverM === i ? "is-hov" : "is-unhov");
                    return (
                      <li key={m.label} className={c.join(" ")} onMouseEnter={() => setHoverM(i)}>
                        <a href="#" tabIndex={open === "menu" ? 0 : -1} onClick={(e) => { e.preventDefault(); if (m.items) setSub((s) => (s === i ? null : i)); }} aria-expanded={m.items ? sub === i : undefined}>
                          {m.label}
                          {m.items && <span className="cb-mi__op"><Plus /></span>}
                        </a>
                        {m.items && (
                          <div className="cb-sub" ref={(n) => { subs.current[i] = n; }} style={{ height: sub === i ? subs.current[i]?.scrollHeight : undefined }}>
                            <ul>{m.items.map((s) => <li key={s}><a href="#" onClick={stop} tabIndex={sub === i ? 0 : -1}>{s}</a></li>)}</ul>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="cb-mslider">
                <p className="cb-kicker">Featured Client Stories <span className="cb-samplechip">Samples</span></p>
                <div className="cb-slider__vp">
                  <div className="cb-slider__track">
                    {CASES.slice(0, 4).map((c) => (
                      <a key={c.name} href="#cases" className="cb-mcard" tabIndex={open === "menu" ? 0 : -1} onClick={() => setOpen(null)}>
                        <span className="cb-mcard__img"><img src={c.thumb} alt="" loading="lazy" /><span className="cb-ibtn cb-ibtn--white"><ArrowUR /></span></span>
                        <span className="cb-mcard__txt">{c.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="cb-controls">
                  <span className="cb-progress"><span className="cb-progress__fill" /></span>
                  <span className="cb-arrows"><button className="cb-ibtn cb-ibtn--gray cb-prev" aria-label="Previous story"><ChevL /></button><button className="cb-ibtn cb-ibtn--gray cb-next" aria-label="Next story"><ChevR /></button></span>
                </div>
              </div>
            </div>
            <div ref={(n) => { panels.current.user = n; }} className={`cb-menu cb-menu--small${open === "user" ? " is-active" : ""}`} aria-hidden={open !== "user"}>
              <ul className="cb-smallmenu"><li><a href="#" onClick={stop} tabIndex={open === "user" ? 0 : -1}>Candidate Log In</a></li><li><a href="#" onClick={stop} tabIndex={open === "user" ? 0 : -1}>Create An Account</a></li></ul>
            </div>
            <div ref={(n) => { panels.current.lang = n; }} className={`cb-menu cb-menu--small${open === "lang" ? " is-active" : ""}`} aria-hidden={open !== "lang"}>
              <ul className="cb-smallmenu"><li className="is-current"><a href="#" onClick={stop} tabIndex={open === "lang" ? 0 : -1}><i className="cb-flag is-en" />EN</a></li><li><a href="#" onClick={stop} tabIndex={open === "lang" ? 0 : -1}><i className="cb-flag is-ca" />CA</a></li></ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
