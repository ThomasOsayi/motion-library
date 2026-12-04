// All copy for the Vellara replica. Vellara, the Vespro Collection, every product, ABV, volume,
// recipe, address and line of story below are invented samples.

export const img = (n: string) => `/vellara/${n}.jpg`;

export const BRAND = {
  name: "Vellara",
  sub: "spirits",
  collection: "Vespro",
  email: "aperitivo@vellara.example",
};

export const GATE = { top: "Are you of", bottom: "legal age?", yes: "Yes", no: "No", deniedA: "Come back", deniedB: "later", deniedP: "You need to be of legal drinking age to enter." };

export const NAV = [
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "collection", label: "Collection", href: "#collection" },
];

export const HERO = { pre: "The", a: "Vespro", b: "Experience" };

export type Panel = {
  id: string;
  img?: string;          // photo (ink treated) or undefined for a drawn panel
  art?: "sun" | "glow";
  pos: string;           // desktop position class
  speed?: number;        // parallax: -1..1 (negative drifts up faster)
  alt?: string;
};
export type Caption = { text: string; red: string; pos: string; speed?: number };
export type Page = { id: string; tall?: boolean; panels: Panel[]; caps: Caption[] };

// Comic pages: each caption has one word set in red, like a lettered panel.
export const STORY: Page[] = [
  {
    id: "p1",
    panels: [
      { id: "walker", img: "walker", pos: "pn-a", speed: 0, alt: "A figure in a long coat crossing an empty stone square" },
      { id: "half", img: "halforange", pos: "pn-b", speed: -.6, alt: "Half an orange in low light" },
    ],
    caps: [
      { text: "At the edge of the day, in a town that is already half asleep.", red: "edge", pos: "cp-a", speed: -.3 },
      { text: "A lone figure crosses the empty piazza. The stones still hold the heat of the afternoon.", red: "lone", pos: "cp-b", speed: .2 },
    ],
  },
  {
    id: "p2",
    panels: [
      { id: "piazza", img: "piazza", pos: "pn-c", speed: 0, alt: "Old town houses around a wide square" },
      { id: "orange", img: "orange", pos: "pn-d", speed: -.7, alt: "A split blood orange on a red surface" },
    ],
    caps: [
      { text: "Somewhere above the square a shutter opens. A bitter orange is split and the zest hangs in the air.", red: "bitter", pos: "cp-c", speed: -.25 },
      { text: "She follows the scent.", red: "scent", pos: "cp-d", speed: .3 },
    ],
  },
  {
    id: "p3",
    tall: true,
    panels: [{ id: "sun", art: "sun", pos: "pn-e", speed: 0 }],
    caps: [
      { text: "Under the old arch a lamp burns the colour of a setting sun. The hour has a name here.", red: "name", pos: "cp-e", speed: -.2 },
      { text: "Behind it, a door without a sign.", red: "door", pos: "cp-f", speed: .25 },
    ],
  },
  {
    id: "p4",
    panels: [
      { id: "bar", img: "bar", pos: "pn-f", speed: 0, alt: "A dim bar with a lamp and glasses on the counter" },
      { id: "strain", img: "strain", pos: "pn-g", speed: -.55, alt: "A bartender straining a drink into a coupe" },
    ],
    caps: [
      { text: "Inside, the bar is already glowing. Ice turns in a mixing glass, slowly, the way it should.", red: "glowing", pos: "cp-g", speed: -.25 },
      { text: "Stir. Strain. Wait for it.", red: "Wait", pos: "cp-h", speed: .3 },
    ],
  },
  {
    id: "p5",
    panels: [
      { id: "pour", img: "pour", pos: "pn-h", speed: 0, alt: "A drink being poured over the bar" },
      { id: "glass", img: "glass", pos: "pn-i", speed: -.6, alt: "A red aperitivo with a twist of peel" },
    ],
    caps: [
      { text: "A glass slides across the marble. Deep red, a twist of peel, a bitter edge softened by herbs.", red: "red", pos: "cp-i", speed: -.2 },
      { text: "The first sip is the whole evening in miniature.", red: "first", pos: "cp-j", speed: .25 },
    ],
  },
];

export const RED = {
  a: "Sip now",
  b: "Linger later",
  row: [
    "The Vespro collection<br>is an ode to the dusk",
    "A taste<br>of slow evenings",
    "Inspired by the long light<br>of the piazza hours",
  ],
  side: ["Vellara", "Spirits", "Collection", "Vespro"],
  copy: "Every good evening asks for a pause. Vellara is made for the ones who linger and the ones who leave late. The Vespro Collection pairs bitter citrus with soft Alpine herbs to slow the hour down and lift the night up.",
};

export const SERVE = {
  top: ["Vellara", "Vespro collection", "Spirits"],
  lines: ["Ice the glass.", "Let the piazza", "go quiet. Stir", "it slowly. Let", "the light go gold.", "Pour. The evening", "is yours."],
  left: "Stir it slow,<br>sip it slower",
  right: "Best poured<br>before midnight",
  foot: "A ritual for the golden hour",
  hold: "Hold &<br>pour",
};

export type Product = { id: string; title: [string, string, string]; short: string; no: string; abv: string; vol: string; liquid: string; notes: string };
export const PRODUCTS: Product[] = [
  { id: "arancia", title: ["Bitter", "orange", "& clove"], short: "Bitter orange<br>& clove", no: "N.01", abv: "24% ABV", vol: "700 ML", liquid: "#f07c22", notes: "Seville peel, clove, gentian root" },
  { id: "rosso", title: ["Rosso", "cherry", "& cacao"], short: "Rosso cherry<br>& cacao", no: "N.02", abv: "21% ABV", vol: "700 ML", liquid: "#b51d29", notes: "Marasca cherry, cacao husk, rhubarb" },
  { id: "verde", title: ["Verde", "mint", "& gentian"], short: "Verde mint<br>& gentian", no: "N.03", abv: "19% ABV", vol: "700 ML", liquid: "#4c9a5c", notes: "Alpine mint, gentian, lemon balm" },
];

export const SERVES = {
  title: ["House", "serves"],
  side: ["Vellara", "Spirits"],
  items: [
    { img: "serve1", name: "Vellara Spritz", spec: "60 ml N.01, 90 ml prosecco, a splash of soda, orange wheel. Build over ice in a wine glass.", red: "Spritz" },
    { img: "serve2", name: "Rosso Sbagliato", spec: "30 ml N.02, 30 ml sweet vermouth, topped with dry sparkling wine. Stir gently, no straw.", red: "Rosso" },
    { img: "serve3", name: "Golden Hour", spec: "45 ml N.01, 15 ml lemon, 10 ml honey, shaken hard and served short over one large cube.", red: "Golden" },
    { img: "serve4", name: "Notte Stirred", spec: "40 ml N.01, 20 ml N.02, two dashes of bitters. Stirred, smoked glass, orange zest.", red: "Notte" },
  ],
};

export const RETAIL = { a: "Stockists", b: "opening soon", left: "Vellara<br>spirits", right: "Vespro<br>collection" };

export const FOOT = {
  social: "Instagram",
  responsible: "Please enjoy responsibly.",
  note: "Design replica of santionispirits.com for study. Vellara is fictional; all names, prices and copy are sample content.",
  legal: "Legal",
};

export const LOADER = { label: "Loading" };
