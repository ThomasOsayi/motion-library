// Markup for the Forma Club replica. Motion lives in Site.tsx.
import type { CSSProperties } from "react";
import { AMENITIES, APP_ROWS, CITIES, CLASSES, CLUBS, FULLS, GRID, GRID_SLOTS, HERO, MENU, SOCIAL } from "./content";
import { ArrowDown, Bolt, Brush, Burger, Burst, Eq, Plate, Plus, StoreBtn, Wordmark } from "./ui";

const cv = (o: Record<string, string | number>) => o as CSSProperties;

export function Loader() {
  return (
    <div className="loader" data-loader aria-hidden="true">
      <span className="ld-band" data-ld-band />
    </div>
  );
}

function Band({ word, cls, dir }: { word: string; cls?: string; dir: 1 | -1 }) {
  return (
    <div className={`band ${cls ?? ""}`}>
      <div className="band-track" data-marquee={dir}>
        <span className="band-item">{word}&nbsp;</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" data-hero data-pill="d" aria-label="Offers">
      {HERO.map((s, i) => (
        <div key={s.id} className={`slide slide-${s.kind} ${i === 0 ? "is-on" : ""}`} data-slide={i} style={cv({ "--band": s.band, "--ink": s.ink })}>
          {s.kind === "band" ? (
            <>
              <div className="sl-bg" data-sl-bg><img src={s.img} alt="" /></div>
              <div className="ghost ghost-top" aria-hidden="true">{s.word.split(" ")[0]}</div>
              <div className="ghost ghost-bot" aria-hidden="true">{s.word.split(" ").slice(1).join(" ")}</div>
              <div className="band-wrap" data-sl-band>
                <Band word={s.word} dir={-1} />
                <h3 className="callout">{s.callout}</h3>
              </div>
              {s.badge && <Burst top={s.badge[0]} bottom={s.badge[1]} />}
              {s.note && <p className="sl-note">{s.note}</p>}
              <h2 className="sr">{s.word}</h2>
            </>
          ) : (
            <>
              <div className="split-top" data-sl-band><Band word={s.word} dir={-1} /><h3 className="callout">{s.callout}</h3></div>
              <div className="split-mid" data-sl-bg>
                <img className="split-blur" src={s.blur} alt="" />
                <div className="split-sharp"><img src={s.img} alt="" /></div>
                <div className="split-copy">
                  <p>{s.centre![0]}<br /><em>{s.centre![1]}</em></p>
                  <a className="ellipse" href="#join">{s.cta}</a>
                </div>
              </div>
              <div className="split-bot" data-sl-band2><Band word={s.word} dir={1} /></div>
              <h2 className="sr">{s.word}</h2>
            </>
          )}
        </div>
      ))}
      <div className="sl-prog" aria-hidden="true">
        {HERO.map((s, i) => <span key={s.id} data-prog={i}><i /></span>)}
      </div>
    </section>
  );
}

