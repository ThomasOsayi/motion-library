// Markup for the Kova replica (reference: jeton.com). Behaviour lives in Site.tsx.
import type { CSSProperties } from "react";
import { APP, CARD, COOKIE, CROWD, FOOT, HERO, MENU, NOTICE, ONEAPP, REVIEWS, SWAP, UNIFY, VERBS, img } from "./content";
import { AccountCard, CardArt, HeroDiscs, HomeScreen, Ico, MenuArt, OnboardScreen, Phone, Roll, StoreBtns, Token, Wordmark } from "./ui";

const Chars = ({ s, base = 0 }: { s: string; base?: number }) => (
  <>{[...s].map((c, i) => <span key={i} className="ch" style={{ "--i": base + i } as CSSProperties}>{c === " " ? " " : c}</span>)}</>
);

export function Notice() {
  return (
    <div className="ntc" data-notice role="dialog" aria-modal="true" aria-labelledby="ntc-t">
      <div className="ntc_card">
        <button className="ntc_x" data-notice-close aria-label="Close">{Ico.close}</button>
        <h2 id="ntc-t">{NOTICE.title}</h2>
        {NOTICE.body.map((p, i) => <p key={i}>{p}</p>)}
        <button className="ntc_btn" data-notice-close>{NOTICE.cta}</button>
      </div>
    </div>
  );
}

export function CookieBar() {
  return (
    <div className="ckb" data-cookie>
      <p>{COOKIE.text} <a href="#legal">{COOKIE.link}</a></p>
      <button className="ckb_btn" data-cookie-ok>{COOKIE.cta}</button>
    </div>
  );
}

export function Header() {
  return (
    <>
      <header className="hd" data-hd>
        <a className="hd_logo" href="#top" aria-label="Kova, back to top"><Wordmark /></a>
        <button className="hd_menu" data-menu-btn aria-label="Menu" aria-expanded="false" aria-controls="kova-menu">
          <i className="hd_bg" /><i className="hd_l l1" /><i className="hd_l l2" />
        </button>
      </header>
      <nav className="mn" id="kova-menu" data-menu aria-hidden="true" aria-label="Main">
        <div className="mn_in">
          <div className="mn_top">
            <span className="mn_pill"><i className="mn_flag">{Ico.globe}</i>EN<i className="mn_chev">{Ico.chev}</i></span>
            <a className="mn_pill" href="#top"><Roll>Sign up</Roll><i className="mn_chev">{Ico.chev}</i></a>
            <a className="mn_pill is-white" href="#top"><Roll>Log in</Roll><i className="mn_chev">{Ico.chev}</i></a>
          </div>
          {MENU.map((g, gi) => (
            <div className="mn_g" key={gi} data-mn-g>
              {g.g && <div className="mn_gh" data-mn-row>{g.g}</div>}
              {g.items.map((it) => (
                <a key={it.t} className={`mn_row ${"on" in it && it.on ? "is-on" : ""}`} href="#top" data-mn-row data-menu-close>
                  <MenuArt k={it.art} /><span>{it.t}</span>{"on" in it && it.on && <i className="mn_dot" />}
                </a>
              ))}
            </div>
          ))}
        </div>
      </nav>
      <a className="chat" href="#top" aria-label="Chat (sample button)">{Ico.chat}</a>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" data-hero>
      <HeroDiscs />
      <div className="hero_c">
        <h1 className="hero_h" aria-label={`${HERO.l1} ${HERO.l2}`}>
          <span className="ln" aria-hidden="true"><Chars s={HERO.l1} /></span>
          <span className="ln" aria-hidden="true"><Chars s={HERO.l2} base={HERO.l1.length} /></span>
        </h1>
        <div className="hero_r">
          <p className="sub2 hero_sub" data-hero-fade>{HERO.sub}</p>
          <StoreBtns className="is-line" />
        </div>
      </div>
      <div className="scrollpill" data-hero-fade><i />Scroll</div>
    </section>
  );
}

