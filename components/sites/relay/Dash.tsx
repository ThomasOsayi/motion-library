/* Live product UI: every "video" of the reference is rebuilt as DOM + CSS + SVG that moves while on screen.
   Each widget root gets .is-on from an IntersectionObserver (Site.tsx); CSS keyframes only run under .is-on.
   [data-typer] / [data-typer-list] fields are typed by Site.tsx. No real brands, all sample data. */
import type { CSSProperties, ReactNode } from "react";
import type { DashKind } from "./content";
import { Mark, Squire, Send, SearchIcon, Skateboard, Coin, Parcel, Cup, Beanie } from "./ui";
import { PROMPTS, SKILLS } from "./content";

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ------------------------------------------------------------ primitives */
function Admin({ children, side = true, active = 0, title }: { children: ReactNode; side?: boolean; active?: number; title?: string }) {
  const nav = ["Home", "Orders", "Products", "Customers", "Marketing", "Discounts", "Content", "Markets", "Finance", "Analytics"];
  return (
    <div className="adm">
      <div className="adm__bar">
        <span className="adm__logo"><Mark s={14} />relay</span>
        <span className="adm__search"><SearchIcon s={11} />Search<kbd>⌘ K</kbd></span>
        <span className="adm__me"><i />VOLTA</span>
      </div>
      <div className="adm__body">
        {side && (
          <aside className="adm__side">
            {nav.map((n, i) => <span key={n} className={i === active ? "on" : ""}><b />{n}</span>)}
            <em>Sales channels</em>
            <span><b />Online Store</span><span><b />Point of Sale</span>
            {title && <><em>Squire chats</em><span className="chat on">{title}</span><span className="chat">Staff onboarding app</span><span className="chat">Discounts for email</span></>}
          </aside>
        )}
        <div className="adm__main">{children}</div>
      </div>
    </div>
  );
}

export function Composer({ text, list, className = "", style }: { text?: string; list?: string[]; className?: string; style?: CSSProperties }) {
  return (
    <div className={`cmp ${className}`} style={style}>
      <Squire s={18} />
      <span className="cmp__txt" data-typer={list ? undefined : text} data-typer-list={list ? list.join("|") : undefined}>{text ?? list?.[0]}</span>
      <span className="cmp__go"><Send /></span>
    </div>
  );
}

function Phone({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`phone ${className}`} style={style}>
      <div className="phone__in"><div className="phone__isl" /><div className="phone__st"><span>9:41</span><span>●●● ▮</span></div>{children}</div>
    </div>
  );
}

const Deck = ({ hue = 0, i = 0 }: { hue?: number; i?: number }) => (
  <svg viewBox="0 0 40 140" className="deck" style={v({ "--h": hue })} aria-hidden="true">
    <rect x="2" y="2" width="36" height="136" rx="18" fill={`hsl(${hue} 55% ${i % 2 ? 62 : 46}%)`} />
    <path d={`M8 ${30 + i * 6}c10-8 16 8 24 0M8 70c10 8 16-8 24 0M8 ${100 - i * 4}c10-8 16 8 24 0`} stroke="#fff" strokeOpacity=".75" strokeWidth="4" fill="none" />
  </svg>
);
const Product = ({ k, name, price }: { k: number; name: string; price: string }) => (
  <div className="prod" style={v({ "--i": k })}>
    <div className="prod__im">{k % 3 === 0 ? <Deck hue={k * 47} i={k} /> : k % 3 === 1 ? <Beanie className="prod__svg" /> : <svg viewBox="0 0 60 60" className="prod__svg"><circle cx="30" cy="30" r="24" fill={`hsl(${270 + k * 12} 60% 55%)`} /><circle cx="30" cy="30" r="9" fill="#eee" /></svg>}</div>
    <b>{name}</b><span>{price}</span>
  </div>
);
const PRODUCTS = [["Fresco deck 8.25", "$68.00"], ["Ribbed beanie", "$32.00"], ["Wheels 54mm", "$46.00"], ["Cypress deck 8.0", "$68.00"], ["Field beanie", "$30.00"], ["Wheels 52mm", "$44.00"]];

