// Calloway Ballet: a fictional ballet and Pilates school in Wrenfield, a made-up river town.
// Every name, date, price, address, phone number and note below is a sample written for this design replica.

export const U = (id: string, w: number, h?: number, crop?: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop${crop ? `&crop=${crop}` : ""}&w=${w}${h ? `&h=${h}` : ""}&q=76`;

export const IMG = {
  hero: "1675806536873-b63cec6ce750", // dancer reaching, grey studio
  pointe: "1555489400-df7b0ded356d", // pointe shoes close up
  barre: "1758671914469-1aa30cc38d1e", // barre class, black and white
  programs: "1676810052606-a1664d2d5dfb", // dancer on a block
  purpose: "1781715607494-7d3eb451600e", // pointe shoes against a wall
  cellA: "1758671916868-b853bc18d031", // class at the barre
  cellB: "1675806541088-042a291c8cc9", // dancer in a tutu
  director: "1675806528444-75a88ed9c014", // portrait for the director
  strip: "1786767128667-cc644f8b9df7", // tying a pointe shoe
};

export const NAV = [
  { label: "Home", href: "#top" },
  { label: "Programs", href: "#programs", sub: ["Intensives & Performances", "Calendar"] },
  { label: "Register", href: "#footer" },
  { label: "About", href: "#director", sub: ["Who We Are"] },
];

export const HERO = {
  title: ["Where", "poise learns to", "fly."],
  join: ["Join Our", "Intensives"],
  sub: "A classical ballet and Pilates school on Ferry Lane in Wrenfield, led by Marisol Calloway, a former soloist who now teaches every level from first plié to pre-professional.",
};

export const PHILOSOPHY = [
  "At Calloway Ballet we believe exacting technique and personal artistry grow best side by side: strong foundations, curious minds and the courage to try something new in a room that feels safe.",
  "Come and find the quiet confidence that a good class gives you, at any age.",
];

export const PROGRAMS = {
  title: "Programs",
  lead: ["Where discipline", "finds its voice."],
  body: "Little movers, growing students, competition dancers and grown-up beginners all have a place here. Each level follows a graded syllabus, and our Pilates mat and reformer classes build the core strength, flexibility and kind body image every dancer deserves.",
};

export const PURPOSE = {
  title: ["Our", "Purpose"],
  cells: [
    { kind: "text", fig: 0, text: "To honour every student's own voice and imagination" },
    { kind: "text", fig: 1, text: "To care for body and mind in a warm, careful and welcoming studio." },
    { kind: "img", img: "cellA" },
    { kind: "img", img: "cellB" },
    { kind: "text", fig: 2, text: "To offer rigorous classical ballet and Pilates training under one roof" },
    { kind: "text", fig: 3, text: "To grow a lifelong love of music, movement and the stage" },
  ] as const,
};

export const DIRECTOR = {
  title: "Meet Marisol",
  lead: ["Where craft", "meets care."],
  body: "Marisol Calloway danced as a soloist for eleven seasons and guested with touring companies across three continents. What she remembers most is the teacher who made the hard work feel joyful. She opened the studio to give young dancers that same mix of discipline, musicality and warmth from their very first class, and she still teaches the pre-professional group herself.",
};

/* Sample notes written for this replica, not real reviews. */
export const NOTES = {
  title: "Studio Notes",
  label: "Sample notes for this design replica",
  items: [
    { fig: 4, head: "“Progress you can see each term.”", body: "An example of the kind of note a parent might share: how a shy seven year old learned to count the music, hold her head high and look forward to Saturday class all week. This text is placeholder copy written for the replica.", by: "Sample parent note" },
    { fig: 5, head: "“Patient and precise.”", body: "An example of a note from an adult student who came back to ballet after twenty years and found classes that respected both the technique and a grown-up body. It shows the length and tone this column is designed for. Placeholder copy written for the replica.", by: "Sample adult student note" },
    { fig: 6, head: "“A serious place to train.”", body: "An example of a note from a teenager preparing for summer school auditions: the extra pointe work, the honest corrections and the calm that a good studio gives you before a big day. Placeholder copy written for the replica, not a real review.", by: "Sample student note" },
  ],
};

export const CONTACT = {
  place: "Ferry Lane Hall",
  lines: ["14 Ferry Lane", "Wrenfield, WF 00214"],
  phone: "(555) 014-2290",
  tel: "+15550142290",
  email: "hello@callowayballet.example",
};

export const FOOTER_MENU = ["Home", "About", "Register", "Programs", "Who We Are"];

export const SHOW = {
  by: "Directed by Marisol Calloway",
  company: "Calloway Ballet’s",
  title: "The Snow Garden",
  dates: ["DEC. 18 | 7:00pm", "DEC. 19 | 1:00pm & 7:00pm", "DEC. 20 | 3:00pm"],
  venue: ["WRENFIELD TOWN HALL", "Riverside Auditorium"],
  cta: "Reserve Tickets",
};

export const FOOTNOTE =
  "Calloway Ballet is a fictional school. This page is a design replica made for a motion library; names, dates, notes and contact details are samples. Photos from Unsplash.";
