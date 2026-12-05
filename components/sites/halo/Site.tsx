"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const CHIPS = ["laser hair removal", "skin tightening", "microneedling", "resurfacing", "facials", "chemical peels"];
const SERV: [string, string, string][] = [
  ["Laser Hair Removal", "Permanently reduce unwanted body hair and reveal smooth skin.", "1761718209852-54ca4210183e"],
  ["Face & Body", "Tighten, contour and resurface your skin with our device treatments.", "1570172619644-dfd03ed5d881"],
  ["Injectables", "Soften lines and restore volume with our licensed injectors.", "1713085085470-fba013d67e65"],
];
const VALUES: [string, string][] = [
  ["Premium technology", "Every device we use is chosen carefully and serviced on schedule."],
  ["Accessible prices", "We believe confidence-boosting treatments should be within reach. Our prices stay fair without compromising quality."],
  ["Exceptional service", "Your wellbeing is a priority. We look after you every step of the way, from booking to aftercare."],
  ["Easy payment", "Pay per visit or join the membership: your monthly fee rolls into a balance you can spend on any treatment."],
  ["Flexible scheduling", "Late-night and weekend appointments to fit around a busy week."],
];
const TEAM = ["1781888683081-3ac4b43f21db", "1781888684719-6e1302ad68cf", "1781888678827-401a5a11516a", "1728727217834-b190862837a3", "1728727242233-0924178c1fb1", "1781888679143-01d758aedbe6"];
const POL = ["Arrival time", "Late arrival", "Appointment cancellation", "Payment"];
const FAQ = ["Where is Halo Skin Studio located?", "How do I book an appointment?", "Do you accept walk-ins?", "Is there parking nearby?", "What services and treatments do you offer?", "I don't know which treatment is best for me, can you offer advice?", "Is it possible to see before and after pictures for each treatment?", "How do you ensure client safety during treatments?", "How much do treatments cost?", "Do you offer financing or payment plans?", "Do you have any offers or special deals?", "Do you sell gift cards?", "If I purchased a package, can I freeze it?", "Can I return skincare products?", "Can you ship skincare products to me?", "What should I do before my first laser session?"];

const Arr = () => <svg className="hl-arr" viewBox="0 0 40 24" aria-hidden><path d="M0 12h37M27 2l10 10-10 10" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
const Chev = () => <svg className="hl-chev" viewBox="0 0 16 10" aria-hidden><path d="M1 1l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;
const Leaf = ({ c }: { c: string }) => <svg className={`hl-leaf ${c}`} viewBox="0 0 400 400" aria-hidden><g fill="currentColor">{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx="200" cy="120" rx="30" ry="105" transform={`rotate(${i * 40} 200 200)`} />)}<rect x="196" y="200" width="8" height="200" /></g></svg>;
const Star = () => <svg viewBox="0 0 20 20" aria-hidden><path d="M10 0c.6 5.6 4.4 9.4 10 10-5.6.6-9.4 4.4-10 10-.6-5.6-4.4-9.4-10-10C5.6 9.4 9.4 5.6 10 0z" fill="currentColor" /></svg>;

