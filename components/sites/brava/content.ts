// All copy for the Brava Pizza replica. Brava Pizza is fictional: every location, street, dish and price
// below is sample content written for this study.

export const img = (n: string) => `/brava/${n}`;

export const BRAND = { name: "Brava", word: "BRAVA", badge: ["MY", "PIZZERIA"] };

export const LOADER = [
  { t: "Brava", bg: "var(--bv-dk0)", fg: "var(--bv-lt0)" },
  { t: "Elmwood", bg: "#2f4c9a", fg: "#dff2fb" },
  { t: "Saltmarsh", bg: "#f9d0e0", fg: "#c23a1f" },
  { t: "Northgate", bg: "#c23a1f", fg: "#f9d0e0" },
];

export const HERO_LINKS = [
  { t: "Jobs", href: "#jobs" },
  { t: "Private events", href: "#events" },
];

export const SERVICES = [
  { id: "deliver", t: "Deliver", img: "deliver.jpg", pos: "60% 85%", menu: false },
  { id: "takeaway", t: "Take away", img: "takeaway.jpg", pos: "50% 40%", menu: true },
  { id: "eatin", t: "Eat in", img: "eatin.jpg", pos: "50% 30%", menu: true },
  { id: "shop", t: "Shop", img: "shop.jpg", pos: "45% 50%", menu: false },
];

export const MARQUEE = [
  { t: "Northgate", img: "plate1.jpg" },
  { t: "Saltmarsh", img: "plate2.jpg" },
  { t: "Elmwood", img: "plate3.jpg" },
  { t: "Northgate", img: "plate4.jpg" },
  { t: "Saltmarsh", img: "plate1.jpg" },
  { t: "Elmwood", img: "plate2.jpg" },
];

export const MANIFESTO = [
  "Slow-risen dough, a wood oven that never really cools down and long tables for loud families, first dates and old friends. A corner pizzeria for the whole street, with one special per neighbourhood, fresh pasta on Sundays and drinks from just down the road. Eat in, take away or let us bring it round. Always around the corner!",
  "Pizza, piano, piano.",
];

export const SHOP = {
  title: "Good taste isn't only about the toppings.",
  titleMob: "A slice of Brava in your everyday",
  text: "Still, we couldn't resist a small run of tees and goodies that look like us: sunny streets, flour on the apron and a big grin. Caps, socks, sweats and tees, Brava style from head to toe.",
  cta: "The shop",
};

export const WALL = { word: ["Slice", "of", "life"], cards: ["wall1.jpg", "wall2.jpg", "wall6.jpg", "wall3.jpg", "wall4.jpg", "wall5.jpg"] };

export const BAND = ["The life of a neighbourhood", "with extra cheese on top"];

export const FOOT_LINKS = [
  { t: "Jobs", href: "#jobs" },
  { t: "Loyalty", href: "#loyalty" },
  { t: "Terms", href: "#terms" },
];
export const EMAIL = "hello@brava.example";

export const NOTE = "Design replica of triplettapizza.com for study. Brava Pizza is fictional; all names, prices and copy are sample content.";

export type Spot = { t: string; img: string; addr: string; menu: [string, string][] };
export const LOCATIONS: { city: string; spots: Spot[] }[] = [
  {
    city: "Northgate",
    spots: [
      { t: "Cooper Lane", img: "wall4.jpg", addr: "14 Cooper Lane, open daily 12 to 23", menu: [["Margherita di casa", "11"], ["Diavola", "13"], ["Northgate hot honey", "14"]] },
      { t: "Market Arcade", img: "loc3.jpg", addr: "Unit 6, Market Arcade, open Tue to Sun", menu: [["Marinara", "9"], ["Funghi e salsiccia", "14"], ["Tiramisu", "6"]] },
    ],
  },
  {
    city: "Saltmarsh",
    spots: [
      { t: "Harbour Steps", img: "loc2.jpg", addr: "2 Harbour Steps, open daily 12 to 22", menu: [["Burrata e pesto", "14"], ["Anchovy & caper", "13"], ["Lemon spritz", "8"]] },
    ],
  },
  {
    city: "Elmwood",
    spots: [
      { t: "Linden Square", img: "loc3.jpg", addr: "31 Linden Square, open Wed to Mon", menu: [["Quattro formaggi", "13"], ["Elmwood mushroom", "14"], ["Cacio e pepe", "12"]] },
      { t: "Elm Yard", img: "wall4.jpg", addr: "The Yard, Elm Street, weekends only", menu: [["Margherita", "10"], ["Nduja & honey", "14"], ["Affogato", "5"]] },
    ],
  },
];

/* a fresh pairing of dark + light for every lap of the page */
export const PALETTES = [
  { dark: "#0a6f74", light: "#cde8e6" },
  { dark: "#d99a00", light: "#ffedb0" },
  { dark: "#5d2f91", light: "#d2ceff" },
  { dark: "#c23a1f", light: "#f9d0e0" },
  { dark: "#2f4c9a", light: "#dff2fb" },
  { dark: "#f26a0a", light: "#f9d0e0" },
  { dark: "#0d4b36", light: "#f9d0e0" },
  { dark: "#5d2f91", light: "#c2d4a4" },
  { dark: "#0d4b36", light: "#c2d4a4" },
];
