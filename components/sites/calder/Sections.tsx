import { BANNER, FOOT, GOAL, HERO, MENU, PRE, PREFOOT, QUOTES, SERVICES, STATS, STUDIOS, TEAM, TECH, TECH_HEAD, WHY, img } from "./content";
import { Btn, Chev, CornerArrow, Ico, Logo, Mark, Roll, ULink } from "./ui";

/* ---------------------------------------------------------------- preloader */
export function Preloader() {
  return (
    <div className="pre" data-pre aria-hidden="true">
      <div className="pre_load">
        <svg className="pre_svg" viewBox="0 0 100 100" fill="none">
          <circle className="pre_arc" data-pre-arc cx="50" cy="50" r="46" pathLength={100} />
        </svg>
        <div className="pre_mark" data-pre-mark><Mark /></div>
      </div>
      <div className="pre_txt">
        {PRE.map((t) => <p className="p2" data-pre-t key={t}>{t}</p>)}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- header + overlays */
export function Header() {
  const [first, ...rest] = STUDIOS;
  return (
    <header className="hdr is-hero" data-hdr>
      <div className="hdr_l"><Logo /></div>
      <nav className="hdr_mid" aria-label="Main">
        <button className="hbtn h-menu" data-open="menu" aria-label="Open menu">
          <span className="hm_lab"><Roll cls="c2">Menu</Roll></span>
          <i className="hm_ico"><span>{Ico.burger}</span><span>{Ico.burger}</span></i>
          <i className="hm_x">{Ico.cross}</i>
        </button>
        <button className="hbtn h-svc" data-open="svc"><span className="c2">Services</span><Chev /></button>
      </nav>
      <div className="hdr_r">
        <a className="hbtn h-pat c2" href="#book" data-open="book"><span>Patient form</span><CornerArrow /></a>
        <div className="phones">
          <a className="hbtn phones_btn c2" href={`tel:${first.phone}`} data-title={first.name}><span>{first.phone}</span><Chev /></a>
          <div className="phones_list">
            {rest.map((s) => (
              <a className="phones_item c2" key={s.name} href={`tel:${s.phone}`} data-title={s.name}><Roll>{s.phone}</Roll></a>
            ))}
          </div>
        </div>
        <Btn label="Book A Call" className="hbook" open="book" />
      </div>
      <div className="hdr_mob">
        <button className="rbtn is-light" data-open="phones" aria-label="Call a studio"><i>{Ico.phone}</i></button>
        <button className="rbtn is-dark" data-open="menu" aria-label="Open menu"><i className="rb_b">{Ico.burger}</i><i className="rb_x">{Ico.cross}</i></button>
      </div>
    </header>
  );
}

export function Overlays() {
  return (
    <>
      {/* full-screen menu */}
      <div className="menu" data-menu aria-hidden="true">
        <div className="menu_box" data-menu-box>
          <div className="menu_in">
            <div className="menu_l">
              <div className="socials">
                <a className="circ" href="#" aria-label="Instagram"><i>{Ico.insta}</i></a>
                <a className="circ" href="#" aria-label="LinkedIn"><i>{Ico.linked}</i></a>
              </div>
              <ul className="menu_small">
                {MENU.small.map((t) => <li key={t}><a className="clink c3" href="#book" data-open={t === "FAQ" ? undefined : "book"}><span>{t}</span><CornerArrow /></a></li>)}
              </ul>
            </div>
            <div className="menu_r">
              <div className="menu_svc" data-mi>
                <p className="h3">Services:</p>
                <div className="menu_thumbs">
                  {SERVICES.map((s) => (
                    <a className="mthumb" href="#services" key={s.a} data-close>
                      <span className="mthumb_i"><img src={img(s.menu)} alt="" loading="lazy" /></span>
                      <span className="c2">{s.a} {s.b}</span>
                    </a>
                  ))}
                </div>
              </div>
              <ul className="menu_pages">
                {MENU.pages.map((p) => (
                  <li key={p} data-mi><a className="plink h3" href={p === "Technology" ? "#technology" : "#top"} data-close><span>{p}</span><span aria-hidden="true">{p}</span></a></li>
                ))}
              </ul>
            </div>
            {/* phone layout */}
            <div className="menu_mob">
              <ul className="mm_links">
                <li data-mi><a className="h3" href="#top" data-close>About Us</a></li>
                <li data-mi><button className="h3 mm_svc" data-mm-svc>Services <Chev /></button>
                  <div className="mm_sub">{SERVICES.map((s) => <a key={s.a} className="p2" href="#services" data-close>{s.a} {s.b}</a>)}</div>
                </li>
                <li data-mi><a className="h3" href="#top" data-close>Laboratory</a></li>
                <li data-mi><a className="h3" href="#technology" data-close>Technology</a></li>
                <li data-mi><a className="h3" href="#contact" data-close>Contact</a></li>
              </ul>
              <div data-mi><Btn label="Book a Call" open="book" /></div>
              <div className="mm_bot">
                <div className="mm_small"><a className="p2 u" href="#book" data-open="book">Patient form</a><a className="p2 u" href="#">FAQ</a></div>
                <div className="socials is-c">
                  <a className="circ" href="#" aria-label="Instagram"><i>{Ico.insta}</i></a>
                  <a className="circ" href="#" aria-label="LinkedIn"><i>{Ico.linked}</i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* services dropdown */}
      <div className="sdrop" data-sdrop aria-hidden="true">
        <div className="sdrop_bg" data-close />
        <div className="sdrop_panel">
          <button className="sdrop_x c2" data-close><span>Services</span><i>{Ico.cross}</i></button>
          <div className="sdrop_list">
            {SERVICES.map((s) => (
              <a className="sitem" href="#services" key={s.a} data-close>
                <span className="sitem_i"><img src={img(s.menu)} alt="" loading="lazy" /></span>
                <span className="c3">{s.a} {s.b}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* phone: studio cards */}
      <div className="mph" data-mph aria-hidden="true">
        <div className="mph_bg" data-close />
        <div className="mph_top"><Btn label="Book a Call" open="book" className="is-ghost" /><button className="rbtn is-light" data-close aria-label="Close"><i>{Ico.cross}</i></button></div>
        <div className="mph_cards">
          {STUDIOS.map((s) => (
            <a className="mph_card" key={s.name} href={`tel:${s.phone}`}>
              <span className="c3">{s.name}</span>
              <span className="h4">{s.phone}</span>
              <span className="mph_hours">{s.hours.map(([d, h]) => <span key={d}><span className="c3 o5">{d}</span><span className="c3">{h}</span></span>)}</span>
            </a>
          ))}
        </div>
      </div>

      {/* book a call */}
      <div className="book" data-book aria-hidden="true" role="dialog" aria-label="Book a call">
        <div className="book_bg" data-close />
        <div className="book_card">
          <button className="book_x" data-close aria-label="Close"><i>{Ico.cross}</i></button>
          <p className="h4">Book a call with <i>Calder</i></p>
          <p className="p2 o6 book_sub">Leave your details and a coordinator from your nearest studio will call you back within one working day.</p>
          <BookForm light />
        </div>
      </div>
    </>
  );
}

function BookForm({ light = false, id = "bk" }: { light?: boolean; id?: string }) {
  return (
    <form className={`form${light ? " is-light" : ""}`} data-form onSubmit={(e) => e.preventDefault()}>
      <p className="c2 o4">Choose your studio:</p>
      <div className="form_radios">
        {STUDIOS.map((s, i) => (
          <label className="radio c2" key={s.name}><input type="radio" name={`${id}-loc`} defaultChecked={i === 0} /><i /><span>{s.name}</span></label>
        ))}
      </div>
      <div className="form_row">
        <input className="field" placeholder="Name" aria-label="Name" />
        <input className="field" placeholder="Phone number" aria-label="Phone number" inputMode="tel" />
      </div>
      <div className="form_row">
        <input className="field is-wide" placeholder="Message" aria-label="Message" />
        <button className="form_go" type="submit" aria-label="Send"><i>{Ico.send}</i></button>
      </div>
      <p className="form_ok c2" data-form-ok>Thank you. This is a design replica, so nothing was sent.</p>
    </form>
  );
}

/* ---------------------------------------------------------------- hero */
function Hero() {
  const films = ["hero.jpg", "film1.jpg", "film2.jpg", "film3.jpg"];
  return (
    <section className="hero" id="top" data-zone="hero">
      <div className="hero_pin" data-hero-pin>
        <div className="hero_left"><div className="hero_shade" data-hero-shade /></div>
        <h1 className="hero_title h1" data-hero-title aria-label={`${HERO.l1} ${HERO.l2a} ${HERO.l2b}`}>
          <span className="hl1"><span className="ln" data-ln>{HERO.l1}</span></span>
          <span className="hl2">
            <span className="hl2a"><span className="ln" data-ln>{HERO.l2a}</span></span>
            <span className="hl2b"><i className="ln" data-ln>{HERO.l2b}</i></span>
          </span>
        </h1>
        <p className="hero_tag hero_tag-m h5" data-hin>{HERO.tagA}<br /><i>{HERO.tagB}</i></p>
        <div className="hero_based" data-hin data-hero-fade>
          <p className="c3 o6">Based in:</p>
          <ul>{STUDIOS.map((s) => <li key={s.name} className="p2">{s.name}</li>)}</ul>
        </div>
        <div className="hero_panel" data-hero-panel>
          <div className="hero_media" data-hero-media>
            {films.map((f, i) => (
              <div className="hero_film" key={f} data-film style={{ opacity: i === 0 ? 1 : 0 }}>
                <img src={img(f)} alt={i === 0 ? "A woman laughing, her smile in soft focus" : ""} />
              </div>
            ))}
            <div className="hero_grad" />
          </div>
          <div className="hero_vp" data-hero-vp>
            <p className="hero_tag hero_tag-d h5" data-hin data-hero-fade>{HERO.tagA}<br /><i>{HERO.tagB}</i></p>
            <p className="hero_sci p2" data-hin>{HERO.science[0]}<br />{HERO.science[1]}</p>
            <div className="hero_line h1" data-hero-line aria-hidden="true"><p>{HERO.line}</p></div>
            <div className="hero_labels" data-hero-labels>
              {HERO.labels.map((l) => <p className="p2" key={l}>{l}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- goal */
function Goal() {
  return (
    <section className="goal" data-zone="light">
      <div className="goal_dim" data-goal-dim aria-hidden="true" />
      <div className="goal_top" data-rv>
        <p className="goal_note body">{GOAL.note}</p>
        <div className="avatars">
          {["a1.jpg", "a2.jpg", "a3.jpg"].map((a) => <span className="av" key={a}><img src={img(a)} alt="" loading="lazy" /></span>)}
          <span className="av av-more h5">{GOAL.more}</span>
        </div>
      </div>
      <div className="goal_main">
        <div className="goal_side">
          <h2 className="goal_lead h3">{GOAL.lead}</h2>
          <div className="goal_stick">
            <div className="goal_photo" data-goal-photo><img src={img("portrait.jpg")} alt="Black and white portrait of a clinician adjusting his tie" loading="lazy" /></div>
          </div>
        </div>
        <div className="goal_body">
          <p className="goal_text h3" data-goal-text><span className="goal_lead-m">{GOAL.lead} </span><span data-fill>{GOAL.text}</span></p>
          <div className="goal_mobmeta">
            <div className="avatars">
              {["a1.jpg", "a2.jpg", "a3.jpg"].map((a) => <span className="av" key={a}><img src={img(a)} alt="" loading="lazy" /></span>)}
              <span className="av av-more h5">{GOAL.more}</span>
            </div>
            <p className="body">{GOAL.note}</p>
          </div>
          <Btn label={GOAL.cta} dark className="goal_btn" href="#top" />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- services */
function Services() {
  return (
    <section className="svc" id="services" data-zone="dark">
      <div className="svc_pin" data-svc-pin>
        <div className="svc_frame" data-stack>
          {SERVICES.map((s, i) => (
            <div className="svc_box" key={s.a}><img src={img(s.img)} alt={`${s.a} ${s.b}`} loading={i ? "lazy" : undefined} /></div>
          ))}
        </div>
        <div className="svc_shade" />
        <div className="svc_titles">
          {SERVICES.map((s, i) => (
            <h3 className={`svc_title h1${i === 0 ? " is-on" : ""}`} key={s.a} data-svc-title>
              <span className="st_m"><i className="st_l">{s.a}</i></span>
              <span className="st_m"><span className="st_l">{s.b}</span></span>
            </h3>
          ))}
        </div>
        <div className="svc_nav">
          <p className="c2">Services:</p>
          <ul>{SERVICES.map((s, i) => <li className={`c2${i === 0 ? " is-on" : ""}`} key={s.a} data-svc-nav>{s.a} {s.b}</li>)}</ul>
        </div>
        <Btn label="Learn More" className="svc_btn" href="#services" />
        <div className="svc_right">
          <p className="c2">Our Solutions:</p>
          <div className="svc_panes">
            {SERVICES.map((s, i) => (
              <div className={`svc_pane${i === 0 ? " is-on" : ""}`} key={s.a} data-svc-pane>
                <p className="p1">{s.desc}</p>
                <div className="svc_row">
                  <div className="svc_thumb"><img src={img(s.thumb)} alt="" loading="lazy" /></div>
                  <ul className="svc_list">
                    {s.items.map((it) => <li key={it}><a className="slink c2" href="#services"><span>{it}</span><CornerArrow /></a></li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* phone layout */}
      <div className="svc_mob">
        <h2 className="h1 svc_mh" data-rv>Our Services</h2>
        {SERVICES.map((s) => (
          <article className="smc" key={s.a}>
            <div className="smc_img"><img src={img(s.img)} alt="" loading="lazy" /></div>
            <div className="smc_body">
              <h3 className="h1"><i>{s.a}</i><br />{s.b}</h3>
              <p className="body o6">{s.desc}</p>
              <Btn label="Learn More" href="#services" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- banner + technology */
function Technology() {
  return (
    <>
      <section className="banner" data-zone="dark" data-banner>
        <div className="banner_media" data-banner-media><img src={img("tech.jpg")} alt="A clinician talking a patient through her scan in a bright treatment room" loading="lazy" /></div>
        <div className="banner_labels">
          <p className="p2">{BANNER.l}</p>
          <p className="p2 a-c"><span className="o6">{BANNER.cTop}</span><br />{BANNER.c}</p>
          <p className="p2 a-r">{BANNER.r}</p>
        </div>
      </section>
      <section className="tech" id="technology" data-zone="light">
        <h2 className="tech_head h1" aria-label={`${TECH_HEAD.l1} ${TECH_HEAD.l2a} ${TECH_HEAD.l2i} ${TECH_HEAD.l2b} ${TECH_HEAD.l3}`}>
          <span className="th1" data-th1>{TECH_HEAD.l1}</span>
          <span className="th2"><span data-rv>{TECH_HEAD.l2a}</span><span data-rv><i>{TECH_HEAD.l2i}</i> {TECH_HEAD.l2b}</span></span>
          <span className="th3" data-rv>{TECH_HEAD.l3}</span>
        </h2>
        <div className="tech_pin" data-tech-pin>
          <div className="tech_count"><span className="tc_n h4"><span data-tcount>01</span></span><span className="c2">/ {String(TECH.length).padStart(2, "0")}</span></div>
          <div className="tech_imgs">
            {TECH.map((t, i) => <div className="tech_img" key={t.name} data-timg style={{ opacity: i ? 0 : 1 }}><img src={img(t.img)} alt={t.name} loading="lazy" /></div>)}
          </div>
          <div className="tech_listw">
            <p className="c3 tech_lab">Technology</p>
            <div className="tech_win">
              <ul className="tech_list" data-tlist>
                {TECH.map((t) => (
                  <li className="tech_row" key={t.name} data-trow>
                    <span className="h4">{t.name}</span>
                    <ULink href="#technology" under className="c3">Learn More</ULink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="tech_mob" data-tmob>
          <div className="tm_view"><div className="tm_track" data-tm-track>
            {TECH.map((t) => <div className="tm_slide" key={t.name}><img src={img(t.img)} alt={t.name} loading="lazy" /></div>)}
          </div></div>
          <p className="h4 tm_name" data-tm-name>{TECH[0].name}</p>
          <ULink href="#technology" under className="c3 tm_more">Learn more</ULink>
          <div className="tm_nav">
            <button className="rbtn is-sand is-lg" data-tm="-1" aria-label="Previous">{Ico.arrowL}</button>
            <span className="c3"><span data-tm-n>01</span> / {String(TECH.length).padStart(2, "0")}</span>
            <button className="rbtn is-sand is-lg" data-tm="1" aria-label="Next">{Ico.arrowR}</button>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------------------------------------------------------- team */
function Team() {
  return (
    <section className="team" data-zone="dark" data-team>
      <div className="team_pin" data-team-pin>
        <div className="team_media" data-team-media><img src={img("team.jpg")} alt="Three clinicians in blue coats, arms folded, smiling" loading="lazy" /></div>
        <div className="team_fade" data-team-fade />
        <h2 className="team_title" data-team-title>{TEAM.title}</h2>
        <div className="team_people" data-team-people>
          {TEAM.people.map((p) => (
            <div className="tp" key={p.name}>
              <p className="p1">{p.name}</p>
              <p className="c3 o4">{p.role} <span className="o6">(sample)</span></p>
              <p className="tp_bio c3" data-team-bio>{p.bio}</p>
            </div>
          ))}
        </div>
        <div className="team_bot" data-team-bot>
          <p className="p1 team_skill">{TEAM.skillA}<br /><span className="o4">{TEAM.skillB}</span></p>
          <div className="team_say">
            <p className="h5 team_typed"><span data-typed>{TEAM.typed[0]}</span><i className="caret" /></p>
            <Btn label={TEAM.cta} href="#top" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- why choose us */
function Why() {
  return (
    <section className="why" data-zone="dark">
      <div className="why_pin" data-why-pin>
        <svg className="why_rings" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle data-ring cx="520" cy="560" r="440" pathLength={100} />
          <circle data-ring cx="920" cy="560" r="440" pathLength={100} />
        </svg>
        <h2 className="why_head h1" aria-label={`${WHY.a1}${WHY.ai} ${WHY.b1}${WHY.bi} ${WHY.c}`}>
          <span className="w1" data-w>{WHY.a1}<i>{WHY.ai}</i></span>
          <span className="wcap c3" data-w>Why<br />choose us?</span>
          <span className="w2" data-w>{WHY.b1}<i>{WHY.bi}</i></span>
          <span className="w3" data-w>{WHY.c}</span>
        </h2>
      </div>
      <div className="why_stats" data-stats>
        <svg className="bowl" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="716" cy="-12" r="748" data-bowl pathLength={100} /></svg>
        {STATS.map((s, i) => (
          <div className={`bub ${s.c}`} key={s.l} data-bub={i}>
            <span className="h4">{s.n}</span>
            <span className="c3">{s.l}</span>
          </div>
        ))}
        <p className="stats_note c3 o4">Figures are sample content.</p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- testimonials */
function Testimonials() {
  return (
    <section className="testi" data-zone="dark" data-testi>
      <div className="testi_l">
        <p className="c2">Testimonials</p>
        <ul>
          {QUOTES.map((q, i) => (
            <li key={q.t}><button className={`tbtn c3${i === 0 ? " is-on" : ""}`} data-tq={i}>
              <svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.5" pathLength={100} /></svg>
              <span>{q.t}</span>
            </button></li>
          ))}
        </ul>
      </div>
      <div className="testi_r">
        <div className="testi_qs">
          {QUOTES.map((q, i) => (
            <figure className={`tq${i === 0 ? " is-on" : ""}`} key={q.t} data-tqp>
              <p className="c3 o4 tq_tag">Sample review</p>
              <blockquote className="p1">&ldquo; {q.q} &rdquo;</blockquote>
              <figcaption className="c3 o4">{q.a}</figcaption>
            </figure>
          ))}
        </div>
        <div className="tq_nav">
          <button className="rbtn is-line is-lg" data-tqs="-1" aria-label="Previous review">{Ico.arrowL}</button>
          <span className="c3"><span data-tq-n>01</span> / {String(QUOTES.length).padStart(2, "0")}</span>
          <button className="rbtn is-line is-lg" data-tqs="1" aria-label="Next review">{Ico.arrowR}</button>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- pre-footer + footer */
function Footer() {
  return (
    <>
      <section className="pf" data-zone="dark" data-pf>
        <div className="pf_media" data-pf-media><img src={img("silhouette.jpg")} alt="Silhouette of a man in profile against a pale grey light" loading="lazy" /></div>
        <h2 className="pf_head h1" aria-label={`${PREFOOT.r1} ${PREFOOT.l1}${PREFOOT.li} ${PREFOOT.r2}${PREFOOT.ri}`}>
          <span className="pf_r1" data-pfl>{PREFOOT.r1}</span>
          <span className="pf_l" data-pfl>{PREFOOT.l1}<i>{PREFOOT.li}</i></span>
          <span className="pf_cap c2" data-pfl>{PREFOOT.cap[0]}<br />{PREFOOT.cap[1]}</span>
          <span className="pf_r2" data-pfl>{PREFOOT.r2}<i>{PREFOOT.ri}</i></span>
        </h2>
      </section>
      <footer className="ft" id="contact" data-zone="dark">
        <div className="ft_arc" data-arc><span className="ft_cap" data-arc-cap /><Mark className="ft_mark" /></div>
        <div className="ft_body">
          <div className="ft_top">
            <div className="socials">
              <a className="circ" href="#" aria-label="Instagram"><i>{Ico.insta}</i></a>
              <a className="circ" href="#" aria-label="LinkedIn"><i>{Ico.linked}</i></a>
            </div>
            <div className="ft_form">
              <p className="h4">{FOOT.title}<i>{FOOT.ti}</i></p>
              <div className="ft_formw"><BookForm id="ft" /></div>
              <div className="ft_mbtn"><Btn label="Book a Call" open="book" /></div>
            </div>
          </div>
          <div className="ft_cols">
            <div className="ft_col"><p className="c2 o4">Services</p><ul>{SERVICES.map((s) => <li key={s.a}><ULink href="#services" className="p2">{s.a} {s.b}</ULink></li>)}</ul></div>
            <div className="ft_col"><p className="c2 o4">Our Studio</p><ul>{FOOT.clinic.map((c) => <li key={c}><ULink href="#top" className="p2">{c}</ULink></li>)}</ul></div>
            <div className="ft_col ft_locs">
              <p className="c2 o4">Locations</p>
              <div className="ft_loclist">
                {STUDIOS.map((s, i) => (
                  <details className="loc" key={s.name} open={i === 0}>
                    <summary className="p2">{s.name}<Chev /></summary>
                    <p className="c3 o6">{s.addr}</p>
                    <a className="loc_ph p2" href={`tel:${s.phone}`}>{s.phone}</a>
                    <div className="loc_h">{s.hours.map(([d, h]) => <p className="c3" key={d}><span className="o4">{d}</span><span>{h}</span></p>)}</div>
                  </details>
                ))}
              </div>
            </div>
          </div>
          <div className="ft_bot">
            <p className="c3"><span className="o4">Copyright &copy; 2026</span><br />{`Calder Dental Atelier`}</p>
            <p className="c3 ft_legal">{FOOT.legal.map((l, i) => <a key={l} href="#">{l}{i < FOOT.legal.length - 1 ? ", " : ""}</a>)}</p>
            <p className="c3 o6 ft_note">{FOOT.note}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export function Main() {
  return (
    <main>
      <Hero />
      <Goal />
      <Services />
      <Technology />
      <Team />
      <Why />
      <Testimonials />
      <Footer />
    </main>
  );
}