function Rows({ cols, rows, className = "" }: { cols: string[]; rows: (string | ReactNode)[][]; className?: string }) {
  return (
    <div className={`rows ${className}`}>
      <div className="rows__h">{cols.map((c) => <span key={c}>{c}</span>)}</div>
      {rows.map((r, i) => <div className="rows__r" key={i} style={v({ "--i": i })}>{r.map((c, j) => <span key={j}>{c}</span>)}</div>)}
    </div>
  );
}
const Badge = ({ t, c = "g" }: { t: string; c?: "g" | "y" | "r" | "p" }) => <i className={`bdg bdg--${c}`}>{t}</i>;

/* ------------------------------------------------------------ widgets */
function Brief() {
  return (
    <div className="d-brief">
      <Admin title="Dispatch: new year push">
        <div className="brief__scroll">
          <div className="brief__top"><span className="brief__tag"><Squire s={12} />Dispatch</span><span className="brief__next">3 next steps</span></div>
          <h4>New year push: convert, bundle and grow</h4>
          <small>Week of Dec 10</small>
          <div className="brief__art"><i /><i /><i /><i /><i /></div>
          <h5>Test a free shipping line to lift order value</h5>
          <p>Your discounted orders already beat full price, so shoppers respond to incentives. With a 64% margin you could test a free shipping line without a big hit to costs. Try a $150 line for two to four weeks with cart messaging like &ldquo;Add $X more for free shipping.&rdquo;</p>
          <div className="brief__act"><span>Build cart recovery plan</span><Send /></div>
          <h5>Bundle your two best sellers</h5>
          <p>People who buy the Fresco deck often come back for wheels within a week. A bundle at 8% off could pull that second order forward.</p>
          <div className="brief__act"><span>Draft the bundle</span><Send /></div>
        </div>
      </Admin>
    </div>
  );
}

function Builder() {
  return (
    <div className="d-builder">
      <div className="bld__cloud">
        {PROMPTS.map((p, i) => <div key={i} className="bld__ghost" style={v({ "--i": i })}>{p}</div>)}
        <div className="bld__card">
          <span className="bld__lbl">Create an app</span>
          <Composer list={PROMPTS} className="cmp--stack" />
        </div>
      </div>
      <div className="bld__app">
        <Admin side={false}>
          <div className="bld__apphead"><b>Reorder advisor</b><Badge t="Built by Squire" c="p" /></div>
          <div className="bld__kpis"><span><em>Products to reorder</em><b>12</b></span><span><em>Out of stock in 7 days</em><b>4</b></span><span><em>Suggested spend</em><b>$2,840</b></span></div>
          <Rows cols={["Product", "Stock", "Sells / wk", "Reorder"]} rows={[
            ["Fresco deck 8.25", "6", "9", <Badge key="a" t="Now" c="r" />],
            ["Wheels 54mm", "14", "11", <Badge key="b" t="This week" c="y" />],
            ["Ribbed beanie", "22", "8", <Badge key="c" t="Soon" c="y" />],
            ["Cypress deck 8.0", "31", "6", <Badge key="d" t="OK" />],
            ["Grip tape roll", "48", "5", <Badge key="e" t="OK" />],
          ]} />
        </Admin>
      </div>
    </div>
  );
}

function Flow() {
  return (
    <div className="d-flow">
      <div className="flow__board">
        <svg className="flow__wires" viewBox="0 0 340 520" preserveAspectRatio="none" aria-hidden="true"><path d="M170 110v60M170 300v50" /></svg>
        <div className="flow__n" style={v({ "--i": 0 })}><em>Trigger</em><b>Stock for a variant changes</b><p>Starts when the quantity of any variant is updated.</p></div>
        <div className="flow__n" style={v({ "--i": 1 })}><em>Condition</em><b>Stock is 5 or fewer</b><p>And the stock before was more than 5.</p><div className="flow__tf"><span>✓ True</span><span>✕ False</span></div></div>
        <div className="flow__n" style={v({ "--i": 2 })}><em>Action</em><b>Send internal email</b><p>To ops@voltaskate.example with subject <code>Low stock: {"{{variant.title}}"}</code></p></div>
        <Composer text="Email me when a variant drops below 5 for the first time" className="flow__cmp" />
      </div>
      <Skateboard className="flow__deck" />
      <span className="flow__num">8</span>
      <svg className="flow__wheel" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="#3fb6b2" /><circle cx="30" cy="30" r="10" fill="#e6f6f4" /></svg>
      <Beanie className="flow__beanie" />
      <svg className="flow__mail" viewBox="0 0 60 44" aria-hidden="true"><rect x="1" y="1" width="58" height="42" rx="3" fill="#5b5e4f" /><path d="M2 3l28 22L58 3" stroke="#a9ab9a" strokeWidth="2" fill="none" /><circle cx="56" cy="4" r="5" fill="#9bbf6a" /></svg>
    </div>
  );
}

