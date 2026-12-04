// Copy for the Kova replica. Kova is a fictional money app; every figure, rate and name is sample content.
export const img = (f: string) => `/kova/${f}`;

export const NOTICE = {
  title: "Design Replica Notice",
  body: [
    "This page is a design study that recreates the layout and motion of a fintech homepage.",
    "Kova is a fictional brand. It is not a bank, an e-money institution or a payment service, and it does not hold, move or exchange money.",
    "Balances, rates, fees, user counts and reviews shown here are sample content for illustration only. Nothing on this page is financial advice or an offer of any product.",
  ],
  cta: "Continue",
};

export const COOKIE = {
  text: "This replica uses no tracking. A small browser flag remembers that you closed this bar and the notice, nothing else.",
  link: "About this page",
  cta: "Got it",
};

export const HERO = {
  l1: "One wallet",
  l2: "for every move",
  sub: "A single account for all your payments.",
};

export const UNIFY = { l1: "Bring it all", l2: "together" };

export const VERBS = [
  { k: "add", t: "Top up", c: "#34c771" },
  { k: "send", t: "Send", c: "#477ee9" },
  { k: "swap", t: "Swap", c: "#fb2d54" },
];

export const APP = {
  t1: "Every currency",
  t2: "One app",
  feats: [
    { t: "Pay friends across borders", p: "Split dinner in Lisbon or rent in Berlin, in a few taps." },
    { t: "Top up the way you like", p: "Cards, bank transfer or a local method, all in one flow." },
    { t: "40+ ways to pay in", p: "Sample figure: a demo list of payment methods across many markets." },
    { t: "Quick and protected", p: "Face unlock and a 6-digit PIN guard every transfer." },
  ],
  steps: ["Account", "Top up", "Method", "Review", "Done"],
  accounts: [
    { n: "All accounts", c: "K", b: "€3,812", d: ".60", total: true },
    { n: "Euro · EUR", c: "€", b: "€2,940", d: ".18" },
    { n: "British Pound · GBP", c: "£", b: "£486", d: ".25" },
    { n: "Swiss Franc · CHF", c: "₣", b: "₣312", d: ".90" },
  ],
};

export const ONEAPP = {
  h: "All your money,\nin one app.",
  sub: "Set up in minutes. Sample app, no sign-up.",
  cta: "Get started",
};

export const CARD = {
  tag: "Kova Card",
  h: "Tap to pay? Done.\nSpending caps? Set.\nLost it? Freeze it.",
  h2: "Kova Card: made for\nevery checkout",
  cta: "Learn more",
};

export const SWAP = {
  tag: "Exchange",
  h: "Swap currencies\nin seconds.",
  note: "*Sample rates for illustration only. Kova is fictional and does not exchange currency; figures do not reflect any real market.",
  from: { c: "EUR", v: "10" },
  to: { c: "GBP", v: "8,61" },
  rate: 0.861,
};

export const REVIEWS = {
  h: "Heard from our members",
  label: "Sample review",
  items: [
    { t: "Does what it promises", p: "Clear screens, quick top ups and I always know what a transfer costs before I send it.", n: "Mara L.", i: "ML", c: "#c9f5d2" },
    { t: "Splitting bills got easy", p: "We share a flat and settle up every Sunday in about a minute.", n: "Tomas B.", i: "TB", c: "#cdd8ff" },
    { t: "Great for travelling", p: "Swapped to francs at the airport, paid for the train, done. The card freeze button saved me once too.", n: "Ines R.", i: "IR", c: "#fff4b8" },
    { t: "Simple and fast", p: "I moved my everyday spending here months ago. Notifications are instant and the app never gets in the way.", n: "Joel K.", i: "JK", c: "#ffd6f1" },
    { t: "Nice small details", p: "Little things like naming a payment or pinning a currency make it feel considered.", n: "Priya S.", i: "PS", c: "#d6f3ff" },
  ],
};

export const CROWD = { l1: "Plenty of people,", l2: "plus you.", sub: "Pull up a chair." };

export const MENU = [
  { g: "", items: [{ t: "Homepage", art: "a", on: true }] },
  { g: "Personal", items: [{ t: "Kova Card", art: "b" }, { t: "Pricing", art: "p1" }] },
  { g: "Business", items: [{ t: "Business Accounts", art: "c" }, { t: "Partner Network", art: "d" }] },
  { g: "Company", items: [{ t: "About", art: "e" }, { t: "Journal", art: "p2" }, { t: "Careers", art: "f" }, { t: "Press Kit", art: "g" }, { t: "Changelog", art: "h" }] },
];

export const FOOT = {
  cols: [
    { h: "Get started", l: ["Sign up", "Log in"] },
    { h: "Discover", l: ["Kova Card", "Pricing", "Business", "Partner Network"] },
    { h: "Company", l: ["About", "Journal", "Careers", "Press Kit", "Offers"] },
    { h: "Legal", l: ["Cookie Notice", "Privacy", "Terms of Use", "Accessibility"] },
    { h: "Help", l: ["Developers", "FAQ", "Support", "Changelog"] },
  ],
  note: "Design replica of jeton.com for study. Kova is fictional; all names, prices and copy are sample content. Kova is not a bank or payment provider, holds no licence and offers no financial service. Reviews on this page are sample text, not real customer feedback.",
  promos: [
    { tag: "For teams", t: "Kova for small studios", s: "Sample feature", im: "team.jpg" },
    { tag: "In store", t: "Tap to pay at the counter", s: "Sample feature", im: "shop.jpg" },
  ],
};
