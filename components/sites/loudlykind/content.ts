// Loudly Kind: a fictional social-impact creative studio. Every project, stat, article and partner below is
// sample content written for this design replica (after fineacts.co); none of it describes real work.

export const NAV = ["Work", "About", "Services", "Journal", "Contact"];

export const HERO = {
  lines: ["A friendly", "creative studio for"],
  swaps: [
    { text: "loud causes", bg: "var(--lk-yellow)" },
    { text: "kinder cities", bg: "var(--lk-pink)" },
    { text: "the neighbours", bg: "var(--lk-red)" },
    { text: "clean rivers", bg: "var(--lk-blue)" },
    { text: "good trouble", bg: "var(--lk-pink)" },
    { text: "shared joy", bg: "var(--lk-green)" },
  ],
};

export const WORK = [
  { title: "Ten Year Zine", ext: true, img: "/loudlykind/w1.jpg" },
  { title: "Cool Roofs Campaign", img: "/loudlykind/w2.jpg" },
  { title: "Open Studio Residency", img: "/loudlykind/w3.jpg" },
  { title: "Artists for Clean Air", img: "/loudlykind/w4.jpg" },
  { title: "The River Keepers Collection", img: "/loudlykind/w5.jpg" },
  { title: "Brave Small Towns", img: "/loudlykind/w6.jpg" },
  { title: "The Good Posters", ext: true, img: "/loudlykind/w7.jpg" },
];

export const DO = [
  { text: "Make campaigns that stick", img: "/loudlykind/d1.jpg" },
  { text: "Work across causes & cities", img: "/loudlykind/d2.jpg" },
  { text: "Mix art, activism & code", img: "/loudlykind/d3.jpg" },
  { text: "Back grassroots groups", img: "/loudlykind/d4.jpg" },
  { text: "Share free tools & guides", img: "/loudlykind/d5.jpg" },
  { text: "Turn research into action", img: "/loudlykind/d6.jpg" },
  { text: "Play on purpose", img: "/loudlykind/d7.jpg" },
];

export const STATS = [
  { label: "Creatives", value: "1200" },
  { label: "Cities", value: "80" },
  { label: "Causes", value: "24" },
  { label: "Works", value: "3k" },
  { label: "Reached", value: "40m" },
];

export const JOURNAL = [
  {
    title: "Joy Is a Strategy",
    date: "Dec 2, 2026",
    excerpt: "Our yearly zine keeps one rule: if it is not fun to make, it will not be fun to share. Delight is how a hard message gets passed hand to hand. Sample article.",
    img: "/loudlykind/j1.jpg",
    bg: "sunburst",
  },
  {
    title: "Posters on Every Lamp Post: notes from a street campaign",
    date: "Oct 14, 2026",
    excerpt: "Forty volunteers, one weekend and a stack of risograph prints. What worked, what got rained on and what we would do again. Sample article.",
    img: "/loudlykind/j2.jpg",
    bg: "yellow",
  },
  {
    title: "Small Grants, Big Noise",
    date: "Sep 3, 2026",
    excerpt: "Why we fund twelve tiny neighbourhood projects a year instead of one large one. Sample article.",
    img: "/loudlykind/j3.jpg",
    bg: "bricks",
  },
];

// fictional partner wordmarks, drawn as type
export const PARTNERS = [
  { name: "Northwind", sub: "Fund", style: "serif" },
  { name: "COMMONS", sub: "TRUST", style: "caps" },
  { name: "openhand", sub: "", style: "round" },
  { name: "Ripple", sub: "& Co Foundation", style: "stack" },
];

export const WHEELS = {
  category: ["Street Art", "Grassroots Training", "Creative Campaign", "Digital", "Gathering"],
  topic: ["Climate & Air", "Community Care", "Free Speech", "Housing Rights", "Equal Pay", "Open Spaces"],
};

export const FOOTER = {
  cols: [["Work", "About", "Services", "Journal", "Contact"], ["Instagram", "LinkedIn", "Bluesky", "", "The Good Posters"]],
  line: "Until everyone is heard, we stay loud.",
};