function ComposerCard({ prompt, bg, chart = true }: { prompt?: string; bg?: string; chart?: boolean }) {
  return (
    <div className="d-cc" style={bg ? v({ backgroundImage: `url(${bg})` }) : undefined}>
      <div className="cc__win">
        <div className="cc__bar"><span>▤ <b>{chart ? "New exploration" : "New segment"}</b></span><span className="cc__btns"><i>↻</i><i>⋯</i><em>Save</em></span></div>
        <div className="cc__chips"><span>Last 90 days</span><span>No comparison</span><span>USD $</span></div>
        <div className="cc__glow" />
        {chart ? (
          <svg className="cc__chart" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
            {[22, 40, 34, 58, 50, 76, 70, 92].map((h, i) => <rect key={i} x={12 + i * 36} y={118 - h} width="22" height={h} rx="3" style={v({ "--i": i })} />)}
            <path d="M23 96 59 80 95 86 131 62 167 70 203 44 239 50 275 28" />
          </svg>
        ) : (
          <div className="cc__seg"><b>3,178 customers</b><span>16% of customer base</span>{[0, 1, 2, 3].map((i) => <i key={i} style={v({ "--i": i })} />)}</div>
        )}
      </div>
      <Composer text={prompt} className="cc__cmp" />
    </div>
  );
}

function Theme() {
  return (
    <div className="d-theme">
      <i className="ripple" /><i className="ripple r2" /><i className="ripple r3" />
      <div className="th__win">
        <div className="th__nav"><span>ALL</span><span>DECKS</span><span>APPAREL</span><b>VOLTA</b><span className="th__ic">⌕ ◯</span></div>
        <div className="th__hero"><div className="th__heroimg" /><div className="th__htxt"><small>NEW SEASON</small><strong>RIDE THE<br />LONG WAY</strong><em>Shop now</em></div></div>
        <div className="th__grid">{PRODUCTS.slice(0, 5).map(([n, p], i) => <Product key={i} k={i} name={n} price={p} />)}</div>
      </div>
      <Composer text="Add a product grid with my newest arrivals under the hero" className="th__cmp" />
    </div>
  );
}

function Photo({ prompt }: { prompt?: string }) {
  return (
    <div className="d-photo">
      <div className="ph__frame">
        <div className="ph__before" />
        <div className="ph__after"><div /></div>
        <div className="ph__fig" />
      </div>
      <Composer text={prompt} className="ph__cmp" />
    </div>
  );
}

function PhoneEdit({ prompt }: { prompt?: string }) {
  return (
    <div className="d-phedit">
      <Phone className="phe__phone">
        <div className="phe__top"><span>‹</span><b>Fresco deck 8.25</b><span>Done</span></div>
        <div className="phe__img"><div className="phe__a"><Skateboard className="phe__deck" /></div><div className="phe__b"><Skateboard className="phe__deck2" /><span className="phe__hand" /></div></div>
        <div className="phe__tools"><span>Crop</span><span>Adjust</span><span className="on">Squire</span><span>Filters</span></div>
        <Composer text={prompt} className="phe__cmp" />
      </Phone>
    </div>
  );
}

function Email({ prompt }: { prompt?: string }) {
  return (
    <div className="d-email">
      <div className="em__card">
        <div className="em__mail">
          <small>From Volta Skate</small>
          <div className="em__hero"><b>THAW SALE</b><span>Everything rolls 20% off</span></div>
          <p>Use code THAW20 at checkout on any order over $50 to get free shipping.</p>
          <em>Shop now</em>
        </div>
        <Composer text={prompt} className="em__cmp" />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <div className="d-skills" data-orbit>
      <svg data-orbit-lines aria-hidden="true" />
      {SKILLS.map((s) => (
        <button key={s.k} type="button" className="skill" data-orbit-word>
          <span className="skill__k">{s.k}</span>
          <span className="skill__tip"><b>{s.k}</b>{s.d}<em>Try it with Squire</em></span>
        </button>
      ))}
    </div>
  );
}

