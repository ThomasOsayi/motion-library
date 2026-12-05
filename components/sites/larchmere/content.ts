// Larchmere: a fictional timber homes builder. All copy is original sample text; photos are Unsplash.
export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const HERO_TITLE = "Where better homes are shaped in timber.";

// Hero slider: a card per highlight, each with its own backdrop on the right half.
export const SLIDES = [
  {
    upper: "Feel at home with",
    title: "LARCHMERE",
    text: "Homes and workplaces built in step with the land around them.",
    img: "1787491581026-15ddb380d4a2",
    bg: "1704307023984-813727deade9",
  },
  {
    upper: "Sample project, Alder Bay",
    title: "THE SHORE CABIN",
    text: "A one-room retreat raised on bare rock, framed and clad entirely in larch.",
    img: "1604609165678-096d20fab1ad",
    bg: "1783002933130-a8505999aa5d",
  },
  {
    upper: "Sample project, Pine Hollow",
    title: "HOLLOW HOUSE",
    text: "Three bedrooms under a single gable, assembled on site in nine days.",
    img: "1704306830195-71ce5ae2c11e",
    bg: "1787889133721-3e861229c040",
  },
];

export const CRAFT_TITLE = ["Timber homes make lasting ones.", "Let us show you the craft behind them."];
export const CRAFT_IMG = "1563874093519-ca5eda5cd776";

export const LINES_A = ["Quietly strong.", "Warm, full of light.", "Comforting by nature.", "Modern for good."];

export const GALLERY: { id: string; w: number; h: number }[][] = [
  [
    { id: "1630825568715-1a4f9405aeeb", w: 210, h: 218 },
    { id: "1774199679021-db3b421867c3", w: 156, h: 156 },
    { id: "1780391592801-5e8867523492", w: 205, h: 205 },
    { id: "1675528030748-d463ab87e8d5", w: 267, h: 152 },
    { id: "1517162418377-ff38a5961ca6", w: 173, h: 242 },
    { id: "1566662340221-f52df2e19ea4", w: 220, h: 186 },
    { id: "1766445318570-1dc4bf3f5d79", w: 190, h: 150 },
    { id: "1618582383736-ed9080511254", w: 160, h: 230 },
  ],
  [
    { id: "1777709351362-f4fe29662a38", w: 245, h: 171 },
    { id: "1670888920314-a952abc58242", w: 256, h: 150 },
    { id: "1607582544956-a874e6740135", w: 223, h: 228 },
    { id: "1760624492217-6e4ff7813e59", w: 344, h: 196 },
    { id: "1774095120121-e2fcb529cc2b", w: 210, h: 160 },
    { id: "1773578978637-c9771e7a9913", w: 236, h: 200 },
    { id: "1732365319544-4b09b3bbf6f4", w: 180, h: 236 },
    { id: "1704902949428-65e05241291a", w: 230, h: 170 },
  ],
];

export const LINES_B: { a: string; b?: string }[] = [
  { a: "Sustainable." },
  { a: "The living space you want." },
  { a: "Built the way", b: "you picture it." },
];
export const LINES_B_TEXT = "Good things are taking shape. Let us turn the home you keep sketching into the one you live in.";

export const WORKS_TEXT =
  "Your next project belongs with Larchmere. Modular or fully bespoke, we build your vision in timber frame and cross laminated timber of the highest grade.";

export const BRANDS = [
  { name: "LARCHMERE", text: "Bespoke homes drawn around your own architectural vision.", img: "1522050212171-61b01dd24579" },
  { name: "BURROW", text: "Small modular cabins, made for the places you dream about.", img: "1595877244574-e90ce41ce089" },
];

export const CLT = {
  title: "Looking for cross laminated timber?",
  text: "We research, develop and produce CLT panels and glulam beams, giving you the building blocks your project needs.",
  img: "1568023905551-0f6247c134f3",
};

export const INSPIRE = {
  a: "Let ideas",
  b: "take shape",
  text: "Need a space that is sustainable and ready for what comes next? We put you in touch with architects who know timber, ready to draw the home that fits you. From the first sketch to the last board, one team stays with you.",
  main: "1772442198907-765685249ea4",
  small: "1771344163986-5219fb12005b",
};

export const ARTICLES = [
  { title: "Timber frame or CLT: how the two really differ", img: "1495321308589-43affb814eee" },
  { title: "Why the future of building happens off site, and why timber leads it", img: "1758800601480-49aa0f18c1f1" },
  { title: "Net zero and timber: what it means for your home", img: "1758745018916-627ad7196524" },
];

export const NAV = ["Home", "About", "Build with Larchmere", "Why timber", "Sustainability", "Journal"];
export const LEGAL = ["Privacy policy", "Terms and conditions", "Code of ethics", "Complaints"];
