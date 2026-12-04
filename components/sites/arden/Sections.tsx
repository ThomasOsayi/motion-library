import { BRAND, FILMS, MENU, TIPS, img } from "./content";
import { Arrow, Chevron, Perf, Social, SplitBtn, Wreath } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- the reel: one frame per film, positioned by the WebGL stack ---------- */
export function Reel() {
  return (
    <main className="ar-roll" data-roll aria-label="Films">
      {FILMS.map((f, i) => (
        <article className="ar-item" data-item={i} key={f.id} aria-label={f.title}>
          <div className="ar-frame" data-frame>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ar-still" src={img(f.photo)} alt="" loading={i < 2 ? "eager" : "lazy"} decoding="async" />
            <div className="ar-content" data-content>
              <div className="ar-col ar-col--l">
                <div className="ar-award" data-rv>
                  <div className="ar-award_y">{f.awardYear}</div>
                  <div className="ar-award_h">{f.award}</div>
                  <Wreath lines={f.wreath} />
                </div>
                <div className="ar-head">
                  <div className="ar-eyeb" data-rv>{f.category}</div>
                  <h2 className="ar-title" data-title>
                    {f.lines.map((l) => (<span className="ar-title_l" key={l}>{l}</span>))}
                  </h2>
                  <dl className="ar-info" data-rv>
                    <div><dt>Director</dt><dd>{f.director}</dd></div>
                    <div><dt>Year</dt><dd>{f.year}</dd></div>
                    <div><dt>Category</dt><dd>{f.category}</dd></div>
                  </dl>
                </div>
              </div>
              <div className="ar-col ar-col--r">
                <ul className="ar-notes">
                  {f.notes.map((n) => (
                    <li key={n.label} data-rv>
                      <Perf />
                      <p className="ar-notes_l">{n.label}</p>
                      <h3 className="ar-notes_t">{n.text}</h3>
                    </li>
                  ))}
                </ul>
                <div data-rv className="ar-explore">
                  <SplitBtn label="Explore" attrs={{ "data-explore": i, "aria-label": `Explore ${f.title}` }} />
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </main>
  );
}

/* ---------- logo ---------- */
export const Logo = ({ cls = "" }: { cls?: string }) => (
  <span className={`ar-logo ${cls}`}>
    <span className="ar-logo_w">{BRAND.name}</span>
    <span className="ar-logo_s">{BRAND.sub}</span>
  </span>
);

/* ---------- nav: logo + ticket (film select, menu) ---------- */
export function Nav() {
  const f0 = FILMS[0];
  return (
    <header className="ar-nav">
      <a className="ar-nav_logo" href="#" data-home data-cursor="hide" aria-label={`${BRAND.name} ${BRAND.sub}, home`}><Logo /></a>
      <div className="tk" data-ticket data-cursor="hide">
        <div className="tk-bg" aria-hidden="true" />
        <div className="tk-top">
          <div className="tk-main">
            <button type="button" className="tk-film" data-small-toggle aria-expanded="false" aria-controls="ar-films" data-sfx="tick">
              <span className="tk-thumb" data-y><span><span data-tk-thumb style={{ backgroundImage: `url(${img(f0.photo)})` }} /></span></span>
              <span className="tk-title" data-y><span><span className="tk-title_in" data-tk-title>{f0.title}</span></span></span>
              <span className="tk-chev" data-y><Chevron /></span>
            </button>
            <div className="tk-info" data-line>
              <span className="tk-cell" data-y><span><span data-tk-cat>{f0.category}</span></span></span>
              <span className="tk-cell tk-cell--c" data-y><span><span data-tk-year>{f0.year}</span></span></span>
              <span className="tk-cell" data-y><span>Min.<span data-tk-min>{f0.minutes}</span></span></span>
            </div>
          </div>
          <button type="button" className="tk-burger" data-main-toggle aria-expanded="false" aria-controls="ar-menu" aria-label="Menu" data-sfx="menu">
            <i /><i /><i />
          </button>
          <span className="tk-perf" aria-hidden="true" />
          <i className="tk-dot tk-dot--tl" /><i className="tk-dot tk-dot--tm" /><i className="tk-dot tk-dot--tr" />
          <i className="tk-dot tk-dot--bl" /><i className="tk-dot tk-dot--bm" /><i className="tk-dot tk-dot--br" />
        </div>

        <div className="tk-panel tk-panel--films" id="ar-films" data-small-panel>
          <div className="tk-panel_in">
            <ul className="tk-films" data-lenis-prevent>
              {FILMS.map((f, i) => (
                <li key={f.id}>
                  <button type="button" className="tk-row" data-go={i} data-sfx="tick">
                    <span className="tk-row_th" style={{ backgroundImage: `url(${img(f.photo)})` }} />
                    <span className="tk-row_t">{f.title}</span>
                    <span className="tk-row_dot" />
                    <span className="tk-row_a"><Arrow /></span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="tk-panel tk-panel--menu" id="ar-menu" data-main-panel>
          <div className="tk-panel_in">
            <div className="tk-menu">
              <nav className="tk-links" aria-label="Main">
                {MENU.links.map((l, i) => (
                  <a key={l} href="#" className="tk-link" data-a data-sfx="tick" data-menu-link={l}>
                    <span className="tk-link_n">{pad(i + 1)}</span><span className="tk-link_t">{l}</span>
                  </a>
                ))}
              </nav>
              <div className="tk-legal" data-a>{MENU.legal.map((l) => <a key={l} href="#">{l}</a>)}</div>
              <div className="tk-social" data-a>
                <a href="#" aria-label="Instagram"><Social k="ig" /></a>
                <a href="#" aria-label="Facebook"><Social k="fb" /></a>
                <a href="#" aria-label="LinkedIn"><Social k="in" /></a>
              </div>
              <p className="tk-copy" data-a>&copy;{BRAND.year}. {BRAND.name} {BRAND.sub}.</p>
              <p className="tk-note" data-a>{BRAND.note}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- cursor ---------- */
export const Cursor = () => (
  <div className="ar-cursor" data-cursor-el aria-hidden="true">
    <div className="ar-cursor_in is-hidden" data-cursor-in>
      <span className="ar-cursor_ring" />
      <span className="ar-cursor_t">Scroll</span>
      <span className="ar-cursor_c ar-cursor_c--u"><Chevron /></span>
      <span className="ar-cursor_c ar-cursor_c--d"><Chevron /></span>
    </div>
  </div>
);

/* ---------- tutorial card ---------- */
export function Tutorial() {
  return (
    <div className="ar-tut" data-tut role="dialog" aria-label="How to navigate" data-cursor="hide">
      <div className="ar-tut_screen" aria-hidden="true">
        <div className="ar-tut_reel" data-tut-reel>
          {[...FILMS.slice(0, 4), FILMS[0]].map((f, i) => (
            <span key={i} className="ar-tut_f" style={{ backgroundImage: `url(${img(f.photo)})` }}>
              <b>{f.lines.join(" ")}</b>
            </span>
          ))}
        </div>
        <span className="ar-tut_hand" />
      </div>
      <div className="ar-tut_bar">
        <div className="ar-tut_tips" aria-live="polite">
          {TIPS.map((t, i) => <p key={t} className="ar-tut_tip" data-tip={i}>{t}</p>)}
        </div>
        <SplitBtn label="Close" cls="ar-btn--sm" attrs={{ "data-tut-close": "1" }} />
      </div>
    </div>
  );
}

/* ---------- preloader ---------- */
export function Preloader() {
  return (
    <div className="ar-pre" data-pre>
      <div className="ar-pre_mark" data-pre-mark>
        <Logo cls="ar-logo--xl" />
      </div>
      <div className="ar-pre_bars" data-pre-bars aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => <i key={i} />)}
      </div>
      <div className="ar-pre_btn" data-pre-btn>
        <SplitBtn label="Enter" cls="ar-btn--enter" attrs={{ "data-enter": "1" }} />
      </div>
    </div>
  );
}

/* ---------- case study overlay (opened by Explore) ---------- */
export function Case() {
  return (
    <section className="ar-case" data-case aria-hidden="true" aria-label="Film notes">
      <div className="cs-wrap" data-case-wrap>
        <div className="cs-in" data-case-content>
          <div className="cs-hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-case-img src={img(FILMS[0].photo)} alt="" />
          </div>
          <button type="button" className="cs-back" data-case-close data-cursor="hide" data-sfx="tick">
            <span className="cs-back_i"><Arrow dir="left" /></span><span>All work</span>
          </button>
          <div className="cs-body">
            <p className="cs-eyeb" data-case-cat />
            <h2 className="cs-title" data-case-title />
            <span className="cs-down"><Arrow dir="down" /></span>
            <div className="cs-grid">
              <p className="cs-syn" data-case-syn />
              <dl className="cs-facts" data-case-facts />
            </div>
            <div className="cs-crew" data-case-crew />
            <div className="cs-next">
              <SplitBtn label="Next film" cls="ar-btn--dark" attrs={{ "data-case-next": "1" }} />
            </div>
            <p className="cs-note">{BRAND.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export const Legal = () => <p className="ar-legal" data-legal>{BRAND.note}</p>;
