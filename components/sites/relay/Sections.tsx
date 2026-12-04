import type { ReactNode } from "react";
import { TornEdge } from "@/lib/patterns/torn-edge";
import {
  ART_CREDITS, BRIEFS, CHAPTERS, COPILOT_CARDS_A, COPILOT_CARDS_B, COPILOT_LIST, EDITIONS, PROMPTS, ROMAN, SKILLS, STORE_CARDS, STORE_LIST,
  type Card, type Chapter, type Item,
} from "./content";
import { Arrow, Btn, Chevron, Composer, Logo, Mock, Phone, SearchIc, Spark, Win } from "./ui";

const PAPER = "#dbdbcf";
const img = (n: string) => `/relay/${n}.jpg`;

/* ---------------------------------------------------------------- chrome */

const SEARCH_INDEX: { id: string; title: string; ch: string }[] = [
  { id: "copilot-briefs", title: "Morning briefs", ch: "Copilot" },
  { id: "copilot-apps", title: "Apps from a sentence", ch: "Copilot" },
  { id: "copilot-flows", title: "Automations by description", ch: "Copilot" },
  { id: "copilot-theme", title: "Theme edits on request", ch: "Copilot" },
  { id: "copilot-skills", title: "Saved prompts", ch: "Copilot" },
  { id: "copilot-plans", title: "Multi-step plans", ch: "Copilot" },
  { id: "copilot-voice", title: "Voice on the go", ch: "Copilot" },
  ...[...COPILOT_CARDS_A, ...COPILOT_CARDS_B, ...COPILOT_LIST].map((c) => ({ id: c.id, title: c.title, ch: "Copilot" })),
  { id: "agent-catalog", title: "Agent-ready catalog", ch: "Agentic" },
  { id: "staged-releases", title: "Staged releases", ch: "Storefront" },
  { id: "shopper-sim", title: "Shopper simulator", ch: "Storefront" },
  ...[...STORE_CARDS, ...STORE_LIST].map((c) => ({ id: c.id, title: c.title, ch: "Storefront" })),
  { id: "sketchpad", title: "Introducing Sketchpad", ch: "Storefront" },
  ...CHAPTERS.flatMap((c) => [...(c.cards ?? []), ...(c.list ?? [])].map((x) => ({ id: x.id, title: x.title, ch: c.name }))),
];

