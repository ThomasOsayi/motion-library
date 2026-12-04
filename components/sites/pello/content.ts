export const U = (id: string, w = 1000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

// hero tiles: photo + the flat colour behind it
export const TILES = [
  { img: "1588373214553-41e0b81546bb", bg: "#e9b97f" },
  { img: "1758523907012-7925a9793398", bg: "#d9573f" },
  { img: "1760497925673-d2f56ed4d8f9", bg: "#e7b27a" },
  { img: "1770254082099-061fb0132318", bg: "#b5a3e8" },
  { img: "1700748909387-e27f178c7115", bg: "#f2d64b" },
  { img: "1607378119679-1b10e82b3704", bg: "#b5a3e8" },
  { img: "1623717217554-72ca676de535", bg: "#7f8f3d" },
  { img: "1586023492125-27b2c045efd7", bg: "#f2d64b" },
  { img: "1564564244660-5d73c057f2d2", bg: "#e9b97f" },
];

export const CHIPS = { a: "1598300042247-d088f8ab3a91", b: "1620395458832-6436796c2d4c", c: "1688569606934-c97a219313d2" };

export const PRODUCTS = [
  { name: "Lume chair", from: 329, img: "1640938776314-4d303f8a1380", bg: "#e8e3dc", swatches: ["#e6c440", "#7a7a72", "#2b2b2b", "#a9c8e8"] },
  { name: "Tide chair", from: 450, img: "1592078615290-033ee584e267", bg: "#d2c2ae", swatches: ["#eeeeea", "#2b2b2b"] },
];

export const CARE = [
  { k: "Sustainable materials", v: "Shells moulded from recycled fishing nets", n: "01" },
  { k: "Made in Portugal", v: "Built in a family workshop near Porto", n: "02" },
  { k: "Designed to last", v: "Five-year warranty on every frame", n: "03" },
];

export const STRIP = [
  { img: "1588373214553-41e0b81546bb", bg: "#b5a3e8" },
  { img: "1760497925673-d2f56ed4d8f9", bg: "#e9b97f" },
  { img: "1611695434369-a8f5d76ceb7b", bg: "#b5a3e8" },
  { img: "1758523907012-7925a9793398", bg: "#e9b97f" },
  { img: "1623717217554-72ca676de535", bg: "#7f8f3d" },
  { img: "1700748909387-e27f178c7115", bg: "#f2d64b" },
  { img: "1770254082099-061fb0132318", bg: "#b5a3e8" },
  { img: "1586023492125-27b2c045efd7", bg: "#7f8f3d" },
  { img: "1564564244660-5d73c057f2d2", bg: "#f2d64b" },
];

export const QUIZ = { q: "What is your main reason for buying a chair?", a: ["Work, day and night", "Leisure and reading", "Dinners with friends", "A bit of everything"] };

export const TEAM = [
  { name: "Inês Moura", role: "Co-founder, product", img: "1625241152315-4a698f74ceb7", text: "Pello is a small company that believes good furniture should look kind and feel kind. Every piece is designed to make home life easier and to leave less behind.", quote: "We think furniture should look good while doing good." },
  { name: "Tomás Reis", role: "Co-founder, design", img: "1522529599102-193c0d76b5b6", text: "The world does not need another chair, unless it is a better one. Ours start in the workshop, with materials other people throw away.", quote: "The most comfortable chair you can pull up to the table." },
];

export const MATERIALS = [
  { group: "Shells", items: [["Recycled nylon from fishing nets", "Portugal"], ["Cork composite seat pads", "Alentejo"], ["Plant-based colour pigments", "Netherlands"]] },
  { group: "Frames", items: [["Powder-coated recycled steel", "Portugal"], ["FSC-certified ash", "Spain"], ["Water-based lacquer", "Portugal"]] },
  { group: "Packaging", items: [["Moulded paper pulp corners", "Portugal"], ["Recycled cardboard, no plastic", "Portugal"]] },
];

export const STORIES = [
  { t: "A good goodbye", d: "Since we started in 2021, our focus has been on lasting, quiet design. This is how we retire a colour, and what happens to the last batch.", date: "March 20, 2026", tag: "Design", bg: "#d5c4b0" },
  { t: "From warehouse to workshop: the people behind the Lume", d: "A walk through the family workshop that builds every frame, and the small changes that made the chair stronger and lighter.", date: "January 14, 2026", tag: "Places", bg: "#e3ddd4" },
  { t: "One chair, four rooms", d: "How the same chair moves from a desk to a dining table to a balcony, and why we designed it to stack.", date: "November 2, 2025", tag: "Homes", bg: "#d5c4b0" },
  { t: "What a fishing net becomes", d: "Following a net from the harbour at Matosinhos to the moulding press, step by step.", date: "September 9, 2025", tag: "Materials", bg: "#e3ddd4" },
  { t: "Colour is a material too", d: "Our designers on choosing a palette that ages well and looks right next to wood, stone and plants.", date: "June 18, 2025", tag: "Design", bg: "#d5c4b0" },
];

export const FAQ = [
  ["Does the chair have a warranty?", "Every frame carries a five-year warranty against defects in materials and workmanship."],
  ["Do the seat pads have a warranty?", "Cork pads are covered for two years. They are replaceable, so you never need a new chair for a tired pad."],
  ["Where do you ship?", "Across the EU and the United Kingdom. Other countries on request."],
  ["How much is shipping?", "Shipping is calculated at checkout from your address and the number of pieces."],
  ["How long will my order take?", "Most orders leave the workshop within five working days, then two to six days in transit."],
  ["How do I track my order?", "You get a tracking link by email the moment your parcel leaves us."],
  ["Can I change or cancel my order?", "Yes, until it leaves the workshop. Write to us with your order number."],
];

export const INSTA = [
  { img: "1694787687581-1017bc357e33", t: "Colour, as usual, does the talking." },
  { img: "1586023492125-27b2c045efd7", t: "The Lume at its happiest: by a window, with coffee." },
  { img: "1642030046046-4147729c9b40", t: "Dining tables are where stories are made." },
];