function Todo() {
  const steps = ["Find products tagged winter", "Create a Winter edit collection", "Write a description in your voice", "Add it to the main menu", "Schedule the homepage banner"];
  return (
    <div className="d-todo">
      <div className="td__win">
        <div className="td__chat"><Squire s={16} /><p>Here&rsquo;s my plan for the winter collection. I&rsquo;ll work through it and check in before publishing.</p></div>
        <ol className="td__list">{steps.map((s, i) => <li key={s} style={v({ "--i": i })}><i />{s}</li>)}</ol>
        <div className="td__form"><b>Add collection</b><label>Title<span data-typer="Winter edit">Winter edit</span></label><label>Products<span className="td__chips"><em>Fresco deck</em><em>Ribbed beanie</em><em>+9</em></span></label></div>
      </div>
    </div>
  );
}

function Voice() {
  return (
    <div className="d-voice">
      <Phone className="vc__phone">
        <div className="vc__orb"><Squire s={64} /><i /><i /><i /></div>
        <p className="vc__said">&ldquo;How did the thaw sale do yesterday?&rdquo;</p>
        <div className="vc__wave">{Array.from({ length: 28 }).map((_, i) => <i key={i} style={v({ "--i": i })} />)}</div>
        <div className="vc__ans">Sales were up 38% on a usual Tuesday, mostly from returning customers.</div>
      </Phone>
    </div>
  );
}

function AgentCards() {
  return (
    <div className="d-agent">
      {PRODUCTS.map(([n, p], i) => <div key={i} className="ag__card" style={v({ "--i": i })}><Product k={i} name={n} price={p} /></div>)}
      <div className="ag__hand">
        <img className="ag__arm" src="/relay/hand.webp" alt="" />
        <Phone className="ag__phone">
          <div className="ag__chat">
            <p className="me">I need a beginner deck and some soft wheels, under $150</p>
            <div className="ag__res"><Product k={3} name="Cypress deck 8.0" price="$68.00" /><Product k={2} name="Wheels 54mm" price="$46.00" /></div>
            <p>Both are from Volta Skate and ship in two days. Want me to check out?</p>
            <span className="ag__buy">Buy with Relay Pay</span>
          </div>
        </Phone>
      </div>
    </div>
  );
}

function Knowledge() {
  return (
    <div className="d-know">
      <Admin active={2}>
        <div className="kn__head"><b>Knowledge base</b><Badge t="Used by 6 agents" c="p" /></div>
        <div className="kn__q"><span>‹</span><b>Will I be charged duties on delivery?</b></div>
        <label className="kn__f">Question<span data-typer="Will I be charged duties on delivery?">Will I be charged duties on delivery?</span></label>
        <label className="kn__f kn__a">Answer<span data-typer="No. Duties and taxes are included in the price you see at checkout, so nothing is due when your order arrives.">No. Duties and taxes are included in the price you see at checkout, so nothing is due when your order arrives.</span></label>
        <div className="kn__list">{["Do you ship to Canada?", "How long do decks take to arrive?", "Can I return a gripped deck?"].map((q, i) => <span key={q} style={v({ "--i": i })}>{q}<em>Published</em></span>)}</div>
      </Admin>
    </div>
  );
}

function Rollouts() {
  return (
    <div className="d-roll">
      <div className="ro__store"><Theme /></div>
      <div className="ro__line">
        <i className="ro__fill" />
        {[["Jan 2, 2026 at 10:00", "New year hero"], ["Jan 5, 2026 at 12:00", "Grid test, 50% of visitors"], ["Jan 9, 2026 at 09:00", "Winner goes live"]].map(([d, t], i) => (
          <div key={d} className="ro__ev" style={v({ "--i": i })}><b /><span><em>{d}</em>{t}</span></div>
        ))}
      </div>
      <div className="ro__chip">Rollout: New year sale <Badge t="Scheduled" c="g" /></div>
    </div>
  );
}