export function Chrome() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="hdr" data-hdr data-on="dark">
        <a className="hdr__brand" href="#top" aria-label="Relay Editions, back to top">
          <Logo />
          <span className="hdr__name">Relay Editions</span>
          <span className="hdr__season">Winter &rsquo;26</span>
        </a>
        <nav className="hdr__nav" aria-label="Editions">
          <div className="dd" data-dd>
            <button className="navbtn" aria-expanded="false" aria-controls="dd-editions" data-dd-btn>
              Editions <Chevron />
            </button>
            <div className="dd__panel" id="dd-editions" data-dd-panel>
              <ul>
                {EDITIONS.map((e) => (
                  <li key={e.season}>
                    <a href="#top" className={e.current ? "is-current" : ""}>
                      <span>{e.season}</span><em>{e.theme}</em>
                    </a>
                  </li>
                ))}
              </ul>
              <a className="dd__all" href="#editions-archive">View all Editions <Arrow /></a>
            </div>
          </div>
          <button className="navbtn" data-search-open>Search <SearchIc /></button>
        </nav>
        <div className="hdr__end">
          <a className="navbtn hdr__site" href="#footer">Relay.com</a>
          <a className="pill" href="#footer">Start for free</a>
          <button className="burger" aria-label="Menu" aria-expanded="false" data-menu-btn><i /><i /></button>
        </div>
      </header>

      <aside className="rail" data-rail aria-label="Chapters" id="rail">
        <a className="rail__title" href="#top" data-rail-title data-on="dark">
          The<br />Frost F<em>ai</em>r<br />Edition
        </a>
        <div className="rail__low" data-rail-low data-on="dark">
          <ol className="rail__list">
            {CHAPTERS.map((c, i) => (
              <li key={c.id}>
                <a href={`#${c.id}`} data-target={c.id} data-rail-link>
                  <span className="rail__name">{c.name}</span>
                  <span className="rail__rule" />
                  <span className="rail__num">{ROMAN[i]}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="rail__legal">
            <span>&copy; Relay Inc</span>
            <a href="#footer">Terms of Service</a>
            <a href="#footer">Privacy Policy</a>
          </div>
        </div>
      </aside>

      <div className="search" data-search aria-hidden="true" role="dialog" aria-label="Search this Edition">
        <div className="search__box">
          <SearchIc />
          <input type="search" placeholder="Search 160+ updates" data-search-input aria-label="Search updates" />
          <button className="search__close" data-search-close>Close</button>
        </div>
        <ul className="search__res" data-search-res>
          {SEARCH_INDEX.map((r) => (
            <li key={r.id} data-text={`${r.title} ${r.ch}`.toLowerCase()}>
              <a href={`#${r.id}`} data-search-link><b>{r.title}</b><span>{r.ch}</span></a>
            </li>
          ))}
        </ul>
        <p className="search__empty" data-search-empty>No updates match that yet.</p>
      </div>

      <div className="menu" data-menu aria-hidden="true">
        <div className="menu__in">
          <button className="menu__search" data-search-open><SearchIc /> Search 160+ updates</button>
          <ol className="menu__list">
            {CHAPTERS.map((c, i) => (
              <li key={c.id}><a href={`#${c.id}`} data-menu-link><span>{c.name}</span><em>{ROMAN[i]}</em></a></li>
            ))}
          </ol>
          <div className="menu__eds">
            <span>Editions</span>
            {EDITIONS.map((e) => <a key={e.season} href="#top" data-menu-link className={e.current ? "is-current" : ""}>{e.season} <em>{e.theme}</em></a>)}
          </div>
          <div className="menu__legal"><span>&copy; Relay Inc</span><a href="#footer">Terms</a><a href="#footer">Privacy</a></div>
        </div>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- hero */

export function Hero() {
  return (
    <section className="hero" id="top" data-hero data-zone="dark">
      <div className="hero__stage" data-hero-stage>
        <div className="hero__art" data-hero-art>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img("hero")} alt="Skaters and townsfolk on a frozen river at dusk, a seventeenth century Dutch painting" />
        </div>
        <canvas className="hero__snow" data-snow aria-hidden="true" />
        <svg className="hero__grid" data-grid aria-hidden="true" />
        <div className="hero__frame" data-frame-box>
          <svg className="hero__frameline" viewBox="0 0 340 464" preserveAspectRatio="none" aria-hidden="true">
            <path data-frame d="M0.5 320 V463.5 H339.5 V0.5 H0.5" pathLength="1" />
          </svg>
          <h1 className="hero__title" data-hero-title>
            <span className="ln"><span>The</span></span>
            <span className="ln"><span>Frost F<em>ai</em>r</span></span>
            <span className="ln"><span>Edition</span></span>
          </h1>
          <p className="hero__sub" data-hero-sub>A winter market for commerce. 160+ product updates.</p>
        </div>
        <div className="hero__hint" data-hero-hint><span>Scroll to enter the fair</span><i /></div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- shared pieces */

function DropCap({ as: T = "h3", children, className = "", id }: { as?: "h3" | "p" | "h2"; children: string; className?: string; id?: string }) {
  return <T id={id} className={`dropcap ${className}`} data-rv>{children}</T>;
}

function Feat({ id, title, children, cta = "Read the guide", big, dark }: { id: string; title: string; children: ReactNode; cta?: string | null; big?: boolean; dark?: boolean }) {
  return (
    <div className="feat__text" data-rv>
      <h4 id={id} className={big ? "h-4" : "h-6"}>{title}</h4>
      <p className="n-2">{children}</p>
      {cta && <Btn dark={dark}>{cta}</Btn>}
    </div>
  );
}

function CardEl({ c }: { c: Card }) {
  return (
    <article className={`card span-${c.span ?? 6}`} id={c.id} data-rv>
      <div className={`card__media${c.art ? "" : " card__media--plain"}`}>
        {c.art && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img(c.art)} alt="" loading="lazy" style={{ objectPosition: c.pos }} />
        )}
        <Mock kind={c.mock} prompt={c.prompt} />
      </div>
      <h4 className="h-6">{c.title}</h4>
      <p className="b-1">{c.body}</p>
      {c.cta && <Btn>{c.cta}</Btn>}
    </article>
  );
}

function Cards({ cards }: { cards: Card[] }) {
  return <div className="cards">{cards.map((c) => <CardEl key={c.id} c={c} />)}</div>;
}

function List({ items }: { items: Item[] }) {
  return (
    <ul className="flist">
      {items.map((it) => (
        <li key={it.id} id={it.id} data-rv>
          <a className="flist__t" href={`#${it.id}`}>{it.title}</a>
          <p>{it.body}</p>
        </li>
      ))}
    </ul>
  );
}

function BackToNav() {
  return <a className="backnav" href="#rail">Back to navigation</a>;
}

function Opener({ ch, i, children, after, dark }: { ch: Chapter; i: number; children: ReactNode; after?: ReactNode; dark?: boolean }) {
  return (
    <section className={`ch${dark ? " ch--dark" : ""}`} id={ch.id} data-ch aria-labelledby={`${ch.id}-t`}>
      <div className="ch__art" data-ch-art>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(ch.art)} alt="" loading={i < 2 ? "eager" : "lazy"} style={{ ["--pos" as string]: ch.pos, ["--mpos" as string]: ch.mpos }} />
      </div>
      <div className="ch__head" data-zone="dark">
        <h2 className="ch__title" id={`${ch.id}-t`} data-ch-title>{ch.name}</h2>
        <p className="ch__intro dropcap" data-rv>{ch.intro}</p>
        {after}
      </div>
      <div className={`ch__body${dark ? " ch__body--dark" : ""}`} data-zone={dark ? "dark" : "light"}>
        {!dark && <TornEdge className="tear tear--top" seed={i * 3 + 2} fill={PAPER} height={90} />}
        <div className="ch__in">{children}</div>
        <BackToNav />
        {!dark && <TornEdge className="tear tear--bot" seed={i * 5 + 1} fill={PAPER} height={70} flip />}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Chapter I, Copilot */

function CopilotFilm() {
  return (
    <div className="film" data-film data-rv>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img("winter")} alt="" loading="lazy" />
      <div className="film__ui">
        <Win title="Copilot" className="film__win">
          <div className="film__msg film__msg--me">How did the thaw sale do yesterday?</div>
          <div className="film__msg">Revenue was up 22% on last Tuesday. Mittens sold out by 3pm. Want me to reorder?</div>
        </Win>
      </div>
      <button className="film__play" data-film-play aria-label="Play the Copilot film"><span /></button>
      <div className="film__bar"><i data-film-bar /></div>
    </div>
  );
}

function BriefFan() {
  return (
    <div className="fan" data-fan>
      {BRIEFS.map((b, i) => (
        <div className={`brief brief--${b.hue}`} key={b.title} data-brief style={{ ["--i" as string]: i - (BRIEFS.length - 1) / 2 }}>
          <div className="brief__art"><span className="brief__tag"><Spark /> {b.tag}</span><span className="brief__new">New</span></div>
          <b>{b.title}</b>
          <span className="brief__go">Open your brief <Arrow /></span>
        </div>
      ))}
    </div>
  );
}

function FlowMock() {
  return (
    <div className="flow" data-rv>
      <Win title="Flow: low stock alert">
        <div className="flow__nodes">
          <div className="node node--t"><em>Trigger</em><b>Stock drops below 10</b></div>
          <i className="flow__link" />
          <div className="node"><em>Check</em><b>Product is in the winter collection</b></div>
          <i className="flow__link" />
          <div className="node node--a"><em>Action</em><b>Email the supplier a reorder</b></div>
          <i className="flow__link" />
          <div className="node node--a"><em>Action</em><b>Post in #shop-floor</b></div>
        </div>
      </Win>
      <span className="flow__badge flow__badge--1">4 <Spark /></span>
      <span className="flow__badge flow__badge--2">8 <Spark /></span>
    </div>
  );
}

function ThemeMock() {
  return (
    <div className="theme" data-rv>
      <Win title="Theme editor: Lantern" className="theme__win">
        <div className="theme__grid">
          <div className="theme__store">
            <div className="ts__nav"><b>FROST FAIR GOODS</b><span>Shop</span><span>Journal</span><span>Cart (2)</span></div>
            <div className="ts__hero">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img("winter")} alt="" loading="lazy" />
              <div><b>Warm goods for cold days</b><i>Shop the fair</i></div>
            </div>
            <div className="ts__row"><i /><i /><i /><i /></div>
          </div>
          <div className="theme__side">
            <span className="theme__lbl"><Spark /> Copilot</span>
            <div className="film__msg film__msg--me">Make the hero darker and set the headline in a serif.</div>
            <div className="film__msg">Done. I darkened the overlay to 40% and switched the heading to Lantern Serif.</div>
            <Composer text="Add a snowfall effect" />
          </div>
        </div>
      </Win>
    </div>
  );
}

function SkillsOrbit() {
  return (
    <div className="orbit" data-orbit>
      <svg className="orbit__lines" data-orbit-lines aria-hidden="true" />
      {SKILLS.map((s) => <span key={s} className="orbit__w" data-orbit-word>{s}</span>)}
    </div>
  );
}

function CopilotBody() {
  return (
    <>
      <DropCap>Insights, served early</DropCap>
      <article className="feat feat--split" id="copilot-briefs">
        <Feat id="copilot-briefs-t" title="Morning briefs">
          Copilot Briefs arrive each morning with tailored next steps, built from seasonal trends and the numbers in your own store.
        </Feat>
        <div className="feat__vis" data-rv>
          <BriefFan />
          <Win title="Brief" className="brief-detail">
            <b>Test a free shipping line to lift order value</b>
            <p>Your discounted orders already beat full price. With a 61% margin you could offer free shipping over 75 euros for two weeks and add a cart note like &ldquo;12 euros to go for free delivery&rdquo;.</p>
            <Composer text="Set up the shipping test" />
          </Win>
        </div>
      </article>

      <DropCap>Busywork, handed off</DropCap>
      <article className="feat feat--split feat--rev" id="copilot-apps">
        <Feat id="copilot-apps-t" title="Apps from a sentence">
          Ask Copilot for a custom app built around the way your shop actually runs.
        </Feat>
        <div className="feat__vis prompts" data-rv>
          {PROMPTS.map((p, i) => <div className={`ghost ghost--${i}`} key={p}>{p}</div>)}
          <Composer typer className="composer--main" text={PROMPTS[0]} />
        </div>
      </article>
      <article className="feat feat--split" id="copilot-flows">
        <Feat id="copilot-flows-t" title="Automations by description" cta="Get the app">
          Describe the routine you want gone and Copilot builds it in Relay Flow.
        </Feat>
        <div className="feat__vis"><FlowMock /></div>
      </article>
      <Cards cards={COPILOT_CARDS_A} />

      <DropCap>Looks, retouched</DropCap>
      <article className="feat feat--wide" id="copilot-theme">
        <ThemeMock />
        <Feat id="copilot-theme-t" title="Theme edits on request">
          Tell Copilot the design change you have in mind and watch your theme update while you read its reply.
        </Feat>
      </article>
      <Cards cards={COPILOT_CARDS_B} />

      <DropCap>Chores, simplified</DropCap>
      <article className="feat feat--orbit" id="copilot-skills">
        <Feat id="copilot-skills-t" title="Saved prompts">
          Turn your best prompts into reusable shortcuts, share them with other merchants and borrow theirs.
        </Feat>
        <SkillsOrbit />
      </article>
      <div className="cards">
        <article className="card span-6" id="copilot-plans" data-rv>
          <div className="card__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("finance")} alt="" loading="lazy" style={{ objectPosition: "50% 60%" }} />
            <div className="mk mk-todo">
              <Win title="Plan: thaw sale">
                {["Pick 12 slow movers", "Draft the discount", "Write the email", "Schedule for Friday 9am"].map((t, i) => (
                  <div className={`todo${i < 2 ? " done" : ""}`} key={t} data-todo><i />{t}</div>
                ))}
              </Win>
            </div>
          </div>
          <h4 className="h-6">Multi-step plans</h4>
          <p className="b-1">Copilot now plans ahead, writes itself a to-do list and works through several actions in a row.</p>
          <Btn />
        </article>
        <article className="card span-6" id="copilot-voice" data-rv>
          <div className="card__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("stream")} alt="" loading="lazy" style={{ objectPosition: "50% 30%" }} />
            <div className="mk mk-phone">
              <Phone>
                <div className="voice"><Spark /><div className="voice__bars">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />)}</div><span>Listening</span></div>
              </Phone>
            </div>
          </div>
          <h4 className="h-6">Voice on the go</h4>
          <p className="b-1">Talk to Copilot from the Relay mobile app while you are out on the shop floor.</p>
          <Btn />
        </article>
      </div>
      <List items={COPILOT_LIST} />
    </>
  );
}

