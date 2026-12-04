import {
  ABOUT, ART, BRAND, CH1_STEPS, CH1_YEARS, CH2_INTRO, CH3_RING, CHAPTERS, COLLECTORS, CREDITS, DEALERS, FEATURE, FINAL,
  HERO, IMG, INTRO, LEDGER, MUSEUMS, NOTE, OUTRO, OWNERS, PAIR1, PAIR2, RESOURCES, SPHERE, WORLD, ZOOM1, type ArtKey,
} from "./content";

const H = ({ html, className, as: T = "p", ...rest }: { html: string; className?: string; as?: "p" | "span" | "div" | "h2" } & Record<string, unknown>) => (
  <T className={className} dangerouslySetInnerHTML={{ __html: html }} {...rest} />
);

export function Wordmark() {
  return <span className="hv-word">{BRAND}</span>;
}

function Caption({ k, title, artist, credit }: { k: ArtKey; title: string; artist: string; credit: string }) {
  const a = ART[k];
  return (
    <figcaption className="hv-cap">
      <span className="hv-cap_t"><u>{title}</u>, {artist}</span>
      <span className="hv-cap_c">
        <span dangerouslySetInnerHTML={{ __html: credit }} /> Image: {a.artist}, {a.title}, {a.date}. {a.where}, <a href={a.source} target="_blank" rel="noreferrer">Public domain</a>
      </span>
    </figcaption>
  );
}

/* ---------------- fixed chrome ---------------- */
export function Chrome() {
  return (
    <>
      <a className="hv-logo" href="#top" data-logo aria-label="Halvorsen Museum, back to top"><Wordmark /></a>
      <button className="hv-menu" data-menu aria-label="Open menu" aria-expanded="false">
        <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="10" y="12.5" width="12" height="1.6" rx=".8" /><rect x="10" y="17.9" width="12" height="1.6" rx=".8" /></svg>
      </button>
      <div className="hv-dots" data-dots-wrap><div data-dots /></div>
      <div className="hv-panels" data-panels aria-hidden="true">
        <section className="hv-panel hv-panel--about" data-panel>
          <button className="hv-x" data-close aria-label="Close menu"><svg viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9" /></svg></button>
          <p className="hv-panel_t" data-pi>{ABOUT.title}</p>
          <p className="hv-panel_d" data-pi>{ABOUT.body}</p>
          <H className="hv-panel_s" data-pi html={ABOUT.link} />
          <H className="hv-panel_s" data-pi html={ABOUT.note} />
          <div className="hv-panel_f" data-pi><Wordmark /><span>Halvorsen Museum (fictional)</span></div>
        </section>
        <section className="hv-panel hv-panel--chapters" data-panel>
          <button className="hv-x" data-close aria-label="Close menu"><svg viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9" /></svg></button>
          <p className="hv-panel_t" data-pi>Chapters</p>
          <ol className="hv-chlist">
            {CHAPTERS.map((c, i) => (
              <li key={c.n} data-pi>
                <button className="hv-chap" data-goto={i}>
                  <span className="hv-chap_n">{c.n}</span><span className="hv-chap_t">{c.title}</span>
                  <span className="hv-chap_bar"><i data-chbar={i} /></span>
                </button>
              </li>
            ))}
          </ol>
          <div className="hv-panel_f" data-pi><Wordmark /><span>Halvorsen Museum (fictional)</span></div>
        </section>
      </div>
      <p className="hv-hint" data-hint><span>Click on an artwork to learn more.</span></p>
      <aside className="hv-card" data-card aria-live="polite">
        <img alt="" data-card-img />
        <div>
          <p className="hv-card_t" data-card-t />
          <p className="hv-card_a" data-card-a />
          <p className="hv-card_c" data-card-c />
        </div>
        <button className="hv-x" data-card-x aria-label="Close artwork details"><svg viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9" /></svg></button>
      </aside>
    </>
  );
}

/* ---------------- intro title (wave runs in WebGL between the two words) ---------------- */
export function Intro() {
  return (
    <div className="hv-intro" data-intro aria-hidden="true">
      <span className="hv-intro_w hv-intro_a" data-intro-a>{INTRO.a}</span>
      <span className="hv-intro_w hv-intro_b" data-intro-b>{INTRO.b}</span>
    </div>
  );
}

/* static collage used when WebGL is unavailable or motion is reduced */
const FALLBACK: [ArtKey, number, number, number][] = [
  ["hare", 9, 40, 9], ["milkmaid", 80, 52, 10], ["wave", 22, 78, 12], ["swing", 70, 12, 7], ["pearl", 4, 8, 6], ["cezanne", 86, 82, 9],
];