function Rehearsal() {
  const said = [
    "The size guide is hard to find on mobile.", "I would buy two if shipping was free.", "The hero photo makes me want to ride today.",
    "Checkout asked for my address twice.", "Not sure which wheels fit this deck.", "Love that the beanie comes in green.",
  ];
  return (
    <div className="d-reh">
      <div className="reh__page"><div className="reh__img" /><div><b>Fresco deck 8.25</b><span>$68.00</span><em>Add to cart</em></div></div>
      {said.map((s, i) => <div key={i} className="reh__b" style={v({ "--i": i })}><i style={v({ "--h": i * 55 })} /><p>{s}</p><span><Badge t={i % 3 === 1 ? "Opportunity" : "Friction"} c={i % 3 === 1 ? "g" : "y"} /> <em>Fix it</em></span></div>)}
      <div className="reh__score"><em>Conversion rate confidence</em><div><i /><i /></div><span>Option B leads by 0.6 points</span></div>
    </div>
  );
}

function Editor() {
  return (
    <div className="d-editor">
      <div className="ed__win">
        <aside><b>Product</b><label>Title<span>Fresco deck 8.25</span></label><label>Price<span data-typer="$68.00">$68.00</span></label><label>Collection<span>Decks</span></label><label>Market<span>All markets</span></label><em>Save</em></aside>
        <div className="ed__prev"><div className="ed__img"><Deck hue={20} i={2} /></div><b>Fresco deck 8.25</b><span>$68.00</span><em>Add to cart</em></div>
      </div>
    </div>
  );
}

function PhoneTheme() {
  return (
    <div className="d-pht">
      <Phone className="pht__phone">
        <div className="pht__prev"><b>VOLTA</b><div className="pht__img" /><span>Design your store in seconds</span></div>
        <Composer text="skate shop, earthy tones, bold type" className="pht__cmp" />
        <div className="pht__kb">{"qwertyuiopasdfghjklzxcvbnm".split("").map((c) => <i key={c}>{c}</i>)}</div>
      </Phone>
    </div>
  );
}

function Plugin() {
  return (
    <div className="d-plugin">
      <div className="pl__card"><span className="pl__w">W</span><b>Relay for blogs</b><span className="pl__on"><i /></span></div>
      <div className="pl__prod"><Product k={0} name="Fresco deck 8.25" price="$68.00" /><em>Add to cart</em></div>
    </div>
  );
}

function Atelier() {
  return (
    <div className="d-atelier">
      <div className="at__hand">
        <img className="ag__arm" src="/relay/hand.webp" alt="" />
        <Phone className="at__phone">
          <div className="at__grid">{["Logo", "Lookbook", "Copy", "Video", "Price", "Music"].map((t, i) => <span key={t} style={v({ "--i": i, "--h": i * 50 })}><i />{t}</span>)}</div>
        </Phone>
      </div>
    </div>
  );
}

function Hub() {
  const specs = ["Made for tablets with a secure authentication chip", "Four-core processor with built-in data security", "Health checks with automatic recovery", "Updates itself overnight", "Three USB-A ports and one USB-C port"];
  return (
    <div className="d-hub">
      <svg className="hub__dev" viewBox="0 0 400 200" aria-hidden="true">
        <defs><linearGradient id="hub-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3a3a" /><stop offset="1" stopColor="#121212" /></linearGradient></defs>
        <rect x="20" y="40" width="360" height="120" rx="22" fill="url(#hub-g)" />
        {[0, 1, 2].map((i) => <rect key={i} x={70 + i * 60} y="88" width="40" height="18" rx="2" fill="#050505" stroke="#555" />)}
        <rect x="270" y="90" width="34" height="12" rx="6" fill="#050505" stroke="#555" /><circle cx="340" cy="97" r="5" className="hub__led" />
      </svg>
      <ul className="hub__specs">{specs.map((s, i) => <li key={s} style={v({ "--i": i })}>{s}</li>)}</ul>
    </div>
  );
}

function Scanner() {
  return (
    <div className="d-scan">
      <div className="sc__label"><b>VOLTA SKATE</b><span>Fresco deck 8.25</span><div className="sc__bars">{Array.from({ length: 34 }).map((_, i) => <i key={i} style={v({ "--w": (i * 7) % 4 + 1 })} />)}</div><em>0 48213 77310 5</em><i className="sc__beam" /></div>
      <div className="sc__toast">Added to cart <b>$68.00</b></div>
    </div>
  );
}

