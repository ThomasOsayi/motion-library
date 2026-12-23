/* Fernhill Trust: "Where Belonging Finds Ground". A fictional foundation and a fictional sample survey.
   Every figure here is invented for this design replica and is not real research. */

export const IMG = (k: string) => `/groundwork/${k}.jpg`;

export const BLOCK = { mustard: "#cb9a56", brown: "#9b8b73", green: "#5f8763", blue: "#5a7580", teal: "#337c83", red: "#a3867d", sand: "#d0c4b1" } as const;
export type BlockColor = keyof typeof BLOCK;

/** a scattered item: photo (img) or colour block; x/y/w in % of its stage, ar = width / height */
export type Item = { img?: string; color?: BlockColor; x: number; y: number; w: number; ar: number };

export const CHAPTERS = [
  "Where belonging finds ground",
  "What belonging means today",
  "People still expect better days",
  "What builds or blocks belonging",
  "Learning",
  "Land and water",
  "Home towns",
  "Holding the ground",
];

export const REPORTS = [
  { n: "01", t: ["Where Belonging", "Finds Ground"], s: "The idea behind our work", img: "h1" },
  { n: "02", t: ["Rivers, Soil and the", "People Who Tend Them"], s: "Caring for land builds belonging", img: "g2" },
  { n: "03", t: ["Main Streets That", "Hold Together"], s: "Strong towns make room for every voice", img: "h6" },
  { n: "04", t: ["Choosing a Path", "Where You Live"], s: "The freedom to shape what comes next", img: "h8" },
];

export const HERO_LINES: { t: string; i?: boolean }[] = [{ t: "Where" }, { t: "belonging", i: true }, { t: "finds" }, { t: "ground" }];

/* phase one: the collage over the title (positions in % of the hero stage) */
export const HERO_PHOTOS: Item[] = [
  { img: "h1", x: 37, y: 30, w: 21.4, ar: 1.5 },
  { img: "h2", x: 12.5, y: 49, w: 12.3, ar: 1.5 },
  { img: "h5", x: 23, y: 56, w: 13.0, ar: 1.33 },
  { img: "h4", x: 66.5, y: 51, w: 10.7, ar: 1.33 },
  { img: "h3", x: 74.5, y: 18, w: 8.5, ar: 1.5 },
  { img: "h6", x: 88.5, y: 12.5, w: 4.7, ar: 1.4 },
  { img: "h7", x: 7.2, y: 78, w: 5.7, ar: 1.3 },
  { color: "green", x: 59.5, y: 38, w: 4.2, ar: 1.3 },
  { color: "mustard", x: 29.5, y: 82, w: 2.9, ar: 1.4 },
];

/* phase two: around the [01] statement */
export const PHASE_TWO: Item[] = [
  { img: "h8", x: 1, y: 8, w: 11, ar: 1.35 },
  { img: "t4", x: 11, y: 25, w: 6.5, ar: 1.4 },
  { color: "blue", x: 25, y: 37, w: 1.8, ar: 1.3 },
  { img: "s1", x: 31, y: 21, w: 9, ar: 1.45 },
  { img: "t5", x: 39.5, y: 18, w: 3.4, ar: 1.4 },
  { color: "green", x: 57, y: 19, w: 3.2, ar: 1.3 },
  { color: "mustard", x: 55.5, y: 41, w: 1.8, ar: 1.4 },
  { img: "t2", x: 65, y: 38, w: 7, ar: 1.5 },
  { img: "t7", x: 84, y: 22, w: 11.5, ar: 1.05 },
  { img: "e3", x: 82.5, y: 33, w: 13, ar: 0.85 },
];

/* ring around "What does belonging mean today?" */
export const RING: Item[] = [
  { color: "mustard", x: 0, y: 0, w: 6.7, ar: 1.35 },
  { img: "t3", x: 0, y: 0, w: 12.0, ar: 1.35 },
  { color: "brown", x: 0, y: 0, w: 5.4, ar: 1.9 },
  { img: "t8", x: 0, y: 0, w: 10.4, ar: 1.4 },
  { img: "t1", x: 0, y: 0, w: 8.8, ar: 1.3 },
  { color: "green", x: 0, y: 0, w: 5.1, ar: 1.3 },
  { img: "t10", x: 0, y: 0, w: 11.2, ar: 1.35 },
  { img: "t9", x: 0, y: 0, w: 9.6, ar: 1.4 },
  { color: "blue", x: 0, y: 0, w: 3.5, ar: 0.7 },
  { img: "t6", x: 0, y: 0, w: 8.8, ar: 0.9 },
  { img: "t2", x: 0, y: 0, w: 10.9, ar: 1.4 },
  { img: "t7", x: 0, y: 0, w: 8.0, ar: 1.2 },
];

