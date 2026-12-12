// Kelowood Saunas is a fictional maker of handcrafted saunas and cabins. Every line of copy, review, press name and
// promotion here is sample content written for this design replica of iglucraft.com. Photos are from Unsplash
// (see public/kelo/CREDITS.md).

export const P = "/kelo";

export const BRAND = "Kelowood";

export const UTILITY = [
  { label: "Lakehouse", href: "#stay" },
  { label: "3D Showroom", href: "#products" },
  { label: "Ritual Shop", href: "#living" },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  {
    label: "Products",
    href: "#products",
    children: [
      { label: "View all", href: "#products" },
      { label: "Saunas", href: "#products" },
      { label: "Cabins", href: "#products" },
      { label: "Made to order", href: "#products" },
      { label: "Ready to ship", href: "#products" },
    ],
  },
  { label: "Our Story", href: "#story" },
  { label: "Journal", href: "#story" },
  {
    label: "Client Builds",
    href: "#",
    children: [
      { label: "Gallery", href: "#reviews" },
      { label: "Client stories", href: "#reviews" },
      { label: "Map", href: "#contact" },
    ],
  },
  { label: "FAQ", href: "#contact" },
  { label: "For Business", href: "#contact" },
  { label: "Events", href: "#contact" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  title: "Slow Down",
  hint: "Scroll to begin",
  image: `${P}/hero.jpg`,
};

// Fictional publication names, set as type (no real mastheads)
export const PRESS = [
  { name: "The Northern Ledger", style: "blackletter" },
  { name: "hearth", style: "round" },
  { name: "SYLVA", style: "wide" },
  { name: "The Quiet Courier", style: "serif" },
  { name: "Coastline Gazette", style: "italic" },
  { name: "KIIL", style: "stencil" },
  { name: "Grain & Grove", style: "serif" },
  { name: "atlas review", style: "round" },
  { name: "WEEKEND", style: "wide" },
] as const;

export const INTRO = {
  heading: "The forest keeps its own time",
  image: `${P}/intro.jpg`,
  imageAlt: "Pine forest under morning fog",
  detail: `${P}/detail.jpg`,
  detailAlt: "Pale wooden benches inside a sauna",
  body: [
    "Most days belong to someone else. The inbox, the commute, the list that never ends. We plan for everybody and pencil ourselves in last, if at all.",
    "So build a place that refuses to hurry. Heat the stones, close the door, let the steam do the talking. Read a chapter. Listen to the rain on the roof. Walk down to the water, swim until your hands tingle, then sit by the stove again. Sit with the people you love, or with nobody at all, and notice how long an hour can be when nothing is asking for it.",
    "When did you last give yourself an evening with nothing in it?",
  ],
  link: { label: "Read our story", href: "#story" },
};

export const SPLITS = [
  {
    id: "products",
    heading: "Saunas",
    sub: "Built by hand from standing dead pine",
    body: "Every sauna leaves our workshop one board and one joint at a time. Slow grown kelo pine, oiled cedar shingles and a rounded shell that settles into a garden, a dune or a clearing as if it had always been there. We make them to last a lifetime of Sunday evenings.",
    image: `${P}/saunas.jpg`,
    alt: "Wooden sauna with a stone heater behind a glass wall",
    link: "See the saunas",
  },
  {
    id: "living",
    heading: "Kelowood Living",
    sub: "Small rituals for the steam room",
    body: "Birch whisks, linen towels, tar soap and oils that smell like a summer cottage. A short shelf of things we use ourselves, chosen to turn an ordinary evening into a small ceremony of heat, cold water and quiet.",
    image: `${P}/living.jpg`,
    alt: "A drop of oil falling from a glass dropper onto a palm",
    link: "Visit the ritual shop",
  },
  {
    id: "stay",
    heading: "Lakehouse",
    sub: "A night on a quiet shore",
    body: "Curious how it feels before you order? Spend a night at our lakehouse, book an evening in the shore sauna, or bring your team for a day of plans and long swims. Everything on site was built in our own workshop.",
    image: `${P}/stay.jpg`,
    alt: "Small dark cabin on a hillside at sunset",
    link: "Book a stay",
  },
];

export const REVIEWS_HEADING = "Client notes";

// Placeholder notes, clearly labelled: not real reviews.
export const REVIEWS = [
  {
    title: "A hillside sauna for a small inn",
    body: "The innkeepers wanted their guests to see the valley from the bench, so we widened the glass, lowered the window line and added a cool down porch. The result is our first panorama model, roomier and brighter than the classic shell.",
  },
  {
    title: "Two cabins at the edge of a nature reserve",
    body: "They asked for something calmer than a holiday chalet, a place that felt part of the reserve rather than parked on it. Two shingled cabins now sit between the birches, warm in winter and cool in summer, with the trail running right past the door.",
  },
  {
    title: "A floating cabin on a mill pond",
    body: "On the first night the owners slept in it themselves. They woke up looking straight across the water from the bed and decided that if guests felt the same, the project had worked. The cabin has hardly had an empty night since.",
  },
  {
    title: "Four seasons by a fjord",
    body: "Built for snow load and sea wind, this cabin and its sauna run all year. The owners tell us winter bookings now outnumber summer ones, mostly guests who come for the cold plunge and stay for the quiet.",
  },
  {
    title: "A glamping field in the west",
    body: "Three cabins and one sauna on a sheep farm, placed so that no door looks at another. The farm team handle the bookings and the cabins handle the rest, or so they like to tell us.",
  },
];

export const FILM = {
  label: "Sample film from stills",
  frames: [`${P}/film.jpg`, `${P}/film2.jpg`, `${P}/film3.jpg`],
  play: "Play the workshop film",
};

export const LINKS = [
  { title: "See our saunas and cabins", href: "#products", image: `${P}/link1.jpg` },
  { title: "Learn how a Kelowood is built", href: "#story", image: `${P}/link2.jpg` },
  { title: "Ask us anything at all", href: "#contact", image: `${P}/link3.jpg` },
];

export const FOOTER = {
  newsletter: "Letters from the workshop",
  consent: "I have read and agree with the",
  consentLink: "privacy policy",
  subscribe: "Subscribe",
  thanks: "Thank you. The next letter goes out on the first Sunday of the month.",
  cols: [
    { title: "Explore", links: ["Products", "Our Story", "Journal", "FAQ", "For Business", "Events", "Contact"] },
    { title: "Visit", links: ["Lakehouse", "3D Showroom", "Ritual Shop"] },
    { title: "Connect", links: ["LinkedIn", "Facebook", "Instagram", "YouTube", "Pinterest"] },
  ],
  copyright: "© Kelowood Saunas 2026",
  legal: ["Privacy Policy", "Cookie Policy"],
  access: "Accessibility: if any part of this site is hard to use, write to",
  accessMail: "access@kelowood.example",
  accessEnd: "and we will help.",
};

export const FOOTNOTE =
  "Design replica: a design study after iglucraft.com. Kelowood Saunas is fictional; products, press names, client notes and the promotion are sample content. Photos from Unsplash.";

export const PROMO = {
  kicker: "Kelowood Living",
  title: "Winter gifts for the steam room",
  cta: "Shop now",
  image: `${P}/promo.jpg`,
  note: "Sample promotion",
  label: "See the winter gift edit",
};
