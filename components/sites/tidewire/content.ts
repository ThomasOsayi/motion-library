// Tidewire: a fictional integration engineering studio for freight and logistics software.
// Every platform, client and quote below is an invented sample.

export const CONTACT = { email: "hello@tidewire.example", phone: "+1 555 010 4417", addr: ["Sample address, 210 Water St", "Portland, OR 97209"] };

export const MENU = [
  { n: "01", label: "Home", field: "blue" },
  { n: "02", label: "About", field: "yellow" },
  { n: "03", label: "Integrations", field: "green" },
  { n: "04", label: "Contact", field: "red" },
] as const;

export const HERO_LINES: { text: string; verbs?: string[] }[] = [
  { text: "We build, run,", verbs: ["build", "run"] },
  { text: "and repair", verbs: ["repair"] },
  { text: "integrations" },
  { text: "for freight tech" },
];

// sample platform wordmarks for the integration wall (style picks a type treatment, glyph a small mark)
export const PLATFORMS = [
  { name: "Harbourline", sector: "TMS", style: 0, glyph: "ring" },
  { name: "CRATEBASE", sector: "WMS", style: 1, glyph: "box" },
  { name: "kestrel rail", sector: "Carrier", style: 2, glyph: "bar" },
  { name: "Ledgerfield", sector: "ERP", style: 3, glyph: "dot" },
  { name: "Bondgate", sector: "Customs", style: 4, glyph: "tri" },
  { name: "palletpost", sector: "Parcel", style: 5, glyph: "box" },
  { name: "TOLLBAR", sector: "Billing", style: 1, glyph: "bar" },
  { name: "Quayside", sector: "Port data", style: 0, glyph: "tri" },
  { name: "fernway", sector: "Fleet", style: 2, glyph: "ring" },
  { name: "Northbin", sector: "Inventory", style: 3, glyph: "box" },
  { name: "GANTRY", sector: "EDI", style: 4, glyph: "dot" },
  { name: "Shipwright", sector: "Marketplace", style: 5, glyph: "ring" },
];

export const WHO = [
  [{ t: "Tidewire is an engineering studio that builds, hosts and repairs integrations for freight and logistics software companies." }],
  [
    { t: "Our engineers came up through " }, { t: "carrier networks", mark: true }, { t: " and " }, { t: "port systems", mark: true },
    { t: ", and have wired hundreds of TMS, WMS, ERP and customs links for shippers, brokers and the platforms between them." },
  ],
];

export const PROBLEM = {
  lines: ["Integrations", "shouldn't steal your", "roadmap"],
  fine: [
    "Integrations keep customers on your platform, but they rarely make the roadmap. Keeping forty carrier and warehouse links healthy every day is its own craft, and it is not the craft that builds your core product.",
    "Your customers never buy the integration. They just leave when it breaks.",
  ],
};

export const IMPACT = {
  title: "We sit between your product and every system a shipment touches",
  copy: [
    "Part of what you sell depends on talking to your customers' own systems: transport and warehouse platforms, carriers, ERPs and customs brokers in every market they ship to. We build that layer, host it and keep it running.",
    "Your product gets stickier the deeper it sits in your customers' daily freight work, and your market grows with every system you can reach.",
  ],
  nodes: [
    { label: "TMS", icon: "truck", hue: "blue" },
    { label: "WMS", icon: "box", hue: "green" },
    { label: "Carriers", icon: "rail", hue: "yellow" },
    { label: "Customs & billing", icon: "doc", hue: "red" },
  ],
  cards: [
    { n: "01", title: ["Ship sooner,", "promise dates"], copy: "Integrations on a timeline your sales team can put in writing.", hover: "blue" },
    { n: "02", title: ["Specialists you", "can't easily hire"], copy: "A bench of freight integration engineers you would spend a year recruiting.", hover: "yellow" },
    { n: "03", title: ["On call after", "it ships"], copy: "We stay on every integration after launch. That's the whole job.", hover: "green" },
  ],
};

export const REASONS = [
  { tone: "blue", title: "A prospect asks for a carrier you don't support", copy: "A shipper on a sales call needs a link to their regional carrier, and the honest answer today is not yet. The deal stalls while engineering scopes work nobody planned." },
  { tone: "yellow", title: "Product and engineering are stuck firefighting", copy: "Every API change upstream lands on the same few engineers, on top of the roadmap only they can build. Hand that queue to us." },
  { tone: "green", title: "A key account needs a new connection", copy: "Keeping your best customers means saying yes to their next warehouse system, then the one after that. We take the request, build it, host it and watch it." },
];

export const CLIENTS = [
  { name: "Lanecraft", sector: "Freight marketplace", style: 0 },
  { name: "BOXFORD LABS", sector: "Warehouse robotics", style: 1 },
  { name: "cargoline", sector: "Customs filing", style: 2 },
  { name: "Meridian Haul", sector: "Fleet software", style: 3 },
  { name: "TESSA", sector: "Load booking", style: 4 },
];

export const QUOTES = [
  { q: "\u201cIt feels like they sit inside our own team. They know freight and they know the systems.\u201d", who: "Head of Product", org: "Sample freight marketplace", hover: "blue" },
  { q: "\u201cWe wanted people who already understood carriers and our business.\u201d", who: "VP Engineering", org: "Sample warehouse platform", hover: "yellow", logo: 1 },
  { q: "\u201cThey own the integration layer, so our engineers stay on the product.\u201d", who: "Product Manager", org: "Sample customs software", hover: "green", logo: 2 },
];

export const CTA = ["Let's get", "your systems", "talking"];