export const PARTNER = {
  before: "Our partners at",
  name: "Tallyfield",
  after: "asked people across the country to share how belonging shows up in their lives and their towns.",
  tail: "Here is what they told us.",
  about: "Tallyfield is a fictional, independent polling studio invented for this replica. Its sample of 4,000 adults, its methods and every figure that follows are made up for demonstration.",
};

export const SCATTER_A: Item[] = [
  { img: "s3", x: 76, y: 30, w: 9, ar: 0.85 },
  { img: "c-valley", x: 74, y: 52, w: 13, ar: 1.15 },
  { color: "blue", x: 62, y: 70, w: 3.5, ar: 1.3 },
  { color: "brown", x: 74, y: 84, w: 5.5, ar: 1.3 },
  { color: "green", x: 61, y: 88, w: 1.8, ar: 1.3 },
];
export const SCATTER_B: Item[] = [
  { img: "s1", x: 1, y: 4, w: 9, ar: 1.4 },
  { img: "e2", x: -1, y: 12, w: 18, ar: 1.05 },
  { img: "s2", x: 24, y: 23, w: 7, ar: 1.35 },
  { color: "mustard", x: 34, y: 17, w: 1.8, ar: 1.3 },
  { color: "green", x: 64, y: 16, w: 2, ar: 1.4 },
  { img: "t4", x: 81, y: 9, w: 7.5, ar: 1.35 },
  { color: "blue", x: 66, y: -1, w: 3.5, ar: 1.3 },
  { color: "sand", x: 4, y: 52, w: 1.8, ar: 1.3 },
];

export type Slide = {
  img: string; heading?: string; text: string; hi?: string; tail?: string;
  fig: { kind: "arc" | "compare" | "radial"; value?: number; label?: string; x?: number; y?: number; cols?: [string, string]; rows?: [string, number, number][] };
};
export const SLIDES: Slide[] = [
  { img: "c-forest", heading: "71% <i>of</i> residents", text: "say they can steer their own course, even in a hard year.", fig: { kind: "arc", value: 71, label: "71%" } },
  { img: "c-valley", text: "Residents who feel they can steer their own course are ", hi: "nearly twice as likely", tail: " to call their week good and their outlook bright.",
    fig: { kind: "compare", cols: ["Held back by circumstance", "Steering my course"], rows: [["My week is good", 22, 58], ["My outlook is bright", 34, 74]] } },
  { img: "c-garden", heading: "About 3 <i>in</i> 4 adults", text: "say their town deserves investment for the long run.", fig: { kind: "radial", x: 6, y: 8, label: "3 in 4" } },
];

export const WAYPOINT_03 = {
  n: "03", heading: "People still expect\nbetter days ahead",
  text: "Residents told us belonging grows in towns where the people closest to a problem help design the fix.",
};

export type DataPoint = { img: string; heading: string; text: string; value: number; dashed?: boolean };
export const POINTS_03: DataPoint[] = [
  { img: "d1", heading: "48% <i>of</i> adults", text: "say their town is heading somewhere good.", value: 48 },
  { img: "d2", heading: "62% <i>of</i> adults", text: "expect their best years are still to come.", value: 62, dashed: true },
];