/* ---------------------------------------------------------------- Chapter II, Agentic */

function AgenticBody() {
  return (
    <>
      <article className="feat feat--split feat--agent" id="agent-catalog">
        <Feat id="agent-catalog-t" title="Agent-ready catalog" big dark>
          Choose how your brand shows up for the millions of people now shopping inside AI chats. Your products appear in every major assistant, with more on the way.
        </Feat>
        <div className="feat__vis" data-rv>
          <Phone className="phone--chat">
            <div className="chat__hd">Assistant</div>
            <div className="film__msg film__msg--me">Warm gloves for skating, under 40 euros?</div>
            <div className="chat__cards">
              {["Wool mittens", "Felted gloves", "Liner set"].map((p, i) => (
                <div className="chat__card" key={p}><i style={{ background: `hsl(${20 + i * 25} 35% ${60 - i * 6}%)` }} /><b>{p}</b><span>{[24, 36, 19][i]} euros</span></div>
              ))}
            </div>
            <Composer text="Ask anything" />
          </Phone>
        </div>
      </article>
      <div className="agent-admin" data-rv>
        <Win title="Relay admin: Agentic storefronts" side={["Home", "Orders", "Products", "Agentic", "Markets", "Analytics"]}>
          <div className="mk-row"><b>Where your catalog appears</b><em>4 assistants live</em></div>
          {["Assistant A", "Assistant B", "Assistant C", "Assistant D"].map((a, i) => (
            <div className="trow" key={a}><i style={{ background: ["#7a5cff", "#2f8f6b", "#c46a2c", "#3a6fd8"][i] }} /><span>{a}</span><em>{["Live", "Live", "Live", "Syncing"][i]}</em><span className="trow__n">{["1,204", "862", "540", "118"][i]} orders</span></div>
          ))}
        </Win>
      </div>
      <article className="feat feat--split" id="agent-setup">
        <Feat id="agent-setup-t" title="Set up once" dark cta={null}>
          Map your product data one time and Relay keeps every assistant in sync as stock and prices change.
        </Feat>
      </article>
    </>
  );
}

