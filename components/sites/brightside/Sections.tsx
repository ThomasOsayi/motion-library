import { Fragment, type ReactNode } from "react";
import { StickerWords } from "@/lib/patterns/sticker-type";
import { RainbowBands } from "@/lib/patterns/rainbow-bands";
import { ABOUT, COMMUNITY, DATE, EXPECT, FAQ, FOOTER, HERO, IMG, NAV, POSTS, PREFOOTER, SPEAKERS } from "./content";
import { ChatTail, IconPlay, IconPlus, IconShuffle, Lumen, Paperkite, PointerArrow, PostIcon, Sun, Waves, WfSquare } from "./art";

const C = { pink: "#f489a3", yellow: "#f0bb0d", mango: "#f3a20f", orange: "#f97028" };
const SIDE = [C.pink, C.yellow, C.mango, C.orange];
const NINE = [C.orange, C.mango, C.yellow, C.pink, C.orange, C.mango, C.yellow, C.pink, C.orange];

/** "**bold**" markup to spans */
export function rich(s: string): ReactNode {
  return s.split("**").map((t, i) => (i % 2 ? <b key={i}>{t}</b> : <Fragment key={i}>{t}</Fragment>));
}

const Btn = ({ children, href = "#tickets", cls = "", happy = true }: { children: ReactNode; href?: string; cls?: string; happy?: boolean }) => (
  <a className={`btn ${cls}`} href={href} data-happy={happy ? "" : undefined}><span className="btn_span">{children}</span></a>
);

function Combo({ text, attr }: { text: string; attr: string }) {
  return (
    <div className="combo">
      <Sun />
      <div className="chat" {...{ [attr]: "" }}>
        <p className="chat_p">{text}</p>
        <ChatTail />
      </div>
    </div>
  );
}

export function Chrome() {
  return (
    <>
      <div className="loader" data-loader aria-hidden="true" />
      <nav className="nav" aria-label="Main">
        <div className="nav_bar" data-nav>
          <div className="wrap nav_in">
            <ul className="nav_ul">
              {NAV.map((n) => <li key={n.href}><a className="ulink" href={n.href}>{n.label}</a></li>)}
            </ul>
            <a className="nav_logo" href="#top" aria-label="Brightside Fest home">
              <StickerWords text="BRIGHTSIDE" ring={0.1} line={0.055} drop={0.09} steps={20} />
            </a>
            <Btn>Buy Tickets</Btn>
          </div>
        </div>
      </nav>
      <div className="sunny" data-sunny>
        <div className="sunny_combo" data-sunny-combo>
          <Combo text={DATE} attr="data-sunny-chat" />
        </div>
      </div>
      <div className="modal" data-modal="off" role="dialog" aria-label="2025 recap" aria-modal="true">
        <div className="modal_bg" data-modal-close />
        <div className="modal_wrap">
          <div className="modal_card">
            <div className="modal_inner">
              <Sun />
              <p className="modal_t">The 2025 recap film lands soon</p>
              <p className="modal_s">Sample placeholder: no video in this replica</p>
            </div>
          </div>
          <button className="btn is-light is-close" data-modal-close aria-label="Close"><span className="bar" /><span className="bar is-d" /></button>
        </div>
      </div>
    </>
  );
}