export const INSIGHTS = {
  n: "04", heading: "What builds or blocks\nbelonging?",
  items: [
    { t: "Agency is uneven", stat: "1 <i>in</i> 4", d: "adults feel their days are set by forces they cannot steer." },
    { t: "A gap in taking part", stat: "roughly 2 <i>in</i> 5", d: "adults believe a local idea of theirs would get a fair hearing, and fewer than half feel moved to join in." },
    { t: "Conditions shape outcomes", d: "Where neighbours know each other and local work pays, people are more likely to feel in charge of their days and hopeful about the years ahead." },
  ],
  scatter: [
    { color: "brown", x: 71, y: 2, w: 1.6, ar: 1.3 },
    { color: "teal", x: 74, y: 22, w: 1.8, ar: 1.3 },
    { img: "t8", x: 66, y: 46, w: 5, ar: 1.15 },
    { img: "i1", x: 57, y: 66, w: 11.5, ar: 0.82 },
    { color: "sand", x: 60, y: 96, w: 1.2, ar: 1.3 },
  ] as Item[],
  collage: [
    { img: "f3", x: 37, y: 20, w: 19, ar: 1.05 },
    { img: "i4", x: 15, y: 45, w: 27, ar: 1.35 },
    { color: "teal", x: 61, y: 27, w: 3.5, ar: 1.3 },
    { img: "i2", x: 66, y: -6, w: 12, ar: 0.85 },
    { color: "mustard", x: 10, y: 56, w: 1.6, ar: 1.3 },
  ] as Item[],
  content: "The Fernhill Trust funds for decades, not quarters, to strengthen the systems that widen belonging: backing local leaders, working beside residents and lowering the barriers to taking part. Good ideas start in many places, and lasting fixes take patience.",
  tail: "Here is how that looks in practice.",
};

export type Card = { img: string; heading: string; text: string; hi?: string; fig: { kind: "arc" | "grid" | "venn" | "box" | "columns"; value?: number; label?: string; x?: number; y?: number; dashed?: boolean; bars?: [string, number][]; trio?: [string, string, string] } };
export type Feature = { text: string; items: [string, string][]; button?: string; photos: string[] };
export type Program = {
  n: string; label: string; heading: string; hiWord?: string; lead: string; cards: Card[]; content: [string, string]; features: Feature[];
};

export const PROGRAMS: Program[] = [
  {
    n: "05", label: "Learning",
    heading: "Good schools help children flourish and keep whole towns ready for what comes next",
    lead: "A strong education plants hope early and teaches young people how to bounce back.",
    cards: [
      { img: "e1", heading: "59% <i>of</i> adults", text: "who rate their local schools highly are very content with their town.", fig: { kind: "arc", value: 59 } },
      { img: "e2", heading: "83% <i>of</i> adults", text: "who say students can reach great schools feel hopeful about their town's future.", fig: { kind: "arc", value: 83, dashed: true } },
      { img: "e3", heading: "64% <i>of</i> adults", text: "who trust their schools say their town is ready for the next hard stretch.", fig: { kind: "box", value: 64 } },
    ],
    content: [
      "We work to widen access to strong schools so more students, whatever their start, gain the preparation, confidence and routes to pursue the future they choose.",
      "By backing great schools, supporting teachers and steadying the systems around them, we help education open real doors for every child.",
    ],
    features: [{
      text: "Our hope is that every child, especially those with the least, thrives in class and out of it, and finds a path to the work and life they want. The Trust is:",
      items: [["Growing strong schools", "so more classrooms support thriving young people."], ["Backing teachers", "with better tools and steady support in the room."], ["Helping school systems", "test, grow and keep the programmes that work for every student."]],
      button: "Learning programme", photos: ["f2", "k4", "f1", "f3", "f4"],
    }],
  },
  {
    n: "06", label: "Land and water",
    heading: "Healthy land and water keep towns steady and strong",
    lead: "Belonging is tied to the places that feed us, shelter us and give us room to breathe.",
    cards: [
      { img: "n1", heading: "Roughly 7 <i>in</i> 10", text: "adults say nature makes daily life better for people in their town.", fig: { kind: "grid", x: 7, y: 10 } },
      { img: "n2", heading: "3 <i>in</i> 5 adults", text: "say their town encourages care for rivers, fields and open ground.", fig: { kind: "venn", label: "3 in 5" } },
      { img: "n3", heading: "54% <i>of</i> adults", text: "say a storm, flood or heatwave touched their town in the past year.", fig: { kind: "box", value: 54 } },
    ],
    content: [
      "The Trust widens belonging by partnering with people who work with nature to protect the water and living systems we lean on every day.",
      "When we follow nature's lead, healthy ground returns: risk falls, resources renew and towns grow sturdier over time.",
    ],
    features: [{
      text: "We work with nature to soften the effects of a changing climate on rivers, coasts and towns. Our aim is to:",
      items: [["Make the case", "for nature-led fixes on rivers and coasts."], ["Build new models", "and networks that protect water for the generations after ours."], ["Shift systems", "toward policy and finance that leave the land better than they found it."]],
      button: "Land and water programme", photos: ["g1", "g3", "g2", "g4", "t10"],
    }],
  },
  {
    n: "07", label: "Home towns",
    heading: "Close-knit towns build sturdier paths to", hiWord: "belonging",
    lead: "Belonging grows when people can learn, earn and build full lives in the towns they call home.",
    cards: [
      { img: "r1", heading: "41% <i>of</i> rural residents", text: "are less likely than city residents to say their town is moving forward.", fig: { kind: "columns", bars: [["Rural", 41], ["Small town", 63], ["Suburb", 57], ["City", 52]] } },
      { img: "k4", heading: "", text: "Adults with close local ties and good jobs nearby are more likely to feel in charge of their days.", fig: { kind: "venn", trio: ["Close local ties", "Sense of agency", "Good local jobs"] } },
      { img: "r3", heading: "Fewer than 1 <i>in</i> 3", text: "adults say a home is affordable where they live.", fig: { kind: "venn", label: "1 in 3" } },
    ],
    content: [
      "The Trust invests in place-based work that strengthens towns, links school to steady jobs, backs local economies and helps residents build full lives where they are.",
      "In our Home Towns programme, we help communities grow belonging that is rooted, lasting and shaped by the people who live there.",
    ],
    features: [
      {
        text: "Our hope is for the Fernhill valley to be one of the most open and lively places in the country. The Trust invests in:",
        items: [["Civic groundwork", "for a strong, ready region, with systems that help towns and people thrive."], ["Wider economic chances", "by opening access to the resources residents need to build and share in a resilient economy."]],
        photos: ["k1", "k2", "k3", "h4", "t3"],
      },
      {
        text: "In the river towns downstream, our hope is that every resident can learn, build savings and lead. Working with local leaders, the Trust invests in:",
        items: [["Strong schools", "and youth programmes that open routes to steady work for the region's young people."], ["Helping residents", "build and keep their savings over time."]],
        button: "Home towns programme", photos: ["d3", "t6", "h6", "q3", "t9"],
      },
    ],
  },
];

