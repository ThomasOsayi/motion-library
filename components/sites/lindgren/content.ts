/* Lindgren Studio: a fictional contemporary furniture maker. Every name, price and line of copy is sample content. */

export const IMG = (f: string) => `/lindgren/${f}`;
export const TUN = (f: string) => `/lindgren/tun/${f}`;

export type CatKey = "seating" | "tables" | "lighting" | "storage" | "editions";

export type Product = {
  id: string;
  name: string;
  cat: CatKey;
  price: string;
  img: string;                 // file in /lindgren/tun and /lindgren
  key?: boolean;               // studio shot on a light backdrop (keyed in the tunnel)
  backdrop?: [number, number, number];
  material: string;
  colors?: string[];
  sizes?: string[];
  note: string;
};

export const PRODUCTS: Product[] = [
  { id: "orsa", name: "Orsa lounge chair", cat: "seating", price: "EUR 1,890", img: "p-lounge.jpg", key: true, backdrop: [246, 246, 246], material: "Oiled oak, wool bouclé", colors: ["#d8d2c6", "#2b2a29", "#8a7a63", "#c25a3c"], note: "A low lounge chair with a sprung back that gives a little as you lean in." },
  { id: "kil", name: "Kil bar stool", cat: "seating", price: "EUR 420", img: "p-ashstool.jpg", key: true, backdrop: [184, 188, 189], material: "Solid ash, soap finish", sizes: ["65", "75"], note: "Four splayed legs, one footrest ring, nothing else to wobble." },
  { id: "mora", name: "Mora shell chair", cat: "seating", price: "EUR 310", img: "p-shell.jpg", key: true, backdrop: [219, 215, 214], material: "Recycled polymer, beech legs", colors: ["#f4f2ee", "#2b2a29", "#c9b48f"], note: "A moulded shell on a wire base, light enough to carry with one hand." },
  { id: "tro", name: "Tro nesting tables", cat: "tables", price: "EUR 640", img: "p-nest.jpg", key: true, backdrop: [223, 224, 219], material: "Walnut veneer", sizes: ["Set of 2", "Set of 3"], note: "Three heights that slide into one footprint." },
  { id: "hals", name: "Hals stool", cat: "seating", price: "EUR 260", img: "p-blackstool.jpg", key: true, backdrop: [230, 230, 230], material: "Stained birch, felt seat", colors: ["#1f1d1c", "#e7e3dc"], note: "A round felt seat on four square legs." },
  { id: "vik", name: "Vik counter stool", cat: "seating", price: "EUR 380", img: "p-barstool.jpg", key: true, backdrop: [188, 189, 193], material: "Natural pine", sizes: ["65", "75"], note: "Turned pine with a curved footrest." },
  { id: "sten", name: "Sten side chair", cat: "seating", price: "EUR 350", img: "p-blackchair.jpg", key: true, backdrop: [192, 192, 192], material: "Lacquered shell, steel rods", colors: ["#1f1d1c", "#f4f2ee"], note: "A black shell on a fine steel cradle." },
  { id: "trio", name: "Ask dining chair", cat: "seating", price: "EUR 540", img: "p-trio.jpg", key: true, backdrop: [154, 158, 159], material: "Smoked oak, leather seat", colors: ["#3a2a20", "#1f1d1c"], note: "Bent oak arms that wrap into the back rail." },
  { id: "lill", name: "Lill footstool", cat: "seating", price: "EUR 190", img: "p-lowstool.jpg", key: true, backdrop: [189, 185, 184], material: "Reclaimed elm", note: "A three-legged stool cut from beams of a demolished barn." },
  { id: "dun", name: "Dun dining chair", cat: "seating", price: "EUR 590", img: "p-greychair.jpg", key: true, backdrop: [195, 190, 194], material: "Ash frame, felted wool", colors: ["#a8a39c", "#3f4a3b", "#c58f6a"], note: "A tall upholstered back on a slim ash frame." },
  { id: "glo", name: "Glo table lamp", cat: "lighting", price: "EUR 280", img: "p-glow.jpg", key: true, backdrop: [132, 128, 125], material: "Paper shade, walnut stem", note: "A paper drum on a walnut stem, dimmable." },
  { id: "rund", name: "Rund armchair", cat: "seating", price: "EUR 1,240", img: "p-tufted.jpg", key: true, backdrop: [203, 214, 210], material: "Buttoned leather, turned legs", note: "A buttoned back that curls around the shoulders." },
  { id: "blau", name: "Blå high stool", cat: "seating", price: "EUR 340", img: "t-bluestool.jpg", material: "Whitewashed fir", note: "A high stool with a worn top that only gets better." },
  { id: "sol", name: "Sol swivel stool", cat: "seating", price: "EUR 460", img: "t-yellowstool.jpg", material: "Cast iron, oak seat", note: "An adjustable seat on a cast iron tripod." },
  { id: "rosa", name: "Rosa armchair", cat: "seating", price: "EUR 980", img: "t-pink.jpg", material: "Velvet, tapered legs", note: "Quilted velvet on tapered black legs." },
  { id: "hav", name: "Hav side chair", cat: "seating", price: "EUR 290", img: "t-teal.jpg", material: "Polymer shell, beech", note: "A moulded seat on four angled beech legs." },
  { id: "gul", name: "Gul cafe chair", cat: "seating", price: "EUR 330", img: "t-yellowchair.jpg", material: "Plywood, birch frame", note: "A pressed plywood seat on a birch frame." },
  { id: "kupa", name: "Kupa pendant", cat: "lighting", price: "EUR 360", img: "t-dome.jpg", material: "Powder coated steel", colors: ["#d8c23c", "#1f1d1c", "#f4f2ee"], note: "A deep steel dome that throws a tight pool of light." },
  { id: "svamp", name: "Svamp lamp", cat: "lighting", price: "EUR 320", img: "t-mushroom.jpg", material: "Powder coated steel", colors: ["#d8c23c", "#f4f2ee"], note: "A mushroom cap on a single stem." },
  { id: "arm", name: "Arm desk lamp", cat: "lighting", price: "EUR 410", img: "t-arm.jpg", material: "Aluminium, spring joints", colors: ["#d86a2c", "#1f1d1c"], note: "Balanced arms that stay where you leave them." },
  { id: "glod", name: "Glöd floor lamp", cat: "lighting", price: "EUR 690", img: "t-red.jpg", material: "Steel, opal glass", note: "A red dome over a frosted glass diffuser." },
  { id: "form", name: "Form lounger", cat: "editions", price: "EUR 3,400", img: "t-olive.jpg", material: "Cast resin, bronze finish", note: "A one-piece cast seat in an edition of forty." },
  { id: "lack", name: "Lack chair", cat: "editions", price: "EUR 2,100", img: "t-gloss.jpg", material: "Lacquered plywood", note: "A tall lacquered back cut in a single curve." },
];

