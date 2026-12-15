// Sevenmile: fictional everyday running and movement label. All copy original; products, prices and stories are samples.

export const img = (n: string) => `/sevenmile/${n}.jpg`;

export const TICKER = [
  { id: "range", message: "Everyday kit, made to move.", label: "Shop the range", to: "shop" },
  { id: "ship", message: "Free shipping on orders over €180" },
  { id: "notes", message: "Notes from the road.", label: "Read the journal", to: "journal" },
] as const;

export const NAV = [
  { label: "Shop", to: "shop" },
  { label: "Journal", to: "journal" },
  { label: "About", to: "about" },
] as const;

export const SHOP_LINKS = [
  { label: "All products", to: "shop" },
  { label: "Clothes", to: "categories" },
  { label: "Accessories", to: "categories" },
] as const;

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;

export type Product = { id: string; name: string; price: number; image: string; frames: string[]; alt: string };

export const PRODUCTS: Product[] = [
  { id: "cadence-tee", name: "Cadence Tee", price: 55, image: img("p1"), frames: [img("p1-1"), img("p1-2")], alt: "Runner in a pale pink tee and black shorts against a sunlit wall" },
  { id: "easy-tank", name: "Easy Layer Tank", price: 48, image: img("p2"), frames: [img("p2-1"), img("p2-2")], alt: "Woman in a grey tank and loose white trousers on stone steps" },
  { id: "mile-hoodie", name: "Mile Hoodie", price: 110, image: img("p3"), frames: [img("p3-1"), img("p3-2")], alt: "Woman in a black hoodie and joggers sitting by a metal wall" },
  { id: "lap-crew", name: "Lap Crew Sweat", price: 90, image: img("p4"), frames: [img("p4-1"), img("p4-2")], alt: "Man in a black crew sweatshirt and tan bucket hat" },
];

export const CATEGORIES = [
  { label: "Clothes", image: img("cat-clothes") },
  { label: "Accessories", image: img("cat-accessories") },
] as const;

export const LOOK = {
  title: ["WINTER26’", "LOOPBACK CREAM"],
  copy:
    "Made for the short grey days, Winter 2026 brings soft loopback cotton, brushed knits and quiet layers to the Sevenmile staples, so the walk to the track and the slow mile home feel like the same outfit.",
  link: "See the edit",
  big: { src: img("look1"), alt: "Man in a cream knit sweater sitting on stadium steps" },
  a: { src: img("look2"), alt: "A rust beanie and grey knit laid out on white sheets" },
  b: { src: img("look3"), alt: "A plain white long sleeve laid flat with sneakers" },
};

export const JOURNAL = {
  title: "Past the finish line.",
  paras: [
    "Notes on the people, routes and small habits that keep us moving. From the first loop before work to the long way back from the shops, we follow how ordinary days wear in the clothes we run in.",
    "A place for shorter days, busy pavements and the quiet stretch after the last mile. For a well-worn cuff, a new shortcut or a reason to go out once more. The Sevenmile Journal keeps track, one sample story at a time.",
  ],
  link: "Read the journal",
  cards: [
    { kicker: "Street notes", title: "Seven miles before breakfast", image: img("j1"), alt: "Man in a two-tone jacket against a poster wall" },
    { kicker: "Small details", title: "The things that keep you going", image: img("j2"), alt: "Close view of a runner's grey shoes on asphalt" },
  ],
};

export const CLOSING = {
  place: "Riverside Loop, Lisbon",
  coords: "38.7071° N, 9.1355° W",
  title: ["Same city,", "longer loops."],
  image: img("close"),
};

export const FOOTER = {
  cols: [
    { h: "Shop", links: ["All products", "Clothes", "Accessories"] },
    { h: "Help", links: ["Contact", "Shipping & Returns", "Size Guide", "FAQ"] },
    { h: "Sevenmile", links: ["About", "Journal"] },
  ],
  languages: ["English", "Português", "Français"],
  countries: ["Portugal", "France", "Germany", "Italy", "Netherlands", "Spain", "United Kingdom", "United States"],
  social: ["YouTube", "Instagram"],
  legal: ["Terms & Conditions", "Privacy Policy", "Cookies Policy"],
  credit:
    "Design replica for the Motion Library, after morrow.valerian.studio. Brand, copy and products are fictional samples; photos from Unsplash.",
};
