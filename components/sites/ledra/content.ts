// Ledra: a fictional two-person leather workshop. Every product, price, edition and figure is a sample.
export type Group = "Leather" | "Accessories" | "Workwear";
export const GROUPS: ("All" | Group)[] = ["All", "Leather", "Accessories", "Workwear"];

export type Item = {
  key: string;
  slug: string; // product family (drives the giant name behind the row)
  name: string; // family name shown big behind the row
  title: string;
  edition: string;
  unit: string;
  group: Group;
  price: number;
  image: string;
  aspect: number;
  theme: "dark" | "light";
  bgTo: string; // light centre (dark theme) or ground (light theme)
  bgFrom: string; // dark ring (dark theme)
  swatch: string;
  soldOut?: boolean;
  lock?: { sold: number; threshold: number };
  material: string;
  facts: string[];
  size: string;
  note: string;
};

const img = (k: string) => `/ledra/products/${k}.webp`;
const CH = { slug: "card-holder", name: "Card Holder", title: "Ledra Card Holder", unit: "Cardholder", group: "Leather" as Group, price: 120, aspect: 1.464, size: "10.5 x 7 cm", material: "Vegetable-tanned calf",
  facts: ["Vegetable-tanned calf", "Saddle-stitched by hand", "Four card slots"], note: "Cut, edged and sewn on one bench, so no two are quite the same." };
const KF = { slug: "key-fob", name: "Key Fob", title: "Ledra Key Fob", unit: "Key fob", group: "Leather" as Group, price: 45, aspect: 0.303, size: "4 x 12 cm", material: "Vegetable-tanned calf",
  facts: ["Brass split ring", "Burnished edges", "Ages to a patina"], note: "Made from the offcuts of our card holders, so nothing on the bench goes to waste." };