export const CATS: Record<CatKey, { label: string; color: string; ink: string }> = {
  seating: { label: "Seating", color: "#f76c46", ink: "#241f21" },
  tables: { label: "Tables", color: "#c6af88", ink: "#241f21" },
  lighting: { label: "Lighting", color: "#e9e778", ink: "#241f21" },
  storage: { label: "Storage", color: "#85a1c5", ink: "#241f21" },
  editions: { label: "Editions", color: "#bacfa3", ink: "#241f21" },
};

export const COLLECTIONS: { key: CatKey; n: string; text: string; cta: string; img: string; catalogue?: { title: string; color: string } ; count: string; thumb: string; thumbBg: string }[] = [
  { key: "seating", n: "01", text: "Chairs, stools and sofas built to be sat in every day", cta: "See seating", img: "c-seating.jpg", catalogue: { title: "Seating Catalogue", color: "#f76c46" }, count: "(38)", thumb: "t-pink.jpg", thumbBg: "#f76c46" },
  { key: "tables", n: "02", text: "Dining and side tables in solid wood for long dinners", cta: "See tables", img: "c-tables.jpg", count: "(24)", thumb: "p-nest.jpg", thumbBg: "#c6af88" },
  { key: "lighting", n: "03", text: "Lamps and pendants that make a room feel lived in", cta: "See lighting", img: "c-lighting.jpg", catalogue: { title: "Lighting Catalogue", color: "#e9e778" }, count: "(19)", thumb: "t-mushroom.jpg", thumbBg: "#e9e778" },
  { key: "storage", n: "04", text: "Sideboards and shelving with nothing to hide behind", cta: "See storage", img: "c-storage.jpg", count: "(16)", thumb: "p-lowstool.jpg", thumbBg: "#85a1c5" },
  { key: "editions", n: "05", text: "Limited pieces made with artists, numbered by hand", cta: "See editions", img: "c-editions.jpg", catalogue: { title: "Editions Catalogue", color: "#bacfa3" }, count: "(07)", thumb: "t-olive.jpg", thumbBg: "#bacfa3" },
];

export const NAV = ["Products", "About", "Craft", "Journal"];

export const ABOUT = {
  label: ["Lindgren Studio®", "Est.", "1998"],
  text: "We make furniture for the long haul. Every piece starts as a drawing on the workshop floor and ends up in a home where it is used, scuffed and repaired, not replaced. We pick timber we can trace, glue we can undo and finishes that age well, so a chair outlives the trend it arrived with.",
  img: "a-studio.jpg",
};

export const NEWS = [
  { title: "What a forty year old chair taught us about joinery", date: "October 14, 2026", img: "n-forms.jpg" },
  { title: "Inside the new Malmö showroom", date: "", img: "n-room.jpg" },
];

export const ADDITIONS = ["mora", "tro"];

export const QUOTE = {
  name: "Elin Lindgren",
  role: "Founder and Head of Design",
  body: [
    "Lindgren Studio designs and builds furniture in a small workshop outside Malmö, from solid timber, wool and steel that can be repaired for decades.",
    "Every piece carries a stamp with the maker's initials and the year, so the next owner knows where it came from.",
  ],
  quote: "“A good chair should feel like it has always been in the room, and stay there for another fifty years”",
  link: "More on our craft",
  img: "q-room.jpg",
  caption: ["Showroom, Södermalm", "Sample photo"],
  portrait: "q-chair.jpg",
};

export const STEPS = [
  { t: "We draw", d: "Every piece starts full size, in pencil, on the workshop floor", img: "w-design.jpg" },
  { t: "We build", d: "Joined by hand so it can be taken apart and mended", img: "w-build.jpg" },
  { t: "We finish", d: "Oiled and checked by the person who made it", img: "w-finish.jpg" },
];

export const FOOT = {
  addresses: [
    { h: "Workshop", l: ["Verkstadsgatan 12", "211 19 Malmö, Sweden", "hello@lindgren.studio", "+46 40 000 00 00", "Sample address"] },
    { h: "Showroom", l: ["Hornsgatan 48", "118 21 Stockholm, Sweden"] },
    { h: "Lindgren Copenhagen", l: ["Bredgade 7", "1260 København K", "Denmark", "dk@lindgren.studio"] },
  ],
  main: ["Products", "About", "Craft", "Journal"],
  legal: ["Careers", "Care guide", "Repairs", "Privacy Policy", "Terms and Conditions", "General Terms of Sale", "Cookie Policy"],
};
