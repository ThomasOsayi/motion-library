import { FEATURES, MODULES, NAV, SEARCH, EDITOR, TILES } from "./content";
import { Arrow, Burger, Check, Chevrons, Close, Code, Copy, Logo, Search, User } from "./ui";

export function Header() {
  return (
    <header className="k-header" data-header>
      <a className="k-header-logo" href="#top" aria-label="Kinetica home"><Logo /></a>
      <nav className="k-nav" aria-label="Main">
        <ul>
          {NAV.map((n, i) => (
            <li key={n}><a className={`k-navlink${i === 0 ? " is-new" : ""}`} href="#features">{n}</a></li>
          ))}
          <li><button className="k-iconbtn" data-search-open title="Search (Ctrl + K)"><Search /><span className="sr">Search</span></button></li>
          <li><a className="k-iconbtn" href="#start" title="My account"><User /><span className="sr">My account</span></a></li>
          <li><a className="k-btn k-rainbow" href="#start"><span>Studio Kit</span></a></li>
        </ul>
      </nav>
      <button className="k-burger" data-menu-toggle aria-label="Toggle menu" aria-expanded="false"><Burger /><Close /></button>
    </header>
  );
}

export function MobileMenu() {
  return (
    <div className="k-menu" data-menu aria-hidden="true">
      <ul>
        {NAV.map((n) => <li key={n}><a href="#features" data-menu-link>{n}</a></li>)}
        <li><button data-search-open data-menu-link>Search</button></li>
        <li><a href="#start" data-menu-link>My account</a></li>
      </ul>
      <a className="k-btn k-rainbow" href="#start" data-menu-link><span>Studio Kit</span></a>
    </div>
  );
}

