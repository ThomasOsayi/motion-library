// Oriel Clay: a fictional studio for hand-built sculptural ceramics.
// Every name, piece, size, stockist, show and address below is sample content written for this design replica.

export const U = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=76`;

export const BRAND = { first: "Oriel", second: "Clay", full: "Oriel Clay", short: "ORIEL" };

/* the eight prints that scatter during the loader: top row Fig. 1 to 4, bottom row Fig. 8 to 5 */
export const FIGURES = [
  "1605117012605-b68dedd4accc",
  "1643569556871-91ec60671ed7",
  "1607556672044-6110fc499247",
  "1631125915361-b749fdeea230",
  "1674390521253-79caf82d0ceb",
  "1771523350747-638a89667c8f",
  "1726491079206-36a02e6c9cbb",
  "1631125915902-d8abe9225ff2",
];

export const HERO = { id: "1656088239658-ca839d7e8841", alt: "A rough hand-built clay jug lit from the side", w: 730, h: 584 };

export type Piece = { name: string; size: string; id: string; cat: string };

export const PIECES: Piece[] = [
  { name: "Halo Vessel", size: "28 H x 24 W x 9 D cm", id: "1643569556871-91ec60671ed7", cat: "Vessels" },
  { name: "Still Bottle", size: "34 H x 14 W x 14 D cm", id: "1631125915361-b749fdeea230", cat: "Vessels" },
  { name: "Ember Jar", size: "22 H x 19 W x 19 D cm", id: "1674390521253-79caf82d0ceb", cat: "Jars" },
  { name: "Pair of Gourds", size: "18 H x 30 W x 12 D cm", id: "1677761640321-b80251be00ca", cat: "Objects" },
  { name: "Bloom Stem Vase", size: "26 H x 12 W x 12 D cm", id: "1633000116322-d7f5cb7d3ebb", cat: "Vessels" },
  { name: "Pebble Bottle", size: "20 H x 13 W x 13 D cm", id: "1687191883721-257d8cad5b54", cat: "Vessels" },
  { name: "Quarry Trio", size: "16 to 24 H cm, set of three", id: "1631125915973-e0d155a14e4e", cat: "Sets" },
  { name: "Salt Jars", size: "12 to 21 H cm, set of three", id: "1631125916276-69bcd14e3980", cat: "Jars" },
  { name: "Speckle Cup", size: "9 H x 8 W x 8 D cm", id: "1666445844615-0a3930270f13", cat: "Tableware" },
  { name: "Sand Family", size: "6 to 30 H cm, set of seven", id: "1520408222757-6f9f95d87d5d", cat: "Sets" },
  { name: "Lattice Urn", size: "31 H x 22 W x 22 D cm", id: "1613424777445-f93a2a48e285", cat: "Objects" },
  { name: "Stacking Cups", size: "8 H x 10 W x 8 D cm each", id: "1590422749897-47036da0b0ff", cat: "Tableware" },
];

export const CATEGORIES = ["Vessels", "Jars", "Objects", "Sets", "Tableware", "Commissions"];

export const STUDIO = {
  portrait: { id: "1590605105526-5c08f63f89aa", alt: "Hands centring a pot on the studio wheel" },
  sections: [
    {
      n: 1,
      h: "Overview",
      p: [
        "Oriel Clay is a small ceramics studio on a quiet lane by the river. Every piece starts as a coil or a slab and is shaped by hand, then fired slowly in a gas kiln over two days.",
        "The work follows the clay rather than a drawing. Walls stay thick, rims stay soft, and the marks of fingers and tools are left where they fall, so no two pieces leave the studio the same.",
        "We make a few dozen pieces a season, along with a short list of commissions for homes, restaurants and galleries.",
      ],
    },
    { n: 2, h: "Stockists", list: ["Northlight Store, Copenhagen", "Field House, Bristol", "Ama Gallery, Lisbon", "The Low Room, Antwerp", "Kettle & Kiln, Melbourne", "Plain Supply, Brooklyn"] },
    {
      n: 3,
      h: "Exhibitions",
      list: ["Slow Fire, Northlight Store, 2026", "Common Ground, Ama Gallery, 2025", "Vessel / Volume, The Low Room, 2025", "First Kiln, Field House, 2024"],
    },
  ],
};

export const ARCHIVE = [
  { name: "Dune bottle, raw stoneware", year: 2025, id: "1687191883721-257d8cad5b54" },
  { name: "Riverbed jars, ash glaze", year: 2025, id: "1631125916276-69bcd14e3980" },
  { name: "Ring vessel, chalk white", year: 2024, id: "1643569556871-91ec60671ed7" },
  { name: "Harbour urn, terracotta", year: 2024, id: "1590600504282-30e4dc6f8fcc" },
  { name: "Night jug, iron slip", year: 2024, id: "1656088239658-ca839d7e8841" },
  { name: "Ochre bottle, ribbed", year: 2023, id: "1674390521253-79caf82d0ceb" },
  { name: "Stone family, seven forms", year: 2023, id: "1520408222757-6f9f95d87d5d" },
  { name: "Grain cups, speckled", year: 2023, id: "1666445844615-0a3930270f13" },
];

export const CONTACT = {
  email: "hello@orielclay.example",
  insta: "@orielclay.sample",
  tagline: "Hand built sculptural ceramics",
};

export const FOOTNOTE =
  "Design replica for study. Oriel Clay, its pieces, stockists and shows are sample content; photos from Unsplash.";
