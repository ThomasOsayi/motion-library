/* Static fallback (reduced motion or no WebGL): the same story as plain scrolling sections. */
import { BEATS, STAGES, TRACKS } from "./content";

const GROUPS: { stage: number; cls: string }[] = [
  { stage: 1, cls: "st-1" }, { stage: 1.5, cls: "st-2" }, { stage: 3, cls: "st-3" }, { stage: 4, cls: "st-4" },
];

export function Static() {
  return (
    <div className="nullpoint is-static">
      <header className="nps-head"><span className="nps-logo">nullpoint</span><span className="nps-tag">{STAGES.map((s) => s.label).join("  /  ")}</span></header>
      {GROUPS.map((g) => (
        <section key={g.stage} className={`nps-sec ${g.cls}`}>
          {BEATS.filter((b) => b.stage === g.stage).map((b) => (
            <div key={b.id} className={`np-beat is-in static pos-${b.pos} tone-${b.tone ?? "ink"}`}>
              {b.lines.map((l, i) => (
                <div key={i} className={`np-line${l.italic ? " is-it" : ""}`} style={{ ["--s" as string]: l.size, ["--in" as string]: l.indent ?? 0 }}>
                  {l.c && <span className="np-cap">{l.c}</span>}<span className="np-w">{l.w}</span>
                </div>
              ))}
            </div>
          ))}
        </section>
      ))}
      <section className="nps-sec st-5">
        <div className="nps-word">nullpoint</div>
        <ul className="nps-tracks">{TRACKS.map((t) => <li key={t.t}><b>{t.t}</b><span>{t.d}</span><em>{t.tag}</em></li>)}</ul>
        <a className="nps-cta" href="#">Join the Cohort</a>
        <p className="nps-credit">Design replica of why.zero.university for study. Nullpoint Academy is fictional; all names, prices and copy are sample content.</p>
      </section>
    </div>
  );
}
