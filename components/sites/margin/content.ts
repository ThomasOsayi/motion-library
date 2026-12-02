// All copy for the Margin replica. Original text written for this library; structure mirrors the reference.

export type Hl = "magenta" | "green" | "lime";

export const BRAND = "Margin";
export const CLI_PKG = "@margin-press/cli";

export const TOC = [
  { label: "Quickstart", href: "#quickstart" },
  { label: "Product", href: "#product" },
  { label: "About", href: "#agents" },
  { label: "Playbook", href: "#studio" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQs", href: "#faqs" },
];

/** A link line: the first `mark` chars are highlighted, the rest is plain. */
export type LinkLine = { mark: string; rest: string; hl: Hl };

export const PRODUCT: { n: number; lead: string; body: string; links: LinkLine[] }[] = [
  {
    n: 1,
    lead: "Agent native CMS",
    body:
      "Every workspace ships an MCP endpoint. Agents receive the schema, the house style that applies and real examples before they draft, and every write is validated. Agents propose; a person can keep the publish button.",
    links: [
      { mark: "Why we", rest: " made the editor speak MCP", hl: "magenta" },
      { mark: "Open it", rest: " in Studio", hl: "green" },
    ],
  },
  {
    n: 2,
    lead: "Self writing campaigns",
    body:
      "A publish fires a webhook, so your static pages rebuild the moment the copy changes. Optional cookie-free metrics, tied to entries and blocks, point at what an agent could sharpen next. The agent drafts the change with the numbers attached, and a person signs it off.",
    links: [
      { mark: "Rebuilding", rest: " a static site on every publish", hl: "green" },
      { mark: "Cookie-free reading", rest: " metrics, a proposal", hl: "lime" },
      { mark: "Open it", rest: " in Studio", hl: "magenta" },
    ],
  },
  {
    n: 3,
    lead: "Assembling stories",
    body:
      "Pages stack typed blocks, fragments hold the parts many pages reuse, and sections and tags group entries. Each tag can carry style notes, so an agent drafting a recipe gets the rules for recipes.",
    links: [
      { mark: "Blocks", rest: " and fragments, or how a page is assembled", hl: "lime" },
      { mark: "Open it", rest: " in Studio", hl: "magenta" },
    ],
  },
  {
    n: 4,
    lead: "On authorship",
    body:
      "Humans remain the authors. Agents quote the revision they opened and edit on top of it, and their changes remain drafts until a person checks and publishes them. Nothing generates when a visitor loads a page.",
    links: [
      { mark: "Why we", rest: " made the editor speak MCP", hl: "magenta" },
      { mark: "Open it", rest: " in Studio", hl: "green" },
    ],
  },
];

/* ---------- ASCII tables ---------- */

function wrap(text: string, width: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + " " + w).length <= width) cur += " " + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [""];
}

/** Builds a +---+ / | x | table. `widths` are the inner column widths. */
export function asciiTable(widths: number[], head: string[], rows: string[][]): string {
  const rule = "+" + widths.map((w) => "-".repeat(w)).join("+") + "+";
  const line = (cells: string[], first: boolean) =>
    cells
      .map((c, i) => {
        const pad = i === 0 && !first ? "" : " ";
        return (pad + c).padEnd(widths[i], " ").slice(0, widths[i]);
      })
      .map((c, i) => (i === 0 ? "|" : "|") + c)
      .join("") + "|";
  const out = [rule, line(head, true), rule];
  rows.forEach((r, ri) => {
    const wrapped = r.map((c, i) => wrap(c, widths[i] - 2));
    const h = Math.max(...wrapped.map((w) => w.length));
    for (let k = 0; k < h; k++) out.push(line(wrapped.map((w) => w[k] ?? ""), false));
    if (ri < rows.length - 1 && h > 1) out.push(rule);
  });
  out.push(rule);
  return out.join("\n");
}

export const QUICK_TABLE = asciiTable(
  [20, 20],
  ["HEADER", "VALUE"],
  [
    ["Setup", "2 min"],
    ["Hosting", "self/managed"],
    ["SCHEMAS", "TYPED"],
    ["DRAFTS", "VERSIONED"],
    ["WRITES", "CHECKED"],
    ["READS", "CACHED"],
  ]
);

