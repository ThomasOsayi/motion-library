/* Nullpoint Academy: all copy is original sample content. */

export const BRAND = "Nullpoint Academy";
export const STAGES = [
  { id: "stage1", label: "-100 NP" },
  { id: "stage2", label: "-75 NP" },
  { id: "stage3", label: "-50 NP" },
  { id: "stage4", label: "-25 NP" },
  { id: "stage5", label: "0 NP" },
] as const;

/* Big story words: `c` is a script capital that sits behind the serif word, `w` the serif rest.
   Positions are in viewport units of a 16:10 frame, re-flowed for phones in CSS. */
export type Line = { c?: string; w: string; size: number; indent?: number; italic?: boolean };
export type Beat = {
  id: string; stage: number; from: number; to: number;
  pos: "center" | "tl" | "br" | "bl" | "tr" | "lc" | "rc";
  lines: Line[]; tone?: "ink" | "glow" | "white" | "deep";
};

export const BEATS: Beat[] = [
  // stage 1 (light, green hand)
  { id: "s1a", stage: 1, from: -0.1, to: 0.12, pos: "center", tone: "ink", lines: [{ w: "You", size: 1, indent: 0.42 }, { c: "T", w: "rusted", size: 1.1 }] },
  { id: "s1b", stage: 1, from: 0.2, to: 0.5, pos: "tl", tone: "ink", lines: [{ c: "C", w: "redentials", size: 0.95 }, { w: "would", size: 0.62, indent: 0.5 }] },
  { id: "s1c", stage: 1, from: 0.3, to: 0.53, pos: "br", tone: "ink", lines: [{ w: "open", size: 0.62, indent: 0.42 }, { c: "D", w: "oors", size: 1.05 }] },
  { id: "s1d", stage: 1, from: 0.58, to: 0.84, pos: "center", tone: "ink", lines: [{ c: "the", w: "WAY", size: 1.15 }] },
  // gate 1 to 2 (white on white)
  { id: "g12", stage: 1.5, from: 0, to: 1, pos: "center", tone: "white", lines: [{ w: "It was", size: 0.5, indent: 0.1, italic: true }, { c: "N", w: "oise", size: 1.35 }] },
  // stage 3 (dark green, glowing)
  { id: "s3a", stage: 3, from: 0.04, to: 0.24, pos: "bl", tone: "glow", lines: [{ w: "Tuition", size: 0.72 }, { c: "s", w: "ells", size: 1.15, indent: 0.22, italic: true }] },
  { id: "s3b", stage: 3, from: 0.27, to: 0.38, pos: "center", tone: "glow", lines: [{ c: "P", w: "roof", size: 1.35 }] },
  { id: "s3c", stage: 3, from: 0.41, to: 0.6, pos: "tl", tone: "glow", lines: [{ w: "but", size: 0.62 }, { w: "Teams", size: 0.72 }] },
  { id: "s3d", stage: 3, from: 0.47, to: 0.6, pos: "br", tone: "glow", lines: [{ w: "want", size: 0.5, indent: 0.5 }, { c: "S", w: "omeone", size: 0.85 }] },
  { id: "s3e", stage: 3, from: 0.62, to: 0.72, pos: "center", tone: "glow", lines: [{ w: "who can", size: 0.8 }, { w: "ship the", size: 0.6, indent: 0.3 }] },
  { id: "s3f", stage: 3, from: 0.73, to: 0.82, pos: "center", tone: "glow", lines: [{ c: "W", w: "ork", size: 1.4 }] },
  { id: "s3g", stage: 3, from: 0.83, to: 0.9, pos: "center", tone: "glow", lines: [{ w: "notice the", size: 0.55, indent: 0.3 }, { c: "G", w: "ap", size: 1.2 }] },
  { id: "s3h", stage: 3, from: 0.92, to: 1.2, pos: "tl", tone: "glow", lines: [{ w: "and that's", size: 0.62 }, { c: "W", w: "hy", size: 1.15, indent: 0.04 }] },
  { id: "s3i", stage: 3, from: 0.955, to: 1.2, pos: "br", tone: "glow", lines: [{ w: "we had", size: 0.62 }, { w: "to", size: 0.62, italic: true }, { c: "S", w: "tart", size: 1.15, indent: 0.28 }] },
  // stage 4 (clouds)
  { id: "s4a", stage: 4, from: 0.0, to: 0.11, pos: "center", tone: "deep", lines: [{ c: "I", w: "ntroducing", size: 0.85 }] },
  { id: "s4c", stage: 4, from: 0.33, to: 0.46, pos: "tl", tone: "deep", lines: [{ c: "R", w: "eal", size: 0.8, italic: true }, { w: "briefs", size: 1.0, indent: 0.36 }, { w: "from teams", size: 0.6, indent: 0.5 }] },
  { id: "s4d", stage: 4, from: 0.48, to: 0.6, pos: "tl", tone: "deep", lines: [{ c: "R", w: "eal", size: 0.8, italic: true }, { w: "tools", size: 1.0, indent: 0.4 }, { w: "crews use daily", size: 0.6, indent: 0.36 }] },
  { id: "s4e", stage: 4, from: 0.62, to: 0.74, pos: "tl", tone: "deep", lines: [{ c: "R", w: "eal", size: 0.8, italic: true }, { w: "skills", size: 1.0, indent: 0.36 }, { w: "hiring leads want", size: 0.6, indent: 0.3 }] },
  { id: "s4f", stage: 4, from: 0.76, to: 0.9, pos: "tl", tone: "deep", lines: [{ w: "GET", size: 0.55 }, { c: "P", w: "laced into", size: 1.0, indent: 0.18 }, { w: "the roles that matter", size: 0.6, indent: 0.3 }] },
];

