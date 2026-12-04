/* Casa Volpe: all copy is original sample content for a fictional winery. */
export const img = (f: string) => `/volpe/${f}`;

export const BRAND = { name: "Casa Volpe", short: "CASA VOLPE", since: "since 1868", founded: 1868, valley: "Val Ombrina" };

export const HERO = {
  l1: "Rooted deep,", l2: "poured slowly",
  hint: "Scroll or drag sideways to explore",
  slides: ["hero-1.jpg", "hero-2.jpg", "hero-3.jpg"],
};

export const ABOUT = {
  t1: "A quiet", t2: "signature.",
  body: ["Casa Volpe: patient by nature.", "Made slowly, meant for the table.", "Bright, supple and honest."],
  img: "bottles.jpg",
};

export const BOX = {
  head: "Casa Volpe",
  t1: "Family and", t2: "hillside",
  body: "Farming by hand, keeping our promises, and leaving the slopes better than we found them.",
  oval: "Val Ombrina",
  foot: "Estate bottled",
  cta: "Meet the family",
};

export const STYLE = {
  head: "The Volpe Way",
  text: "Every vintage starts by listening: to the soil, to the weather and to five generations of notes.",
  oval: "Since 1868",
  cta: "Our method",
};

export const WINES = {
  t: "Our wines",
  body: ["Four ranges, one hillside,", "and a family that still", "tastes every barrel."],
  list: [
    { name: "Classico", top: "96", bot: "30 hl", round: true },
    { name: "Riserva", top: "", bot: "", round: false },
    { name: "Cru Ombrina", top: "104", bot: "20 hl", round: true },
    { name: "Vecchie Annate", top: "", bot: "", round: false },
  ],
  cta: "Discover all wines",
  imgR: "pour.jpg",
  lead: "grapes-heap.jpg",
};

export const LAND = {
  t1: "Proudly", t2: "Val Ombrina",
  body: ["We let the slopes do the talking.", "Every bottle is a postcard from", "the same south-facing hill."],
  cta: "Explore our land",
  label: "Val Ombrina",
  meta: "Hillside vineyards, 320 to 410 m",
  img: "sunset.jpg",
  disc: "hills.jpg",
};

export const ARCHIVE = {
  the: "The", word: "ARCHIVE",
  imgs: ["library-1.jpg", "library-2.jpg"],
  timeline: [
    { y: "1868", t: "First rows planted" },
    { y: "1921", t: "Stone cellar dug" },
    { y: "1958", t: "First Riserva" },
    { y: "1987", t: "Cru Ombrina named" },
    { y: "2004", t: "Organic farming" },
    { y: "2026", t: "Fifth generation" },
  ],
  text: "Our private vertical collection of Casa Volpe Riserva, one case kept from every harvest.",
  oval: "52 vintages",
  cta: "Visit the Archive",
};

export const VISIT = {
  head: "Book your visit",
  text: "Our doors have been open to the valley since 1868. Walk the rows, then stay for a glass in the cellar.",
  oval: "Val Ombrina",
  cta: "Drop in and see us",
  img: "barrels.jpg",
};

export const NEWS = {
  t: "News & Press",
  items: [
    { d: "14 November 2026", t: "Harvest 2026: a small crop with a big personality", img: "news-1.jpg" },
    { d: "2 October 2026", t: "Why we still age Riserva in large old casks", img: "news-2.jpg" },
    { d: "19 September 2026", t: "Open cellar weekends return to the valley", img: "news-3.jpg" },
  ],
  cta: "Read all news",
};

export const FINAL = {
  lines: ["We plant for the next", "century while keeping", "our roots in this soil."],
  note: "Design replica of bertani.net for study. Casa Volpe is fictional; all names, prices and copy are sample content. Photos: Unsplash.",
};

export const MENU = {
  items: [
    { l: "About us", d: "A quiet signature" },
    { l: "Style", d: "Patience and method" },
    { l: "Wines", d: "Four ranges, one hill" },
    { l: "Territory", d: "Proudly Val Ombrina" },
    { l: "The Archive", d: "A case from every harvest" },
    { l: "Volpe Rare", d: "Limited releases" },
    { l: "Experiences", d: "Walks, tastings and suppers" },
    { l: "Shop", d: "" },
  ],
  side: ["News & Press", "Contact"],
  langs: ["It", "En"],
  social: ["Facebook", "Instagram"],
  misc: ["Authenticity check", "Reserved area"],
  club: { a: "Join our", b: "Wine club", text: "Early access to library vintages, harvest days and suppers in the cellar for members." },
  legal: ["Privacy Policy", "Cookie Policy", "Credits"],
};
