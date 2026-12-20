"use client";
/* Pattern: proof-ui-cards (see PATTERNS.md). React, no other dependencies.
   Small "live product UI" cards that sit inside bento tiles and show a service working instead of describing it:
   - TraitAxes: two people's positions on four either-or work axes (dots + a filled span between them, a hatched
     span where they share a style); on reveal the dots slide out from the centre (1s ease) to their spots
   - CityClocks: a "live now" list of cities with their real local time (Intl, refreshed every 15s)
   - SeniorityLadder: five bars, the placed levels dark and tall, the rest hatched and short; they grow from
     scaleY .15 (0.8s, staggered .12s) on reveal
   - MilestoneTrack: a 0 to 90 day rail with milestone dots, a "now" pill and a lime fill that runs to now (1.4s)
   - HandledList: a dashed-rule receipt of what is handled, with lime check dots
   - ScoreBars: labelled 10-segment score rails that fill (1.1s, .12s stagger) with a level pill
   Give the tile the class `pu-wait` to hold them in their start state; they animate when it also gets `pu-vis`,
   which useInViewClass(ref, { delay: 250 }) adds once the tile is
   35% visible. Colours and fonts come from CSS variables on any ancestor:
   --pu-ink, --pu-accent, --pu-accent-deep, --pu-wash, --pu-line, --pu-hair, --pu-card, --pu-body, --pu-dark (gradient),
   --pu-fd (display font), --pu-fb (body font), --pu-fm (mono). Render <ProofUiStyles /> once on the page.
   Reduced motion: shown in their final state. */

import { useEffect, useState, type CSSProperties, type RefObject } from "react";

export function useInViewClass(ref: RefObject<HTMLElement | null>, o: { cls?: string; delay?: number; threshold?: number } = {}) {
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const cls = o.cls ?? "pu-vis";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { el.classList.add(cls); return; }
    let t = 0;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { t = window.setTimeout(() => el.classList.add(cls), o.delay ?? 250); io.disconnect(); }
    }), { threshold: o.threshold ?? 0.35 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [ref, o.cls, o.delay, o.threshold]);
}

const v = (o: Record<string, string | number>) => o as CSSProperties;

export type Axis = { l: string; r: string; me: number; them: number; shared?: boolean };
export function TraitAxes({ axes, meLabel, themLabel, keys }: { axes: Axis[]; meLabel: string; themLabel: string; keys: [string, string] }) {
  return (
    <>
      <ul className="pu-axes">
        {axes.map((a) => {
          const lo = Math.min(a.me, a.them), hi = Math.max(a.me, a.them);
          return (
            <li key={a.l}>
              <span>{a.l}</span>
              <span className="pu-ax">
                <s className={a.shared ? "sh" : ""} style={v({ "--l": `${lo}%`, "--r": `${100 - hi}%` })} />
                <i className="m" style={v({ "--a": `${a.me}%` })} />
                <i className="t" style={v({ "--a": `${a.them}%` })} />
              </span>
              <span>{a.r}</span>
            </li>
          );
        })}
      </ul>
      <p className="pu-axk"><span><i className="k m" />{meLabel}</span><span><i className="k t" />{themLabel}</span><span className="fill">{keys[0]}</span><span className="share">{keys[1]}</span></p>
    </>
  );
}

function useNow(ms = 15000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const id = setInterval(() => setNow(new Date()), ms); return () => clearInterval(id); }, [ms]);
  return now;
}
export function CityClocks({ cities, live = "Live now" }: { cities: { cc: string; city: string; tz: string }[]; live?: string }) {
  const now = useNow();
  return (
    <div className="pu-clock">
      <p className="pu-live"><i />{live}</p>
      <ul>
        {cities.map((c) => (
          <li key={c.tz}><span className="cc">{c.cc}</span><span className="cty">{c.city}</span>
            <b suppressHydrationWarning>{now ? now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: c.tz }) : "--:--"}</b></li>
        ))}
      </ul>
    </div>
  );
}

