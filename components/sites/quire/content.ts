// Quire Editions is a fictional art book publisher. Every book, price and line of copy here is sample content
// written for this design replica. Book shots are rendered from generated covers; the three editorial photos are
// from Unsplash (credited in FOOTNOTE).

export const P = "/quire";

export const ANNOUNCEMENT = "Free shipping within the EU on orders over €125";

export const NAV = ["Home", "Shop", "About", "Publishing", "For business", "Journal", "Support", "Contact", "Search"];

export const HERO = {
  caption: "Rosa Vint's first monograph",
  title: "Loud Quiet Rooms",
  cta: "Out now",
  image: `${P}/hero.jpg`,
  detail: `${P}/hero2.jpg`,
};

export const FEATURED = {
  id: "loud-quiet-rooms-collector",
  title: "Loud Quiet Rooms (box set edition)",
  price: 189,
  images: [`${P}/g1.jpg`, `${P}/g2.jpg`, `${P}/g3.jpg`, `${P}/g4.jpg`],
  cartImage: `${P}/g2.jpg`,
};

export const STATEMENT = "Books you keep, reread and one day hand on.";

export const TILES = [
  { text: "Journal: notes from the studio", image: `${P}/journal.jpg`, size: "large" },
  { text: "A shelf worth styling", image: `${P}/interior.jpg`, size: "small" },
  { text: "Inside six artist studios", image: `${P}/studios.jpg`, size: "medium" },
  { text: "Give a gift card", image: `${P}/gift.jpg`, size: "medium" },
] as const;

export const FRESH_TITLE = "Fresh off the press";

export const PRODUCTS = [
  { name: "PAPER WEATHER", price: 45, image: `${P}/m1.jpg` },
  { name: "PAPER WEATHER", price: 45, image: `${P}/m2.jpg` },
  { name: "PAPER WEATHER", price: 45, image: `${P}/m3.jpg` },
  { name: "The Long Table: Journal 04", price: 28, image: `${P}/m4.jpg` },
  { name: "FIELD NOTES ON COLOUR", price: 39, image: `${P}/m5.jpg` },
  { name: "SLOW ARCHES", price: 52, image: `${P}/m6.jpg` },
  { name: "Half and Half: Studio Lemke", price: 35, image: `${P}/m7.jpg` },
  { name: "LOUD QUIET ROOMS", price: 65, image: `${P}/m8.jpg` },
];

export const NEWSLETTER = { title: "Hear it first", placeholder: "name@email.com" };

export const FOOTER = {
  brand: "Quire",
  tagline: "Books that ask to be held.",
  links: ["Instagram", "LinkedIn", "Facebook", "Support", "Shipping Policy", "Refund Policy", "Privacy Policy"],
  country: "Netherlands",
  currency: "(EUR €)",
};

export const FOOTNOTE =
  "Quire Editions is a fictional publisher: every book, price and line of copy is sample content. A design replica of mendo.nl for the Motion Library. Book shots rendered from generated covers; photos by Unsplash contributors.";

export const euro = (n: number) => "€" + n.toFixed(2).replace(".", ",");
