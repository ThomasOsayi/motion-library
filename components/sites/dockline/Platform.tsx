"use client";

import { useRef, useState } from "react";
import { PLATFORM } from "./content";
import { Icon } from "./bits";

/* Tabs + expandable card rail: the active card widens (width transition), the rail slides so the
   active card sits on the left margin, and the collapsed cards wait to its right in grey. */
export default function Platform() {
  const [i, setI] = useState(0);
  const n = PLATFORM.tabs.length;
  const sx = useRef(0);
  const go = (k: number) => setI(Math.max(0, Math.min(n - 1, k)));
  return (
    <div className="plat">
      <div className="plat-bar">
        <div className="plat-tabs" role="tablist">
          {PLATFORM.tabs.map((t, k) => (
            <button key={t.tab} type="button" role="tab" aria-selected={k === i} className={`tab${k === i ? " is-on" : ""}`} onClick={() => go(k)}>{t.tab}</button>
          ))}
        </div>
        <div className="plat-arrows">
          <button type="button" className="arr" aria-label="Previous" disabled={i === 0} onClick={() => go(i - 1)}><Icon n="chevL" /></button>
          <button type="button" className="arr" aria-label="Next" disabled={i === n - 1} onClick={() => go(i + 1)}><Icon n="chevR" /></button>
        </div>
      </div>
      <div className="plat-view"
        onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - sx.current; if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1)); }}>
        <div className="plat-rail" style={{ ["--i" as string]: i }}>
          {PLATFORM.tabs.map((t, k) => (
            <article key={t.tab} className={`pc${k === i ? " is-on" : ""}`} onClick={() => k !== i && go(k)} aria-hidden={k !== i}>
              <div className="pc-bg" style={{ backgroundImage: `url(${t.img})` }} />
              <div className="pc-in">
                <p className="pc-eye">{t.tab}</p>
                <h4 className="pc-t">{t.title}</h4>
                <p className="pc-b">{t.body}</p>
                <a href="#contact" className="pc-more" tabIndex={k === i ? 0 : -1}><span className="ul">More</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