function Acc({ items, n0 = 1, light = false }: { items: string[]; n0?: number; light?: boolean }) {
  const [o, setO] = useState(-1);
  return (
    <ul className={`hl-acc${light ? " is-l" : ""}`}>
      {items.map((q, i) => (
        <li key={q} className={o === i ? "is-open" : ""}>
          <button onClick={() => setO(o === i ? -1 : i)}><small>{String(i + n0).padStart(2, "0")}</small><span>{q}</span><Chev /></button>
          <div><p>Sample answer. Replace with the studio&rsquo;s real policy or answer before launch.</p></div>
        </li>
      ))}
    </ul>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [sv, setSv] = useState(0);
  const [blog, setBlog] = useState(0);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".hl-hero h1 span, .hl-hero .hl-sub span", { yPercent: 100, duration: 1.1, stagger: 0.08, ease: "power4.out", delay: 0.15 });
      gsap.from(".hl-chips a, .hl-hero .hl-book", { opacity: 0, y: 12, duration: 0.6, stagger: 0.04, delay: 0.6 });
      gsap.from(".hl-hero-img", { clipPath: "inset(100% 0 0 0 round 24px)", duration: 1.4, ease: "power4.inOut" });
      gsap.from(".hl-stats > div", { y: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.5 });
      gsap.utils.toArray<HTMLElement>(".hl-leaf").forEach((l) => gsap.to(l, { rotate: 8, x: 20, duration: 6, yoyo: true, repeat: -1, ease: "sine.inOut" }));
      gsap.utils.toArray<HTMLElement>(".hl-up").forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.utils.toArray<HTMLElement>(".hl-tilt").forEach((el) => gsap.fromTo(el, { rotate: -14 }, { rotate: -6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.from(".hl-vals li", { x: -40, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".hl-vals", start: "top 75%" } });
      // before & after: the word splits and images float in from the corners
      gsap.fromTo(".hl-ba-w1", { x: 0 }, { x: () => (innerWidth < 900 ? -20 : -120), ease: "none", scrollTrigger: { trigger: ".hl-ba", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".hl-ba-w2", { x: 0 }, { x: () => (innerWidth < 900 ? 20 : 120), ease: "none", scrollTrigger: { trigger: ".hl-ba", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".hl-ba figure").forEach((f, i) => gsap.fromTo(f, { y: 120 + i * 40 }, { y: -60, ease: "none", scrollTrigger: { trigger: ".hl-ba", start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.from(".hl-offers h2", { letterSpacing: "0.3em", opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".hl-offers", start: "top 70%" } });
      gsap.from(".hl-offer", { y: 80, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".hl-offers-g", start: "top 85%" } });
      gsap.from(".hl-team-c, .hl-clin article, .hl-rev article", { y: 50, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: ".hl-team", start: "top 70%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const L = ({ t }: { t: string }) => <>{t.split("|").map((x, i) => <span key={i} className="hl-ln"><span>{x}</span></span>)}</>;

  return (
    <div className="hl" ref={root}>
      <header className="hl-head">
        <a href="#" className="hl-logo">HALO</a>
        <nav><a href="#">our services <Chev /></a><a href="#">locations <Chev /></a><a href="#">prices</a><a href="#">blog</a><a href="#">memberships</a></nav>
        <a href="#" className="hl-book sm">book now <Arr /></a>
      </header>

      <section className="hl-hero">
        <div className="hl-hero-t">
          <h1><L t="Meet your|best skin" /></h1>
          <p className="hl-sub"><L t="Calm, clinical and|completely you" /></p>
          <a href="#" className="hl-book">book now <Arr /></a>
          <div className="hl-chips">{CHIPS.map((c) => <a key={c} href="#">{c}</a>)}</div>
        </div>
        <figure className="hl-hero-img"><img src={U("1728727267814-792db55ce678", 1400)} alt="" /></figure>
        <div className="hl-stats">{["Reviews stat placeholder", "Clients stat placeholder", "Device note placeholder", "Team credential placeholder"].map((s, i) => <div key={s}><span className="hl-ic">{["G", "◎", "✓", "◆"][i]}</span><p>{s}</p></div>)}</div>
      </section>

      <section className="hl-quotes"><div className="hl-qtrack">{[0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5].map((n, i) => <article key={i}><span className="hl-stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} />)}</span><p>Sample review text. Replace with a real client review and link to its source.</p><b>Client name</b></article>)}</div></section>

      <section className="hl-serv">
        <Leaf c="l1" />
        <div className="hl-serv-img hl-tilt">{SERV.map(([, , img], i) => <img key={img} src={U(img, 900)} alt="" className={i === sv ? "is-on" : ""} />)}</div>
        <ul>{SERV.map(([t, d], i) => <li key={t} onMouseEnter={() => setSv(i)} className={i === sv ? "is-on" : ""}><a href="#"><h2>{t} <Arr /></h2><p>{d}</p></a></li>)}</ul>
      </section>

      <section className="hl-vals green">
        <ul>{VALUES.map(([t, d], i) => <li key={t}><small>{String(i + 1).padStart(2, "0")}</small><h3>{t}</h3><p>{d}</p></li>)}</ul>
        <figure className="hl-up"><img src={U("1702312686957-572286d28e11", 800)} alt="" /></figure>
      </section>

      <section className="hl-ba">
        <h2><span className="hl-ba-w1">Before</span><br /><span className="hl-ba-w2">&amp; after</span></h2>
        <figure className="f1"><img src={U("1695990190064-e8ca2ca16af6", 600)} alt="" /><figcaption>Sample image, not a client result</figcaption></figure>
        <figure className="f2"><img src={U("1655026392641-bf283a5f12d4", 500)} alt="" /><figcaption>Sample image, not a client result</figcaption></figure>
        <figure className="f3"><img src={U("1670201203208-055d6d79db4a", 600)} alt="" /><figcaption>Sample image, not a client result</figcaption></figure>
      </section>

      <section className="hl-team">
        <h2 className="hl-up">Our team</h2>
        <p className="hl-lede hl-up">Our team is made up of licensed professionals. Credentials, training and safety protocols listed here are placeholders until the studio supplies them.</p>
        <div className="hl-team-g">{TEAM.map((img, i) => <article key={img} className="hl-team-c"><figure><img src={U(img, 600)} alt="" /></figure><h4>Team member {i + 1}</h4><small>Role placeholder</small></article>)}</div>
      </section>

      <section className="hl-clin">
        <h2 className="hl-up">Our clinics</h2>
        <p className="hl-lede">Every treatment is available at all three clinics, by appointment, on one number: <a href="#">(000) 000-0000</a></p>
        <div className="hl-clin-g">{[["Clinic one", "1687293233752-ec42de2050db"], ["Clinic two", "1740350631565-6a5081a2f841"], ["Clinic three", "1706795033728-9232ef548a16"]].map(([n, img]) => <article key={n}><figure><img src={U(img, 900)} alt="" /></figure><h3>{n}</h3><p>1 Sample Street, Suite 1<br />Mon to Fri 10am to 8pm, Sat 9am to 5pm (sample)</p><a href="#">Laser hair removal at {n} →</a></article>)}</div>
      </section>

      <section className="hl-rev">
        <Leaf c="l2" />
        <h2 className="hl-up">What our clients<br />say about us</h2>
        <div className="hl-rev-g">{[0, 1, 2, 3].map((n) => <article key={n}><span className="hl-stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} />)}</span><p>Sample review. Replace with a verified client review, quoted with permission.</p><a href="#">Client name</a></article>)}</div>
      </section>

      <section className="hl-offers green">
        <h2>Special offers</h2>
        <div className="hl-offers-g">{[["Your first microneedling session", "$000", "Sample offer terms."], ["Weekday offer at clinic two", "00% off", "Sample offer terms."], ["Students: every treatment", "00% off", "Sample offer terms."]].map(([t, p, d], i) => <article key={t} className="hl-offer"><small>offer {i + 1}</small><h4>{t}</h4><b>{p}</b><p>{d}</p></article>)}</div>
      </section>

      <section className="hl-pol green">
        <Leaf c="l3" />
        <figure className="hl-tilt"><img src={U("1648203276014-20f97ba1f817", 900)} alt="" /></figure>
        <div><h2>Our spa policies</h2><Acc items={POL} light /></div>
      </section>

      <section className="hl-faq">
        <div><h2 className="hl-up">FAQ</h2><Acc items={FAQ} /></div>
        <figure><img src={U("1702312686889-a3071b4ff85c", 800)} alt="" /></figure>
      </section>

      <section className="hl-blog">
        <h2>Blog</h2>
        <div className="hl-blog-v"><div className="hl-blog-t" style={{ transform: `translateX(${-blog * 50}%)` }}>{["1761718210055-e83ca7e2c9ad", "1761718209852-54ca4210183e", "1552693673-1bf958298935", "1647004692483-c5d942fe1137"].map((img, i) => <a key={img} href="#" className="hl-post"><figure><img src={U(img, 900)} alt="" /></figure><h4>Sample article title {i + 1}</h4><p><span>00.00.2026</span><span>0 min read</span></p></a>)}</div></div>
        <div className="hl-blog-c"><a href="#">blog page →</a><span><button onClick={() => setBlog(Math.max(0, blog - 1))} aria-label="Previous"><Arr /></button><button onClick={() => setBlog(Math.min(2, blog + 1))} aria-label="Next"><Arr /></button></span></div>
      </section>

      <footer className="hl-foot">
        <Leaf c="l4" />
        <div className="hl-contacts">
          <h2>Contacts</h2>
          <div className="hl-cg"><p><small>Phone:</small>(000) 000-0000</p><p><small>Mail:</small>hello@halo.example</p><p><small>Address one:</small>1 Sample Street</p><p><small>Address two:</small>2 Sample Avenue</p></div>
          <div className="hl-map" aria-label="Map placeholder"><svg viewBox="0 0 300 200"><path d="M0 60C80 40 120 100 300 70M40 0l60 200M180 0c-20 80 30 120 10 200M0 150h300" fill="none" stroke="#9aa39a" strokeWidth="2" />{[[95, 90], [190, 60], [150, 140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#62685e" />)}</svg><span>Map placeholder</span></div>
        </div>
        <div className="hl-consult">
          <div><h2>Schedule a free<br />consult</h2><p>Meet with our expert to discuss your skin goals and get a personalized treatment plan.</p></div>
          <form onSubmit={(e) => e.preventDefault()}><label>Your Name<input /></label><label>Email<input type="email" /></label><label>Phone<input /></label><button>submit</button><small>Consent and messaging terms placeholder. Add the studio&rsquo;s real text consent wording before launch.</small></form>
        </div>
        <p className="hl-legal"><span>© 2026 Halo, a fictional studio</span><a href="#">cookie policy</a><a href="#">terms</a><a href="#">privacy policy</a><span>Motion Library study</span></p>
      </footer>
    </div>
  );
}