function Hero() {
  return (
    <div className="top">
      <div className="sides" aria-hidden="true">
        <RainbowBands className="rb_r" shape="turn" colors={SIDE} band={44.5} outline={3.5} length={360} radius={20} tail={90} />
        <RainbowBands className="rb_l" shape="turn" colors={SIDE} band={44.5} outline={3.5} length={360} radius={20} tail={90} />
      </div>
      <section className="hero" id="top">
        <div className="wrap">
          <div className="hero_content">
            <div className="hero_text">
              <div className="hero_sun" data-hero-sun><Combo text={DATE} attr="data-hero-chat" /></div>
              <div className="hero_col">
                <StickerWords as="h1" className="hero_h1" text={HERO.h1} ring={0.15} line={0.034} steps={32} gap={0.36} />
                <div className="hero_h2wrap" data-h2wrap>
                  <div className="hero_h2box"><h2 className="hero_h2">{HERO.h2}</h2></div>
                </div>
              </div>
            </div>
            <div className="hero_cards" data-hero-cards>
              <div className="stk_coll" data-stk-coll>
                <div className="rv1" data-rv1>
                  <RainbowBands shape="straight" colors={NINE} band={44} outline={3.5} length={1000} fit="none" style={{ width: "100%", height: "100%" }} className="rv1_svg" />
                </div>
                <div className="stack">
                  <div className="stack_before" />
                  <div className="stack_list" data-stack-list>
                    {HERO.cards.map((c, i) => (
                      <div className="stack_item" data-stack-item key={i}>
                        <div className="stack_card" data-stack-card>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={c.src} alt={c.alt} draggable={false} loading={i < 2 ? "eager" : "lazy"} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="stack_ctrl">
                <button className="btn is-light is-cards" data-shuffle><IconShuffle /><span className="btn_span">Shuffle</span></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Marquee() {
  const list = (k: number) => (
    <div className="mq_list" data-mq-list key={k} aria-hidden={k > 0 ? "true" : undefined}>
      {[0, 1].map((j) => (
        <div className="mq_item" key={j}>
          <p className="mq_p">Supported by</p><span className="mq_dot" />
          <Lumen /><span className="mq_dot" />
          <Paperkite /><span className="mq_dot" />
        </div>
      ))}
    </div>
  );
  return (
    <section className="mq" aria-label="Supporters (fictional)">
      <div className="mq_track" data-mq>{list(0)}{list(1)}</div>
    </section>
  );
}

function Rotate({ imgs, flipped }: { imgs: string[]; flipped?: boolean }) {
  return (
    <div className={`rot ${flipped ? "is-flipped" : ""}`} aria-hidden="true">
      <div className="rot_circle">
        <div className="rot_before" />
        <div className="rot_list" data-rot-list>
          {imgs.map((src, i) => (
            <div className="rot_item" key={i}>
              <div className="rot_wrap">
                <div className="rot_img" data-rot-img>
                  <div className="before100" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" loading="lazy" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="about" id="about" data-about>
      <div className="wrap">
        <div className="about_top" />
        <div className="about_tile" data-about-tile>
          <Rotate imgs={ABOUT.left} />
          <Rotate imgs={ABOUT.right} flipped />
          <div className="about_text">
            <h2 className="about_h2"><span>{ABOUT.h2}</span><span className="boxed is-about">{ABOUT.box}</span></h2>
            <div className="about_small"><p>{ABOUT.p}</p></div>
            <button className="btn is-light" data-modal-open><IconPlay /><span className="btn_span">{ABOUT.cta}</span></button>
          </div>
          <div className="about_border" />
          <div className="about_wf"><WfSquare /><span>{ABOUT.label}</span></div>
        </div>
        <div className="about_bottom" data-about-bottom>
          <div className="floor_wrap">
            <div className="floor">
              <RainbowBands shape="straight" colors={NINE} band={44} outline={3.5} length={320} fit="none" className="floor_svg" style={{ width: "100%", height: "100%" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Speakers() {
  return (
    <section className="spk_sec" id="speakers">
      <div className="wrap">
        <div className="spk_row">
          <div className="spk_lines" aria-hidden="true">
            {[1, 2, 3].map((g) => <div className={`spk_lgroup is-g${g}`} key={g}><span /><span /></div>)}
          </div>
          <div className="spk_col c1">
            <div className="spk_text">
              <h2 className="spk_h2"><span>Our 2026</span><span className="boxed is-top">Speaker</span><span className="boxed is-bottom">Lineup</span></h2>
              <p className="spk_p">Yep, we got <b>Arun Vale</b> for the keynote. Plus some absolute <b>legends</b> sharing the stage. (More speaker <b>announcements</b> to come. Sample lineup.)</p>
              <Btn>Buy Tickets</Btn>
            </div>
          </div>
          {SPEAKERS.map((s) => (
            <div className={`spk_col ${s.col}`} key={s.name}>
              <div className="spk" data-spk>
                <div className="spk_tag"><span>{s.tag}</span></div>
                <div className="spk_imgwrap">
                  <div className={`spk_img is-${s.color}`}>
                    <div className="spk_before" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="spk_cut" src={s.img} alt={`${s.name} (sample speaker)`} loading="lazy" />
                  </div>
                  <div className="spk_cur"><div className="spk_name" data-follow><PointerArrow /><span>{s.name}</span></div></div>
                  <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
                </div>
                <div className="spk_bio"><p>{rich(s.bio)}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rborder is-flipped" aria-hidden="true" />
    </section>
  );
}

function Expect() {
  return (
    <section className="exp" id="activities">
      <div className="wrap">
        <div className="exp_row">
          <div className="exp_text"><h2 className="exp_h2">What to Expect</h2></div>
          <div className="exp_list">
            {EXPECT.map((e, i) => (
              <div className={`exp_item is-${e.color}`} key={e.label} tabIndex={0}>
                <div className={`exp_bg is-${e.color} ${i === 0 ? "is-first" : ""} ${i === EXPECT.length - 1 ? "is-last" : ""}`} />
                <p className="exp_p">{e.label}</p>
                <div className={`exp_card ${i % 2 ? "is-even" : ""}`}>
                  <div className="exp_before" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.img} alt="" loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="com">
      <div className="rborder" aria-hidden="true" />
      <div className="com_wrapo">
        <div className="wrap">
          <div className="com_row">
            <div className="com_text">
              <h2 className="com_h2"><span>{COMMUNITY.h2[0]}</span><span>{COMMUNITY.h2[1]}</span><span className="boxed is-com">{COMMUNITY.box}</span></h2>
              <p className="com_p">{rich(COMMUNITY.p)}</p>
              <Btn>Buy Tickets</Btn>
            </div>
            <div className="com_grid">
              <div className="com_lines" aria-hidden="true">
                {[1, 2, 3].map((g) => <div className={`com_lgroup is-g${g}`} key={g}><span /><span /></div>)}
              </div>
              {COMMUNITY.people.map((p) => (
                <div className="com_col" key={p.name}>
                  <div className={`com_card is-${p.color}`}>
                    <div className="com_before" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={`${p.name}, sample volunteer`} loading="lazy" />
                    <div className="com_tag"><span>{p.name}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Posts() {
  return (
    <section className="tw" aria-label="Sample posts">
      <div className="wrap">
        <div className="tw_content">
          <div className="tw_name">
            <div className="tw_title">
              <h2 className="tw_h2"><span>Brightside</span><span className="boxed is-tw">Love</span></h2>
            </div>
          </div>
          {POSTS.map((p) => (
            <div className="tw_item" key={p.handle}>
              <article className="post">
                <header className="post_head">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="post_av" src={p.img} alt="" loading="lazy" />
                  <div className="post_who"><b>{p.name}</b><span>{p.handle}</span></div>
                  <span className="post_badge"><PostIcon />Sample post</span>
                </header>
                <p className="post_text">{p.text}</p>
                <footer className="post_meta">{p.time} · Brightside Love</footer>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="faq">
      <div className="wrap">
        <div className="faq_head"><h2 className="faq_h2"><span>Frequently Asked</span><span className="boxed is-faq">Questions</span></h2></div>
        <div className="faq_row">
          <div className="faq_imgcol">
            <div className="faq_img">
              <div className="faq_before" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={FAQ.img} alt="A festival crowd in front of a stage with clouds of coloured powder" loading="lazy" />
            </div>
            <div className="faq_cap is-top" /><div className="faq_cap is-bottom" />
          </div>
          <div className="acc">
            <ul className="acc_list" data-acc-list>
              {FAQ.items.map((f, i) => (
                <li className="acc_item" data-acc="off" key={i}>
                  <div className="acc_bg" aria-hidden="true"><span className="acc_tab" /><span className="acc_back" /></div>
                  <div className="acc_bottom" id={`acc-${i}`}>
                    <div className="acc_clip"><div className="acc_content"><div className="acc_card"><p>{rich(f.a)}</p></div></div></div>
                  </div>
                  <button className="acc_top" data-acc-toggle aria-expanded="false" aria-controls={`acc-${i}`}>
                    <h3 className="acc_h3">{f.q}</h3>
                    <span className="acc_icon"><IconPlus /></span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Prefooter() {
  return (
    <section className="pre" id="tickets">
      <div className="wrap">
        <div className="pre_card">
          <div className="pre_ww"><Waves className="pre_wave" /></div>
          <div className="pre_ww is-rot"><Waves className="pre_wave" /></div>
          <div className="pre_content">
            <h2 className="pre_h2">{PREFOOTER.h2}</h2>
            <p className="pre_p">{PREFOOTER.p}</p>
            <Btn cls="is-light" href="#tickets">Buy Tickets</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft_top">
          <div className="ft_title">
            <h2 className="ft_h2">{FOOTER.h2}</h2>
            <p className="ft_p">{FOOTER.p}</p>
          </div>
          <div className="ft_form">
            <form className="nl" data-nl>
              <div className="nl_row">
                <input className="nl_field" type="text" name="name" placeholder="First Name" aria-label="First name" autoComplete="off" />
                <input className="nl_field" type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="off" required />
              </div>
              <button className="nl_submit" type="submit">Get updates</button>
            </form>
            <div className="nl_msg" data-nl-msg hidden><p>Thanks! This is a sample form, so nothing was sent.</p></div>
          </div>
        </div>
        <p className="ft_note">{FOOTER.note}</p>
      </div>
      <div className="ft_bottom" data-ft-bottom>
        <div className="ft_left" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ft_p1" src={`${IMG}/ft-a.webp`} alt="" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ft_p2" src={`${IMG}/ft-b.webp`} alt="" loading="lazy" />
        </div>
        <div className="ft_sunwrap" data-ft-sun><Sun big /></div>
        <div className="ft_right" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ft_p3" src={`${IMG}/ft-c.webp`} alt="" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ft_p4" src={`${IMG}/ft-d.webp`} alt="" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ft_p5" src={`${IMG}/ft-e.webp`} alt="" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ft_p6" src={`${IMG}/ft-f.webp`} alt="" loading="lazy" />
        </div>
      </div>
    </footer>
  );
}

export function Main() {
  return (
    <main className="main" data-main>
      <Hero />
      <Marquee />
      <About />
      <Speakers />
      <Expect />
      <Community />
      <Posts />
      <Faq />
      <Prefooter />
      <Footer />
    </main>
  );
}