function Unify() {
  return (
    <section className="uni" data-uni>
      <div className="uni_st" data-uni-stage>
        <h2 className="uni_t" data-uni-title>{UNIFY.l1}<br />{UNIFY.l2}</h2>
        <div className="uni_i ui-photo p1" data-uni-item><img src={img("denim.jpg")} alt="" /></div>
        <div className="uni_i ui-send" data-uni-item>
          <div className="ui-send_in">
            <div className="ui-send_cur"><i className="eu" />EUR<i className="ui-chev">{Ico.chev}</i></div>
            <div className="ui-send_amt">€<u>120</u><i className="caret" /></div>
            <small>Balance: <b>€2,940.18</b></small>
          </div>
          <div className="ui-send_btn">Send</div>
        </div>
        <div className="uni_i ui-ex" data-uni-item>
          <div className="ui-ex_h"><i>{Ico.swap}</i>Swap</div>
          <b className="dim">− €250.00</b>
          <b>+ £215.40</b>
          <span className="ui-ex_ok">Approved</span>
        </div>
        <div className="uni_i ui-photo p2" data-uni-item>
          <img src={img("friends.jpg")} alt="" />
          <span className="ui-chip"><i>{Ico.note}</i>Lunch is on me!</span>
        </div>
        <div className="uni_i ui-pay" data-uni-item>
          <div className="ui-pay_in"><i className="ui-av">AN</i><b>Ana Novak</b></div>
          <small><i>{Ico.lock}</i>Protected payment</small>
          <div className="ui-pay_btn">Send</div>
        </div>
      </div>
    </section>
  );
}

