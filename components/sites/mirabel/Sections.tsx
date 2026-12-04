"use client";

import type { ReactNode } from "react";
import { formatPrice, type Cart, type CartState } from "@/lib/patterns/cart-store";
import { FOOT_LINKS, HERO, IMG, INGREDIENTS, NAV, NEEDS, POSTS, PRODUCT_CATS, PRODUCTS, SERIES, STATEMENT, type Product } from "./content";
import {
  Arrow, Bag, Burger, Chevron, Clock, Close, IlDrop, IlHand, IlJar, IlOat, IlPen, IlShield, IlSparkle, IlSprout, IlStars,
  Insta, Logo, Minus, NeedIcon, Pin, Plus, Seal, SeriesIcon, User,
} from "./icons";

/* ---------- buttons ---------- */
export function Btn({ children, href = "#", light, className = "", onClick }: { children: ReactNode; href?: string; light?: boolean; className?: string; onClick?: () => void }) {
  return (
    <a href={href} className={`btn ${light ? "btn--light" : ""} ${className}`} onClick={onClick ? (e) => { e.preventDefault(); onClick(); } : undefined}>
      <span className="btn_l">{children}</span>
      <span className="btn_i"><Arrow /><Arrow /></span>
    </a>
  );
}
function BuyBtn({ onClick, label = "Add to cart" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="btn btn--alt btn--up" onClick={onClick}>
      <span className="btn_i"><Bag /><Bag /></span>
      <span className="btn_l">{label}</span>
    </button>
  );
}

/* ---------- header ---------- */
export function Header({ count }: { count: number }) {
  return (
    <>
      <div className="mb-notice">Free shipping on orders over 40,00 € (sample offer)</div>
      <header className="mb-head" data-head>
        <a href="#top" className="mb-logo" aria-label="Mirabel home"><Logo /></a>
        <div className="mb-head_r">
          <nav className="hpill hnav" aria-label="Main">
            <ul>
              {NAV.links.map((l) => (
                <li key={l.label} className={l.sub ? "has-sub" : ""}>
                  <a href={l.href} className="ulink">{l.label}{l.sub && <Chevron />}</a>
                  {l.sub && <ul className="sub">{l.sub.map((s) => <li key={s}><a href="#products" className="ulink">{s}</a></li>)}</ul>}
                </li>
              ))}
            </ul>
          </nav>
          <div className="hpill hicons">
            <button type="button" className="hicon" data-cart-toggle aria-label={`Cart, ${count} items`} data-items={count}><Bag /><span className="hbadge">{count}</span></button>
            <a href="#top" className="hicon" aria-label="Account"><User /></a>
          </div>
          <button type="button" className="hpill hburger" data-menu-toggle aria-label="Menu"><Burger /></button>
        </div>
      </header>
    </>
  );
}

