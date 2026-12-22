"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { momentumHover } from "@/lib/patterns/momentum-hover";
import { gimmickRain } from "@/lib/patterns/gimmick-rain";
import { snapMarquee } from "@/lib/patterns/snap-marquee";
import { Rocket, Bell, Cubes, Ruler, Bulb, Fork, Mailbox, TV, RAIN, MenuIcon, Arrow } from "./art";

/* ---------- sample content (fictional venue) ---------- */
type Sec = {
  id: string; title: string; color: string; ink?: string; head: ReactNode; body: string; cta: string; rain: string[];
  img: string; alt: string; note: { kind: "bubble" | "frame"; text: string }; sticker: ReactNode; stickerClass: string;
};
const SECTIONS: Sec[] = [
  {
    id: "kitchen", title: "Kitchen", color: "#00a65d", head: <>Food for your <em>mind</em><br />and your <em>gut</em>.</>,
    body: "Plant-based, seasonal, biodiverse and local. We like to prove that eating and drinking differently is fun and delicious, whether you come for breakfast, lunch, a drink or dinner.",
    cta: "Come and taste", rain: ["carrot", "leaf"], img: "/offramp/food.jpg", alt: "A green plant-based dish on a white plate",
    note: { kind: "bubble", text: "There is always something green between your teeth here." }, sticker: <Fork />, stickerClass: "st-fork",
  },
  {
    id: "hotel", title: "Hotel", color: "#ff8ac4", head: <>The <em>art</em> of<br />sleeping <em>well</em>.</>,
    body: "Not a hotel by the dozen. Here you sleep inside an artwork, among stories and surrounded by green: thirty rooms, each one made by a different artist.",
    cta: "Where will you dream?", rain: ["moon", "pillow"], img: "/offramp/hotel.jpg", alt: "A hotel room with a large bed and a painting",
    note: { kind: "frame", text: "Sleeping between art and under stories." }, sticker: <Bell />, stickerClass: "st-bell",
  },
  {
    id: "rooms", title: "Rooms", color: "#f9c314", head: <>From <em>brainstorm</em><br />to <em>nightcap</em>.</>,
    body: "Switch into change mode in one of our seventeen rooms that are anything but ordinary. The place for meetings, events and training days, and our favourite: the quarterly session.",
    cta: "See the rooms", rain: ["bulb"], img: "/offramp/rooms.jpg", alt: "A long hall of wooden tables and chairs",
    note: { kind: "bubble", text: "This is where it happens. What exactly? You decide." }, sticker: <Bulb />, stickerClass: "st-bulb",
  },
  {
    id: "school", title: "School", color: "#f15935", head: <>Learn differently.<br /><em>Do</em> differently.</>,
    body: "The Off Ramp school gives you room to shift your view. Learn from pioneers how the new economy works, and find the part you want to play in it.",
    cta: "Learn something new", rain: ["pencil"], img: "/offramp/school.jpg", alt: "People listening to a talk in a meeting room",
    note: { kind: "bubble", text: "No exams. Just better questions." }, sticker: <Ruler />, stickerClass: "st-ruler",
  },
  {
    id: "workshop", title: "Workshop", color: "#81c5e2", head: <>Where <em>change</em><br />gets to work.</>,
    body: "Want to work at The Off Ramp too? You can. Our workshop gives makers, founders, artists and researchers a desk and a bench to build the new economy.",
    cta: "To the workshop", rain: ["cube"], img: "/offramp/work.jpg", alt: "A woman presenting at a whiteboard to colleagues",
    note: { kind: "frame", text: "For starters, front-runners and enablers." }, sticker: <Cubes />, stickerClass: "st-cubes",
  },
];

const EVENTS = [
  { wd: "Tuesday", d: "22", m: "Dec", t: <>Soil Stirring <span>|</span> <em>Midwinter</em> ritual</>, h: "16.30 - 18.00", c: "#b4d0d9", img: "/offramp/a1.jpg" },
  { wd: "Monday", d: "04", m: "Jan", t: <>Coffee <em>with Ines</em></>, h: "10.30 - 12.00", c: "#72957a", img: "/offramp/a4.jpg" },
  { wd: "Monday", d: "04", m: "Jan", t: <>Knit Café <em>(crochet welcome)</em></>, h: "19.00 - 20.30", c: "#f9c314", img: "/offramp/a3.jpg" },
  { wd: "Thursday", d: "07", m: "Jan", t: <><em>Mirrorology</em> fan club game</>, h: "20.00 - 22.00", c: "#10647f", ink: "#fff", img: "/offramp/a2.jpg" },
];

