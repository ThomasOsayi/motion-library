"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;
const Arrow = () => <svg viewBox="0 0 12 10" className="nv-arr" aria-hidden><path d="M0 5h10M6 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>;

const DISC = [
  { n: "01", t: "Barre", p: "Refines the silhouette, sculpts long lines and improves posture.", img: "1770012905139-713758ded6ec" },
  { n: "02", t: "Pilates", p: "Strengthens the deep muscles, improves support and balances the body.", img: "1747239069226-55382c570116" },
  { n: "03", t: "Cardio", p: "Wakes up the metabolism, energises the body and speeds up results.", img: "1609899517237-77d357b047cf" },
  { n: "04", t: "Yoga", p: "Stretches, aligns and releases tension for a softer, more mobile body.", img: "1697060739671-586c21fa5e30" },
];
const FOR = [
  { t: "Demanding with your body", p: "You are used to moving and expect concrete, measurable results.", img: "1518310952931-b1de897abd40" },
  { t: "Your body has changed", p: "After a pregnancy or a busy few years, you want to feel strong again.", img: "1586790167861-6e87cdff91b9" },
  { t: "A former athlete", p: "You miss structure, progress and a coach who pushes you a little.", img: "1552196527-bffef41ef674" },
  { t: "Short on time", p: "Twenty focused minutes at home, whenever the day allows it.", img: "1651786039465-d0580bb22ab7" },
  { t: "New to it all", p: "Gentle starts, clear cues and a programme that builds week by week.", img: "1518644961665-ed172691aaa1" },
];
const STORY = [
  { t: "A stronger body", img: "1683056255281-e52a141924f0" },
  { t: "More aligned, more alive", img: "1579454566790-f9e5697ddf36" },
  { t: "Lasting results", img: "1518609571773-39b7d303a87b" },
];
const HOW = [
  { t: "A complete platform", k: "complete", p: "More than 300 classes, with new videos added every week." },
  { t: "A guided programme", k: "guided", p: "Weekly plans that tell you exactly what to do and when." },
  { t: "Support", k: "from day one", p: "A clear starting point and answers whenever you need them." },
  { t: "A shared drive", k: "together", p: "Regular challenges to stay motivated and speed up results." },
];
const FAQ = [
  ["Is The Atelier right for me if I'm not very sporty?", "Yes. Classes are designed to be accessible to every level, with options to make each movement easier or harder."],
  ["What kinds of classes will I find?", "Barre, pilates, cardio and yoga, from five-minute focus sessions to full hour-long classes."],
  ["Will the classes make my muscles bulky?", "No. The method works with precision and endurance to lengthen and tone rather than bulk."],
  ["How long are the sessions?", "Formats run from 5 to 60 minutes and can be combined to fit your schedule."],
  ["Can I follow the classes from home?", "Yes. The Atelier is an online platform, available on phone, tablet, computer and TV."],
  ["What does the membership include?", "Access to the full class library, the weekly programmes and every new release."],
  ["Can I cancel easily?", "Yes. You manage your account yourself and can cancel at any time in a few clicks."],
  ["Can I try before committing?", "Yes. You can start with a free trial to see whether the method suits you."],
];
const INSTA = ["1758526387529-79678e4bce9a", "1691698470981-dc287f41ada8", "1747239685045-fcbcf98985db", "1575668400402-21e239fd651a", "1747240549807-fc3962949818", "1485727749690-d091e8284ef3", "1661307987465-1db8d7a8796f", "1645215887428-068a95b9a062"];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [slide, setSlide] = useState(0);
  const [ig, setIg] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: ".nv-hero", start: "bottom 70px", end: "max", toggleClass: { targets: ".nv-head", className: "is-solid" } });
      if (RM) return;
      gsap.fromTo(".nv-hero > img", { scale: 1.15 }, { scale: 1, duration: 2.4, ease: "power3.out" });
      gsap.from(".nv-hero-t .nv-l", { yPercent: 110, duration: 1.2, stagger: 0.12, ease: "power4.out", delay: 0.2 });
      gsap.from(".nv-hero-t p, .nv-hero-t .nv-btn, .nv-hero-vid", { opacity: 0, y: 20, duration: 1, stagger: 0.1, delay: 0.7 });
      gsap.to(".nv-hero > img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".nv-hero", start: "top top", end: "bottom top", scrub: true } });

      gsap.utils.toArray<HTMLElement>(".nv-h2").forEach((el) => {
        gsap.from(el.querySelectorAll(".nv-l"), { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.from(".nv-ben li", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".nv-ben", start: "top 85%" } });
      // discipline cards step down and settle into their staircase
      gsap.utils.toArray<HTMLElement>(".nv-card").forEach((el, i) => {
        gsap.fromTo(el, { y: 160 + i * 60, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: ".nv-cards", start: "top 95%", end: "top 40%", scrub: true } });
      });
      gsap.to(".nv-big-a", { rotate: 25, ease: "none", scrollTrigger: { trigger: ".nv-disc", start: "top bottom", end: "bottom top", scrub: true } });

      // method story: the card opens to the edges, phrases and photos swap
      const st = gsap.timeline({ scrollTrigger: { trigger: ".nv-story", start: "top top", end: "bottom bottom", scrub: true } });
      st.fromTo(".nv-story-card", { scale: 0.92 }, { scale: 1, duration: 0.6, ease: "power1.out" }, 0);
      for (let i = 1; i < STORY.length; i++) {
        st.fromTo(`.nv-simg:nth-child(${i + 1})`, { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.5 }, i)
          .to(`.nv-sl:nth-child(${i})`, { opacity: 0, y: -50, duration: 0.3 }, i)
          .fromTo(`.nv-sl:nth-child(${i + 1})`, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.3 }, i + 0.2);
      }
      st.to({}, { duration: 0.6 });

      gsap.from(".nv-how li", { x: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".nv-how ul", start: "top 80%" } });
      gsap.from(".nv-device", { y: 80, rotate: -3, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".nv-how", start: "top 70%" } });
      gsap.fromTo(".nv-comm img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".nv-comm", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".nv-glass", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".nv-comm", start: "top 60%" } });
      gsap.from(".nv-mc > *", { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".nv-mc", start: "top 80%" } });
      gsap.fromTo(".nv-join-img img", { yPercent: -10, scale: 1.15 }, { yPercent: 10, scale: 1.15, ease: "none", scrollTrigger: { trigger: ".nv-join", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".nv-quote .nv-w", { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".nv-quote", start: "top 80%", end: "top 40%", scrub: true } });
      gsap.from(".nv-faq li", { y: 24, opacity: 0, duration: 0.7, stagger: 0.05, ease: "power2.out", scrollTrigger: { trigger: ".nv-faq", start: "top 75%" } });
      gsap.fromTo(".nv-foot-word", { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".nv-foot-word", start: "top bottom", end: "top 60%", scrub: true } });
      gsap.fromTo(".nv-foot-img img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".nv-foot-img", start: "top bottom", end: "bottom bottom", scrub: true } });
      mm.add("(min-width: 900px)", () => {
        gsap.fromTo(".nv-studio-t", { y: 80 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".nv-disc", start: "center bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const L = ({ a, b }: { a: string; b: string }) => <><span className="nv-lm"><span className="nv-l">{a}</span></span><span className="nv-lm"><em className="nv-l">{b}</em></span></>;
  const quote = "“The perfect moment to begin doesn’t exist.”";

  return (
    <div className="nv" ref={root}>
      <header className="nv-head">
        <nav className="nv-nl"><a href="#">The method <i>⌄</i></a><a href="#">Who it&rsquo;s for <i>⌄</i></a><a href="#">Memberships <i>⌄</i></a></nav>
        <a href="#" className="nv-logo"><i>the</i>ATELIER<small>by Nora Vale</small></a>
        <div className="nv-nr"><span><b>en</b> : fr</span><a href="#">Sign in</a><a href="#" className="nv-trial">Free trial</a></div>
      </header>

      <section className="nv-hero">
        <img src={U("1597460604894-7b2e3406daa9", 2200)} alt="" />
        <div className="nv-shade" />
        <div className="nv-hero-t">
          <h1><L a="A sculpted body" b="with elegance" /></h1>
          <p>The Atelier method blends barre, yoga and strength work to transform the body with precision, efficiency and flow.</p>
          <a href="#" className="nv-btn is-cream">Start your trial <Arrow /></a>
        </div>
        <figure className="nv-hero-vid"><img src={U("1747238415033-b74eec07eb59", 700)} alt="" /><span>▶ Watch the method</span></figure>
      </section>

      <section className="nv-ben">
        <ul>
          {[["◎", "Every level", "From first class to advanced"], ["◷", "Since 2021", "Built and refined in the studio"], ["◇", "Members only", "A calm, private community"], ["✦", "300+ classes", "New videos every week"]].map(([i, t, s]) => <li key={t}><span>{i}</span><b>{t}</b><small>{s}</small></li>)}
        </ul>
      </section>

      <section className="nv-disc">
        <svg className="nv-big-a" viewBox="0 0 400 400" aria-hidden><text x="200" y="330" textAnchor="middle">a</text></svg>
        <h2 className="nv-h2 c"><L a="A complete method to" b="sculpt the body" /></h2>
        <div className="nv-cards">
          {DISC.map((d) => (
            <article key={d.t} className="nv-card">
              <span className="nv-num">{d.n}</span>
              <h3>{d.t}</h3>
              <p>{d.p}</p>
              <figure><img src={U(d.img, 600)} alt="" /></figure>
              <a href="#" className="nv-u">Start your trial <Arrow /></a>
            </article>
          ))}
        </div>
        <div className="nv-studio-t">
          <h3 className="nv-h3">The Atelier</h3>
          <p>Join a complete platform of workouts designed to strengthen the body for good. More than 300 classes are available, with new videos added every week.</p>
          <a href="#" className="nv-btn">Discover the method <Arrow /></a>
        </div>
      </section>

      <section className="nv-for">
        <h2 className="nv-h2 c"><L a="If you recognise yourself," b="The Atelier is made for you" /></h2>
        <div className="nv-for-track" style={{ transform: `translateX(calc(${-slide} * var(--step)))` }}>
          {FOR.map((f, i) => (
            <article key={f.t} className={`nv-fc${i === slide + 1 ? " is-big" : ""}`}>
              <img src={U(f.img, 900)} alt="" />
              <div><h3>{f.t}</h3><p>{f.p}</p></div>
            </article>
          ))}
        </div>
        <div className="nv-dots">
          <button aria-label="Previous" onClick={() => setSlide((s) => Math.max(0, s - 1))}>‹</button>
          <button aria-label="Next" onClick={() => setSlide((s) => Math.min(FOR.length - 2, s + 1))}>›</button>
        </div>
        <p className="nv-for-q">Do you recognise yourself and feel ready<br />to join The Atelier?</p>
        <a href="#" className="nv-btn is-dark">Start your trial</a>
      </section>

      <section className="nv-story">
        <div className="nv-story-stage">
          <div className="nv-story-card">
            <div className="nv-simgs">{STORY.map((s) => <div key={s.t} className="nv-simg"><img src={U(s.img, 2000)} alt="" /></div>)}</div>
            <div className="nv-story-shade" />
            <div className="nv-sls">{STORY.map((s) => <p key={s.t} className="nv-sl">{s.t}</p>)}</div>
            <div className="nv-story-btns"><a href="#" className="nv-btn is-cream">Start your trial <Arrow /></a><a href="#" className="nv-btn is-ghost">See the results <Arrow /></a></div>
            <div className="nv-story-side">
              <h2>Our method <em>in motion</em></h2>
              <p>Every session is built to transform the body in depth: muscles work deeply, posture straightens and the silhouette refines over the weeks.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="nv-how">
        <h2 className="nv-h2"><L a="How does" b="The Atelier method work?" /></h2>
        <div className="nv-how-g">
          <div className="nv-device">
            <div className="nv-laptop"><img src={U("1747237602396-20cb5331ee7b", 1000)} alt="" /></div>
            <div className="nv-phone"><img src={U("1747239202356-764770773c9a", 500)} alt="" /></div>
            <p>Your studio with you everywhere,<br />on every platform</p>
          </div>
          <div>
            <ul>{HOW.map((h, i) => <li key={h.t}><span className="nv-ico">{["▢", "◫", "◌", "✧"][i]}</span><div><b>{h.t}</b><em>{h.k}</em><p>{h.p}</p></div></li>)}</ul>
            <a href="#" className="nv-btn is-dark">Start your trial <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="nv-comm">
        <img src={U("1524594152303-9fd13543fe6e", 2200)} alt="" />
        <div className="nv-glass"><h2>The Atelier <em>is much more</em> than an online fitness platform</h2></div>
      </section>

      <section className="nv-mcs">
        <h2 className="nv-h2 c"><L a="A complete method to" b="sculpt the body" /></h2>
        <div className="nv-mc">
          <article className="nv-mc-big">
            <h3>The Atelier method:</h3>
            <ul><li>Barre to sculpt</li><li>Pilates to strengthen</li><li>Yoga to balance</li><li>Cardio to energise</li></ul>
            <p className="nv-res"><b>↳ Result</b>A more aligned, stronger, more alive body.</p>
            <a href="#" className="nv-btn is-dark">Learn more <Arrow /></a>
            <figure><img src={U("1661307987465-1db8d7a8796f", 1200)} alt="" /></figure>
          </article>
          <article className="nv-mc-sm">
            <div><h3>Through demanding postural work</h3><ul><li>A straighter back</li><li>A lifted head carriage</li><li>A more elegant silhouette</li></ul><a href="#" className="nv-btn is-dark">Discover <Arrow /></a></div>
            <figure><img src={U("1691698470981-dc287f41ada8", 600)} alt="" /></figure>
          </article>
          <article className="nv-mc-sm">
            <div><h3>At The Atelier, every class changes your approach</h3><ul><li>to how you move</li><li>breathe and feel in your body</li></ul><a href="#" className="nv-btn is-dark">Learn more <Arrow /></a></div>
            <figure><img src={U("1575668400402-21e239fd651a", 600)} alt="" /></figure>
          </article>
        </div>
      </section>

      <section className="nv-rev">
        <h2 className="nv-h2"><L a="What our members" b="say about us" /></h2>
        <div className="nv-rev-row">
          {[0, 1].map((k) => (
            <div key={k} className="nv-rev-set" aria-hidden={k === 1}>
              {Array.from({ length: 6 }, (_, i) => <article key={i}><b>Sample review {i + 1}</b><p>Placeholder text. Replace this card with a real, attributed member review before publishing.</p><span>Member name</span></article>)}
            </div>
          ))}
        </div>
        <p className="nv-rev-src">Placeholder reviews, not real quotes</p>
      </section>

      <section className="nv-join">
        <figure className="nv-join-img"><img src={U("1758526387529-79678e4bce9a", 1200)} alt="" /></figure>
        <div className="nv-join-t">
          <p className="nv-quote">{quote.split(" ").map((w, i) => <span key={i}><span className="nv-w">{w}</span>{" "}</span>)}<small>Nora Vale</small></p>
          <h2 className="nv-h2"><L a="The Atelier" b="is waiting for you" /></h2>
          <a href="#" className="nv-btn is-dark">Join The Atelier <Arrow /></a>
        </div>
      </section>

      <section className="nv-faq">
        <div className="nv-faq-box">
          <h2 className="nv-h2 c"><span className="nv-lm"><span className="nv-l">FAQ</span></span></h2>
          <ul>
            {FAQ.map(([q, a], i) => (
              <li key={q} className={open === i ? "is-open" : ""}>
                <button onClick={() => setOpen(open === i ? -1 : i)}><h3>{q}</h3><i>⌄</i></button>
                <div className="nv-ans"><p>{a}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="nv-ig">
        <div className="nv-ig-l">
          <h2 className="nv-h2"><L a="Latest news" b="on instagram" /></h2>
          <a href="#" className="nv-handle">@theatelier.byvale</a>
          <div className="nv-dots"><button aria-label="Previous" onClick={() => setIg((s) => Math.max(0, s - 1))}>‹</button><button aria-label="Next" onClick={() => setIg((s) => Math.min(INSTA.length - 3, s + 1))}>›</button></div>
        </div>
        <div className="nv-ig-r">
          <div className="nv-ig-track" style={{ transform: `translateX(${-ig * 323}px)` }}>{INSTA.map((i) => <figure key={i}><img src={U(i, 600)} alt="" /></figure>)}</div>
          <span className="nv-ig-bar"><i style={{ width: `${((ig + 3) / INSTA.length) * 100}%` }} /></span>
        </div>
      </section>

      <footer className="nv-foot">
        <div className="nv-foot-top">
          <div className="nv-foot-l"><p>Join us at The Atelier</p><label><input placeholder="Email" /><Arrow /></label></div>
          <nav>
            {[["The Atelier", ["Method and results", "The Atelier by Nora Vale", "Press", "Contact us"]], ["Our offers", ["Online memberships", "Focused programmes", "Open the app", "Live classes", "Events", "Retreats", "Shop"]], ["Is it for me?", ["Demanding with your body", "Your body has changed", "Former athlete", "Read our articles"]], ["Follow us", ["Instagram", "YouTube"]]].map(([h, ls]) => (
              <div key={h as string}><p>{h as string}</p>{(ls as string[]).map((l) => <a key={l} href="#">{l}</a>)}</div>
            ))}
          </nav>
        </div>
        <div className="nv-legal"><span>© 2026 The Atelier, a fictional brand</span><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Legal notice</a><span>Motion Library study</span></div>
        <p className="nv-foot-word">BY NORA VALE</p>
        <figure className="nv-foot-img"><img src={U("1591258370814-01609b341790", 2200)} alt="" /></figure>
      </footer>
    </div>
  );
}