/* ---------------------------------------------------------------- Chapter III, Storefront */

function ReleaseMock() {
  const rows = [["Thaw sale banner", 8, 30], ["New homepage", 22, 46], ["Gift guide", 40, 28], ["Checkout copy test", 62, 30]] as const;
  return (
    <div className="rel" data-rv>
      <Win title="Rollouts">
        <div className="rel__head">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}>{d}</span>)}</div>
        {rows.map(([n, l, w], i) => (
          <div className="rel__row" key={n}><span>{n}</span><div><i data-rel style={{ left: `${l}%`, width: `${w}%`, ["--d" as string]: `${i * 0.15}s` }} className={i === 3 ? "ab" : ""} /></div></div>
        ))}
        <div className="rel__now" />
      </Win>
    </div>
  );
}

function SimMock() {
  return (
    <div className="sim" data-rv>
      <Win title="Shopper simulator">
        <div className="sim__stage">
          <div className="sim__page"><i /><i /><i /><i /><i /><i /></div>
          {Array.from({ length: 18 }, (_, i) => <span key={i} className="sim__dot" style={{ ["--i" as string]: i }} />)}
        </div>
        <div className="sim__out"><b>Prediction</b><span>Moving reviews above the fold lifts add-to-cart by 6.2%</span></div>
      </Win>
    </div>
  );
}