function Verbs() {
  return (
    <section className="vb" data-vb>
      <div className="vb_st">
        <div className="vb_list">
          {VERBS.map((v) => (
            <h3 key={v.k} className="vb_w" style={{ color: v.c }} data-vb-w>
              <i className="vb_ic" style={{ background: v.c }}>{v.k === "add" ? Ico.plus : v.k === "send" ? Ico.send : Ico.swap}</i>{v.t}
            </h3>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppSection() {
  return (
    <section className="ap" data-ap>
      <div className="ap_st">
        <div className="ap_title">
          <p data-ap-t1>{APP.t1}</p>
          <p data-ap-t2>{APP.t2}</p>
        </div>
        <div className="ap_mid">
          <div className="ap_stack" data-ap-stack>
            {APP.accounts.map((a, i) => <AccountCard key={i} a={a} className="ap_acc" style={{ "--k": i } as CSSProperties} />)}
          </div>
          <div className="ap_screen" data-ap-screen><div className="ap_scroll" data-ap-scroll><HomeScreen /></div></div>
        </div>
        {APP.feats.map((f, i) => (
          <div key={i} className={`ap_feat ${i % 2 ? "is-r" : "is-l"}`} data-ap-feat>
            <i className="ap_rule" />
            <p className="sub1">{f.t}</p>
            <p className="ap_p">{f.p}</p>
          </div>
        ))}
        <div className="ap_steps" data-ap-steps>
          {APP.steps.map((s, i) => (
            <span key={s} className="ap_step" data-ap-step><i>{String(i + 1).padStart(2, "0")}</i><em>{s}</em></span>
          ))}
        </div>
      </div>
    </section>
  );
}

function OneApp() {
  return (
    <section className="oa" data-oa>
      <div className="oa_bg" aria-hidden="true" data-oa-bg>
        <i className="oa_floor" />
        <div className="oa_ring" data-oa-ring><i /></div>
      </div>
      <div className="oa_c">
        <h2 className="t3">{ONEAPP.h}</h2>
        <p className="sub2">{ONEAPP.sub}</p>
        <a className="btn is-white" href="#top"><Roll>{ONEAPP.cta}</Roll></a>
      </div>
      <StoreBtns className="is-line oa_st" />
      <div className="oa_ph" data-oa-ph>
        <Phone>
          <div className="oa_scr" data-oa-scr>
            <OnboardScreen />
            <div className="oa_home" data-oa-home><HomeScreen /></div>
          </div>
        </Phone>
      </div>
    </section>
  );
}

function Card() {
  return (
    <section className="cd" data-cd>
      <span className="tag">{CARD.tag}</span>
      <h2 className="t5 cd_h" data-rv>{CARD.h}</h2>
      <div className="cd_media" data-cd-media><div className="cd_in" data-cd-in><CardArt /></div></div>
      <h3 className="t3 cd_h2" data-rv>{CARD.h2}</h3>
      <a className="btn is-red" href="#top"><Roll>{CARD.cta}</Roll></a>
    </section>
  );
}

function Swap() {
  return (
    <section className="sw" data-sw>
      <div className="sw_pile" data-sw-pile aria-hidden="true">
        {Array.from({ length: 46 }, (_, i) => <i className="sw_tok" key={i} data-tok><Token i={i} /></i>)}
      </div>
      <div className="sw_c">
        <span className="tag">{SWAP.tag}</span>
        <h2 className="t3 t4m sw_h" data-rv>{SWAP.h}</h2>
        <p className="sw_note">{SWAP.note}</p>
        <div className="sw_box">
          <label className="sw_f">
            <span className="sw_cur"><i className="eu" />{SWAP.from.c}<i className="sw_chev">{Ico.chev}</i></span>
            <span className="sw_val">€ <input data-sw-in inputMode="decimal" defaultValue={SWAP.from.v} aria-label="Amount in EUR (sample)" /></span>
          </label>
          <i className="sw_arrow">{Ico.swap}</i>
          <div className="sw_f">
            <span className="sw_cur"><i className="gb" />{SWAP.to.c}<i className="sw_chev">{Ico.chev}</i></span>
            <span className="sw_val">£ <b data-sw-out>{SWAP.to.v}</b></span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const list = [...REVIEWS.items, ...REVIEWS.items];
  return (
    <section className="rv" data-rv-sec>
      <div className="rv_bg" data-rv-bg><img src={img("counter.jpg")} alt="" /></div>
      <h2 className="t3 t4m rv_h">{REVIEWS.h}</h2>
      <div className="rv_win">
        <div className="rv_col" data-rv-col>
          {list.map((r, i) => (
            <article className="rv_card" key={i} aria-hidden={i >= REVIEWS.items.length}>
              <span className="rv_lab">{REVIEWS.label}</span>
              <p className="rv_t">{r.t}</p>
              <p className="rv_p">{r.p}</p>
              <div className="rv_who"><i style={{ background: r.c }}>{r.i}</i>{r.n}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Crowd() {
  const Inner = ({ top }: { top?: boolean }) => (
    <div className="cr_in">
      <h2 className="cr_h"><span>{CROWD.l1}</span><span>{CROWD.l2}</span></h2>
      <p className="sub2 cr_sub">{CROWD.sub}</p>
      <StoreBtns className={top ? "is-line is-red" : "is-line is-ghost"} />
    </div>
  );
  return (
    <section className="cr" data-cr>
      <div className="cr_st">
        <div className="cr_base" aria-hidden="true"><Inner /></div>
        <div className="cr_top" data-cr-top><Inner top /></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="ft" id="legal">
      <div className="ft_cols">
        {FOOT.cols.map((c) => (
          <div key={c.h} className="ft_col">
            <span className="ft_h">{c.h}</span>
            {c.l.map((l) => <a key={l} className="ft_l" href="#top">{l}</a>)}
          </div>
        ))}
      </div>
      <div className="ft_mid">
        <StoreBtns className="is-line is-red" />
        <div className="ft_soc">
          <a href="#top" aria-label="Instagram (sample)">{Ico.ig}</a><a href="#top" aria-label="Facebook (sample)">{Ico.fb}</a><a href="#top" aria-label="X (sample)">{Ico.x}</a>
        </div>
      </div>
      <div className="ft_row">
        <span className="mn_pill is-line"><i className="mn_flag">{Ico.globe}</i>EN<i className="mn_chev">{Ico.chev}</i></span>
        <span className="ft_l">Design replica, 2026</span>
      </div>
      <div className="ft_mark" data-ft-mark><Wordmark /></div>
      <p className="ft_note">{FOOT.note}</p>
      <div className="ft_promos">
        {FOOT.promos.map((p) => (
          <a key={p.t} className="ft_promo" href="#top">
            <img src={img(p.im)} alt="" loading="lazy" />
            <span className="ft_tag">{p.tag}</span>
            <span className="ft_pt"><small>{p.s}</small>{p.t}</span>
          </a>
        ))}
      </div>
    </footer>
  );
}

export function Main() {
  return (
    <main>
      <Hero />
      <Unify />
      <Verbs />
      <AppSection />
      <OneApp />
      <Card />
      <Swap />
      <Reviews />
      <Crowd />
      <Footer />
    </main>
  );
}