export const CLI_TABLE = asciiTable(
  [20, 20],
  ["COMMAND", "DOES"],
  [
    ["login", "authenticate"],
    ["init", "link a folder"],
    ["link", "MCP setup"],
    ["push", "send schemas"],
    ["hooks add", "rebuild hook"],
    ["metrics", "opt-in stats"],
  ]
);

export const PRICING_ROWS: string[][] = [
  ["Site plan", "$9 base per site a month + usage", "Free while you build. Once it is live, the base fee covers $5 of usage, then you pay only for what it uses."],
  ["Enterprise", "Custom · Yearly agreement", "Limits set per agreement, a dedicated database, SSO and an uptime guarantee."],
  ["Self host", "Custom · Licence by request", "Margin on your own cloud account, under a licence agreed with us. You run it, update it and back it up."],
  ["AI", "$12 per 250 credits", "Or plug in your own model key, free on every plan"],
];

/** Pricing table: rule after every row, matching the reference's boxed layout. */
export const PRICING_TABLE = (() => {
  const widths = [14, 32, 54];
  const rule = "+" + widths.map((w) => "-".repeat(w)).join("+") + "+";
  const cell = (c: string, i: number, lead: boolean) => ((i === 0 && !lead ? "" : " ") + c).padEnd(widths[i], " ");
  const out = [rule, "|" + ["Plan", "Price", "What you get"].map((c, i) => cell(c, i, true)).join("|") + "|", rule];
  for (const r of PRICING_ROWS) {
    const w = r.map((c, i) => wrap(c, widths[i] - 2));
    const h = Math.max(...w.map((x) => x.length));
    for (let k = 0; k < h; k++) out.push("|" + w.map((x, i) => cell(x[k] ?? "", i, false)).join("|") + "|");
    out.push(rule);
  }
  return out.join("\n");
})();

/** Narrow two-column variant for phones. */
export const PRICING_TABLE_MOBILE = (() => {
  const widths = [8, 22];
  const rule = "+" + widths.map((w) => "-".repeat(w)).join("+") + "+";
  const out = [rule];
  const labels = ["Plan", "Price", "Gets"];
  PRICING_ROWS.forEach((r) => {
    r.forEach((c, i) => {
      const lines = wrap(c, widths[1] - 2);
      lines.forEach((l, k) => out.push("|" + (k === 0 ? labels[i] : "").padEnd(widths[0]) + "| " + l.padEnd(widths[1] - 1) + "|"));
    });
    out.push(rule);
  });
  return out.join("\n");
})();

/* ---------- Agents ---------- */

export const AGENTS = [
  {
    key: "w",
    label: ".w",
    title: ["Writer", "agent."],
    art: String.raw`        +-- "hey, quick one"      ← loose
        +-- "We are delighted…"   ← formal
        +-- "5 fixes for your…"   ← sharp
       /
 [o_o]>✎_______________
      ~ house style, always ~
==================================
 WRITER AGENT
 style skills · tag notes · drafts`,
    paras: [
      { lead: "Voice from skills", body: "Style skills, section guides and each tag's own writing notes arrive with every single job. Words a skill forbids are refused when the agent writes." },
      { lead: "Validated before saving", body: "The agent checks a draft against the schema before it writes: required fields, limits, permitted blocks. Problems come back before anything is stored." },
      { lead: "Edits from the open revision", body: "Each edit names the revision it started from. If someone changed the entry since, the write is refused rather than replacing their work." },
    ],
    links: [
      { mark: "House", rest: " voice.", hl: "magenta" as Hl },
      { mark: "Schema", rest: " checks.", hl: "green" as Hl },
      { mark: "Using", rest: " the writer agent.", hl: "lime" as Hl },
    ],
    notes: [
      { mark: "Section rules", rest: " first, then tag, then topic.", hl: "green" as Hl },
      { mark: "Publishing can", rest: " stay with a person.", hl: "lime" as Hl },
    ],
  },
  {
    key: "t",
    label: "t.",
    title: ["Tuner", "agent."],
    art: String.raw`                   .-*  lift ↑
               .-*
           .-*
 [◔_◔]   ← scanning every block
  +-----+
  |  ▤  |  routes · referrers · goals
  +-----+
 no cookies ✓   by revision ✓
==================================
 TUNER AGENT
 metrics · drafts with numbers`,
    paras: [
      { lead: "Metrics tied to entries", body: "The optional counter tallies reads per entry, revision and block, with no cookies. Reports cover pages, blocks, routes, referrers and goals." },
      { lead: "Drafts with numbers", body: "The agent reads ranked openings, such as a block few visitors scroll to or a button few press, and drafts an edit that quotes the figures. It never publishes it." },
    ],
    links: [
      { mark: "Metrics", rest: " engine.", hl: "magenta" as Hl },
      { mark: "Refinement", rest: " loops.", hl: "green" as Hl },
      { mark: "Using", rest: " the tuner agent.", hl: "lime" as Hl },
    ],
    notes: [
      { mark: "Off until", rest: " an owner switches it on.", hl: "green" as Hl },
      { mark: "Results", rest: " of agent edits, per revision.", hl: "lime" as Hl },
    ],
  },
  {
    key: "m",
    label: "m.",
    title: ["Maker", "agent."],
    art: String.raw`    .--------.
   /________/|   ← toolbox
 [•_•]/⚒   |/
   +--------+
   | ▭ ▭ ▭  |  ← assembling blocks…
   +--------+
==================================
 MAKER AGENT
 your components · your hosting`,
    paras: [
      { lead: "Components from schemas", body: "Linked over MCP, your coding agent reads the block schemas and writes a component for each type in your frontend. Your site keeps its own code and hosting." },
      { lead: "Pages from blocks", body: "Pages stack typed blocks and shared fragments. The CLI sends schemas and entries from a local folder, and publishing pings your build hook so a static site rebuilds." },
      { lead: "New blocks on brand", body: "When a page needs a section your blocks don't cover, the agent drafts a new block schema and its component, following your style skills and current components. A person reviews the schema before it ships." },
    ],
    links: [
      { mark: "Block", rest: " schemas.", hl: "magenta" as Hl },
      { mark: "Publish", rest: " hooks.", hl: "green" as Hl },
      { mark: "Using", rest: " the maker agent.", hl: "lime" as Hl },
    ],
    notes: [
      { mark: "A dry", rest: " run lists every change before a push.", hl: "green" as Hl },
      { mark: "Static sites", rest: " rebuild on publish.", hl: "lime" as Hl },
    ],
  },
];

