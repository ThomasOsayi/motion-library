import { Fragment, type CSSProperties } from "react";
import { TornEdge } from "@/lib/patterns/torn-edge";
import { CHAPTERS, EDITIONS, ROMAN, type Chapter, type Feature } from "./content";
import { Dash } from "./Dash";
import { Arrow, Chevron, Close, Mark, Pill, Play, SearchIcon, Swash, Skateboard, Cup, Bag, Mask, Laptop, Armillary, Beanie, Cap, PayCard, Coin, Parcel, Book } from "./ui";

const v = (o: Record<string, string | number>) => o as CSSProperties;
const R = "/relay/";

/** "The M(ai)olica Edition": the ai sits in italic serif, as in the reference */
export const EditionName = () => (
  <><span className="ln">The</span> <span className="ln nb">M<i>ai</i>olica</span> <span className="ln">Edition</span></>
);

/* ------------------------------------------------------------------ fixed chrome */
export function Chrome() {
  return (
    <>
      <header className="hdr" data-hdr>
        <a className="hdr__brand" href="#top"><Mark s={17} /><b>Relay Editions</b><span>Winter &rsquo;26</span></a>
        <nav className="hdr__nav" aria-label="Editions">
          <div className="dd" data-dd>
            <button className="hdr__btn" data-dd-btn aria-expanded="false">Editions <Chevron /></button>
            <div className="dd__panel" role="menu">
              {EDITIONS.map((e) => (
                <a key={e.season} href="#top" role="menuitem" className={e.current ? "is-cur" : ""}><span className="dd__thumb" style={v({ "--h": e.season.length * 31 })} /><span><b>{e.season}</b><em>{e.theme}</em></span></a>
              ))}
              <a href="#top" className="dd__all">View all Editions <Arrow s={9} /></a>
            </div>
          </div>
          <button className="hdr__btn" data-search-open>Search <SearchIcon /></button>
        </nav>
        <div className="hdr__right">
          <a className="hdr__btn hdr__site" href="#top">Relay.com</a>
          <a className="hdr__cta" href="#top">Start for free</a>
          <button className="hdr__burger" data-menu-btn aria-expanded="false" aria-label="Menu"><i /><i /></button>
        </div>
      </header>

      <div className="search" data-search aria-hidden="true">
        <div className="search__box">
          <div className="search__row"><SearchIcon s={16} /><input data-search-input placeholder="Search 140+ updates" aria-label="Search updates" /><button data-search-close aria-label="Close search"><Close /></button></div>
          <ul data-search-res>
            {CHAPTERS.flatMap((c) => c.groups.flatMap((g) => g.features.map((f) => (
              <li key={f.id} data-text={`${f.label} ${f.body} ${c.name}`.toLowerCase()}><a href={`#${f.id}`}><em>{c.name}</em><b>{f.label}</b><span>{f.body}</span></a></li>
            ))))}
          </ul>
          <p data-search-empty className="search__empty">No updates match that search.</p>
        </div>
      </div>

      <div className="menu" data-menu aria-hidden="true">
        <ul className="menu__list">
          <li><button className="menu__row" data-menu-dd>Editions <Chevron /></button>
            <div className="menu__eds">{EDITIONS.map((e) => <a key={e.season} href="#top"><b>{e.season}</b><em>{e.theme}</em></a>)}</div></li>
          <li><button className="menu__row" data-search-open>Search <SearchIcon /></button></li>
          <li><a className="menu__row" href="#top">Relay.com</a></li>
        </ul>
        <ol className="menu__ch">{CHAPTERS.map((c, i) => <li key={c.id}><a href={`#${c.id}`}>{c.name}<em>{ROMAN[i]}</em></a></li>)}</ol>
      </div>

      {/* hero frame + fixed rail share the same title and list; Site.tsx flies them from the frame to the rail */}
      <div className="rail" data-rail>
        <i className="rail__frame" data-frame />
        <a className="rail__title" href="#top" data-rail-title><EditionName /></a>
        <p className="rail__sub" data-rail-sub>A new age of selling. 140+ product updates.</p>
        <ol className="rail__list" data-rail-list>
          {CHAPTERS.map((c, i) => (
            <li key={c.id}><a href={`#${c.id}`} data-rail-link data-target={c.id}><b>{c.name}</b><i className="rail__dots" /><em>{ROMAN[i]}</em></a></li>
          ))}
        </ol>
        <div className="rail__foot" data-rail-foot><b>&copy; Relay Inc</b><a href="#credits">Terms of Service</a><a href="#credits">Privacy Policy</a></div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ collages */
export function Opener({ id }: { id: string }) {
  const bg = <img className="op__bg" data-depth="8" src={`${R}${id}-bg.jpg`} alt="" draggable={false} />;
  const sk = <img className="op__sk" src={`${R}${id}-sk.jpg`} alt="" draggable={false} />;
  const fig = (cls = "", depth = 22, float = 0, src = `${id}-fig.webp`, extra?: React.ReactNode) => (
    <div className={`op__fig ${cls}`} data-depth={depth} data-float={float || undefined}><img src={`${R}${src}`} alt="" draggable={false} />{extra}<img className="op__figsk" src={`${R}${id}-figsk.webp`} alt="" draggable={false} /></div>
  );
  let body: React.ReactNode = null;
  switch (id) {
    case "squire":
      body = <>{fig("f-squire", 18, 0, undefined, <Mask className="pr pr-mask" />)}<div className="pr-wrap w-arm" data-depth="34" data-float="5"><Armillary className="pr pr-arm" /></div><div className="pr-wrap w-lap" data-depth="40"><Laptop className="pr pr-lap" /></div></>;
      break;
    case "agentic":
      body = <>{fig("f-agentic", 18)}<div className="pr-wrap w-book" data-depth="36"><Book className="pr pr-book" /></div>{[0, 1, 2, 3].map((i) => <div key={i} className={`pr-wrap w-pc w-pc${i}`} data-depth={30 + i * 6} data-float={6 + i}><span className="pcard"><i style={v({ "--h": i * 70 })} /><b /><b /></span></div>)}</>;
      break;
    case "online":
      body = <><div className="pr-wrap w-mon" data-depth="20"><div className="mon"><pre>{"<section class=\"hero\">\n  {% render 'banner' %}\n  <h1>{{ shop.name }}</h1>\n</section>\n{% for p in collection %}\n  {% render 'card', p: p %}\n{% endfor %}"}</pre></div></div>{fig("f-online", 26)}<div className="pr-wrap w-easel" data-depth="34"><div className="easel"><b>VOLTA</b><i /><i /><i /><span /></div></div></>;
      break;
    case "retail":
      body = <>{fig("f-retail", 18)}<div className="pr-wrap w-counter" data-depth="30"><img src={`${R}retail-counter.jpg`} alt="" /><div className="till"><i /></div><Skateboard className="pr pr-rdeck" /></div></>;
      break;
    case "marketing":
      body = <div className="pr-wrap w-board" data-depth="26"><div className="board"><div className="board__ad"><img src={`${R}hero-fig-l.webp`} alt="" /><b>VOLTA</b><em>skate the long way</em></div><i className="board__pole" /></div></div>;
      break;
    case "checkout":
      body = <>{fig("f-checkout", 20, 0, undefined, <Beanie className="pr pr-beanie" />)}<div className="pr-wrap w-paycard" data-depth="40" data-float="4"><PayCard className="pr pr-card" /></div></>;
      break;
    case "operations":
      body = <>{fig("f-operations", 16)}<div className="pr-wrap w-table" data-depth="28"><i className="table" /><i className="ledger" /></div></>;
      break;
    case "app":
      body = <>{fig("f-app", 20, 0, undefined, <Cap className="pr pr-cap" />)}<div className="pr-wrap w-aphone" data-depth="34" data-float="4"><span className="miniphone" /></div></>;
      break;
    case "wholesale":
      body = <>{fig("f-wholesale", 18)}<div className="pr-wrap w-parcel" data-depth="34" data-float="5"><Parcel className="pr pr-parcel" /></div></>;
      break;
    case "finance":
      body = <>{fig("f-finance", 18)}<div className="coins" data-depth="34">{Array.from({ length: 7 }).map((_, i) => <Coin key={i} className="coin" style={v({ "--i": i })} />)}</div><div className="pr-wrap w-fphone" data-depth="38" data-float="4"><span className="miniphone miniphone--g" /></div></>;
      break;
    case "shipping":
      body = <>{fig("f-shipping", 22, 0, "shipping-dog.webp", <Parcel className="pr pr-sparcel" />)}</>;
      break;
    case "developer":
      body = <><svg className="geo" data-depth="18" viewBox="0 0 800 500" aria-hidden="true"><circle cx="420" cy="230" r="150" /><circle cx="420" cy="230" r="92" /><path d="M120 400 700 60M140 80l560 360M420 20v440" /></svg><pre className="devcode" data-depth="28">{"agent.tool('catalog.search', {\n  query: 'soft wheels', limit: 3\n})\nconst cart = await agent.cart.create()\nawait cart.add(items[0])\nreturn agent.checkout(cart)"}</pre></>;
      break;
  }
  return (
    <div className={`op op--${id}`} data-parallax data-op={id}>
      {bg}{body}{sk}
    </div>
  );
}

/* ------------------------------------------------------------------ chapter */
function FeatureBlock({ f, ch }: { f: Feature; ch: string }) {
  const L = f.layout ?? "wide";
  const text = (
    <div className="ft__txt">
      <h4 className="ft__label">{f.label}</h4>
      <p className="ft__body">{f.body}</p>
      {f.cta && <Pill dark={L === "dark"}>{f.cta}</Pill>}
    </div>
  );
  if (L === "half" || L === "third") {
    return (
      <article className={`ft ft--${L}`} id={f.id}>
        <div className="ft__media"><Dash kind={f.dash} prompt={f.prompt} bg={f.bg} /></div>
        <div className="ft__cap"><h4>{f.label}</h4><p>{f.body}</p>{f.cta && <Pill>{f.cta}</Pill>}</div>
      </article>
    );
  }
  return (
    <article className={`ft ft--${L} ft--${f.dash}`} id={f.id} data-ch-name={ch}>
      {text}
      <div className="ft__media"><Dash kind={f.dash} prompt={f.prompt} bg={f.bg} /></div>
    </article>
  );
}

function groupRows(fs: Feature[]) {
  const out: Feature[][] = [];
  fs.forEach((f) => {
    const L = f.layout ?? "wide";
    const last = out[out.length - 1];
    if ((L === "half" || L === "third") && last && last[0].layout && (last[0].layout === "half" || last[0].layout === "third")) last.push(f);
    else out.push([f]);
  });
  return out;
}

export function ChapterSection({ c, i }: { c: Chapter; i: number }) {
  const darkFeatures = c.groups.flatMap((g) => g.features.filter((f) => f.layout === "dark"));
  return (
    <section className={`ch ch--${c.id}${i === 0 ? " ch--first" : ""}`} id={c.id} data-ch data-zone="dark" aria-labelledby={`${c.id}-t`}>
      <div className="ch__stage" data-stage>
        <Opener id={c.id} />
        {i === 0 && <HeroStage />}
      </div>
      <div className="ch__head">
        {i === 0 && <div className="ch__herospace" data-hero aria-hidden="true" />}
        <div className="ch__titlebox"><h2 className="ch__title" id={`${c.id}-t`} data-ch-title>{c.name}</h2></div>
        <Swash as="p" className="ch__tag" text={c.tagline} />
        <button className="film" data-film type="button" aria-label={`Play the ${c.name} film`}>
          <span className="film__shot"><span className="film__lap"><span className="film__scr"><i /><i /><i /></span></span><span className="film__hands" /></span>
          <span className="film__play"><Play /></span><i className="film__bar" data-film-bar />
        </button>
        {darkFeatures.map((f) => <FeatureBlock key={f.id} f={f} ch={c.id} />)}
      </div>
      <div className="paper" data-zone="light">
        <TornEdge className="tear tear--top" seed={i * 7 + 3} fill="#e0ded2" fibreColor="#f7f7ee" height={130} rough={3.2} points={260} swell={30} />
        {c.groups.map((g) => {
          const fs = g.features.filter((f) => f.layout !== "dark");
          if (!fs.length) return null;
          return (
            <div className="grp" key={g.id} id={g.id}>
              <Swash text={g.title} className="grp__title" />
              {groupRows(fs).map((row, k) => row.length > 1 || row[0].layout === "half" || row[0].layout === "third"
                ? <div className={`ft-row ft-row--${row[0].layout}`} key={k}>{row.map((f) => <FeatureBlock key={f.id} f={f} ch={c.id} />)}</div>
                : <FeatureBlock key={row[0].id} f={row[0]} ch={c.id} />)}
            </div>
          );
        })}
        {c.list && (
          <dl className="list">{c.list.map((it) => <Fragment key={it.title}><dt>{it.title}</dt><dd>{it.body}</dd></Fragment>)}</dl>
        )}
        {c.dark && (
          <div className="darkband" data-zone="dark">
            <TornEdge className="tear tear--dk" seed={i * 5 + 11} fill="#272727" fibreColor="#3b3b3b" height={110} />
            <img className="darkband__bg" src={`${R}${c.id}-sk.jpg`} alt="" />
            <div className="darkband__txt"><h3>{c.dark.title}</h3><p>{c.dark.body}</p><Pill dark>{c.dark.cta}</Pill></div>
            <div className="darkband__media"><Dash kind={c.dark.dash} /></div>
          </div>
        )}
        <a className="backnav" href="#rail" data-backnav>Back to navigation</a>
        <TornEdge className="tear tear--bot" seed={i * 3 + 5} fill="#e0ded2" fibreColor="#f7f7ee" height={120} rough={3.2} points={260} swell={30} flip />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ hero: canvas collage + static fallback */
export function HeroStage() {
  return (
    <div className="hs" data-hs>
      <div className="hs__static" data-hs-static aria-hidden="true">
        <img className="hs__sky" src={`${R}hero-sky.jpg`} alt="" data-depth="6" />
        <img className="hs__land" src={`${R}hero-land.webp`} alt="" data-depth="14" />
        <div className="hs__l" data-depth="26"><img src={`${R}hero-fig-l.webp`} alt="" /><Cup className="hs__cup" /><Skateboard className="hs__deck" /></div>
        <div className="hs__r" data-depth="30"><img src={`${R}hero-fig-r.webp`} alt="" /><Bag className="hs__bag" /></div>
      </div>
      <canvas className="hs__cv" data-hs-cv aria-hidden="true" />
      <div className="hs__shade" data-hs-shade />
    </div>
  );
}

export function Main() {
  return (
    <main id="main">
      <h1 className="sr-only">Relay Editions Winter &rsquo;26: <EditionName />. A new age of selling, 140+ product updates.</h1>
      {CHAPTERS.map((c, i) => <ChapterSection key={c.id} c={c} i={i} />)}
    </main>
  );
}

const CREDITS: [string, string, string][] = [
  ["Hero sky and pines", "Hendrik Voogd, Italian Landscape with Umbrella Pines, 1807. Rijksmuseum (CC0)", "https://commons.wikimedia.org/wiki/File:Italiaans_landschap_met_parasoldennen,_SK-A-4688.jpg"],
  ["Hero, flying figure left", "Guido Reni, Aurora (detail), 1612 to 1614. Casino dell'Aurora, Rome (public domain)", "https://commons.wikimedia.org/wiki/File:Guido_Reni_-_L%27Aurora_di_Guido_Reni_nelle_arti_decorative.jpg"],
  ["Hero, flying figure right", "Michelangelo, The Creation of Adam (detail), about 1511. Sistine Chapel (public domain)", "https://commons.wikimedia.org/wiki/File:Michelangelo_-_Creation_of_Adam_(cropped).jpg"],
  ["I Squire", "Bronzino, Portrait of a Young Man, 1530s. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/435802"],
  ["II Agentic", "Hans Holbein the Younger, Portrait of a Young Woman, about 1540 to 1545. The Met (CC0); window view after Claude Lorrain, View of La Crescenza. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/436667"],
  ["II Agentic, hand", "Michelangelo, The Creation of Adam (Adam's arm, rotated). Sistine Chapel (public domain)", "https://commons.wikimedia.org/wiki/File:Michelangelo_-_Creation_of_Adam_(cropped).jpg"],
  ["III Online", "Caravaggio, The Musicians (detail), 1597. The Met (CC0); sky after Voogd", "https://www.metmuseum.org/art/collection/search/435844"],
  ["IV Retail", "Antonello da Messina, Portrait of a Young Man; Jacometto, Portrait of a Young Man; Hans Memling, Portrait of a Young Man. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/435581"],
  ["V Marketing", "Claude Lorrain, Pastoral Landscape: The Roman Campagna, about 1639. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/435906"],
  ["VI Checkout", "Davide Ghirlandaio, Selvaggia Sassetti, about 1487 to 1488, over Claude Lorrain, View of La Crescenza. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/436491"],
  ["VII Operations", "Hans Holbein the Younger, Derick Berck; Portrait of a Man (Sir Ralph Sadler?); Portrait of a Man in Royal Livery; Benedikt von Hertenstein. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/436659"],
  ["VIII Relay app, XI Shipping", "Paolo Veronese, Boy with a Greyhound, possibly 1570s. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/437890"],
  ["IX Wholesale", "Raphael (workshop), Giuliano de' Medici. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/437373"],
  ["X Finance", "Hans Holbein the Younger, Lady Lee (Margaret Wyatt), early 1540s, tinted. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/436665"],
  ["XII Developer", "Michelangelo, Studies for the Libyan Sibyl, about 1510 to 1511. The Met (CC0)", "https://www.metmuseum.org/art/collection/search/337497"],
];

export function Footer() {
  return (
    <footer className="foot" id="credits" data-zone="light">
      <div className="foot__in">
        <h2 className="foot__title"><EditionName /></h2>
        <p className="foot__note">Design replica of shopify.com/editions/winter2026 for study. Relay is fictional; all names, prices and copy are sample content. Paintings are public domain works, cut out and collaged with original SVG props.</p>
        <dl className="foot__credits">{CREDITS.map(([a, b, u]) => <Fragment key={a}><dt>{a}</dt><dd><a href={u} target="_blank" rel="noreferrer">{b}</a></dd></Fragment>)}</dl>
        <a className="foot__top" href="#top">Back to top <Arrow s={9} /></a>
      </div>
    </footer>
  );
}
