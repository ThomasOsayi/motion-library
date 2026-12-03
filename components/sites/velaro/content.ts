// All copy for the Velaro replica. Velaro Residences, the Costa Lumera, Calvera and every name,
// price, area and number below are invented samples.

export const img = (n: string) => `/velaro/${n}`;

export const BRAND = {
  name: "Velaro",
  line2: "Residences",
  town: "Calvera",
  coastL: "Costa",
  coastR: "Lumera",
  badge: "Velaro · Residences · Velaro · Residences · ",
  tagline: "Homes made for long summers.",
};

export const PRE = { capL: "Costa", capR: "Lumera", foot1: "Velaro Residences", foot2: "Homes made for long summers." };

export const HERO = {
  left: "Salt air",
  right: "Slow days",
  tabs: ["by day", "by night"],
  cta: "View available homes",
  pins: [
    { id: "stone", x: 22.5, y: 44, title: "Built in local stone", text: "Lime render and honed limestone were chosen to weather gently, stay cool and need little upkeep." },
    { id: "light", x: 47.5, y: 51.5, title: "Light all day", text: "Deep terraces, roof decks and tall openings pull in the morning sun and keep the afternoons shaded." },
    { id: "lanes", x: 77, y: 63, title: "Garden lanes", text: "Shaded paths link the homes instead of corridors, so every front door opens onto planting." },
  ],
};

export const INTRO = { words: ["Three", "reasons", "to", "choose", "Velaro"], cap: "A coast to live on, and to come back to every year" };

export const BENEFITS = [
  {
    title: "Close to it all",
    img: "b1.jpg",
    desc: "Set between quiet coves, two golf courses and a small marina, Velaro gives you privacy at home and an easy reach to the best of the Lumera coast.",
    cap: "Twenty two homes, one shared garden",
  },
  {
    title: "Made to last",
    img: "b2.jpg",
    desc: "Low white volumes, thick walls and shaded pergolas borrow from the old coastal villages, finished with materials picked to age well in salt air.",
    cap: "Twenty two homes, one shared garden",
  },
  {
    title: "Small by design",
    img: "b3.jpg",
    desc: "Only twenty two residences sit around a single landscaped garden, which keeps the place calm, green and easy to know your neighbours in.",
    cap: "Twenty two homes, one shared garden",
  },
];

export const QUOTE = {
  text: "Shaded garden lanes take the place of hallways, so Velaro feels like a cluster of village houses rather than a block of flats.",
  who: "Design studio",
  org: "Velaro Residences",
};

export const CONCEPT = {
  cap: "The idea",
  lead: "Velaro is a gated enclave of only twenty two homes, planned around shade, privacy and long Mediterranean evenings",
  desc: "Taking its cue from the fishing villages along this shore, the project mixes calm modern architecture with lime render, local stone and gardens that are allowed to grow wild.",
};

export const SHORE = {
  cap: "Lumera",
  lines: ["West", "Lumera", "Shore"],
  sub: "Between Calvera and Porto Sel",
  desc: "Coves, golf, a sailing club and the old town are all within a short drive, so daily life happens close to home. A place made for staying put, and for coming back.",
  cta: "View available homes",
};

export const PATH = {
  lines: ["The coast you'll call", "this year"],
  script: "yours",
  stops: [
    { name: "Punta Arena", t: "45 min", x: 4, y: 81 },
    { name: "Calvera", t: "8 min", x: 18, y: 61 },
    { name: "Marisol Club", t: "4 min", x: 33, y: 59 },
    { name: "", t: "", x: 50, y: 62, home: true },
    { name: "Porto Sel", t: "18 min", x: 66, y: 60 },
    { name: "Vallena", t: "26 min", x: 81, y: 52 },
    { name: "Lumera Airport", t: "40 min", x: 95, y: 59 },
  ],
};

export const AERIAL = { a: "West Lumera Shore, Calvera", b: "Costa Lumera", c: "Mediterranean", drag: "Drag to see more" };