function StorefrontBody() {
  return (
    <>
      <article className="feat feat--split" id="staged-releases">
        <Feat id="staged-releases-t" title="Staged releases" big>
          Schedule theme changes and run split tests with Rollouts, built straight into the admin.
        </Feat>
        <div className="feat__vis"><ReleaseMock /></div>
      </article>
      <article className="feat feat--split feat--rev" id="shopper-sim">
        <Feat id="shopper-sim-t" title="Shopper simulator" cta="Get the app">
          Let simulated shoppers, trained on years of anonymised buying patterns, walk your store and tell you what to fix before launch day.
        </Feat>
        <div className="feat__vis"><SimMock /></div>
      </article>
      <Cards cards={STORE_CARDS} />
      <List items={STORE_LIST} />
      <article className="sketch" id="sketchpad" data-rv>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img("woodland")} alt="" loading="lazy" />
        <div className="sketch__in">
          <p className="sketch__kick">New app</p>
          <h4 className="h-4">Introducing Sketchpad</h4>
          <p className="n-2">One place for merchants to try the newest AI tools for images, copy and video.</p>
          <Btn dark>Get the app</Btn>
        </div>
        <div className="sketch__mock">
          <Win title="Sketchpad">
            <div className="sketch__tiles"><i /><i /><i /><i /><i /><i /></div>
            <Composer text="A lookbook cover with skaters at dusk" />
          </Win>
        </div>
      </article>
    </>
  );
}

