"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const CARE: [string, string][] = [
  ["Talk therapy", "Weekly sessions with a licensed clinician, in person or online. (Sample service.)"],
  ["Couples sessions", "Structured sessions for two, focused on communication and repair. (Sample service.)"],
  ["Group programs", "Small, guided groups that meet on a set schedule. (Sample service.)"],
  ["Wellness support", "Sleep, stress and routine coaching alongside your care plan. (Sample service.)"],
];
const STEPS: [string, string][] = [
  ["Start with an informational call", "Ask general questions and find out which appointment to book. This call is not a clinical evaluation."],
  ["Complete an intake", "A clinician reviews your history, goals and anything relevant before recommending a plan."],
  ["Receive a personal recommendation", "If appropriate, we explain the proposed plan, alternatives and what follow-up looks like."],
  ["Begin care and check in", "Progress and any concerns are reviewed together throughout your care."],
];
const ARC = ["1604881991720-f91add269bed", "1573495804664-b1c0849525af", "1694628991930-9f55ff6f5920", "1771346893461-3e5491ddae34", "1604881991664-593b31b88488"];
const FAQ = ["How do I know which program is right for me?", "What services does Solenne provide?", "Do you offer online sessions?", "Is my first call a clinical evaluation?", "Do you work with insurance?", "Can I switch clinicians?", "What happens if I need to cancel?", "Do you offer evening appointments?"];
const Dot = () => <i className="sl-dot" />;
const Ic = ({ n }: { n: number }) => <svg viewBox="0 0 24 24" className="sl-ic" aria-hidden>{[<path key={0} d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3" />, <path key={1} d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z" />, <path key={2} d="M4 11l8-7 8 7v9H4zM10 20v-5h4v5" />, <path key={3} d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z" />][n % 4]}</svg>;

function Faq() {
  const [o, setO] = useState(0);
  return <ul className="sl-faq-l">{FAQ.map((q, i) => <li key={q} className={o === i ? "is-open" : ""}><button onClick={() => setO(o === i ? -1 : i)}>{q}<span>⌄</span></button><div><p>Sample answer. Replace with the clinic&rsquo;s own reviewed wording before launch.</p></div></li>)}</ul>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const DESK = matchMedia("(min-width: 900px)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) { lenis = new Lenis({ lerp: 0.1 }); lenis.on("scroll", ScrollTrigger.update); const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".sl-hero-img", { clipPath: "inset(0 0 100% 0 round 22px)", duration: 1.5, ease: "power4.inOut" });
      gsap.from(".sl-hero-img img", { scale: 1.3, duration: 2, ease: "power3.out" });
      gsap.from(".sl-hero-t > *", { y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.4 });
      // sun rises out of the section as it enters
      gsap.fromTo(".sl-sun", { yPercent: 70, scale: 0.7 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".sl-what", start: "top bottom", end: "center center", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".sl-up").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.from(".sl-care-c", { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".sl-care-g", start: "top 80%" } });
      gsap.fromTo(".sl-care-img img", { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".sl-care", start: "top bottom", end: "bottom top", scrub: true } });
      // steps stack; the one beneath shrinks a touch
      if (DESK) {
        const cards = gsap.utils.toArray<HTMLElement>(".sl-step");
        cards.forEach((c, i) => { if (i < cards.length - 1) gsap.to(c, { scale: 0.95, opacity: 0.6, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top 70%", end: "top 120px", scrub: true } }); });
      }
      // arc of tiles swings open around the headline
      gsap.utils.toArray<HTMLElement>(".sl-tile").forEach((t, i) => gsap.fromTo(t, { rotate: (i - 2) * 12, opacity: 0.2 }, { rotate: (i - 2) * 36, opacity: 1, ease: "none", scrollTrigger: { trigger: ".sl-arc", start: "top bottom", end: "center center", scrub: true } }));
      gsap.from(".sl-env figure", { y: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".sl-env", start: "top 70%" } });
      gsap.fromTo(".sl-learn-img", { rotate: -20, scale: 0.8 }, { rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".sl-learn", start: "top bottom", end: "center center", scrub: true } });
      gsap.fromTo(".sl-word", { yPercent: 30 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".sl-end", start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.fromTo(".sl-end-flower", { yPercent: 30, rotate: -8 }, { yPercent: 0, rotate: 0, ease: "none", scrollTrigger: { trigger: ".sl-end", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  return (
    <div className="sl" ref={root}>
      <header className="sl-head">
        <a href="#" className="sl-logo"><svg viewBox="0 0 24 24" aria-hidden>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="12" cy="6" rx="2.6" ry="5" transform={`rotate(${i * 45} 12 12)`} fill="none" stroke="currentColor" strokeWidth="1" />)}</svg>Solenne</a>
        <nav><a href="#">Therapy</a><a href="#">Wellness</a><a href="#">Programs</a><a href="#">Pricing ⌄</a><a href="#">Client Portal</a><a href="#">Blog</a></nav>
        <a href="#" className="sl-btn">Book a consultation</a>
      </header>

      <section className="sl-hero">
        <figure className="sl-hero-img"><img src={U("1779792844921-e74e095a4de2", 1100)} alt="" /></figure>
        <div className="sl-hero-t">
          <h1>Grow into the life you want with Solenne</h1>
          <p>In-person and online care for adults. Every recommendation begins with a conversation and a clinical intake. (Fictional clinic.)</p>
          <div className="sl-btns"><a href="#" className="sl-btn">Book a consultation</a><a href="#" className="sl-btn o">Explore care options</a></div>
        </div>
      </section>

      <section className="sl-what">
        <div className="sl-sun" />
        <p className="sl-k"><Dot />What is Solenne?</p>
        <h2 className="sl-up">Care delivered in a calm &amp; compassionate environment</h2>
        <a href="#" className="sl-btn o">Learn more</a>
      </section>

      <section className="sl-care">
        <div className="sl-care-t">
          <p className="sl-k"><Dot />Four clear paths to care</p>
          <h2 className="sl-up">Care designed around the individual</h2>
          <p className="sl-lede">A clinician reviews your history, goals and preferences before recommending a program.</p>
          <div className="sl-care-g">{CARE.map(([t, d], i) => <article key={t} className="sl-care-c"><Ic n={i} /><h4>{t}</h4><p>{d}</p></article>)}</div>
        </div>
        <figure className="sl-care-img"><img src={U("1542658003-978babd6de54", 900)} alt="" /></figure>
      </section>

      <section className="sl-path">
        <div className="sl-path-t"><p className="sl-k"><Dot />Getting started</p><h2 className="sl-up">A clear path from questions to care</h2><p>Every plan begins with a conversation and an individual intake. Here is what to expect.</p><a href="#" className="sl-btn">Book a consultation</a></div>
        <div className="sl-steps">{STEPS.map(([t, d], i) => <article key={t} className="sl-step"><Ic n={i} /><h4>{t}</h4><p>{d}</p></article>)}</div>
      </section>

      <section className="sl-arc">
        <div className="sl-ring">{ARC.map((img, i) => <figure key={img} className="sl-tile" style={{ ["--i" as string]: i }}><img src={U(img, 500)} alt="" /></figure>)}</div>
        <div className="sl-arc-t"><p className="sl-k"><Dot />The experience</p><h2>It&rsquo;s not just an appointment, it&rsquo;s a journey</h2><a href="#" className="sl-btn">Book a consultation</a></div>
      </section>

      <section className="sl-safe">
        <div><p className="sl-k"><Dot />Before you begin</p><h3 className="sl-up">Know what to expect</h3><p>Your clinician will talk through goals, alternatives and what care involves before you start.</p>
          <ul>{["Time commitment", "Session format", "Confidentiality and its limits", "Costs and cancellations", "Emergency support options", "How progress is reviewed", "Ending or pausing care", "Other questions"].map((x, i) => <li key={x}><Ic n={i} />{x}</li>)}</ul>
          <div className="sl-btns"><a href="#" className="sl-btn">Read client information</a><a href="#" className="sl-btn o">View FAQs</a></div></div>
        <figure className="sl-up"><img src={U("1758273241086-f3585ef8c2f8", 900)} alt="" /></figure>
      </section>

      <section className="sl-env">
        <p className="sl-k"><Dot />The Solenne approach</p>
        <h3 className="sl-up">Clinical care in a calm, respectful environment</h3>
        <div className="sl-env-g">{[["1758273240631-59d44c8f5b66", "Clinician-led"], ["1714976694810-85add1a29c96", "Individual"], ["1637245048732-adf1a547835e", "Private"], ["1758273240360-76b908e7582a", "Coordinated"]].map(([img, c]) => <figure key={img}><img src={U(img, 600)} alt="" /><figcaption>{c}</figcaption></figure>)}</div>
        <div className="sl-rev"><span>G</span><p><b>Respectful care matters</b><br />Review summary placeholder. Link to a real review source before launch.</p><a href="#" className="sl-btn">Read reviews</a></div>
      </section>

      <section className="sl-ins">
        <div><p className="sl-k"><Dot />Insurance and referrals</p><h3>Referral details placeholder</h3><div className="sl-btns"><a href="#" className="sl-btn">Book a consultation</a><a href="#" className="sl-btn o">Learn more</a></div></div>
        <span className="sl-ins-logo">Partner logo placeholder</span>
      </section>

      <section className="sl-learn">
        <h3 className="sl-up">Understanding how habits change</h3>
        <p>Learn how small, repeated practice shapes the way we think and feel. It&rsquo;s already within you, waiting to grow.</p>
        <a href="#" className="sl-btn o">Watch the explainer</a>
        <figure className="sl-learn-img"><img src={U("1694628991930-9f55ff6f5920", 1100)} alt="" /></figure>
      </section>

      <section className="sl-faq">
        <div className="sl-faq-h"><div><span className="sl-q">?</span><p className="sl-k"><Dot />Frequently asked questions</p><h3>Clear answers before you begin</h3></div><a href="#" className="sl-btn">View all FAQs</a></div>
        <Faq />
      </section>

      <section className="sl-cta">
        <div><p className="sl-k"><Dot />Start with a conversation</p><p className="sl-big">A free call can help you understand Solenne&rsquo;s programs. It is not a clinical evaluation and does not guarantee treatment.</p><div className="sl-btns"><a href="#" className="sl-btn">Book a consultation</a><a href="#" className="sl-btn o">Programs and pricing</a></div></div>
        <figure><img src={U("1732151282224-da130dcc4941", 600)} alt="" /></figure>
      </section>

      <footer className="sl-foot">
        <div className="sl-cols"><div><b>Quick links</b><a href="#">Home</a><a href="#">About</a><a href="#">Programs</a><a href="#">Pricing</a></div><div><b>Support</b><a href="#">Blog</a><a href="#">Contact</a></div><div><b>Care</b><a href="#">Therapy</a><a href="#">Wellness</a><a href="#">Groups</a></div><div><b>Location</b><p>1 Sample Street, Suite 100<br />Fictional City</p><b>Contact</b><p>000-000-0000</p></div></div>
        <div className="sl-end"><svg className="sl-end-flower" viewBox="0 0 300 440" aria-hidden><path d="M150 440C150 340 160 260 150 170" stroke="#3d5a2a" strokeWidth="5" fill="none" /><path d="M152 330c30-30 70-30 90-20-30 20-60 30-90 20z" fill="#4d6b34" />{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx="150" cy="70" rx="30" ry="70" fill={i % 2 ? "#e8521f" : "#ff7a1a"} transform={`rotate(${i * 36} 150 140)`} />)}<circle cx="150" cy="140" r="26" fill="#ffb21f" /><circle cx="150" cy="140" r="12" fill="#c2410c" /></svg><p className="sl-word">Solenne</p></div>
        <p className="sl-legal"><span>Clinical disclaimer placeholder. Add the clinic&rsquo;s reviewed legal and safety text here.</span><span>© 2026 Solenne, a fictional clinic · Motion Library study</span></p>
      </footer>
    </div>
  );
}
