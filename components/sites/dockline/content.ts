/* Dockline: fictional yard operations software. All copy is original sample text. */
export const img = (f: string) => `/dockline/${f}`;

export type MenuEntry = { label: string; title: string; desc: string; links: string[] };
export type MenuGroup = { label: string; entries: MenuEntry[] };

export const MENU: MenuGroup[] = [
  {
    label: "Platform",
    entries: [
      { label: "Why Dockline?", title: "Why Dockline?", desc: "Dockline was started by people who ran yards for a living, to give every site one modern system for the gate, the lot and the dock door.", links: ["Read the story"] },
      { label: "The Yard Control System", title: "The Yard Control System", desc: "Camera vision, live trailer tracking and move orchestration in one platform that runs the yard alongside your team.", links: ["How it works", "Modules"] },
      { label: "Autonomous Yard Agents", title: "Autonomous Yard Agents", desc: "Software agents that plan moves, chase exceptions and keep doors turning, with a person in the loop on every call that matters.", links: ["Meet the agents"] },
      { label: "Gate Vision", title: "Gate Vision", desc: "Read plates, trailer numbers, seals and damage at the gate in seconds, with no clipboards and no line.", links: ["See Gate Vision"] },
      { label: "Yard Security", title: "Yard Security", desc: "Know who is on site and why. Every arrival is matched to an appointment before the arm lifts.", links: ["Security overview"] },
      { label: "YCS vs. YMS", title: "YCS vs. YMS", desc: "A yard management system records what people type in. A yard control system sees what happens and acts on it.", links: ["Compare"] },
      { label: "Common Yard Bottlenecks", title: "Common Yard Bottlenecks", desc: "Ten snags that quietly cost yards the most hours, and how teams remove each one.", links: ["Read the guide"] },
    ],
  },
  {
    label: "Industries",
    entries: [
      { label: "By Size", title: "By Size", desc: "From regional operators with a few yards to national networks with hundreds, Dockline fits the way you already run.", links: ["Enterprise networks", "Regional operators"] },
      { label: "By Need", title: "By Need", desc: "Pick the problem first: gate queues, lost trailers, idle doors or detention bills.", links: ["Gate queues", "Detention"] },
      { label: "By Role", title: "By Role", desc: "Views made for gate staff, yard drivers, dispatchers and the people who sign off on budgets.", links: ["Operations leads", "Finance"] },
      { label: "By Industry", title: "By Industry", desc: "Grocery, parcel, manufacturing, cold chain and retail distribution.", links: ["Cold chain", "Retail"] },
      { label: "By Facility", title: "By Facility", desc: "Cross docks, distribution centres, plants and drop yards.", links: ["Cross docks", "Plants"] },
    ],
  },
  {
    label: "Customers",
    entries: [
      { label: "Case Studies", title: "Case Studies", desc: "Sample write-ups of yards that cut gate time and detention in their first quarter.", links: ["Browse case studies"] },
      { label: "Customer Stories", title: "Customer Stories", desc: "Short films and notes from the people who run the lot every day.", links: ["Watch stories"] },
      { label: "Partners", title: "Partners", desc: "Carriers, integrators and hardware partners we work with.", links: ["Partner list"] },
    ],
  },
  {
    label: "Learn",
    entries: [
      { label: "Blog", title: "Blog", desc: "Field notes on yard flow, gate design and dock scheduling.", links: ["Latest posts"] },
      { label: "Guides", title: "Guides", desc: "Practical playbooks for rolling out yard automation one site at a time.", links: ["All guides"] },
      { label: "Savings Calculator", title: "Savings Calculator", desc: "Estimate what slow gates, idle doors and detention cost your yard each year.", links: ["Open the calculator"] },
    ],
  },
];

export const CTAS = [
  { kind: "primary", words: ["See the", "product"], href: "#platform" },
  { kind: "secondary", words: ["Book a", "demo"], href: "#contact" },
  { kind: "tertiary", words: ["Talk", "to us"], href: "#contact" },
] as const;

export const HERO_TITLES = [
  "Every trailer, every move, seen the moment it happens",
  "Dockline turns the long stretch from gate to door",
  "into one live, self-running yard.",
];