export function SearchModal() {
  return (
    <div className="k-search" data-search aria-hidden="true">
      <div className="k-search-modal">
        <div className="k-search-bar">
          <input placeholder="Search documentation..." spellCheck={false} data-search-input />
          <button className="k-iconbtn" data-search-close aria-label="Close search"><Close /></button>
        </div>
        <div className="k-seg" data-search-filter>
          {["All", "Engine", "Studio"].map((f, i) => <button key={f} className={i === 0 ? "is-active" : ""} data-filter={f}>{f}</button>)}
        </div>
        <div className="k-search-results" data-search-results>
          {SEARCH.map(([t, b], i) => (
            <a key={i} href="#start" data-crumb={b.split(" ")[0]}><b style={{ ["--c" as string]: `var(--k${i % 8})` }}>{t}</b><span>{b}</span></a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="k-intro" id="top">
      <div className="k-hero">
        <div className="k-hero-text">
          <h1 className="k-h1"><span className="ln"><span>Motion</span></span><span className="ln"><span>library for</span></span><span className="ln"><span>the web.</span></span></h1>
          <p className="k-lead" data-hero-p>Small, fast and flexible JavaScript library that moves anything in the browser.</p>
        </div>
        <div className="k-hero-actions" data-hero-a>
          <button className="k-cmd" data-copy="npm i kinetica"><code>npm i kinetica</code><span className="k-cmd-ic"><Copy /><Check /></span></button>
          <button className="k-btn k-outline k-learn" data-goto="toolbox">Learn more <Chevrons /></button>
        </div>
        <div className="k-hero-sponsor" data-hero-a>
          <h6 className="k-label">Platinum backers</h6>
          <a className="k-empty" href="#sponsors">Your logo here</a>
        </div>
      </div>
      <div className="k-spacer" /><div className="k-spacer" />
    </section>
  );
}

export function Toolbox() {
  return (
    <section className="k-toolbox" id="toolbox">
      <div className="k-toolbox-pin">
        <div className="k-toolbox-text" data-tb-text>
          <h2 className="k-h2">Every tool an animator&nbsp;needs.</h2>
          <p className="k-p">Write motion in code with the Kinetica engine, then polish every frame in the&nbsp;studio.</p>
        </div>
      </div>
    </section>
  );
}

export function ToolboxActions() {
  return (
    <div className="k-tb-actions k-card" data-tb-actions>
      <button className="k-btn k-primary" data-goto="features">The engine <Chevrons /></button>
      <a className="k-btn k-primary k-citrus" href="#start">The studio <Arrow /></a>
    </div>
  );
}

export function Features() {
  return (
    <section className="k-features" id="features">
      {FEATURES.map((f) => (
        <section key={f.id} className="k-feature" data-feature style={{ ["--c" as string]: f.color }}>
          <div className="k-feature-text">
            <h2 className="k-h2"><span data-scr>{f.title[0]}</span> <br /><span data-scr>{f.title[1]}</span></h2>
            <p className="k-p">{f.desc}</p>
            <ul className="k-flinks">
              {f.links.map((l) => <li key={l}><a href="#start"><Arrow />{l}</a></li>)}
            </ul>
          </div>
        </section>
      ))}
      <div className="k-spacer" />
    </section>
  );
}

export function Modules() {
  return (
    <section className="k-modules" id="modules">
      <div className="k-modules-pin">
        <div className="k-modules-text" data-mod-text>
          <h2 className="k-h2 k-xxl">A tiny, modular <br />core.</h2>
          <p className="k-p">Ship only the pieces you import and keep every bundle lean.</p>
        </div>
      </div>
    </section>
  );
}

export function Sponsors() {
  return (
    <section className="k-sponsors" id="sponsors">
      <div className="k-sponsors-text">
        <h2 className="k-h2">Our backers.</h2>
        <p className="k-p">Kinetica is free and open source, kept alive by the people and teams who back it.</p>
        <div className="k-tiers k-card">
          <div className="k-tier"><h6 className="k-label">Platinum</h6><a className="k-empty" href="#sponsors">Your logo here</a></div>
          <div className="k-tier"><h6 className="k-label">Gold</h6><a className="k-empty" href="#sponsors">Your logo here</a></div>
          <div className="k-tier"><h6 className="k-label">Silver</h6><a className="k-wordmark" href="#sponsors"><i />Northfield</a></div>
        </div>
        <ul className="k-flinks is-on"><li><a href="#sponsors"><Arrow />Become a backer</a></li></ul>
      </div>
    </section>
  );
}

function Tile({ i }: { i: number }) {
  const kind = i % 8;
  const label = TILES[i % TILES.length];
  return (
    <div className="k-tile">
      <span className="k-tile-l">{label}</span>
      <svg viewBox="0 0 300 130" aria-hidden="true">
        {kind === 0 && Array.from({ length: 18 }, (_, j) => <rect key={j} x={20 + (j % 9) * 30} y={20 + Math.floor(j / 9) * 30} width="24" height="24" rx="3" />)}
        {kind === 1 && [0, 1, 2].map((j) => <g key={j}><circle cx={60 + j * 90} cy="60" r="28" className="o" /><path d={`M${60 + j * 90} 60V36`} className="o" /></g>)}
        {kind === 2 && <><rect x="30" y="25" width="110" height="34" rx="3" /><rect x="150" y="25" width="110" height="34" rx="3" className="o" /><rect x="30" y="70" width="230" height="10" rx="2" /></>}
        {kind === 3 && <polygon points="150,10 205,40 205,100 150,130 95,100 95,40" />}
        {kind === 4 && <><path d="M30 100c40-80 70 20 110-30s60-40 70 0 40 20 60-40" className="o" /><rect x="190" y="30" width="18" height="8" rx="4" /></>}
        {kind === 5 && Array.from({ length: 20 }, (_, j) => <circle key={j} cx={30 + (j % 10) * 26} cy={40 + Math.floor(j / 10) * 30} r="11" />)}
        {kind === 6 && <><path d="M40 70 60 35 80 70Z" /><rect x="38" y="76" width="22" height="22" rx="2" /><circle cx="78" cy="87" r="12" /><rect x="110" y="70" width="160" height="6" rx="2" className="o" /><rect x="150" y="84" width="90" height="6" rx="2" /></>}
        {kind === 7 && <><rect x="20" y="20" width="250" height="90" className="o" /><text x="145" y="60" textAnchor="middle">Split every glyph</text><text x="145" y="88" textAnchor="middle">and line</text></>}
      </svg>
    </div>
  );
}

export function GetStarted() {
  const cols = 7, per = 8;
  return (
    <section className="k-start" id="start">
      <div className="k-start-band">
        <div className="k-start-cols" aria-hidden="true">
          {Array.from({ length: cols }, (_, c) => (
            <div key={c} className={`k-start-col${c % 2 ? " is-falling" : ""}${c === 3 ? " is-mid" : ""}`} data-col>
              {Array.from({ length: per }, (_, j) => <Tile key={j} i={c * 3 + j * 5} />)}
            </div>
          ))}
        </div>
        <div className="k-start-card k-card" data-start-card>
          <a className="k-start-head" href="#start">
            <img data-start-img alt="" />
            <span>Start<br />moving.</span>
            <i className="k-start-rainbow" />
            <Logo className="k-start-logo" />
          </a>
          <div className="k-start-body">
            <h6 className="k-label">Getting started</h6>
            <p>Install Kinetica with a single command:</p>
            <button className="k-cmd k-cmd-big" data-copy="npm i kinetica"><code>npm i kinetica</code><span className="k-cmd-ic"><Copy /><Check /></span></button>
            <p>Read the docs, or take a tour of the studio.</p>
            <div className="k-start-btns">
              <a className="k-btn k-outline k-wide" href="#features">Explore the docs <Arrow /></a>
              <a className="k-btn k-primary k-citrus k-wide" href="#toolbox">Tour the studio <Arrow /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const cols: [string, string[]][] = [
    ["Site", ["Home", "Engine docs", "Studio docs", "Easings", "Privacy"]],
    ["Studio Kit", ["Get access", "Studio", "Learn", "Backers", "My account"]],
    ["Socials", ["X", "Bluesky", "GitHub", "CodePen"]],
  ];
  return (
    <footer className="k-footer">
      <div className="k-footer-row">
        <div className="k-footer-cols">
          <div className="k-fblock k-ad">
            <div className="k-ad-img" aria-hidden="true"><i /><i /><i /></div>
            <div><b>Sample ad slot</b><p>A quiet text ad from a fictional hosting partner sits here.</p></div>
            <small>sample placement</small>
          </div>
          <div className="k-fsponsors">
            <div className="k-fblock"><h6 className="k-label">Platinum backers</h6><a className="k-empty" href="#sponsors">Your logo here</a></div>
            <div className="k-fblock"><h6 className="k-label">Gold backers</h6><a className="k-empty" href="#sponsors">Your logo here</a></div>
          </div>
        </div>
        <div className="k-footer-cols">
          {cols.map(([h, ls]) => (
            <div key={h} className="k-fblock"><h6 className="k-label">{h}</h6><ul className="k-links">{ls.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul></div>
          ))}
        </div>
      </div>
      <div className="k-footer-row k-footer-bottom">
        <div className="k-fblock">
          <Logo className="k-footer-logo" />
          <div className="k-copy">&copy; 2026 Kinetica contributors</div>
        </div>
        <div className="k-fblock k-news">
          <h6 className="k-label">Stay in the loop</h6>
          <form data-news><input type="email" placeholder="Enter your email" required /><button className="k-btn k-primary" type="submit">Subscribe</button></form>
        </div>
      </div>
      <p className="k-note">Design replica of animejs.com for study. Kinetica is fictional; all names, prices and copy are sample content.</p>
    </footer>
  );
}

/* the editor window that frames the lens (front layer; the viewport is a hole the canvas shows through) */
export function Editor() {
  return (
    <div className="k-ed" data-ed aria-hidden="true">
      <div className="k-ed-win" data-ed-win>
        <header className="k-ed-bar">
          <i className="k-ed-dots"><b /><b /><b /></i>
          <div className="k-ed-url"><span className="k-ed-ub">≡</span><span className="k-ed-addr">localhost:5170</span><span className="k-ed-ub">↻</span></div>
        </header>
        <div className="k-ed-body">
          <aside className="k-ed-left">
            <div className="k-ed-tools"><span>⌁ ⇤ ⧉</span><b>Studio</b><span>● ⇄ ∿</span></div>
            <div className="k-ed-acc">Setters <i>⌃</i></div>
            <div className="k-ed-acc">Animations <i>⌃</i></div>
            <div className="k-ed-acc is-open">Sequences <i>⌄</i></div>
            <ul className="k-ed-seqs">{EDITOR.seqs.map((s, i) => <li key={s} className={i === EDITOR.seqs.length - 1 ? "is-sel" : ""}><i>≡</i>{s}</li>)}</ul>
          </aside>
          <div className="k-ed-vp" data-ed-vp>
            <svg className="k-ed-lines" data-ed-lines />
            <ul className="k-ed-labels is-left" data-ed-left>{EDITOR.left.map((l) => <li key={l}>{l}</li>)}</ul>
            <ul className="k-ed-labels is-right" data-ed-right>{EDITOR.right.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
          <aside className="k-ed-right">
            <div className="k-ed-tools"><span>× ◫</span><b>Lens reveal</b><span /></div>
            <div className="k-ed-acc is-open">Parameters <i>⌄</i></div>
            <dl className="k-ed-params">{EDITOR.params.map(([k, v]) => <div key={k} className={k === "autoplay" ? "is-hi" : ""}><dt>{k}</dt><dd>{v === "~" ? <svg viewBox="0 0 100 20"><path d="M0 19C30 19 50 2 100 1" /></svg> : v}</dd><em>✎</em></div>)}</dl>
            <div className="k-ed-acc is-open">Children default <i>⌄</i></div>
            <dl className="k-ed-params">{EDITOR.children.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v === "~" ? <svg viewBox="0 0 100 20"><path d="M0 19C40 19 60 1 100 1" /></svg> : v}</dd><em>✎</em></div>)}</dl>
          </aside>
          <div className="k-ed-tl">
            <div className="k-ed-tlbar">
              <span className="k-ed-tlic">× ⤓ ▤ ▦</span>
              <span className="k-ed-ctrl">
                <b>⏮</b><b>▷</b><b>↻</b><span className="k-ed-time"><em data-ed-time>0</em> ms</span><b className="is-or">⇄</b><b>[ ]</b><b className="is-gr">◈</b>
              </span>
              <span className="k-ed-zoom" />
            </div>
            <div className="k-ed-tlnames">
              <div className="is-root"><i>▣</i>Lens reveal</div>
              <div className="is-seq"><i>≡</i>Sequence</div>
              {EDITOR.rows.map(([n]) => <div key={n}><i>›</i>{n}</div>)}
            </div>
            <div className="k-ed-tracks">
              <div className="k-ed-ruler">{[0, 500, 1000, 1500, 2000].map((m) => <span key={m} style={{ left: `${m / 20.8 + 2}%` }}>{m}</span>)}</div>
              <div className="k-ed-trk is-root" />
              <div className="k-ed-trk"><span className="k-ed-clip is-y" style={{ left: "2%", width: "94%" }}>≡ Lens reveal</span></div>
              {EDITOR.rows.map(([n, a, b]) => <div key={n} className="k-ed-trk"><span className="k-ed-clip" style={{ left: `${a + 2}%`, width: `${b - a}%` }}>▷ {n}</span></div>)}
              <i className="k-ed-head" data-ed-head />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* bottom-right stack of cards + the progress ruler */
export function SubNav() {
  const total = MODULES.reduce((a, m) => a + m[2], 0);
  return (
    <div className="k-subnav" data-subnav>
      {FEATURES.map((f) => (
        <pre key={f.id} className="k-card k-codecard" data-card={f.id}><Code src={f.code} /></pre>
      ))}
      <div className="k-card k-modcard" data-card="modules">
        <div className="k-modhead"><h3>Bundle size</h3><span><b data-bundle>{total.toFixed(2)}</b> KB</span></div>
        <div className="k-chart" data-chart>{MODULES.map(([n, c, s]) => <i key={n} data-size={s} style={{ background: c, flexGrow: s }} />)}</div>
        <ul className="k-modlist">{MODULES.map(([n, c]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul>
      </div>
      <div className="k-card k-fundcard" data-card="sponsors">
        <div className="k-modhead"><h3>Funding goal</h3><span className="k-red">14%</span></div>
        <div className="k-fundbar"><i /></div>
        <div className="k-avatars">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ ["--h" as string]: `${(i * 47) % 360}` }} />)}</div>
        <p>Back the project, <a href="#sponsors">become a backer</a>.</p>
      </div>
      <div className="k-card k-progress" data-progress />
    </div>
  );
}

export function ModLabels() {
  return <div className="k-modlabels" data-modlabels aria-hidden="true" />;
}
