// Morsel Chocolate: a fictional Copenhagen chocolate shop. Every name, product, price, rating and review
// on this page is sample content for a design replica (layout and motion after simplychocolate.dk).

export const U = (id: string, w = 1400, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=74`;

export type Shell = "dark" | "milk" | "white";
export type Flavour = { id: string; name: string; desc: string; shell: Shell; fill: string; bits?: string };

// Bite renders are drawn in Art.tsx from shell + filling colours.
export const FLAVOURS: Flavour[] = [
  { id: "dagmar", name: "Dark Dagmar", desc: "Dark chocolate around a soft almond marzipan centre.", shell: "dark", fill: "#e9cf98" },
  { id: "toffee", name: "Toffee Tove", desc: "Dark chocolate with a slow-cooked butter toffee filling.", shell: "dark", fill: "#c98a3c" },
  { id: "sigurd", name: "Salty Sigurd", desc: "Dark chocolate packed with roasted, salted almonds.", shell: "dark", fill: "#5b3420", bits: "#d8b07a" },
  { id: "konrad", name: "Crunchy Konrad", desc: "Milk chocolate with crisp caramel shards and flaky salt.", shell: "milk", fill: "#e0a85a", bits: "#f4d79b" },
  { id: "kasper", name: "Cookie Kasper", desc: "Milk chocolate filled with cookie dough and dark chips.", shell: "milk", fill: "#d9b27e", bits: "#3b2116" },
  { id: "carl", name: "Coco Carl", desc: "Milk chocolate with coconut, tart cranberry and white chocolate.", shell: "milk", fill: "#f3ead8", bits: "#b5253a" },
  { id: "liv", name: "Liquorice Liv", desc: "White chocolate with salted liquorice crumble.", shell: "white", fill: "#f3e7cf", bits: "#1d1714" },
  { id: "rosa", name: "Ruby Rosa", desc: "White chocolate with freeze-dried raspberry and liquorice.", shell: "white", fill: "#f2a3b5", bits: "#c23a5c" },
  { id: "pia", name: "Pistachio Pia", desc: "Milk chocolate filled with pistachio cream and crunch.", shell: "milk", fill: "#a8b85a", bits: "#6f8a2e" },
  { id: "pianoir", name: "Pistachio Noir", desc: "Dark chocolate filled with pistachio cream and crunch.", shell: "dark", fill: "#9fb24f", bits: "#5e7a26" },
  { id: "piablanc", name: "Pistachio Blanc", desc: "White chocolate filled with pistachio cream and crunch.", shell: "white", fill: "#b7c36a", bits: "#6f8a2e" },
];

export type BoxShape = "heart" | "square";
export type GiftBox = {
  key: string; name: string; words: [string, string]; shape: BoxShape; size: "S" | "M" | "L";
  grams: number; price: number; sub: string; flavours: string[]; lid: string; lidInk: string;
};

// The picker: six boxes, one default. `flavours` drives the "In your box" list below.
export const BOXES: GiftBox[] = [
  { key: "thinking", name: "Thinking of you", words: ["Thinking", "of you"], shape: "square", size: "S", grams: 120, price: 119,
    sub: "The smallest box, three flavours.", flavours: ["pia", "dagmar", "konrad"], lid: "#f4efe6", lidInk: "#36241a" },
  { key: "little", name: "Just a little", words: ["Just a", "little"], shape: "heart", size: "S", grams: 100, price: 139,
    sub: "A small heart, four flavours.", flavours: ["konrad", "rosa", "liv", "pia"], lid: "#e8508f", lidInk: "#fff4f7" },
  { key: "both", name: "Best of both", words: ["Best of", "both"], shape: "heart", size: "M", grams: 200, price: 219,
    sub: "Six flavours in one heart.", flavours: ["piablanc", "pia", "liv", "toffee", "sigurd", "carl"], lid: "#c8102e", lidInk: "#fff3e6" },
  { key: "roses", name: "Better than roses", words: ["Better", "than roses"], shape: "square", size: "M", grams: 240, price: 229,
    sub: "Five flavours in one box.", flavours: ["pia", "konrad", "kasper", "dagmar", "liv"], lid: "#f2a7c3", lidInk: "#5a1730" },
  { key: "rainy", name: "Rainy day kit", words: ["Rainy", "day kit"], shape: "square", size: "L", grams: 360, price: 339,
    sub: "Seven flavours in one box.", flavours: ["pianoir", "pia", "sigurd", "liv", "dagmar", "konrad", "carl"], lid: "#f1ece2", lidInk: "#2a1d16" },
  { key: "heart", name: "All my heart", words: ["All my", "heart"], shape: "heart", size: "L", grams: 400, price: 399,
    sub: "The big heart with eight flavours.", flavours: ["pia", "pianoir", "piablanc", "dagmar", "kasper", "liv", "konrad", "toffee"], lid: "#7d1d3f", lidInk: "#ffd9e6" },
];
export const DEFAULT_BOX = "little";

export const HERO = {
  eyebrow: "Christmas gifts",
  title: "Christmas, sent ahead",
  text: "Gift hearts and a bauble box, filled and wrapped by hand in our Copenhagen kitchen.",
  photo: U("1481391319762-47dff72954d9", 1600, 1600),
  cards: [
    { id: "xmas-heart", name: "Christmas heart S, 100 g", price: 139, art: { shape: "heart" as const, lid: "#1f5b3a", ink: "#f6e7c8", words: ["Merry", "little"] } },
    { id: "bauble", name: "Bauble box, 90 g", price: 99, art: { shape: "square" as const, lid: "#b3202b", ink: "#fbeed6", words: ["Bauble", "box"] } },
  ],
  more: "See all Christmas gifts",
  deadline: "Order by 20 December to arrive before Christmas.",
};

export const BAND = {
  title: "Seen it everywhere?",
  text: "Creamy white chocolate with salted liquorice crumble.",
  cta: "Taste Liquorice Liv",
};

export const PICKER = {
  eyebrow: "Advent gifts and small boxes",
  label: "Choose a box",
  trust: ["Free shipping over 400 DKK", "Ships in 1 to 3 working days", "All natural", "Made in Copenhagen"],
  facts: "Ingredients and nutrition",
};

export const TASTES = {
  eyebrow: "In the box",
  title: "The flavours in your box",
  sub: "The list changes with the box you picked above.",
};

export type Bar = { id: string; name: string; price: number; color: string; accent: string; photo: string; badge?: string };
export const RAIL = {
  eyebrow: "For every day and for giving",
  title: "Protein bars and bites",
  cta: "All of Morsel Active",
  items: [
    { id: "pb-rich", name: "Protein bar case, 15 pcs. Morsel® Rich Rasmus", price: 349, color: "#d79a2b", accent: "#2b1a12", photo: U("1599599810769-bcde5a160d32", 900, 900) },
    { id: "pb-speedy", name: "Protein bar case, 15 pcs. Morsel® Speedy Sofie", price: 349, color: "#2aa6c8", accent: "#14262d", photo: U("1606312619070-d48b4c652a52", 900, 900) },
    { id: "pb-sixpack", name: "Protein bar case, 15 pcs. Morsel® Sixpack Silas", price: 349, color: "#d8355a", accent: "#2a1418", photo: U("1549007994-cb92caebd54b", 900, 900) },
    { id: "pb-mix", name: "Protein bar mix case, 15 pcs. Rich Rasmus, Sixpack Silas and Speedy Sofie", price: 349, color: "#e9e2d2", accent: "#2a1d16", photo: U("1548907040-4baa42d10919", 900, 900), badge: "New flavour" },
    { id: "pb-bites", name: "Protein bites, 20 pcs. Morsel® Peanut Pelle", price: 199, color: "#7ab547", accent: "#1d2a14", photo: U("1511381939415-e44015466834", 900, 900) },
  ] as Bar[],
};

export const REVIEWS = {
  title: "What customers say",
  score: "4.5 of 5",
  count: "Sample rating, placeholder",
  recommend: "Sample share who recommend us",
  where: "Connect a review provider to show real numbers",
  note: "Reviews of the shop, not of single products.",
  all: "See all reviews",
  tiles: Array.from({ length: 6 }, (_, i) => ({
    verdict: "Sample review",
    text: [
      "Placeholder copy. A real, verified customer review from your review provider appears here.",
      "Placeholder copy for a short review.",
      "Placeholder copy. Reviews are never written by the shop.",
      "Placeholder copy for a short review.",
      "Placeholder copy. Long reviews are clamped to five lines and open in full on click.",
      "Placeholder copy for a short review.",
    ][i],
    who: "Sample customer",
  })),
};

export const NAV = {
  left: [
    { label: "Chocolate", mega: [
      { head: "Chocolate bars", links: ["Dark chocolate", "Milk chocolate", "White chocolate", "Liquorice", "Marzipan", "Caramel", "Pistachio"] },
      { head: "Gift boxes", links: ["Chocolate hearts", "Small gift boxes", "Luxury boxes", "Gifts under 100", "Gifts under 200", "Gifts under 300"] },
      { head: "Bites", links: ["Chocolate bites", "For the office", "For weddings"] },
      { head: "Christmas", links: ["Christmas chocolate", "Advent calendars", "Limited edition"] },
    ], promo: { title: "Christmas chocolate", cta: "See more", photo: U("1607920591413-4ec007e70023", 700, 700) } },
    { label: "Morsel Active", mega: [
      { head: "Protein bars", links: [] },
      { head: "Protein bites", links: [] },
    ], promo: { title: "Morsel Active", sub: "Fuel for long days", cta: "See more", photo: U("1599599810769-bcde5a160d32", 700, 700) } },
    { label: "For business" },
  ],
  right: ["Our story", "Find a shop"],
  b2b: "Business shop",
};

export const FOOTER = {
  cols: [
    { head: "Info", links: ["Terms of sale", "Shipping and returns", "Right of withdrawal", "Privacy policy", "Food safety report", "FAQ", "Contact"] },
    { head: "Business", links: ["Log in", "Create a business profile", "Company chocolate"] },
    { head: "About Morsel®", links: ["About us", "Natural ingredients", "How we make it", "Responsibility", "Our team"] },
  ],
  draw: {
    title: "Win a box of chocolate",
    text: "We draw a new winner every month.",
    winner: "Last winner: sample name, Copenhagen",
    consent:
      "Sample consent copy. By entering you agree to receive emails from Morsel Chocolate (a fictional brand). You can unsubscribe at any time from any email.",
    check: "I accept the terms of the draw",
    cta: "Enter the draw",
  },
  hello: { head: "Say hello!", lines: ["hello@morsel.example", "Morsel Chocolate Kitchen (sample)", "Sample Street 12", "2300 Copenhagen S"] },
  cancel: "Cancel a purchase",
  copy: "© 2026 Morsel®. Design replica, all content is sample.",
};

export const FOOTNOTE =
  "Morsel Chocolate is a fictional brand. This page is a design replica for study, after simplychocolate.dk (Awwwards Site of the Year 2017). Products, prices, ratings, reviews and the prize draw are sample content; photos from Unsplash, product art drawn in code.";

export const fmt = (n: number) =>
  n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " DKK";
