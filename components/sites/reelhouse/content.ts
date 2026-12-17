// Reelhouse: fictional ticketing and box office software for independent cinemas and venues.
// Every venue, figure, partner and quote below is sample content written for this design replica
// (after filmbot.com); none of it describes a real company, customer or study.

const u = (id: string, w = 1200, q = 70) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMG = {
  hero: u("1574391884720-bbc3740c59d1", 1100),
  // intro field
  audience: u("1517604931442-7e0c8ed2963c", 900),
  neon: u("1536440136628-849c177e76a1", 1000),
  popcorn: u("1585647347483-22b66260dfff", 800),
  seat: u("1513106580091-1d82408b8cd6", 800),
  hall: u("1595769816263-9b910be24d5f", 800),
  // features
  curtain: u("1503095396549-807759245b35", 2000, 72),
  curtainMob: u("1503095396549-807759245b35", 900),
  redRows: u("1524712245354-2c4e5e7121c0", 800),
  stage: u("1579539760267-b2e78d9d735e", 800),
  // spotlight
  seatsDark: u("1489599849927-2ee91cede3ba", 2000, 65),
  still: u("1585951237318-9ea5e175b891", 1800, 70),
  tile1: u("1594909122845-11baa439b7bf", 600),
  tile2: u("1611419010196-a360856fc42f", 600),
  tile3: u("1478720568477-152d9b164e26", 600),
  tile4: u("1525926477800-7a3b10316ac6", 600),
  // showcase field
  screening: u("1531058020387-3be344556be6", 1000),
  projectionist: u("1497032205916-ac775f0649ae", 800),
  redScreen: u("1604975701397-6365ccbd028a", 800),
  concert: u("1501281668745-f7f57925c3b4", 900),
  crowd: u("1470229722913-7c0e2dbbafd3", 800),
  curtainRed: u("1514306191717-452ec28c7814", 800),
  projectors: u("1440404653325-ab127d49abc1", 1100),
  popcornBowl: u("1505686994434-e3cc5abf1330", 800),
  dancer: u("1508700929628-666bc8bd84ea", 800),
  // engine
  theatre: u("1507924538820-ede94a04019d", 1400),
  rowsRed: u("1574267432553-4b4628081c31", 800),
  counter: u("1556745757-8d76bdb6984b", 1100),
  checkout: u("1556742049-0cfed4f6a45d", 900),
  party: u("1517457373958-b7bdd4587205", 900),
  // banner + projects
  banner: u("1489599849927-2ee91cede3ba", 2000, 65),
  card1: u("1531058020387-3be344556be6", 1000),
  card2: u("1497032205916-ac775f0649ae", 1000),
  card3: u("1508700929628-666bc8bd84ea", 1000),
  card4: u("1542204165-65bf26472b9b", 1000),
  card5: u("1540039155733-5bb30b53aa14", 1000),
};

export const TICKER = {
  label: "Latest news",
  text: "Sample news: Reelhouse is the season partner of the 2027 Small Screens Exhibitors Summit (a fictional event)",
};

export const HERO = {
  sub: "Box office tools for a new age of",
  title: ["Independent", "Cinemas"],
  line: "Not just a platform. A crew that stays on call.",
};

export const INTRO = {
  micro: ["Run a calmer box office", "Fill more seats"],
  title: "Small screens are having a second life.",
  grey: "We build the ticketing and point-of-sale tools that help small cinema teams keep the lights on and the seats full, without the busywork.",
  footer: ["Built side by side", "with the people reopening single screens and repertory houses"],
};

export const FEATURES = {
  title: "Every tool for show night",
  text: "We spend our evenings in projection booths and ticket lines, listening to the people who run them. What we hear turns into quieter workflows for staff and a smoother night out for the audience.",
  credit: "Sample venue",
  table: "Reelhouse toolkit",
  items: [
    "Branded Website", "Online Ticketing", "Fast Checkout", "Showtime Planner", "Season Programmes",
    "Calendar View", "iPad Box Office", "Sales Reports | Charts", "Memberships", "Campaigns | Promo Codes",
    "Donations", "Gift Cards", "Door Scanner App", "Festival Mode", "Seven Day Support",
  ],
  integrations: "Integrations (sample)",
  partners: ["paywell", "FILMINDEX", "seatmap", "tixport", "CROWDCOUNT", "mailroom"],
  diagram: {
    title: "Audiences check cinema websites first",
    text: "more than social feeds when choosing a film",
    bars: [
      { label: "Cinema websites", value: 58 },
      { label: "Social media", value: 33 },
    ],
    note: "*Sample figures for illustration only [not a real survey]",
  },
};

