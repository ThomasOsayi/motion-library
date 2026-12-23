"use client";

import { memo, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FigureChip } from "@/lib/patterns/figure-chips";
import { ChapterPill } from "@/lib/patterns/chapter-pill";
import { buildMotion, type MotionApi } from "./motion";
import {
  IMG, BLOCK, CHAPTERS, REPORTS, HERO_LINES, HERO_PHOTOS, PHASE_TWO, RING, PARTNER, SCATTER_A, SCATTER_B, SLIDES,
  WAYPOINT_03, POINTS_03, INSIGHTS, PROGRAMS, MOMENT, QUOTE, FOOTER, type Item, type Card, type Feature,
} from "./content";

/* ---------- small pieces ---------- */
// memo: a re-render would hand React a new __html object and wipe the SplitText markup
const H = memo(function H({ html, className = "", tag = "div", attr = "data-head" }: { html: string; className?: string; tag?: "div" | "h2" | "h3" | "p" | "span"; attr?: string }) {
  const Tag = tag as "div";
  return <Tag className={className} {...{ [attr]: "" }} dangerouslySetInnerHTML={{ __html: html.replace(/\n/g, "<br/>") }} />;
});

function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`gw-mark ${className}`} aria-hidden="true">
      <span className="gw-mark-f">F</span>
      <span className="gw-mark-dots"><i /><i /><i /></span>
    </span>
  );
}
function Wordmark() {
  return (
    <span className="gw-word" aria-hidden="true">
      <span className="gw-word-a">FERNHILL</span>
      <span className="gw-word-b">T R U S T</span>
      <span className="gw-word-bars"><i /><i /><i /></span>
    </span>
  );
}

function Piece({ it, cls = "", under = false }: { it: Item; cls?: string; under?: boolean }) {
  const style = { left: `${it.x}%`, top: `${it.y}%`, "--w": it.w, aspectRatio: String(it.ar) } as CSSProperties;
  return (
    <>
      {under && <div className={`gw-piece gw-under ${cls}`} style={style} />}
      <div className={`gw-piece ${cls}${it.color ? " is-block" : ""}`} style={style}>
        {it.img ? <img src={IMG(it.img)} alt="" loading="lazy" /> : <i style={{ background: BLOCK[it.color!] }} />}
      </div>
    </>
  );
}

function Arrow({ up = false }: { up?: boolean }) {
  return <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{up ? <path d="M7 12V2M2.5 6.5 7 2l4.5 4.5" /> : <path d="M3 11 11 3M4.5 3H11v6.5" />}</svg>;
}

function PillBtn({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <a href="#" className={`gw-btn${dark ? " is-dark" : ""}`} onClick={(e) => e.preventDefault()}>
      <span className="gw-btn-l">{children}</span><span className="gw-btn-a"><Arrow /></span>
    </a>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="15" cy="4.5" r="2.5" /><circle cx="5" cy="10" r="2.5" /><circle cx="15" cy="15.5" r="2.5" /><path d="m7.2 8.8 5.6-3.1M7.2 11.2l5.6 3.1" />
    </svg>
  );
}
function Share({ className = "", light = true }: { className?: string; light?: boolean }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? location.href : "";
  return (
    <div className={`gw-share ${className}${light ? " is-light" : ""}${open ? " is-open" : ""}`}>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>Share <ShareIcon /></button>
      <ul className="gw-share-m">
        <li><button type="button" onClick={() => { navigator.clipboard?.writeText(url).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1400); }}>{copied ? "Copied" : "Copy link"}</button></li>
        <li><a href={`mailto:?subject=Where%20Belonging%20Finds%20Ground&body=${encodeURIComponent(url)}`}>Email</a></li>
        <li><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">LinkedIn</a></li>
      </ul>
    </div>
  );
}

const Num = ({ n }: { n: string }) => <span className="gw-num" data-head="">[{n}]</span>;

function CardBlock({ c, i }: { c: Card; i: number }) {
  return (
    <div className={`gw-card gw-card-${i}`} data-card="">
      <div className="gw-card-f" data-frame="">
        <div className="gw-card-fi" data-frame-in="">
          <img src={IMG(c.img)} alt="" loading="lazy" data-card-img="" />
        </div>
        <div className="gw-card-shade" />
        <div className="gw-card-fig" data-fig=""><FigureChip {...c.fig} /></div>
        <Share className="gw-card-share" />
        <div className="gw-card-t">
          {c.heading && <H className="gw-stat is-lime" html={c.heading} tag="h3" />}
          <p className="gw-card-p" data-lines="">{c.text}</p>
          <p className="gw-sample">Sample figure</p>
        </div>
      </div>
    </div>
  );
}

