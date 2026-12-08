// Ilse Marsh Pilates: a fictional private studio in Larchgate, a made-up corner of Edinburgh.
// Every name, price, address, phone number and note below is a sample written for this design replica.

export const U = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=76`;

export const BRAND = { first: "Ilse Marsh", second: "Pilates" };

export const IMG = {
  hero: "1593164842264-854604db2260",
  depth: "1575052814086-f385e2e2ad1b",
  sessions: "1571019613454-1cb2f99b2d8b",
  training: "1571019614242-c5c5dee9f50b",
  prices: "1601925260368-ae2f83cf8b7f",
  times: "1603988363607-e1e4a66962c6",
};

export const CONTACT = {
  phone: "+44 (0) 131 496 0000",
  tel: "+441314960000",
  email: "studio@ilsemarsh.example",
  address: ["Ilse Marsh Pilates", "4 Wester Larch Mews", "Larchgate", "Edinburgh EH3 9ZZ", "Scotland"],
  oneLine: "4 Wester Larch Mews, Larchgate, Edinburgh EH3 9ZZ (sample address)",
};

export const MENU = [
  "Home",
  "Our Approach",
  "Locations",
  "Our Teachers",
  "Teacher Training",
  "Studio Notes",
  "Sessions & Prices",
  "Journal",
  "Contact",
];

export const INTRO = {
  title: "Private Pilates in Larchgate Since 1994",
  lead: "Classical Pilates shaped around the person in front of us. Every exercise is adapted to your body and taught slowly, with care and precision.",
  links: ["Book Your First Session", "Existing Clients Book Here"],
  after: "We also work closely with people returning from injury or surgery, and with anyone looking to improve posture, strength and range of movement.",
};

export type Row = {
  id: string;
  side: "left" | "right"; // where the photo sits
  num?: { label: string; n: string };
  title: string[]; // lines; the last line carries the red full stop
  img: string;
  alt: string;
  body: Array<{ h?: string; p?: string; em?: [string, string, string]; li?: Array<[string, string]>; links?: string[] }>;
};

export const DEPTH: Row = {
  id: "depth",
  side: "left",
  num: { label: "The Ilse Marsh Approach", n: "01" },
  title: ["Depth Before", "Speed"],
  img: IMG.depth,
  alt: "A woman holding a deep stretch on a mat in a bright, quiet room",
  body: [
    { h: "A Careful Assessment & The Inner Line" },
    { p: "Tucked into a cobbled mews in Larchgate, the studio has taught the classical method on the full set of apparatus for three decades, from the reformer and the cadillac to the humble mat. We are not interested in what is fashionable this season. We start with how you stand, breathe and move, and work outwards from there." },
    { em: ["We call this finding your ", "inner line", ". Whatever your age, fitness or history, including clients living with a disability, the aim is the same: a body that feels balanced, strong and easy to live in, and a habit of movement you can keep for life."] },
    { h: "Steady progress for every client, with particular experience in rehabilitation, joint replacement and arthritis." },
    { p: "Our teachers keep refining the repertoire, building on the original exercises so that every hour on the apparatus is well spent. It is the reason clients stay with us for years." },
    { p: "Whether you are new to exercise, a competitive athlete, managing long-term pain or looking for help with your posture, your sessions are built around your own anatomy and needs." },
    { links: ["Read About Our Approach"] },
  ],
};

export const SESSIONS: Row = {
  id: "sessions",
  side: "right",
  title: ["Private Sessions,", "One or Two at a Time"],
  img: IMG.sessions,
  alt: "A client working through a slow core exercise on a mat beside a sunny window",
  body: [
    { h: "A Calm Room for Careful Work" },
    { p: "The studio is bright, uncluttered and deliberately quiet. With no music or mirrors competing for your attention it is easier to settle, listen to your body and get more from every exercise." },
    { p: "There are no group classes here. Every session is private and planned around you, in one of two formats:" },
    {
      li: [
        ["One-to-one:", " a teacher's full attention on your body, across all of the apparatus."],
        ["Two-to-one:", " two clients and one teacher, each following their own programme side by side."],
      ],
    },
    { links: ["Existing Clients Book Here", "Book Your First Session", "Meet The Teachers"] },
  ],
};

export const TRAINING: Row = {
  id: "training",
  side: "right",
  num: { label: "Teacher Training", n: "02" },
  title: ["Training in Edinburgh", ""],
  img: IMG.training,
  alt: "A teacher guiding an apprentice through an exercise in a training studio",
  body: [
    { h: "A Two-Year Apprenticeship" },
    { p: "For more than twenty-five years Ilse has trained new teachers in the classical repertoire. The programme is for people who want to teach with anatomical understanding, patience and a long view." },
    { p: "There is no weekend certificate here. Apprentices observe, assist and teach under supervision across two years, learning the reasons behind every exercise as well as the exercise itself." },
    { links: ["About Teacher Training"] },
  ],
};

export type Note = { name: string; topic: string; note: string; img: string };
export const NOTES_TITLE = "Studio Notes From Our Teachers";
export const NOTES: Note[] = [
  { name: "Ottilie", topic: "On breathing", note: "Breathe out as the carriage comes home. The spring does less of the work, and you start to notice where the movement really begins.", img: "1552196563-55cd4e45efb3" },
  { name: "Callum", topic: "On slowing down", note: "Half the speed, twice the work. When an exercise feels easy, we slow it down until it tells us something new.", img: "1600881333168-2ef49b341f30" },
  { name: "Rhoswen", topic: "On first sessions", note: "Your first hour is mostly listening. We watch you walk, stand and roll down before a single spring goes on.", img: "1573384666979-2b1e160d2d08" },
  { name: "Ilse", topic: "On the long view", note: "Strength that lasts is built quietly. A little, often, done well, for years: that is the whole method.", img: "1510894347713-fc3ed6fdf539" },
];

export type PriceRow = [string, string];
export type PriceBlock = { pre?: string; h?: string; rows: PriceRow[] };
export const PRICES: PriceBlock[] = [
  { pre: "Introductory offer for new clients", rows: [["First Assessment Session", "£80 (45-minute one-to-one session)"], ["Followed by Three Two-to-One Sessions", "£90 per session"]] },
  { pre: "Studio sessions", h: "Alongside your own programme, every session gives you 75 minutes of unhurried attention", rows: [["First Assessment Session", "£120"]] },
  { pre: "Two-to-one sessions", rows: [["1 Session", "£120 (£120 per session)"], ["5 Sessions", "£470 (£94 per session | save £130)"], ["10 Sessions", "£880 (£88 per session | save £320)"], ["20 Sessions", "£1,660 (£83 per session | save £740)"]] },
  { pre: "One-to-one sessions", h: "With Ilse, thirty years of teaching in every hour", rows: [["1 Session", "£160 (£160 per session)"], ["10 Sessions", "£1,380 (£138 per session | save £220)"], ["20 Sessions", "£2,640 (£132 per session | save £560)"]] },
  { h: "With our studio teachers, the same method and complete focus", rows: [["1 Session", "£140 (£140 per session)"], ["10 Sessions", "£1,100 (£110 per session | save £300)"], ["20 Sessions", "£2,140 (£107 per session | save £660)"]] },
];
export const OFFER = {
  top: "Take 25% off your first three sessions.",
  small: "One 60-minute one-to-one assessment and two 75-minute two-to-one sessions. Only £240",
  cta: "Claim this offer",
};
export const PRICE_NOTE = "All prices are samples for this design replica.";

export const HOURS: PriceRow[] = [
  ["Monday to Thursday", "7:00 AM – 8:00 PM"],
  ["Friday", "7:00 AM – 2:00 PM"],
  ["Saturday", "8:00 AM – 2:00 PM"],
  ["Sunday", "9:00 AM – 1:00 PM"],
];

export const COMMUNITY = {
  title: "Rooted in Larchgate",
  p: ["The studio sits in a quiet mews in ", "Larchgate", ", a short walk from the river path, and has welcomed clients from across Edinburgh for thirty years. We are an easy journey from:"],
  links: ["Pilates Larchgate", "Pilates Wester Mews", "Pilates Riverside"],
  hours: [
    ["Monday, Tuesday, Thursday:", " 7:00 AM – 8:00 PM"],
    ["Wednesday & Friday:", " 7:00 AM – 2:00 PM"],
    ["Saturday:", " 8:00 AM – 2:00 PM"],
    ["Sunday:", " 9:00 AM – 1:00 PM"],
  ] as Array<[string, string]>,
};

export const NEXT = { pre: "Find out more about", lines: ["Our", "Approach"], cta: "Next" };

export const BAR = { offer: "New clients · Assessment £80", call: "Call", book: "Book your assessment" };

export const FOOTNOTE =
  "Design replica of trevorblountpilates.com for the Motion Library. Studio, people and prices are fictional samples.";
