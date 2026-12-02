import Link from "next/link";
import { REPLICAS } from "@/lib/library";
import "./library.css";

export default function Library() {
  return (
    <div className="lib">
      <header className="lib-head">
        <span className="lib-mark">Motion Library</span>
        <span className="lib-count">{String(REPLICAS.length).padStart(2, "0")} replicas</span>
      </header>

      <section className="lib-hero">
        <h1>
          Award-level UI,
          <br />
          <em>rebuilt to reuse.</em>
        </h1>
        <p>
          Each entry recreates the layout, scroll choreography and transitions of a site we admire. Brand, copy and
          photography are swapped out, so every build is a clean starting point for client work.
        </p>
      </section>

      <ol className="lib-list">
        {REPLICAS.map((r, i) => (
          <li key={r.slug}>
            <Link href={`/sites/${r.slug}`} className="lib-row">
              <span className="lib-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="lib-thumb">
                <img src={r.thumb} alt={`${r.name} preview`} />
              </div>
              <div className="lib-info">
                <h2>{r.name}</h2>
                <div className="lib-meta">
                  <span>{r.category}</span>
                  <span>Ref: {new URL(r.reference).hostname.replace("www.", "")}</span>
                  <span>{r.stack.join(" · ")}</span>
                </div>
                <ul className="lib-tags">
                  {r.techniques.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <span className="lib-go" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ol>

      <footer className="lib-foot">
        <span>Internal reference library</span>
        <span>Photography via Unsplash</span>
      </footer>
    </div>
  );
}