function FeatureBlock({ f, k }: { f: Feature; k: string }) {
  return (
    <section className="gw-feat" data-theme="dark" data-head-light="" key={k}>
      <div className="gw-feat-l">
        <p className="gw-feat-p" data-lines="">{f.text}</p>
        <ul className="gw-feat-list">
          {f.items.map(([t, d]) => (
            <li key={t}><h4 data-head="">{t}</h4><p data-lines="">{d}</p></li>
          ))}
        </ul>
        {f.button && <div data-fade=""><PillBtn>{f.button}</PillBtn></div>}
      </div>
      <div className="gw-feat-r" aria-hidden="true">
        {f.photos.map((p, i) => (
          <div key={p + i} className={`gw-feat-ph gw-feat-ph-${i}`} data-col=""><img src={IMG(p)} alt="" loading="lazy" /></div>
        ))}
      </div>
    </section>
  );
}

/* ---------- the page ---------- */
export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const api = useRef<MotionApi | null>(null);
  const [menu, setMenu] = useState(false);
  const [index, setIndex] = useState(false);
  const [chapter, setChapter] = useState(1);
  const [past, setPast] = useState(false);
  const [top, setTop] = useState(true);
  const [lightHead, setLightHead] = useState(false);
  const [cine, setCine] = useState(false);
  const [theme, setTheme] = useState("light");
  const [about, setAbout] = useState(false);
  const [darkPill, setDarkPill] = useState(false);

  useEffect(() => {
    const el = root.current!;
    api.current = buildMotion(el, {
      onChapter: setChapter, onPast: setPast, onTop: setTop, onLightHead: setLightHead, onCine: setCine, onTheme: setTheme, onDarkPill: setDarkPill,
    });
    return () => { api.current?.kill(); api.current = null; };
  }, []);

  useEffect(() => {
    if (menu) api.current?.lock(); else api.current?.unlock();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setIndex(false); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [menu]);

  const go = (n: number) => { setMenu(false); setIndex(false); api.current?.goChapter(n); };

  return (
    <div className={`groundwork${lightHead ? " head-light" : ""}${top ? " at-top" : ""}`} ref={root}>
      <div className="gw-bg" data-t={theme} aria-hidden="true" />
      <div className="gw-grain" aria-hidden="true" />

      {/* loader wordmark, then the small mark at the top */}
      <div className="gw-loader" aria-hidden="true"><Wordmark /></div>
      <a href="#" className="gw-logo" aria-label="Fernhill Trust" onClick={(e) => { e.preventDefault(); go(1); }}><Mark /></a>

      <div className={`gw-topshare${cine ? " is-on" : ""}`}><Share light /></div>

      {/* menu */}
      <button type="button" className={`gw-menu-btn${menu ? " is-open" : ""}`} onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-label="Menu">
        <span className="gw-menu-l">Menu</span>
        <span className="gw-menu-c"><i /><i /></span>
      </button>
      <button type="button" className={`gw-mask${menu ? " is-on" : ""}`} aria-label="Close menu" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1} />
      <nav className={`gw-menu${menu ? " is-on" : ""}`} aria-hidden={!menu}>
        <div className="gw-menu-in">
          <div className="gw-menu-h"><span>Menu</span><button type="button" onClick={() => setMenu(false)} aria-label="Close menu"><svg viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.8"><path d="m2 2 12 12M14 2 2 14" /></svg></button></div>
          {REPORTS.map((r, i) => (
            <a key={r.n} href="#" className={`gw-menu-i${i === 0 ? " is-active" : ""}`} onClick={(e) => { e.preventDefault(); if (i === 0) go(1); else setMenu(false); }}>
              <span className="gw-menu-n">{r.n}</span>
              <span className="gw-menu-t">{r.t[0]}<br />{r.t[1]}<small>{r.s}</small></span>
            </a>
          ))}
          <div className="gw-menu-f">
            {FOOTER.links.map((l) => <a key={l} href="#" onClick={(e) => e.preventDefault()}>{l}</a>)}
          </div>
        </div>
      </nav>

      {/* chapter rail + index */}
      <div className={`gw-rail${past ? " is-on" : ""}`}>
        <div className={`gw-index${index ? " is-on" : ""}`}>
          {CHAPTERS.map((c, i) => (
            <a key={c} href="#" className={chapter === i + 1 ? "is-active" : ""} onClick={(e) => { e.preventDefault(); go(i + 1); }}>
              <span>{String(i + 1).padStart(2, "0")}</span>{c}
            </a>
          ))}
        </div>
        <button type="button" className="gw-rail-i" onClick={() => setIndex((v) => !v)} aria-label="Chapters" aria-expanded={index}>
          <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="2.5" cy="3.5" r="1.1" /><circle cx="2.5" cy="8" r="1.1" /><circle cx="2.5" cy="12.5" r="1.1" /><rect x="5.5" y="2.8" width="9" height="1.4" rx=".7" /><rect x="5.5" y="7.3" width="9" height="1.4" rx=".7" /><rect x="5.5" y="11.8" width="9" height="1.4" rx=".7" /></svg>
        </button>
        <div className="gw-rail-t" aria-hidden="true">
          {CHAPTERS.map((c, i) => <button key={c} type="button" tabIndex={-1} className={chapter === i + 1 ? "is-active" : ""} onClick={() => go(i + 1)} />)}
          <span className="gw-rail-bar" style={{ transform: `translateY(${(chapter - 1) * 9}px)` }} />
        </div>
      </div>

      <ChapterPill current={chapter} total={8} show={past && !menu} tone={darkPill ? "dark" : "light"} />

      <main className="gw-main">
        {/* ============ 01 hero ============ */}
        <section className="gw-hero" data-chapter="1" data-theme="light">
          <div className="gw-hero-stage" data-stage="">
            <h1 className="gw-d1" data-title="">
              {HERO_LINES.map((l) => <span key={l.t} className="gw-d1-l"><span className={l.i ? "is-i" : ""} data-tline="">{l.t}</span></span>)}
            </h1>
            {HERO_PHOTOS.map((it, i) => <Piece key={i} it={it} cls="gw-p1" under />)}
            <svg className="gw-path gw-path-1" viewBox="0 0 1405 698" preserveAspectRatio="none" fill="none" aria-hidden="true" data-path1="">
              <path d="M62 696C470 660 1060 500 1270 345C1480 190 1410 30 1262 8C1010 -24 450 80 -26 652" stroke="#000" strokeWidth="2" />
            </svg>
            <div className="gw-p2box">{PHASE_TWO.map((it, i) => <Piece key={i} it={it} cls="gw-p2" />)}</div>
          </div>
          <div className="gw-hero-gap" />
          <div className="gw-intro" data-intro="">
            <div className="gw-stem" aria-hidden="true"><i className="gw-stem-tri" /><i className="gw-stem-line" data-stem=""><b /></i></div>
            <Num n="01" />
            <H tag="h2" className="gw-h2" html={"Belonging lets people grow\ninto their fullest selves."} />
            <p className="gw-intro-p" data-lines="">It helps people build lives full of choices. Our work widens access to belonging so people and their towns can thrive. It rests on a simple idea: people do remarkable things when they have encouragement and the right ground to stand on.</p>
          </div>
        </section>

        {/* ============ 02 ring ============ */}
        <section className="gw-trail" data-chapter="2" data-theme="light">
          <div className="gw-trail-in" data-trail-pin="">
            <p className="gw-trail-text" data-trail-text="">The ground that belonging grows in keeps shifting. So we asked a simple question:</p>
            <div className="gw-trail-head" data-trail-head="">
              <Num n="02" />
              <H tag="h2" className="gw-h2" html={"What does <i>belonging</i>\nmean today?"} />
            </div>
            <div className="gw-ring" data-ring="">
              {RING.map((it, i) => (
                <div key={i} className={`gw-ring-i${it.color ? " is-block" : ""}`} style={{ "--w": it.w, aspectRatio: String(it.ar) } as CSSProperties} data-ring-item="">
                  {it.img ? <img src={IMG(it.img)} alt="" loading="lazy" /> : <i style={{ background: BLOCK[it.color!] }} />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gw-lefty" data-theme="peach">
          <div className="gw-lefty-t">
            <p className="gw-xl" data-fade="">
              {PARTNER.before}{" "}
              <span className="gw-partner">
                <button type="button" className="gw-partner-b" onClick={() => setAbout((v) => !v)} aria-expanded={about}>
                  <span>{PARTNER.name}</span><i>{about ? "-" : "+"}</i>
                </button>
                <span className={`gw-partner-pop${about ? " is-on" : ""}`} role="note">{PARTNER.about}</span>
              </span>{" "}
              {PARTNER.after}
            </p>
            <p className="gw-xl is-gold" data-fade="">{PARTNER.tail}</p>
            <p className="gw-note" data-fade="">Sample figures: every number in this report is invented for demonstration and is not real research.</p>
          </div>
          <div className="gw-scatter" data-scatter="">{SCATTER_A.map((it, i) => <Piece key={i} it={it} cls="gw-par" />)}</div>
        </section>

        <section className="gw-scatterb" data-theme="peach">
          <div className="gw-scatter" data-scatter="">{SCATTER_B.map((it, i) => <Piece key={i} it={it} cls="gw-par" />)}</div>
        </section>

        {/* cinematic slides */}
        <section className="gw-cine" data-cine="" data-theme="peach" style={{ height: `${100 * (0.5 + 1.5 * SLIDES.length + 2)}svh` }}>
          <div className="gw-cine-st">
            <div className="gw-cine-c" data-sc="">
              <div className="gw-cine-ci" data-sci="">
                {SLIDES.map((s, i) => (
                  <div key={i} className="gw-slide" data-slide="">
                    <div className="gw-slide-in" data-slide-in="">
                      <img src={IMG(s.img)} alt="" data-slide-img="" />
                      <div className="gw-slide-shade" />
                      <div className={`gw-slide-fig gw-fig-${s.fig.kind}`} data-slide-fig=""><FigureChip {...s.fig} /></div>
                      <div className="gw-slide-t">
                        {s.heading && <H tag="h3" className="gw-stat is-lime" html={s.heading} attr="data-sh" />}
                        <p className={s.heading ? "gw-slide-p" : "gw-slide-big"} data-sl="">
                          {s.text}{s.hi && <i>{s.hi}</i>}{s.tail}
                        </p>
                        <p className="gw-sample" data-sl="">Sample figure</p>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="gw-cine-mask" data-smask="" />
              </div>
            </div>
            <p className="gw-cine-mt" data-smask-t="">Let us dig a little deeper...</p>
          </div>
        </section>

        {/* ============ 03 ============ */}
        <section className="gw-way" data-chapter="3" data-theme="light">
          <Num n={WAYPOINT_03.n} />
          <H tag="h2" className="gw-h2" html={WAYPOINT_03.heading} />
          <p className="gw-way-p" data-lines="">{WAYPOINT_03.text}</p>
        </section>
        {POINTS_03.map((d, i) => (
          <section key={i} className={`gw-point gw-point-${i}`} data-point="" data-theme="light">
            <div className="gw-point-st">
              <div className="gw-point-f" data-frame="">
                <div className="gw-point-fi" data-frame-in=""><img src={IMG(d.img)} alt="" loading="lazy" /></div>
                <div className="gw-point-shade" />
                <div className="gw-point-fig" data-fig=""><FigureChip kind="arc" value={d.value} dashed={d.dashed} /></div>
                <Share className="gw-card-share" />
              </div>
              <div className="gw-point-t">
                <H tag="h3" className="gw-stat" html={d.heading} />
                <p className="gw-point-p" data-lines="">{d.text}</p>
                <p className="gw-sample" data-lines="">Sample figure</p>
              </div>
            </div>
          </section>
        ))}

        {/* ============ 04 ============ */}
        <section className="gw-ins" data-chapter="4" data-theme="light">
          <div className="gw-ins-l">
            <Num n={INSIGHTS.n} />
            <H tag="h2" className="gw-h2" html={INSIGHTS.heading} />
            <ul className="gw-ins-list">
              {INSIGHTS.items.map((it) => (
                <li key={it.t} data-rule="">
                  <h4 data-head="">{it.t}</h4>
                  {it.stat && <H className="gw-ins-stat" html={it.stat} />}
                  <p data-lines="">{it.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="gw-scatter" data-scatter="">{INSIGHTS.scatter.map((it, i) => <Piece key={i} it={it} cls="gw-par" />)}</div>
        </section>
        <section className="gw-collage" data-theme="light">
          <div className="gw-scatter" data-scatter="">{INSIGHTS.collage.map((it, i) => <Piece key={i} it={it} cls="gw-par" />)}</div>
          <div className="gw-collage-t">
            <p className="gw-content-p" data-lines="">{INSIGHTS.content}</p>
            <p className="gw-content-p is-gold" data-lines="">{INSIGHTS.tail}</p>
          </div>
        </section>

        {/* ============ 05 to 07 ============ */}
        {PROGRAMS.map((pg, pi) => {
          const tone = pi === 1 ? "light" : "peach";
          return (
            <div key={pg.n} className={`gw-prog gw-prog-${pi}`}>
              <section className="gw-chap" data-chapter={String(5 + pi)} data-theme={tone}>
                <p className="gw-chap-label" data-fade=""><span className="gw-num">[{pg.n}]</span>{pg.label}</p>
                <H tag="h2" className="gw-h1" html={pg.hiWord ? `${pg.heading} <i>${pg.hiWord}</i>` : pg.heading} />
                <p className="gw-chap-lead" data-lines="">{pg.lead}</p>
              </section>
              <section className="gw-cards" data-theme={tone}>
                {pg.cards.map((c, i) => <CardBlock key={i} c={c} i={i} />)}
              </section>
              <section className="gw-content" data-theme={tone}>
                {pg.content.map((p) => <p key={p} className="gw-content-p" data-lines="">{p}</p>)}
              </section>
              {pg.features.map((f, i) => <FeatureBlock key={i} f={f} k={`${pg.n}-${i}`} />)}
              <div className="gw-after" data-theme={tone} />
            </div>
          );
        })}

        {/* ============ 08 ============ */}
        <section className="gw-moment" data-chapter="8" data-theme="light">
          <div className="gw-scatter" data-scatter="">{MOMENT.scatter.map((it, i) => <Piece key={i} it={it} cls="gw-par" />)}</div>
          <div className="gw-moment-t">
            <Num n={MOMENT.n} />
            <H tag="h2" className="gw-h2" html={MOMENT.heading} />
            {MOMENT.paras.map((p) => <p key={p} className="gw-content-p" data-lines="">{p}</p>)}
            <div data-fade=""><PillBtn dark>About us</PillBtn></div>
          </div>
        </section>

        <section className="gw-quote" data-theme="light">
          <blockquote className="gw-quote-q" data-quote="">
            {QUOTE.lines.map((l, i) => (
              <span key={i} className="gw-quote-l"><span data-qline="">{l.map((w, j) => (j % 2 === 1 ? <i key={j}>{w}</i> : <span key={j}>{w}</span>))}</span></span>
            ))}
          </blockquote>
          <p className="gw-quote-c" data-fade="">[ {QUOTE.caption} ]</p>
          <div className="gw-scatter" data-scatter="">{QUOTE.scatter.map((it, i) => <Piece key={i} it={it} cls="gw-par" />)}</div>
        </section>
      </main>

      <footer className="gw-foot" data-head-light="">
        <div className="gw-foot-in" data-foot="">
          <div className="gw-foot-l">
            <h2 className="gw-foot-h">{FOOTER.heading}</h2>
            <p className="gw-foot-p">{FOOTER.text}</p>
            <ul className="gw-foot-links">{FOOTER.links.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul>
            <Mark className="is-light" />
          </div>
          <ul className="gw-foot-r">
            {REPORTS.slice(1).map((r) => (
              <li key={r.n}>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <span className="gw-foot-th"><img src={IMG(r.img)} alt="" loading="lazy" /></span>
                  <span><small>Report</small>{r.t.join(" ")}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="gw-foot-b">
          <p>© 2026 The Fernhill Trust, a fictional foundation. All survey figures are invented sample data, not real research.</p>
          <p>Design replica after opportunity.waltonfamilyfoundation.org, rebuilt for the Motion Library with original copy and Unsplash photography.</p>
        </div>
      </footer>
    </div>
  );
}
