import { CASES, LABELS, LOGOS, NAV, SERVICES } from "./content";
import { Arrow, Btn, ContactCard, M, TileEl } from "./ui";

const lab = (k: keyof typeof LABELS) => LABELS[k].join("|");

/* ---------------- fixed chrome ---------------- */

export function Loader() {
  return (
    <div className="bb-loader" data-loader="">
      <canvas className="bb-intro" data-intro="" aria-hidden="true" />
      <div className="bb-count mono"><span data-progress="">0</span>%</div>
    </div>
  );
}

const NavIcon = ({ name }: { name: string }) => {
  // 5x5 pixel icons with two flicker frames
  const I: Record<string, string[]> = {
    grid: ["10101", "00000", "10101", "00000", "10101"], spark: ["00100", "00100", "11011", "00100", "00100"],
    skull: ["01110", "10101", "11111", "01110", "01010"], bolt: ["00110", "01100", "11110", "00110", "01100"], chat: ["11111", "10001", "11111", "01000", "10000"],
  };
  const rows = I[name] ?? I.grid;
  const cells = (rs: string[], k: string) => rs.flatMap((r, y) => [...r].map((c, x) => (c === "1" ? <rect key={`${k}${x}${y}`} x={x * 2} y={y * 2} width="2" height="2" /> : null)));
  const alt = rows.map((r) => [...r].map((c, i) => (i % 2 ? c : c === "1" ? "0" : "1")).join(""));
  return (
    <span className="nav-ico" data-navico="">
      <svg className="ni-a" viewBox="0 0 10 10">{cells(alt, "a")}</svg>
      <svg className="ni-m" viewBox="0 0 10 10">{cells(rows, "m")}</svg>
    </span>
  );
};

