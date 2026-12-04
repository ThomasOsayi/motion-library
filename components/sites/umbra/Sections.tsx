"use client";

import { formatPrice, type Cart, type CartState } from "@/lib/patterns/cart-store";
import { BANNER, FOOT, HERO, IMG, LOOK, NAV, PRODUCTS, STORY, TAGLINE, type Product } from "./content";
import { BagI, Btn, Burger, CatIcon, Chevron, Close, Emblem, Expand, Hook, IcGlobe, IcNeedle, IcTag, Minus, Out, Plus } from "./ui";

const eur = (n: number) => formatPrice(n, "fr-FR", "EUR").replace(/\s/g, "").replace(",00", "");

/* ---------- loader: a black veil; the header emblem waits in the middle ---------- */
export function Loader() {
  return <div className="um-loader" data-loader aria-hidden="true" />;
}

/* ---------- top banner: scroll progress, rotating notices, language ---------- */
export function Banner() {
  return (
    <div className="um-banner" data-banner data-ui>
      <span className="um-banner_pr" data-progress />
      <div className="um-banner_msgs">
        <div className="um-banner_rot" data-rot>
          {BANNER.map((m, i) => <p key={i} className={i === 0 ? "is-active" : ""} data-ann>{m}</p>)}
        </div>
        <div className="um-banner_mq" aria-hidden="true"><div className="um-banner_mqt" data-mq>{[0, 1, 2, 3].map((k) => BANNER.map((m, i) => <span key={`${k}${i}`}>{m}</span>))}</div></div>
      </div>
      <div className="um-banner_lang">
        <button type="button" className="is-on"><span className="d">English</span><span className="m">En</span></button>
        <button type="button"><span className="d">Français</span><span className="m">Fr</span></button>
        <button type="button" className="um-banner_x" data-banner-x aria-label="Close banner"><Close /></button>
      </div>
    </div>
  );
}

export function Header({ count }: { count: number }) {
  return (
    <header className="um-head" data-head>
      <nav className="um-nav" aria-label="Main" data-ui>
        {NAV.map((n) => <a key={n.label} href={n.href} className="um-b">{n.label}</a>)}
      </nav>
      <button type="button" className="um-b um-b--sq um-head_burger" data-menu-open data-ui aria-label="Open menu"><Burger /></button>
      <a href="#top" className="um-logo" data-logo aria-label="Umbra home"><span data-logo-in><Emblem /></span></a>
      <button type="button" className="um-bg um-head_bag" data-bag-open data-ui aria-label={`Open bag, ${count} items`}>
        <span className="um-b um-b--sq"><BagI /></span>
        <span className="um-b um-head_bagl">Bag /&nbsp;<i data-count>{count}</i></span>
      </button>
    </header>
  );
}

/* ---------- hero: the gallery room ---------- */
export function Hero() {
  return (
    <section className="um-hero" id="top" data-hero aria-label="Hero">
      <canvas className="um-hero_c" data-room aria-hidden="true" />
      <div className="um-hero_fallback" data-room-fallback aria-hidden="true"><img src={IMG(HERO.screens[0])} alt="" /></div>
      <div className="um-hero_labels">
        {HERO.labels.map((l, i) => <span key={l} className={`um-mono l${i}`} data-hero-t>{l}</span>)}
      </div>
      <button type="button" className="um-bg um-hero_film" data-film-open data-film-btn>
        <span className="um-b um-b--sq"><Expand /></span><span className="um-b">{HERO.film}</span>
      </button>
      <a href="#shop" className="um-bimg um-hero_latest" data-hero-btn>
        <span className="um-bimg_i"><img src={IMG("story")} alt="" /></span>
        <span className="um-bimg_a"><span className="s"><Hook /></span><span className="e"><Hook /></span></span>
        <span className="um-bimg_l">{HERO.latest}</span>
      </a>
    </section>
  );
}

export function Tagline() {
  return (
    <section className="um-tag" data-ui-late>
      <p className="um-tag_p" data-blur>
        {TAGLINE.before} <span className="um-tag_ic" data-blur-last><Emblem /></span> {TAGLINE.after}
      </p>
    </section>
  );
}

