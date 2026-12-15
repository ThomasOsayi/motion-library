// Velmora Mills: a fictional textile mill. All names, figures, dates and fairs below are sample content.

export const BRAND = "VELMORA";
export const EST = { left: "EST.", right: "1974", bottom: "WOVEN WITH CARE" };

export const HERO = { title: "Textiles that carry a season" };

export const INTRO_TEXT = "We are a family mill that has kept its looms, its dye house and its patience for three generations.";

export type Collection = { id: string; name: string; label: string; text: string; img: string; menuImg: string };
export const COLLECTIONS: Collection[] = [
  { id: "plain", name: "Plain", label: "Collection", text: "Solid weaves in deep, even colour, cut for drape, body and daily wear.", img: "/velmora/plain.jpg", menuImg: "/velmora/plain.jpg" },
  { id: "fancy", name: "Fancy", label: "Collection", text: "Lace, jacquard, cloqué and metallic yarns for the pieces people remember.", img: "/velmora/fancy.jpg", menuImg: "/velmora/fancy.jpg" },
  { id: "prints", name: "Prints", label: "Collection", text: "Our own archive of paisleys and florals, engraved and printed in house.", img: "/velmora/prints.jpg", menuImg: "/velmora/prints.jpg" },
];

export const WHO = {
  label: "Who we are",
  heading: "A working partner to fashion houses and upholsterers, from the first swatch to the last bolt.",
  cta: "Read more",
};

// sample figures, not real statistics
export const STATS = [
  { title: "Designs in the archive", metric: "18K" },
  { title: "Years at the looms", metric: "52" },
  { title: "Countries we ship to", metric: "31" },
  { title: "Studios we weave for", metric: "1.2K" },
  { title: "New qualities each season", metric: "640" },
];

export const PRODUCTION = {
  label: "Production",
  heading: "Rotary, screen and digital printing, all under one roof, so a strike-off reaches you in days, not weeks.",
  cta: "Read more",
};

export const CARE = {
  label: "Responsibility",
  heading: "We weave to last and waste little, with care for the people at the looms and the rivers below them.",
  cta: "Read more",
  notes: ["Sample goal: a fifth less energy per metre by 2028.", "Sample goal: a third less water in the dye house."],
};

export const EVENTS = {
  label: "Upcoming fairs",
  title: "Meet the mill at the trade fairs where next season's cloth is chosen.",
  cards: [
    { img: "/velmora/event-1.jpg", meta: "Sample date: Feb 3 to 5 2027 · Lyon, France", title: "Northfold Cloth Week | Autumn-Winter 2027/28", tags: ["jacquard", "fashion", "sample"] },
    { img: "/velmora/event-2.jpg", meta: "Sample date: Feb 16 to 17 2027 · Porto, Portugal", title: "Atlantic Textile Rooms | Autumn-Winter 2027/28", tags: ["plain", "upholstery", "sample"] },
    { img: "/velmora/event-3.jpg", meta: "Sample date: Mar 2 to 4 2027 · Como, Italy", title: "Lakeside Print Salon | Autumn-Winter 2027/28", tags: ["prints", "fashion", "sample"] },
    { img: "/velmora/event-4.jpg", meta: "Sample date: Mar 22 to 24 2027 · Ghent, Belgium", title: "Weavers' Hall Open Days | Spring-Summer 2028", tags: ["yarn", "colour", "sample"] },
  ],
};

export const MENU = [
  { label: "Home" },
  { label: "Collections", sub: COLLECTIONS.map((c) => ({ title: c.name, img: c.menuImg, cta: "Explore collection" })) },
  {
    label: "About the mill",
    sub: [
      { title: "Our Story", img: "/velmora/about-1.jpg", cta: "Visit page" },
      { title: "The Looms", img: "/velmora/about-2.jpg", cta: "Visit page" },
      { title: "Company", img: "/velmora/about-3.jpg", cta: "Visit page" },
    ],
  },
  { label: "Printing" },
  { label: "Responsibility" },
  { label: "Contact" },
];

export const CONTACT = {
  company: "Velmora Mills (fictional)",
  address: "14 Weir Lane, Millbrook, Sample County",
  phone: "+00 000 000 000",
  email: "hello@velmora.example",
  exports: "trade@velmora.example",
};

export const FOOTER = {
  cta: "Shall we weave your next collection?",
  ctaLabel: "Write to us",
  cols: [
    { h: "Sitemap", items: ["Collections", "Printing", "Responsibility", "Contact"] },
    { h: "The mill", items: ["Our Story", "The Looms", "Company"] },
  ],
  tagline: "Patient cloth from one valley since 1974",
  note: "Design replica for the Motion Library, after davaris.gr. Brand, copy, figures and fairs are fictional samples; photos from Unsplash.",
};