export const FILM = [
  { src: img("film1.jpg"), focus: [0.6, 0.55] as [number, number], zoom: [1.02, 1.16] as [number, number] },
  { src: img("film2.jpg"), focus: [0.45, 0.5] as [number, number], zoom: [1.05, 1.2] as [number, number] },
  { src: img("film3.jpg"), focus: [0.6, 0.6] as [number, number], zoom: [1.0, 1.25] as [number, number] },
  { src: img("film4.jpg"), focus: [0.5, 0.5] as [number, number], zoom: [1.05, 1.35] as [number, number] },
];

/* invented wordmarks, each set in a different face (see the font classes in dockline.css) */
export const MARKS: { name: string; f: string }[] = [
  { name: "NORTHAXLE", f: "f-arch" }, { name: "Pallet&Pine", f: "f-serif" }, { name: "CORVANE", f: "f-bebas" },
  { name: "halyard", f: "f-syne" }, { name: "Ostrava", f: "f-unb" }, { name: "BRIGHTLOT", f: "f-mono" },
  { name: "Meridian", f: "f-serif" }, { name: "TANDEM/9", f: "f-arch" }, { name: "sable", f: "f-unb" },
  { name: "QUAYSIDE", f: "f-bebas" }, { name: "Kestrel", f: "f-syne" }, { name: "ROUTEWELL", f: "f-arch" },
  { name: "Ferro", f: "f-serif" }, { name: "LUMA", f: "f-unb" }, { name: "Blue Kiln", f: "f-syne" },
  { name: "ARGO&CO", f: "f-bebas" }, { name: "veldt", f: "f-serif" }, { name: "PINECREST", f: "f-mono" },
];

export const PATHS = {
  title: ["Fix one yard headache now.", "Grow at your own pace."],
  cards: [
    { n: "01", eyebrow: "Quick win", title: "Clear One Bottleneck", desc: "Gate, trailer check or dock door. Pick the single snag costing you the most hours and go live in days, with no rip and replace.", cta: "Start here", img: img("card1.jpg") },
    { n: "02", eyebrow: "One site & growing", title: "Tune a Handful of Yards", desc: "Prove the payback at one site, then copy the playbook to the next on a schedule you set. No platform lock-in to begin.", cta: "See how", img: img("card2.jpg") },
    { n: "03", eyebrow: "Multi-site network", title: "Run a Network of Yards", desc: "A single control room for every location, with shared analytics and move orchestration across your whole footprint.", cta: "One view for all", img: img("card3.jpg") },
  ],
};

export const STEPS = [
  { title: "Run the Yard on Autopilot", body: "Cameras log every check-in, slot and seal from gate to door, for up to 40% more throughput and gate visits that take seconds, not minutes.", img: img("step1.jpg"), hud: ["GATE 02 · 06:14", "TRAILER 4471"] },
  { title: "Add Only What You Need", body: "Start with the module you need first and add more as volume grows or sites get busier. Live in a week, light IT load, no extra hardware to babysit.", img: img("step2.jpg"), hud: ["MOVE TO DOOR 11", "ETA 03:20"] },
  { title: "Retire the Busywork", body: "Automated tasks replace manual work at the gate, in dispatch and on yard checks, and keep every dock door turning on time.", img: img("step3.jpg"), hud: ["YARD CHECK · AUTO", "212 / 212 FOUND"] },
  { title: "Pays Back Fast", body: "One subscription that covers the lot. Measurable payback inside a few quarters, with no capital project to approve.", img: img("step4.jpg"), hud: ["ON SITE ✓", "DWELL −38%"] },
];

export const PLATFORM = {
  eyebrow: "Platform",
  title: ["Built in Modules", "Shaped to Your Yard"],
  lede: "Add Dockline one module at a time. Start at the gate or the door with the piece you need most, then grow into the rest as volume climbs. Every module shares one live map of the yard, so people, trailers and doors stay in step.",
  tabs: [
    { tab: "At the gate", title: "Check In Trucks Without the Queue", body: "Cameras read plates, trailer numbers and seals as the truck rolls up, match the visit to its appointment and open the arm. Drivers fill digital forms on their phone, so the gate keeps moving and the paperwork is already done.", img: img("plat1.jpg") },
    { tab: "On the lot", title: "Live Trailer Map and Smart Moves", body: "Every trailer, chassis and container on one map, updated as things move. Dockline queues the next move for each yard driver by priority, so nobody hunts for a trailer again.", img: img("plat2.jpg") },
    { tab: "At the door", title: "Faster Door Turns, Fewer Idle Hours", body: "Door status, dwell and the next load in line, all in one view for dock leads. Doors are assigned before the trailer arrives, which keeps crews working instead of waiting.", img: img("plat3.jpg") },
    { tab: "Across sites", title: "One Control Room for Every Site", body: "Compare gate times, dwell and detention across the network, spot the site that is slipping and copy what works from the one that is not.", img: img("plat4.jpg") },
  ],
};