function Card({ p, onAdd }: { p: Product; onAdd: (p: Product) => void }) {
  return (
    <article className="um-card">
      <div className="um-card_m" data-story tabIndex={0}>
        <div className="um-card_imgs">
          {p.imgs.map((im, i) => (
            <div key={im} className={`um-card_img ${i === 0 ? "is-visible" : ""}`} data-hs-img>
              <div className="um-lazy" data-lazy><img src={IMG(im)} alt={i === 0 ? p.alt : ""} loading="lazy" /></div>
            </div>
          ))}
        </div>
        <div className="um-card_bars" aria-hidden="true">{p.imgs.map((im) => <i key={im} data-hs-bar />)}</div>
        <div className="um-card_tags">{p.tags.map((t) => <span key={t} className="um-b um-b--tag">{t}</span>)}</div>
        <button type="button" className="um-card_qa" onClick={() => onAdd(p)}><span>Quick add</span></button>
      </div>
      <div className="um-card_info">
        <div>
          <h3 className="um-mono">{p.name}</h3>
          <p className="um-mono um-card_pr">{eur(p.price)}</p>
        </div>
        <div className="um-card_r">
          <a href="#shop" className="um-b um-b--sq um-card_go" aria-label={`View ${p.name}`}><Hook /></a>
          <div className="um-card_sw">{p.colors.map((c, i) => <i key={c} className={i === p.colors.length - 1 ? "is-on" : ""} style={{ ["--c" as string]: c }} />)}</div>
        </div>
      </div>
    </article>
  );
}

export function Collection({ onAdd }: { onAdd: (p: Product) => void }) {
  return (
    <section className="um-col" id="shop" aria-label="New collection">
      <div className="um-rule" />
      <div className="um-col_h">
        <h2 className="um-mono">New collection</h2>
        <Btn href="#lookbook" className="um-col_all">All pieces</Btn>
      </div>
      <div className="um-col_grid">{PRODUCTS.map((p) => <Card key={p.id} p={p} onAdd={onAdd} />)}</div>
      <div className="um-col_sticky"><Btn href="#lookbook">All pieces</Btn></div>
    </section>
  );
}

export function Story() {
  return (
    <section className="um-story" id="story" aria-label="Our story" data-story-sec>
      <div className="um-story_img" data-story-img>
        <div className="um-lazy" data-lazy><img src={IMG(STORY.img)} alt={STORY.alt} data-story-zoom /></div>
        {STORY.spots.map((s) => (
          <button key={s.label} type="button" className="um-spot" style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-label={`${s.label}, ${eur(s.price)}`}>
            <i /><span className="um-spot_t"><b className="um-mono">{s.label}</b><em className="um-mono">{eur(s.price)}</em></span>
          </button>
        ))}
      </div>
      <div className="um-story_bar">
        <div className="um-rule" />
        <div className="um-story_row">
          <h2 className="um-mono">{STORY.title}</h2>
          <div className="um-story_ic" aria-hidden="true"><IcTag /><IcNeedle /><IcGlobe /></div>
          <Btn href="#story" className="um-story_cta">{STORY.cta}</Btn>
        </div>
      </div>
      <div className="um-story_mb"><Btn href="#story">{STORY.cta}</Btn></div>
    </section>
  );
}