/* Stats printed on the glass shards in stage 2 (sample figures, invented for the replica). */
export const SHARD_STATS = [
  { big: "58%", small: "of new hires say their degree never came up at work" },
  { big: "1 in 3", small: "graduates start in a role unrelated to what they studied" },
  { big: "4 yrs", small: "the average wait before the first real brief" },
  { big: "71%", small: "of hiring teams now ask for a portfolio first" },
  { big: "2.4x", small: "more callbacks for candidates with shipped work" },
  { big: "40%", small: "of syllabi lag the tools teams actually use" },
];

/* Clipping cards in the stage 3 paper storm: fictional people, fictional quotes. */
export const CLIPPINGS = [
  { q: "I have never once asked a designer where they studied. I ask what they made.", who: "Mara Ellison", role: "Studio lead, Fieldnote" },
  { q: "Show me the thing you shipped and the mess you cleaned up after.", who: "Theo Brandt", role: "CTO, Harbor Labs" },
  { q: "Half our best engineers came in through side projects, not transcripts.", who: "Ines Okafor", role: "Head of talent, Quill" },
  { q: "The interview is a brief. Always has been.", who: "Jonah Reyes", role: "Founder, Northbeam" },
  { q: "What matters is whether you can do the work on day one.", who: "Priya Raman", role: "VP Product, Lumen" },
  { q: "We stopped reading the education section in 2024.", who: "Sam Kowal", role: "Recruiting, Copperline" },
];

export const TRACKS = [
  { t: "Product Design", d: "Redesign a checkout that loses a third of its carts.", tag: "6 weeks" },
  { t: "Data Analysis", d: "Forecast weekly demand for a sneaker launch.", tag: "5 weeks" },
  { t: "Growth Marketing", d: "Win back lapsed subscribers for a music app.", tag: "4 weeks" },
  { t: "Frontend", d: "Ship an accessible booking flow for a clinic.", tag: "6 weeks" },
  { t: "AI Product", d: "Prototype a draft assistant for long emails.", tag: "5 weeks" },
];

export const MENU = [
  { label: "Why Nullpoint", href: "#" },
  { label: "Tracks", href: "#" },
  { label: "Letters", href: "#" },
  { label: "Join the cohort", href: "#" },
];

export const COIN_GLYPHS = ["N", "Q", "H", "L", "C", "F", "B", "K", "M", "P", "V", "R"];
