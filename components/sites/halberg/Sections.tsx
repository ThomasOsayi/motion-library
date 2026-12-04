import type { ReactNode } from "react";
import { NotchCorner } from "@/lib/patterns/notch-card";
import { AWARDS, BENEFIT, COOKIE, CTA_INTL, CTA_MEET, FOOTER, HERO, INSIGHTS, JOIN, MEDIA, NAV, PEOPLE, PRACTICE, PRINCIPLES, SECTORS, SOLUTIONS, TEAM, WHY } from "./content";
import { Award, Ico, Logo, Wordmark } from "./ui";

const Dot = ({ children, href = "#" }: { children: string; href?: string }) => (
  <a className="link_dot" href={href}><span>{children}</span></a>
);

/* ---------------- header: fixed logo, nav pill with mega dropdown, phone pill menu ---------------- */
export function Chrome() {
  return (
    <>
      <div className="logo" data-logo>
        <a href="#top" aria-label="Halberg Lowe, back to top"><Logo /></a>
      </div>
      <nav className="nav" aria-label="Main">
        <ul className="nav_list">
          {NAV.map((n) => (
            <li key={n.label} className={n.label === "Expertise" ? "has_sub" : ""}>
              <a href={n.label === "Contact" ? "#contact" : "#"}>{n.label}</a>
              {n.label === "Expertise" && (
                <div className="sub">
                  <div className="sub_col">
                    <a className="sub_all" href="#">All practice areas →</a>
                    <ul>{PRACTICE.map((p) => <li key={p}><a href="#">{p}</a></li>)}</ul>
                  </div>
                  <div className="sub_col">
                    <a className="sub_all" href="#">All sectors →</a>
                    <ul>{SECTORS.map((p) => <li key={p}><a href="#">{p}</a></li>)}<li className="sub_hl"><a href="#">International</a></li></ul>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
        <a className="lang" href="#">DE</a>
        <a className="nav_wm" href="#top" aria-label="Halberg Lowe"><Wordmark /></a>
      </nav>
      <div className="mnav" data-mnav>
        <button className="mnav_bar" data-mnav-btn aria-expanded="false" aria-label="Open menu">
          <Wordmark />
          <span className="mnav_ico mnav_ico--open">{Ico.burger}</span>
          <span className="mnav_ico mnav_ico--close">{Ico.close}</span>
        </button>
        <div className="mnav_panel">
          <ul>
            {NAV.map((n) => (
              <li key={n.label}><a href="#">{n.label}</a>{n.sub && <span className="mnav_arrow">{Ico.down}</span>}</li>
            ))}
          </ul>
          <a className="lang" href="#">DE</a>
        </div>
      </div>
    </>
  );
}

/* ---------------- sections ---------------- */
export function Hero() {
  return (
    <section className="hero sec" id="top" data-hero>
      <div className="hero_c">
        <div className="hero_img" data-hero-img>
          <img src="/halberg/hero.jpg" alt="Partner in a navy suit in a bright meeting room" data-hero-photo />
        </div>
        <div className="hero_t" data-hero-text>
          <div className="hero_ti">
            <p className="eyebrow">{HERO.eyebrow}</p>
            <h1 className="t-big">{HERO.title[0]}<br />{HERO.title[1]}</h1>
            <p className="hero_sub">{HERO.sub}</p>
          </div>
          <div className="hero_mcorner" data-notch-card>
            <NotchCorner bite="var(--mbite)" radius="var(--r-big)" bg="var(--page)" circle="var(--mcircle)" circleColor="var(--yellow)" />
          </div>
        </div>
        <div className="hero_dcorner" data-notch-card>
          <NotchCorner bite="var(--bite)" radius="var(--r-big)" bg="var(--page)" circle="var(--circle)" circleColor="var(--yellow)" />
        </div>
      </div>
    </section>
  );
}

export function TwoCol({ title, body, link, small }: { title: ReactNode; body: string; link?: string; small?: boolean }) {
  return (
    <section className="sec twocol" data-rv-block>
      <div className="g10">
        <h2 className="t-head col_l" data-rv>{title}</h2>
        <div className="col_r" data-rv>
          <p className={small ? "t-body" : "t-body"}>{body}</p>
          {link && <p className="mt"><Dot>{link}</Dot></p>}
        </div>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="sec why" data-why>
      <div className="why_left">
        <div className="g10"><div className="why_text" data-why-text><h2 className="t-head">{WHY.title}</h2><p className="t-body mt">{WHY.sub}</p></div></div>
      </div>
      <div className="why_right" data-why-right>
        <div className="why_bg" />
        <div className="g10 why_circles">
          <ul className="t-small" data-why-list>
            {WHY.items.map((w, i) => (
              <li key={w} className={i === 0 ? "is-active" : ""}><span className="o"><span className="i">{w}</span></span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="why_mtop"><div /></div>
      <div className="why_mbot"><div><div /></div></div>
    </section>
  );
}

export function CtaSquare() {
  return (
    <section className="sec cta">
      <a className="cta_sq t-small" href="#"><span className="dot" />{CTA_INTL}</a>
    </section>
  );
}

export function CtaRound() {
  return (
    <section className="sec cta" id="contact">
      <div className="cta_rd t-small" data-cta-round>
        <a href="#">{CTA_MEET}</a>
        <span className="cta_rd_co"><span className="cta_rd_c" /></span>
      </div>
    </section>
  );
}

export function Solutions() {
  return (
    <section className="sec sol">
      <div className="sol_c">
        <div className="sol_img"><img src="/halberg/solutions.jpg" alt="Associate in a blue shirt in a warm, dim office" data-scale /></div>
        <div className="sol_t">
          <div className="sol_ti">
            <h2 className="t-head">{SOLUTIONS.title}</h2>
            <p className="t-body mt">{SOLUTIONS.body}</p>
            <p className="mt"><a className="link_button" href="#">{SOLUTIONS.link}</a></p>
          </div>
        </div>
        <div className="sol_btns">
          {SOLUTIONS.buttons.map((b) => <a key={b} className="fat t-small" href="#"><span className="fat_o">{b}</span></a>)}
        </div>
      </div>
    </section>
  );
}

const Badge = ({ p }: { p: (typeof PEOPLE)[number] }) => (
  <div className="badge">
    <div className="badge_t">
      {p.name}{p.cred && <><br />{p.cred}</>}
      {p.role && <><br /><span className="badge_r">{p.role}</span></>}
    </div>
    <div className="badge_i"><img src={`/halberg/team/p${p.img}.jpg`} alt="" loading="lazy" /></div>
    <a href="#" aria-label={`${p.name} (sample profile)`} />
  </div>
);

export function Team() {
  const rows = [PEOPLE.slice(0, 6), PEOPLE.slice(6, 12), PEOPLE.slice(12, 18)];
  return (
    <section className="sec team">
      <div className="team_c">
        <div className="g10">
          <h2 className="t-head col_l" data-rv>{TEAM.title[0]}<br />{TEAM.title[1]}</h2>
          <div className="col_r" data-rv>
            <p className="t-body">{TEAM.body}</p>
            <p className="mt"><Dot>{TEAM.link}</Dot> <span className="sample">{TEAM.note}</span></p>
          </div>
        </div>
        <div className="tick_wrap">
          {rows.map((r, i) => (
            <div key={i} className={`tick ${i % 2 ? "to_r" : "to_l"}`} data-tick>
              <div className="tick_l">{r.map((p) => <Badge key={p.name} p={p} />)}</div>
              <div className="tick_l" aria-hidden="true">{r.map((p) => <Badge key={p.name} p={p} />)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section className="sec ins">
      <div className="g10 ins_head">
        <h2 className="t-head col_l" data-rv>{INSIGHTS.title}</h2>
        <div className="col_r" data-rv><Dot>{INSIGHTS.link}</Dot></div>
      </div>
      <div className="ins_tiles" data-tiles>
        {INSIGHTS.items.map((it) => (
          <article key={it.title} className="tile" data-tile data-notch-card>
            <div className="tile_top">
              <a className="tile_img" href="#"><img src={it.img} alt="" loading="lazy" /></a>
              <div className="tile_meta" data-tile-c><span className="mono">{it.date}</span><span>{it.author}</span></div>
              <div className="tile_tags" data-tile-c><span className="tag">{it.tag}</span></div>
              <h3 className="t-tile" data-tile-c><a href="#">{it.title}</a></h3>
            </div>
            <NotchCorner bite="var(--bite)" radius="var(--r-big)" bg="var(--page)" circle="var(--circle)" circleColor="var(--yellow)">
              <a href="#" className="tile_arrow" aria-label={`Read: ${it.title}`}>{Ico.ne}</a>
            </NotchCorner>
          </article>
        ))}
      </div>
      <div className="ins_dots" data-ins-dots>{INSIGHTS.items.map((it, i) => <span key={it.title} className={i === 0 ? "is-on" : ""} />)}</div>
    </section>
  );
}

export function Awards() {
  const list = [...AWARDS.logos, ...AWARDS.logos];
  return (
    <section className="sec logos">
      <div className="logos_c">
        <div className="g10">
          <h2 className="t-head col_l" data-rv>{AWARDS.title}</h2>
          <div className="col_r" data-rv><p className="t-body">{AWARDS.body}</p><p className="mt"><Dot>{AWARDS.link}</Dot></p></div>
        </div>
        <div className="logos_tick tick to_l" data-tick>
          <div className="tick_l">{list.map((l, i) => <Award key={i} {...l} />)}</div>
          <div className="tick_l" aria-hidden="true">{list.map((l, i) => <Award key={i} {...l} />)}</div>
        </div>
      </div>
    </section>
  );
}

export function Principles() {
  const items = [PRINCIPLES.lead, ...PRINCIPLES.items];
  return (
    <section className="sec pr" data-pr>
      <div className="pr_wrap" data-pr-wrap>
        <div className="pr_c">
          <div className="g10 pr_g">
            <div className="pr_text">
              <ul>{items.map((t, i) => <li key={t} className={i === 0 ? "is-active" : ""} data-pr-item><span className="t-head">{t}</span></li>)}</ul>
            </div>
            <div className="pr_cc"><div className="pr_circle" data-pr-circle /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Join() {
  return <TwoCol title={JOIN.title} body={JOIN.body} small />;
}

export function Media() {
  return (
    <section className="sec media">
      <div className="media_g">
        <div className="media_m"><div className="media_img" data-grow><img src="/halberg/media.jpg" alt="Two partners reviewing figures on a laptop" loading="lazy" /></div></div>
        <div className="media_t"><div><p className="t-small">{MEDIA.body}</p><p className="mt2"><Dot>{MEDIA.link}</Dot></p></div></div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot_in">
        <a className="foot_logo" href="#top" aria-label="Halberg Lowe"><Logo /></a>
        <div className="foot_cols">
          {FOOTER.cols.map((c) => (
            <div key={c.h} className="foot_col" data-acc>
              <button className="foot_h" data-acc-btn>{c.h}<span className="foot_ar">{Ico.down}</span></button>
              <ul>{c.items.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <a className="foot_wm" href="#top"><Wordmark /></a>
      </div>
      <p className="foot_note">{FOOTER.note}</p>
    </footer>
  );
}

export function Cookies() {
  return (
    <div className="cookie" data-cookie role="dialog" aria-label="Cookie consent">
      <p>{COOKIE.text}</p>
      <div className="cookie_b">
        <button className="is-accept" data-cookie-ok>{COOKIE.accept}</button>
        <button data-cookie-ok>{COOKIE.decline}</button>
        <button data-cookie-ok>{COOKIE.more}</button>
      </div>
    </div>
  );
}

export function Main() {
  return (
    <main>
      <Hero />
      <TwoCol title={<>{BENEFIT.title[0]}<br />{BENEFIT.title[1]}</>} body={BENEFIT.body} link={BENEFIT.link} />
      <Why />
      <CtaSquare />
      <Solutions />
      <CtaRound />
      <Team />
      <Insights />
      <Awards />
      <Principles />
      <Join />
      <Media />
    </main>
  );
}
