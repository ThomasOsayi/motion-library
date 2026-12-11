"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createCart, useCart, type CartProduct } from "@/lib/patterns/cart-store";
import { hideHeader } from "@/lib/patterns/hide-header";
import { useBoxPicker, placeStageWords } from "@/lib/patterns/gift-box-picker";
import { drawCountdown } from "@/lib/patterns/draw-countdown";
import { BarArt, BiteArt, BoxArt, CaseArt } from "./Art";
import {
  BAND, BOXES, DEFAULT_BOX, FLAVOURS, FOOTER, FOOTNOTE, HERO, NAV, PICKER, RAIL, REVIEWS, TASTES, U, fmt,
} from "./content";

const cart = createCart({ maxQty: 99, freeShippingFrom: 400 });

/* ---------- icons ---------- */
const I = {
  burger: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 6h18M3 12h18M3 18h18" /></svg>,
  user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>,
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>,
  bag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 5l14 14M19 5 5 19" /></svg>,
  chev: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m9 6 6 6-6 6" /></svg>,
  down: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m6 9 6 6 6-6" /></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 2h6" /></svg>,
  truck: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" /><circle cx="6" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>,
  leaf: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 20c0-9 6-15 15-15 0 9-6 15-15 15ZM5 20l8-8" /></svg>,
  heart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>,
  plusBag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2M12 12v6M9 15h6" /></svg>,
  lock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="10" width="14" height="10" rx="1" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>,
  insta: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></svg>,
};
const TRUST_ICONS = [I.truck, I.clock, I.leaf, I.heart];

const flavourById = Object.fromEntries(FLAVOURS.map((f) => [f.id, f]));

/* ---------- small pieces ---------- */
function Logo() {
  return <span className="ms-logo">MORSEL<sup>®</sup></span>;
}

/** Rating row drawn as chocolate pieces with a bite out; `value` 0..5 fills them left to right. */
function Bites({ value }: { value: number }) {
  return (
    <span className="ms-bites" role="img" aria-label={`${value} of 5, sample rating`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const f = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="ms-bite">
            <svg viewBox="0 0 30 18"><path d="M2 4a3 3 0 0 1 3-3h17c1 2.5 3.5 3.5 6 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z" /></svg>
            <svg viewBox="0 0 30 18" className="on" style={{ clipPath: `inset(0 ${(1 - f) * 100}% 0 0)` }}>
              <path d="M2 4a3 3 0 0 1 3-3h17c1 2.5 3.5 3.5 6 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z" />
            </svg>
          </span>
        );
      })}
    </span>
  );
}

function boxProduct(k: string): CartProduct {
  const b = BOXES.find((x) => x.key === k)!;
  return { id: "box-" + b.key, name: `Gift box ${b.shape === "heart" ? "heart " : ""}${b.size}, ${b.name} (${b.grams} g)`, price: b.price, meta: b.key };
}