export function Main() {
  return (
    <main className="hv-main">
      {/* hero */}
      <section className="hv-hero" id="top" data-hero>
        <div className="hv-fallback" aria-hidden="true">
          {FALLBACK.map(([k, x, y, w]) => <img key={k} src={IMG(k)} alt="" style={{ left: `${x}%`, top: `${y}%`, width: `${w}vw` }} />)}
        </div>
        <div className="hv-hero_in" data-hero-in>
          <p className="hv-label">{HERO.label}</p>
          <h1 className="hv-h2">{HERO.title}</h1>
          <a className="hv-pill" href="#ch1" data-scrolldown>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5v9M2.5 7L6 10.5 9.5 7" /></svg>
            <span>{HERO.cta}</span>
          </a>
        </div>
      </section>

      {/* chapter 1: one painting, then the zoom over the ledger */}
      <section className="hv-ch1" id="ch1" data-ch="0" data-sec="ch1">
        <div className="hv-stage" data-ch1-stage>
          <div className="hv-feat" data-feat>
            <div className="hv-feat_box" data-feat-box>
              <img src={IMG(FEATURE.key, true)} alt={`${FEATURE.title} (stand-in image: ${ART.feature.title}, ${ART.feature.artist})`} data-feat-img />
            </div>
            <figure className="hv-feat_cap" data-feat-cap>
              <Caption k={FEATURE.key} title={FEATURE.title} artist={FEATURE.artist} credit={FEATURE.credit} />
            </figure>
          </div>
          <div className="hv-steps" data-ch1-steps>
            {CH1_STEPS.map((s, i) => <H key={i} className="hv-body hv-step" data-step html={s.html} />)}
          </div>
          <div className="hv-tl" data-tl aria-hidden="true">
            <span className="hv-tl_line" data-tl-line />
            <span className="hv-tl_year" data-tl-year>{CH1_YEARS[0]}</span>
            <span className="hv-tl_rest" />
          </div>
          <div className="hv-ledger" data-ledger>
            <button className="hv-ledger_x" aria-label="Ledger" tabIndex={-1}><svg viewBox="0 0 10 10"><path d="M2 5h6" /></svg></button>
            <div className="hv-ledger_page">
              <div className="hv-ledger_head"><span>Dato</span><span>No.</span><span>Kunstner</span><span>Motiv</span><span>Fra / Til</span><span>Pris</span></div>
              {LEDGER.rows.map((r, i) => (
                <div key={i} className={`hv-ledger_row${i === LEDGER.highlight ? " is-hl" : ""}`} data-ledger-row={i}>
                  {r.map((c, j) => <span key={j}>{c}</span>)}
                </div>
              ))}
              {Array.from({ length: 7 }, (_, i) => <div key={`e${i}`} className="hv-ledger_row is-empty"><span /><span /><span /><span /><span /><span /></div>)}
            </div>
            <H className="hv-foot hv-ledger_cap" html={LEDGER.caption} />
          </div>
          <div className="hv-dark" data-dark>
            {ZOOM1.map((t, i) => <H key={i} className="hv-body hv-step hv-dark_t" data-zstep html={t} />)}
          </div>
        </div>
      </section>

      <section className="hv-world" data-sec="world">
        <div className="hv-stage hv-stage--center">
          <h2 className="hv-world_t" data-world>
            <span className="l1"><em>{WORLD.a}</em> {WORLD.b}</span>
            <span className="l2"><em>{WORLD.c}</em> {WORLD.d}</span>
          </h2>
        </div>
      </section>

      {/* chapter 2 */}
      <section className="hv-c2i" id="ch2" data-ch="1" data-sec="c2i">
        <div className="hv-stage hv-stage--center" data-c2i-stage>
          {CH2_INTRO.map((t, i) => <H key={i} className="hv-bodyM hv-step hv-center" data-step html={t} />)}
        </div>
      </section>

      <section className="hv-pair hv-pair--one" data-sec="pair1" data-bg="#eafdff">
        <div className="hv-stage" data-pair>
          <H className="hv-bodyM hv-step hv-center" data-pair-text html={PAIR1.text} />
          <div className="hv-pair_col" data-pair-col>
            <p className="hv-name" data-name-a>{PAIR1.top}</p>
            <figure className="hv-pair_fig">
              <img src={IMG(PAIR1.art.key, true)} alt={`${PAIR1.art.title} (stand-in image: ${ART[PAIR1.art.key].title})`} />
              <Caption k={PAIR1.art.key} title={PAIR1.art.title} artist={PAIR1.art.artist} credit={PAIR1.art.credit} />
            </figure>
            <p className="hv-name" data-name-b>{PAIR1.bottom}</p>
          </div>
        </div>
      </section>

      <section className="hv-pair hv-pair--two" data-sec="pair2" data-bg="#e6e1dd">
        <div className="hv-stage" data-pair>
          <div className="hv-pair_texts" data-pair-texts>
            {PAIR2.texts.map((t, i) => <H key={i} className="hv-bodyM hv-step hv-center" data-step html={t} />)}
          </div>
          <div className="hv-pair_col" data-pair-col>
            <p className="hv-name" data-name-a>{PAIR2.top}</p>
            <div className="hv-duo">
              {PAIR2.arts.map((a) => (
                <figure key={a.key} className="hv-duo_fig">
                  <img src={IMG(a.key, true)} alt={`${a.title} (stand-in image: ${ART[a.key].title})`} />
                  <Caption k={a.key} title={a.title} artist={a.artist} credit={a.credit} />
                </figure>
              ))}
            </div>
            <p className="hv-name" data-name-b>{PAIR2.bottom}</p>
          </div>
        </div>
      </section>

      <section className="hv-dealers" data-sec="dealers" data-bg="#ffffff">
        <div className="hv-stage" data-dealers>
          <H className="hv-bodyM hv-step hv-center" data-dl-text html={DEALERS.text} />
          <div className="hv-trio" data-trio>
            {DEALERS.trio.map((k, i) => <img key={k} className={`hv-trio_i hv-trio_i${i}`} src={IMG(k)} alt="" data-trio-i={i} />)}
          </div>
          <div className="hv-dpair" data-dpair>
            {DEALERS.pair.map((a) => (
              <figure key={a.key} className="hv-dpair_fig">
                <img src={IMG(a.key, true)} alt={`${a.title} (stand-in image: ${ART[a.key].title})`} />
                <Caption k={a.key} title={a.title} artist={a.artist} credit={a.credit} />
              </figure>
            ))}
            <H className="hv-bodyS hv-dpair_p" html={DEALERS.para} />
          </div>
        </div>
      </section>

      <section className="hv-owners" data-sec="owners" data-bg="#dae1e9">
        <div className="hv-stage" data-owners>
          <p className="hv-name hv-owners_painter" data-ow-painter>{OWNERS.painter}</p>
          <div className="hv-owners_names" data-ow-names>
            {OWNERS.names.map((n, i) => <p key={n} className={`hv-owners_n ${i % 2 ? "r" : "l"}`} data-ow-n={i}>{n}</p>)}
          </div>
          <figure className="hv-owners_fig" data-ow-fig>
            <div className="hv-owners_box" data-ow-box><img src={IMG(OWNERS.art.key, true)} alt={`${OWNERS.art.title} (stand-in image: ${ART[OWNERS.art.key].title})`} /></div>
            <div data-ow-cap><Caption k={OWNERS.art.key} title={OWNERS.art.title} artist={OWNERS.art.artist} credit={OWNERS.art.credit} /></div>
          </figure>
          <p className="hv-name hv-owners_last" data-ow-last>{OWNERS.last}</p>
          <H className="hv-bodyS hv-owners_seized" data-ow-seized html={OWNERS.seized} />
          <H className="hv-bodyS hv-owners_after" data-ow-after html={OWNERS.after} />
        </div>
      </section>

      {/* chapter 3 */}
      <section className="hv-ring" id="ch3" data-ch="2" data-sec="ring" data-bg="#ffffff">
        <div className="hv-stage" data-ring>
          <div className="hv-ring_labels" data-ring-labels>
            {COLLECTORS.map((c, i) => (
              <p key={c.name} className="hv-ring_l" data-ring-l={i}><b>{c.name}</b><H as="span" html={c.role} /></p>
            ))}
          </div>
          <div className="hv-side" data-ring-texts>
            {[...CH3_RING, ...MUSEUMS.texts].map((t, i) => <H key={i} className="hv-bodyS hv-step" data-step html={t} />)}
          </div>
          <div className="hv-museums" data-museums>
            <p className="hv-museums_t">{MUSEUMS.title}</p>
            <ol>
              {MUSEUMS.list.map(([n, c], i) => (
                <li key={n}><span className="i">{i + 1}</span><span><b>{n}</b>{c}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="hv-sphere" data-sec="sphere" data-bg="#ffffff">
        <div className="hv-squares" data-squares aria-hidden="true" />
        <div className="hv-stage" data-sphere>
          <div className="hv-side" data-sphere-texts>
            {SPHERE.map((t, i) => <H key={i} className="hv-bodyS hv-step" data-step html={t} />)}
          </div>
        </div>
      </section>

      <section className="hv-outro" data-sec="outro" data-bg="#ffffff">
        <div className="hv-stage hv-stage--center">
          <H className="hv-bodyS hv-center hv-outro_t" data-outro html={OUTRO} />
        </div>
      </section>

      <section className="hv-final" data-sec="final">
        <div className="hv-final_in">
          <p className="hv-label">{FINAL.label}</p>
          <h2 className="hv-h2">
            {FINAL.pre}{" "}
            <span className="hv-rot" data-rot>
              {FINAL.words.map((w, i) => <span key={w} className={i === 0 ? "is-on" : ""} data-rot-w>{w}</span>)}
            </span>{" "}
            {FINAL.post}
          </h2>
        </div>
        <div className="hv-res">
          <p className="hv-res_k">Resources</p>
          <div className="hv-res_c">
            <H className="hv-res_p" html={RESOURCES.intro} />
            <ul>{RESOURCES.works.map((w) => <li key={w}><a href="#ch1">{w}</a></li>)}</ul>
            <H className="hv-res_p" html={RESOURCES.more} />
          </div>
        </div>
        <div className="hv-credits">
          {CREDITS.map((c) => (
            <div key={c.h} className="hv-credits_b"><p className="hv-credits_h">{c.h}</p><p className="hv-credits_p">{c.p}</p></div>
          ))}
        </div>
        <footer className="hv-foot_wrap">
          <Wordmark />
          <p className="hv-foot">{NOTE}</p>
        </footer>
      </section>
    </main>
  );
}
