/* Halvorsen Museum is fictional. Every name, date, sale and statistic below is sample content.
   Images are public-domain paintings used as stand-ins; their real titles and sources are listed in
   ART (art.ts) and public/halvorsen/CREDITS.md. */

import { ART, type ArtKey } from "./art";

export const IMG = (k: ArtKey, lg = false) => `/halvorsen/art/${k}${lg ? "-lg" : ""}.jpg`;
export { ART };
export type { ArtKey };

export const BRAND = "Halvorsen";

export const CHAPTERS = [
  { n: 1, title: "One Painting, Many Hands" },
  { n: 2, title: "Painters as Collectors" },
  { n: 3, title: "Collectors, Museums and the Market" },
];

export const INTRO = { a: "Passing", b: "Hands" };

export const HERO = {
  label: "Six Owners, Four Centuries",
  title: "Here is how the Halvorsen Archive traces the long, quiet life of a painting.",
  cta: "Scroll down",
};

/* the painting followed in chapter 1 (fictional title and painter, stand-in image) */
export const FEATURE = {
  key: "feature" as ArtKey,
  title: "Table with a Silver Ewer",
  artist: "Maerten Joosten",
  credit: "Gift of Edle Margrethe Halvorsen, 1933. Halvorsen Museum.",
};

export const CH1_STEPS: { year: string; html: string }[] = [
  { year: "1652", html: "In 1652, the Haarlem painter Maerten Joosten finished <em>Table with a Silver Ewer.</em>" },
  { year: "1652", html: "Joosten worked among merchants who prized imported silver, Venetian glass and southern lemons, all painted here close to life size," },
  { year: "1652", html: "and a table this full was a portrait of the buyer's fortune as much as of the objects on it." },
  { year: "1710", html: "For the next half century, the painting leaves almost no trace in any surviving record." },
  { year: "1788", html: "In 1788 it surfaced at a Copenhagen estate sale, listed only as “a table, with silver.”" },
  { year: "1861", html: "In 1861, it hung in a public exhibition in Bergen." },
  { year: "1861", html: "A wax seal on the stretcher names the lender as the timber merchant J. A. Lund." },
  { year: "1902", html: "By 1902, it had crossed the North Sea to Hamburg with the Lund family's heirs." },
  { year: "1902", html: "Curators at the Halvorsen are still <u>piecing together</u> these middle years from letters, ledgers and shipping lists," },
  { year: "1931", html: "In 1931, the Oslo dealers Brekke &amp; Sønn bought the painting for their gallery." },
];
export const CH1_YEARS = ["1652", "1710", "1788", "1861", "1902", "1931"];

export const ZOOM1 = [
  "Two years later, Brekke &amp; Sønn sold it to “Mrs. E. Halvorsen,” who gave it to the museum that now carries her name.",
  "Her own papers show that her full name was Edle Margrethe Halvorsen.",
  "Many early museum gifts were filed under a husband's name. The archive restores the women who made them.",
  "Following an object from the day it is made, through every owner and keeper,",
  "until it is lost, or arrives where it rests today, is the work of provenance research.",
];

export const LEDGER = {
  caption: "Brekke &amp; Sønn stock book 4, page 112, 1929 to 1935. Halvorsen Archive, Oslo (sample record).",
  rows: [
    ["1931", "112", "Joosten, M.", "Table with silver ewer", "Lund heirs", "kr 4 200"],
    ["1931", "113", "Thaulow, after", "Winter river", "Private", "kr 380"],
    ["1932", "114", "unknown", "Portrait of a pastor", "Estate sale", "kr 95"],
    ["1932", "115", "Dutch school", "Herring boats", "Kunsthandel N.", "kr 610"],
    ["1933", "112", "Joosten, M.", "Table with silver ewer", "Mrs. E. Halvorsen", "kr 6 900"],
    ["1933", "116", "Fearnley, circle", "Fjord at dusk", "Consul Berg", "kr 1 150"],
    ["1934", "117", "unknown", "Two pears", "Private", "kr 70"],
    ["1934", "118", "Flemish school", "Kitchen still life", "Auction, Bergen", "kr 820"],
  ],
  highlight: 4,
};

export const WORLD = { a: "the", b: "World", c: "of the", d: "Archive" };

export const CH2_INTRO = [
  "Thousands of recorded sales in the newly rebuilt <u>Halvorsen Archive</u> link objects, people, places and dates into one connected web.",
  "In it, we can see painters buying from one another, and sometimes exactly what they paid.",
];

export const PAIR1 = {
  text: "In 1889, the painter Anders Vik bought <em>Girl in the Lily Garden</em> from his friend Ottilie Brandt at her first exhibition. Both belonged to the same circle of young plein-air painters in Kristiania.",
  top: "Ottilie Brandt",
  bottom: "Anders Vik",
  art: { key: "sargent" as ArtKey, title: "Girl in the Lily Garden", artist: "Ottilie Brandt", credit: "Private collection (sample record)" },
};

export const PAIR2 = {
  texts: [
    "Two centuries earlier in Delft, the painter Cornelis Aart taught a young Judith Maes, and kept two of her portraits.",
    "When Aart died in 1664, both portraits were sold to settle his debts, and they spent three hundred years apart.",
  ],
  top: "Judith Maes",
  bottom: "Cornelis Aart",
  arts: [
    { key: "leyster" as ArtKey, title: "Self-Portrait at the Easel", artist: "Judith Maes", credit: "Halvorsen Museum (sample record)" },
    { key: "hals" as ArtKey, title: "Portrait of a Laughing Officer", artist: "Judith Maes", credit: "Private collection (sample record)" },
  ],
};

