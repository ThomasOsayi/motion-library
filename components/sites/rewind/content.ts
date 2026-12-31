// Fieldday "Rewind" is a fictional sportswear label and capsule. Every product, price, person and line of copy
// here is an invented sample for the design replica; the photos are Unsplash stock (see public/rewind/CREDITS.md).

export const BRAND = { label: "Fieldday", capsule: "Rewind", since: "1986" };

export const MENU = [
  { label: "The collection", href: "#collection", bg: "#6eb5a2", sun: ["#f2dcc0", "#e9d2b4"], body: "#0f8c66", art: "palms" },
  { label: "The artist", href: "#artist", bg: "#7ca8d2", sun: ["#7356b0", "#2f7f7c"], body: "#3a3150", art: "confetti" },
  { label: "The trainer", href: "#trainer", bg: "#eaa0cd", sun: ["#f6d36b", "#f09341"], body: "#eaa0cd", art: "bolts" },
  { label: "Lookbook", href: "#lookbook", bg: "#f09341", sun: ["#f5a3c0", "#d7dd44"], body: "#f09341", art: "shards" },
] as const;

export const INTRO = {
  first: ["Keeping pace", "since 1986"],
  kicker: "Press play on",
  second: ["The brightest decade", "there ever was"],
};

export type Product = { name: string; colour: string; price: string; imgs: string[]; swatches: string[]; span: 3 | 4; wide?: boolean };

// sample products and sample prices
export const PRODUCTS: Product[] = [
  { name: "Graphic tee", colour: "Pink", price: "$24", imgs: ["p01a", "p01b"], swatches: ["#f2b6cf", "#ffffff"], span: 4 },
  { name: "RW86 trainer", colour: "Teal", price: "$68", imgs: ["p02a", "p02b"], swatches: ["#2f7f8c", "#9c86d8"], span: 4 },
  { name: "Track jacket", colour: "Rust", price: "$52", imgs: ["p03a", "p03b"], swatches: ["#c46a3c", "#3a4f7a"], span: 4, wide: true },
  { name: "Graphic crew", colour: "Grey", price: "$40", imgs: ["p04a", "p04b"], swatches: ["#a9adb3", "#f2f2ee"], span: 3 },
  { name: "Track pants", colour: "Ink", price: "$44", imgs: ["p05a", "p05b"], swatches: ["#23252b", "#8fb3cf"], span: 3 },
  { name: "Crop tee", colour: "Sky", price: "$18", imgs: ["p06a"], swatches: [], span: 3 },
  { name: "Flared leggings", colour: "Stripe", price: "$32", imgs: ["p07a"], swatches: [], span: 3 },
  { name: "Shoulder bag", colour: "Pink", price: "$36", imgs: ["p08a", "p08b"], swatches: ["#f1c6cf", "#1f2a44"], span: 4 },
  { name: "Court set", colour: "Yellow", price: "$58", imgs: ["p09a"], swatches: [], span: 4 },
  { name: "Sunglasses", colour: "Gold", price: "$22", imgs: ["p10a"], swatches: [], span: 4 },
  { name: "Trucker cap", colour: "White", price: "$16", imgs: ["p11a"], swatches: [], span: 4 },
  { name: "Headphones", colour: "Black", price: "$48", imgs: ["p12a"], swatches: [], span: 4 },
  { name: "Crew socks", colour: "Lips", price: "$12", imgs: ["p13a"], swatches: [], span: 4 },
];

export const ARTIST = {
  title: [["Hi,"], ["I'm"], ["Nova Reyes", true], ["illustrator"], ["based"], ["in"], ["Lisbon"], ["and"], ["Oakland."]] as [string, boolean?][],
  body:
    "Nova Reyes is an illustrator drawn for this sample capsule. Her work lives on shop walls, sneaker boxes and animated loops: loud colour, big grins and characters skating through sunsets that never quite end, all built from the cassettes, ghetto blasters and roller rinks of a childhood spent outdoors.",
};

export const FAMILY = {
  label: "The Rewind family",
  members: ["The grandad", "The daughter", "The son", "The mum", "The dad"],
};

export const TRAINER = {
  name: "RW86",
  sub: "Origins 1986",
  p1: "It starts on a school track in the summer of 86, when a runner in borrowed spikes asked for something lighter, louder and cheaper than anything on the shelf. The RW86 takes that brief back out of the archive and gives it a fresh mesh upper, a chunky cushioned sole and the colours of a sunset you can wear.",
  p2: "Built for the street as much as the track, it keeps the original's low profile and wide toe while trimming the weight and softening every step. A retro runner with nothing to prove, priced for wearing every day. This trainer, its story and its specs are samples for a design replica.",
};

export const FOOTER = {
  links: [
    { label: "Legal notice", href: "#top" },
    { label: "Credits", href: "/rewind/CREDITS.md" },
  ],
  note: "Design replica in the Motion Library, after decathlonyestalgia.com. Fieldday, Rewind, Nova Reyes, the products and prices are invented samples; photos are Unsplash stock.",
};
