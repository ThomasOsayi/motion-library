"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

const STRIP = ["1607962837359-5e7e89f86776", "1527856263669-12c3a0af2aa6", "1606945711379-e15c0fcc982b", "1788236330642-4e52b2a27cec", "1544367567-0f2fcb009e0b", "1762375212814-21dfcb0bfb38", "1791314962858-2a5207a8c1f6", "1540539234-c14a20fb7c7b"];
const COLLAGE = [
  ["1523395294292-1fbf0cd2435e", "1773665231201-0c471cdb6908"],
  ["1527856263669-12c3a0af2aa6", "1659892603525-cf7845582784", "1518365658347-c4906efc5636"],
  ["1633275490293-89bee929510c"],
  ["1606838830982-36c418e07916"],
  ["1641467158742-f723c4ec5584"],
  ["1787948204914-be329e3e20f3", "1595866205128-8a1b704fbd8b", "1757743066574-b7e3aaeb73d7"],
  ["1662572339286-2700838e8120", "1770670587957-f875a58e1165"],
];
const AI = [
  { t: "Get answers from your data", p: "Ask questions about your health and get answers grounded in your own metrics.", s: "chat" },
  { t: "Proactive check-ins", p: "Get reminders, daily summaries and nudges without having to ask.", s: "check" },
  { t: "Finds sources you can trust", p: "Get answers informed by research, articles and trusted sources online.", s: "src" },
  { t: "Personalised training plans", p: "Generate workouts and training plans tailored to your goals and recovery.", s: "plan" },
];
const MORE = [
  ["Body Age", "One score that shows how you're ageing and how to improve."],
  ["Cycle Tracking", "Understand your body's rhythm and train smarter around it."],
  ["Strength Training", "Log your lifts and watch your progress stack up."],
  ["Journal", "Track your habits and connect the dots on how you feel."],
  ["Caffeine Tracking", "Track your coffee, tea and everything in between."],
  ["Smart Alarm", "Wake up at the right moment in your sleep cycle."],
  ["Water Tracking", "Keep track of every glass and hit your daily goal."],
];
const ORBIT = ["◐", "✚", "◆", "❖", "●", "▲", "♥", "✦", "◎", "■", "☾", "⚑"];

const Phone = ({ children, c = "" }: { children: React.ReactNode; c?: string }) => (
  <div className={`vt-phone ${c}`}><div className="vt-island" /><div className="vt-scr"><div className="vt-status"><b>9:41</b><span>▮▮▮ ◠ ▭</span></div>{children}</div></div>
);
const Ring = ({ v, c, l }: { v: number; c: string; l: string }) => {
  const r = 26, C = 2 * Math.PI * r;
  return (
    <div className="vt-ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r={r} stroke="#e8eaf0" /><circle className="vt-ring-v" cx="32" cy="32" r={r} stroke={c} strokeDasharray={C.toFixed(1)} strokeDashoffset={(C * (1 - v / 100)).toFixed(1)} style={{ ["--c" as string]: C.toFixed(1) }} /></svg><b>{v}%</b><small>{l}</small></div>
  );
};
const StoreBtn = () => <a href="#" className="vt-store"><svg viewBox="0 0 20 24" aria-hidden><rect x="3" y="1" width="14" height="22" rx="3" fill="none" stroke="#fff" strokeWidth="1.6" /><circle cx="10" cy="19" r="1.2" fill="#fff" /></svg><span><small>Download for</small>iPhone</span></a>;

