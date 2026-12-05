"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

const PLANS = [
  { h: "2-hour cleaning", d: "Ideal for a quick touch up", was: 50, now: 0 },
  { h: "3-hour cleaning", d: "Ideal for 1 bed/1 bath homes", was: 75, now: 0, best: true },
  { h: "4-hour cleaning", d: "Ideal for 2 bed/2 bath homes", was: 100, now: 19 },
  { h: "6-hour cleaning", d: "Ideal for larger homes", was: 150, now: 59 },
];
const HOURS = [["2 hours of cleaning", ["Kitchen", "1 Bath"]], ["3 hours of cleaning", ["Kitchen", "1 Bath", "1 Bed"]], ["4 hours of cleaning", ["Kitchen", "2 Baths", "2 Beds"]], ["6 hours of cleaning", ["Kitchen", "2+ Baths", "2+ Beds"]]] as const;
const WHY = [
  ["Book unlimited cleanings at a member rate", "Lock in member pricing for every visit, not just the first."],
  ["Get matched with checked, vetted cleaners", "Available 7 days a week across our service area."],
  ["Free cancellation & rescheduling", "Change plans up to 6 hours before a cleaning."],
  ["24/7 customer support", ""],
  ["Your cleaner keeps 100% of their rate", "Tips and rates go straight to the person doing the work."],
];
const INCL = [
  ["Cleaning supplies:", " including vacuum"], ["Bathroom:", " toilet, sink, shower, mirrors, folding and hanging towels"],
  ["Kitchen:", " dishes, microwave, appliance exteriors"], ["Every room:", " organising, dusting, vacuuming"],
  ["Bedroom:", " making bed, folding laundry"], ["Add-on services:", " wash and fold laundry, inside fridge and oven, inside cabinets, interior windows"],
  ["Premium services:", " wash and fold laundry, inside fridge and oven, inside cabinets, interior windows and walls"],
];
const FAQ = [
  ["Are there any hidden fees?", "No. The price you see at checkout is the price you pay. Add-ons are listed before you confirm."],
  ["Are the cleaners background-checked and trained?", "Every cleaner passes an identity and background check and a short training before their first booking."],
  ["Why are the prices so low? Are cleaners paid fairly?", "Members prepay a monthly plan, which keeps our costs down. Cleaners set their own rate and keep all of it."],
  ["How does the membership work?", "Your first month unlocks member pricing on every cleaning. Cancel online any time."],
  ["Can I keep the same cleaner each time?", "Yes. Favourite a cleaner and we'll offer them your future bookings first."],
  ["What areas do you serve?", "Enter your zip code above to check. We add new areas every month."],
  ["What if I'm not satisfied with my cleaning?", "Tell us within 24 hours and we'll send someone back to fix it at no cost."],
  ["What if my cleaner cancels or doesn't show up?", "We'll find a replacement or refund the visit in full."],
];
const REVIEWS = [["SR", "Sample R.", "Placeholder city"], ["SC", "Sample C.", "Placeholder city"], ["SM", "Sample M.", "Placeholder city"]];

