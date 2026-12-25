// Every product, price and line of copy here is an invented sample for a fictional fragrance house.
export const P = "/nocte";

export const ANNOUNCE = [
  "sample store: nothing here can be bought",
  "free sample vial with every order over €60",
  "hand-poured candles ship within three days",
];

export const NAV = ["eau de parfum", "perfume oil", "scented candle", "collection", "essentials"];

export const HERO = { title: "Past the expected.", cta: "shop now", img: `${P}/hero.jpg` };

export type Product = {
  id: string; type?: string; name: string; price: number; variant?: string; img: string; alt?: string; badge?: string;
};

export const SPOT = {
  id: "ember-spot",
  type: "eaux de parfum",
  name: "Ember",
  price: 58,
  variant: "50 ml",
  img: `${P}/spot.jpg`,
  body: [
    "Strike a match with EMBER, a scent built around the moment a fire catches, for anyone who likes a little heat in the room.",
    "It opens bright and dry: black pepper, bitter orange and a pinch of cardamom that crackle for the first minutes on skin.",
    "The heart slows down into cedar shavings, roasted tonka and a thread of dark plum, warm without ever turning sweet.",
    "It settles on smoked birch, labdanum and soft musk, the kind of base that is still there on your scarf the next morning.",
  ],
};

export const TEASERS = [
  { title: "Sets", cta: "shop now", img: `${P}/teaser-sets.jpg`, ink: "#000" },
  { title: "Most worn", cta: "shop now", img: `${P}/teaser-best.jpg`, ink: "#fff" },
];

export const ROWS: { title: string; rail?: boolean; items: Product[] }[] = [
  {
    title: "Nocte hoodie",
    items: [
      { id: "h-night", type: "apparel", name: "Nocte Hoodie · Night", price: 64, img: `${P}/knit-night.jpg`, alt: `${P}/knit-alt.jpg` },
      { id: "h-clay", type: "apparel", name: "Nocte Hoodie · Clay", price: 64, img: `${P}/knit-clay.jpg`, alt: `${P}/knit-alt.jpg` },
      { id: "h-ash", type: "apparel", name: "Nocte Hoodie · Ash", price: 64, img: `${P}/knit-ash.jpg`, alt: `${P}/knit-alt.jpg` },
    ],
  },
  {
    title: "Collection",
    items: [
      { id: "e-ember", type: "eau de parfum", name: "Ember", price: 58, variant: "50 ml", img: `${P}/eau-ember.jpg`, alt: `${P}/eau-ember-b.jpg`, badge: "New" },
      { id: "e-dusk", type: "eau de parfum", name: "Dusk", price: 58, variant: "50 ml", img: `${P}/eau-dusk.jpg`, alt: `${P}/eau-dusk-b.jpg` },
      { id: "e-trio", name: "Ember Trio Set", price: 112, img: `${P}/eau-trio.jpg`, badge: "New" },
    ],
  },
  {
    title: "Perfume oils",
    rail: true,
    items: [
      { id: "o-dawn", type: "perfume oil", name: "Dawn", price: 32, variant: "8 ml", img: `${P}/oil-1.jpg` },
      { id: "o-noon", type: "perfume oil", name: "Noon", price: 32, variant: "8 ml", img: `${P}/oil-2.jpg` },
      { id: "o-nightfall", type: "perfume oil", name: "Nightfall", price: 32, variant: "8 ml", img: `${P}/oil-5.jpg` },
      { id: "o-pair", type: "perfume oil", name: "Pair", price: 32, variant: "2 x 4 ml", img: `${P}/oil-4.jpg` },
      { id: "o-drift", type: "perfume oil", name: "Drift", price: 32, variant: "8 ml", img: `${P}/oil-3.jpg` },
      { id: "o-prelude", type: "perfume oil", name: "Prelude", price: 32, variant: "8 ml", img: `${P}/oil-6.jpg` },
    ],
  },
];

export const TILES = [
  { title: "Our story", text: "A small fragrance house that treats scent as something you put on with your clothes, not after them.", img: `${P}/tile-story.jpg` },
  { title: "Home fragrance", text: "Candles poured by hand in small batches, each one matched to a scent from the wardrobe.", img: `${P}/tile-home.jpg` },
  { title: "Eau de parfum", text: "Four compositions made to be loud on purpose, at a concentration that lasts the whole day.", img: `${P}/tile-eau.jpg` },
  { title: "Perfume oils", text: "A quieter way to wear scent: roll-on oils that sit close to the skin and travel in a pocket.", img: `${P}/tile-oil.jpg` },
];

export const FOOT = {
  mark: "NOCTE PARFUMS",
  about:
    "a small nordic fragrance house that writes its own rules for scent. a fictional brand, made up for this design replica, with sample products and prices.",
  cols: [
    { title: "about", links: ["Our story"] },
    { title: "customer care", links: ["Contact", "FAQ", "Returns", "Terms & Conditions"] },
    { title: "stay in the loop", links: ["Join our list"] },
  ],
  legal: ["Terms & Conditions", "Privacy Policy", "Cookie Policy"],
};

export const eur = (n: number) => `€${n.toFixed(2).replace(".", ",")}`;