function Subs() {
  return (
    <div className="d-subs">
      <div className="pos"><div className="pos__l"><b>Cart</b>{[["Coffee beans 1kg", "$24.00"], ["Monthly refill", "$22.00 / mo"]].map(([a, b], i) => <span key={a} style={v({ "--i": i })}>{a}<em>{b}</em></span>)}</div><div className="pos__r"><b>Subscribe and save 10%</b><span className="sw"><i /></span><em className="pos__pay">Charge $46.00</em></div></div>
    </div>
  );
}

function Network() {
  return (
    <div className="d-net">
      <div className="net__win">
        <div className="net__h"><b>Search: wheels</b><span>Showing products from 4 Relay brands</span></div>
        <div className="net__grid">{PRODUCTS.map(([n, p], i) => <div key={i} className={`net__p${i === 2 || i === 4 ? " net__p--x" : ""}`} style={v({ "--i": i })}><Product k={i} name={n} price={p} />{(i === 2 || i === 4) && <em>From Cobble Co.</em>}</div>)}</div>
      </div>
    </div>
  );
}

function Sms() {
  return (
    <div className="d-sms">
      <Phone className="sms__phone">
        <div className="sms__h"><b>Volta Skate</b><span>Text message</span></div>
        {["Thaw sale starts at noon. Everything rolls 20% off.", "Reply STOP to opt out."].map((t, i) => <p key={t} className="sms__b" style={v({ "--i": i })}>{t}</p>)}
        <p className="sms__b me" style={v({ "--i": 2 })}>Saving the green beanie for me</p>
      </Phone>
    </div>
  );
}

function PayButton() {
  return (
    <div className="d-pay">
      <div className="pay__co">
        <b>Express checkout</b>
        <div className="pay__btn"><span>relay<em>pay</em></span><span className="pay__card">•••• <span data-typer-list="4242|1881|0907">4242</span></span></div>
        <div className="pay__or"><i />or<i /></div>
        <label>Email<span>ana@example.com</span></label><label>Card<span>•••• •••• •••• 4242</span></label>
      </div>
    </div>
  );
}

function Transfers() {
  return (
    <div className="d-tr">
      <Admin active={2}>
        <div className="kn__head"><b>Transfer #T1042</b><Badge t="In transit" c="y" /></div>
        <Rows className="rows--hl" cols={["Item", "From", "Sent", "Received"]} rows={[
          ["Fresco deck 8.25", "Unlisted supplier", "24", "24"], ["Wheels 54mm", "Warehouse North", "40", "36"], ["Ribbed beanie", "Warehouse North", "60", "60"], ["Grip tape roll", "Shop, Mill St", "30", "28"],
        ]} />
      </Admin>
    </div>
  );
}

function Watch() {
  return (
    <div className="d-watch">
      <div className="wt"><div className="wt__face"><small>Today</small><b className="wt__num">$4,812</b><span>+18% vs last Tue</span><svg viewBox="0 0 100 30" aria-hidden="true"><path d="M2 26 18 20 34 22 50 12 66 15 82 6 98 3" /></svg></div></div>
    </div>
  );
}

function Feed() {
  return (
    <div className="d-feed">
      <Phone className="feed__phone"><div className="feed__scroll">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <div key={i} className="feed__item"><Product k={i} name={PRODUCTS[i % 6][0]} price={PRODUCTS[i % 6][1]} /></div>)}</div></Phone>
    </div>
  );
}
function Deals() {
  return (
    <div className="d-deals">
      <Phone className="feed__phone"><div className="dl__h">Deals for you</div>{[0, 1, 2].map((i) => <div key={i} className="dl__row" style={v({ "--i": i })}><Product k={i + 1} name={PRODUCTS[i + 1][0]} price={PRODUCTS[i + 1][1]} /><Badge t={`-${15 + i * 5}%`} c="r" /></div>)}</Phone>
    </div>
  );
}