const Check = () => <svg viewBox="0 0 16 16" className="sw-check" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Stars = () => <span className="sw-stars" aria-label="Rating placeholder">★★★★★</span>;
const Gift = () => (
  <svg viewBox="0 0 120 100" className="sw-gift" aria-hidden><g fill="none" stroke="#1b1a1a" strokeWidth="1.6" strokeLinejoin="round"><rect x="14" y="40" width="58" height="46" fill="#ffe36e" /><rect x="10" y="30" width="66" height="14" fill="#ffd23f" /><path d="M43 30v56M43 30c-8-14-26-12-20 0M43 30c8-14 26-12 20 0" /><rect x="74" y="54" width="36" height="32" fill="#ffe36e" transform="rotate(12 92 70)" /><path d="M92 50l-4 34" /></g></svg>
);
function Room() {
  return (
    <svg viewBox="0 0 420 300" className="sw-room" aria-hidden>
      <g fill="none" stroke="#5b5955" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="sw-draw" d="M130 50h70l-20 30h-30z M165 80v150 M150 230h30" />
        <path className="sw-draw" d="M110 230V170q0-14 14-14h170q14 0 14 14v60 M110 196h200 M150 196v-40 M210 196v-40 M270 196v-40 M120 230v12 M300 230v12" />
        <path className="sw-draw" d="M232 100h14v-30h6v30h6v-24h6v24h6v-30h6v30h6v-22h6v22h14 M232 100h76" />
        <path className="sw-draw" d="M340 160h40l-8 44h-24z M360 160c-10-20 0-34 4-40 4 12 12 22 6 40 M330 210h60 M360 210v40" />
        <path className="sw-draw" d="M60 250h320" />
      </g>
      <g className="sw-sparkles" fill="#fed346">{[[150, 140], [300, 120], [250, 210], [360, 110]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 8}l2 6 6 2-6 2-2 6-2-6-6-2 6-2z`} />)}</g>
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState(1);
  const [faq, setFaq] = useState(-1);
  const [left, setLeft] = useState(600);
  const [zip, setZip] = useState("");
  const [zipMsg, setZipMsg] = useState("");

  useEffect(() => { const id = setInterval(() => setLeft((s) => (s <= 0 ? 600 : s - 1)), 1000); return () => clearInterval(id); }, []);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".sw-hero-card", { y: 40, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2 });
      gsap.fromTo(".sw-hero-img img", { scale: 1.12 }, { scale: 1, duration: 1.8, ease: "power3.out" });
      gsap.from(".sw-plan", { x: 30, opacity: 0, duration: 0.7, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: ".sw-plans", start: "top 85%" } });
      gsap.from(".sw-rev", { y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".sw-revs", start: "top 80%" } });
      gsap.from(".sw-hrow", { x: -30, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".sw-hours", start: "top 80%" } });
      // the line drawing sketches itself, then the badge pops and sparkles appear
      R.querySelectorAll<SVGPathElement>(".sw-draw").forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = `${L}`; p.style.strokeDashoffset = `${L}`; });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".sw-how", start: "top 70%" } });
      tl.to(".sw-draw", { strokeDashoffset: 0, duration: 1.6, stagger: 0.15, ease: "power2.inOut" })
        .from(".sw-after", { scale: 0, rotate: -30, duration: 0.6, ease: "back.out(2)" }, 0.8)
        .from(".sw-sparkles path", { scale: 0, transformOrigin: "center", duration: 0.4, stagger: 0.1, ease: "back.out(3)" }, 1.4)
        .from(".sw-step", { y: 20, opacity: 0, duration: 0.5, stagger: 0.12 }, 1);
      gsap.to(".sw-sparkles path", { opacity: 0.3, duration: 0.8, yoyo: true, repeat: -1, stagger: 0.2, delay: 2.5 });
      gsap.from(".sw-faq li", { y: 20, opacity: 0, duration: 0.5, stagger: 0.05, scrollTrigger: { trigger: ".sw-faq", start: "top 80%" } });
    }, R);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  const check = (e: React.FormEvent) => { e.preventDefault(); setZipMsg(/^\d{5}$/.test(zip) ? "Sample result: we may serve this area. Booking is a demo." : "Enter a 5-digit zip code."); };
  const Zip = ({ id }: { id: string }) => (
    <form className="sw-zip" onSubmit={check}><label htmlFor={id} className={zip ? "is-up" : ""}>Zipcode</label><input id={id} value={zip} inputMode="numeric" maxLength={5} onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))} /><button>Go</button></form>
  );
  const P = PLANS[plan];

  return (
    <div className="sw" ref={root}>
      <div className="sw-promo"><span className="sw-snow">❄</span><div><b>Winter Cleaning Special</b><span>Get your first home cleaning free</span></div><span className="sw-snow">✦</span></div>
      <header className="sw-head">
        <a href="#" className="sw-logo"><i>✦</i>sparkway</a>
        <nav><a href="#">Become a cleaner</a><a href="#">Cleaning tips</a><a href="#">Help</a><a href="#" className="sw-sign">Sign in</a></nav>
        <button className="sw-burger" aria-label="Menu"><i /><i /><i /></button>
      </header>

      <section className="sw-hero">
        <div className="sw-hero-img"><img src={U("1758273238415-01ec03d9ef27", 2000)} alt="" /></div>
        <div className="sw-hero-card">
          <h2>Your first cleaning, free.</h2>
          <p>Get a free 3-hour cleaning from a top-rated professional cleaner with a membership.</p>
          <p>As a member, unlock unlimited cleanings at a reduced rate. Join our 6-month membership for $19 for your first month, $59/mo after.</p>
          <h3>See if we&rsquo;re near you:</h3>
          <Zip id="z1" />
          {zipMsg && <p className="sw-zipmsg">{zipMsg}</p>}
          <p className="sw-small">Already have a voucher? <a href="#">Redeem here</a></p>
        </div>
        <div className="sw-seen"><span>As seen in</span><i>Press logo</i><i>Press logo</i><i>Press logo</i></div>
      </section>

      <div className="sw-cols">
        <main className="sw-main">
          <article className="sw-feat"><img src={U("1774716925788-5c4fc543d688", 800)} alt="" /><div><Stars /><p>&ldquo;Sample featured review. Replace with a real customer quote.&rdquo;</p><small>Customer name, city</small></div></article>
          <section className="sw-revs">
            <div className="sw-revs-h"><h2>Verified Customer Reviews</h2><label>Sort by: <select><option>Location</option><option>Newest</option></select></label></div>
            <div className="sw-score"><b>4.8</b><Stars /><span>Rating placeholder</span></div>
            <div className="sw-note"><i>●</i><div><b>Reviews shown here are placeholders</b><span>Connect real, verified reviews before publishing.</span></div></div>
            {REVIEWS.map(([a, n, c], i) => <div key={n} className="sw-rev"><div className="sw-who"><span>{a}</span><div><b>{n}</b><small>{c}</small></div></div><Stars /><small className="sw-when">{["Recently", "This week", "This month"][i]}</small><p>Placeholder review text. A real customer&rsquo;s words go here once collected.</p></div>)}
            <a href="#" className="sw-ghost">View All Reviews</a>
          </section>
          <section className="sw-giftcard"><div><h2>Make it a gift</h2><p>More cheer, less chores!</p><ul><li><Check />Instant or scheduled delivery</li><li><Check />No price displayed</li><li><Check />Personalise voucher after purchase</li></ul></div><Gift /></section>
          <section className="sw-hours">
            <h2>How to choose the right number of hours</h2>
            <p className="sw-sub">Use the chart below to estimate how much time to book for your space.</p>
            {HOURS.map(([h, xs], i) => <div key={h} className={`sw-hrow${i % 2 === 0 ? " is-z" : ""}`}><b>{h}</b>{xs.map((x) => <span key={x}><Check />{x}</span>)}</div>)}
          </section>
          <section className="sw-how">
            <h2>How Sparkway Works</h2>
            <div className="sw-room-wrap"><Room /><span className="sw-after">After<br />Cleaning</span></div>
            <div className="sw-steps">{["Join our membership", "Schedule cleaning online", "Relax"].map((s, i) => <div key={s} className="sw-step"><span>{i + 1}</span><p>{s}</p></div>)}</div>
            <div className="sw-incl"><h2>What&rsquo;s Included?</h2><ul>{INCL.map(([b, t], i) => <li key={b}>{i === 5 ? <i className="sw-star">★</i> : <Check />}<p><b>{b}</b>{t}</p></li>)}</ul></div>
          </section>
          <section className="sw-faq">
            <h2>Sparkway FAQs</h2>
            <ul>{FAQ.map(([q, a], i) => <li key={q} className={faq === i ? "is-open" : ""}><button onClick={() => setFaq(faq === i ? -1 : i)}>{q}<i>+</i></button><div><p>{a}</p></div></li>)}</ul>
          </section>
          <section className="sw-area"><h2>Service Area</h2><p className="sw-sub">Find out if you are eligible for service by entering your zip code below.</p><Zip id="z2" /></section>
          <section className="sw-seen2"><h2>As seen in</h2><div>{Array.from({ length: 6 }, (_, i) => <i key={i}>Press logo</i>)}</div></section>
          <section className="sw-box">
            <h2>About Sparkway</h2><div className="sw-score sm"><Stars /><span>Rating placeholder</span></div>
            <p>Sparkway is a fictional home cleaning service built as a design study. Every cleaner passes a certification process before their first booking, and members book recurring visits online.</p>
            <p>Note: <b>What&rsquo;s not included?</b> Moving heavy items, outdoor work, carpet cleaning, mould removal, deep stain removal, cleaning of pet messes, blinds or areas outside normal reach.</p>
            <h3>Offer Terms</h3>
            <p>Sample terms. Online appointment required. Membership is charged at $19 for the first month and $59 a month after. Cancel any time online. Replace with real terms before launch.</p>
            <h2>Why Sparkway</h2>
            <ul className="sw-why2">{["Cleaners rated by members", "Affordable, upfront pricing", "Convenient online booking, cancel anytime", "Appointments available 7 days a week"].map((x) => <li key={x}><Check />{x}</li>)}</ul>
          </section>
        </main>

        <aside className="sw-side">
          <div className="sw-sticky">
            <div className="sw-offer"><div><b>Winter Cleaning Special</b><span>Get your first home cleaning free</span><p>Limited quantities. Lock in your savings now with membership.</p></div><span className="sw-snow">❄</span></div>
            <div className="sw-timer"><div><i>◷</i><span>Sample offer counter</span></div><div><i>⧗</i><span>Time left {String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}</span></div></div>
            <h2>Get a FREE 3-hour cleaning when you become a member</h2>
            <p className="sw-join">Join our membership for <b>$19 on your first month</b>, and then $59/mo after.</p>
            <a href="#" className="sw-giftrow"><i>🎁</i><div><b>Make it a gift</b><span>Give a one-time cleaning to a loved one!</span></div><em>›</em></a>
            <div className="sw-plans" role="radiogroup">
              {PLANS.map((p, i) => (
                <button key={p.h} role="radio" aria-checked={plan === i} className={`sw-plan${plan === i ? " is-on" : ""}`} onClick={() => setPlan(i)}>
                  {p.best && <span className="sw-best">Best deal</span>}
                  <i className="sw-radio" />
                  <span className="sw-pt"><b>{p.h}</b><small>{p.d}</small></span>
                  <span className="sw-pp"><s>${p.was}</s><b>{p.now ? `$${p.now}` : "Free"}</b><small>{Math.round((1 - p.now / p.was) * 100)}% OFF</small></span>
                </button>
              ))}
            </div>
            <a href="#" className="sw-cta">Get your free cleaning <small>{P.h}</small></a>
            <h3>Why members love Sparkway</h3>
            <ul className="sw-why">{WHY.map(([t, d], i) => <li key={t}><i>{["◎", "◇", "▢", "◌", "♡"][i]}</i><p>{t}{d && <span>{d}</span>}</p></li>)}</ul>
            <div className="sw-cancel"><i>⛉</i><p><b>Cancel your membership anytime</b>You can cancel online. Sample policy text, replace before launch.</p></div>
          </div>
        </aside>
      </div>

      <footer className="sw-foot">
        <div className="sw-foot-l"><a href="#" className="sw-logo"><i>✦</i>sparkway</a>{["Help center", "Redeem voucher", "Contact us", "Become a cleaner"].map((l) => <a key={l} href="#">{l}</a>)}<span className="sw-soc">◎ ▶ ♪ ✉</span><a href="#" className="sw-sign">Sign in</a></div>
        <nav>
          <div><h3>Top states</h3>{["State one", "State two", "State three", "State four", "State five"].map((l) => <a key={l} href="#">{l}</a>)}<a href="#" className="sw-all">Browse all locations →</a></div>
          <div><h3>Top cities</h3>{["City one", "City two", "City three", "City four", "City five"].map((l) => <a key={l} href="#">{l}</a>)}<a href="#" className="sw-all">Browse all locations →</a></div>
          <div><h3>Resources</h3>{["Cleaning tips", "Reviews", "Press", "Careers"].map((l) => <a key={l} href="#">{l}</a>)}</div>
        </nav>
        <div className="sw-legal"><span>© 2026 Sparkway, a fictional brand</span><a href="#">Terms</a><a href="#">Privacy</a><span>Motion Library study</span></div>
      </footer>
      <div className="sw-mbar"><a href="#" className="sw-cta">Get your free cleaning</a><small>Appointments available 7 days a week</small></div>
    </div>
  );
}