/* ---------- Studio mock ---------- */

export type Entry = { title: string; cat: string; date: string; status: "Draft" | "Published"; slug: string };

export const ENTRIES: Entry[] = [
  { title: "Letting the tuner agent improve pages from reading data", cat: "Guides", date: "12 Nov 2026", status: "Draft", slug: "letting-the-tuner-agent-improve-pages" },
  { title: "Letting the writer agent draft in your house voice", cat: "Guides", date: "12 Nov 2026", status: "Published", slug: "letting-the-writer-agent-draft-in-your-house-voice" },
  { title: "Why copy lives in Markdown and components live in your repo", cat: "Ideas", date: "11 Nov 2026", status: "Published", slug: "why-copy-lives-in-markdown" },
  { title: "Building a help bot on your published entries", cat: "Guides", date: "10 Nov 2026", status: "Published", slug: "building-a-help-bot" },
  { title: "What happens to an entry when you publish", cat: "Notes", date: "6 Nov 2026", status: "Published", slug: "what-happens-when-you-publish" },
  { title: "Making a site legible to agents", cat: "Guides", date: "22 Oct 2026", status: "Published", slug: "making-a-site-legible-to-agents" },
  { title: "Cookie-free reading metrics, a proposal", cat: "Notes", date: "3 Oct 2026", status: "Published", slug: "cookie-free-reading-metrics" },
  { title: "Blocks and fragments, or how a page is assembled", cat: "Notes", date: "19 Sep 2026", status: "Published", slug: "blocks-and-fragments" },
  { title: "Why we made the editor speak MCP", cat: "Ideas", date: "28 Aug 2026", status: "Published", slug: "why-we-made-the-editor-speak-mcp" },
];

export const STUDIO_TABS = ["Outline", "Design", "Review", "Glossary", "Assets", "Search", "Metrics", "Help"];

export const STUDIO_NAV: { group: string; items: { label: string; icon: string; more?: boolean }[] }[] = [
  {
    group: "Site",
    items: [
      { label: "Home", icon: "home" },
      { label: "Pricing page", icon: "doc" },
      { label: "Pages", icon: "stack", more: true },
      { label: "Fragments", icon: "puzzle", more: true },
      { label: "Plans", icon: "card", more: true },
      { label: "Settings", icon: "gear" },
      { label: "Legal", icon: "shield", more: true },
    ],
  },
  {
    group: "Journal",
    items: [
      { label: "Entries", icon: "list", more: true },
      { label: "Drafts", icon: "doc", more: true },
      { label: "By section", icon: "tag", more: true },
      { label: "Sections", icon: "tag", more: true },
      { label: "Tags", icon: "hash", more: true },
    ],
  },
  {
    group: "Changelog",
    items: [
      { label: "Entries", icon: "rocket", more: true },
      { label: "Breaking", icon: "warn", more: true },
      { label: "Areas", icon: "stack", more: true },
    ],
  },
];