function Exchange() {
  return (
    <div className="d-ex">
      <svg viewBox="0 0 600 300" className="ex__map" aria-hidden="true">
        {[[80, 120], [190, 80], [300, 150], [420, 90], [520, 170], [250, 230], [460, 240]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" style={v({ "--i": i })} />)}
        {[[80, 120, 300, 150], [190, 80, 300, 150], [300, 150, 420, 90], [300, 150, 520, 170], [300, 150, 250, 230], [420, 90, 460, 240]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b}Q${(a + c) / 2} ${Math.min(b, d) - 50} ${c} ${d}`} style={v({ "--i": i })} />)}
      </svg>
      <div className="ex__card"><b>New stockist request</b><span>Cobble Co., Lisbon wants to carry 12 products</span><em>Accept</em></div>
    </div>
  );
}

function CardW() {
  return (
    <div className="d-card">
      <div className="cd__card"><Mark s={20} /><b>Ana Ruiz</b><span>•••• 3318</span></div>
      <div className="cd__lim"><b>Monthly limit</b><div><i /></div><span>$640 of $1,000</span></div>
    </div>
  );
}

function RulesW() {
  return (
    <div className="d-rules">
      <div className="ru__win"><b>When</b><span>Purse balance is over $10,000</span><b>Then</b><span>Move 20% to Savings</span><i className="ru__coin"><Coin /></i></div>
    </div>
  );
}

function LabelW() {
  return (
    <div className="d-label">
      <div className="lb__paper"><b>RETURN</b><span>VOLTA SKATE, 14 Mill St</span><div className="sc__bars">{Array.from({ length: 30 }).map((_, i) => <i key={i} style={v({ "--w": (i * 5) % 4 + 1 })} />)}</div><em>Pay on scan</em></div>
      <Parcel className="lb__parcel" />
    </div>
  );
}

function Code() {
  const lines = ["const agent = relay.agent({ catalog: true })", "agent.tool('search', { query: 'soft wheels' })", "  .then((items) => agent.cart.add(items[0]))", "await agent.checkout({ wallet: 'relay-pay' })", "// order #4812 confirmed"];
  return (
    <div className="d-code"><pre>{lines.map((l, i) => <code key={i} style={v({ "--i": i })}><em>{i + 1}</em>{l}</code>)}</pre></div>
  );
}
function Terminal() {
  return (
    <div className="d-term">
      <div className="tm__bar"><i /><i /><i /><span>relay dev</span></div>
      <pre>{["$ relay dev check", "✓ 214 API calls checked", "✓ schema matches 2026-01", "! orderCreate: missing currency, fixed", "✓ ready in 1.8s"].map((l, i) => <code key={i} style={v({ "--i": i })}>{l}</code>)}</pre>
    </div>
  );
}
function ChartW() {
  return (
    <div className="d-chart">
      <div className="ch__win"><b>Sales by hour</b>
        <div className="ch__heat">{Array.from({ length: 7 * 12 }).map((_, i) => <i key={i} style={v({ "--a": ((Math.sin(i * 1.7) + 1) / 2 * 0.8 + 0.1).toFixed(2), "--i": i % 12 })} />)}</div>
      </div>
      <Cup className="ch__cup" />
    </div>
  );
}

export function Dash({ kind, prompt, bg }: { kind: DashKind; prompt?: string; bg?: string }) {
  const map: Record<DashKind, ReactNode> = {
    brief: <Brief />, builder: <Builder />, flow: <Flow />, composer: <ComposerCard prompt={prompt} bg={bg} chart={!/never|Subscribers/.test(prompt || "")} />,
    theme: <Theme />, photo: <Photo prompt={prompt} />, phoneEdit: <PhoneEdit prompt={prompt} />, email: <Email prompt={prompt} />, skills: <Skills />,
    todo: <Todo />, voice: <Voice />, agentCards: <AgentCards />, knowledge: <Knowledge />, rollouts: <Rollouts />, rehearsal: <Rehearsal />,
    editor: <Editor />, phoneTheme: <PhoneTheme />, plugin: <Plugin />, atelier: <Atelier />, hub: <Hub />, scanner: <Scanner />, subs: <Subs />,
    network: <Network />, sms: <Sms />, payButton: <PayButton />, transfers: <Transfers />, watch: <Watch />, feed: <Feed />, deals: <Deals />,
    exchange: <Exchange />, card: <CardW />, rules: <RulesW />, label: <LabelW />, code: <Code />, terminal: <Terminal />, chart: <ChartW />,
  };
  return <div className={`dash dash--${kind}`} data-dash>{map[kind]}</div>;
}