export const ITEMS: Item[] = [
  { ...CH, key: "cardholder-lilac", edition: "Lilac Edition", image: img("cardholder-lilac"), theme: "dark", bgTo: "#e3daec", bgFrom: "#22152d", swatch: "#b8a6d4" },
  { ...CH, key: "cardholder-ember", edition: "Ember Edition", image: img("cardholder-ember"), theme: "dark", bgTo: "#f3723f", bgFrom: "#33130a", swatch: "#e0582c" },
  { ...CH, key: "cardholder-moss", edition: "Moss Edition", image: img("cardholder-moss"), theme: "dark", bgTo: "#1c7d4b", bgFrom: "#092014", swatch: "#1f6a49" },
  { ...CH, key: "cardholder-sky", edition: "Sky Edition", image: img("cardholder-sky"), theme: "dark", bgTo: "#daf1fb", bgFrom: "#0b2a37", swatch: "#a7d2e6" },
  { ...CH, key: "cardholder-chalk", edition: "Chalk Edition", image: img("cardholder-chalk"), theme: "light", bgTo: "#e6d7b6", bgFrom: "#e6d7b6", swatch: "#e8dfca" },
  { ...KF, key: "keyfob-sand", edition: "Sand Edition", image: img("keyfob-sand"), theme: "light", bgTo: "#e6d7b6", bgFrom: "#e6d7b6", swatch: "#d3bf9b" },
  { ...KF, key: "keyfob-ember", edition: "Ember Edition", image: img("keyfob-ember"), theme: "dark", bgTo: "#f3723f", bgFrom: "#33130a", swatch: "#e0582c" },
  { ...KF, key: "keyfob-moss", edition: "Moss Edition", image: img("keyfob-moss"), theme: "dark", bgTo: "#1c7d4b", bgFrom: "#092014", swatch: "#1f6a49" },
  { ...KF, key: "keyfob-sky", edition: "Sky Edition", image: img("keyfob-sky"), theme: "dark", bgTo: "#daf1fb", bgFrom: "#0b2a37", swatch: "#a7d2e6" },
  { key: "tray-ink", slug: "valet-tray", name: "Valet Tray", title: "Ledra Valet Tray", edition: "Ink Edition", unit: "Tray", group: "Leather", price: 110, image: img("tray-ink"), aspect: 2.596, theme: "dark", bgTo: "#3d3a37", bgFrom: "#0b0a09", swatch: "#262422", soldOut: true,
    material: "Bridle leather", facts: ["Brass press studs", "Folds flat to travel", "Felt-free base"], size: "24 x 16 cm", note: "A place for keys, rings and coins by the door." },
  { key: "pouch-ink", slug: "zip-pouch", name: "Zip Pouch", title: "Ledra Zip Pouch", edition: "Ink Edition", unit: "Pouch", group: "Leather", price: 180, image: img("pouch-ink"), aspect: 1.639, theme: "dark", bgTo: "#3a3632", bgFrom: "#0b0a09", swatch: "#22201e",
    material: "Pebbled calf", facts: ["Brass zip", "Cotton lining", "Holds a tablet mini"], size: "26 x 17 cm", note: "Cut from one hide so the grain runs unbroken around it." },
  { key: "wallet-cognac", slug: "bifold", name: "Bifold", title: "Ledra Bifold", edition: "Cognac Edition", unit: "Wallet", group: "Leather", price: 160, image: img("wallet-cognac"), aspect: 1.271, theme: "dark", bgTo: "#c07d5d", bgFrom: "#25150e", swatch: "#9a5a2f",
    material: "Vegetable-tanned calf", facts: ["Six card slots", "Note sleeve", "Hand-burnished edges"], size: "11 x 9 cm", note: "Darkens to a deep honey within a year of pockets." },
  { key: "wallet-espresso", slug: "bifold", name: "Bifold", title: "Ledra Bifold", edition: "Espresso Edition", unit: "Wallet", group: "Leather", price: 160, image: img("wallet-espresso"), aspect: 1.271, theme: "dark", bgTo: "#8a4f38", bgFrom: "#1c0e09", swatch: "#4b2f20", soldOut: true,
    material: "Vegetable-tanned calf", facts: ["Six card slots", "Note sleeve", "Hand-burnished edges"], size: "11 x 9 cm", note: "Darkens to a deep honey within a year of pockets." },
  { key: "belt-cognac", slug: "belt", name: "Leather Belt", title: "Ledra Belt", edition: "Cognac Edition", unit: "Belt", group: "Accessories", price: 140, image: img("belt-cognac"), aspect: 0.95, theme: "dark", bgTo: "#bf7340", bgFrom: "#27170c", swatch: "#a0602f",
    material: "Bridle leather", facts: ["Solid brass buckle", "35 mm strap", "Cut to your size"], size: "35 mm x 80 to 110 cm", note: "Tell us your size at checkout and we punch it to fit." },
  { key: "lanyard-chalk", slug: "lanyard", name: "Lanyard", title: "Ledra Lanyard", edition: "Chalk Edition", unit: "Lanyard", group: "Accessories", price: 38, image: img("lanyard-chalk"), aspect: 0.365, theme: "light", bgTo: "#ddd7cb", bgFrom: "#ddd7cb", swatch: "#e8dfca",
    material: "Soft calf", facts: ["Brass trigger clip", "Folded and stitched", "Fits keys or a pass"], size: "48 cm loop", note: "Folded twice and sewn so the edge never frays." },
  { key: "lanyard-ink", slug: "lanyard", name: "Lanyard", title: "Ledra Lanyard", edition: "Ink Edition", unit: "Lanyard", group: "Accessories", price: 38, image: img("lanyard-ink"), aspect: 0.365, theme: "dark", bgTo: "#3a3632", bgFrom: "#0b0a09", swatch: "#232120",
    material: "Soft calf", facts: ["Brass trigger clip", "Folded and stitched", "Fits keys or a pass"], size: "48 cm loop", note: "Folded twice and sewn so the edge never frays." },
  { key: "apron-tan", slug: "apron", name: "Shop Apron", title: "Ledra Shop Apron", edition: "Tan Edition", unit: "Apron", group: "Workwear", price: 220, image: img("apron-tan"), aspect: 0.842, theme: "dark", bgTo: "#c08a5d", bgFrom: "#2a170c", swatch: "#a8724a",
    material: "Split suede", facts: ["Split tool pocket", "Brass rivets", "Cross-back straps"], size: "One size", note: "The same apron we wear at the bench, made in a second colour." },
  { key: "apron-ink", slug: "apron", name: "Shop Apron", title: "Ledra Shop Apron", edition: "Ink Edition", unit: "Apron", group: "Workwear", price: 220, image: img("apron-ink"), aspect: 0.842, theme: "dark", bgTo: "#3d3a37", bgFrom: "#0b0a09", swatch: "#272523", soldOut: true,
    material: "Split suede", facts: ["Split tool pocket", "Brass rivets", "Cross-back straps"], size: "One size", note: "The same apron we wear at the bench, made in a second colour." },
  { key: "tote-natural", slug: "tote", name: "Market Tote", title: "Ledra Market Tote", edition: "Natural Edition", unit: "Tote", group: "Workwear", price: 85, image: img("tote-natural"), aspect: 0.877, theme: "light", bgTo: "#e2d6bf", bgFrom: "#e2d6bf", swatch: "#e6dac2",
    material: "Waxed canvas", facts: ["Leather handles", "Riveted corners", "Inside pocket"], size: "40 x 42 cm", note: "Heavy canvas that softens and creases with use." },
  { key: "tote-wine", slug: "tote", name: "Market Tote", title: "Ledra Market Tote", edition: "Wine Edition", unit: "Tote", group: "Workwear", price: 85, image: img("tote-wine"), aspect: 0.877, theme: "dark", bgTo: "#a31f3c", bgFrom: "#1c050b", swatch: "#7a1f33", lock: { sold: 6, threshold: 10 },
    material: "Waxed canvas", facts: ["Leather handles", "Riveted corners", "Inside pocket"], size: "40 x 42 cm", note: "Unlocks once ten Natural totes have found a home (sample)." },
];

