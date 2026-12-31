"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { BRAND, MODELS, LEATHERS, LEATHER_NOTE, HOME, GALLERY, TAG_FIELDS, MARKS, TAG_PRICE, SHIPPING, findLeather, isDark, leatherBg, comboText, tagTotal, money, type MarkKey } from "./content";
import { Badge, Wordmark, WalletArt, Emblem, EmblemIcon, Plus } from "./art";
import { topoLines } from "@/lib/patterns/topo-lines";
import { revealKit, revealKitCss } from "@/lib/patterns/reveal-kit";
import { Stitch, stitchCss } from "@/lib/patterns/stitch-button";
import { SwatchGrid, nextPicks } from "@/lib/patterns/swatch-pair-picker";
import { TagPreview, fitEngraving, checkTag, TAG } from "@/lib/patterns/engrave-tag";

type Screen = "home" | "w" | "l" | "tt" | "tl" | "cart" | "sent";
type TagVals = { name: string; address: string; mobile: string; email: string };
type Item = { id: string; kind: "wallet"; model: string; leathers: string[] } | { id: string; kind: "tags"; leather: string; mark: MarkKey; tags: TagVals[] };

const URL_OF: Record<Screen, string> = { home: "", w: "wallets", l: "leather", tt: "tags", tl: "tag-leather", cart: "order", sent: "sent" };
const SCREEN_OF: Record<string, Screen> = Object.fromEntries(Object.entries(URL_OF).map(([k, v]) => [v, k as Screen]));
const DEFAULT_LEATHER = "SAND";
const blankTag = (): TagVals => ({ name: "", address: "", mobile: "", email: "" });
const uid = () => Math.random().toString(36).slice(2, 10);
const I = (i: number, s: CSSProperties = {}): CSSProperties => ({ ...s, ["--i" as string]: i });
const ERR = { required: "ADD A NAME, IT IS THE ONE LINE EVERY TAG NEEDS", tooLong: "TOO LONG TO ENGRAVE, SHORTEN IT A LITTLE", chars: "HAS A CHARACTER THE LASER FONT CANNOT CUT" };

function Words({ text, start = 0 }: { text: string; start?: number }) {
  const w = text.split(" ");
  return <>{w.map((x, i) => <span key={i}><span className="rv-mask"><span className="rv-word" style={I(start + i)}>{x}</span></span>{i < w.length - 1 ? " " : null}</span>)}</>;
}

function BackStart({ go }: { go: (s: Screen) => void }) {
  return <button type="button" className="back-start" onClick={() => go("home")}><Stitch inset={10} bottom={6} /><span aria-hidden="true">{"\u2190"}</span> BACK TO START</button>;
}
function PanelHead({ label, go, mb = 30 }: { label: string; go: (s: Screen) => void; mb?: number }) {
  return <div className="panel-head" style={{ marginBottom: mb }}><div className="kicker rv-type" style={I(0)}>{label}</div><BackStart go={go} /></div>;
}

/* crossfading photo layers, as the reference swaps model photos */
function XFade({ src, label, className, style }: { src: string; label: string; className?: string; style?: CSSProperties }) {
  const [layers, setLayers] = useState([{ id: 0, src }]);
  const n = useRef(1);
  useEffect(() => {
    setLayers((l) => {
      if (l.length && l[l.length - 1].src === src) return l;
      const id = n.current++;
      return matchMedia("(prefers-reduced-motion: reduce)").matches ? [{ id, src }] : [...l.slice(-1), { id, src }];
    });
  }, [src]);
  return (
    <div className={className} style={{ ...style, overflow: "hidden" }} role="img" aria-label={label}>
      {layers.map((l, k) => <div key={l.id} className={`xfade-layer${k > 0 ? " enter" : ""}`} style={{ backgroundImage: `url(${l.src})` }}
        onAnimationEnd={() => setLayers((ls) => { const last = ls[ls.length - 1]; return last && last.id === l.id ? [last] : ls; })} />)}
    </div>
  );
}