export function SeniorityLadder({ levels, keyLabel }: { levels: { l: string; h: number; on?: boolean; hi?: boolean }[]; keyLabel: string }) {
  let k = 0;
  return (
    <>
      <ol className="pu-ladder">
        {levels.map((x) => (
          <li key={x.l} className={x.hi ? "on hi" : x.on ? "on" : "off"} style={v({ "--h": `${x.h}%`, "--dl": x.on ? `${(k++) * 0.12}s` : "0s" })}>{x.l}</li>
        ))}
      </ol>
      <p className="pu-ladk"><i />{keyLabel}</p>
    </>
  );
}

export function MilestoneTrack({ stops, now, pill, phases }: { stops: { x: number; label?: string }[]; now: number; pill: string; phases: string[] }) {
  const nx = stops[now].x;
  return (
    <div className="pu-plan" style={v({ "--now": `${nx}%` })}>
      <span className="pu-pill">{pill}</span>
      <div className="pu-pt">
        <i className="pu-fill" />
        {stops.map((s, i) => (
          <span key={i} className={i === now ? "ms now" : "ms"} style={v({ "--x": `${s.x}%` })}>{s.label && <b>{s.label}</b>}</span>
        ))}
      </div>
      <p className="pu-pk">{phases.map((p) => <span key={p}>{p}</span>)}</p>
    </div>
  );
}

