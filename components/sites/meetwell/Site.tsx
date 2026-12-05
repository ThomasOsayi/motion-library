"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

const STEPS: [string, string][] = [["Stop chasing a time over email", "Four people, three time zones, eleven emails and still no slot."], ["Send one link with your free hours", "Your availability, synced with every calendar you use."], ["Let them pick the time", "They choose, it lands on everyone's calendar, reminders go out."]];
const INTEG = ["Calendar", "Video calls", "CRM", "Team chat", "Payments", "Site builder", "Voice agents", "Issue tracker", "Analytics", "Messaging"];
const DAYS = Array.from({ length: 35 }, (_, i) => i - 2);

function Clock() {
  const ref = useRef<SVGLineElement>(null);
  useEffect(() => { const RM = matchMedia("(prefers-reduced-motion: reduce)").matches; if (RM) return; const t = gsap.to(ref.current, { rotate: 360, transformOrigin: "20px 20px", duration: 6, ease: "none", repeat: -1 }); return () => { t.kill(); }; }, []);
  return <svg viewBox="0 0 40 40" className="mw-clock" aria-hidden><circle cx="20" cy="20" r="17" fill="#fff" stroke="#ddd" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1="20" y1="5" x2="20" y2="7" stroke="#bbb" transform={`rotate(${i * 30} 20 20)`} />)}<line x1="20" y1="20" x2="20" y2="11" stroke="#111" strokeWidth="2" strokeLinecap="round" /><line ref={ref} x1="20" y1="20" x2="27" y2="20" stroke="#111" strokeWidth="1.4" strokeLinecap="round" /></svg>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState(0);
  const [day, setDay] = useState(14);
  const [slot, setSlot] = useState(-1);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = RM ? 0 : window.setInterval(() => setSt((x) => (x + 1) % STEPS.length), 3200);
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".mw-hero h1 > span", { y: 40, opacity: 0, duration: 0.9, stagger: 0.07, ease: "power3.out", delay: 0.1 });
      gsap.from(".mw-chip", { scale: 0, duration: 0.7, stagger: 0.1, ease: "back.out(2)", delay: 0.5 });
      gsap.fromTo(".mw-app", { y: 120, rotateX: 18, scale: 0.92 }, { y: 0, rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".mw-app", start: "top bottom", end: "top 25%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".mw-up").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.from(".mw-bento > *", { y: 60, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".mw-bento", start: "top 80%" } });
      gsap.from(".mw-ring circle.v", { strokeDashoffset: 260, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: ".mw-ins", start: "top 70%" } });
      R.querySelectorAll<SVGPathElement>(".mw-hub path").forEach((p) => { const l = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: ".mw-hub", start: "top 75%" } }); });
      gsap.from(".mw-stack > *", { y: 80, rotate: (i) => [-6, 4, -3][i % 3], opacity: 0, duration: 1, stagger: 0.12, ease: "back.out(1.4)", scrollTrigger: { trigger: ".mw-ent", start: "top 70%" } });
      gsap.fromTo(".mw-giant", { backgroundPosition: "50% 0%" }, { backgroundPosition: "50% 100%", ease: "none", scrollTrigger: { trigger: ".mw-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    return () => { ctx.revert(); clearInterval(id); };
  }, []);

  return (
    <div className="mw" ref={root}>
      <header className="mw-head"><a href="#" className="mw-logo">Meetwell</a><nav>{["Products", "Use cases", "AI", "Features", "Resources"].map((n) => <a key={n} href="#">{n} ⌄</a>)}<a href="#">Enterprise</a><a href="#">Pricing</a></nav><div><span className="mw-avs"><img src={U("1573495804664-b1c0849525af", 80)} alt="" /><img src={U("1507537362848-9c7e70b7b5c1", 80)} alt="" /></span><a href="#">Talk to sales</a><a href="#">Sign in</a><a href="#" className="mw-dark">Get started</a></div></header>

      <section className="mw-hero">
        <p className="mw-new"><b>NEW</b> Meetwell launches v1 (sample)</p>
        <h1><span>Where</span> <span className="mw-chip ph"><img src={U("1758518731706-be5d5230e5a5", 200)} alt="" /></span> <span>people</span> <span className="mw-chip bk">Intro call <i>30m</i><br /><em>● 5:30 PM</em></span><br /><span>find</span> <span className="mw-chip ck"><Clock /><b>LAX</b></span> <span>the time to meet</span></h1>
        <p className="mw-sub">Making time for people every month. (Sample tagline.)</p>
        <div className="mw-cta"><a href="#" className="mw-dark lg">G&nbsp; Sign up with Google</a><a href="#" className="mw-light lg">▦&nbsp; Sign up with Microsoft</a></div>
        <small>Sign up with email. No credit card required.</small>
      </section>

      <section className="mw-appw">
        <div className="mw-app">
          <div className="mw-bar"><i /><i /><i /><span>meetwell.example/lena/intro</span></div>
          <div className="mw-book">
            <aside><img src={U("1573495804664-b1c0849525af", 120)} alt="" /><b>Lena Brandt</b><h3>Intro call</h3><p>◷ 30m</p><p>▣ Video call</p><p>⊕ Europe / Lisbon</p></aside>
            <div className="mw-cal"><h4>November 2026</h4><div className="mw-wk">{["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => <span key={d}>{d}</span>)}</div><div className="mw-days">{DAYS.map((d) => <button key={d} disabled={d < 1 || d > 30 || d % 7 === 0} className={day === d ? "is-on" : d > 6 && d < 28 && d % 3 ? "av" : ""} onClick={() => { setDay(d); setSlot(-1); }}>{d > 0 && d <= 30 ? d : ""}</button>)}</div></div>
            <div className="mw-slots"><h4>Nov {day}</h4>{["9:00am", "9:30am", "10:00am", "11:30am", "1:00pm", "2:30pm", "4:00pm"].map((t, i) => <button key={t} className={slot === i ? "is-on" : ""} onClick={() => setSlot(i)}>{slot === i ? <><span>{t}</span><b>Confirm</b></> : t}</button>)}</div>
          </div>
        </div>
      </section>

      <section className="mw-find">
        <div><h2 className="mw-up">Finding a time took a week of emails. Now it&rsquo;s one link.</h2><ul>{STEPS.map(([t, d], i) => <li key={t} className={st === i ? "is-on" : ""} onClick={() => setSt(i)}><b>{t}</b>{st === i && <p>{d}</p>}<i style={{ animationDuration: "3.2s" }} /></li>)}</ul></div>
        <figure><img src={U("1616587656977-ac36a5a430bc", 900)} alt="" /><div className="mw-inbox"><p><b>Inbox</b><span>4 unread</span></p>{["Sorry, that's 3am for me. Could we do afternoon?", "Does Thursday still work? 10am my time"].map((m, i) => <p key={m}><img src={U(["1507537362848-9c7e70b7b5c1", "1573495804664-b1c0849525af"][i], 60)} alt="" /><span>{m}</span></p>)}</div></figure>
      </section>

      <section className="mw-ins">
        <p className="mw-k mw-up">Charts from your bookings, next to the page you have open.</p>
        <div className="mw-dash mw-up">
          <aside>{["Home", "Links", "Bookings", "Availability", "Teams", "Apps", "Routing", "Workflows", "Insights"].map((n, i) => <span key={n} className={i === 8 ? "is-on" : ""}>{n}</span>)}</aside>
          <div><h4>Insights</h4><div className="mw-kpis">{[["Avg rating", "0.0"], ["No-show", "0"], ["Cancelled", "00"], ["CSAT", "00.0"]].map(([k, v]) => <p key={k}><small>{k}</small><b>{v}</b><em>sample</em></p>)}</div><div className="mw-ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#eee" strokeWidth="10" /><circle className="v" cx="50" cy="50" r="40" fill="none" stroke="#111" strokeWidth="10" strokeDasharray="260" strokeDashoffset="60" transform="rotate(-90 50 50)" /><text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="600">000</text></svg><span>Total events (sample)</span></div></div>
          <div className="mw-ai"><b>Bookings since September</b><p>Ask anything about this page…</p></div>
        </div>
      </section>

      <section className="mw-bento">
        <article><div className="mw-faces">{["1507537362848-9c7e70b7b5c1", "1573495804664-b1c0849525af", "1550504630-cc20eca3b23e"].map((f, i) => <span key={f}><img src={U(f, 100)} alt="" /><b>{["Felix", "Ida", "Pieter"][i]}</b><small>0 this week</small></span>)}</div><h4>Round robin</h4><p>Meetings spread across the team so no one gets all of them.</p></article>
        <article><div className="mw-flow"><span>Active on intro call</span><i /><span className="w">✉ Send SMS to attendee <em>✓ Sent</em></span></div><h4>Workflows</h4><p>Reminders and follow-ups go out on their own.</p></article>
        <article className="wide"><pre>{`import Meet from "@meetwell/embed-react";\n\n<Meet link="acme/intro"\n  config={{ layout: "month_view" }} />`}</pre><h4>Embeds and API</h4><p>Put booking on your own site, in your own design.</p></article>
        <article><div className="mw-room"><img src={U("1507537362848-9c7e70b7b5c1", 100)} alt="" /><b>Intro call with Reilly</b><small>Opens at 9:55am</small><span>Join</span></div><h4>Video rooms</h4><p>The room opens a few minutes before. No one wanders in early.</p></article>
      </section>

      <section className="mw-hub">
        <svg viewBox="0 0 1000 220" aria-hidden>{[[120, 40], [140, 120], [160, 190], [880, 40], [860, 120], [840, 190]].map(([x, y], i) => <path key={i} d={`M500 60C${(x + 500) / 2} 60 ${(x + 500) / 2} ${y} ${x} ${y}`} fill="none" stroke="#cfcfcf" strokeWidth="1.4" />)}{[[120, 40], [140, 120], [160, 190], [880, 40], [860, 120], [840, 190]].map(([x, y], i) => <rect key={`r${i}`} x={x - 14} y={y - 14} width="28" height="28" rx="7" fill="#fff" stroke="#ddd" />)}<rect x="440" y="30" width="120" height="60" rx="16" fill="#111" /><text x="500" y="68" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="600">Meetwell</text></svg>
        <div className="mw-int">{INTEG.map((n) => <p key={n}><span>◆</span><b>{n} (sample app)</b><small>Connects bookings with your {n.toLowerCase()} tool.</small></p>)}</div>
      </section>

      <section className="mw-trust"><h2 className="mw-up">Trusted by teams<br />that meet at scale.</h2><a href="#" className="mw-light">Read stories ›</a><div className="mw-story mw-up"><p><b>Customer logo placeholder</b> Sample customer story headline.</p><figure><img src={U("1542744173-8e7e53415bb0", 1600)} alt="" /></figure></div></section>

      <section className="mw-love"><h2 className="mw-up">See why our users love Meetwell.</h2><div className="mw-quotes">{Array.from({ length: 6 }, (_, i) => <blockquote key={i} className="mw-up">&ldquo;Sample user quote placeholder.&rdquo;<cite><img src={U(["1507537362848-9c7e70b7b5c1", "1573495804664-b1c0849525af", "1550504630-cc20eca3b23e"][i % 3], 60)} alt="" />User name<small>source</small></cite></blockquote>)}</div></section>

      <section className="mw-ent"><div><p className="mw-pill">Enterprise</p><h2 className="mw-up">Scheduling the whole company actually adopts.</h2><p>One organisation for every team, inside the company and out: the same links, rules and admin controls.</p><div className="mw-cta l"><a href="#" className="mw-dark">Talk to sales ›</a><a href="#">Learn more</a></div><ul>{["SSO and provisioning", "Audit log for admin changes", "Uptime commitment (sample)", "Pay only for active members"].map((x) => <li key={x}>✓ {x}</li>)}</ul></div>
        <div className="mw-stack">{[["1542744173-8e7e53415bb0", "Customer result placeholder"], ["1758691737543-09a1b2b715fa", "Customer result placeholder"], ["1630487656049-6db93a53a7e9", "Customer result placeholder"]].map(([img, t]) => <figure key={img}><img src={U(img, 500)} alt="" /><figcaption>{t}</figcaption></figure>)}</div></section>

      <section className="mw-end"><h2 className="mw-up">Scheduling for absolutely everyone.</h2><p>Free for individuals, no credit card. Connect a calendar, share a link, and let people book when it works for both of you. (Sample.)</p><a href="#" className="mw-dark xl">Get started for free</a><small>or talk to sales</small><div className="mw-rates">{["Rating placeholder", "Rating placeholder", "Rating placeholder"].map((r, i) => <span key={i}><b>0.0</b>★★★★★<small>{r}</small></span>)}</div></section>

      <footer className="mw-foot"><div className="mw-fc">{[["Product", ["Booking pages", "Routing", "Workflows", "Insights", "Embeds"]], ["Tools", ["World clock", "Time zone converter", "Meeting planner", "Date calculator"]], ["Company", ["About", "Careers", "Blog", "Contact"]]].map(([h, l]) => <div key={h as string}><b>{h as string}</b>{(l as string[]).map((x) => <a key={x} href="#">{x}</a>)}</div>)}<p>© 2026 Meetwell, a fictional product · Motion Library study</p></div><p className="mw-giant" style={{ backgroundImage: `url(${U("1542744173-8e7e53415bb0", 2000)})` }}>Meetwell</p></footer>
    </div>
  );
}