function Wave({ d, cls }: { d: string; cls: string }) {
  return (
    <svg className={`wave ${cls}`} viewBox="0 0 1280 800" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} data-wave fill="none" stroke="currentColor" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Intro() {
  return (
    <section className="intro" data-pill="y" id="clubs">
      <Wave cls="wave-a" d="M310 0 C420 60 390 200 250 240 C60 300 -40 520 10 640 C60 760 260 820 420 640 C520 520 640 480 720 560 C820 660 1040 300 1290 330" />
      <ArrowDown className="arrow" />
      <div className="plaque-wrap">
        <h2 className="plaque" data-plaque="y">
          <span className="pl-line">Activate</span>
          <span className="pl-line">all your</span>
          <span className="pl-line">senses</span>
        </h2>
        <Brush className="brush-intro">Push on</Brush>
      </div>
      <p className="lead" data-rv>Forma has clubs in {CITIES}. Come and meet the best one!</p>
    </section>
  );
}

export function Club() {
  return (
    <section className="club" data-club data-pill="y">
      <div className="club-stage" data-club-stage>
        <div className="grid" data-grid>
          {GRID.map((src, i) => (
            <figure key={src} className="gp" style={cv({ "--c": GRID_SLOTS[i][0], "--r": GRID_SLOTS[i][1] })} data-gp>
              <img src={src} alt="" loading="lazy" />
            </figure>
          ))}
          <span className="slot" data-slot />
        </div>
        <div className="club-word" data-club-word>
          <span className="cw-roll" data-cw><span>Forma</span><span aria-hidden="true">Forma</span></span>
        </div>
        <Brush className="brush-club">Pick your club</Brush>
        <span className="streak" data-streak aria-hidden="true" />
        <div className="ctas" data-ctas>
          <a className="pill pill-y" href="#clubs"><span>Find a club</span></a>
          <a className="pill pill-o" href="#join"><span>Book a visit</span></a>
        </div>
      </div>
      <div className="amen" data-amen>
        <h2>What you will find at every Forma club</h2>
        <ul>{AMENITIES.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
    </section>
  );
}

/** A word stretched to fill its box exactly: Site.tsx sets the viewBox to the measured ink bounds. */
function FitWord({ text }: { text: string }) {
  return (
    <svg className="w-svg" data-fit viewBox="0 -100 300 100" preserveAspectRatio="none" aria-hidden="true">
      <text x="0" y="0">{text}</text>
    </svg>
  );
}

export function Words() {
  return (
    <section className="words" data-words data-pill="d" aria-label="Fitness, get strong">
      <div className="words-stage" data-words-stage>
        <div className="w-row w-fit" data-w-fit><FitWord text="FITNESS" /></div>
        <div className="w-row w-str" data-w-str><FitWord text="STRONG" /></div>
        <Brush className="brush-go">Go</Brush>
        <Brush className="brush-get">Get</Brush>
        <div className="reveal" data-reveal>
          <div className="reveal-in" data-reveal-in>
            {FULLS.map((f, i) => (
              <div key={f.img} className="frame" data-frame={i}>
                <div className="frame-in"><img src={f.img} alt={f.alt} loading="lazy" /></div>
              </div>
            ))}
          </div>
        </div>
        <Plate className="pl-a" />
        <Plate className="pl-b" />
        <Plate className="pl-c" kg="20" />
      </div>
    </section>
  );
}

export function Classes() {
  return (
    <section className="classes" data-classes data-pill="y" id="classes">
      <div className="cl-sticky">
        <div className="cl-head">
          <h2 className="cl-title" data-cl-title><span className="cw-roll" data-cw><span>Classes</span><span aria-hidden="true">Classes</span></span></h2>
          <p className="lead">The most fun classes, built by the best coaches. Whatever your goal, we get there together.</p>
          <a className="pill pill-y" href="#classes"><span>See classes</span></a>
        </div>
      </div>
      <div className="cl-cards">
        {CLASSES.map((c, i) => (
          <article key={c.name} className={`ccard ccard-${c.side}`} style={cv({ "--i": i })} data-ccard data-speed={[0.25, -0.15, 0.4, 0, 0.2, -0.2, 0.35][i]}>
            <div className="cc-img"><img src={c.img} alt="" loading="lazy" /></div>
            <div className="cc-label">
              <Bolt />
              <h3>{c.name}</h3>
              <span className="cc-tag">{c.tag}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function App() {
  return (
    <section className="app" id="app" data-pill="y">
      <svg className="app-lines" viewBox="0 0 1280 800" preserveAspectRatio="none" aria-hidden="true">
        <path d="M880 -20 L1120 820" data-line />
        <path d="M960 -20 L1010 820" data-line />
        <path d="M520 820 L1280 360" data-line />
      </svg>
      <div className="app-copy">
        <h2 className="app-title" data-rv>Forma App</h2>
        <p data-rv>Book and manage your classes, open your training plan, check your body scans and much more.</p>
        <div className="stores" data-rv>
          <StoreBtn top="Download for" label="iPhone" icon="phone" />
          <StoreBtn top="Get it for" label="Android" icon="play" />
        </div>
      </div>
      <div className="phone" data-phone aria-hidden="true">
        <div className="ph-screen">
          <div className="ph-top"><Wordmark /><span>9:41</span></div>
          <div className="ph-user"><i /><div><b>Hi, Sam</b><small>Forma Shoreditch</small></div></div>
          <ul>{APP_ROWS.map((r) => <li key={r}><span className="ph-dot" />{r}</li>)}</ul>
        </div>
        <span className="ph-notch" />
      </div>
      <div className="rock" aria-hidden="true">
        <span className="rk rk-1" /><span className="rk rk-2" />
      </div>
    </section>
  );
}

export function Join() {
  return (
    <section className="join" id="join" data-pill="d">
      <Wave cls="wave-b" d="M300 0 C340 120 230 230 120 280 C40 320 -20 360 -20 380 M1150 120 C1170 320 1080 420 940 410 C800 400 780 520 900 640" />
      <ArrowDown className="arrow" />
      <div className="plaque-wrap">
        <h2 className="plaque plaque-d" data-plaque="d">
          <span className="pl-line"><span className="hash">#</span>Join the</span>
          <span className="pl-line">Forma</span>
          <span className="pl-line">clubs</span>
        </h2>
        <Brush className="brush-join">Follow us</Brush>
      </div>
      <a className="pill pill-od" href="#join"><span>Learn more</span></a>
      <div className="social">
        {SOCIAL.map((s, i) => (
          <a key={s.k} className={`sc sc-${i}`} href="#join" aria-label={s.label} data-sc>
            <img src={s.img} alt="" loading="lazy" />
            <span className="sc-k">{s.k}</span>
            <svg className="sc-x" viewBox="0 0 200 120" aria-hidden="true"><path d="M20 90 C70 60 120 40 185 18" /><path d="M40 20 C80 50 120 80 170 104" /></svg>
          </a>
        ))}
      </div>
      <h2 className="follow" data-rv>Follow everything new on our channels</h2>
      <footer className="foot">
        <nav>
          <a href="#join">Privacy policy</a>
          <a href="#join">Complaints</a>
        </nav>
        <p className="foot-note">Design replica of phive.pt for study. Forma Club is fictional; all names, prices and copy are sample content.</p>
        <span className="foot-made">Made for study</span>
      </footer>
    </section>
  );
}

export function Nav() {
  return (
    <>
      <div className="scrim" data-scrim />
      <nav className="nav" data-nav aria-label="Main">
        <div className="menu" data-menu id="forma-menu">
          <div className="menu-in">
            <div className="m-lang"><a className="is-on" href="#top">English</a><a href="#top">Cymraeg</a></div>
            <ul>
              {MENU.map((m) => (
                <li key={m.label} className={`${m.hi ? "is-hi" : ""} ${m.dim ? "is-dim" : ""}`} data-mi>
                  <a href={m.label === "Classes" ? "#classes" : m.label === "Clubs" ? "#clubs" : "#join"}><span>{m.label}</span></a>
                  {m.more && <span className="m-more"><Plus /></span>}
                </li>
              ))}
            </ul>
            <div className="m-clubs">{CLUBS.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
        </div>
        <div className="bar">
          <button className="b-menu" data-burger aria-expanded="false" aria-controls="forma-menu" aria-label="Open menu"><Burger /></button>
          <a className="b-home" href="#top" aria-label="Forma Club home"><Wordmark /></a>
          <button className="b-sound" data-sound aria-pressed="false" aria-label="Sound"><Eq /></button>
        </div>
      </nav>
    </>
  );
}

export function Cookies() {
  return (
    <div className="cookie" data-cookie role="dialog" aria-label="Cookie settings" hidden>
      <div className="ck-head"><span className="ck-logo"><Wordmark /></span><span className="ck-by">Consent settings</span></div>
      <div className="ck-tabs"><span className="is-on">Consent</span><span>Details</span><span>About cookies</span></div>
      <div className="ck-body">
        <h4>This website uses cookies</h4>
        <p>We use cookies to personalise content, remember your club and understand how the site is used. You can accept every category or only the ones you choose.</p>
      </div>
      <div className="ck-toggles">
        {["Necessary", "Preferences", "Statistics", "Marketing"].map((t, i) => (
          <label key={t}><span>{t}</span><input type="checkbox" defaultChecked={i === 0} disabled={i === 0} /><i /></label>
        ))}
      </div>
      <div className="ck-btns">
        <button data-ck="no">Reject</button>
        <button data-ck="some">Allow selection</button>
        <button data-ck="all" className="ck-all">Allow all</button>
      </div>
    </div>
  );
}