/* ---------- FAQs ---------- */

export type Faq = { m: string; q: string; a: { lead?: string; body: string }[] };

export const FAQ_INTRO = [
  "Brief answers about running Margin, how agents work inside it and what it keeps.",
  "The handbook in the source repository goes deeper on each, and llms.txt points to it.",
];

export const FAQS: Faq[] = [
  {
    m: "m.",
    q: "What is Margin?",
    a: [
      {
        body: "Margin is an agent-ready, MCP-native headless CMS. People write in Studio, agents work over MCP, and websites fetch published entries from an API and a CDN. Entries are Markdown files with YAML frontmatter, validated against section schemas. Before an agent writes anything, it receives the schema, the skills that apply and samples from existing entries.",
      },
    ],
  },
  {
    m: "a.",
    q: "How do I get started?",
    a: [
      {
        lead: "Self host",
        body: "The source is available under a delayed open licence, and running it yourself needs a licence from us. It runs on your own cloud account: a setup script creates the database, the object bucket, the cache and the queue, runs the migrations and deploys the worker. A free tier is enough to begin. Other platforms are untested for now; the self-host notes list what would need to change.",
      },
      {
        lead: "Managed",
        body: "We run the CMS. Sign in and start a project with the margin CLI. Every project gets a Studio, an MCP endpoint, a read API and CDN delivery at its own handle. Your website stays yours: you build and host it, and it reads the published entries.",
      },
    ],
  },
  {
    m: "r.",
    q: "What does it cost?",
    a: [
      {
        body: "Hosting is priced per site. A site is free while you build it, inside development limits. Once it is live it pays a $9 base fee a month, which covers $5 of usage; beyond that, publishes, stored entries, requests, CDN reads, asset storage and metric views bill at the rate card. Each site includes 5 people, then $10 a month each. Agents take no seat. AI runs on your own model key for free, or on credit packs. Enterprise is priced per agreement, and self hosting needs a licence from us.",
      },
    ],
  },
  {
    m: "g.",
    q: "How do agents work with my documents?",
    a: [
      {
        body: "Every project runs an MCP endpoint. Before writing, an agent asks for the section schema, the skills that apply and samples from existing entries, then opens the current revision it means to change. Margin refuses writes that break a schema and returns errors the agent can repair, such as a headline over its limit. Publishing needs a person, or a token a person has granted the publish right.",
      },
    ],
  },
  {
    m: "i.",
    q: "Where does my website read documents from?",
    a: [
      { lead: "Reads", body: "Published entries are public. Your site fetches them from the read API or the CDN, with no token. A URL that names a revision never changes, so it caches for a long time; a handle URL follows the newest publish." },
      { lead: "Rebuilds", body: "For a static site, add a publish hook. Once the CDN holds the new entry, Margin calls your build URL and the site rebuilds." },
    ],
  },
  {
    m: "n.",
    q: "Is my writing used to train a model?",
    a: [
      {
        body: "No. For search, entries are cut into passages and turned into vectors by a hosted model; the text stays in the project's storage. Agents fetch passages when they need them. Indexing trains nothing and never puts every entry in every prompt, and public search only sees published revisions.",
      },
    ],
  },
  {
    m: "a.",
    q: "What do the metrics collect?",
    a: [
      {
        body: "Metrics are optional and collect nothing until a project owner switches them on. The script sets no cookies and weighs about 2 KB compressed. It records reads, time on page, scroll depth and which blocks visitors reach, tied to the entry and its revision. It never stores IP addresses or user agents, and it stays silent when the browser sends Do Not Track.",
      },
    ],
  },
  {
    m: "l.",
    q: "Can I take my entries elsewhere?",
    a: [
      {
        body: "Entries are Markdown with YAML frontmatter, and that source is the record; the HTML and the search index are built from it. An owner token can export every file in a project, with its revisions if you want them, and the same files can seed another instance.",
      },
    ],
  },
];