/* ---------- home ---------- */
function Home({ go }: { go: (s: Screen) => void }) {
  const [shown, setShown] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShown(true), 60); return () => clearTimeout(t); }, []);
  return (
    <div className="fade-up">
      <div className="hero" data-reveal>
        <div className="hero-kick"><div className="kicker rv-type" style={I(0)}>{HOME.kickerL}</div><div className="kicker rv-type is-faint" style={I(1)}>{HOME.kickerR}</div></div>
        <div className="hero-stage">
          <div className={`hero-photo${shown ? " is-shown" : ""}`} role="img" aria-label="Dark sea swell under a yellow evening sky (stock photo)">
            <picture><source media="(max-width: 560px)" srcSet="/saddlecut/hero-m.jpg" /><img src="/saddlecut/hero.jpg" alt="" width={1800} height={1200} /></picture>
          </div>
          <h1 className="hero-h1"><Words text={HOME.h1} /></h1>
        </div>
        <div className="hero-lede rv-fade" style={I(6)}>{HOME.lede}</div>
      </div>
      {HOME.tracks.map((t) => (
        <section className="how-track" key={t.key} data-reveal>
          <div className="how-head rv-line">
            <h2 className="how-label rv-fade" style={I(0)}>{t.label} <span className="how-label-meta">3 STEPS</span></h2>
            <button type="button" className="how-go rv-fade" style={I(1)} onClick={() => go(t.to)}>{t.cta} <span aria-hidden="true">{"\u2192"}</span></button>
          </div>
          <div className="how rv-line">
            {t.steps.map((s, i) => (
              <div key={s.n} className={i > 0 ? "rv-line-v" : undefined} style={I(i)}>
                <div className="how-num rv-fade" style={I(i)}>{s.n}</div>
                <div className="how-title rv-fade" style={I(i + 1)}>{s.t}</div>
                <div className="how-desc rv-fade" style={I(i + 2)}>{s.d}</div>
                {i === 0 && t.key === "wallets" && <Lineup />}
                {i === 0 && t.key === "tags" && <div className="how-art tag-sample rv-fade" style={I(3)}><SampleTag /></div>}
                {i === 1 && <div className="how-art mini-swatches rv-fade" style={I(3)} aria-hidden="true">{LEATHERS.map((l) => <span key={l.nm} title={l.nm} className={(t.key === "wallets" ? ["TOFFEE", "TIDE"] : ["CONKER"]).includes(l.nm) ? "is-picked" : undefined} style={{ background: leatherBg(l) }} />)}</div>}
                {i === 2 && <div className="how-art mini-form rv-fade" style={I(3)} aria-hidden="true"><div className="mini-field"><i style={{ width: "46%" }} /></div><div className="mini-field"><i style={{ width: "64%" }} /></div><div className="mini-field is-notes"><i style={{ width: "78%" }} /><i style={{ width: "52%" }} /></div><div className="mini-send"><i /><span>{"\u2192"}</span></div></div>}
              </div>
            ))}
          </div>
        </section>
      ))}
      <div data-reveal>
        <div className="guarantee rv-wipe">
          <div className="guarantee-num">10<span>YR</span></div>
          <div className="guarantee-copy"><div className="guarantee-k">{HOME.guarantee.k}</div><div className="guarantee-d">{HOME.guarantee.d}</div></div>
          <Badge className="guarantee-mark" ink="#1e211f" paper="#d6df24" />
        </div>
      </div>
      <div className="commissions" data-reveal>
        <div className="commissions-head"><div className="kicker rv-type" style={I(0)}>RECENT COMMISSIONS (SAMPLE, STOCK PHOTOS)</div><a className="rv-fade handle" style={I(1)} href="#top">{BRAND.handle} {"\u2197"}</a></div>
        <div className="gallery">{GALLERY.map((g, i) => <img key={g} className="rv-fade" style={I(1 + i)} src={g} alt="Sample commission (stock photo)" width={700} height={700} loading="lazy" />)}</div>
      </div>
      <div className="closing" data-reveal>
        <div className="rv-fade closing-t" style={I(0)}>{HOME.closing}</div>
        <div className="rv-fade" style={I(1)}><button type="button" className="home-cta" onClick={() => go("w")}><Stitch />START AN ORDER <span style={{ fontSize: 15 }}>{"\u2192"}</span></button></div>
      </div>
      <p className="replica-note">Design replica for the Motion Library, after krakenindustries.co. Saddlecut, Gannet Island, every model, price, leather, commission and address are invented samples; nothing can be ordered and no form sends anything.</p>
    </div>
  );
}

function Lineup() {
  const rows = [MODELS.slice(0, 3), MODELS.slice(3)];
  const widths: Record<string, number> = { SLIP: 104, FOLD: 150, FLAP: 160, LEDGER: 214, DRIFTER: 84 };
  const max = Math.max(...rows.map((r) => r.reduce((a, m) => a + widths[m.name], 0)));
  return (
    <div className="how-art wallet-lineup rv-fade" style={I(3)}>
      {rows.map((r, k) => {
        const sum = r.reduce((a, m) => a + widths[m.name], 0);
        const cols = r.map((m) => `${widths[m.name]}fr`).concat(sum < max ? [`${max - sum}fr`] : []);
        return <div key={k} className="wallet-row" style={{ gridTemplateColumns: cols.join(" ") }}>{r.map((m) => <figure key={m.name}><WalletArt name={m.name} /><figcaption>{m.name}</figcaption></figure>)}</div>;
      })}
    </div>
  );
}

let FAMILY = "sans-serif";
function SampleTag() {
  const lines = TAG_FIELDS.map((f) => ({ key: f.key, label: f.label, value: { name: "Rowan Ashby", address: "Tillow Cove, Gannet Is.", mobile: "+1 555-555-0142", email: "rowan@example.com" }[f.key] }));
  return <TagPreview lines={lines} family={FAMILY} leather="#212422" outline="#d6df24" emblem={<Emblem mark="badge" />} crop uid="home" className="tag-outline" />;
}

/* ---------- wallets ---------- */
function WalletStep({ go, wIdx, setWIdx, pIdx, setPIdx }: { go: (s: Screen) => void; wIdx: number; setWIdx: (i: number) => void; pIdx: number; setPIdx: (f: (n: number) => number) => void }) {
  const m = MODELS[wIdx], n = m.imgs.length, p = ((pIdx % n) + n) % n;
  return (
    <div className="fade-up step w" data-reveal>
      <div className="step-media">
        <XFade src={m.imgs[p]} label={`${m.name}, a sample commission render`} className="rv-img rv-img-inner" style={{ position: "absolute", inset: 0 }} />
        <div className="media-shade" />
        <button type="button" className="carousel-arrow" style={{ left: 18 }} aria-label="Previous photo" onClick={() => setPIdx((v) => (v + n - 1) % n)}>{"\u2039"}</button>
        <button type="button" className="carousel-arrow" style={{ right: 18 }} aria-label="Next photo" onClick={() => setPIdx((v) => (v + 1) % n)}>{"\u203a"}</button>
        <div className="dots">{m.imgs.map((_, k) => <button type="button" key={k} aria-label={`Go to photo ${k + 1}`} onClick={() => setPIdx(() => k)} className={k === p ? "is-on" : ""} />)}</div>
      </div>
      <div className="step-panel">
        <PanelHead label="STEP 01 / 03, CHOOSE YOUR MODEL" go={go} mb={36} />
        <div className="model-top"><h2 className="model-h"><Words text={m.name} /></h2><div className="rv-fade model-price" style={I(1)}>${m.price} USD</div></div>
        <div className="rv-fade model-tag" style={I(2)}>{m.tag}</div>
        <div className="rv-fade chips" style={I(3)}>{[m.cards, "SADDLE STITCHED", "10-YR GUARANTEE"].map((c) => <div key={c}>{c}</div>)}</div>
        <div className="rv-fade model-desc" style={I(4)}>{m.desc}</div>
        <div className="photo-note rv-fade" style={I(5)}>PICTURES ARE GENERATED SAMPLE RENDERS OF PAST COLOUR COMBINATIONS. YOU PICK FROM TODAY&apos;S 14 SAMPLE COLOURS ON THE NEXT STEP.</div>
        <div className="rv-line model-list" style={I(0)}>
          <div className="rv-fade model-list-k" style={I(5)}>THE FIVE SAMPLE WALLETS, SELECT TO PREVIEW</div>
          {MODELS.map((x, k) => {
            const on = k === wIdx;
            return (
              <button type="button" key={x.id} className={`model-row rv-fade${on ? " is-on" : ""}`} style={I(6 + k)} onClick={() => setWIdx(k)} aria-pressed={on}>
                <div className="mr-l"><span className="mr-id">{x.id}</span><div className="mr-t"><span className="mr-n">{x.name} <span>{"\u00b7"} {x.tag}</span></span><span className="mr-c">{x.cards}</span></div></div>
                <span className="mr-p">${x.price} USD</span>
              </button>
            );
          })}
        </div>
        <div className="spacer" />
        <div className="cta-wrap rv-fade" style={I(11, { marginTop: 28 })}><button type="button" className="cta" onClick={() => go("l")}><Stitch />CHOOSE {m.name} AND PICK LEATHERS <span style={{ fontSize: 15 }}>{"\u2192"}</span></button></div>
      </div>
    </div>
  );
}