export const SPOTLIGHT = {
  title: ["Bold", "Websites"],
  micro: "From the phone screen to the silver screen",
  left: ["Reelhouse", "Built for", "Small screens"],
  right: ["Made in", "Portland, OR", "Sample studio"],
  lead: "Give every programme its own stage: new releases, repertory runs, director seasons, late shows and one-off events, laid out as bold visual tracks.",
  note: "Match the look and feel of your own building. Pages work on any screen, and checkout takes a few taps with Apple Pay and Google Pay.",
  site: {
    venue: "The Larkspur",
    address: "1127 Alder St, Portland (sample)",
    nav: ["Now Showing", "Coming Soon", "Seasons", "Members", "Visit"],
    days: ["Today, Fri 19", "Sat 20", "Sun 21", "Mon 22", "All dates"],
    films: [
      { title: "Paper Lanterns", times: ["5:10pm", "7:45pm", "10:05pm"], tag: "New" },
      { title: "The Long Field", times: ["4:30pm", "8:15pm"], tag: "Repertory" },
      { title: "Night Shift", times: ["6:00pm", "9:30pm"], tag: "Late show" },
      { title: "Second Reel", times: ["3:15pm", "7:00pm", "9:50pm"], tag: "Q&A" },
    ],
  },
};

export const ADMIN = {
  sub: "Cloud-based control",
  title: "One clear admin",
  text: "From any connected device, open your admin to put showtimes on sale, shape your website with flexible templates and panels, look after customer orders, build memberships and promotions, and follow how every night performs.",
  day: "Fri 19 June",
  screens: ["Screen 1", "Screen 2", "Screen 3"],
  chartTitle: "Tickets sold",
  ranges: ["Last 12 weeks", "compared to", "Previous period"],
};

export const HARDWARE = {
  title: ["iPad Box", "Office"],
  lead: "Give your team a slim, quick box office station for tickets and concessions.",
  text: "Apply member and promo discounts, handle refunds and exchanges, print tickets and email receipts. Check online orders at the door with the companion Door Scanner App for iOS and Android.",
};

export const QUOTES = [
  {
    text: "Reelhouse gave our two-screen house the tools of a chain without losing what makes us feel like us.",
    name: "Sample quote, Dana Whitlock, Programme Director",
    venue: "The Larkspur (fictional)",
    mark: "LARKSPUR",
  },
  {
    text: "Setup took one afternoon. Our volunteers learned the box office before the first show of the night.",
    name: "Sample quote, Omar Reyes, General Manager",
    venue: "Bijou Lane Cinema (fictional)",
    mark: "BIJOU LANE",
  },
];

export const ENGINE = {
  micro: "Tools that bring audiences back",
  bracket: "[ Week after week ]",
  blocks: [
    {
      sub: "Audience Engine",
      n: "(01)",
      title: ["Versatile", "Memberships"],
      text: "Grow a loyal circle of members with monthly and yearly plans that thank them for sticking around, with tailored discounts and perks they actually use.",
    },
    {
      sub: "Audience Engine",
      n: "(02)",
      title: ["Smarter", "Promotions"],
      text: "Bring people back more often with discount codes sent through campaigns that follow visit history and the films they loved last time.",
    },
  ],
  stat: {
    value: 68,
    label: "Lift in ticket and concession sales",
    text: "when lapsed patrons who had skipped a full year received a targeted Reelhouse offer (sample figure)",
    cta: "View study",
  },
};

export const BANNER = {
  sub: "More than a platform",
  title: "We're your crew",
  lead: "From day one we sit down with your team to learn every role and lay the groundwork for a real partnership",
  text: "After the first training we stay close with screen-share sessions whenever they help. Questions get quick answers, and support runs seven days a week, late nights and weekends included. Ongoing conversations shape the tools we build next for independent cinemas.",
  cta: "Contact us",
};

export const SPLIT = {
  title: "A steady ally for the future of independent film",
  text: "Independent cinemas give neighbourhoods a shared room to laugh, gasp and think together. We back that with action: building solidarity across the industry, supporting new venue operators and celebrating small screens as a force in local culture.",
};

export const PROJECTS = {
  title: "Initiatives & Projects",
  cards: [
    { cat: "Proud sponsor", title: "Season Partner of the Small Screens Summit", img: IMG.card1 },
    { cat: "Back on the big screen", title: "Lost Prints Revival Series", img: IMG.card2 },
    { cat: "Glow in the dark at showtime", title: "Midnight Matinee Club", img: IMG.card3 },
    { cat: "Learning together", title: "Projection Booth Open Days", img: IMG.card4 },
    { cat: "Out of the cinema", title: "Summer Rooftop Screenings", img: IMG.card5 },
  ],
  note: "Sample initiatives",
};

export const FOOTER = {
  stat: "6M tickets sold",
  statNote: "[Sample figure]",
  demo: "Book a demo",
  contact: "Contact us",
  festival: "Running a film festival?",
  festivalLink: "View festivals",
  privacy: "Privacy Policy",
  copy: "©2026 Reelhouse (fictional)",
  replica: "Design replica after filmbot.com. Reelhouse, its venues, figures and quotes are fictional samples.",
};

export const MENU = ["Festivals", "Initiatives", "Contact us"];
