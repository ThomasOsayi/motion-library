// Markup for the Apotheka replica (motion lives in Site.tsx).
import { Fragment } from "react";
import { Illo, Logo, COAST_D, MAP_W, MAP_H, project, type IlloName } from "./art";
import { BANDS, COMMUNITY, FAMILY, FAQ, FOOTER, HERO, LISTINGS, MISSION, NAV_L, NAV_R, NOTE, PLACES, PUSH, REGIONS, STEPS, STRENGTHS } from "./content";

const Arrow = ({ dir = "down" }: { dir?: "down" | "left" | "right" }) => (
  <svg className="ap-ico" viewBox="0 0 18 18" aria-hidden="true" style={{ transform: dir === "left" ? "rotate(90deg)" : dir === "right" ? "rotate(-90deg)" : undefined }}>
    <path d="M9 2v13M3 9.5 9 15.5l6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Close = () => (
  <svg className="ap-ico" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3 3 15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
const Burger = () => (
  <svg className="ap-ico" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4h14M2 9h14M2 14h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
const Social = ({ k }: { k: "in" | "fb" | "ig" }) => (
  <a className="ap-btn ap-btn--round ap-btn--cream" href="#footer" aria-label={k === "in" ? "LinkedIn" : k === "fb" ? "Facebook" : "Instagram"}>
    <svg className="ap-ico" viewBox="0 0 18 18" aria-hidden="true">
      {k === "in" && <><rect x="2" y="2" width="14" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M6 8v4.5M6 5.6v.1M9 12.5V8m0 2c0-1.4 3.4-2.2 3.4.4v2.1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>}
      {k === "fb" && <path d="M10.4 16V9.6h2.1l.3-2.4h-2.4V5.7c0-.7.2-1.2 1.2-1.2h1.3V2.4c-.2 0-1-.1-1.9-.1-1.9 0-3.1 1.1-3.1 3.2v1.7H5.8v2.4h2.1V16z" fill="currentColor" />}
      {k === "ig" && <><rect x="2.5" y="2.5" width="13" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="9" cy="9" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12.9" cy="5.1" r=".9" fill="currentColor" /></>}
    </svg>
  </a>
);
const Socials = () => <div className="ap-socials"><Social k="in" /><Social k="fb" /><Social k="ig" /></div>;

/* title with explicit lines; the last group is wrapped in the highlighter mark */
function Title({ as: Tag = "h2", lines, mark, cls = "ap-xl" }: { as?: "h1" | "h2" | "p"; lines: string[]; mark?: string[]; cls?: string }) {
  return (
    <Tag className={cls} data-mt="">
      {lines.map((l, i) => <Fragment key={i}>{l}{(i < lines.length - 1 || mark) && <br />}</Fragment>)}
      {mark && <strong>{mark.map((m, i) => <Fragment key={i}>{m}{i < mark.length - 1 && <br />}</Fragment>)}</strong>}
    </Tag>
  );
}
function Head({ eyebrow, children, cls = "" }: { eyebrow: string; children: React.ReactNode; cls?: string }) {
  return <div className={`ap-head ${cls}`}><p className="ap-xs" data-rv="">{eyebrow}</p>{children}</div>;
}

export function Loader() {
  return (
    <div className="ap-loader" data-loader aria-hidden="true">
      <span className="ap-loader__l" data-loader-l><i /><b>A</b></span>
    </div>
  );
}

export function Header() {
  return (
    <>
      <header className="ap-header" data-header>
        <div className="ap-header__in">
          <ul className="ap-nav">{NAV_L.map((n) => <li key={n.label}><a className="ap-link" href={n.href}>{n.label}</a></li>)}</ul>
          <a className="ap-header__logo" href="#top" aria-label="Apotheka home"><Logo /></a>
          <ul className="ap-nav ap-nav--r">{NAV_R.map((n) => <li key={n.label}><a className="ap-link" href={n.href}>{n.label}</a></li>)}</ul>
        </div>
        <button className="ap-menubtn ap-btn" data-menu-btn type="button" aria-expanded="false" aria-controls="ap-menu">
          <span className="ap-menubtn__i ap-menubtn__i--o"><Burger /></span><span className="ap-menubtn__i ap-menubtn__i--c"><Close /></span>
          <span data-menu-label>Menu</span>
        </button>
      </header>
      <nav className="ap-menu" id="ap-menu" data-menu aria-hidden="true">
        <Logo className="ap-menu__logo" />
        <ul className="ap-menu__items">{[...NAV_L, ...NAV_R].map((n) => <li key={n.label}><a className="ap-link" href={n.href} data-menu-link>{n.label}</a></li>)}</ul>
        <div className="ap-menu__soc"><p>Find us on</p><Socials /></div>
      </nav>
    </>
  );
}

export function Hero() {
  return (
    <section className="ap-hero" id="top" data-hero>
      <div className="ap-hero__box" data-hero-box>
        <a className="ap-hero__mlogo" href="#top" aria-label="Apotheka"><Logo /></a>
        <div className="ap-hero__copy">
          <p className="ap-xs ap-hero__eyebrow" data-hero-fade>{HERO.eyebrow}</p>
          <Title as="h1" lines={HERO.title} mark={HERO.mark} />
          <p className="ap-hero__body" data-hero-fade>{HERO.body}</p>
          <div className="ap-toggle" data-hero-toggle>
            <span className="ap-toggle__pill" aria-hidden="true" />
            <a className="ap-toggle__b" href="#listings">{HERO.buy}</a>
            <a className="ap-toggle__b" href="#push">{HERO.sell}</a>
          </div>
        </div>
        <div className="ap-hero__hand ap-hero__hand--l" data-pop><div className="ap-hero__lean" data-depth="22" data-float="5"><Illo name="peace" /></div></div>
        <div className="ap-hero__hand ap-hero__hand--r" data-pop><div className="ap-hero__lean" data-depth="-16" data-float="4"><Illo name="thumb" /></div></div>
      </div>
    </section>
  );
}

function Card({ hand, title, body, rev }: { hand?: IlloName; title: string; body: string; rev?: boolean }) {
  return (
    <article className={`ap-card ap-card--h ${rev ? "is-rev" : ""}`}>
      {hand && <div className="ap-card__hand" data-draw><Illo name={hand} /></div>}
      <div className="ap-card__c"><h3 className="ap-m">{title}</h3><p>{body}</p></div>
    </article>
  );
}

export function Mission() {
  return (
    <section className="ap-mission">
      <Head eyebrow={MISSION.eyebrow} cls="is-c"><Title lines={MISSION.title} mark={MISSION.mark} /></Head>
      <ul className="ap-alt" data-alt>
        {MISSION.cards.map((c, i) => <li key={c.title} className="ap-alt__i"><Card hand={c.hand as IlloName} title={c.title} body={c.body} rev={i === 1} /></li>)}
      </ul>
    </section>
  );
}

function Split({ id, eyebrow, lines, mark, cta, hand, cards, faq }: { id: string; eyebrow: string; lines: string[]; mark?: string[]; cta: string; hand: IlloName; cards: { title: string; body: string }[]; faq?: boolean }) {
  return (
    <section className={`ap-split ${faq ? "is-faq" : ""}`} id={id}>
      <div className="ap-split__l">
        <div className="ap-split__sticky">
          <Head eyebrow={eyebrow} cls="is-l">
            <Title lines={lines} mark={mark} />
            <a className="ap-btn ap-btn--pink ap-desk" href={`#${id}`}>{cta}</a>
          </Head>
          <div className="ap-split__hand" data-draw data-count={faq ? undefined : ""}><Illo name={hand} /></div>
        </div>
      </div>
      <div className="ap-split__r">
        <ul className="ap-stack" data-stack>
          {cards.map((c, i) => (
            <li key={c.title} className="ap-stack__i">
              <article className="ap-card ap-card--n">
                <span className="ap-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="ap-card__c"><h3 className="ap-m">{c.title}</h3><p>{c.body}</p></div>
              </article>
            </li>
          ))}
        </ul>
        <div className="ap-mob ap-split__cta"><a className="ap-btn ap-btn--pink" href={`#${id}`}>{cta}</a></div>
      </div>
    </section>
  );
}
export const Steps = () => <Split id="steps" eyebrow={STEPS.eyebrow} lines={STEPS.title} mark={STEPS.mark} cta={STEPS.cta} hand="point" cards={STEPS.cards} />;
export const Faq = () => <Split id="faq" eyebrow={FAQ.eyebrow} lines={FAQ.title} cta={FAQ.cta} hand="question" cards={FAQ.cards} faq />;

export function Push() {
  return (
    <section className="ap-pushs" id="push">
      <div className="ap-head is-c"><p className="ap-m ap-pushs__t" data-rv="">And you?</p></div>
      <ul className="ap-push">
        {PUSH.map((p) => (
          <li key={p.eyebrow} className="ap-card ap-card--pink ap-card--push" data-reveal>
            <div className="ap-push__hand" data-draw><Illo name={p.hand as IlloName} /></div>
            <div className="ap-card__c">
              <p className="ap-xs">{p.eyebrow}</p>
              <h2 className="ap-l">{p.title.map((t, i) => <Fragment key={i}>{t}{i < p.title.length - 1 && <br />}</Fragment>)}</h2>
              <a className="ap-btn ap-btn--cream" href="#listings">{p.cta}</a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const BADGE: Record<string, string> = { Exclusive: "is-violet", New: "is-brown", Turnkey: "is-brown" };
export function Listings() {
  return (
    <section className="ap-ads" id="listings">
      <Head eyebrow="Our current favourites" cls="is-c"><h2 className="ap-xl" data-mt=""><strong>Buy</strong><br />Pharmacies for sale</h2></Head>
      <div className="ap-slider" data-slider>
        <div className="ap-slider__vp" data-slider-vp>
          {LISTINGS.map((l) => (
            <div className="ap-slider__s" key={l.ref} data-slide data-region={l.region} data-band={l.band} data-type={l.type} data-tags={l.tags.join(" ")}>
              <article className="ap-ad">
                <header>{l.badge && <span className={`ap-tag ap-tag--xs ${BADGE[l.badge]}`}>{l.badge}</span>}<span className="ap-tag ap-tag--xs is-line">{l.ref}</span></header>
                <h3 className="ap-s"><a href="#listings" draggable={false}>{l.title}</a></h3>
                <ul><li className="ap-tag ap-tag--xs is-pink">{l.type}</li><li className="ap-tag ap-tag--xs is-pink">{l.area}</li></ul>
                <span className="ap-link ap-ad__more">View listing</span>
              </article>
            </div>
          ))}
        </div>
        <div className="ap-slider__ctrl">
          <button className="ap-btn ap-btn--pink" type="button" data-prev aria-label="Previous listing"><Arrow dir="left" /></button>
          <a className="ap-btn ap-btn--pink" href="#search">See pharmacies for sale</a>
          <button className="ap-btn ap-btn--pink" type="button" data-next aria-label="Next listing"><Arrow dir="right" /></button>
        </div>
      </div>
    </section>
  );
}

export function Filters() {
  return (
    <form className="ap-filters" id="search" data-filters noValidate>
      <h2 className="ap-s ap-filters__t">Looking for something?</h2>
      <label className="ap-field is-half"><span className="ap-field__l">Region</span>
        <span className="ap-select"><select name="region" data-region defaultValue=""><option value="">Select</option>{REGIONS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</select><Arrow /></span>
      </label>
      <label className="ap-field is-half"><span className="ap-field__l">County</span>
        <span className="ap-select"><select name="county" data-county defaultValue=""><option value="">Select</option>{REGIONS.flatMap((r) => r.counties).map((c) => <option key={c} value={c}>{c}</option>)}</select><Arrow /></span>
      </label>
      <fieldset className="ap-field ap-field--checks"><legend className="ap-field__l">Turnover sought</legend>
        <div className="ap-checks">{BANDS.map((b) => <label key={b.id} className="ap-check"><input type="checkbox" name="band" value={b.id} /><span>{b.label}</span></label>)}</div>
      </fieldset>
      <div className="ap-explore is-green">
        <p className="ap-s">Explore by strengths</p>
        <ul>{STRENGTHS.map((s) => <li key={s.id} className="ap-tagin"><input type="checkbox" id={`ap-s-${s.id}`} name="tag" value={s.id} /><label htmlFor={`ap-s-${s.id}`} className="ap-tag">{s.label}</label></li>)}</ul>
      </div>
      <div className="ap-explore is-pink">
        <p className="ap-s">Explore by location type</p>
        <ul>{PLACES.map((s) => <li key={s} className="ap-tagin is-rev"><input type="checkbox" id={`ap-p-${s}`} name="type" value={s} /><label htmlFor={`ap-p-${s}`} className="ap-tag">{s}</label></li>)}</ul>
      </div>
      <footer>
        <button className="ap-btn ap-btn--pink" type="submit">Run the search <span className="ap-count" data-count-out>({LISTINGS.length})</span></button>
        <a className="ap-btn ap-btn--green" href="#listings">See all listings</a>
        <p className="ap-filters__out" data-filter-out role="status" aria-live="polite" />
      </footer>
    </form>
  );
}

export function Resources() {
  const [first, ...rest] = COMMUNITY.posts;
  return (
    <section className="ap-res" id="resources">
      <Head eyebrow={COMMUNITY.eyebrow} cls="is-c">
        <Title as="p" lines={COMMUNITY.title} mark={COMMUNITY.mark} />
        <p className="ap-head__p" data-rv="">{COMMUNITY.body}</p>
      </Head>
      <div className="ap-res__grid">
        <ul className="ap-res__posts">
          <li className="ap-post is-big" data-reveal>
            <a className="ap-post__img ap-post__img--art" href="#resources" aria-label={first.title}><span>On your marks...</span><Illo name="mini" /></a>
            <div className="ap-post__c">
              <div className="ap-tags"><span className="ap-tag ap-tag--s is-violet">{first.tags[0]}</span><span className="ap-tag ap-tag--s is-pink">{first.tags[1]}</span><span className="ap-tag ap-tag--s is-plain">{first.date}</span></div>
              <h3 className="ap-s"><a href="#resources">{first.title}</a></h3>
              <p>{first.body}</p>
              <a className="ap-link is-pink" href="#resources">Read the article</a>
            </div>
          </li>
          {rest.map((p) => (
            <li className="ap-post is-thumb" key={p.title} data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <a className="ap-post__img" href="#resources" tabIndex={-1}><img src={p.img} alt="" loading="lazy" /></a>
              <div className="ap-post__c">
                <div className="ap-tags"><span className="ap-tag ap-tag--s is-violet">{p.tags[0]}</span><span className="ap-tag ap-tag--s is-pink">{p.tags[1]}</span><span className="ap-tag ap-tag--s is-plain">{p.date}</span></div>
                <h3 className="ap-s"><a href="#resources">{p.title}</a></h3>
                <p>{p.body}</p>
                <a className="ap-link" href="#resources">Read the article</a>
              </div>
            </li>
          ))}
        </ul>
        <div className="ap-res__side">
          <div className="ap-card ap-card--pink ap-card--topics" data-reveal>
            <p className="ap-m">Explore our topics</p>
            <ul className="ap-tags is-c">{COMMUNITY.topics.map((t) => <li key={t}><a className="ap-tag ap-tag--s is-cream" href="#resources">{t}</a></li>)}</ul>
          </div>
          <div className="ap-card ap-card--green ap-card--join" data-reveal>
            <div className="ap-join__hand" data-draw><Illo name="fistbump" /></div>
            <p className="ap-m">Join the community</p>
            <a className="ap-btn ap-btn--pink" href="#footer">Join the newsletter</a>
            <p className="ap-join__p">Find us on</p>
            <Socials />
          </div>
          <div className="ap-card ap-card--event" data-reveal>
            <div className="ap-tags is-c"><span className="ap-tag ap-tag--s is-violet">{COMMUNITY.event.tags[0]}</span><span className="ap-tag ap-tag--s is-pink">{COMMUNITY.event.tags[1]}</span></div>
            <p className="ap-ev__d">{COMMUNITY.event.date}</p>
            <p className="ap-l">{COMMUNITY.event.title.map((t, i) => <Fragment key={i}>{t}{i < 2 && <br />}</Fragment>)}</p>
            <a className="ap-btn ap-btn--violet" href="#resources">{COMMUNITY.event.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Family() {
  return (
    <section className="ap-family" id="family" data-family>
      <Head eyebrow={FAMILY.eyebrow} cls="is-c">
        <Title as="p" lines={FAMILY.title} mark={FAMILY.mark} cls="ap-xxl" />
        <p className="ap-head__p" data-rv="">{FAMILY.body}</p>
        <a className="ap-btn ap-btn--pink" href="#family">{FAMILY.cta}</a>
      </Head>
      <div className="ap-map" data-map>
        <div className="ap-map__art">
        <svg className="ap-map__svg" viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMin meet" aria-hidden="true">
          <path d={COAST_D} data-coast pathLength={1} fill="none" stroke="#141414" strokeWidth="2.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {FAMILY.people.map((p) => {
          const [x, y] = project(p.lon, p.lat);
          return (
            <div key={p.id} className="ap-prof" style={{ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` }} data-prof tabIndex={0}>
              <div className="ap-prof__in">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="ap-prof__av" src={p.img} alt={p.name} loading="lazy" />
                <div className="ap-prof__c">
                  <p className="ap-m">{p.name}</p>
                  <p className="ap-prof__m">{p.motto}</p>
                  <ul className="ap-tags is-c">{p.tags.map((t) => <li key={t} className="ap-tag ap-tag--s is-green">{t}</li>)}</ul>
                  <span className="ap-btn ap-btn--pink ap-btn--small">More info</span>
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ap-footer" id="footer">
      <div className="ap-footer__push">
        {FOOTER.cards.map((c) => (
          <div key={c.title} className="ap-card ap-card--green ap-card--foot" data-reveal>
            <div className="ap-foot__hand" data-draw><Illo name={c.hand as IlloName} /></div>
            <p className="ap-l">{c.title}</p>
            <p>{c.body}</p>
            <a className="ap-btn ap-btn--pink" href="#footer">{c.cta}</a>
          </div>
        ))}
      </div>
      <div className="ap-footer__menus">
        <ul className="ap-footer__links">{FOOTER.links.map((l) => <li key={l}><a className="ap-link" href="#top">{l}</a></li>)}</ul>
        <div className="ap-footer__legal">
          <p>&copy; 2026 Apotheka, all rights reserved.</p>
          <ul className="ap-footer__links is-2">{FOOTER.legal.map((l) => <li key={l}><a className="ap-link" href="#footer">{l}</a></li>)}</ul>
        </div>
        <p className="ap-footer__note">{NOTE}</p>
      </div>
      <div className="ap-footer__logo" data-big-logo><Logo /></div>
    </footer>
  );
}

export function Popin() {
  return (
    <div className="ap-popin" data-popin>
      <button className="ap-popin__t" type="button" data-popin-btn aria-expanded="false">
        <span className="ap-popin__hand" data-draw><Illo name="mini" /></span>
        <span className="ap-popin__txt"><span className="ap-xs">So, about that project,</span><span className="ap-popin__big">Shall we talk?</span></span>
        <span className="ap-popin__b"><span className="is-o"><Arrow /></span><span className="is-c"><Close /></span></span>
      </button>
      <div className="ap-popin__scroll" data-popin-scroll>
        <div className="ap-popin__content" data-popin-content>
          <a className="ap-popin__ch is-pink" href="#listings"><span><span className="ap-xs">I would like to</span><span className="ap-popin__big">buy a pharmacy</span></span><span className="ap-popin__b"><Arrow dir="right" /></span></a>
          <a className="ap-popin__ch is-cream" href="#push"><span><span className="ap-xs">I would like to</span><span className="ap-popin__big">sell my pharmacy</span></span><span className="ap-popin__b"><Arrow dir="right" /></span></a>
        </div>
      </div>
    </div>
  );
}
