// Holloway is a fictional men's silver and gold jewellery shop. Every product, price, count and line of copy here is
// sample content written for this design replica of coutumes.com. Photos are from Unsplash.

export const P = "/argent";

export const gbp = (n: number) => `£${n}`;

export const ANNOUNCEMENT = ["Free delivery on orders over £120", "Extended returns until 31 January"];

export const NAV_LEFT = [
  { label: "Jewellery", subnav: "jewellery" },
  { label: "Personalise" },
  { label: "Gift guide" },
  { label: "About", subnav: "about" },
];

export const HERO = {
  title: "Winter gifts",
  left: { src: `${P}/hero-bag.jpg`, alt: "A plain kraft paper gift bag standing on a marble counter" },
  right: { src: `${P}/hero-chain.jpg`, alt: "A heavy gold chain bracelet resting on an open magazine" },
};

export type Product = {
  id: string; name: string; material: string; price: number; images: string[];
  mats: { label: string; tone: string }[]; sizes: string[];
};

const SILVER = { label: "Sterling silver", tone: "linear-gradient(135deg,#f4f4f2,#b9bab6 55%,#e6e6e3)" };
const GOLD = { label: "Gold vermeil", tone: "linear-gradient(135deg,#f3d58a,#b8892f 55%,#e7c46a)" };

// Sample products: names, materials and prices are invented for the replica.
export const PRODUCTS: Product[] = [
  { id: "hammered-band", name: "Hammered band ring", material: "Sterling silver", price: 120, images: [`${P}/p1a.jpg`, `${P}/p1b.jpg`], mats: [SILVER, GOLD], sizes: ["R", "T", "V", "X"] },
  { id: "rope-stack", name: "Rope ring stack", material: "Oxidised silver", price: 145, images: [`${P}/p2a.jpg`, `${P}/p2b.jpg`], mats: [SILVER], sizes: ["R", "T", "V"] },
  { id: "curb-bracelet", name: "Curb chain bracelet", material: "Sterling silver", price: 160, images: [`${P}/p3a.jpg`, `${P}/p3b.jpg`], mats: [SILVER, GOLD], sizes: ["S", "M", "L"] },
  { id: "rope-chain", name: "Rope chain 3mm", material: "Gold vermeil", price: 210, images: [`${P}/p4a.jpg`, `${P}/p4b.jpg`], mats: [GOLD, SILVER], sizes: ["50cm", "55cm"] },
  { id: "ring-pendant", name: "Ring pendant on cord", material: "Sterling silver", price: 95, images: [`${P}/p5a.jpg`, `${P}/p5b.jpg`], mats: [SILVER], sizes: ["One size"] },
  { id: "moonstone-signet", name: "Moonstone signet", material: "Sterling silver", price: 185, images: [`${P}/p6a.jpg`, `${P}/p6b.jpg`], mats: [SILVER], sizes: ["R", "T", "V", "X"] },
  { id: "etched-cuff", name: "Etched cuff 8mm", material: "Gold plated", price: 230, images: [`${P}/p7a.jpg`, `${P}/p7b.jpg`], mats: [GOLD], sizes: ["S", "M", "L"] },
  { id: "open-link", name: "Open link chain", material: "Sterling silver", price: 175, images: [`${P}/p8a.jpg`, `${P}/p8b.jpg`], mats: [SILVER, GOLD], sizes: ["50cm", "55cm", "60cm"] },
];

export const BANNER = { title: "Collection Tidewater", image: `${P}/banner.jpg` };

// Sample collections with invented item counts.
export const COLLECTIONS = [
  { name: "Tidewater", count: 24, image: `${P}/c1.jpg` },
  { name: "Night Shift", count: 16, image: `${P}/c2.jpg` },
  { name: "Foundry", count: 31, image: `${P}/c3.jpg` },
  { name: "Canvas", count: 58, image: `${P}/c4.jpg` },
];

export const PROMISES = [
  { title: "Delivery before the holidays", titleM: "Holiday delivery", sub: "order by 19 December" },
  { title: "Extended returns", titleM: "Extended returns", sub: "until 31 January" },
  { title: "Free gift wrapping", titleM: "Gift wrapping", sub: "until 24 December", subM: "free until 24 December" },
  { title: "Gift cards", titleM: "Gift cards", sub: "from £50 to £500", link: true },
];

export const SUBNAV = {
  jewellery: {
    image: `${P}/c3.jpg`,
    groups: [
      { label: "Categories", items: [["All products", `${P}/p3a.jpg`], ["Bracelets", `${P}/p3b.jpg`], ["Rings", `${P}/p1b.jpg`], ["Necklaces", `${P}/p4b.jpg`], ["Earrings", `${P}/p2a.jpg`], ["Pendants", `${P}/p5a.jpg`], ["Accessories", `${P}/p8b.jpg`], ["Gift card", `${P}/hero-bag.jpg`]] },
      { label: "Collections", items: [["Tidewater", `${P}/c1.jpg`], ["Night Shift", `${P}/c2.jpg`], ["Foundry", `${P}/c3.jpg`], ["Best sellers", `${P}/p7a.jpg`], ["Back in stock", `${P}/p6a.jpg`], ["Personalise", `${P}/p1a.jpg`]] },
    ],
  },
  about: {
    image: `${P}/c2.jpg`,
    groups: [
      { label: "Discover", items: [["Our shop", `${P}/hero-bag.jpg`], ["The workshop", `${P}/p7b.jpg`], ["About us", `${P}/c4.jpg`], ["Journal", `${P}/banner.jpg`]] },
      { label: "Support", items: [["Delivery", `${P}/p8a.jpg`], ["Returns", `${P}/p6b.jpg`], ["FAQ", `${P}/p2b.jpg`], ["Contact", `${P}/c1.jpg`]] },
    ],
  },
} as const;

export const SEARCH = {
  cols: [["Best sellers", "Accessories", "Bracelets", "Leather goods", "Rings", "Pendants"], ["Contact", "Journal", "FAQ"]],
  tiles: [["Night Shift", `${P}/c2.jpg`], ["About us", `${P}/c4.jpg`], ["Our shop", `${P}/hero-bag.jpg`], ["The workshop", `${P}/p7b.jpg`]],
};

export const SUGGESTION = { id: "link-key-ring", name: "Open link key ring", variant: "One size / Silver", price: 85, image: `${P}/p8b.jpg` };

export const FOOTER = {
  title: "Join the list and get free delivery on your first order",
  consent: ["By pressing Join you agree to the terms of use and accept the ", "privacy policy", ". Sample form: nothing is sent."],
  menus: [
    { title: "The house", links: ["Craft", "About", "Our shop", "Journal", "Instagram"] },
    { title: "Collections", links: ["Gift guide", "Tidewater", "Night Shift", "Best sellers", "Back in stock", "Personalise"], desktopOnly: true },
    { title: "Help", links: ["Delivery", "Returns", "FAQ", "Contact"] },
  ],
  legal: ["Privacy policy", "Terms of sale", "Returns policy", "Legal notice"],
  legalM: ["Privacy policy", "Terms", "Returns policy", "Legal notice"],
};

export const FOOTNOTE = "Design replica: a design study after coutumes.com with sample content. Holloway is fictional; products, prices and counts are samples. Photos from Unsplash.";