function LeatherStep({ go, wIdx, pIdx, picks, setPicks, onAdd }: { go: (s: Screen) => void; wIdx: number; pIdx: number; picks: string[]; setPicks: (f: (p: string[]) => string[]) => void; onAdd: () => void }) {
  const m = MODELS[wIdx], img = m.imgs[((pIdx % m.imgs.length) + m.imgs.length) % m.imgs.length];
  const picked = picks.map(findLeather).filter(Boolean) as NonNullable<ReturnType<typeof findLeather>>[];
  const slot = (k: number, empty: string) => {
    const l = picked[k];
    return { bg: l ? leatherBg(l) : "repeating-linear-gradient(45deg,transparent,transparent 10px,rgba(230,235,220,.05) 10px,rgba(230,235,220,.05) 11px)", nm: l ? `${["EXTERIOR", "INTERIOR"][k]} \u00b7 ${l.nm}` : empty, fg: l ? (isDark(l.hex) ? "var(--text)" : "var(--on-acc)") : "var(--faint)" };
  };
  const a = slot(0, "EXTERIOR, TAP A COLOUR");
  const b = picked[0] && !picked[1] ? { ...slot(0, ""), nm: `INTERIOR \u00b7 SAME AS EXTERIOR (${picked[0].nm})` } : slot(1, "INTERIOR, OPTIONAL");
  return (
    <div className="fade-up step l" data-reveal>
      <div className="step-media is-pad">
        <div className="kicker rv-type" style={I(0)}>YOUR COMBO, {m.name}</div>
        <div className="combo">{[a, b].map((s, k) => <div key={k} className="combo-slot rv-fade" style={I(1 + k, { background: s.bg })}><div style={{ color: s.fg }}>{s.nm}</div></div>)}</div>
        <div className="rv-line combo-foot" style={I(1)}>
          <div role="img" aria-label={m.name} className="rv-pop combo-thumb" style={I(3, { backgroundImage: `url(${img})` })} />
          <div className="rv-fade" style={I(4)}><div className="combo-n">{m.name} {"\u00b7"} <span>{m.tag}</span></div><div className="combo-p">${m.price} USD</div></div>
        </div>
      </div>
      <div className="step-panel">
        <PanelHead label="STEP 02 / 03, EXTERIOR & INTERIOR" go={go} />
        <h2 className="panel-h"><Words text="Pick your leathers" /></h2>
        <div className="rv-fade panel-p" style={I(2)}>Tap a colour for the <strong>exterior</strong>, then a second for the <strong>interior</strong>, or pick just one and the whole wallet is that colour. Hides run out, so I confirm what is on the shelf before I cut.</div>
        <div className="rv-fade fine" style={I(4, { marginTop: 22 })}>{LEATHER_NOTE}</div>
        <SwatchGrid className="swatch-grid" items={LEATHERS} picks={picks} onPick={(nm) => setPicks((p) => nextPicks(p, nm))} accent="#d6df24" onAccent="#1e211f" labelColor="var(--muted)" labelFont="var(--sc-mono)" />
        <div className="spacer" />
        <div className="rv-line pick-row" style={I(1)}>
          <span className="rv-fade" style={I(5, { color: "var(--text)" })}>{picked.length ? comboText(picked.map((l) => l.nm)).toUpperCase() : "NONE YET"}</span>
          {picked.length === 2 && <button type="button" className="swap-btn rv-fade" style={I(5)} onClick={() => setPicks((p) => (p.length === 2 ? [p[1], p[0]] : p))}>{"\u21c4"} SWAP</button>}
        </div>
        <div className="step-actions rv-fade" style={I(6, { marginTop: 12 })}>
          <button type="button" className="ghost step-back" onClick={() => go("w")}><Stitch />{"\u2190"} PREVIOUS, CHOOSE WALLET</button>
          <button type="button" className="cta" disabled={!picked.length} onClick={onAdd}><Stitch />ADD TO ORDER <span style={{ fontSize: 15 }}>{"\u2192"}</span></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- tags ---------- */
type TagState = ReturnType<typeof useTags>;
function useTags() {
  const [tags, setTags] = useState<TagVals[]>([blankTag()]);
  const [active, setActive] = useState(0);
  const [leather, setLeather] = useState<string | null>(null);
  const [mark, setMark] = useState<MarkKey>("badge");
  const [touched, setTouched] = useState(false);
  const update = useCallback((i: number, k: keyof TagVals, v: string) => setTags((t) => t.map((x, j) => (j === i ? { ...x, [k]: v } : x))), []);
  const add = useCallback(() => setTags((t) => { if (t.length >= 8) return t; setActive(t.length); return [...t, blankTag()]; }), []);
  const remove = useCallback((i: number) => setTags((t) => { if (t.length <= 1) return t; setActive((a) => (a > i ? a - 1 : Math.min(a, t.length - 2))); return t.filter((_, j) => j !== i); }), []);
  const reset = useCallback(() => { setTags([blankTag()]); setActive(0); setLeather(null); setMark("badge"); setTouched(false); }, []);
  return { tags, setTags, active, setActive, leather, setLeather, mark, setMark, touched, setTouched, update, add, remove, reset };
}
const tagLines = (t: TagVals) => TAG_FIELDS.map((f) => ({ key: f.key, label: f.label, value: t[f.key] }));
const leatherHex = (nm: string | null) => (findLeather(nm) ?? findLeather(DEFAULT_LEATHER)!).hex;

function TagStep({ go, st, family }: { go: (s: Screen) => void; st: TagState; family: string }) {
  const { tags, active, setActive, update, add, remove, touched, setTouched, mark, setMark } = st;
  const fits = tags.map((t) => fitEngraving(tagLines(t), family));
  const errs = tags.map((t, i) => checkTag(t, TAG_FIELDS, fits[i]));
  const a = Math.min(active, tags.length - 1), fit = fits[a];
  const msg = fit.tooLong.length ? { warn: true, t: `${fit.tooLong.map((k) => TAG_FIELDS.find((f) => f.key === k)!.label.replace(":", "")).join(" + ")} WILL NOT FIT, SHORTEN IT.` }
    : fit.valueSize < TAG.size ? { warn: false, t: `FITS. DETAILS ENGRAVE AT ${fit.valueSize}PT TO CLEAR THE STRAP'S WAIST.` }
    : { warn: false, t: `FITS. ENGRAVED IN IBM PLEX SANS AT ${TAG.size}PT.` };
  const hex = leatherHex(st.leather);
  return (
    <div className="fade-up step r" data-reveal>
      <div className="step-media is-pad">
        <div className="kicker rv-type" style={I(0)}>TAG {String(a + 1).padStart(2, "0")} OF {String(tags.length).padStart(2, "0")}, LIVE PREVIEW</div>
        <TagPreview lines={tagLines(tags[a])} family={family} leather={hex} emblem={<Emblem mark={mark} />} crop uid="head" className="tag-preview--head rv-fade" />
        <TagPreview lines={tagLines(tags[a])} family={family} leather={hex} emblem={<Emblem mark={mark} />} uid="full" className="tag-preview--full rv-fade" />
        <div className={`tag-fit${msg.warn ? " warn" : ""}`} role="status">{msg.t}</div>
        <div className="spacer" />
        <div className="rv-line fine-rule" style={I(1)}><span className="rv-fade" style={I(3, { display: "inline-block" })}>WHAT YOU SEE IS WHAT THE LASER CUTS, SO CHECK THE SPELLING. PREVIEWED IN {st.leather ?? DEFAULT_LEATHER}; YOU CHOOSE THE LEATHER NEXT.</span></div>
      </div>
      <div className="step-panel">
        <PanelHead label="STEP 01 / 03, DESIGN YOUR TAGS" go={go} />
        <h2 className="panel-h"><Words text="Your tags" /></h2>
        <div className="rv-fade panel-p" style={I(2)}>One strap per traveller, cut and engraved from a single hide. $24 each, or four for $84 (sample prices). Only the name is required; blank lines are simply left off.</div>
        <div className="mark-pick rv-fade" style={I(3)}>
          <div className="mark-pick-label" id="mark-pick-label">ON THE HEAD OF EVERY TAG</div>
          <div className="mark-pick-row" role="radiogroup" aria-labelledby="mark-pick-label">
            {MARKS.map((m) => <button type="button" key={m.key} role="radio" aria-checked={mark === m.key} className={`mark-opt${mark === m.key ? " is-on" : ""}`} onClick={() => setMark(m.key)}><span className="mark-art" aria-hidden="true"><EmblemIcon mark={m.key} /></span><span className="mark-name">{m.label}</span></button>)}
          </div>
        </div>
        <div className="tag-list">
          {tags.map((t, i) => {
            const on = i === a, issue = Object.values(errs[i]).some((e) => e && (e !== "required" || touched));
            return (
              <div key={i} className={`tag-card${on ? " is-active" : ""}`}>
                <div className="tag-card-head">
                  <button type="button" className="tag-card-title" onClick={() => setActive(i)} aria-expanded={on}><span className="num">TAG {String(i + 1).padStart(2, "0")}</span><span className="who">{t.name.trim() || "UNTITLED"}</span>{issue && <span className="tag-card-issue" aria-label="Needs attention" />}</button>
                  {tags.length > 1 && <button type="button" className="tag-card-remove" onClick={() => remove(i)} aria-label={`Remove tag ${i + 1}`}>{"\u2715"} REMOVE</button>}
                </div>
                {on && <div className="tag-card-body">
                  {TAG_FIELDS.map((f) => {
                    const e = errs[i][f.key], show = e && (e !== "required" || touched) ? e : null, id = `tag-${i}-${f.key}`;
                    return (
                      <div className="tag-field" key={f.key}>
                        <label htmlFor={id}>{f.label.replace(":", "")}{f.required ? " *" : ""}</label>
                        <input id={id} className={`field${show ? " invalid" : ""}`} value={t[f.key]} placeholder={f.placeholder} autoComplete="off" onFocus={() => setActive(i)} onChange={(ev) => update(i, f.key, ev.target.value)} aria-invalid={!!show} aria-describedby={show ? `${id}-err` : undefined} />
                        {show && <span id={`${id}-err`} className="field-error">{ERR[show]}</span>}
                      </div>
                    );
                  })}
                </div>}
              </div>
            );
          })}
        </div>
        <button type="button" className="ghost tag-add" onClick={add} disabled={tags.length >= 8}><Stitch />+ ADD ANOTHER TAG ({tags.length}/8)</button>
        <div className="spacer" />
        <div className="cta-wrap rv-fade" style={I(4, { marginTop: 28 })}>
          <button type="button" className="cta" onClick={() => { const k = errs.findIndex((e) => Object.keys(e).length > 0); if (k >= 0) { setTouched(true); setActive(k); return; } go("tl"); }}><Stitch />CONTINUE, CHOOSE LEATHER <span style={{ fontSize: 15 }}>{"\u2192"}</span></button>
        </div>
      </div>
    </div>
  );
}

function TagLeatherStep({ go, st, family, onAdd }: { go: (s: Screen) => void; st: TagState; family: string; onAdd: () => void }) {
  const hex = leatherHex(st.leather), n = st.tags.length;
  return (
    <div className="fade-up step l" data-reveal>
      <div className="step-media is-pad" style={{ gap: 14 }}>
        <div className="kicker rv-type" style={I(0)}>YOUR SET, {n} LUGGAGE TAG{n === 1 ? "" : "S"}</div>
        <div className="tag-sheet">{st.tags.map((t, i) => <TagPreview key={i} lines={tagLines(t)} family={family} leather={hex} emblem={<Emblem mark={st.mark} />} crop uid={`s${i}`} className="rv-fade" />)}</div>
        <div className="rv-line fine-rule" style={I(1, { color: "var(--muted)" })}><span className="rv-fade" style={I(3, { display: "inline-block" })}>{st.leather ? `IN ${st.leather}` : `PREVIEWED IN ${DEFAULT_LEATHER}, PICK A LEATHER`}</span></div>
      </div>
      <div className="step-panel">
        <PanelHead label="STEP 02 / 03, CHOOSE ONE LEATHER" go={go} />
        <h2 className="panel-h"><Words text="Pick the leather" /></h2>
        <div className="rv-fade panel-p" style={I(2)}>One hide for the whole set, so the tags read as a family. Runs are short, and I confirm what is on the shelf before I cut.</div>
        <div className="rv-fade fine" style={I(4, { marginTop: 18 })}>{LEATHER_NOTE}</div>
        <SwatchGrid className="swatch-grid" single items={LEATHERS} picks={st.leather ? [st.leather] : []} onPick={(nm) => st.setLeather(nm)} accent="#d6df24" onAccent="#1e211f" labelColor="var(--muted)" labelFont="var(--sc-mono)" />
        <div className="spacer" />
        <div className="rv-line pick-row" style={I(1)}><span style={{ color: "var(--faint)" }}>LEATHER</span><span style={{ color: "var(--text)" }}>{st.leather ?? "NONE YET"}</span></div>
        <div className="step-actions rv-fade" style={I(6, { marginTop: 12 })}>
          <button type="button" className="ghost step-back" onClick={() => go("tt")}><Stitch />{"\u2190"} PREVIOUS, EDIT TAGS</button>
          <button type="button" className="cta" disabled={!st.leather} onClick={onAdd}><Stitch />ADD TO ORDER <span style={{ fontSize: 15 }}>{"\u2192"}</span></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- order ---------- */
function walletLine(it: Extract<Item, { kind: "wallet" }>) { const m = MODELS.find((x) => x.name === it.model)!; return { m, amount: m.price * 100 }; }

function Order({ go, items, remove, family, contact, setContact, onSent }: {
  go: (s: Screen) => void; items: Item[]; remove: (id: string) => void; family: string;
  contact: { name: string; reach: string; notes: string }; setContact: (f: (c: { name: string; reach: string; notes: string }) => { name: string; reach: string; notes: string }) => void; onSent: (summary: string) => void;
}) {
  const [tried, setTried] = useState(false);
  const wallets = items.filter((i): i is Extract<Item, { kind: "wallet" }> => i.kind === "wallet");
  const tagCount = items.reduce((a, i) => a + (i.kind === "tags" ? i.tags.length : 0), 0);
  const subtotal = wallets.reduce((a, w) => a + walletLine(w).amount, 0) + tagTotal(tagCount);
  const nameOk = contact.name.trim().length > 0;
  const reachOk = /^\S+@\S+\.\S+$/.test(contact.reach.trim()) || /^@?[A-Za-z0-9_.]{2,30}$/.test(contact.reach.trim());
  const summary = [wallets.length && `${wallets.length} wallet${wallets.length === 1 ? "" : "s"}`, tagCount && `${tagCount} luggage tag${tagCount === 1 ? "" : "s"}`].filter(Boolean).join(" + ") || "Empty";
  const send = () => { setTried(true); if (nameOk && reachOk && items.length) onSent(`${summary} \u00b7 ${money(subtotal)} USD (SAMPLE)`); };
  return (
    <div className="fade-up step r" data-reveal>
      <div className="step-media is-pad cart-media">
        <div className="kicker rv-type" style={I(0)}>YOUR ORDER {"\u00b7"} {items.length} ITEM{items.length === 1 ? "" : "S"}</div>
        {!items.length && <p className="cart-empty rv-fade" style={I(1)}>Nothing in your order yet. Start with a wallet or a set of luggage tags.</p>}
        {items.length > 0 && <ul className="cart-list">
          {items.map((it, k) => {
            if (it.kind === "wallet") {
              const { m, amount } = walletLine(it);
              return (
                <li key={it.id} className="cart-item rv-fade" style={I(1 + k)}>
                  <div className="cart-thumb" style={{ backgroundImage: `url(${m.imgs[0]})` }} />
                  <div><div className="cart-title">{m.name}</div><div className="cart-meta">{m.tag}</div>
                    <div className="cart-leathers">{it.leathers.map((nm, j) => <span key={nm}><i style={{ background: leatherBg(findLeather(nm)!) }} />{it.leathers.length > 1 ? (j ? "INT " : "EXT ") : ""}{nm}</span>)}</div></div>
                  <div className="cart-price">{money(amount)}</div>
                  <button type="button" className="cart-remove" aria-label={`Remove ${m.name}`} onClick={() => remove(it.id)}>{"\u00d7"}</button>
                </li>
              );
            }
            const l = findLeather(it.leather)!;
            return (
              <li key={it.id} className="cart-item is-tags rv-fade" style={I(1 + k)}>
                <div><div className="cart-title">{it.tags.length} LUGGAGE TAG{it.tags.length === 1 ? "" : "S"}</div>
                  <div className="cart-leathers"><span><i style={{ background: leatherBg(l) }} />{l.nm}</span><span className="cart-mark">{MARKS.find((m) => m.key === it.mark)?.label}</span></div>
                  <div className="cart-tags">{it.tags.slice(0, 2).map((t, j) => <TagPreview key={j} lines={tagLines(t)} family={family} leather={l.hex} emblem={<Emblem mark={it.mark} />} crop uid={`c${k}${j}`} />)}{it.tags.length > 2 && <div className="cart-more">+ {it.tags.length - 2} MORE</div>}</div></div>
                <div className="cart-price">{money(tagTotal(it.tags.length))}</div>
                <button type="button" className="cart-remove" aria-label="Remove tags" onClick={() => remove(it.id)}>{"\u00d7"}</button>
              </li>
            );
          })}
        </ul>}
        <div className="cart-add rv-fade" style={I(2)}><button type="button" className="ghost" onClick={() => go("w")}><Stitch />+ ADD A WALLET</button><button type="button" className="ghost" onClick={() => go("tt")}><Stitch />+ ADD LUGGAGE TAGS</button></div>
        {items.length > 0 && <div className="cart-estimate rv-fade" style={I(3)}>
          <div className="kicker">ESTIMATE (SAMPLE)</div>
          {wallets.map((w) => { const { m, amount } = walletLine(w); return <div className="cart-row" key={w.id}><span>1 {"\u00d7"} {m.name}, {m.tag}</span><span>{money(amount)}</span></div>; })}
          {tagCount > 0 && <div className="cart-row"><span>{tagCount} {"\u00d7"} Luggage tag{tagCount === 1 ? "" : "s"}</span><span>{money(tagTotal(tagCount))}</span></div>}
          {tagCount > 0 && <div className="cart-note">Tags are priced together: {money(TAG_PRICE.each)} each, every {TAG_PRICE.setSize} for {money(TAG_PRICE.set)}.</div>}
          <div className="cart-row is-total"><span>Subtotal</span><span>{money(subtotal)} USD</span></div>
          <div className="cart-row is-ship"><span>Shipping, one per order</span><span>{SHIPPING}</span></div>
        </div>}
        <div className="spacer" />
        <div className="cart-fine rv-line"><span className="rv-fade" style={I(3, { display: "inline-block" })}>AN ESTIMATE, NOT A CHARGE. NO PAYMENT NOW: I REPLY WITHIN A DAY OR TWO TO CONFIRM LEATHER AND TIMING, THEN SEND A PAYMENT LINK. (DESIGN REPLICA: NOTHING IS SENT OR CHARGED.)</span></div>
      </div>
      <div className="step-panel cart-panel">
        <PanelHead label="STEP 03 / 03, YOUR ORDER" go={go} />
        <h2 className="cart-h2"><Words text="Review & send" /></h2>
        <div className="rv-fade" style={I(2)}>
          <input className={`field${tried && !nameOk ? " invalid" : ""}`} placeholder="Your name" value={contact.name} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))} aria-label="Your name" aria-invalid={tried && !nameOk} />
          {tried && !nameOk && <div className="field-error">PLEASE ADD YOUR NAME</div>}
        </div>
        <div className="rv-fade" style={I(3, { marginTop: 12 })}>
          <input className={`field${tried && !reachOk ? " invalid" : ""}`} placeholder="Email or @handle" value={contact.reach} onChange={(e) => setContact((c) => ({ ...c, reach: e.target.value }))} aria-label="Email or handle" aria-invalid={tried && !reachOk} />
          {tried && !reachOk && <div className="field-error">ADD AN EMAIL OR A HANDLE SO I CAN REPLY</div>}
        </div>
        <textarea className="field rv-fade" style={I(4, { marginTop: 12 })} rows={4} placeholder={"Notes: thread colour, initials, key ring\u2026"} value={contact.notes} onChange={(e) => setContact((c) => ({ ...c, notes: e.target.value }))} aria-label="Notes" />
        <div className="spacer" />
        <div className="cta-wrap rv-fade" style={I(5, { marginTop: 28 })}>
          {tried && !items.length && <div className="field-error" style={{ marginBottom: 10 }}>ADD A WALLET OR SOME TAGS FIRST</div>}
          <button type="button" className="cta" onClick={send}><Stitch />SEND THE REQUEST <span style={{ fontSize: 15 }}>{"\u2192"}</span></button>
          <div className="cart-dm">SAMPLE FORM, NOTHING IS SENT {"\u00b7"} OR DM {BRAND.handle} {"\u2197"}</div>
        </div>
      </div>
    </div>
  );
}

function Sent({ name, summary, go }: { name: string; summary: string; go: (s: Screen) => void }) {
  const first = name.trim() ? ", " + name.trim().split(" ")[0] : "";
  return (
    <div className="fade-up sent" data-reveal>
      <div className="rv-pop sent-check" style={I(0)}>{"\u2713"}</div>
      <div className="sent-h"><Words text="Request sent." /></div>
      <div className="rv-fade sent-p" style={I(2)}>Thanks{first}. This is a sample confirmation: in the real thing I would reply within a day or two about leather and timing. Nothing was sent anywhere.</div>
      <div className="rv-type sent-sum" style={I(3)}>{summary}</div>
      <div className="rv-fade" style={I(4)}><button type="button" className="ghost" onClick={() => go("home")}><Stitch />BACK TO HOME</button></div>
    </div>
  );
}

/* ---------- topographic backdrop ---------- */
function Topo() {
  const a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    // same seed and field: the thick canvas draws every fourth level of the thin one (index contours)
    const k1 = topoLines(a.current!, { still: true, seed: 11, scale: 1.7, levels: 24, cell: 5, width: 1.1, color: "rgba(230,235,220,.9)" });
    const k2 = topoLines(b.current!, { still: true, seed: 11, scale: 1.7, levels: 6, cell: 5, width: 2.4, color: "rgba(230,235,220,.9)" });
    return () => { k1(); k2(); };
  }, []);
  return (
    <div className="topo" aria-hidden="true">
      <canvas ref={a} /><canvas ref={b} />
      <Plus className="topo-plus" />
      <svg className="topo-sq" viewBox="0 0 160 760">{[[60, 10, 10], [118, 60, 14], [96, 106, 8], [82, 560, 16], [130, 590, 12], [150, 640, 9], [40, 610, 8], [104, 690, 14], [120, 740, 10], [0, 520, 7]].map(([x, y, s], i) => <rect key={i} x={x} y={y} width={s} height={s} transform={`rotate(${i % 3 === 0 ? 30 : 0} ${x + s / 2} ${y + s / 2})`} />)}</svg>
    </div>
  );
}