export function Look() {
  return (
    <section className="um-look" id="lookbook" aria-label="Our products" data-look>
      <div className="um-rule" />
      <div className="um-look_l">
        <div className="um-look_top">
          <h2 className="um-mono um-look_lab">{LOOK.label}</h2>
          <p className="um-h2">{LOOK.title[0]} <br />{LOOK.title[1]}</p>
          <Btn href="#shop">{LOOK.cta}</Btn>
        </div>
        <div className="um-look_th" role="tablist" aria-label="Categories">
          {LOOK.cats.map((c, i) => (
            <button key={c.id} type="button" role="tab" aria-selected={i === 0} aria-label={c.label} className={`um-look_t ${i === 0 ? "is-active" : ""}`} data-look-t={i}>
              <span className="um-look_tim"><img src={IMG(c.img)} alt="" /></span>
              <span className="um-look_tic"><CatIcon k={c.icon} /></span>
              <span className="um-look_tar"><Hook /></span>
            </button>
          ))}
        </div>
      </div>
      <div className="um-look_r" data-look-track>
        {LOOK.cats.map((c, i) => (
          <figure key={c.id} className="um-look_s" data-look-s={i}>
            <div className="um-look_main"><img src={IMG(c.img)} alt={`${c.label} from the Penumbra drop`} /></div>
            <figcaption className="um-b um-b--tag">{c.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="um-foot" aria-label="Footer">
      <div className="um-foot_top">
        <div className="um-foot_c1">
          <h2 className="um-mono">More info</h2>
          <ul>{FOOT.info.map((l) => <li key={l}><a href="#top" className="um-ul">{l}</a></li>)}</ul>
        </div>
        <div className="um-foot_c2">
          <h2 className="um-mono um-foot_mh">Media</h2>
          <ul>{FOOT.social.map((l) => <li key={l}><a href="#top"><span className="um-ul">{l}</span><span className="um-b um-b--sq"><Out /></span></a></li>)}</ul>
        </div>
        <div className="um-foot_c3"><Btn href="#top">{FOOT.contact}</Btn></div>
      </div>
      <div className="um-rule um-foot_rule" />
      <div className="um-foot_btm">
        <canvas className="um-foot_g" data-grad aria-hidden="true" />
        <span className="um-foot_copy" data-copy aria-hidden="true">©</span>
        <div className="um-word" data-word aria-label="Umbra">{"UMBRA".split("").map((l, i) => <span key={i} aria-hidden="true">{l}</span>)}</div>
        <p className="um-foot_note">{FOOT.note}</p>
      </div>
    </footer>
  );
}

/* ---------- bag: the page shrinks into a card on the left ---------- */
export function BagPanel({ cart, state }: { cart: Cart; state: CartState }) {
  return (
    <aside className="um-bag" data-bag aria-hidden="true" aria-label="Bag">
      <div className="um-bag_h">
        <span className="um-bag_w">UMBRA</span>
        <span className="um-mono um-bag_t">Bag [{String(state.count).padStart(2, "0")}]</span>
        <button type="button" className="um-bg is-dark" data-bag-close><span className="um-b um-b--sq"><Close /></span><span className="um-b">Close</span></button>
      </div>
      <div className="um-bag_card" data-bag-close aria-hidden="true" />
      <div className="um-bag_r">
        {state.lines.length === 0 ? (
          <div className="um-bag_empty">
            <p className="um-mono">Your bag is empty</p>
            <button type="button" className="um-b is-dark" data-bag-close>Keep shopping</button>
          </div>
        ) : (
          <>
            <ul className="um-bag_list">
              {state.lines.map((l) => (
                <li key={l.id}>
                  <span className="um-bag_im"><img src={l.image} alt="" /></span>
                  <div className="um-bag_c">
                    <p className="um-mono">{l.name}</p>
                    <p className="um-bag_m">{l.meta}</p>
                    <div className="um-bag_q" role="group" aria-label={`Quantity of ${l.name}`}>
                      <button type="button" onClick={() => cart.setQty(l.id, l.qty - 1)} aria-label="Decrease"><Minus /></button>
                      <span className="um-mono">{l.qty}</span>
                      <button type="button" onClick={() => cart.setQty(l.id, l.qty + 1)} aria-label="Increase"><Plus /></button>
                    </div>
                  </div>
                  <div className="um-bag_p">
                    <span className="um-mono">{eur(l.price * l.qty)}</span>
                    <button type="button" className="um-ul" onClick={() => cart.remove(l.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="um-bag_sum"><span className="um-mono">Subtotal</span><span className="um-mono">{eur(state.subtotal)}</span></div>
            <button type="button" className="um-b is-dark um-bag_go" data-checkout>Checkout</button>
            <p className="um-bag_note" data-checkout-note hidden>This is a design replica: checkout is a sample and nothing is charged.</p>
          </>
        )}
      </div>
      <p className="um-bag_f">* Shipping and discounts are calculated at checkout.</p>
    </aside>
  );
}

export function Menu() {
  return (
    <aside className="um-menu" data-menu aria-hidden="true" aria-label="Menu">
      <div className="um-menu_h">
        <button type="button" className="um-b um-b--sq is-dark" data-menu-close aria-label="Close menu"><Close /></button>
        <span className="um-bag_w">UMBRA</span>
      </div>
      <ul className="um-menu_l">
        {NAV.map((n) => <li key={n.label}><a href={n.href} data-menu-close>{n.label}<Chevron /></a></li>)}
      </ul>
      <div className="um-menu_lang"><span>Français</span><span className="is-on">English</span></div>
    </aside>
  );
}

export function FilmViewer() {
  return (
    <div className="um-film" data-film aria-hidden="true" role="dialog" aria-label="Film">
      <div className="um-film_stage" data-film-stage />
      <button type="button" className="um-bg um-film_x" data-film-close><span className="um-b um-b--sq"><Close /></span><span className="um-b">Close</span></button>
    </div>
  );
}
