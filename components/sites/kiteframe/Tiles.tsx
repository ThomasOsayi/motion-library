import { Mark } from "./Mark";

/* Eight index tiles. Every illustration is drawn here from scratch for Kiteframe. */

const Node = ({ c }: { c: string }) => <i className={`kf-node ${c}`} />;

function Framework() {
  return (
    <div className="kf-vis kf-vis--fw">
      <div className="kf-fw-sq">
        <svg className="kf-fw-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 0 L0 42 L50 100 L100 42 Z M0 42 H100 M50 0 V100" />
        </svg>
        <svg className="kf-fw-sketch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="s1" pathLength={1} d="M56 2 C80 -2 104 14 96 34 M96 34 l-8 -5 M96 34 l3 -9" />
          <path className="s2" pathLength={1} d="M94 50 C96 78 74 98 58 98 C46 98 34 90 40 80 M58 98 l-4 -9 M58 98 l9 -4" />
        </svg>
        <Node c="n1" /><Node c="n2" /><Node c="n3" /><Node c="n4" />
      </div>
    </div>
  );
}

const QUOTE = "M9 0h9v12C18 23 13 31 3 34l-2-4c5-2 8-6 8-11H0V0Z M33 0h9v12c0 11-5 19-15 22l-2-4c5-2 8-6 8-11h-9V0Z";

function Voice() {
  return (
    <div className="kf-vis kf-vis--vt">
      <svg className="kf-q l" viewBox="-1 -1 44 37" aria-hidden="true"><path d={QUOTE} transform="rotate(180 21 17.5)" /></svg>
      <svg className="kf-q r" viewBox="-1 -1 44 37" aria-hidden="true"><path d={QUOTE} transform="rotate(180 21 17.5)" /></svg>
    </div>
  );
}

function Logo() {
  return (
    <div className="kf-vis kf-vis--logo">
      <Mark className="kf-logo-mark" />
    </div>
  );
}

function Typography() {
  return (
    <div className="kf-vis kf-vis--type">
      <div className="kf-type-sq">
        <svg className="kf-aa" viewBox="0 0 196 110" aria-hidden="true">
          <text x="194" y="104" textAnchor="end">Aa</text>
        </svg>
      </div>
    </div>
  );
}

function Iconography() {
  return (
    <div className="kf-vis kf-vis--icon">
      <div className="kf-icon-sq">
        <svg className="kf-lock" viewBox="-1 -1 66 82" aria-hidden="true">
          <path d="M14 36V24a18 18 0 0 1 36 0v12h-7V24a11 11 0 0 0-22 0v12Z" />
          <path fillRule="evenodd" d="M12 34h40a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8Z M32 48a6 6 0 0 0-3 11.2V66h6v-6.8A6 6 0 0 0 32 48Z" />
        </svg>
      </div>
    </div>
  );
}

const KITE = "M50 8 L86 46 L50 92 L14 46 Z";

function Color() {
  return (
    <div className="kf-vis kf-vis--color">
      <div className="kf-color-sq">
        <div className="kf-color-in">
          <div className="kf-cb b1"><svg viewBox="0 0 100 100" aria-hidden="true"><path d={KITE} /></svg></div>
          <div className="kf-cb b2"><svg viewBox="0 0 100 100" aria-hidden="true"><path d={KITE} /></svg></div>
        </div>
      </div>
    </div>
  );
}

function Imagery() {
  return (
    <div className="kf-vis kf-vis--img">
      <div className="kf-img-sq">
        <div className="kf-pic">
          <div className="kf-pic-in">
            <div className="kf-sky" data-sky>
              <svg className="kf-orb sun" viewBox="-2 -2 104 104" aria-hidden="true"><circle cx="50" cy="50" r="48" /></svg>
              <svg className="kf-orb moon" viewBox="-2 -2 104 104" aria-hidden="true"><path d="M62 2A48 48 0 1 0 98 62 38 38 0 0 1 62 2Z" /></svg>
            </div>
            <svg className="kf-hills" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-2 62V40L20 14l14 16L58 2l44 40v20Z" />
            </svg>
          </div>
          <div className="kf-pic-border" />
        </div>
      </div>
    </div>
  );
}

function Motion() {
  return (
    <div className="kf-vis kf-vis--mo">
      <i className="kf-tan t1" />
      <i className="kf-tan t2" />
      <Node c="p1" /><Node c="p2" /><Node c="p3" /><Node c="p4" />
      <div className="kf-mo-box">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path data-curve d="M0 100 C25 100 70 0 100 0" />
        </svg>
      </div>
    </div>
  );
}

export const TILES = [
  { key: "framework", title: "Framework", Vis: Framework },
  { key: "voice", title: "Voice & Tone", Vis: Voice },
  { key: "logo", title: "Logo", Vis: Logo },
  { key: "type", title: "Typography", Vis: Typography },
  { key: "icon", title: "Iconography", Vis: Iconography },
  { key: "color", title: "Color", Vis: Color },
  { key: "img", title: "Imagery", Vis: Imagery },
  { key: "motion", title: "Motion", Vis: Motion },
] as const;