export function Header() {
  return (
    <header className="bb-head" data-head="">
      <div className="pill" data-pill="">
        <i className="pill-bg" />
        <div className="pill-top">
          <a href="#top" className="pill-logo" aria-label="Bonebox home"><canvas data-icon="" width="72" height="72" /></a>
          <div className="pill-msg mono" data-msg="" aria-live="polite" />
          <button className="pill-tog" data-menu-tog="" aria-label="Open menu" aria-expanded="false"><i /><i /><i /></button>
        </div>
        <div className="pill-body" data-menu-body="">
          <div className="pill-inner">
            <nav className="pill-nav" data-menu-nav="">
              {NAV.map((n) => n.sub ? (
                <div className="nav-dd" key={n.t} data-dd="">
                  <button className="nav-i" data-nav-i=""><i className="nav-bk" /><i className="nav-ln" /><NavIcon name={n.icon} /><span>{n.t}</span><span className="dd-ico"><i /><i /><i /><i /><i /></span></button>
                  <div className="dd-body" data-dd-body="">{n.sub.map((s) => <a href="#work" className="nav-c" key={s} data-nav-i=""><i className="nav-bk" /><i className="nav-ln" /><i className="nav-dot" /><span>{s}</span></a>)}</div>
                </div>
              ) : (
                <a href={n.t === "Work" ? "#work" : n.t === "Contact" ? "#contact" : "#about"} className="nav-i" key={n.t} data-nav-i="" data-close-menu=""><i className="nav-bk" /><i className="nav-ln" /><NavIcon name={n.icon} /><span>{n.t}</span></a>
              ))}
            </nav>
            <form className="pill-form" data-form="" noValidate>
              <div className="pf-line"><i data-pf-line="" /></div>
              {[
                { id: "name", q: "What should we call you?" }, { id: "email", q: "Where can we reach you?", type: "email" },
                { id: "company", q: "Which company is this for?", opt: true }, { id: "message", q: "What is the hard part?", area: true },
              ].map((f, i) => (
                <label className="pf-f" key={f.id} data-pf="" data-i={i}>
                  <span className="pf-q">{f.q}{f.opt && <em> (optional)</em>}</span>
                  {f.area ? <textarea rows={3} name={f.id} required /> : <input name={f.id} type={f.type ?? "text"} required={!f.opt} autoComplete="off" />}
                </label>
              ))}
              <div className="pf-done" data-pf-done=""><b>Received.</b> This is sample content, so nothing was sent anywhere. In real life we would reply within a day.</div>
            </form>
            <div className="pill-btns" data-menu-btns="">
              <Btn className="pb-deck" arrow={false} data={{ "data-reel-open": "" }}>Our showreel</Btn>
              <div className="pb-row">
                <Btn fill arrow={false} href="#contact" data={{ "data-close-menu": "" }}>Book a call</Btn>
                <Btn fill arrow={false} data={{ "data-form-open": "" }}>Start a project</Btn>
              </div>
            </div>
            <div className="pill-btns pf-btns" data-form-btns="">
              <button type="button" className="btn" data-pf-cancel=""><i className="btn-bg" /><span className="btn-t">Cancel</span></button>
              <button type="button" className="btn btn-fill" data-pf-next=""><i className="btn-bg" /><span className="btn-t">Next</span></button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Stack() {
  return (
    <aside className="bb-stack" data-stack="">
      <ContactCard text="GET IN TOUCH" href="#contact" />
      <div className="sitem" data-sitem="hero">
        <i className="sitem-bg" />
        <button className="sitem-h" data-sitem-tog=""><M>THIS IS US</M><span className="pm">( <b className="pm-p">+</b><b className="pm-m">-</b> )</span></button>
        <div className="sitem-b"><button className="sitem-media sm-reel" data-reel-open="" aria-label="Play showreel"><canvas data-mini-film="" width="272" height="400" /><span className="sm-play mono">PLAY</span></button></div>
      </div>
      <div className="sitem" data-sitem="services">
        <i className="sitem-bg" />
        <button className="sitem-h" data-sitem-tog=""><M>OUR DECK</M><span className="pm">( <b className="pm-p">+</b><b className="pm-m">-</b> )</span></button>
        <div className="sitem-b"><a href="#services" className="sitem-media sm-deck" data-deck="">
          <i className="deck-c deck-3" /><i className="deck-c deck-2" />
          <span className="deck-c deck-1"><b>SMALL CREW.<br />STRONG BONES.<br />NO FILLER.</b><em><img src="/bonebox/beard.jpg" alt="" /><img src="/bonebox/lad.jpg" alt="" /><img src="/bonebox/redhead.jpg" alt="" /></em></span>
        </a></div>
      </div>
      <div className="sitem" data-sitem="culture">
        <i className="sitem-bg" />
        <button className="sitem-h" data-sitem-tog=""><M>OUR CONFERENCE TALK</M><span className="pm">( <b className="pm-p">+</b><b className="pm-m">-</b> )</span></button>
        <div className="sitem-b"><button className="sitem-media sm-talk" data-reel-open="" aria-label="Play talk"><img src="/bonebox/code.jpg" alt="" /><span className="sm-play mono">PLAY</span></button></div>
      </div>
    </aside>
  );
}

export function Bar() {
  return (
    <div className="bb-bar" data-bar="">
      <div className="bar-in">
        <i className="bar-ln" data-bar-ln="" />
        <M className="b-1">18 BONEHEADS</M>
        <M className="b-2">LISBON BASED</M>
        <div className="b-clock mono" data-clock=""><span data-c="bl" /><i data-c="ball" /><span data-c="h" /><span data-c="c1" /><span data-c="m" /><span data-c="c2" /><span data-c="s" /><span data-c="br" /></div>
        <M className="b-4">FOLLOW US</M>
        <a href="#" className="b-5 mono soc"><M>INSTAGRAM</M><b>+</b></a>
        <a href="#" className="b-6 mono soc"><M>LINKEDIN</M><b>+</b></a>
        <button className="b-7 mono lang" data-lang=""><span>EN</span><i><b /></i><span>PT</span></button>
      </div>
    </div>
  );
}

export function CursorLabel() {
  return <div className="bb-cl" data-cl="" aria-hidden="true"><div className="cl-in mono"><span data-cl-t="" /></div></div>;
}

export function WorkButton() {
  const tags = ["All", "Branding", "Campaign", "Corporate", "Experience", "Portfolio"];
  return (
    <div className="bb-work" data-work="">
      <div className="work-pop" data-work-pop="">{tags.map((t) => <button key={t} className={`tag tag-b ${t === "All" ? "on" : ""}`} data-filter={t}>{t}</button>)}</div>
      <button className="work-btn mono" data-work-btn=""><i className="work-bg" />WORK <span className="pm">( <b className="pm-p">+</b><b className="pm-m">-</b> )</span></button>
    </div>
  );
}

export function Reel() {
  return (
    <div className="bb-reel" data-reel="" aria-hidden="true">
      <canvas data-reel-c="" />
      <button className="reel-x" data-reel-close="" aria-label="Close showreel"><i /><i /></button>
      <div className="reel-ctl mono">
        <i className="reel-ln"><b data-reel-pr="" /></i>
        <button data-reel-pp="">PAUSE</button>
        <span className="reel-t"><span data-reel-cur="">[ 0:00 ]</span> <span data-reel-dur="">0:18</span></span>
        <span className="reel-clip" data-reel-clip="">EYE</span>
      </div>
    </div>
  );
}

/* ---------------- page ---------------- */

export function Main() {
  return (
    <main className="bb-main" id="top">
      <section className="s-hero" data-sec="hero" data-labels={lab("hero")} data-ico="mark">
        <div className="hero-in grid">
          <div className="hero-l">
            <M className="hero-tag">[ WE ARE BONEBOX ]</M>
            <h1 className="h1" data-rv="">A digital agency that builds brands with a backbone.</h1>
          </div>
          <p className="hero-p body-md" data-rv="">We strip brands, products and platforms back to what holds them up, then build them stronger. Fewer layers, more structure, and a team that treats every launch like its own.</p>
        </div>
      </section>

      <section className="s-cases" id="work" data-sec="cases" data-labels={lab("cases")} data-ico="mark">
        <div className="cases-head grid">
          <h2 className="h2" data-rv="" data-indent="" data-label="STRUCTURE FIRST">We work with brands that would rather be remembered than liked. A few projects we built to last, and people still use every day.</h2>
          <M className="cases-tag">[ SELECTED WORK ]</M>
        </div>
        <div className="cases-list" data-cases="" data-label="CLICK TO OPEN">
          {CASES.map((c) => (
            <div className="case" key={c.slug} data-case={c.slug} data-tags={c.tags.join("|")} role="button" tabIndex={0} aria-expanded="false">
              <i className="case-ln" />
              <div className="case-top">
                <div className="case-title">
                  <div className="h6">{c.name}</div>
                  <div className="case-btns" data-case-btns="">
                    <Btn>View case</Btn>
                    {c.site && <Btn>Visit site</Btn>}
                  </div>
                </div>
                <div className="case-tags">{c.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                <div className="case-pm mono">( <span className="cv" data-view="">VIEW</span><i className="cgap" data-gap="" /><b className="pm-p">+</b><b className="pm-m">-</b> )</div>
                <div className="case-desc" data-desc=""><p className="body-rg" data-desc-p="">{c.text}</p></div>
              </div>
              <div className="case-strip" data-strip="">{c.tiles.map((t, i) => <div className={`slot slot-${t.w}`} key={i} data-slot-a=""><TileEl t={t} alt={`${c.name} sample work ${i + 1}`} /></div>)}</div>
              <div className="case-content" data-content=""><div className="case-slider" data-slider="">{c.tiles.map((t, i) => <div className={`slot slot-${t.w}`} key={i} data-slot-b="" />)}</div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="s-services" id="services" data-sec="services" data-labels={lab("services")} data-ico="skull">
        <div className="sv-in">
          <h2 className="display" data-rv="">What we do.</h2>
          <div className="sv-tags">{SERVICES.map((s) => <Btn key={s.key}>{s.key}</Btn>)}</div>
          <p className="sv-p body-lg" data-rv="">We build brands with a spine, digital work that holds up under real traffic and growth programmes that keep paying rent. Strategy, design, code and media sit at one table, so nothing gets lost between the people who plan it and the people who ship it.</p>
          <i className="sv-ln" />
          <div className="sv-row">
            <div className="sv-call"><span className="body-rg">TLDR; we do plenty. The fastest route is a call:</span><ContactCard text="+351 21 000 0000" dark href="#contact" /></div>
            <div className="sv-cols" data-svcols="">
              {SERVICES.map((s) => (
                <div className="sv-col" key={s.key}>
                  <M>{`[ ${s.key.toUpperCase()} ]`}</M>
                  <ul>{s.items.map((i) => <li key={i} className="body-rg">{i}</li>)}</ul>
                  <Btn className="sv-colbtn">{s.key}</Btn>
                </div>
              ))}
            </div>
            <div className="sv-scroll"><i data-svbar="" /></div>
          </div>
        </div>
      </section>

      <section className="s-logos" data-sec="logos" data-labels={lab("logos")} data-ico="mark">
        <M className="lg-tag">[ BRAVE CLIENTS ]</M>
        <div className="lg-wrap">
          <i className="lg-ln" />
          <span className="tag tag-b lg-good">GOOD COMPANY</span>
          <div className="lg-track" data-marquee="">
            {[0, 1].map((k) => (
              <div className="lg-set" key={k} aria-hidden={k === 1}>
                {LOGOS.map((l, i) => <span className={`lg lg-${i}`} key={l}>{l}</span>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="s-culture" id="about" data-sec="culture" data-labels={lab("culture")} data-ico="bone">
        <div className="cu-in grid">
          <div className="cu-l">
            <div className="cu-pics">
              <div className="cu-pic" data-px=""><img src="/bonebox/lounge.jpg" alt="The Bonebox studio lounge" /></div>
              <div className="cu-pic" data-px=""><img src="/bonebox/desk.jpg" alt="A team working at one long table" /></div>
            </div>
            <M className="cu-cap">BUILT IN AN OLD BAKERY IN LISBON</M>
            <p className="h3 cu-p" data-rv="" data-indent="">We are a small crew with strong opinions and soft hearts. No egos, no theatre. We say what we think, help each other through the hard parts and leave every project better than we found it. Good culture is the skeleton everything else hangs on.</p>
            <Btn className="cu-btn">Our culture</Btn>
          </div>
          <div className="cu-r"><div className="cu-big" data-px=""><img src="/bonebox/crew.jpg" alt="Three people laughing over laptops" /></div></div>
        </div>
      </section>

      <footer className="s-foot" id="contact" data-sec="footer" data-labels={lab("footer")} data-ico="mark">
        <div className="ft-l">
          <h2 className="display" data-rv="" data-label="NO WARM-UP">Give us a hard one.</h2>
          <ContactCard text="+351 21 000 0000" dark href="#contact" />
        </div>
        <div className="ft-r">
          <M>[ START HERE ]</M>
          <p className="body-md" data-rv="">Tell us what keeps breaking, what nobody has tried yet or what you want people to feel. We answer within a day.</p>
          <div className="ft-btns"><Btn data={{ "data-form-open": "" }}>Start a project</Btn><Btn href="#contact">Book a call</Btn></div>
          <p className="ft-note mono">Design replica of lamalama.com for study. Bonebox is fictional; all names, prices and copy are sample content. Photos from Unsplash.</p>
          <div className="ft-lang mono"><span>EN</span><i><b /></i><span>PT</span></div>
        </div>
      </footer>
    </main>
  );
}

export { Arrow };