const NEWS = [
  { d: "9 December 2026", t: <>New workshop series: <em>The Plant-Based World Kitchen</em></>, x: "Cook with more flavour and fewer animals in 2027, six evenings with our kitchen team.", tag: "Kitchen", img: "/offramp/n1.jpg" },
  { d: "3 December 2026", t: <>Not more, but <em>different</em></>, x: "Eight routes to a new economy, and a poem about the hand that lets go.", tag: "School", img: "/offramp/n2.jpg" },
  { d: "14 November 2026", t: <>Our hotel in the <em>Slow Travel Guide</em></>, x: "There we are: the concrete, unpolished house at the edge of the woods.", tag: "Hotel", img: "/offramp/n3.jpg" },
  { d: "9 November 2026", t: <><em>Year-end drinks</em> or a <em>festive dinner</em></>, x: "Dinner, drinks or a long table of winter stews: let us host your team.", tag: "All", img: "/offramp/n5.jpg" },
  { d: "29 October 2026", t: <>Come and go green during <em>Climate Week</em></>, x: "Talks, repair cafés and a seed swap all week long across the house.", tag: "All", img: "/offramp/n4.jpg" },
  { d: "12 October 2026", t: <>Our neighbour <em>Home</em> is open</>, x: "Hooray! After months of building, the neighbourhood living room is open.", tag: "Neighbours", img: "/offramp/a1.jpg" },
];

const MENU_LINKS = ["Agenda", "About us", "Neighbours", "Art", "Inspiration", "Questions", "Contact"];
const SNAP_WORDS: [string, string][] = [["plant-based", "#00a65d"], ["chaos", "#312f6e"], ["art", "#f9c314"], ["music", "#ff8ac4"], ["calm", "#81c5e2"]];

/* ---------- helpers ---------- */
function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`or-mark ${className}`} aria-label="The Off Ramp">
      <span className="or-mark-row1" aria-hidden="true"><span className="m-the">The</span><span className="m-off"><span className="m-o">O</span>ff</span></span>
      <span className="or-mark-row2" aria-hidden="true">Ramp</span>
    </span>
  );
}