function AiScreen({ s }: { s: string }) {
  if (s === "chat") return <div className="vt-chat"><p className="vt-me">I&rsquo;m not feeling rested today. What happened?</p><p className="vt-th">Thought for 8 seconds</p><ul><li>Reviewing your recovery signals</li><li>Comparing sleep stages to your baseline</li><li>Checking strain from yesterday</li></ul><p className="vt-bot">You slept 6h 10m, about 50 minutes under your need, and your evening workout ran late. Try an earlier wind-down tonight.</p></div>;
  if (s === "check") return <div className="vt-chat"><div className="vt-card"><b>Creatine check-in</b><span>Remind me to take 5g with a full glass of water at 3pm</span></div><p className="vt-bot">Done. I&rsquo;ll check in every day at 3:00 PM. You can change it any time.</p><div className="vt-card"><b>Daily summary</b><span>Recovery 72%, strain target 12.4</span></div></div>;
  if (s === "src") return <div className="vt-chat"><p className="vt-bot">Over the last week your resting heart rate trended down while HRV rose, a good sign your training is landing.</p><div className="vt-card"><b>Sources</b><span>Heart rate variability and sleep quality, sample study</span><span>Alcohol and next-day recovery, sample article</span></div></div>;
  return <div className="vt-chat"><div className="vt-card"><b>Lower body strength</b><span>Split squat · 3 sets</span><span>Romanian deadlift · 4 sets</span><span>Calf raise · 3 sets</span></div><div className="vt-start">▶ Start</div></div>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [ai, setAi] = useState(0);
  const [more, setMore] = useState(0);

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
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // active card picks the phone screen / the highlighted feature
      gsap.utils.toArray<HTMLElement>(".vt-ai-card").forEach((el, i) => ScrollTrigger.create({ trigger: el, start: "top 60%", end: "bottom 60%", onToggle: (s) => s.isActive && setAi(i) }));
      gsap.utils.toArray<HTMLElement>(".vt-more li").forEach((el, i) => ScrollTrigger.create({ trigger: el, start: "top 62%", end: "bottom 62%", onToggle: (s) => s.isActive && setMore(i) }));
      if (RM) return;
      gsap.from(".vt-hero h1 .vt-l", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "power4.out", delay: 0.15 });
      gsap.from(".vt-hero-t p, .vt-hero-t .vt-store", { y: 24, opacity: 0, duration: 0.9, stagger: 0.1, delay: 0.5 });
      gsap.from(".vt-hero-dev", { y: 260, duration: 1.6, ease: "power3.out", delay: 0.3 });
      gsap.to(".vt-aurora", { backgroundPosition: "200% 50%", duration: 14, ease: "none", repeat: -1 });
      gsap.to(".vt-hero-dev", { y: -120, scale: 1.08, ease: "none", scrollTrigger: { trigger: ".vt-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".vt-hero-card", { borderRadius: "48px 48px 0 0", ease: "none", scrollTrigger: { trigger: ".vt-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.from(".vt-works span", { y: 20, opacity: 0, duration: 0.7, stagger: 0.06, scrollTrigger: { trigger: ".vt-works", start: "top 90%" } });
      gsap.to(".vt-strip-row", { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>(".vt-tri .vt-phone").forEach((el) => {
        gsap.fromTo(el, { y: 160 }, { y: 0, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "center 55%", scrub: true } });
      });
      ScrollTrigger.create({ trigger: ".vt-tri", start: "top 60%", once: true, onEnter: () => R.querySelectorAll(".vt-ring").forEach((r) => r.classList.add("is-in")) });
      gsap.to(".vt-orbit-ring", { rotate: 360, duration: 60, ease: "none", repeat: -1 });
      gsap.to(".vt-orbit-ring span", { rotate: -360, duration: 60, ease: "none", repeat: -1 });
      gsap.from(".vt-tile", { y: 60, opacity: 0, duration: 0.8, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: ".vt-food", start: "top 70%" } });
      // intelligence orbs drift under the spotlight
      gsap.to(".vt-orb", { y: -14, duration: 2.2, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: 0.4 });
      gsap.from(".vt-orbs", { scale: 0.7, opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".vt-dark", start: "top 60%" } });
      gsap.utils.toArray<HTMLElement>(".vt-col").forEach((el, i) => {
        gsap.fromTo(el, { y: i % 2 ? 120 : 40 }, { y: i % 2 ? -60 : -20, ease: "none", scrollTrigger: { trigger: ".vt-collage", start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.to(".vt-rev-row", { xPercent: -50, duration: 60, ease: "none", repeat: -1 });
      gsap.from(".vt-lock", { scale: 1.3, opacity: 0, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: ".vt-priv", start: "top 70%" } });
      gsap.from(".vt-props > *", { y: 200, rotate: (i) => (i % 2 ? 20 : -20), duration: 1.3, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".vt-ready", start: "top 60%" } });
      mm.add("(min-width: 900px)", () => {
        gsap.fromTo(".vt-ai-phone", { y: 40 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".vt-ai", start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { ctx.revert(); mm.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="vt" ref={root}>
      <header className="vt-nav"><a href="#" className="vt-logo"><svg viewBox="0 0 20 16" aria-hidden><path d="M2 3h9l-3 5h10l-9 7 2-5H2z" /></svg>Vitalo</a><a href="#">About</a><a href="#">Login</a><a href="#" className="vt-dl">Download App</a></header>

      <section className="vt-hero">
        <div className="vt-hero-card">
          <div className="vt-sky" />
          <div className="vt-aurora" />
          <div className="vt-hero-t">
            <h1><span className="vt-lm"><span className="vt-l">Your Connected</span></span><span className="vt-lm"><span className="vt-l">Health Coach</span></span></h1>
            <p>Make sense of your health data, from wearables to bloodwork, and everything in between.</p>
            <StoreBtn />
          </div>
          <div className="vt-hero-dev">
            <Phone c="is-hero">
              <div className="vt-date">Today, March 12 <i>⌄</i></div>
              <div className="vt-rings"><Ring v={40} c="#ff9500" l="Strain" /><Ring v={84} c="#34c759" l="Recovery" /><Ring v={92} c="#5e5ce6" l="Sleep" /></div>
              <div className="vt-note"><b>Good morning, Sam</b><span>You slept well with solid deep sleep. HRV is up, so it&rsquo;s a good day to push a little harder.</span></div>
              <div className="vt-mini"><span>Stress &amp; Energy</span><i /></div>
            </Phone>
            <div className="vt-watch"><div><b>10:09</b><span>March 12</span><em><i>40</i><i>84</i><i>92</i></em></div></div>
          </div>
          <div className="vt-qr"><div className="vt-qr-code">{Array.from({ length: 49 }, (_, i) => <i key={i} className={(i * 7 + (i % 5) * 3) % 3 ? "" : "on"} />)}</div><span><b>Download for iOS</b>Get started with Vitalo for free today.</span></div>
        </div>
      </section>

      <section className="vt-works"><h2>Works with</h2><div>{["◷ Watch", "◯ Ring", "▭ Band", "⚖ Scale", "♥ Health records"].map((w) => <span key={w}>{w}</span>)}</div></section>

      <section className="vt-join">
        <div className="vt-laurels" data-up><span>❦ Award placeholder ❦</span><span>❦ Award placeholder ❦</span></div>
        <h2 className="vt-h" data-up>Join a growing community<br />on their health journey</h2>
        <div className="vt-strip"><div className="vt-strip-row">{[0, 1].map((k) => <div key={k} aria-hidden={k === 1}>{STRIP.map((s, i) => <figure key={s}><img src={U(s, 500)} alt="" />{i % 2 === 0 && <span className="vt-ugc"><b>{["First day back in the green in a week", "It was a stressful week", "Recovery is back", "Long run done"][i / 2]}</b></span>}</figure>)}</div>)}</div></div>
      </section>

      <section className="vt-start">
        <h2 className="vt-h c" data-up>Start the day<br />with confidence</h2>
        <p className="vt-sub c" data-up>Turn your body&rsquo;s signals into clear, actionable metrics.</p>
        <div className="vt-tri">
          <article className="vt-tc"><h3>Strain</h3><p>Track how hard you&rsquo;re pushing with one number that captures your daily effort and exertion.</p>
            <Phone><div className="vt-scr-h">Strain Score</div><div className="vt-big">65<small>%</small></div><svg className="vt-line" viewBox="0 0 200 80"><path d="M0 70 L20 60 L40 64 L60 40 L80 52 L100 20 L120 46 L140 30 L160 55 L180 10 L200 40" /></svg></Phone></article>
          <article className="vt-tc"><h3>Sleep</h3><p>Discover what it takes to get a good night&rsquo;s rest by knowing your sleep stages and needs.</p>
            <Phone c="is-dark"><div className="vt-scr-h">Sleep Stages</div><div className="vt-big">8h 30m<small>needed</small></div><div className="vt-bars">{[3, 1, 2, 4, 2, 1, 3, 2, 4, 1, 2, 3].map((b, i) => <i key={i} style={{ height: `${b * 18}px` }} />)}</div></Phone></article>
          <article className="vt-tc"><h3>Recovery</h3><p>See if you&rsquo;re ready to tackle the day or if it&rsquo;s time to slow down and let your body recover.</p>
            <Phone c="is-sky"><div className="vt-scr-h">Recovery</div><Ring v={70} c="#34c759" l="recovered" /><div className="vt-kv"><span>Resting HRV<b>85 ms</b></span><span>Resting HR<b>59 bpm</b></span></div></Phone></article>
        </div>
      </section>

      <section className="vt-wide vt-food">
        <div className="vt-wide-t" data-up><h3 className="vt-h">Understand<br />what you eat</h3><p className="vt-sub">Track your meals and get a full breakdown of what&rsquo;s fuelling your body.</p></div>
        <div className="vt-tiles">
          {[["Protein", "32%", "#5e5ce6"], ["Carbs", "50%", "#ff9500"], ["Fat", "28%", "#ff2d55"], ["Fibre", "32 g", "#34c759"], ["Potassium", "1,900 mg", "#ff9500"], ["Calcium", "300 mg", "#5ac8fa"], ["Iron", "14 mg", "#ff3b30"], ["Vitamin D", "2 µg", "#ffcc00"]].map(([k, v, c]) => (
            <div key={k} className="vt-tile"><small>{k}</small><b>{v}</b><i style={{ background: c }} /></div>
          ))}
          <div className="vt-tile is-scan"><span>Scan barcode</span><div className="vt-scan" /></div>
        </div>
      </section>

      <section className="vt-wide vt-records">
        <div className="vt-orbit">
          <div className="vt-orbit-ring">{ORBIT.map((o, i) => <span key={i} style={{ transform: `rotate(${i * 30}deg) translateX(250px) rotate(${-i * 30}deg)` }}><i>{o}</i></span>)}</div>
          <Phone c="is-rec"><div className="vt-scr-h">Health Records</div>{["Blood test · November", "Clinical note · October", "Lipid panel · August"].map((r) => <div key={r} className="vt-row">{r}</div>)}</Phone>
        </div>
        <div className="vt-wide-t r" data-up><h3 className="vt-h">Connect your health records</h3><p className="vt-sub">Store your labs, clinical notes and medications in one private place.</p></div>
      </section>

      <section className="vt-dark">
        <div className="vt-spot" />
        <div className="vt-orbs"><div className="vt-orb o1"><i /><i /><small>Commander</small></div><div className="vt-orb o2"><i /><i /><small>Friend</small></div><div className="vt-orb o3"><i /><i /><small>Guardian</small></div></div>
        <h2 className="vt-h c is-w" data-up><span>Go deeper with</span><br />Vitalo Intelligence</h2>
        <p className="vt-sub c is-w" data-up>Get personalised guidance and actionable advice from your own 24/7 coach.</p>
        <div className="vt-ai">
          <div className="vt-ai-cards">{AI.map((a, i) => <article key={a.t} className={`vt-ai-card${ai === i ? " is-on" : ""}`}><h3>{a.t}</h3><p>{a.p}</p></article>)}</div>
          <div className="vt-ai-side"><Phone c="vt-ai-phone"><div className="vt-scr-h">Following up on rest</div>{AI.map((a, i) => <div key={a.s} className={`vt-ai-scr${ai === i ? " is-on" : ""}`}><AiScreen s={a.s} /></div>)}<div className="vt-ask">Ask anything…</div></Phone></div>
        </div>
      </section>

      <section className="vt-more">
        <div><h2 className="vt-h" data-up>And that&rsquo;s not all</h2><p className="vt-sub" data-up>Vitalo also has the following features:</p>
          <ul>{MORE.map(([t, p], i) => <li key={t} className={more === i ? "is-on" : ""}><h3>{t}</h3><p>{p}</p><span>→</span></li>)}</ul></div>
        <div className="vt-more-side"><Phone c="is-age"><div className="vt-scr-h">{MORE[more][0]}</div><div className="vt-big">{["31.4", "Day 14", "+12 kg", "5 tags", "180 mg", "6:48", "1.8 L"][more]}</div><small className="vt-cap">{["Sample value, 2.1 years younger", "Follicular phase, sample", "Squat, last 8 weeks", "Logged today", "Caffeine today", "Wake window", "Of 2.5 L goal"][more]}</small><svg className="vt-line" viewBox="0 0 200 80"><path d="M0 60 C40 50 60 70 100 40 S160 20 200 30" /></svg></Phone></div>
      </section>

      <section className="vt-priv">
        <div className="vt-priv-card"><svg className="vt-lock" viewBox="0 0 200 240" aria-hidden><path d="M50 100V70a50 50 0 0 1 100 0v30" fill="none" strokeWidth="22" /><rect x="20" y="100" width="160" height="130" rx="26" /></svg>
          <div data-up><h2 className="vt-h c is-w">Built for privacy</h2><p className="vt-sub c is-w">Your data is yours. We never sell it and protect it with industry-standard security.</p></div></div>
      </section>

      <section className="vt-love">
        <div className="vt-collage">{COLLAGE.map((col, i) => <div key={i} className={`vt-col c${i}`}>{col.map((s) => <figure key={s}><img src={U(s, 500)} alt="" /></figure>)}</div>)}</div>
        <h2 className="vt-h c" data-up>Crafted with care<br />loved everywhere</h2>
        <p className="vt-sub c" data-up>See why people use Vitalo to feel better, live longer and train smarter.</p>
        <div className="vt-rev"><div className="vt-rev-row">{[0, 1].map((k) => <div key={k} aria-hidden={k === 1}>{Array.from({ length: 6 }, (_, i) => <article key={i}><h3>Sample review {i + 1}</h3><span>Reviewer name · date</span><p>&ldquo;Placeholder text. Replace with a real, attributed review before publishing.&rdquo;</p></article>)}</div>)}</div></div>
      </section>

      <section className="vt-ready">
        <h2 className="vt-h c" data-up>Ready when you are</h2>
        <p className="vt-sub c" data-up>Start with one step. One log at a time. Vitalo meets you where you are and helps you move forward with clarity.</p>
        <div className="c-wrap" data-up><StoreBtn /></div>
        <div className="vt-props">
          <span className="p1" /><span className="p2" /><Phone c="is-mini"><div className="vt-date">Today, March 12</div><div className="vt-rings"><Ring v={40} c="#ff9500" l="Strain" /><Ring v={84} c="#34c759" l="Recovery" /></div></Phone><span className="p3" /><span className="p4" />
        </div>
      </section>

      <footer className="vt-foot">
        <div className="vt-foot-l"><a href="#" className="vt-logo"><svg viewBox="0 0 20 16" aria-hidden><path d="M2 3h9l-3 5h10l-9 7 2-5H2z" /></svg>Vitalo</a><small>© 2026 Vitalo, a fictional app</small></div>
        <nav>{[["Company", ["About us", "Careers", "Blog"]], ["Product", ["Download app", "Knowledge base", "Release notes", "Roadmap"]], ["Support", ["FAQ", "Request a feature", "Report a bug", "Contact us"]], ["Legal", ["Terms of service", "Privacy policy", "Motion Library study"]]].map(([h, ls]) => <div key={h as string}><h2>{h as string}</h2>{(ls as string[]).map((l) => <a key={l} href="#">{l}</a>)}</div>)}</nav>
      </footer>
    </div>
  );
}
