// Kernwell Type Foundry: a fictional type foundry and font store.
// Every family name, licence price, article and studio below is sample content written for this design replica.
// The specimens are set in open-source Google Fonts; the family names on them are invented.

export const U = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=76`;

/** CSS font stacks (variables come from next/font in app/sites/kernwell/page.tsx) */
export const F = {
  morrow: "var(--kw-fraunces)",
  halden: "var(--kw-archivo)",
  brunt: "var(--kw-bricolage)",
  bobbin: "var(--kw-fredoka)",
  ferro: "var(--kw-familjen)",
  vantage: "var(--kw-intertight)",
  oxbow: "var(--kw-schibsted)",
  quill: "var(--kw-syne)",
  larch: "var(--kw-youngserif)",
  tamsin: "var(--kw-instrument)",
  lumen: "var(--kw-newsreader)",
  ledger: "var(--kw-jetbrains)",
  script: "var(--kw-pinyon)",
};

export const NAV = ["All fonts", "Font starter kit", "Fonts in use", "Academy", "Support"];

export type Badge = { t: string; c: "red" | "blue" | "yellow" } | null;

export const BANNERS = [
  { id: "morrow", name: "Morrow", sub: "One serif. Every season.", badge: { t: "New", c: "red" } as Badge, font: F.morrow, weight: 560, size: 13.4, msize: 16, ground: "morrow", big: true },
  { id: "halden", name: "Halden Grotesk", sub: "Clear. Quiet. Alpine.", badge: { t: "New", c: "red" } as Badge, font: F.halden, weight: 700, size: 10.2, msize: 17, ground: "photo", photo: "1464822759023-fed622ff2c3b", big: true },
  { id: "bobbin", name: "Bobbin", sub: "Drawn from a single looping line.", badge: { t: "Early access", c: "blue" } as Badge, font: F.bobbin, weight: 700, size: 9.2, msize: 17, ground: "bobbin", big: false },
  { id: "brunt", name: "Brunt", sub: "Loud on purpose.", badge: { t: "Early access", c: "blue" } as Badge, font: F.brunt, weight: 800, size: 9, msize: 17, ground: "brunt", big: false },
] as const;

export const PANGRAMS = [
  "Sphinx of black quartz, judge my vow.",
  "Pack my box with five dozen liquor jugs.",
  "The five boxing wizards jump quickly.",
  "How vexingly quick daft zebras jump!",
  "Jackdaws love my big sphinx of quartz.",
  "Waltz, bad nymph, for quick jigs vex.",
  "Quick zephyrs blow, vexing daft Jim.",
  "Fix problem quickly with galvanized jets.",
  "Bright vixens jump; dozy fowl quack.",
  "Five quacking zephyrs jolt my wax bed.",
  "Jived fox nymph grabs quick waltz.",
  "Glib jocks quiz nymph to vex dwarf.",
];

export type Family = {
  name: string; tag: string; styles: string; extra: string; font: string; weight: number; italic?: boolean;
  badge: Badge; collection?: boolean; aa?: string;
};

export const FAMILIES: Family[] = [
  { name: "Morrow Serif Collection", tag: "One serif.\nEvery season.", styles: "64 styles + Variable cut", extra: "From Text to Display", font: F.morrow, weight: 560, badge: { t: "New", c: "red" }, collection: true },
  { name: "Halden Collection", tag: "Clear. Quiet. Alpine.", styles: "96 styles + Variable cut", extra: "Including Italics", font: F.halden, weight: 700, badge: { t: "New", c: "red" }, collection: true },
  { name: "Brunt", tag: "A grotesk with a short temper.", styles: "16 styles + Variable cuts", extra: "Including Italics", font: F.brunt, weight: 800, badge: { t: "Early access", c: "blue" } },
  { name: "Bobbin", tag: "Drawn from a single looping line.", styles: "20 styles + Variable cut", extra: "Including Italics", font: F.bobbin, weight: 600, badge: { t: "Early access", c: "blue" } },
  { name: "Ferro Collection", tag: "Ironwork proportions, soft joins.", styles: "30 styles + Variable cut", extra: "Including Italics", font: F.ferro, weight: 700, badge: { t: "New", c: "red" }, collection: true },
  { name: "Vantage Sans", tag: "The workhorse, retuned.", styles: "40 styles + Variable cut", extra: "Including Italics & Text", font: F.vantage, weight: 700, badge: { t: "Update", c: "yellow" } },
  { name: "Oxbow Collection", tag: "Bends where the river bends.", styles: "52 styles + Variable cuts", extra: "", font: F.oxbow, weight: 800, badge: { t: "New", c: "red" }, collection: true },
  { name: "Quill", tag: "Wide, odd and proud of it.", styles: "24 styles + Variable cut", extra: "Including Italics", font: F.quill, weight: 700, badge: { t: "New", c: "red" } },
  { name: "Larch", tag: "A sturdy serif with bark.", styles: "18 styles + Variable cuts", extra: "Including Italics", font: F.larch, weight: 400, badge: null },
  { name: "Tamsin", tag: "Narrow, bookish, a little dramatic.", styles: "22 styles + Variable cut", extra: "Including Italics & Cyrillic support", font: F.tamsin, weight: 400, badge: null },
  { name: "Lumen", tag: "Hairline light for quiet pages.", styles: "18 styles + Variable cuts", extra: "Including Italics", font: F.lumen, weight: 300, badge: null },
  { name: "Ledger Mono Collection", tag: "Every glyph the same width.", styles: "120 styles + Variable cut", extra: "Including Italics and Cyrillic Support", font: F.ledger, weight: 700, badge: null, collection: true },
];

export type Slide = { title: string; tags: string[]; img: string; alt: string; bg?: string };

export const IN_USE: Slide[] = [
  { title: "Saltmarsh Press", tags: ["Editorial", "Morrow Serif", "Print"], img: "1503694978374-8a2fa686963a", alt: "A printing press running sheets of newsprint" },
  { title: "Field Notes on Ink", tags: ["Branding", "Lumen", "Stationery"], img: "1455390582262-044cdead277a", alt: "A fountain pen writing on lined paper" },
  { title: "Corner Café", tags: ["Signage", "Halden Grotesk"], img: "1501339847302-ac426a4a7cbb", alt: "A café counter with a lit sign and hanging lamps" },
  { title: "Paper Goods", tags: ["Packaging", "Bobbin", "Retail"], img: "1544816155-12df9643f363", alt: "A plain kraft tote bag on a light wall" },
  { title: "Swatch Library", tags: ["Identity", "Quill"], img: "1561070791-2526d30994b5", alt: "Colour swatches and a sketchbook on a desk" },
  { title: "Shelf Life", tags: ["Book covers", "Larch", "Tamsin"], img: "1513475382585-d06e58bcb0e0", alt: "A hand pulling a book from a crowded shelf" },
];

export const ACADEMY: Slide[] = [
  { title: "Five Families for Car Culture", tags: ["Guides", "Automotive"], img: "1494976388531-d1058494cdd8", alt: "A black sports car in an empty car park" },
  { title: "Why Libraries Love a Serif", tags: ["Type History"], img: "1507842217343-583bb7270b66", alt: "Tall wooden shelves full of old books" },
  { title: "Reading Spines at a Distance", tags: ["Design Basics", "Legibility"], img: "1524578271613-d550eacf6090", alt: "Colourful book spines on white shelves" },
  { title: "Texture, Paper and Grain", tags: ["Print"], img: "1586075010923-2dd4570fb338", alt: "A sheet of crumpled white paper" },
  { title: "Colour Before Letterforms", tags: ["Design Basics", "Colour"], img: "1541701494587-cb58502866ab", alt: "Red and blue ink clouds in water" },
  { title: "Mountains, Margins and Air", tags: ["Layout"], img: "1506905925346-21bda4d32df4", alt: "Snowy peaks above a sea of clouds" },
];

export const STUDIOS = [
  { t: "NORTHWIND", font: F.halden, w: 800, c: "#1b3a8a", s: 1, ls: "0.02em" },
  { t: "Pell & Co.", font: F.morrow, w: 600, c: "#7a2b18", s: 1.15, it: true },
  { t: "orbit", font: F.quill, w: 700, c: "#111", s: 1.3 },
  { t: "HALCYON", font: F.larch, w: 400, c: "#0e5a4a", s: 1.05, ls: "0.08em" },
  { t: "fieldnote", font: F.ledger, w: 700, c: "#333", s: 1 },
  { t: "Muna", font: F.bobbin, w: 600, c: "#e2432a", s: 1.4 },
  { t: "BRAVURA", font: F.brunt, w: 800, c: "#111", s: 1.05 },
  { t: "tessel.", font: F.vantage, w: 700, c: "#5b3cc4", s: 1.25 },
];

export const FOOTER_FAMILIES = [
  "Morrow", "Halden Grotesk", "Ferro", "Oxbow", "Vantage Sans", "Larch", "Tamsin", "Lumen", "Ledger Mono", "Brunt", "Bobbin",
  "Quill", "Arbor Sans", "Sable", "Kestle", "Wicket", "Tollan", "Meridel", "Gansey", "Corrie", "Pewter", "Holm Mono",
  "Brackwater", "Ostler", "Fennick", "Linnet", "Rook Serif", "Rook Sans", "Rook Slab", "Ambry", "Pillar", "Tessa",
  "Halden Mono", "Wren Display", "Calder Text", "Quarrel", "Nib", "Fathom", "Mallow", "Parlance", "Sorrel", "Brisk",
  "Hollin", "Tanager", "Glebe", "Morrow Text", "Swale", "Hearth", "Quoin", "Strand", "Marl", "Tamsin Wide",
  "Kiln", "Ledger Sans", "Oriel", "Cobble", "Burin", "Plinth", "Selvedge", "Dunlin", "Ferro Stencil", "Lumen Script", "Ashlar",
];

export const FOOTER_COLS = [
  { t: "Support", l: ["Contact us", "Font licences", "Free to try", "FAQs", "EULA"] },
  { t: "About us", l: ["Studio", "Clients", "Team"] },
  { t: "Follow us", l: ["Newsletter", "Journal", "Video"] },
];
export const FOOTER_MORE = [
  { t: "More Kernwell", l: ["All fonts", "Early access", "Font starter kit", "Fonts in use", "Academy", "About us"] },
  { t: "From the lab", l: ["Inspiration", "Studio playlist"] },
];
export const FOOTER_MICRO = [
  { t: "Microsites", l: ["Morrow", "Halden Grotesk", "Ferro", "Bobbin", "Lumen"] },
  { t: "Sister projects", l: ["Kernwell Press", "Goods & Sundries", "Starter Kit", "Trial Room"] },
];

export const MENU = {
  main: ["All fonts", "Early access", "Font starter kit", "Fonts in use", "Academy", "About us"],
  support: ["Contact us", "Font licences", "FAQs", "EULA"],
  more: ["Kernwell Press", "Goods & Sundries", "Visit the Lab", "Trial Room"],
  follow: ["Newsletter", "Journal", "Video"],
};

export const FOOTNOTE =
  "Design replica of pangrampangram.com. Sample content, fictional foundry; specimens set in open-source fonts.";
