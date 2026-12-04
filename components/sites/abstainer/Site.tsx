"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Eye, Disco, Hive, Pyramid, Bird, Flame, Bug, Mask, Trident, Crest } from "./doodles";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

// fictional line-up; every act and date is invented
const EVENTS = [
  { tags: ["Live music", "Electronic"], venue: "Undercroft", col: "#e997f4", t: "Nora Vale + Cold Lake", who: "Nora Vale, Cold Lake", d: "Fri 4 Dec", time: "9:00 PM", img: "1763630054130-0129c32d3f7f" },
  { tags: ["Hip hop", "Abstainer Hall"], venue: "Abstainer Hall", col: "#fda1c5", t: "Kid Meridian", who: "Kid Meridian", d: "Sat 5 Dec", time: "7:30 PM", img: "1687511844598-165c1fc387cc" },
  { tags: ["Live music", "Electronic"], venue: "Undercroft", col: "#e997f4", t: "Sola Reyes + Mira K", who: "Sola Reyes, Mira K", d: "Sat 5 Dec", time: "9:00 PM", img: "1657208431551-cbf415b8ef26" },
  { tags: ["World / Latin", "Top Deck"], venue: "Top Deck", col: "#7ec3f7", t: "Sunday Cumbia", who: "Resident DJs", d: "Sun 6 Dec", time: "3:00 PM", img: "1783882509948-2f8cd8722a22" },
  { tags: ["Rock / Pop", "Abstainer Hall"], venue: "Abstainer Hall", col: "#fda1c5", t: "The Low Tide Club", who: "The Low Tide Club, Pale June", d: "Tue 8 Dec", time: "8:00 PM", img: "1764510380082-d9ddcd8c5a0e" },
  { tags: ["Electronic", "Top Deck"], venue: "Top Deck", col: "#7ec3f7", t: "Dept. Of Bass 001", who: "Various", d: "Thu 10 Dec", time: "8:00 PM", img: "1763630054706-d6d8e52b71ea" },
];

const VENUES = [
  { k: "The rooftop bar", bg: "#0a7ad8", ink: "#032c4b", p: "Cold drinks, small eats and wide open views of the city. The best seat in the house.", img: "1758165532022-a68f291317ba", shape: "tri",
    title: [["T", "O", "P"], ["D", "E", "C", "K"]], swap: { "0-1": "disco", "1-2": "mask" }, deco: ["bird", "eye"] },
  { k: "The performance hall", bg: "#ff5aa5", ink: "#5b0226", p: "Bands, burlesque, big laughs and boiler-room nights, sometimes all in the same evening.", img: "1770413186165-a262681674ec", shape: "arch",
    title: [["A", "B", "S", "T", "A", "I", "N", "E", "R"], ["H", "A", "L", "L"]], swap: { "0-0": "hive", "1-1": "pyramid" }, deco: ["bird", "trident"] },
  { k: "The eating house", bg: "#ff3a0a", ink: "#5b1200", p: "Fire, smoke and fermentation: a kitchen built around one big grill. Sample copy.", img: "1782174176675-2a9f32890ba7", shape: "diamond",
    title: [["F", "I", "R", "E"], ["H", "O", "U", "S", "E"]], swap: { "0-1": "flame", "1-1": "eye" }, deco: ["flame", "bird"] },
  { k: "The basement club", bg: "#9b48c0", ink: "#2e093c", p: "Below street level and below the radar. House, disco and all that good stuff. Entry by good behaviour.", img: "1781873278537-52613f38eb6c", shape: "rect",
    title: [["U", "N", "D", "E", "R"], ["C", "R", "O", "F", "T"]], swap: { "0-0": "eye", "1-2": "disco" }, deco: ["bug", "eye"] },
];

const ICON: Record<string, (p: { className?: string }) => React.ReactElement> = { disco: Disco, mask: Mask, hive: Hive, pyramid: Pyramid, flame: Flame, eye: Eye, bird: Bird, trident: Trident, bug: Bug };

