"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { wheelSlides } from "@/lib/patterns/wheel-slides";
import { tileExpand } from "@/lib/patterns/tile-expand";
import { U, SLIDES, DETAILS, type Detail } from "./content";

function Logo() {
  return <span className="pd-logo" aria-label="Paddock 41"><b>P</b><b>41</b></span>;
}
function Weather({ small = false }) {
  return (
    <div className={`pd-wx${small ? " pd-wx--s" : ""}`}>
      <small>Greater Calgary, AB</small>
      <div><b>Clear</b><span>-4°C <i>☾</i></span></div>
    </div>
  );
}
function Tile({ k, cls, onOpen, children }: { k: string; cls: string; onOpen: (k: string) => (e: React.MouseEvent<HTMLElement>) => void; children: React.ReactNode }) {
  return <button className={`pd-tile ${cls}`} onClick={onOpen(k)}>{children}</button>;
}
const Badge = ({ c }: { c: string }) => <i className="pd-badge" aria-hidden="true">{c}</i>;

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [dash, setDash] = useState(false);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [idx, setIdx] = useState(0);
  const api = useRef<{ open: (k: string, el: HTMLElement) => void; close: () => void } | null>(null);
  const slidesRef = useRef<ReturnType<typeof wheelSlides> | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stage = R.querySelector<HTMLElement>(".pd-stage")!;
    const s = wheelSlides(stage, { slides: ".pd-slide", interval: 6, bar: R.querySelector<HTMLElement>(".pd-timer__bar"), target: window, onChange: (i) => setIdx(i) });
    slidesRef.current = s;

    const panel = R.querySelector<HTMLElement>(".pd-panel")!;
    const tx = tileExpand(panel, {
      target: () => innerWidth < 820
        ? { left: 10, top: 64, width: innerWidth - 20, height: innerHeight - 140 }
        : { left: 24, top: 24, width: innerWidth - 48, height: innerHeight - 110 },
      radius: [14, 16],
    });
    api.current = {
      open: (k, el) => { setDetail(DETAILS[k]); requestAnimationFrame(() => { panel.scrollTop = 0; tx.open(el); }); },
      close: () => { tx.close().then(() => setDetail(null)); },
    };

    if (!RM) {
      gsap.from(".pd-home__c > *", { y: 30, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: "power3.out", delay: 0.3 });
      gsap.from(".pd-top > *, .pd-explore, .pd-login, .pd-timer", { autoAlpha: 0, duration: 1, delay: 0.8, stagger: 0.05 });
    }
    return () => { s.kill(); tx.kill(); };
  }, []);

  // dashboard open/close: tiles stagger in, the slideshow pauses
  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = slidesRef.current;
    if (dash) {
      s?.pause();
      if (!RM) gsap.fromTo(R.querySelectorAll(".pd-tile"), { y: 40, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.9, stagger: { each: 0.045, from: "start" }, ease: "expo.out", delay: 0.12 });
    } else { s?.play(); }
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { if (detail) api.current?.close(); else setDash(false); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [dash, detail]);

  const open = (k: string) => (e: React.MouseEvent<HTMLElement>) => api.current?.open(k, e.currentTarget);

  return (
    <div className={`paddock${dash ? " is-dash" : ""}`} ref={root}>
      <div className="pd-stage" aria-hidden="true">
        {SLIDES.map((id, i) => <img key={id} className="pd-slide" src={U(id, 2400)} alt="" fetchPriority={i === 0 ? "high" : undefined} />)}
        <div className="pd-shade" />
      </div>

      <header className="pd-top">
        <a href="#" onClick={(e) => { e.preventDefault(); setDash(false); }}><Logo /></a>
        <Weather />
      </header>

      <section className="pd-home" aria-hidden={dash}>
        <div className="pd-home__c">
          <p className="pd-kicker">Paddock 41 Car &amp; Social Club</p>
          <h1>Built for people who love the drive</h1>
          <p>Secure storage, on-demand car care and members-only amenities. Paddock 41 is where your car lives, and where the people who love driving meet.</p>
        </div>
        <div className="pd-timer"><span>0{idx + 1} / 0{SLIDES.length}</span><i className="pd-timer__track"><i className="pd-timer__bar" /></i></div>
      </section>

      <div className="pd-dash" aria-hidden={!dash}>
        <div className="pd-grid">
          <Tile onOpen={open} k="about" cls="pd-t-about"><img src={U(DETAILS.about.img, 1200)} alt="" /><Badge c="◆" /><span className="pd-t__txt"><h2>What is Paddock 41?</h2><p>The members&apos; club where storage, car care, simulators and a lounge come together for people who love cars.</p><em>↗</em></span></Tile>
          <a className="pd-tile pd-t-ig" href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
          <a className="pd-tile pd-t-fb" href="#" onClick={(e) => e.preventDefault()} aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.2V10H7v4h3v7h4v-7h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" fill="currentColor" /></svg></a>
          <div className="pd-tile pd-t-wx"><Weather small /></div>
          <Tile onOpen={open} k="car" cls="pd-t-car"><span className="pd-t__top"><small>Car of the month</small><b>Teal coupe, manual</b></span><img src={U(DETAILS.car.img, 900)} alt="" /><em className="pd-star">★</em></Tile>
          <Tile onOpen={open} k="social" cls="pd-t-social"><img src={U(DETAILS.social.img, 900)} alt="" /><Badge c="☰" /><span className="pd-t__txt"><h2>Social<br />Amenities</h2><em>↗</em></span></Tile>
          <Tile onOpen={open} k="vehicle" cls="pd-t-vehicle"><img src={U(DETAILS.vehicle.img, 900)} alt="" /><Badge c="⚙" /><span className="pd-t__txt"><h2>Vehicle<br />Amenities</h2><em>↗</em></span></Tile>
          <Tile onOpen={open} k="member" cls="pd-t-sm pd-sm1"><Badge c="＋" /><span>Become a<br />Member</span><em>↗</em></Tile>
          <Tile onOpen={open} k="events" cls="pd-t-sm pd-sm2"><Badge c="◷" /><span>Upcoming<br />Events</span><em>↗</em></Tile>
          <Tile onOpen={open} k="rent" cls="pd-t-sm pd-sm3"><Badge c="⌂" /><span>Rent the<br />Space</span><em>↗</em></Tile>
        </div>
      </div>

      <button className="pd-explore" onClick={() => (detail ? api.current?.close() : setDash((d) => !d))}>
        <span>{detail ? "Back to dashboard" : dash ? "Close" : "Explore"}</span><i>{detail ? "←" : dash ? "×" : "▦"}</i>
      </button>
      <a href="#" className="pd-login" onClick={(e) => e.preventDefault()}>Member login</a>

      <article className="pd-panel" aria-hidden={!detail} role="dialog" aria-label={detail?.title}>
        {detail && (
          <>
            <div className="pd-panel__hero">
              <img src={U(detail.img, 2000)} alt="" />
              <div data-tx-fade className="pd-panel__intro"><h2>{detail.title}</h2><p>{detail.lead}</p></div>
              <Badge c={detail.icon} />
            </div>
            <div className="pd-panel__body">
              <div data-tx-fade><Badge c={detail.icon} /><h3>{detail.h}</h3></div>
              <div data-tx-fade className="pd-panel__gal">{detail.gallery.map((g) => <img key={g} src={U(g, 900)} alt="" loading="lazy" />)}</div>
              <ul data-tx-fade className="pd-panel__pts">{detail.points.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
              <p data-tx-fade className="pd-panel__fine">Paddock 41 is a fictional club built for the Motion Library. Photos: Unsplash.</p>
            </div>
          </>
        )}
      </article>
    </div>
  );
}
