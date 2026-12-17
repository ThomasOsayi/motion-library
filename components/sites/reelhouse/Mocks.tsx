"use client";

/* UI mock-ups drawn in HTML/CSS for the Reelhouse replica: a CSS 3D laptop showing a sample cinema
   website, two admin dashboard cards and an iPad box office. Every name, time and price is sample data. */

import type { CSSProperties } from "react";
import { ADMIN, IMG, SPOTLIGHT } from "./content";

const S = SPOTLIGHT.site;

export function SiteScreen() {
  return (
    <div className="rh-ws">
      <div className="rh-ws__nav" data-lap-tile>
        <span className="rh-ws__addr">{S.address}</span>
        <span className="rh-ws__logo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor" /></svg>
          {S.venue}
        </span>
        <span className="rh-ws__icons"><i /><i /><i /><i /></span>
        <div className="rh-ws__menu">
          {S.nav.map((n, i) => (
            <span key={n} className={i === 0 ? "is-on" : ""}>{n}</span>
          ))}
        </div>
        <div className="rh-ws__days">
          {S.days.map((d, i) => (
            <span key={d} className={i === 0 ? "is-on" : ""}>{d}</span>
          ))}
        </div>
      </div>
      <div className="rh-ws__grid">
        {S.films.map((f, i) => (
          <div className="rh-ws__tile" key={f.title} data-lap-tile>
            <img src={[IMG.tile1, IMG.tile2, IMG.tile3, IMG.tile4][i]} alt="" loading="lazy" />
            <span className="rh-ws__title">{f.title}</span>
            <span className="rh-ws__tag">{f.tag}</span>
            <span className="rh-ws__times">
              {f.times.map((t) => (
                <b key={t}>{t}</b>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Laptop() {
  return (
    <div className="rh-lap" data-lap>
      <div className="rh-lap__rig" data-lap-rig>
        <div className="rh-lap__base" data-lap-base>
          <div className="rh-lap__keys" />
          <div className="rh-lap__pad" />
        </div>
        <div className="rh-lap__lip" />
        <div className="rh-lap__lid" data-lap-lid>
          <div className="rh-lap__face">
            <div className="rh-lap__cam" />
            <div className="rh-lap__screen">
              <SiteScreen />
            </div>
          </div>
          <div className="rh-lap__back" />
        </div>
      </div>
    </div>
  );
}

/** Flat laptop for phones and tablets (the reference swaps its 3D model for a picture there). */
export function LaptopFlat() {
  return (
    <div className="rh-lapflat" data-lapflat>
      <div className="rh-lapflat__lid">
        <div className="rh-lapflat__screen">
          <SiteScreen />
        </div>
      </div>
      <div className="rh-lapflat__base" />
    </div>
  );
}

const SCHEDULE = [
  [
    { t: "Paper Lanterns", s: 0.5, e: 2.4, c: "a" },
    { t: "Paper Lanterns", s: 3.1, e: 5.0, c: "a" },
    { t: "Night Shift", s: 5.6, e: 7.8, c: "c" },
  ],
  [
    { t: "The Long Field", s: 0.0, e: 2.6, c: "b" },
    { t: "Members preview", s: 3.4, e: 5.4, c: "d" },
    { t: "The Long Field", s: 6.0, e: 8.6, c: "b" },
  ],
  [
    { t: "Second Reel", s: 1.0, e: 3.0, c: "c" },
    { t: "Second Reel + Q&A", s: 4.0, e: 6.6, c: "a" },
  ],
];

export function AdminSchedule() {
  const hours = ["2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm", "10pm"];
  return (
    <div className="rh-adm rh-adm--sched">
      <div className="rh-adm__head">
        <span className="rh-adm__title">{ADMIN.day}</span>
        <span className="rh-adm__pill">Today</span>
      </div>
      <div className="rh-adm__hours">
        {hours.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      <div className="rh-adm__rows">
        {SCHEDULE.map((row, r) => (
          <div className="rh-adm__row" key={r}>
            <span className="rh-adm__screen">{ADMIN.screens[r]}</span>
            <div className="rh-adm__track">
              {row.map((b, i) => (
                <span
                  key={i}
                  className={`rh-adm__block is-${b.c}`}
                  data-adm-block
                  style={{ left: `${(b.s / 9) * 100}%`, width: `${((b.e - b.s) / 9) * 100}%` }}
                >
                  <b>{b.t}</b>
                  <i>{Math.round((b.e - b.s) * 50)} seats</i>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="rh-adm__now" data-adm-now />
    </div>
  );
}

const CUR = [820, 940, 900, 1180, 1120, 1390, 1310, 1620, 1580, 1840, 2120, 2380];
const PREV = [760, 800, 870, 840, 980, 1010, 1100, 1060, 1210, 1260, 1300, 1420];

const line = (d: number[], w: number, h: number, max: number) =>
  d.map((v, i) => `${i ? "L" : "M"}${((i / (d.length - 1)) * w).toFixed(1)} ${(h - (v / max) * h).toFixed(1)}`).join(" ");

export function AdminChart() {
  const W = 400;
  const H = 180;
  const max = 3000;
  return (
    <div className="rh-adm rh-adm--chart">
      <div className="rh-adm__head">
        <span className="rh-adm__title">{ADMIN.chartTitle}</span>
      </div>
      <div className="rh-adm__filters">
        <span className="rh-adm__select">{ADMIN.ranges[0]}</span>
        <span className="rh-adm__muted">{ADMIN.ranges[1]}</span>
        <span className="rh-adm__select">{ADMIN.ranges[2]}</span>
      </div>
      <div className="rh-adm__plot">
        <div className="rh-adm__axis">
          {[3000, 2500, 2000, 1500, 1000, 500, 0].map((v) => (
            <span key={v}>{v.toLocaleString("en-US")}</span>
          ))}
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={i} x1="0" x2={W} y1={(i / 6) * H} y2={(i / 6) * H} className="rh-adm__grid" />
          ))}
          <path d={line(PREV, W, H, max)} className="rh-adm__prev" data-adm-line />
          <path d={line(CUR, W, H, max)} className="rh-adm__cur" data-adm-line />
        </svg>
      </div>
      <div className="rh-adm__legend">
        <span><i className="is-cur" />This period</span>
        <span><i />Previous period</span>
        <span className="rh-adm__total">23,640 tickets</span>
      </div>
    </div>
  );
}

const SEAT_ROWS = "ABCDEFG".split("");
const TAKEN = new Set(["A3", "A4", "B6", "C2", "C3", "D7", "D8", "E1", "E5", "F4", "F5", "F6", "G2", "G9"]);
const PICK = ["D4", "D5", "D6"];

export function Ipad() {
  return (
    <div className="rh-ipad" data-ipad>
      <div className="rh-ipad__screen">
        <div className="rh-pos">
          <div className="rh-pos__side">
            <span className="rh-pos__brand">Box office</span>
            {["Paper Lanterns 7:45", "The Long Field 8:15", "Night Shift 9:30", "Second Reel 9:50"].map((s, i) => (
              <span key={s} className={`rh-pos__show${i === 0 ? " is-on" : ""}`}>
                <b>{s.replace(/ \d.*$/, "")}</b>
                <i>{s.match(/\d.*$/)?.[0]}pm · Screen {(i % 3) + 1}</i>
              </span>
            ))}
            <span className="rh-pos__show is-snack"><b>Concessions</b><i>Popcorn, drinks, sweets</i></span>
          </div>
          <div className="rh-pos__main">
            <div className="rh-pos__bar">
              <span>Paper Lanterns</span>
              <i>Fri 19 June · 7:45pm · Screen 1</i>
            </div>
            <div className="rh-pos__screenline">Screen</div>
            <div className="rh-pos__seats">
              {SEAT_ROWS.map((r) => (
                <div key={r} className="rh-pos__row">
                  <em>{r}</em>
                  {Array.from({ length: 10 }, (_, i) => {
                    const id = `${r}${i + 1}`;
                    const pick = PICK.indexOf(id);
                    return (
                      <span
                        key={id}
                        className={`rh-pos__seat${TAKEN.has(id) ? " is-taken" : ""}${pick >= 0 ? " is-pick" : ""}`}
                        style={pick >= 0 ? ({ "--i": pick } as CSSProperties) : undefined}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="rh-pos__order">
            <span className="rh-pos__head">Order</span>
            <span className="rh-pos__line"><b>Adult x2</b><i>$26.00</i></span>
            <span className="rh-pos__line"><b>Member x1</b><i>$9.50</i></span>
            <span className="rh-pos__line"><b>Popcorn, large</b><i>$7.00</i></span>
            <span className="rh-pos__line is-disc"><b>Member discount</b><i>-$2.00</i></span>
            <span className="rh-pos__sum"><b>Total</b><i>$40.50</i></span>
            <span className="rh-pos__pay">Charge $40.50</span>
            <span className="rh-pos__note">Seats D4, D5, D6 (sample order)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