/* ---------- header ---------- */
function Header({ onCart, onMenu, onSearch, count }: { onCart: () => void; onMenu: () => void; onSearch: () => void; count: number }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => hideHeader(ref.current!, { after: 120, minDelta: 4 }), []);
  return (
    <header ref={ref} className={`ms-header${open !== null ? " has-open" : ""}`} onMouseLeave={() => setOpen(null)}>
      <nav className="ms-header__primary" aria-label="Main">
        <button type="button" className="ms-icon ms-only-m" aria-label="Menu" onClick={onMenu}>{I.burger}</button>
        <ul className="ms-only-d">
          {NAV.left.map((n, i) => (
            <li key={n.label} className={`ms-navitem${open === i ? " is-open" : ""}`} onMouseEnter={() => setOpen(n.mega ? i : null)}>
              <a href="#" onClick={(e) => e.preventDefault()} aria-expanded={n.mega ? open === i : undefined} onFocus={() => setOpen(n.mega ? i : null)}>
                {n.label}
              </a>
              {n.mega && (
                <div className="ms-mega" hidden={open !== i}>
                  <ul className="ms-mega__lists">
                    {n.mega.map((c) => (
                      <li key={c.head}>
                        <a href="#" className="ms-h6">{c.head}</a>
                        {c.links.length > 0 && (
                          <ul>{c.links.map((l) => <li key={l}><a href="#" className="ms-faded">{l}</a></li>)}</ul>
                        )}
                      </li>
                    ))}
                  </ul>
                  <a href="#" className="ms-mega__promo">
                    <span className="ms-mega__img"><img src={n.promo!.photo} alt="" loading="lazy" /></span>
                    <span className="ms-h6">{n.promo!.title}</span>
                    {"sub" in n.promo! && <span className="ms-mega__sub">{(n.promo as { sub: string }).sub}</span>}
                    <span className="ms-mega__cta">{n.promo!.cta} →</span>
                  </a>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <a href="#" className="ms-header__logo" aria-label="Morsel home" onMouseEnter={() => setOpen(null)}><Logo /></a>
      <nav className="ms-header__secondary" aria-label="Secondary" onMouseEnter={() => setOpen(null)}>
        <ul>
          {NAV.right.map((l) => <li key={l} className="ms-navitem ms-only-d"><a href="#">{l}</a></li>)}
          <li className="ms-only-d"><a href="#" className="ms-b2b">{NAV.b2b}</a></li>
          <li className="ms-only-d"><button type="button" className="ms-locale">EN {I.down}</button></li>
          <li className="ms-only-d"><a href="#" className="ms-icon" aria-label="Log in">{I.user}</a></li>
          <li><button type="button" className="ms-icon" aria-label="Search" onClick={onSearch}>{I.search}</button></li>
          <li>
            <button type="button" className="ms-icon ms-cartbtn" aria-label={`Cart, ${count} items`} onClick={onCart}>
              {I.bag}<span className={`ms-cartdot${count ? " is-on" : ""}`} />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

/* ---------- hero (photo + two product cards) ---------- */
function Hero({ add }: { add: (p: CartProduct) => void }) {
  return (
    <section className="ms-hero">
      <div className="ms-hero__media"><img src={HERO.photo} alt="Hands taking chocolates from an open gift box" /></div>
      <div className="ms-hero__content">
        <p className="ms-hero__eyebrow">{HERO.eyebrow}</p>
        <h1 className="ms-hero__title">{HERO.title}</h1>
        <p className="ms-hero__text">{HERO.text}</p>
        <div className="ms-hero__cards">
          {HERO.cards.map((c, i) => (
            <div className="ms-hcard" key={c.id}>
              <a href="#" className="ms-hcard__link" onClick={(e) => e.preventDefault()}>
                <span className="ms-hcard__img"><BoxArt shape={c.art.shape} lid={c.art.lid} ink={c.art.ink} words={c.art.words} seed={i + 4} /></span>
                <span className="ms-hcard__title">{c.name}</span>
                <span className="ms-hcard__price">{fmt(c.price)}</span>
              </a>
              <button type="button" className="ms-btn ms-btn--sm" onClick={() => add({ id: c.id, name: c.name, price: c.price, meta: "hero-" + i })}>
                Add to cart
              </button>
            </div>
          ))}
        </div>
        <a href="#" className="ms-link ms-hero__more">{HERO.more}</a>
        <p className="ms-deadline">{I.clock}<span>{HERO.deadline}</span></p>
      </div>
    </section>
  );
}

function Band() {
  return (
    <section className="ms-band">
      <div className="ms-band__inner">
        <div className="ms-band__media"><BarArt /></div>
        <div>
          <h2 className="ms-band__title">{BAND.title}</h2>
          <p className="ms-band__text">{BAND.text}</p>
          <a href="#" className="ms-btn ms-btn--cream">{BAND.cta}</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- the gift box picker ---------- */
function Picker({ active, picker, add }: { active: string; picker: ReturnType<typeof useBoxPicker>; add: (p: CartProduct, q: number) => void }) {
  const sec = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [facts, setFacts] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => placeStageWords(sec.current!, stage.current!), []);
  const box = BOXES.find((b) => b.key === active)!;
  const total = box.price * picker.qty;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      add(boxProduct(active), picker.qty);
      picker.flash("Added to cart ✓", 1800);
    }, 350);
  };
  return (
    <section ref={sec} className="ms-pp" data-active={active} id="small-gifts">
      <div className="ms-pp__scrim" aria-hidden="true" />
      <div className="ms-pp__words" aria-hidden="true">
        {BOXES.map((b) => (
          <div key={b.key} className="ms-pp__word" data-on={b.key === active || undefined}>
            <span>{b.words[0]}</span><span>{b.words[1]}</span>
          </div>
        ))}
      </div>
      <div className="ms-pp__inner">
        <div className="ms-pp__text">
          {BOXES.map((b) => (
            <div key={b.key} className="ms-pp__copy" hidden={b.key !== active}>
              <p className="ms-eyebrow">{PICKER.eyebrow}</p>
              {b.key === active ? <h2 className="ms-pp__title">{b.words[0]}<br />{b.words[1]}</h2> : <p className="ms-pp__title">{b.words[0]}<br />{b.words[1]}</p>}
              <p className="ms-pp__sub">{b.sub}</p>
              <div className="ms-pp__extra">
                <p className="ms-pp__lead">{b.flavours.map((f) => flavourById[f].name).join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
                <ul className="ms-pp__chips"><li>{b.grams} g</li><li>{b.flavours.length} flavours</li></ul>
              </div>
            </div>
          ))}
        </div>
        <div className="ms-pp__stage" ref={stage}>
          {BOXES.map((b, i) => (
            <div key={b.key} className="ms-pp__img" data-on={b.key === active || undefined}>
              <BoxArt shape={b.shape} lid={b.lid} ink={b.lidInk} words={b.words} seed={i} />
            </div>
          ))}
        </div>
        <div className="ms-pp__buy">
          <div>
            <p className="ms-label" id="ms-pick-label">{PICKER.label}</p>
            <div className="ms-pp__picker" role="group" aria-labelledby="ms-pick-label">
              {BOXES.map((b, i) => (
                <button key={b.key} type="button" className="ms-pick" aria-pressed={b.key === active} onClick={() => picker.pick(b.key)}>
                  <span className="ms-pick__thumb"><BoxArt shape={b.shape} lid={b.lid} ink={b.lidInk} words={b.words} seed={i} label={false} /></span>
                  <span className="ms-pick__text">
                    <span className="ms-pick__name">{b.name}</span>
                    <span className="ms-pick__meta">1 pc. · {fmt(b.price)}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <form className="ms-buy" onSubmit={submit}>
            <div className="ms-stepper">
              <button type="button" aria-label="Fewer" onClick={() => picker.step(-1)}>−</button>
              <input type="number" min={1} max={99} inputMode="numeric" aria-label="Quantity" value={picker.qty} onChange={(e) => picker.setQty(+e.target.value)} />
              <button type="button" aria-label="More" onClick={() => picker.step(1)}>+</button>
            </div>
            <button type="submit" className="ms-buy__cta" aria-busy={busy}>
              {picker.label ?? `${picker.qty > 1 ? "Add them to cart" : "Add to cart"} · ${fmt(total)}`}
            </button>
          </form>
          <ul className="ms-trust">
            {PICKER.trust.map((t, i) => <li key={t}>{TRUST_ICONS[i]}<span>{t}</span></li>)}
          </ul>
          <details className="ms-facts" open={facts} onToggle={(e) => setFacts((e.target as HTMLDetailsElement).open)}>
            <summary>{PICKER.facts}<span aria-hidden="true">{facts ? "−" : "+"}</span></summary>
            <div className="ms-facts__body">
              <p className="ms-facts__h">Ingredients (sample)</p>
              <p>Sample ingredient list for {box.name}: sugar, cocoa butter, whole MILK powder, cocoa mass, ALMONDS, PISTACHIOS, emulsifier (SOY lecithin), sea salt, natural vanilla. Allergens in capitals. Dark chocolate: cocoa solids 60% minimum. Milk chocolate: cocoa solids 35% minimum.</p>
              <table>
                <caption className="ms-facts__h">Nutrition (sample)</caption>
                <thead><tr><td /><th>per {box.grams} g</th><th>per 100 g</th></tr></thead>
                <tbody>
                  {[["Energy", 2240, "kJ"], ["Fat", 34, "g"], ["Carbohydrate", 46, "g"], ["of which sugars", 42, "g"], ["Protein", 9, "g"], ["Salt", 0.5, "g"]].map(([k, v, u]) => (
                    <tr key={k as string} className={k === "of which sugars" ? "sub" : undefined}>
                      <th>{k}</th><td>{Math.round((v as number) * box.grams) / 100} {u}</td><td>{v} {u}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </div>
      <div className="ms-foil" aria-hidden="true" />
    </section>
  );
}

function Tastes({ active }: { active: string }) {
  const box = BOXES.find((b) => b.key === active)!;
  return (
    <section className="ms-tastes">
      <div className="ms-container">
        <div className="ms-tastes__head">
          <p className="ms-eyebrow ms-eyebrow--caramel">{TASTES.eyebrow}</p>
          <h2 className="ms-tastes__title">{TASTES.title}</h2>
          <p className="ms-tastes__sub">{TASTES.sub}</p>
        </div>
        <ul className="ms-tastes__list">
          {FLAVOURS.map((f) => (
            <li key={f.id} className="ms-tastes__row" hidden={!box.flavours.includes(f.id)}>
              <div>
                <h3 className="ms-tastes__name">{f.name}</h3>
                <p className="ms-tastes__desc">{f.desc}</p>
              </div>
              <div className="ms-tastes__pic"><BiteArt shell={f.shell} fill={f.fill} bits={f.bits} /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- product rail ---------- */
function Rail({ add }: { add: (p: CartProduct) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const t = track.current!;
    setEdge({ start: t.scrollLeft < 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  };
  useEffect(() => {
    update();
    addEventListener("resize", update);
    return () => removeEventListener("resize", update);
  }, []);
  const go = (d: number) => {
    const t = track.current!;
    const card = t.querySelector<HTMLElement>(".ms-card")!;
    const per = Math.max(1, Math.floor(t.clientWidth / card.offsetWidth));
    t.scrollBy({ left: d * per * (card.offsetWidth + 24), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <section className="ms-rail">
      <div className="ms-container">
        <div className="ms-rail__head">
          <p className="ms-h6">{RAIL.eyebrow}</p>
          <h2 className="ms-h2">{RAIL.title}</h2>
        </div>
        <div className="ms-rail__wrap">
          <button type="button" className="ms-circle ms-circle--prev" aria-label="Previous" disabled={edge.start} onClick={() => go(-1)}>{I.chev}</button>
          <div className="ms-rail__track" ref={track} onScroll={update}>
            {RAIL.items.map((p) => (
              <div key={p.id} className="ms-card">
                <a href="#" className="ms-card__media" onClick={(e) => e.preventDefault()} draggable={false}>
                  <span className="ms-card__primary"><CaseArt color={p.color} accent={p.accent} label={p.name.split(". ")[1]?.replace("Morsel® ", "").split(",")[0] ?? "Mix"} /></span>
                  <img className="ms-card__secondary" src={p.photo} alt="" loading="lazy" draggable={false} />
                  {p.badge && <span className="ms-card__badge">{p.badge}</span>}
                </a>
                <div className="ms-card__info">
                  <a href="#" className="ms-card__title">{p.name}</a>
                  <div className="ms-card__row">
                    <span className="ms-card__price">{fmt(p.price)}</span>
                    <button type="button" className="ms-card__quick" aria-label={`Add ${p.name} to cart`} onClick={() => add({ id: p.id, name: p.name, price: p.price, meta: "rail" })}>{I.plusBag}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button type="button" className="ms-circle ms-circle--next" aria-label="Next" disabled={edge.end} onClick={() => go(1)}>{I.chev}</button>
        </div>
        <div className="ms-rail__cta"><a href="#" className="ms-btn">{RAIL.cta}</a></div>
      </div>
    </section>
  );
}

/* ---------- reviews (sample tiles only) ---------- */
function Reviews() {
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const r = row.current!;
    setEdge({ start: r.scrollLeft < 4, end: r.scrollLeft + r.clientWidth >= r.scrollWidth - 4 });
  };
  const go = (d: number) => row.current!.scrollBy({ left: d * (row.current!.clientWidth * 0.8), behavior: "smooth" });
  return (
    <section className="ms-reviews">
      <div className="ms-container ms-reviews__wrap">
        <div>
          <h2 className="ms-reviews__h">{REVIEWS.title}</h2>
          <div className="ms-reviews__scores">
            <div className="ms-reviews__line"><Bites value={4.5} /><b>{REVIEWS.score}</b><span>{REVIEWS.count}</span></div>
            <div className="ms-reviews__line"><b>{REVIEWS.recommend}</b><span>{REVIEWS.where}</span></div>
          </div>
          <p className="ms-reviews__note">{REVIEWS.note}</p>
          <a href="#" className="ms-pill ms-only-d">{REVIEWS.all}</a>
        </div>
        <div className="ms-reviews__car">
          <button type="button" className="ms-arrow ms-arrow--prev" aria-label="Previous reviews" disabled={edge.start} onClick={() => go(-1)}>←</button>
          <div className="ms-reviews__track" ref={row} onScroll={update}>
            {REVIEWS.tiles.map((t, i) => (
              <article key={i} className="ms-tile">
                <div className="ms-tile__top"><span>{t.verdict}</span><span className="ms-tile__tag">Placeholder</span></div>
                <p className="ms-tile__text">{t.text}</p>
                <span className="ms-tile__who">{t.who}</span>
              </article>
            ))}
          </div>
          <button type="button" className="ms-arrow ms-arrow--next" aria-label="Next reviews" disabled={edge.end} onClick={() => go(1)}>→</button>
        </div>
        <a href="#" className="ms-pill ms-only-m">{REVIEWS.all}</a>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */
function Footer() {
  const clock = useRef<HTMLDivElement>(null);
  useEffect(() => drawCountdown(clock.current!, { zone: "Europe/Copenhagen" }), []);
  const [sent, setSent] = useState(false);
  const draw = (
    <div className="ms-draw">
      <p className="ms-draw__title">{FOOTER.draw.title}</p>
      <p className="ms-draw__text">{FOOTER.draw.text}</p>
      <p className="ms-draw__winner">{FOOTER.draw.winner}</p>
      <div className="ms-count" ref={clock} aria-label="Time until the next draw">
        <div><b data-u="d">0</b><small>D</small></div>
        <div><b data-u="h">00</b><small>H</small></div>
        <div><b data-u="m">00</b><small>M</small></div>
        <div><b data-u="s">00</b><small>S</small></div>
      </div>
      {sent ? (
        <p className="ms-draw__ok">You are in the draw (sample, nothing was sent).</p>
      ) : (
        <form className="ms-draw__form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <input placeholder="First name" aria-label="First name" />
          <input type="email" required placeholder="Email" aria-label="Email" />
          <p className="ms-draw__consent">{FOOTER.draw.consent}</p>
          <label className="ms-draw__check"><input type="checkbox" required /> {FOOTER.draw.check}</label>
          <button type="submit">{FOOTER.draw.cta}</button>
        </form>
      )}
    </div>
  );
  return (
    <footer className="ms-footer">
      <div className="ms-container">
        <div className="ms-footer__grid">
          {FOOTER.cols.map((c) => (
            <div key={c.head} className="ms-footer__col">
              <p className="ms-footer__h">{c.head}</p>
              <ul>{c.links.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul>
            </div>
          ))}
          {draw}
          <div className="ms-footer__col">
            <p className="ms-footer__h">{FOOTER.hello.head}</p>
            <ul className="ms-footer__plain">{FOOTER.hello.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            <span className="ms-footer__seal">Food safety report</span>
          </div>
        </div>
        <div className="ms-footer__bottom">
          <a href="#" className="ms-icon" aria-label="Instagram">{I.insta}</a>
          <a href="#" className="ms-footer__cancel">{FOOTER.cancel}</a>
          <button type="button" className="ms-footer__locale">Denmark (DKK) {I.down}</button>
          <span className="ms-footer__copy">{FOOTER.copy}</span>
          <ul className="ms-pay" aria-label="Payment methods (sample)">
            {["Card", "Pay", "Bank", "Wallet", "Debit", "Credit", "Invoice", "Gift"].map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <p className="ms-footnote">{FOOTNOTE}</p>
      </div>
    </footer>
  );
}

/* ---------- overlays ---------- */
function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = useCart(cart);
  const [card, setCard] = useState(false);
  const gap = cart.toFreeShipping();
  const total = s.subtotal + (card ? 15 : 0);
  return (
    <div className={`ms-drawer${open ? " is-open" : ""}`} aria-hidden={!open}>
      <div className="ms-drawer__scrim" onClick={onClose} />
      <aside className="ms-drawer__panel" role="dialog" aria-modal="true" aria-label="Cart">
        <div className="ms-drawer__head">
          <p className="ms-drawer__title">Cart <span className="ms-drawer__badge">{s.count}</span></p>
          <button type="button" className="ms-icon" aria-label="Close" onClick={onClose}>{I.close}</button>
        </div>
        <div className="ms-drawer__body">
          <div className="ms-ship">
            <p>{I.truck}<span>{gap > 0 ? `Spend ${fmt(gap)} more for free shipping!` : "You qualify for free shipping."}</span></p>
            <span className="ms-ship__bar"><span style={{ width: `${Math.min(100, (s.subtotal / 400) * 100)}%` }} /></span>
          </div>
          {s.lines.length === 0 && <p className="ms-drawer__empty">Your cart is empty.</p>}
          {s.lines.map((l) => {
            const b = BOXES.find((x) => x.key === l.meta);
            const hero = HERO.cards.find((c) => c.id === l.id);
            const bar = RAIL.items.find((r) => r.id === l.id);
            return (
              <div key={l.id} className="ms-line">
                <button type="button" className="ms-line__x" aria-label={`Remove ${l.name}`} onClick={() => cart.remove(l.id)}>{I.close}</button>
                <div className="ms-line__info">
                  <a href="#" className="ms-line__name">{l.name}</a>
                  <div className="ms-qty">
                    <button type="button" aria-label="Fewer" onClick={() => cart.setQty(l.id, l.qty - 1)}>−</button>
                    <span>{l.qty}</span>
                    <button type="button" aria-label="More" onClick={() => cart.setQty(l.id, l.qty + 1)}>+</button>
                  </div>
                </div>
                <div className="ms-line__right">
                  <span className="ms-line__img">
                    {b ? <BoxArt shape={b.shape} lid={b.lid} ink={b.lidInk} words={b.words} label={false} />
                      : hero ? <BoxArt shape={hero.art.shape} lid={hero.art.lid} ink={hero.art.ink} words={hero.art.words} label={false} />
                      : bar ? <CaseArt color={bar.color} accent={bar.accent} label="" /> : null}
                  </span>
                  <span className="ms-line__price">{fmt(l.price * l.qty)}</span>
                </div>
              </div>
            );
          })}
          <div className={`ms-postcard${card ? " is-on" : ""}`}>
            <div className="ms-postcard__head">
              <span className="ms-postcard__card" />
              <div><p className="ms-postcard__t">Add a personal note?</p><p className="ms-postcard__d">Send a card with your order</p></div>
            </div>
            {card && <textarea rows={3} maxLength={350} placeholder="Write your note here..." aria-label="Your note" />}
            <button type="button" className="ms-postcard__add" onClick={() => setCard((c) => !c)}>
              <span>{card ? "Remove greeting card" : "Add greeting card"}</span><span>{card ? "" : "+ 15.00 DKK"}</span>
            </button>
          </div>
        </div>
        <div className="ms-drawer__foot">
          <div className="ms-sum"><span>Subtotal</span><span>{fmt(total)}</span></div>
          <div className="ms-sum"><span>Shipping</span><span>Calculated at checkout</span></div>
          <div className="ms-sum ms-sum--total"><span>Total</span><span>{fmt(total)}</span></div>
          <button type="button" className="ms-checkout">{I.lock} Go to secure checkout</button>
          <p className="ms-secure">{I.shield} Sample checkout, nothing is charged</p>
        </div>
      </aside>
    </div>
  );
}

function SideMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sub, setSub] = useState<number | null>(null);
  useEffect(() => { if (!open) setSub(null); }, [open]);
  const items = [...NAV.left.map((n) => n.label), ...NAV.right];
  return (
    <div className={`ms-side${open ? " is-open" : ""}`} aria-hidden={!open}>
      <div className="ms-drawer__scrim" onClick={onClose} />
      <aside className="ms-side__panel" role="dialog" aria-modal="true" aria-label="Menu">
        <button type="button" className="ms-icon ms-side__x" aria-label="Close" onClick={onClose}>{I.close}</button>
        <div className={`ms-side__panes${sub !== null ? " is-sub" : ""}`}>
          <ul className="ms-side__list">
            {items.map((l, i) => {
              const mega = NAV.left[i]?.mega;
              return (
                <li key={l}>
                  {mega ? <button type="button" className="ms-side__btn" onClick={() => setSub(i)}>{l}{I.chev}</button>
                    : <a href="#" className="ms-side__btn">{l}</a>}
                </li>
              );
            })}
          </ul>
          <div className="ms-side__sub">
            <button type="button" className="ms-side__back" onClick={() => setSub(null)}>← {sub !== null ? NAV.left[sub].label : ""}</button>
            {sub !== null && NAV.left[sub].mega!.map((c) => (
              <div key={c.head}>
                <a href="#" className="ms-side__btn">{c.head}</a>
                <ul>{c.links.map((x) => <li key={x}><a href="#" className="ms-faded">{x}</a></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="ms-side__foot">
          <a href="#">{I.user} Log in</a>
          <a href="#">{I.bag} {NAV.b2b}</a>
          <button type="button" className="ms-locale">EN {I.down}</button>
        </div>
      </aside>
    </div>
  );
}

function SearchPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) window.setTimeout(() => input.current?.focus(), 50); }, [open]);
  return (
    <div className={`ms-search${open ? " is-open" : ""}`} aria-hidden={!open}>
      <div className="ms-drawer__scrim" onClick={onClose} />
      <form className="ms-search__panel" role="search" onSubmit={(e) => e.preventDefault()}>
        {I.search}
        <input ref={input} type="search" placeholder="Search for..." aria-label="Search" />
        <button type="button" className="ms-icon" aria-label="Close" onClick={onClose}>{I.close}</button>
      </form>
    </div>
  );
}

/* ---------- page ---------- */
export default function Site() {
  const s = useCart(cart);
  const [cartOpen, setCartOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const picker = useBoxPicker({ keys: BOXES.map((b) => b.key), initial: DEFAULT_BOX, param: "box" });

  useEffect(() => cart.onAdd(() => window.setTimeout(() => setCartOpen(true), 150)), []);
  useEffect(() => {
    const any = cartOpen || menu || search;
    document.documentElement.classList.toggle("ms-lock", any);
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setCartOpen(false); setMenu(false); setSearch(false); } };
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); document.documentElement.classList.remove("ms-lock"); };
  }, [cartOpen, menu, search]);

  const add = useMemo(() => (p: CartProduct, q = 1) => cart.add(p, q), []);

  return (
    <div className="morsel">
      <Header count={s.count} onCart={() => setCartOpen(true)} onMenu={() => setMenu(true)} onSearch={() => setSearch(true)} />
      <main>
        <Hero add={add} />
        <Band />
        <Picker active={picker.active} picker={picker} add={add} />
        <Tastes active={picker.active} />
        <div className="ms-mband ms-only-m" aria-hidden="true"><img src={U("1606312619070-d48b4c652a52", 800, 560)} alt="" loading="lazy" /></div>
        <Rail add={add} />
        <Reviews />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <SideMenu open={menu} onClose={() => setMenu(false)} />
      <SearchPanel open={search} onClose={() => setSearch(false)} />
    </div>
  );
}
