"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const SERV = [
  ["Local Moves", "Your professional driver and team of movers have been hand-picked for their skill and care. No job is too big or too small: we create a custom plan that fits your move.", "home"],
  ["Long Distance Moves", "Moving across the state or the country, we can fit your needs, budget and timeline. We offer storage, truck moves and smaller container options.", "truck"],
  ["Hourly Labor", "Speed up a DIY move or home project by reserving a trusted team to load, unload or rearrange your things by the hour.", "clock"],
  ["Last-Minute Moves", "If you need to move quickly, we've got you. Our team handles quick turnarounds, even same-day, with the same care as any other job.", "cal"],
  ["Commercial Moves", "Managing an office relocation? Trust the team to plan it from start to finish so you're back to work as soon as possible.", "office"],
  ["Packing and Moving in one", "Professional packers and movers arrive on your schedule to get your things ready, without an in-home estimate.", "box"],
];
const WHY = [["Easy Booking", "Get a free estimate and schedule your move in minutes, online or over the phone with our support team."], ["Competitive Pricing", "Rates tailored to your move, priced against the market, and you're only charged for the time used."], ["No Hidden Fees", "Every line item is spelled out ahead of time. No surprise fuel, tool or stair charges."], ["Manage Your Move Online", "A customer dashboard lets you track and update every detail of your move from your phone."], ["Real Reviews", "Placeholder: connect your verified review sources here before launch."], ["Guidance Every Step", "A real person answers questions, makes suggestions and solves problems along the way."]];
const REGIONS = Array.from({ length: 30 }, (_, i) => `Region ${String.fromCharCode(65 + (i % 26))}${i >= 26 ? "2" : ""}`);