/* ---------- burger: mega menu ---------- */
export function Menu() {
  return (
    <aside className="mm" data-menu aria-hidden="true">
      <div className="mm_body" data-mm-body>
        <div className="mm_inner" data-mm-inner>
          <div className="mm_side" data-mm-side>
            <div className="mm_side_in">
              <div className="mm_h">Products</div>
              <ul className="mm_cats">{PRODUCT_CATS.map((c) => <li key={c} data-mm-item><a href="#products" data-close>{c}</a></li>)}</ul>
              <a href="#products" className="btn btn--ghost-light" data-close data-mm-item><span className="btn_l">Shop all products</span></a>
            </div>
            <div className="mm_marquee" aria-hidden><div className="mm_marquee_t" data-mm-marquee>{"Oat milk and over 95% natural ingredients  –  Oat milk and over 95% natural ingredients  –  "}</div></div>
          </div>
          <div className="mm_main">
            <div data-mm-item>
              <div className="mm_h">Series</div>
              <div className="mm_series">
                {SERIES.map((s) => (
                  <a key={s.id} href="#series" className="mm_s" data-close>
                    <span className="mm_s_img" style={{ background: s.color }}><img src={IMG(s.img)} alt="" loading="lazy" /></span>
                    <span>{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
            <div data-mm-item>
              <div className="mm_h">Need</div>
              <div className="pills">{NEEDS.map((n, i) => <a key={n} href="#products" className="pill-l" data-close><NeedIcon i={i} />{n}</a>)}</div>
            </div>
            <div className="mm_links" data-mm-item>
              {FOOT_LINKS.map((col, i) => <ul key={i}>{col.map((l) => <li key={l}><a href="#top" className="ulink" data-close>{l}</a></li>)}{i === 2 && <li className="gap"><a href="#top" className="ulink" data-close>Log in / Sign up</a></li>}</ul>)}
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="mm_close" data-menu-toggle aria-label="Close menu"><Close /></button>
    </aside>
  );
}

/* ---------- cart popover ---------- */
export function CartPanel({ cart, state }: { cart: Cart; state: CartState }) {
  const left = cart.toFreeShipping();
  return (
    <aside className="cartp" data-cart aria-hidden="true" aria-label="My cart">
      <header className="cartp_h">
        <div className="cartp_t">My Cart{state.count > 0 && <span> ({state.count})</span>}</div>
        <button type="button" className="cartp_x" data-cart-toggle aria-label="Close cart"><Close /></button>
      </header>
      {state.lines.length === 0 ? (
        <p className="cartp_empty">Your cart is empty</p>
      ) : (
        <>
          <ul className="cartp_list">
            {state.lines.map((l) => (
              <li key={l.id} className="cl">
                <span className="cl_img"><img src={l.image} alt="" /></span>
                <div className="cl_c">
                  <div className="cl_n">{l.name}</div>
                  <div className="cl_m">{l.meta}</div>
                  <div className="cl_row">
                    <div className="qty" role="group" aria-label={`Quantity of ${l.name}`}>
                      <button type="button" onClick={() => cart.setQty(l.id, l.qty - 1)} aria-label="Decrease"><Minus /></button>
                      <span aria-live="polite">{l.qty}</span>
                      <button type="button" onClick={() => cart.setQty(l.id, l.qty + 1)} aria-label="Increase"><Plus /></button>
                    </div>
                    <span className="cl_p">{formatPrice(l.price * l.qty)}</span>
                  </div>
                </div>
                <button type="button" className="cl_x" onClick={() => cart.remove(l.id)} aria-label={`Remove ${l.name}`}><Close /></button>
              </li>
            ))}
          </ul>
          <div className="cartp_sum"><span>Subtotal</span><strong>{formatPrice(state.subtotal)}</strong></div>
          <div className="cartp_ship">{left > 0 ? <>Add {formatPrice(left)} more for free shipping</> : <>Free shipping unlocked</>}<span className="bar"><i style={{ width: `${Math.min(100, (state.subtotal / 40) * 100)}%` }} /></span></div>
        </>
      )}
      <footer className="cartp_f">
        <a href="#products" className="ulink" data-cart-toggle>Keep shopping</a>
        <Btn href="#" className="btn--dark" onClick={() => { const n = document.querySelector<HTMLElement>(".mirabel [data-checkout-note]"); if (n) n.hidden = false; }}>Checkout</Btn>
      </footer>
      <p className="cartp_note" data-checkout-note hidden>This is a design replica: checkout is a sample and nothing is charged.</p>
    </aside>
  );
}

/* ---------- hero ---------- */
export function Hero() {
  return (
    <section className="hero" id="top" data-hero data-color="#E56A27">
      <div className="hero_bg" data-hero-clip><div className="hero_bg_in" data-hero-img><img src={IMG("hero")} alt="A frosted pump bottle on a warm orange backdrop" /></div></div>
      <div className="hero_c">
        <div className="hero_seal" data-hero-t><Seal /></div>
        <div className="hero_label" data-hero-t>{HERO.label}</div>
        <h1 className="hero_t" data-hero-t>{HERO.title}</h1>
        <p className="hero_p" data-hero-t>{HERO.text}</p>
        <div className="hero_a" data-hero-a><Btn href="#products" light>{HERO.cta}</Btn></div>
      </div>
    </section>
  );
}

/* ---------- statement: a sentence that zips in sideways ---------- */
export function Statement() {
  return (
    <section className="stm" id="story" data-stm data-color="#F6EBDD">
      <div className="stm_in" data-stm-in>
        <h2 className="h2 stm_h" data-lf>{STATEMENT}</h2>
        <div className="stm_row" data-stm-track>
          <div className="sg sg--1"><div className="part st1" data-part><span className="st1_a">Body care</span><span>products</span></div></div>
          <div className="sg sg--2">
            <div className="part v tr" data-part><span>made</span><span>with</span></div>
            <div className="part st2" data-part><IlOat /><div className="v tl"><span>Oat</span><span>milk</span></div></div>
          </div>
          <div className="sg sg--3">
            <div className="part" style={{ color: "#602918" }} data-part><span>& soft</span></div>
            <div className="part" data-part><IlSprout /></div>
            <div className="part st3 v" data-part><span className="g">Meadow</span><span>botanicals,</span></div>
          </div>
          <div className="sg sg--4">
            <div className="part st4" data-part><IlStars /><span>blended</span></div>
            <div className="part st5 v tc" data-part><span>by hand in</span><span className="row"><span>small</span><IlJar /><span>batches,</span></span></div>
          </div>
          <div className="sg sg--5">
            <div className="part st6" data-part><span className="st6_a">Designed</span><span className="st6_i"><IlPen /></span></div>
            <div className="part" data-part><span>to bring</span></div>
            <div className="part st7" data-part>
              <span className="st7_a"><IlDrop /><span>comfort</span></span>
              <span className="st7_b"><span>& calm</span><IlShield /></span>
            </div>
          </div>
          <div className="sg sg--6">
            <div className="part st8" data-part>
              <span className="st8_a"><IlHand /><span className="v"><small>and pure</small><span className="u">softness</span></span></span>
              <span className="st8_b"><IlSparkle /><span>every day.</span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- section header ---------- */
function SHead({ label, title, text, center, lf, children }: { label?: string; title: string; text?: string; center?: boolean; lf?: boolean; children?: ReactNode }) {
  return (
    <header className={`shead ${center ? "is-c" : ""}`} data-lf-box={lf ? "" : undefined} data-rv={center ? "" : undefined}>
      {label && <div className="shead_l">{label}</div>}
      <h2 className="h2" data-lf={lf ? "" : undefined}>{title}</h2>
      {text && <p className="shead_p" data-lf={lf ? "" : undefined}>{text}</p>}
      {children}
    </header>
  );
}

/* ---------- featured products: a drifting rail ---------- */
function ProductCard({ p, onAdd }: { p: Product; onAdd: (p: Product) => void }) {
  return (
    <article className="pc">
      <a href="#" className="pc_img" data-cursor="View product" style={{ background: p.bg }} onClick={(e) => e.preventDefault()} draggable={false}>
        <img src={IMG(p.img)} alt={p.name} loading="lazy" draggable={false} />
      </a>
      <div className="pc_c">
        <span className="tag">{p.size}</span>
        <h3 className="pc_t">{p.name}</h3>
        <p className="pc_p">{p.text}</p>
        <div className="pc_f">
          <span className="pc_price">{formatPrice(p.price)}</span>
          <BuyBtn onClick={() => onAdd(p)} />
        </div>
      </div>
    </article>
  );
}
export function Featured({ onAdd }: { onAdd: (p: Product) => void }) {
  const list = [...PRODUCTS, ...PRODUCTS];
  return (
    <section className="feat" id="products" data-color="#F6EBDD">
      <SHead label="Chosen with care" title="Featured Products" text="Our most loved formulas for soft, comfortable skin at every age." center />
      <div className="rail" data-rail data-rv>
        <div className="rail_t" data-rail-track>
          {list.map((p, i) => <div className="rail_s" key={i} aria-hidden={i >= PRODUCTS.length || undefined}><ProductCard p={p} onAdd={onAdd} /></div>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- explore the series: pinned fan deck ---------- */
export function SeriesSec() {
  return (
    <section className="ser" id="series" data-ser>
      <div className="ser_in">
        <SHead title="Explore the Series" center />
        <div className="deck" data-deck>
          {SERIES.map((s) => (
            <div className="fan" key={s.id} data-fan data-color={s.color}>
              <article className="sc">
                <a href="#" className="sc_img" onClick={(e) => e.preventDefault()} draggable={false}><img src={IMG(s.img)} alt={`${s.name} line`} draggable={false} /></a>
                <div className="sc_c">
                  <div className="sc_t">{s.name}</div>
                  <p className="sc_p">{s.text}</p>
                  <a href="#" className="btn btn--alt" onClick={(e) => e.preventDefault()}><span className="btn_l">{s.name} line</span></a>
                </div>
              </article>
            </div>
          ))}
        </div>
        <div className="dots" data-dots>{SERIES.map((s, i) => <button key={s.id} type="button" aria-label={`Show ${s.name}`} data-dot={i} />)}</div>
      </div>
    </section>
  );
}

/* ---------- key ingredients: pinned horizontal track ---------- */
export function Ingredients() {
  return (
    <section className="ing" id="ingredients" data-ing data-color="#F6EBDD">
      <div className="ing_in" data-ing-box>
        <SHead label="From the meadow" title="Key Ingredients" text="Oats first, then a handful of flowers, oils and waxes we know well, chosen to hydrate, soothe and protect skin of every age." lf>
          <div className="shead_a"><Btn href="#ingredients">Read more</Btn></div>
        </SHead>
        <div className="ing_rail" data-ing-scroll>
          <div className="ing_t" data-ing-track>
            {INGREDIENTS.map((g) => (
              <article className="ig" key={g.name}>
                <div className="ig_img"><img src={IMG(g.img)} alt={g.name} loading="lazy" /></div>
                <div className="ig_c"><div className="ig_t">{g.name}</div><p className="ig_p">{g.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- journal ---------- */
export function Journal() {
  const [big, ...rest] = POSTS;
  return (
    <section className="jr" id="journal" data-color="#F6EBDD">
      <SHead title="Our Journal" text="Small rituals, ingredient notes and stories from family bathrooms." center />
      <div className="jr_g">
        <a href="#journal" className="post post--big" data-rv>
          <span className="post_img"><img src={IMG(big.img)} alt="" loading="lazy" /></span>
          <span className="post_t">{big.title}</span>
          <span className="post_p">{big.text}</span>
          <span className="post_m"><Clock />{big.time}</span>
        </a>
        <div className="jr_list">
          {rest.map((p) => (
            <a href="#journal" className="post post--row" key={p.title} data-rv>
              <span className="post_img"><img src={IMG(p.img)} alt="" loading="lazy" /></span>
              <span className="post_c"><span className="post_t">{p.title}</span><span className="post_m"><Clock />{p.time}</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */
export function Footer() {
  return (
    <footer className="ft" data-color="#D4DDF3">
      <div className="ft_g">
        <div className="ft_l">
          <form className="sub" onSubmit={(e) => { e.preventDefault(); (e.currentTarget.querySelector("[data-sub-ok]") as HTMLElement).hidden = false; }}>
            <div className="sub_t">Love at first bath <IlSparkle /></div>
            <p>Join our letter for gentle skincare tips, early access to new blends and family offers.</p>
            <div className="sub_row">
              <input type="email" required placeholder="Your email here.." aria-label="Email" />
              <button type="submit" className="btn btn--alt"><span className="btn_l">Subscribe</span></button>
            </div>
            <p className="sub_ok" data-sub-ok hidden>Thank you. This is a sample form, nothing was sent.</p>
          </form>
          <div className="ft_links">{FOOT_LINKS.map((c, i) => <ul key={i}>{c.map((l) => <li key={l}><a href="#top" className="ulink">{l}</a></li>)}{i === 2 && <li className="gap"><a href="#top" className="ulink">Log in / Sign up</a></li>}</ul>)}</div>
          <div className="ft_addr">
            <p>A: 12 Meadow Lane, Ardel Valley (sample address)</p>
            <p>T: <a href="#top" className="ul">+00 000 000 000</a></p>
            <p>M: <a href="#top" className="ul">hello@mirabel.example</a></p>
            <p className="ft_soc">Follow us <a href="#top" aria-label="Instagram"><Insta /></a><a href="#top" aria-label="Pinterest"><Pin /></a></p>
          </div>
        </div>
        <div className="ft_r">
          <div className="ft_h">Products</div>
          <ul className="ft_cats">{PRODUCT_CATS.map((c) => <li key={c}><a href="#products">{c}</a></li>)}</ul>
          <div className="ft_h">Series</div>
          <div className="pills">{SERIES.map((s, i) => <a key={s.id} href="#series" className="pill-l"><SeriesIcon i={i} />{s.name}</a>)}</div>
          <div className="ft_h">Need</div>
          <div className="pills">{NEEDS.map((n, i) => <a key={n} href="#products" className="pill-l"><NeedIcon i={i} />{n}</a>)}</div>
        </div>
      </div>
      <div className="ft_b">
        <span>Design replica of penelope-care.com for study. Mirabel is fictional; all names, prices and copy are sample content.</span>
        <span>Photos: Unsplash</span>
      </div>
    </footer>
  );
}

export function Cursor() {
  return <div className="mcur" data-cursor-el aria-hidden><span data-cursor-label>View product</span></div>;
}

export function Toast() {
  return <div className="toast" data-toast role="status" aria-live="polite" />;
}