export const APTS = [
  { title: ["Garden", "lower level"], bedrooms: "3", area: "164 to 196 m²", desc: "A private lower level, a sunken patio and direct steps out to the garden.", cta: "Explore garden + lower level", img: "apt1.jpg" },
  { title: ["Garden", "floor"], bedrooms: "2", area: "92 to 110 m²", desc: "Walk straight from the living room onto a shaded terrace and into the shared gardens.", cta: "Explore garden floor", img: "apt2.jpg" },
  { title: ["Penthouse", "duplex"], bedrooms: "2 to 3", area: "131 to 228 m²", desc: "Two levels topped by a private roof deck with open views across the bay.", cta: "Explore penthouses", img: "apt3.jpg" },
];

export const APT_INFO = {
  cap: "A coast to live on, and to come back to every year",
  text: "Homes run from 92 to 228 sq.m., with single level and duplex plans, deep terraces and private roof decks.",
};

export const AMEN = [
  { tab: "Gated grounds", title: "Gated grounds", desc: "Shaded garden lanes take the place of hallways, so the whole enclave feels like a group of private houses.", img: "am1.jpg" },
  { tab: "Saltwater pool", title: "Saltwater pool", desc: "A long saltwater pool, a shallow pool for children, a sauna and an outdoor rain shower.", img: "am2.jpg" },
  { tab: "Covered parking", title: "Covered parking", desc: "Every space comes ready for an electric car charger, out of sight below the gardens.", img: "am3.jpg" },
  { tab: "Spa & studio", title: "Spa & studio", desc: "A small spa and a training studio for residents and their guests, open from early morning.", img: "am4.jpg" },
  { tab: "Gardens", title: "Gardens", desc: "Native planting softens the architecture, shades the lanes and needs very little water.", img: "am5.jpg" },
];

export const INTERIOR = {
  lines: ["Rooms", "full", "of"],
  script: "light",
  extras: ["Optional extras:", "• Private plunge pool", "• EV charger", "• Solar roof panels"],
  lead: "Each finish was chosen so the homes feel calm, practical and easy to live in",
  desc: "Underfloor heating in every room. Smart climate control. Keyless entry. Motorised aluminium shutters. Premium switches and fittings.",
  cta: "View available homes",
  gallery: ["g1.jpg", "g2.jpg", "g3.jpg", "g4.jpg"],
};

export const ARCH = {
  title: "Architecture",
  text: "Velaro pairs clean, low lines with the warmth of lime render, local stone and shaded pergolas",
  by: "Design by Studio Orla",
  land: "Landscape by Verde Atelier",
  cta: "Book a call now",
};

export const OTHER = {
  cap: "A coast to live on, and to come back to every year",
  items: [
    { name: "Developer", text: "Velaro Living S.L. is a sample developer created for this design study." },
    { name: "Sales & Marketing", text: "Viewings and paperwork are handled by one small sales team in Calvera." },
    { name: "Licence granted", text: "The sample project holds its building licence and all permits needed to build." },
    { name: "2027", text: "Work on the first phase is under way, with handover planned for the summer." },
  ],
};

export const CTA = {
  desc: "A short call is usually enough to find the home that suits you, whether it is a summer base, a long stay or somewhere to return to every year.",
  title: ["Open", "sea views"],
  sub: "From every roof deck",
  cta: "View available homes",
};

export const FOOT = {
  phone: "+00 (000) 555-0142",
  office: "Sales gallery",
  addr: "Paseo del Faro 12, Calvera, Costa Lumera",
  name: "Velaro Residences.",
  rights: "All rights reserved",
  links: ["Privacy policy", "Terms of use"],
  made: "Design replica",
  note: "Sample development, prices and contact details. Design replica of era-residence.com for study.",
};

export const COOKIE = { title: "Cookies", text: "This site uses cookies to give you the best possible visit.", yes: "Accept", no: "Decline" };

export const MENU = ["Home", "Select a home", "Book a call", "Contact"];

export const FORM = {
  title: "Book a call",
  text: "Leave your details and our sales team will call you back within one working day.",
  fields: ["Name", "Email", "Phone", "Message"],
  agree: "By sending this form you agree to our",
  submit: "Send",
  thanks: "Thank you",
  thanksCap: "Request received",
  thanksText: "This is a design replica, so nothing was sent. On a live site a sales manager would now reply personally.",
};