/* ---------- shell ---------- */
const LS = { ui: "saddlecut-ui-v1", tags: "saddlecut-tags-v1", cart: "saddlecut-cart-v1" };

export default function Site({ engraveFamily }: { engraveFamily: string }) {
  FAMILY = engraveFamily;
  const root = useRef<HTMLDivElement>(null);
  const [screen, setScreen] = useState<Screen>("home");
  const [wIdx, setWIdx] = useState(0);
  const [pIdx, setPIdx] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [contact, setContact] = useState({ name: "", reach: "", notes: "" });
  const [sentSummary, setSentSummary] = useState("");
  const [flow, setFlow] = useState<"wallet" | "tags">("wallet");
  const [fontReady, setFontReady] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const st = useTags();

  // restore from the URL and storage
  useEffect(() => {
    const s = SCREEN_OF[new URLSearchParams(location.search).get("s") ?? ""] ?? "home";
    setScreen(s === "sent" ? "home" : s);
    if (s === "tt" || s === "tl") setFlow("tags");
    try {
      const u = JSON.parse(localStorage.getItem(LS.ui) || "null");
      if (u) { if (Number.isInteger(u.wIdx) && u.wIdx >= 0 && u.wIdx < MODELS.length) setWIdx(u.wIdx); if (Array.isArray(u.picks)) setPicks(u.picks.filter((p: unknown) => typeof p === "string" && findLeather(p)).slice(0, 2)); if (u.contact) setContact({ name: String(u.contact.name ?? ""), reach: String(u.contact.reach ?? ""), notes: String(u.contact.notes ?? "") }); }
      const t = JSON.parse(localStorage.getItem(LS.tags) || "null");
      if (t && Array.isArray(t.tags) && t.tags.length) { st.setTags(t.tags.slice(0, 8).map((x: Partial<TagVals>) => ({ ...blankTag(), ...Object.fromEntries(TAG_FIELDS.map((f) => [f.key, String(x?.[f.key] ?? "").slice(0, f.maxLen)])) }))); if (findLeather(t.leather)) st.setLeather(t.leather); if (MARKS.some((m) => m.key === t.mark)) st.setMark(t.mark); }
      const c = JSON.parse(localStorage.getItem(LS.cart) || "[]");
      if (Array.isArray(c)) setItems(c.filter((i: Item) => (i.kind === "wallet" && MODELS.some((m) => m.name === i.model)) || (i.kind === "tags" && findLeather(i.leather))).slice(0, 10));
    } catch { /* ignore */ }
    setHydrated(true);
    const onPop = () => { const n = SCREEN_OF[new URLSearchParams(location.search).get("s") ?? ""] ?? "home"; setScreen(n === "sent" ? "home" : n); scrollTo(0, 0); };
    addEventListener("popstate", onPop);
    document.fonts?.ready.then(() => setFontReady((v) => v + 1));
    document.fonts?.load(`600 12px ${engraveFamily}`).then(() => setFontReady((v) => v + 1)).catch(() => {});
    return () => removeEventListener("popstate", onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { if (hydrated) try { localStorage.setItem(LS.ui, JSON.stringify({ wIdx, picks, contact })); } catch { /* */ } }, [hydrated, wIdx, picks, contact]);
  useEffect(() => { if (hydrated) try { localStorage.setItem(LS.tags, JSON.stringify({ tags: st.tags, leather: st.leather, mark: st.mark })); } catch { /* */ } }, [hydrated, st.tags, st.leather, st.mark]);
  useEffect(() => { if (hydrated) try { localStorage.setItem(LS.cart, JSON.stringify(items)); } catch { /* */ } }, [hydrated, items]);

  // reveal every [data-reveal] block of the current screen
  useEffect(() => revealKit(root.current!), [screen]);

  const go = useCallback((s: Screen) => {
    setScreen(s);
    if (s === "w" || s === "l") setFlow("wallet");
    if (s === "tt" || s === "tl") setFlow("tags");
    scrollTo(0, 0);
    const q = URL_OF[s] ? `?s=${URL_OF[s]}` : location.pathname;
    const now = location.search || location.pathname;
    if (q !== now) history.pushState({ saddlecut: s }, "", q); else history.replaceState({ saddlecut: s }, "", q);
  }, []);

  const tagsFlow = screen === "tt" || screen === "tl" || (screen === "cart" && flow === "tags");
  const steps = tagsFlow ? (["tt", "tl", "cart"] as Screen[]) : (["w", "l", "cart"] as Screen[]);
  const at = steps.indexOf(screen);
  const isHome = screen === "home" || screen === "sent";
  const family = engraveFamily;

  return (
    <div className="saddlecut" ref={root} id="top" data-font={fontReady}>
      <style>{revealKitCss(".saddlecut") + stitchCss({ scope: ".saddlecut", hover: ".back-start:hover,.cta:hover,.ghost:hover,.home-cta:hover,.rail-cta:hover,.rail-cta:focus-visible", idle: ".rail-cta", idleArrow: ".rail-cta .rail-cta-arrow", delay: 1.6 }) + `.saddlecut .rail-cta:not(.is-primary) .stitch,.saddlecut .rail-cta:not(.is-primary) .rail-cta-arrow{animation-delay:2.4s}.saddlecut .rail-cta:hover .rail-cta-arrow{animation:none;transform:translateX(5px)}`}</style>
      <Topo />
      <div className="frame">
        <aside className="rail" data-reveal>
          <button type="button" className="rail-mark" onClick={() => go("home")} aria-label="Saddlecut, home"><span className="rv-fade" style={I(0)}><Wordmark /></span></button>
          <div className="rail-tag rv-type" style={I(1)}>{BRAND.tagLines.map((l, i) => <span key={l}>{l}{i < 2 && <br />}</span>)}</div>
          <div className="rail-mid">
            {isHome && <>
              <button type="button" className="rail-cta is-primary rv-fade" style={I(2)} onClick={() => go("w")}><span className="rail-cta-label"><span className="rail-long">START YOUR<br />CUSTOM WALLET<br />ORDER</span><span className="rail-short">WALLET</span></span><span className="rail-cta-arrow" aria-hidden="true">{"\u2192"}</span><Stitch /></button>
              <button type="button" className="rail-cta rv-fade" style={I(3)} onClick={() => go("tt")}><span className="rail-cta-label"><span className="rail-long">START YOUR<br />CUSTOM LUGGAGE<br />TAG ORDER</span><span className="rail-short">TAGS</span></span><span className="rail-cta-arrow" aria-hidden="true">{"\u2192"}</span><Stitch /></button>
              {items.length > 0 && <button type="button" className="rail-order rv-fade" style={I(3)} onClick={() => go("cart")}><span className="rail-long">YOUR ORDER {"\u00b7"} {items.length}</span><span className="rail-short">ORDER {items.length}</span><span aria-hidden="true">{"\u2192"}</span></button>}
              <a className="rail-link muted rv-line-b rail-ig" style={I(1)} href="#top"><span className="rv-fade" style={I(3)}>INSTAGRAM (SAMPLE)</span> <span className="rv-fade" style={I(3)}>{"\u2197"}</span></a>
            </>}
            {at >= 0 && <button type="button" className="rail-back" onClick={() => go("home")}><span aria-hidden="true">{"\u2190"}</span> BACK TO START</button>}
            {at >= 0 && [tagsFlow ? "TAGS" : "WALLET", "LEATHER", "ORDER"].map((label, k) => {
              const on = k === at, done = k < at;
              return <button type="button" key={label} className={`rail-step${on ? " is-active" : ""}`} disabled={!done} style={{ cursor: done ? "pointer" : "default" }} onClick={() => done && go(steps[k])}>
                <span className="rail-step-num" style={{ color: on ? "var(--acc)" : done ? "var(--text-2)" : "var(--faint)" }}>{String(k + 1).padStart(2, "0")}</span>
                <span className="rail-step-label" style={{ color: on ? "var(--text)" : done ? "var(--muted)" : "var(--faint)" }}>{label}</span></button>;
            })}
          </div>
          <div className="rail-foot rv-fade" style={I(4)}>{BRAND.foot.map((l, i) => <span key={l}>{l}{i < 2 && <br />}</span>)}</div>
        </aside>
        <main className="main" key={screen}>
          {screen === "home" && <Home go={go} />}
          {screen === "w" && <WalletStep go={go} wIdx={wIdx} setWIdx={(i) => { setWIdx(i); setPIdx(0); }} pIdx={pIdx} setPIdx={setPIdx} />}
          {screen === "l" && <LeatherStep go={go} wIdx={wIdx} pIdx={pIdx} picks={picks} setPicks={setPicks} onAdd={() => { if (!picks.length) return; setItems((it) => (it.length >= 10 ? it : [...it, { id: uid(), kind: "wallet", model: MODELS[wIdx].name, leathers: picks }])); setPicks([]); go("cart"); }} />}
          {screen === "tt" && <TagStep go={go} st={st} family={family} />}
          {screen === "tl" && <TagLeatherStep go={go} st={st} family={family} onAdd={() => { if (!st.leather) return; setItems((it) => (it.length >= 10 ? it : [...it, { id: uid(), kind: "tags", leather: st.leather!, mark: st.mark, tags: st.tags.map((t) => ({ ...t })) }])); st.reset(); go("cart"); }} />}
          {screen === "cart" && <Order go={go} items={items} remove={(id) => setItems((it) => it.filter((i) => i.id !== id))} family={family} contact={contact} setContact={setContact} onSent={(s) => { setSentSummary(s); setItems([]); go("sent"); }} />}
          {screen === "sent" && <Sent name={contact.name} summary={sentSummary} go={go} />}
        </main>
      </div>
    </div>
  );
}