const ABOUT = "Built in 1921 to keep the town sober. Opened again to do the opposite.";

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [pos, setPos] = useState(0);
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    // the three tabs sit at the foot of the hero, then tuck up under the bar once you scroll
    const head = R.querySelector<HTMLElement>(".ab-head")!;
    const onScroll = () => head.classList.toggle("is-top", scrollY < 120);
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    const ctx = gsap.context(() => {
      // venues: the backdrop colour follows the venue in view; each photo rises through its title in its own shape
      const vs = gsap.utils.toArray<HTMLElement>(".ab-venue");
      const vt = gsap.timeline({ scrollTrigger: { trigger: ".ab-venues", start: "top top", end: "bottom bottom", scrub: RM ? false : 0.6 } });
      vs.forEach((v, i) => {
        const at = i * 2;
        if (i > 0) vt.to(".ab-v-stage", { backgroundColor: VENUES[i].bg, duration: 0.3 }, at - 0.2).fromTo(v, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, at - 0.15).to(vs[i - 1], { autoAlpha: 0, duration: 0.2 }, at - 0.15);
        vt.fromTo(v.querySelector(".ab-shape"), { yPercent: 130 }, { yPercent: -130, ease: "none", duration: 2 }, Math.max(0, at - 0.4));
        if (i > 0) vt.fromTo(v.querySelectorAll(".ab-letter, .ab-deco"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.02, duration: 0.4 }, at);
      });
      if (RM) return;

      gsap.from(".ab-hero .ab-letter, .ab-hero .ab-d", { yPercent: 60, opacity: 0, rotate: () => gsap.utils.random(-12, 12), stagger: 0.03, duration: 0.9, ease: "back.out(1.6)", delay: 0.2 });
      gsap.to(".ab-hero .ab-d", { rotate: "+=6", yoyo: true, repeat: -1, duration: 1.4, ease: "sine.inOut", stagger: 0.2 });
      // the video window: a wide arch that opens as it rises
      gsap.fromTo(".ab-arch", { clipPath: "ellipse(60% 100% at 50% 100%)" }, { clipPath: "ellipse(120% 140% at 50% 100%)", ease: "none", scrollTrigger: { trigger: ".ab-film", start: "top bottom", end: "top top", scrub: true } });
      gsap.fromTo(".ab-film .ab-crest", { y: 120, scale: 0.8 }, { y: -40, scale: 1, ease: "none", scrollTrigger: { trigger: ".ab-film", start: "center bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".ab-banner").forEach((b) => {
        gsap.from(b, { y: 80, rotate: -2, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 90%" } });
        gsap.fromTo(b.querySelector(".ab-d"), { rotate: -14 }, { rotate: 10, ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // about: letters flick on at random as the block arrives
      const ls = gsap.utils.shuffle(gsap.utils.toArray<HTMLElement>(".ab-about .ab-c"));
      gsap.fromTo(ls, { opacity: 0.18 }, { opacity: 1, stagger: { each: 0.01 }, ease: "none", scrollTrigger: { trigger: ".ab-about h2", start: "top 85%", end: "bottom 50%", scrub: true } });
      gsap.fromTo(".ab-foot-word", { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".ab-foot", start: "top 80%" } });
    }, R);
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); removeEventListener("scroll", onScroll); };
  }, []);

  const move = (d: number) => {
    const n = Math.max(0, Math.min(EVENTS.length - 4, pos + d)); setPos(n);
    gsap.to(row.current, { x: -n * 345, duration: 0.7, ease: "power3.out" });
  };

  const Title = ({ lines, swap }: { lines: string[][]; swap: Partial<Record<string, string>> }) => (
    <h2 className="ab-vt">{lines.map((l, li) => <span key={li} className="ab-vline">{l.map((c, ci) => { const k = swap[`${li}-${ci}`]; const I = k ? ICON[k] : null; return I ? <span key={ci} className="ab-letter ab-icon"><I /></span> : <span key={ci} className="ab-letter">{c}</span>; })}</span>)}</h2>
  );

  return (
    <div className="ab" ref={root}>
      <header className="ab-head">
        <div className="ab-bar">
          <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="ab-burger"><i /><i /></button>
          <a href="#" className="ab-logo"><small>The</small>ABSTAINER</a>
          <Pyramid className="ab-mini" />
        </div>
        <nav className={`ab-drop ${menu ? "is-on" : ""}`}>{["What’s on", "Our spaces", "Eat and drink", "About"].map((l) => <a key={l} href="#">{l}</a>)}</nav>
        <div className="ab-tabs"><a href="#on">What’s on</a><a href="#eat">Eat &amp; drink</a><a href="#news">Book</a></div>
      </header>

      <section className="ab-hero">
        <span className="ab-est">Est</span><span className="ab-year">1921</span>
        <h1 className="ab-h1">
          <span className="ab-hl"><Bird className="ab-perch" />{"MEET ME".split("").map((c, i) => <span key={i} className="ab-letter">{c === " " ? " " : c}</span>)}</span>
          <span className="ab-hl"><Mask className="ab-side" />{["A", "T", " ", "T", "H", "E"].map((c, i) => i === 0 ? <span key={i} className="ab-letter ab-icon"><Pyramid /></span> : <span key={i} className="ab-letter">{c === " " ? " " : c}</span>)}<Trident className="ab-side2" /></span>
          <span className="ab-hl">{"ABSTAINER".split("").map((c, i) => i === 4 ? <span key={i} className="ab-letter ab-icon"><Hive /></span> : <span key={i} className="ab-letter">{c}</span>)}</span>
        </h1>
      </section>

      <section className="ab-film">
        <div className="ab-arch"><img src={U("1764510376889-295e432aa267", 2200)} alt="A DJ playing to a crowd" /></div>
        <Crest />
      </section>

      <section className="ab-on" id="on">
        <h2 className="ab-h40">What’s on</h2>
        <div className="ab-seg">{["What’s on", "Always on"].map((t, i) => <button key={t} className={i === tab ? "is-on" : ""} onClick={() => setTab(i)}>{t}</button>)}</div>
        <a href="#" className="ab-all">↳ All events</a>
        <div className="ab-ev-clip">
          <div className="ab-ev-row" ref={row}>
            {(tab === 0 ? EVENTS : [...EVENTS].reverse()).map((e) => (
              <article key={e.t} className="ab-ev">
                <div className="ab-poster">
                  <img src={U(e.img, 600)} alt="" />
                  <span className="ab-p-word" style={{ color: e.col }}>{e.venue}</span>
                  <span className="ab-tagset">{e.tags.map((t) => <i key={t}>{t}</i>)}</span>
                </div>
                <h3>{e.t}</h3>
                <ul><li>♙ {e.who}</li><li>▣ {e.d}</li><li>◷ {e.time}</li></ul>
                <a href="#" className="ab-ticket">↳ Tickets here</a>
              </article>
            ))}
          </div>
        </div>
        <div className="ab-arrows"><button onClick={() => move(-1)} aria-label="Previous">↜</button><button onClick={() => move(1)} aria-label="Next">↝</button></div>
        <p className="ab-note">Line-up, acts and dates are invented for this replica.</p>
      </section>

      <section className="ab-banner ab-pink">
        <Mask />
        <div><h3>Your thirst this festival</h3><p>From cold cocktails to late shows, here’s everything you need to get through festival season at the Abstainer.</p></div>
        <a href="#" className="ab-wbtn">↳ Check it out</a>
      </section>

      <section className="ab-eat" id="eat">
        <h2 className="ab-h40">Eat and drink</h2>
        <div className="ab-eat-row">
          <a href="#" className="ab-eat-card"><img src={U("1763685805275-1845419c01a1", 1200)} alt="A chef cooking over flames" /><b>Fire<br />House</b><p>Grilled plates, fermentation and a long bar. <span>↳ Discover</span></p></a>
          <a href="#" className="ab-eat-card"><img src={U("1789758385755-0c422e20cab9", 1200)} alt="A woman laughing on a rooftop at night" /><b>Top<br />Deck</b><p>Cold drinks and small eats above the city. <span>↳ Discover</span></p></a>
        </div>
      </section>

      <section className="ab-banner ab-purple">
        <Hive />
        <div><h3>Party season is almost here</h3><p>Your boss called. They want you to book the end-of-year party here before someone else does.</p></div>
        <a href="#" className="ab-wbtn">↳ Get in touch</a>
      </section>

      <section className="ab-venues">
        <div className="ab-v-stage">
          {VENUES.map((v, i) => {
            const D0 = ICON[v.deco[0]], D1 = ICON[v.deco[1]];
            return (
              <div key={v.k} className="ab-venue" style={{ color: v.ink, opacity: i === 0 ? 1 : 0 }}>
                <p className="ab-vk ab-letter">{v.k}</p>
                <div className="ab-vt-wrap">
                  <span className="ab-deco ab-deco-1"><D0 /></span>
                  <Title lines={v.title} swap={v.swap} />
                  <span className="ab-deco ab-deco-2"><D1 /></span>
                  <div className={`ab-shape ab-${v.shape}`}><img src={U(v.img, 900)} alt="" /></div>
                </div>
                <p className="ab-vp ab-letter">{v.p}</p>
                <a href="#" className="ab-wbtn ab-letter">↳ Explore</a>
              </div>
            );
          })}
        </div>
      </section>

      <section className="ab-about">
        <Crest />
        <p className="ab-ak">About us</p>
        <h2>{ABOUT.split(" ").map((w, i) => <span key={i}><span className="ab-word">{w.split("").map((c, k) => <span key={k} className="ab-c">{c}</span>)}</span>{" "}</span>)}</h2>
        <a href="#" className="ab-wbtn">↳ Learn more</a>
      </section>

      <section className="ab-floors">
        <img src={U("1631805249874-3f546d176de4", 1200)} alt="A theatre building with a lit marquee at night" />
        <div><h2 className="ab-h40 ab-big">Four floors,<br />all yours</h2><p>A stack of rooms to hire or to play in, where nearly anything can happen (and probably will).</p><a href="#" className="ab-wbtn">↳ Learn more</a></div>
      </section>

      <section className="ab-news" id="news">
        <form className="ab-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <h3>News, pre-sales, offers etc.</h3>
          {sent ? <p className="ab-sent">Thanks. This is a demo form, so nothing was sent.</p> : (
            <>
              <div className="ab-fields"><label>First name<input placeholder="Jo" /></label><label>Last name<input placeholder="Bloggs" /></label></div>
              <label>Email *<input type="email" placeholder="jo@example.com" /></label>
              <button className="ab-wbtn">↳ Subscribe</button>
            </>
          )}
          <Trident className="ab-form-d" />
          <Flame className="ab-form-d2" />
        </form>
      </section>

      <footer className="ab-foot">
        <div className="ab-foot-word"><small>The</small><span>ABST<Pyramid className="ab-fw-i" />INER</span></div>
        <div className="ab-foot-cols">
          <div><b>Contact</b><span>✉ hello@abstainer.example</span><span>⌖ 1 Sample Street</span></div>
          <div><b>Events</b><a href="#">What’s on</a><a href="#">Venue hire</a><a href="#">Function hire</a></div>
          <div><b>Spaces</b>{VENUES.map((v) => <a key={v.k} href="#">{v.title.map((l) => l.join("")).join(" ").toLowerCase().replace(/\b\w/g, (m) => m.toUpperCase())}</a>)}</div>
          <div><b>Eat &amp; drink</b><a href="#">Fire House</a><a href="#">Top Deck</a></div>
          <div><b>About</b><a href="#">Your visit</a><a href="#">Who we are</a><a href="#">Accessibility</a></div>
        </div>
        <p className="ab-foot-bar">© The Abstainer 2026, a fictional venue. Design replica for study, photos from Unsplash, doodles drawn for this page.</p>
        <div className="ab-rainbow">{["#ff3a0a", "#ff8f5f", "#ffd23f", "#ff5aa5", "#9b48c0", "#0a7ad8", "#2ad1b5"].map((c) => <i key={c} style={{ background: c }} />)}</div>
      </footer>
    </div>
  );
}
