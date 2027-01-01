// Paceline: a fictional social running club. Every name, place, date, address, product and price here is an
// invented sample for the Motion Library design replica; none of it describes a real club, person or event.

export const BRAND = {
  name: "paceline",
  script: "Club",
  founder: "Mara Lindqvist",
  founderRole: "Co-Founder of Paceline",
  loader: "someday",
  email: "hello@paceline.example",
  social: "@paceline.sample",
};

export const NAV = [
  { label: "Runs", href: "#runs" },
  { label: "Calendar", href: "#calendar" },
  { label: "Shop", href: "#kit" },
  { label: "About", href: "#about" },
];

export const HERO = { lines: ["Side by Side,", "Street by Street"] };

export type Run = { city: string; day: string; month: string; start: string; km: string; route: number };

export const NEXT_RUN: Run = { city: "Harbourside", day: "14", month: "03", start: "Quay Row 12, Harbourside", km: "5.40", route: 0 };

export const RUNS_INTRO = {
  title: ["Running Together.", "Block by Block."],
  sub: "Join co-founder Mara for a season of social runs through six neighbourhoods and beyond. 5 to 7 km loops built for talking, meeting people and the simple fun of moving as a group.",
  script: "Side by side",
  marks: ["Six districts", "+ more", "Pace, not race", "Every mile counts"],
};

export const UPCOMING: Run[] = [
  { city: "Harbourside", day: "14", month: "03", start: "Quay Row 12, Harbourside", km: "5.40", route: 0 },
  { city: "Old Mill", day: "06", month: "05", start: "Millrace Lane 3, Old Mill", km: "6.60", route: 1 },
];

export const CALENDAR: Run[] = [
  { city: "Riverside", day: "18", month: "06", start: "Towpath Steps 1, Riverside", km: "8.30", route: 0 },
  { city: "Northgate", day: "22", month: "04", start: "Gate Street 40, Northgate", km: "7.20", route: 1 },
  { city: "Harbourside", day: "14", month: "03", start: "Quay Row 12, Harbourside", km: "5.40", route: 0 },
  { city: "Old Mill", day: "06", month: "05", start: "Millrace Lane 3, Old Mill", km: "6.60", route: 1 },
  { city: "Parkway", day: "29", month: "05", start: "Lido Corner 8, Parkway", km: "5.90", route: 0 },
];

export const CALENDAR_SUB = "Join co-founder Mara for a season of social runs across the city and beyond. 5 to 7 km loops built for talking.";

export const MISSION = {
  label: "Our Mission",
  text: "Every run starts with showing up. Nobody checks your watch here; you come as you are and leave with a crew. So, is today a maybe, or a Paceline day?",
  cta: "Find your run",
};

export const KIT = {
  title: ["Kit built for the long way round,", "for early starts and late finishes,", "for the miles you share", "and the ones you own."],
  script: "Club Kit",
  tag: "Sample apparel",
  feature: { name: "Wind Shell", price: "€129.00", tag: "New in", img: "/paceline/shell.jpg" },
  categories: [
    { name: "Tops", img: "/paceline/cat-tops.jpg", cta: "Shop Tops" },
    { name: "Bottoms", img: "/paceline/cat-bottoms.jpg", cta: "Shop Bottoms" },
    { name: "Shoes", img: "/paceline/cat-shoes.jpg", cta: "Shop Shoes" },
    { name: "Kit", img: "/paceline/cat-kit.jpg", cta: "Shop Kit" },
  ],
  lineup: [
    { name: "Club Hoodie", price: "€69.00", img: "/paceline/line-1.jpg", hide: "" },
    { name: "Easy Tee", price: "€39.00", img: "/paceline/line-2.jpg", hide: "phone" },
    { name: "Graphic Tee", price: "€42.00", img: "/paceline/line-3.jpg", hide: "tablet" },
    { name: "Weekend Set", price: "€89.00", img: "/paceline/line-4.jpg", hide: "tablet" },
  ],
};

export const FOOTER = {
  ready: "Ready?",
  join: "Join the Paceline club for free!",
  body: "Sign up for early access to new runs, kit drops and the stories behind them.",
  legal: ["Privacy Policy", "T&Cs"],
  note: "Design replica of day1-run.webflow.io for the Motion Library. Paceline, its runs, routes, people, products and prices are fictional samples; photos from Unsplash.",
};