export const BACKERS = { eyebrow: "Built by Operators", title: ["Built by freight people", "who want a better standard", "for the yard"], marks: [
  { name: "Harbor 9", f: "f-unb" }, { name: "LOWGEAR", f: "f-arch" }, { name: "Tallow", f: "f-serif" }, { name: "NORTHPIER", f: "f-bebas" }, { name: "fieldmark", f: "f-syne" },
] };

export const QUOTE = {
  text: "“In the first week we stopped hunting for trailers. Our gate line went from forty minutes to under five.”",
  name: "Maya Ortega",
  role: "VP Yard Operations, Corvane Freight",
  note: "Sample quote from a fictional person",
};

export const CONTACT = {
  title: ["Reach out and we will reply", "the same day, on your terms"],
  lede: "Share a few details and we will walk you through what Dockline could do for your yard:",
  list: ["30-minute walkthrough", "Discovery call on your needs", "Yard savings review"],
  trusted: "Trusted by teams who run tight yards.",
  help: ["Gate automation", "Trailer tracking", "Dock scheduling", "A savings review", "Something else"],
};

export const FAQ = {
  title: "FAQs",
  lede: "Answers to the questions teams ask most before they start with Dockline.",
  tabs: [
    { tab: "Core tech", items: [
      ["What does Dockline actually do?", "It watches the yard through cameras you may already own, keeps a live map of every trailer and door, and plans the moves that keep freight flowing. Your team stays in charge of every decision that matters."],
      ["How is this different from a classic yard management system?", "A classic system records what people type in. Dockline sees what happens on the ground and acts on it, so the record and the yard never drift apart."],
      ["What does an autonomous yard agent do?", "Agents handle routine work such as queuing moves, chasing late carriers and flagging dwell before it turns into a charge. Anything unusual goes to a person."],
      ["How accurate is the data?", "In this sample, gate reads are matched against appointments and checked twice before a record is written. Exceptions are surfaced, never guessed."],
      ["Can we run several sites from one login?", "Yes. Each site keeps its own map and rules, and a network view sits above them all."],
    ] },
    { tab: "Value", items: [
      ["Where does the payback come from?", "Shorter gate visits, fewer hours hunting for trailers, fewer idle doors and lower detention bills. The calculator on this page shows how each adds up."],
      ["How is it priced?", "One subscription per site that covers software, updates and support, so there is no capital project to approve."],
      ["How fast do teams see results?", "Most sample rollouts show changes at the gate inside the first month."],
    ] },
    { tab: "Rollout", items: [
      ["How long does it take to go live?", "A single module at one site typically goes live in about a week."],
      ["Do we need new hardware?", "Often not. Dockline works with many existing cameras and adds a small number where coverage is missing."],
      ["Which systems does it connect to?", "Transport and warehouse systems, appointment tools and carrier portals through standard connectors."],
    ] },
    { tab: "On site", items: [
      ["What do yard drivers see?", "A simple queue of moves on a rugged tablet, ordered by priority, with the exact spot to pick up and drop."],
      ["What happens if the network drops?", "The site keeps running locally and syncs when the connection returns."],
      ["Who supports us day to day?", "A named team that knows your yard, reachable the same day."],
    ] },
  ],
};

export const CTA = { title: ["The yard you want", "starts this week."], button: "Take back your yard" };

export const FOOT = {
  cols: [
    { h: "Platform", links: ["Home", "Yard Control System", "Autonomous Yard Agents", "Savings Calculator"] },
    { h: "Company", links: ["About", "Resources", "Contact"] },
  ],
  reach: ["Ready for a calmer yard?", "Follow along."],
  badge: ["Yard Tech Review", "2026 Shortlist", "Sample award, fictional"],
  note: "Sample brand and content. Design replica of terminal-industries.com for study.",
};