function Btn({ children, rain, onRain }: { children: ReactNode; rain?: string[]; onRain?: (t: string[]) => void }) {
  return (
    <a className="or-btn" href="#" onClick={(e) => { e.preventDefault(); if (rain && onRain) onRain(rain); }}>
      <span>{children}</span><span className="or-btn-ic"><Arrow /></span>
    </a>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return <a className="or-pill" href="#" onClick={(e) => e.preventDefault()}><span>{children}</span><span className="or-pill-ic"><Arrow dir="e" /></span></a>;
}

function Reveal({ text, as = "h1", className }: { text: ReactNode[]; as?: "h1" | "p"; className?: string }) {
  const T = as;
  return <T className={className} data-words>{text}</T>;
}
// split a string into masked words, keeping <em> runs
function words(parts: (string | [string, string])[]) {
  const out: ReactNode[] = [];
  let k = 0;
  parts.forEach((p, pi) => {
    if (pi > 0) out.push(" ");
    const [txt, cls] = typeof p === "string" ? [p, ""] : p;
    txt.split(/(\s+)/).forEach((w) => {
      if (!w) return;
      if (/^\s+$/.test(w)) { out.push(" "); return; }
      out.push(<span className="w" key={k++}><span className={cls ? `wi ${cls}` : "wi"}>{w}</span></span>);
    });
  });
  return out;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const rainBox = useRef<HTMLDivElement>(null);
  const rainFn = useRef<((t: string[]) => void) | null>(null);
  const news = useRef<HTMLDivElement>(null);
  const snap = useRef<HTMLSpanElement>(null);
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState("#fafaf9");
  const [prog, setProg] = useState(0);

  const doRain = (types: string[]) => rainFn.current?.(types.map((t) => RAIN[t]));

  useEffect(() => {
    const el = root.current!;
    rainFn.current = gimmickRain(rainBox.current!);
    const offMh = momentumHover(el, { item: "[data-mh]", target: "[data-mh-target]" });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // body theme: the colour of the section crossing 20% from the top
    const themed = Array.from(el.querySelectorAll<HTMLElement>("[data-theme]"));
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = innerHeight * 0.2;
        const hit = themed.find((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
        if (hit) setTheme(hit.dataset.theme!);
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    // fade-ups: 30px, .5s back.inOut(3), .05s stagger among siblings, once at 85%
    const ups = el.querySelectorAll<HTMLElement>("[data-up]");
    const words = el.querySelectorAll<HTMLElement>("[data-words], [data-chars]");
    if (reduced) { ups.forEach((u) => u.classList.add("in")); words.forEach((w) => w.classList.add("in")); }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -15% 0px" });
    // word reveals start as soon as the top enters the viewport
    const io2 = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) en.target.classList.add("in"); else if (en.boundingClientRect.top > 0) en.target.classList.remove("in"); }), { threshold: 0 });
    if (!reduced) { ups.forEach((u) => io.observe(u)); words.forEach((w) => io2.observe(w)); }
    // stagger: index among data-up siblings, and per word
    ups.forEach((u) => { if (u.hasAttribute("data-stagger")) { const sib = Array.from(u.parentElement!.querySelectorAll(":scope > [data-stagger]")); u.style.setProperty("--dl", `${0.1 + sib.indexOf(u) * 0.05}s`); } });
    words.forEach((w) => { const items = w.querySelectorAll<HTMLElement>(".wi, .ci"); items.forEach((it, i) => it.style.setProperty("--i", String(i / Math.max(1, items.length - 1)))); });

    const offSnap = snap.current ? snapMarquee(snap.current) : () => {};
    return () => { offMh(); offSnap(); io.disconnect(); io2.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menu]);

  // news slider progress
  useEffect(() => {
    const n = news.current; if (!n) return;
    const on = () => setProg(n.scrollLeft / Math.max(1, n.scrollWidth - n.clientWidth));
    n.addEventListener("scroll", on, { passive: true });
    return () => n.removeEventListener("scroll", on);
  }, []);
  const slide = (d: number) => { const n = news.current; if (n) n.scrollBy({ left: d * (n.querySelector<HTMLElement>(".or-news-card")!.offsetWidth + 64), behavior: "smooth" }); };

  return (
    <div className={`offramp${menu ? " is-menu" : ""}`} ref={root} style={{ ["--theme" as string]: theme }}>
      <div className="or-rain" ref={rainBox} aria-hidden="true" />

      {/* header */}
      <header className="or-head">
        <a href="#" className="or-head-mark" onClick={(e) => e.preventDefault()}><Mark /></a>
        <div className="or-head-r">
          <a className="or-agenda" href="#agenda">Agenda</a>
          <a className="or-search" href="#" aria-label="Search" onClick={(e) => e.preventDefault()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M16 16l5.5 5.5" stroke="currentColor" strokeWidth="1.6" /></svg>
          </a>
          <button className="or-menu-btn" type="button" aria-expanded={menu} aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu((m) => !m)}>
            {menu ? <svg className="or-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" /></svg> : <><MenuIcon /><span>Menu</span></>}
          </button>
        </div>
      </header>

      {/* menu */}
      <div className={`or-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        <div className="or-menu-photo"><img src="/offramp/hero.jpg" alt="" /></div>
        <nav className="or-menu-links">
          <a href="#" className="b" onClick={(e) => e.preventDefault()}>Home</a>
          {MENU_LINKS.map((l) => <a key={l} href="#" onClick={(e) => e.preventDefault()}>{l}</a>)}
          <p className="or-menu-snap">Something different, with a dash of{" "}
            <span className="or-snap" ref={snap}><span className="or-snap-track">{SNAP_WORDS.map(([w, c]) => <span key={w} style={{ color: c }}>{w}</span>)}</span></span>
          </p>
        </nav>
        <div className="or-spines">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="or-spine" style={{ background: s.color }} onClick={() => setMenu(false)}>
              <span className="or-spine-t">{s.title}</span>
              <span className="or-spine-a"><Arrow dir="w" /></span>
            </a>
          ))}
        </div>
      </div>

      <main>
        {/* hero */}
        <section className="or-hero" data-theme="#fafaf9">
          <div className="or-hero-side">
            <button type="button" className="or-rocket" aria-label="Fly me to the moon: launch the rockets" onClick={() => doRain(["rocket"])}><Rocket /></button>
            <span className="or-fly" data-chars>{"Fly me to the moon".split("").map((c, i) => <span key={i} className="c"><span className="ci">{c === " " ? "\u00a0" : c}</span></span>)}</span>
          </div>
          <div className="or-hero-img"><img src="/offramp/hero.jpg" alt="Neighbours playing music together in the hall of The Off Ramp" /></div>
          <h1 className="or-hero-word" aria-label="The Off Ramp">
            <span className="hw-the" aria-hidden="true">The</span>
            <span className="hw-off" aria-hidden="true"><span className="hw-o">O</span><span className="hw-ff" style={{ backgroundImage: "url(/offramp/leaves.jpg)" }}>ff</span></span>
            <span className="hw-ramp" aria-hidden="true">Ramp</span>
          </h1>
        </section>

        {/* intro */}
        <section className="or-intro" data-theme="#e6e2da">
          <Reveal className="or-intro-text" text={words(["The Off Ramp is the", ["change house", "g"], "of the Halden Valley: meeting rooms, a kitchen, a hotel, a programme, a workshop for the new economy and a school. We stir", ["unusual", "o"], "art, design, new economics, old junk and a splash of", ["fun", "p"], "together."])} />
          <div className="or-intro-media" data-up>
            <TV src="/offramp/tv.jpg" />
          </div>
        </section>

        {/* the five offers, each title docks beside the wordmark */}
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="or-sec" style={{ ["--c" as string]: s.color }} data-theme="#e6e2da">
            <h2 className="or-title">{s.title}</h2>
            <div className="or-sec-grid">
              <div className="or-sec-copy">
                <h3 className="or-boxed" data-up>{s.head}</h3>
                <p data-up>{s.body}</p>
                <div data-up><Btn rain={s.rain} onRain={doRain}>{s.cta}</Btn></div>
              </div>
              <div className="or-collage">
                <figure className="or-photo" data-mh><img data-mh-target src={s.img} alt={s.alt} loading="lazy" /></figure>
                {s.note.kind === "bubble"
                  ? <div className="or-bubble" data-mh><span data-mh-target>{s.note.text}</span></div>
                  : <div className="or-frame" data-mh><span data-mh-target><span>{s.note.text}</span></span></div>}
                <div className={`or-sticker ${s.stickerClass}`} data-mh><div data-mh-target>{s.sticker}</div></div>
              </div>
            </div>
          </section>
        ))}

        {/* agenda */}
        <section id="agenda" className="or-sec or-agenda-sec" style={{ ["--c" as string]: "#a18b65" }} data-theme="#e6e2da">
          <h2 className="or-title">Agenda</h2>
          <div className="or-band" />
          <div className="or-list-head"><h3>What&apos;s there to <em>do</em>?</h3><Pill>All activities</Pill></div>
          <div className="or-agenda-grid">
            <div className="or-events">
              {EVENTS.map((e, i) => (
                <div key={i} className="or-event-wrap" data-mh data-up data-stagger>
                  <article className="or-event" data-mh-target>
                    <div className="or-date"><span>{e.wd}</span><b>{e.d}</b><span>{e.m}</span></div>
                    <div className="or-event-img"><img src={e.img} alt="" loading="lazy" /></div>
                    <div className="or-event-info" style={{ background: e.c, color: e.ink }}>
                      <h4>{e.t}</h4>
                      <p>{e.h} hrs</p>
                      <span className="or-event-ar"><Arrow /></span>
                    </div>
                    <a className="or-cover" href="#" aria-label="Open activity" onClick={(ev) => ev.preventDefault()} />
                  </article>
                </div>
              ))}
            </div>
            <aside className="or-note" data-mh data-up>
              <div data-mh-target>
                <i className="pin" />
                <h4>Opening hours over the holidays</h4>
                <p>On these days The Off Ramp keeps different hours (sample):</p>
                <p><b>24 December:</b> closed from 16.00</p>
                <p><b>25 and 26 December:</b> closed</p>
                <p><b>31 December:</b> closed from 16.00</p>
                <p><b>1 January:</b> closed</p>
              </div>
            </aside>
          </div>
        </section>

        {/* news */}
        <section className="or-sec or-news-sec" style={{ ["--c" as string]: "#72957a" }} data-theme="#e6e2da">
          <h2 className="or-title">News</h2>
          <div className="or-band" />
          <div className="or-list-head"><h3>What&apos;s there to <em>read</em>?</h3><Pill>More news</Pill></div>
          <div className="or-news" ref={news}>
            {NEWS.map((n, i) => (
              <article key={i} className="or-news-card" data-mh>
                <div data-mh-target>
                  <div className="or-news-img"><img src={n.img} alt="" loading="lazy" /><span className="or-news-tag">{n.tag}</span></div>
                  <p className="or-news-d">{n.d}</p>
                  <h4>{n.t}</h4>
                  <p className="or-news-x">{n.x}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="or-news-ctl">
            <div className="or-track"><span style={{ left: `${prog * 80}%` }}><Rocket /></span></div>
            <button type="button" aria-label="Previous" onClick={() => slide(-1)}><Arrow dir="w" /></button>
            <button type="button" aria-label="Next" onClick={() => slide(1)}><Arrow dir="e" /></button>
          </div>
        </section>

        {/* keep browsing */}
        <section className="or-more" data-theme="#e6e2da">
          <h3>Keep <em>browsing</em>?</h3>
          <div className="or-tiles">
            {[["About us", "#75182a"], ["Jobs", "#1f4130"], ["Contact & directions", "#f9c314", "#1a1a1a"], ["The building", "#18263d"]].map(([t, c, ink]) => (
              <a key={t} href="#" className="or-tile" style={{ background: c, color: ink || "#fff" }} onClick={(e) => e.preventDefault()} data-up data-stagger>
                <span>{t}</span><span className="or-tile-ic"><Arrow /></span>
              </a>
            ))}
          </div>
        </section>

        {/* newsletter */}
        <section className="or-mail" data-theme="#1a1a1a">
          <div className="or-mail-l">
            <h3>Something different in your <em>mailbox</em>.</h3>
            <p>Be the first to hear our programme, stories and ideas (and now and then a nice offer). No spam, promise.</p>
            <div className="or-mailbox" data-mh><div data-mh-target><Mailbox /></div></div>
          </div>
          <form className="or-mail-f" onSubmit={(e) => e.preventDefault()}>
            <h4>Sign up</h4>
            <div className="row">
              <label>First name<input placeholder="..." /></label>
              <label>Last name<input placeholder="..." /></label>
            </div>
            <label>Email address*<input type="email" placeholder="..." /></label>
            <p className="fine">We use this information to send you our newsletter. Read more in our <a href="#">privacy statement</a>.</p>
            <button type="submit">Send</button>
          </form>
        </section>

        <div className="or-marquee" aria-label="Coming by? Opening hours and directions">
          <div className="or-marquee-t">{Array.from({ length: 6 }, (_, i) => <Fragment key={i}><a href="#" onClick={(e) => e.preventDefault()}>Coming by? Click here for our opening hours &amp; directions</a><span>|</span></Fragment>)}</div>
        </div>
      </main>

      <footer className="or-foot">
        <div className="or-giant" aria-hidden="true"><span className="g1">The</span><span className="g2">Off</span><span className="g3">Ramp</span></div>
        <div className="or-foot-cols">
          <nav><a href="#">Home</a>{SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}<a href="#agenda">Agenda</a></nav>
          <div><h5>The Off Ramp</h5>{["About us", "Agenda", "Inspiration", "Jobs", "Questions", "Contact"].map((l) => <a key={l} href="#" className="sm">{l} &rarr;</a>)}</div>
          <div><h5>Contact</h5><p>The Off Ramp (sample venue)<br />1 Station Lane, Halden Valley</p><p>Mon to Fri 7.30 - 22.00<br />Sat and Sun 8.00 - 22.00</p><p className="mono">rooms@offramp.example</p></div>
        </div>
        <div className="or-foot-bot"><span>&copy; 2026 The Off Ramp, a fictional venue</span><span>Design replica after degroeneafslag.nl, with original copy and Unsplash photos</span><span><a href="#">Terms</a> <a href="#">Privacy</a></span></div>
      </footer>
    </div>
  );
}