const Check = () => (<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" /><path d="M4.6 8.3l2.2 2.2 4.6-5" /></svg>);
export function HandledList({ head, note, items }: { head: string; note: string; items: string[] }) {
  return (
    <div className="pu-rcpt">
      <p className="rh"><span>{head}</span><em>{note}</em></p>
      <ul>{items.map((i) => <li key={i}><Check />{i}</li>)}</ul>
    </div>
  );
}

export function ScoreBars({ bars }: { bars: { k: string; v: number; lv: string; l: 0 | 1 | number }[] }) {
  return (
    <ul className="pu-bars">
      {bars.map((b, i) => (
        <li key={b.k}><span>{b.k}</span><b><i style={v({ "--v": `${b.v}%`, "--dl": `${i * 0.12}s` })} /></b><em className={b.l === 0 ? "l0" : "l1"}>{b.lv}</em></li>
      ))}
    </ul>
  );
}

const CSS = `
.pu-axes{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:10px}
.pu-axes li{display:grid;grid-template-columns:84px 1fr 84px;gap:12px;align-items:center;font:300 12.5px var(--pu-fb);color:var(--pu-body)}
.pu-axes li span:last-child{text-align:right}
.pu-ax{position:relative;height:6px;border-radius:6px;background:var(--pu-line)}
.pu-ax i{position:absolute;top:3px;left:var(--a);width:14px;height:14px;border-radius:50%;transform:translate(-7px,-7px);box-shadow:0 0 0 3px var(--pu-card);transition:left 1s cubic-bezier(.4,0,.2,1);z-index:2}
.pu-ax i.m{background:var(--pu-ink)}
.pu-ax i.t{background:var(--pu-accent-deep);border:2px solid var(--pu-ink)}
.pu-ax s{position:absolute;top:0;bottom:0;left:var(--l);right:var(--r);border-radius:6px;background:var(--pu-accent);transition:left 1s cubic-bezier(.4,0,.2,1),right 1s cubic-bezier(.4,0,.2,1)}
.pu-ax s.sh{background:repeating-linear-gradient(90deg,rgba(174,218,126,.55) 0 4px,transparent 4px 7px)}
.pu-axk{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;margin-top:14px;font:400 11.5px var(--pu-fb);color:var(--pu-body)}
.pu-axk span{display:inline-flex;align-items:center;gap:6px}
.pu-axk .k{width:9px;height:9px;border-radius:50%}
.pu-axk .k.m{background:var(--pu-ink)}
.pu-axk .k.t{background:var(--pu-accent-deep);border:1.5px solid var(--pu-ink)}
.pu-axk .fill{margin-left:auto}
.pu-axk .fill::before{content:"";width:16px;height:5px;border-radius:5px;background:var(--pu-accent)}
.pu-axk .share::before{content:"";width:16px;height:5px;border-radius:5px;background:repeating-linear-gradient(90deg,rgba(174,218,126,.8) 0 3px,transparent 3px 5px)}
.pu-wait .pu-ax i{left:50%}
.pu-wait .pu-ax s{left:50%;right:50%}
.pu-clock{background:var(--pu-card);border:1px solid var(--pu-line);border-radius:16px;padding:14px 16px 6px}
.pu-live{display:flex;align-items:center;gap:8px;margin:0 0 6px;font:500 10.5px var(--pu-fm);letter-spacing:.14em;text-transform:uppercase;color:var(--pu-body)}
.pu-live i{width:7px;height:7px;border-radius:50%;background:var(--pu-accent-deep);box-shadow:0 0 0 0 rgba(174,218,126,.7);animation:puPing 2s ease-out infinite}
.pu-clock ul{list-style:none;margin:0;padding:0}
.pu-clock li{display:grid;grid-template-columns:28px 1fr auto;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--pu-hair)}
.pu-clock li:first-child{border-top:0}
.pu-clock .cc{font:500 10px var(--pu-fm);color:var(--pu-ink);background:var(--pu-line);border-radius:5px;padding:3px 0;text-align:center;line-height:13px}
.pu-clock .cty{font:300 14px var(--pu-fb);color:var(--pu-body)}
.pu-clock b{font:500 20px var(--pu-fd);letter-spacing:-.02em;color:var(--pu-ink);font-variant-numeric:tabular-nums}
.pu-ladder{list-style:none;margin:0;padding:0;display:flex;gap:6px;align-items:flex-end;height:118px}
.pu-ladder li{flex:1;height:var(--h);display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;border-radius:10px 10px 4px 4px;font:500 11px var(--pu-fb);transform-origin:50% 100%;transition:transform .8s cubic-bezier(.4,0,.2,1) var(--dl)}
.pu-ladder li.off{color:#8A9490;border:1px solid var(--pu-line);background:repeating-linear-gradient(135deg,var(--pu-line) 0 5px,transparent 5px 9px)}
.pu-ladder li.on{color:#fff;background:var(--pu-dark)}
.pu-ladder li.hi{background:linear-gradient(#22483F,#183A33)}
.pu-wait .pu-ladder li{transform:scaleY(.15)}
.pu-ladk{display:flex;align-items:center;gap:8px;margin-top:14px;font:400 12px var(--pu-fb);color:var(--pu-body)}
.pu-ladk i{width:14px;height:5px;border-radius:5px;background:var(--pu-ink)}
.pu-plan{position:relative;padding:40px 4px 8px}
.pu-pill{position:absolute;bottom:80px;left:calc(4px + var(--now));transform:translateX(-30%);font:500 11px var(--pu-fb);color:#fff;background:var(--pu-dark);padding:5px 10px;border-radius:100px;white-space:nowrap;line-height:14px}
.pu-pt{position:relative;height:6px;border-radius:6px;background:var(--pu-line)}
.pu-fill{position:absolute;left:0;top:0;bottom:0;width:var(--now);border-radius:6px;background:linear-gradient(120deg,#D8EEB8,#B6DE86);transition:width 1.4s cubic-bezier(.4,0,.2,1)}
.pu-wait .pu-fill{width:0}
.pu-pt .ms{position:absolute;top:3px;left:var(--x);width:12px;height:12px;border-radius:50%;background:var(--pu-card);border:2px solid var(--pu-ink);transform:translate(-6px,-6px)}
.pu-pt .ms.now{width:16px;height:16px;border:0;background:var(--pu-accent-deep);transform:translate(-8px,-8px);box-shadow:0 0 0 4px rgba(174,218,126,.3)}
.pu-pt .ms b{position:absolute;top:16px;left:4px;transform:translateX(-50%);font:500 11px var(--pu-fm);color:var(--pu-ink)}
.pu-pt .ms.now b{top:20px;left:8px}
.pu-pk{display:flex;justify-content:space-between;gap:6px;margin-top:36px;font:300 11.5px var(--pu-fb);color:var(--pu-body)}
.pu-pk span{display:inline-flex;align-items:center;gap:5px}
.pu-pk span::before{content:"";width:5px;height:5px;border-radius:50%;background:var(--pu-accent)}
.pu-rcpt{background:var(--pu-card);border:1px solid var(--pu-line);border-radius:16px;padding:14px 16px 8px}
.pu-rcpt .rh{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:10px;margin:0 0 4px;border-bottom:1px dashed #C9D2CE}
.pu-rcpt .rh span{font:500 13px var(--pu-fd);color:var(--pu-ink)}
.pu-rcpt .rh em{font:400 10px var(--pu-fm);font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:var(--pu-body)}
.pu-rcpt ul{list-style:none;margin:0;padding:0}
.pu-rcpt li{display:flex;align-items:center;gap:10px;padding:8px 0;font:300 14px var(--pu-fb);color:var(--pu-body)}
.pu-rcpt svg{width:16px;height:16px;flex:none}
.pu-rcpt circle{fill:var(--pu-accent)}
.pu-rcpt path{fill:none;stroke:var(--pu-ink);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.pu-bars{list-style:none;margin:0;padding:0 0 18px;display:flex;flex-direction:column;gap:10px;border-bottom:1px dashed #C9D2CE}
.pu-bars li{display:grid;grid-template-columns:104px 1fr 112px;gap:12px;align-items:center;font:300 14px var(--pu-fb);color:var(--pu-body)}
.pu-bars b{display:block;height:4px;border-radius:8px;background:repeating-linear-gradient(90deg,var(--pu-line) 0 calc(10% - 2px),transparent calc(10% - 2px) 10%)}
.pu-bars i{display:block;height:100%;border-radius:4px;background:var(--pu-ink);width:var(--v);transition:width 1.1s cubic-bezier(.4,0,.2,1) var(--dl)}
.pu-wait .pu-bars i{width:0}
.pu-bars em{justify-self:end;display:inline-flex;align-items:center;gap:6px;font:500 11.5px var(--pu-fb);font-style:normal;letter-spacing:.01em;padding:5px 10px;border-radius:100px;line-height:1;white-space:nowrap;transition:transform .2s}
.pu-bars em::before{content:"";width:6px;height:6px;border-radius:50%;flex:none}
.pu-bars em.l0{background:var(--pu-dark);color:#fff;box-shadow:0 6px 14px -8px rgba(16,32,28,.6)}
.pu-bars em.l0::before{background:var(--pu-accent)}
.pu-bars em.l1{background:var(--pu-wash);color:var(--pu-ink);border:1px solid rgba(174,218,126,.7)}
.pu-bars em.l1::before{background:var(--pu-accent-deep)}
.pu-bars li:hover em{transform:translateY(-1px)}
@keyframes puPing{0%{box-shadow:0 0 0 0 rgba(174,218,126,.7)}80%,100%{box-shadow:0 0 0 7px rgba(174,218,126,0)}}
@media (prefers-reduced-motion:reduce){.pu-wait .pu-ax i,.pu-wait .pu-ax s,.pu-wait .pu-ladder li,.pu-wait .pu-fill,.pu-wait .pu-bars i{transition:none}}
`;

/* Tiles start with class "pu-wait" (dots centred, bars empty); adding "pu-vis" releases them to their values. */
const CSS_VIS = `.pu-wait.pu-vis .pu-ax i{left:var(--a)}.pu-wait.pu-vis .pu-ax s{left:var(--l);right:var(--r)}.pu-wait.pu-vis .pu-ladder li{transform:none}.pu-wait.pu-vis .pu-fill{width:var(--now)}.pu-wait.pu-vis .pu-bars i{width:var(--v)}`;

export function ProofUiStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS + CSS_VIS }} />;
}