export const DEALERS = {
  text: "As the art market grew more professional, painters also worked as dealers and appraisers.",
  trio: ["kauffman", "labille", "chardin"] as ArtKey[],
  pair: [
    { key: "labille" as ArtKey, title: "Self-Portrait with Two Pupils", artist: "Sofie Falck", credit: "Halvorsen Museum (sample record)" },
    { key: "kauffman" as ArtKey, title: "Henrik Falck, Yawning", artist: "Sofie Falck", credit: "Private collection (sample record)" },
  ],
  para: "Married to the celebrated portraitist Sofie Falck, the painter Henrik Falck ran auctions of Dutch landscapes for Danish buyers, where this view of a windmill changed hands again and again.",
};

export const OWNERS = {
  painter: "Jacob Rasmus",
  art: { key: "ruisdael" as ArtKey, title: "The Mill at Wijk", artist: "Jacob Rasmus", credit: "Halvorsen Museum (sample record)" },
  names: ["Henrik Falck", "Baron Stiernholm", "Mette Krag", "Carl Wendt", "Lord Ashby", "Fritz Aldag", "Hanna Lind"],
  last: "Elias Sund",
  seized: "Years later, the painting was taken from the Sund family during the occupation of 1940.",
  after: "After the war, it was returned to the Sund heirs, who sold it at auction in 1953. The Halvorsen acquired it in 1979.",
};

export const COLLECTORS = [
  { name: "Ingrid Sæther", role: "Shipowner, founding donor of the Halvorsen" },
  { name: "Olaf Brekke", role: "Dealer, Brekke &amp; Sønn" },
  { name: "Clara Wessel", role: "Banker, donor" },
  { name: "Harald Moe", role: "Industrialist, founder of the Moe Collection" },
  { name: "Signe Aas", role: "Publisher, donor" },
  { name: "Torvald Kjeldsen", role: "Timber merchant, founding donor" },
  { name: "Ruth Lindqvist", role: "Collector, founder of a print room" },
  { name: "August Rye", role: "Architect, donor" },
  { name: "Margit Holm", role: "Physician, donor" },
  { name: "Peder Lund", role: "Consul, collector" },
];

export const CH3_RING = [
  "Museums buy paintings, but many of their walls are filled by gifts from private collectors.",
  "The archive makes these patterns visible across many collections at once.",
  "In Nordic museum records, a handful of collectors appear again and again.",
  "Dealers and auctioneers shaped even more of these journeys.",
];

export const MUSEUMS = {
  title: "Collections most cited in the archive",
  list: [
    ["Halvorsen Museum", "Oslo, Norway"],
    ["Nordvik Kunsthall", "Bergen, Norway"],
    ["Royal Gallery of Paintings", "Copenhagen, Denmark"],
    ["Strand Museum of Art", "Stockholm, Sweden"],
    ["Lindqvist Print Room", "Gothenburg, Sweden"],
    ["Hanseatic Picture Gallery", "Hamburg, Germany"],
    ["Ateneum West", "Turku, Finland"],
    ["Moe Collection", "Trondheim, Norway"],
    ["Aarhus City Gallery", "Aarhus, Denmark"],
    ["Wessel House", "Stavanger, Norway"],
  ],
  texts: [
    "Close to 40% of museum works in the archive passed through these ten collections.",
    "Archive data reveals the scale and reach of their combined influence.",
  ],
};

export const SPHERE = [
  "Yet works held in museums make up only about 1% of the archive.",
  "Most sit in private hands, or their whereabouts are simply unknown.",
  "The archive is a window onto a large and growing body of shared cultural heritage.",
];

export const OUTRO = "As more records come to light, researchers keep finding new stories in our long and tangled relationship with art.";

export const FINAL = {
  label: "The Halvorsen Archive",
  pre: "A patient, many-sided lens into the",
  words: ["social", "economic", "political", "personal"],
  post: "forces that move art from hand to hand.",
};

export const RESOURCES = {
  intro: "Explore the works on this page in the <u>Halvorsen Archive database</u>.",
  works: ["Table with a Silver Ewer", "Girl in the Lily Garden", "The Mill at Wijk"],
  more: "Read more about the <u>archive project</u>.",
};

export const CREDITS = [
  { h: "Experience by Halvorsen Museum", p: "Department of Provenance and Collection Research, Digital Studio" },
  { h: "Design and development", p: "Design replica for study, built with three.js, GSAP and Lenis" },
  { h: "Images", p: "Public-domain paintings from museum open-access collections, via Wikimedia Commons. Full list in CREDITS.md." },
  { h: "3D model", p: "Marble Bust 01 by Rico Cilliers, Poly Haven (CC0)" },
];

export const ABOUT = {
  title: "About the Halvorsen Archive",
  body: "The archive opens hundreds of thousands of curated records of how works of art changed hands across five centuries, from estate inventories to dealers' stock books, for anyone to study.",
  link: "Open the <u>Halvorsen Archive</u>",
  note: "Records are added and corrected every month. Read more about the <u>project</u>.",
};

export const NOTE = "Design replica of getty.edu/tracingart for study. Halvorsen Museum is fictional; all names, prices and copy are sample content.";