export const MOMENT = {
  n: "08", heading: "Holding the ground",
  paras: [
    "This sample survey points to one steady finding: strong schools, open access to nature and sturdy local institutions shape how people experience belonging at every level.",
    "When people can reach those things, and help decide what comes next, they build better lives for themselves and steadier towns for everyone. That is how belonging finds ground.",
  ],
  scatter: [
    { color: "green", x: 31, y: 6, w: 2.2, ar: 1.3 },
    { img: "k1", x: 24, y: 15, w: 4, ar: 1.3 },
    { img: "h6", x: 9, y: 33, w: 11, ar: 1.35 },
    { color: "teal", x: 20, y: 52, w: 1.6, ar: 1.3 },
    { img: "t3", x: 3, y: 64, w: 7, ar: 1.4 },
    { img: "q3", x: 50, y: 88, w: 7.5, ar: 1.3 },
    { color: "green", x: 37, y: 94, w: 2.5, ar: 1.3 },
  ] as Item[],
};

export const QUOTE = {
  lines: [["“"], ["A town is not"], ["what you ", "build"], ["inside it,"], ["it is what you"], ["leave", " growing"], ["when you"], ["go home"], ["at night."]],
  caption: "A line from the Trust's first letter",
  scatter: [
    { img: "q1", x: 63, y: 18, w: 21.5, ar: 1.34 },
    { img: "q2", x: 64, y: -8, w: 8, ar: 1.4 },
    { color: "teal", x: 50, y: 68, w: 1.6, ar: 1.3 },
    { img: "k3", x: 60, y: 78, w: 7, ar: 1.3 },
    { img: "t1", x: 89, y: 60, w: 5, ar: 1.2 },
  ] as Item[],
};

export const FOOTER = {
  heading: "Explore related content",
  text: "We will keep sharing what we learn about belonging, and how we work with towns to help it grow.",
  links: ["Fernhill Trust website", "Privacy policy", "Terms of use"],
};