/* ---------- CLI ---------- */

export const CLI_CMDS: [string, string][] = [
  ["margin", "login"],
  ["margin", "init"],
  ["margin link", "claude"],
  ["margin link", "cursor"],
  ["margin link", "zed"],
];

/* ---------- Journal ---------- */

export type Tag = { label: string; hl: "lime" | "magenta" | "blush" };

export const JOURNAL: { date: string; cat: string; title: string; body: string; tags: Tag[] }[] = [
  {
    date: "12·Nov·2026",
    cat: "Notes",
    title: "How the maker, writer and tuner agents share the work",
    body: "The maker agent links your site, the writer agent drafts, a person publishes, metrics measure, and the tuner agent drafts refinements. Agents draft; people publish.",
    tags: [
      { label: "Agents", hl: "lime" },
      { label: "Content modelling", hl: "lime" },
      { label: "Devops", hl: "magenta" },
    ],
  },
  {
    date: "12·Nov·2026",
    cat: "Guides",
    title: "Letting the maker agent wire your site to Margin",
    body: "Your coding agent, linked over MCP, turns your site's hard-coded copy into schemas and components, sends the schemas after a dry run, and points the site at published entries.",
    tags: [
      { label: "Agents", hl: "lime" },
      { label: "Content modelling", hl: "lime" },
      { label: "Devops", hl: "magenta" },
    ],
  },
  {
    date: "12·Nov·2026",
    cat: "Guides",
    title: "Letting the tuner agent improve pages from reading data",
    body: "The tuner agent reads optional, cookie-free metrics tied to entries, revisions and blocks, and drafts refinements that quote the figures. A person reviews and publishes them.",
    tags: [
      { label: "Agents", hl: "lime" },
      { label: "Privacy", hl: "blush" },
    ],
  },
  {
    date: "12·Nov·2026",
    cat: "Guides",
    title: "Letting the writer agent draft in your house voice",
    body: "The writer agent drafts and revises entries from your style skills, section rules and tag notes, checks every draft against the schema, and leaves publishing to a person.",
    tags: [
      { label: "Agents", hl: "lime" },
      { label: "Content modelling", hl: "lime" },
    ],
  },
  {
    date: "11·Nov·2026",
    cat: "Ideas",
    title: "Why copy lives in Markdown and components live in your repo",
    body: "Margin keeps copy as plain Markdown validated against schemas, and leaves every component in your codebase. The building blocks that follow from that, and the limits we accept.",
    tags: [
      { label: "Content modelling", hl: "lime" },
      { label: "Agents", hl: "lime" },
      { label: "Philosophy", hl: "blush" },
    ],
  },
];

export const FOOTER: { title: string; links: string[] }[] = [
  { title: "Product", links: ["Homepage", "About", "Pricing", "Product", "Screens", "Benchmarks"] },
  { title: "Links", links: ["Homepage", "About", "Npm", "Source", "Changelog"] },
  { title: "Legal", links: ["Privacy", "Cookies", "Terms", "Metrics: on"] },
  { title: "More", links: ["Screens", "Benchmarks", "About"] },
];

/* ---------- Notes (selection explainer) ---------- */

export const GLOSSARY: { match: RegExp; text: string }[] = [
  {
    match: /mcp/i,
    text: "An MCP endpoint speaks the Model Context Protocol, the shared standard agents use to call tools. Each Margin workspace runs its own, so a connected agent can read the schema and style skills, then write entries that Margin validates before saving them.",
  },
  {
    match: /schema/i,
    text: "A schema lists the fields an entry must have, their types and their limits. Margin checks every write against it, so an agent's draft fails fast with a readable error instead of landing broken.",
  },
  {
    match: /revision/i,
    text: "Every save creates a revision with its own id. Agents edit on top of a named revision, so if a person changed the entry in the meantime the write is refused instead of overwriting them.",
  },
  {
    match: /block|fragment/i,
    text: "Blocks are typed page sections, each backed by a component in your frontend. Fragments are blocks shared by several pages, edited once and reused everywhere.",
  },
  {
    match: /metric|cookie/i,
    text: "The optional counter records reads per entry, revision and block without cookies or IP addresses. The tuner agent uses it to rank what to improve, and only ever drafts the change.",
  },
];

export const NOTE_FALLBACK = (q: string) =>
  `In the product, Margin explains "${q}" from your own docs and entries. This replica runs offline, so the note is a placeholder written ahead of time.`;