/* ---------------------------------------------------------------- page */

export function Main() {
  return (
    <main id="main">
      <Hero />
      <Opener ch={CHAPTERS[0]} i={0} after={<CopilotFilm />}><CopilotBody /></Opener>
      <Opener ch={CHAPTERS[1]} i={1} dark><AgenticBody /></Opener>
      <Opener ch={CHAPTERS[2]} i={2}><StorefrontBody /></Opener>
      {CHAPTERS.slice(3).map((c, k) => (
        <Opener key={c.id} ch={c} i={k + 3}>
          {c.cards && <Cards cards={c.cards} />}
          {c.list && <List items={c.list} />}
        </Opener>
      ))}
    </main>
  );
}

export function Footer() {
  return (
    <footer className="foot" id="footer" data-zone="dark">
      <div className="foot__in">
        <p className="foot__big dropcap">Until the thaw.</p>
        <div className="foot__cols" id="editions-archive">
          <div>
            <span className="foot__lbl">Editions</span>
            <ul>{EDITIONS.map((e) => <li key={e.season}><a href="#top">{e.season} <em>{e.theme}</em></a></li>)}</ul>
          </div>
          <div>
            <span className="foot__lbl">Chapters</span>
            <ul className="foot__ch">{CHAPTERS.map((c, i) => <li key={c.id}><a href={`#${c.id}`}>{c.name} <em>{ROMAN[i]}</em></a></li>)}</ul>
          </div>
          <div>
            <span className="foot__lbl">Start selling</span>
            <p className="foot__cta">Open a store on Relay and try every update in this Edition.</p>
            <a className="pill pill--light" href="#top">Start for free</a>
          </div>
        </div>
        <details className="foot__credits">
          <summary>Art credits</summary>
          <p>Paintings from The Metropolitan Museum of Art, Open Access (public domain, CC0). Shown cropped and darkened.</p>
          <ul>{ART_CREDITS.map(([f, t, id]) => <li key={f}><a href={`https://www.metmuseum.org/art/collection/search/${id}`} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
        </details>
        <p className="foot__note">
          Design replica of shopify.com/editions for study. Relay is fictional; all names, prices and copy are sample content.
        </p>
        <div className="foot__legal"><span>&copy; Relay Inc</span><a href="#top">Terms of Service</a><a href="#top">Privacy Policy</a></div>
      </div>
    </footer>
  );
}