function Icon({ k }: { k: string }) {
  const p: Record<string, string> = {
    home: "M8 30l18-16 18 16M14 26v18h24V26 M22 44V34h8v10", truck: "M4 16h26v22H4z M30 24h10l6 8v6H30 M12 42a4 4 0 1 0 0.1 0 M38 42a4 4 0 1 0 0.1 0",
    clock: "M26 8a18 18 0 1 0 0.1 0 M26 16v11l7 5", cal: "M8 12h36v32H8z M8 20h36 M16 6v10 M36 6v10 M16 28h6 M28 28h6 M16 36h6",
    office: "M12 6h28v40H12z M18 14h4 M30 14h4 M18 22h4 M30 22h4 M18 30h4 M30 30h4 M22 46v-8h8v8", box: "M6 16l20-10 20 10v24L26 50 6 40z M6 16l20 10 20-10 M26 26v24",
  };
  return <svg viewBox="0 0 52 52" className="hw-ico" aria-hidden><path d={p[k] || p.box} fill="none" stroke="#233152" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="42" cy="42" r="6" fill="#16d3a9" /><path d="M39 42l2 2 4-4" stroke="#fff" strokeWidth="1.6" fill="none" /></svg>;
}
const Dots = ({ c = "" }: { c?: string }) => <svg className={`hw-dots ${c}`} viewBox="0 0 120 120" aria-hidden>{Array.from({ length: 64 }, (_, i) => <circle key={i} cx={8 + (i % 8) * 15} cy={8 + Math.floor(i / 8) * 15} r="2" />)}</svg>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ start: 10, end: "max", toggleClass: { targets: ".hw-head", className: "is-scrolled" } });
      if (RM) return;
      gsap.from(".hw-hero-t > *", { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", delay: 0.1 });
      gsap.from(".hw-hero-img", { clipPath: "inset(0 0 100% 0 round 0 0 80px 0)", duration: 1.3, ease: "power3.inOut", delay: 0.2 });
      gsap.to(".hw-spark", { rotate: 180, duration: 6, repeat: -1, ease: "none" });
      R.querySelectorAll<SVGPathElement>(".hw-ico path:first-child").forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = `${L}`; p.style.strokeDashoffset = `${L}`; });
      gsap.utils.toArray<HTMLElement>(".hw-grid, .hw-cards").forEach((g) => {
        ScrollTrigger.create({ trigger: g, start: "top 80%", once: true, onEnter: () => {
          gsap.to(g.querySelectorAll(".hw-ico path:first-child"), { strokeDashoffset: 0, duration: 1.2, stagger: 0.1, ease: "power2.inOut" });
          gsap.from(g.querySelectorAll(".hw-ico circle, .hw-ico path:last-child"), { scale: 0, transformOrigin: "42px 42px", duration: 0.5, stagger: 0.1, delay: 0.8, ease: "back.out(2)" });
          if (!g.classList.contains("hw-cards")) gsap.from(g.querySelectorAll("h4, p, a"), { y: 20, opacity: 0, duration: 0.6, stagger: 0.03, ease: "power2.out" });
        } });
      });
      gsap.utils.toArray<HTMLElement>(".hw-num b").forEach((el) => {
        const end = Number(el.dataset.n); const o = { v: 0 };
        gsap.to(o, { v: end, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" }, onUpdate: () => { el.textContent = end % 1 ? o.v.toFixed(1) : Math.round(o.v).toString(); } });
      });
      gsap.from(".hw-rev", { y: 50, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".hw-revs", start: "top 70%" } });
      gsap.from(".hw-card", { y: 60, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".hw-cards", start: "top 80%" } });
      gsap.utils.toArray<HTMLElement>(".hw-step").forEach((el, i) => {
        gsap.from(el.querySelector(".hw-phone"), { y: 100, rotate: i % 2 ? 6 : -6, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 75%" } });
        if (el.querySelector(".hw-bubble")) gsap.from(el.querySelectorAll(".hw-bubble"), { scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.2, delay: 0.4, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 75%" } });
        gsap.fromTo(el.querySelector(".hw-step-img img"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  const Btns = () => <div className="hw-btns"><a href="#" className="hw-btn">Book a move</a><a href="#" className="hw-btn is-o">000-000-0000</a></div>;

  return (
    <div className="hw" ref={root}>
      <header className="hw-head">
        <a href="#" className="hw-logo"><svg viewBox="0 0 30 20" aria-hidden><path d="M2 4h20q6 0 6 6t-6 6H8" fill="none" stroke="#16d3a9" strokeWidth="3.4" strokeLinecap="round" /><path d="M2 10h14" stroke="#16d3a9" strokeWidth="3.4" strokeLinecap="round" /></svg>Haulwell</a>
        <nav><a href="#">Services ⌄</a><a href="#">Locations</a><a href="#">About ⌄</a><a href="#">Partner with us</a><a href="#">000-000-0000</a></nav>
        <a href="#" className="hw-res">My reservation</a><a href="#" className="hw-btn sm">Book a move</a>
      </header>

      <section className="hw-hero">
        <div className="hw-hero-t">
          <p className="hw-k">Haulwell Moving</p>
          <h1>A better moving experience starts here.</h1>
          <p>A stress-free move day is just a few clicks away. We&rsquo;ve got you covered with easy online booking, flexible service options, friendly movers, fair pricing and real customer support.</p>
          <p className="hw-b">Get a free estimate today and book with $0 down.</p>
          <a href="#" className="hw-btn">See Pricing</a>
        </div>
        <div className="hw-hero-r"><Dots c="d1" /><span className="hw-spark s1">✕</span><span className="hw-spark s2">◦</span><figure className="hw-hero-img"><img src={U("1694715669993-ea0022b470f7", 1200)} alt="" /></figure></div>
      </section>

      <section className="hw-serv"><div className="hw-grid">{SERV.map(([t, d, k]) => <article key={t}><Icon k={k} /><h4>{t}</h4><p>{d}</p><a href="#">Learn More</a></article>)}</div></section>

      <section className="hw-about">
        <button className={`hw-video${play ? " is-play" : ""}`} onClick={() => setPlay(!play)} aria-label="Play video"><img src={U("1600725935160-f67ee4f6084a", 1000)} alt="" /><i>{play ? "❚❚" : "▶"}</i></button>
        <div><h2>About Haulwell</h2><p>By choosing Haulwell you&rsquo;re choosing a great moving day. All customers get transparent pricing, vetted moving partners, helpful support and an easy-to-access online dashboard.</p><a href="#" className="hw-btn">Book a move</a></div>
      </section>

      <section className="hw-free">
        <h2>Free yourself from the usual burdens of moving.</h2>
        <div className="hw-grid g3">{[["Friendly", "Enjoy custom-tailored moving help that meets your needs and thoughtful support every step of the way.", "home"], ["Professional", "Our pros move quickly but carefully from start to finish, because attitude matters as much as muscle.", "box"], ["Efficient", "Reserve your service without the need for an in-home estimate and manage it all from your dashboard.", "clock"]].map(([t, d, k]) => <article key={t}><Icon k={k} /><h4>{t}</h4><p>{d}</p></article>)}</div>
      </section>

      <section className="hw-stats">{[["300", "K+", "Moves completed"], ["20", "K+", "Customer reviews"], ["4.8", "★", "Average rating"]].map(([n, s, l]) => <div key={l} className="hw-num"><span><b data-n={n}>0</b>{s}</span><p>{l} <small>(sample figure)</small></p></div>)}</section>

      <section className="hw-revs">
        <i className="hw-q">&ldquo;</i>
        <p className="hw-big">Sample featured review. Replace with a real customer quote about their move.</p>
        <small>Customer name, city</small><span className="hw-stars">★★★★★</span>
        <div className="hw-rev-row">{[0, 1, 2].map((i) => <article key={i} className="hw-rev"><div><b>{"ABC"[i]}</b><span>Customer name<small>Date</small></span></div><span className="hw-stars">★★★★★</span><p>Placeholder review text. Real, verified reviews go here.</p></article>)}</div>
        <a href="#" className="hw-btn is-o w">See more reviews</a>
      </section>

      <section className="hw-mission">
        <h2>We&rsquo;re on a mission to modernize moving.</h2>
        <p className="hw-sub">Because you can have it all: excellent service, affordability, control and communication throughout the move.</p>
        <div className="hw-cards">{WHY.map(([t, d], i) => <article key={t} className="hw-card"><Icon k={["cal", "truck", "box", "office", "home", "clock"][i]} /><h4>{t}</h4><p>{d}</p></article>)}</div>
      </section>

      <section className="hw-how">
        <h2>You may be wondering how it works&hellip;</h2>
        {[["Coast through our convenient booking process.", "Tell us what you need, online or over the phone, and in under 15 minutes we can match you with the most qualified team for your move."], ["Receive ongoing guidance and support.", "From the moment you make your reservation you'll get practical tips and updates, including an introduction with pictures of your team."], ["Relax while your movers get the job done.", "Your lead pro gets in touch on the day to let you know the team is on the way, then scans your move code to start and finish the clock."]].map(([t, d], i) => (
          <div key={t} className={`hw-step${i % 2 ? " is-r" : ""}`}>
            <div className="hw-step-v">
              <Dots c="d2" />
              <figure className="hw-step-img"><img src={U(["1663625318264-695d2d04f11a", "1586781383963-8e66f88077ec", "1620455800201-7f00aeef12ed"][i], 800)} alt="" /></figure>
              <div className="hw-phone">{i === 0 && <><b>Your selections</b><div className="hw-li">Movers &amp; truck<span>$000</span></div><b>Need anything else?</b><div className="hw-li">Packing materials<em>Add</em></div><div className="hw-li">Packing services<em>Add</em></div><span className="hw-go">Continue →</span></>}{i === 1 && <><b>Thanks for booking!</b><p className="hw-bubble">Let me know if there&rsquo;s anything I can help with before the big day.</p><p className="hw-bubble me">Can I add packing to my service?</p></>}{i === 2 && <><b>Start your move</b><div className="hw-qr">{Array.from({ length: 49 }, (_, k) => <i key={k} className={(k * 13 + k % 3) % 4 ? "" : "on"} />)}</div><small>Scan to start and end</small></>}</div>
            </div>
            <div className="hw-step-t"><h3>{t}</h3><p>{d}</p><Btns /></div>
          </div>
        ))}
      </section>

      <section className="hw-loc">
        <div className="hw-tabs">{["Local Movers", "Long Distance Movers"].map((t, i) => <button key={t} className={tab === i ? "is-on" : ""} onClick={() => setTab(i)}>{t}</button>)}</div>
        <div className="hw-regions" key={tab}>{REGIONS.map((r) => <a key={r} href="#">{tab ? `${r} long distance` : r} <i>⌄</i></a>)}</div>
      </section>

      <section className="hw-your">
        <figure><img src={U("1748282291775-22810ba98512", 1000)} alt="" /></figure>
        <div><h2>Now it&rsquo;s your move.</h2><p>Every move is unique, which is why you have the ability to tailor your services to fit your needs. Not sure where to begin? Let us help you unpack your options.</p><Btns /></div>
      </section>

      <footer className="hw-foot">
        <div><h2>Book movers online near you.</h2><a href="#">Call 000-000-0000</a></div>
        <nav>{[["Services", ["Moving services", "Local moving", "Long distance", "Hourly labor", "Packing labor", "Commercial moving"]], ["Careers", ["Drive with us", "Work at HQ"]], ["About", ["About us", "Press", "Partnerships", "Our locations", "FAQ"]], ["Contact", ["Blog", "City guides", "Contact us"]]].map(([h, ls]) => <div key={h as string}><h3>{h as string}</h3>{(ls as string[]).map((l) => <a key={l} href="#">{l}</a>)}</div>)}</nav>
        <div className="hw-legal"><span>© 2026 Haulwell, a fictional brand</span><a href="#">Terms</a><a href="#">Privacy</a><span>Motion Library study</span></div>
      </footer>
    </div>
  );
}