// the Ledra mark: a cursive L drawn as one continuous line (original)
export const MONOGRAM = "M150,330 C110,230 230,140 320,190 C410,240 480,110 410,75 C340,40 290,140 305,240 C318,350 300,470 245,555 C215,605 130,630 140,585 C150,545 250,555 330,600 C410,645 500,650 555,600 C585,572 570,540 540,560";
export const MONO_VIEWBOX: [number, number, number, number] = [100, 30, 500, 640];

// the film: phase lengths (vh), how much of the line each phase has drawn by its end, the chase camera's
// offset from the tip (behind, above, to the side) and the daylight colour of the sky in that stretch
export const PHASES = [
  { id: "spark", vh: 80, drawTo: 0.135, cam: [0.84, -1.57, 1.07] as [number, number, number], day: "#bfe2f5" },
  { id: "seam", vh: 100, drawTo: 0.327, cam: [0.2, 0.07, -0.4] as [number, number, number], day: "#cfe6ef" },
  { id: "contour", vh: 110, drawTo: 0.519, cam: [0.2, 0.1, -0.91] as [number, number, number], day: "#a9d3ea" },
  { id: "bond", vh: 100, drawTo: 0.73, cam: [0.36, 0.14, -0.53] as [number, number, number], day: "#93c2e0" },
  { id: "monogram", vh: 130, drawTo: 1, cam: [0.42, 0.1, -0.3] as [number, number, number], day: "#dcedf8" },
  { id: "ember", vh: 80, drawTo: 1, cam: [0.6, 0.25, 0.1] as [number, number, number], day: "#bfe2f5" },
];

export const MENU = {
  main: [
    { label: "Bestsellers", glow: "rgba(204,159,163,0.4)" },
    { label: "The Bench", glow: "rgba(169,131,95,0.4)" },
    { label: "About us", glow: "rgba(143,127,150,0.4)" },
    { label: "Contact", glow: "rgba(217,149,105,0.4)" },
  ],
  shopGlow: "rgba(240,195,152,0.4)",
};
