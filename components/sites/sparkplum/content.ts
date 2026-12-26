/* Sparkplum: fictional online car diagnosis + partner garage network. Every person, garage, figure, review,
   address and contact detail on this page is a sample. */

export const NAV = [
  { label: "Find a vetted garage", href: "#network" },
  { label: "About us", href: "#how" },
  { label: "Our articles", href: "#articles" },
];

export const QUICK = [
  { label: "Diagnose my vehicle", icon: "car", href: "#how" },
  { label: "Know my repair price", icon: "receipt", href: "#how" },
];

export const MENU = ["Diagnose my vehicle", "Find a vetted garage", "Open the app", "About us", "Our articles", "Contact us"];

export const HERO = {
  title: "Sparkplum",
  sub: "The smart diagnosis for your car, so you find the right garage and pay a fair price",
  scroll: "Scroll",
};

export const JOURNEY = {
  headline: "You are not on your own any more: understand the fault, estimate the price and find the right garage",
  accent: "without the stress",
  body: "Car care made simpler, smoother and more transparent",
  cta: "Try it",
  marquee: "Works with every make, model and fuel type",
  tiles: ["Petrol", "Diesel", "Hybrid", "Electric", "LPG", "Van", "SUV", "Estate", "Hatchback", "Coupe"],
};

export const PAINS = [
  { label: "Breakdown dread", icon: "shirt" },
  { label: "Overcharging", icon: "doc" },
  { label: "Dodgy garages", icon: "garage" },
  { label: "Needless risk taking", icon: "car" },
  { label: "Faster wear", icon: "warn" },
  { label: "Fuel guzzling", icon: "fuel" },
];

export const GAUGE = { title: "Done with...", pre: "From now on, drive with peace of mind and", hi: "save money", post: "with Sparkplum", btn: "See how it works" };

export type Row = { title: string; text: string; cta: string; screen: "home" | "chat" | "quote" | "garage" | "space" | "scan" };
export type Tab = { name: string; rows: Row[] };

export const TABS: Tab[] = [
  {
    name: "Flash Diagnosis",
    rows: [
      { title: "Diagnose your car online", text: "A strange noise? A light on the dash? Describe the problem in text, a voice note or a photo. Our tool reads the symptoms, asks the right questions and gets you a free first diagnosis fast.", cta: "Try it now", screen: "chat" },
      { title: "Estimate your repair cost", text: "Get a clear, itemised estimate of the work before you reach the garage. Plan the cost, understand each job and avoid nasty surprises at the counter.", cta: "Find out more", screen: "quote" },
      { title: "Hand your car to garages you can trust", text: "Book in a few taps with one of our vetted partner garages, chosen for their skill and reliability. Then follow the repair live from your Sparkplum space, on phone or laptop.", cta: "Start a diagnosis", screen: "garage" },
      { title: "Your own car space", text: "Every diagnosis, repair and invoice in one place. See your next bookings, keep the service history up to date and reach it all whenever you need it.", cta: "Try it now", screen: "space" },
    ],
  },
  {
    name: "Pro Diagnosis",
    rows: [
      { title: "Book an expert diagnosis", text: "A Sparkplum technician comes to you and plugs your car into our PlumScan sensor (sample product). We read the live data for a sharper diagnosis, a health score and tailored advice.", cta: "Try it now", screen: "scan" },
      { title: "Estimate your repair cost", text: "A clear, detailed estimate for the servicing and repairs ahead, before you visit the garage. Plan the cost and understand each job.", cta: "Try it now", screen: "quote" },
      { title: "Hand your car to garages you can trust", text: "Book a vetted partner garage in a few taps and follow every step of the work from your Sparkplum space.", cta: "Try it now", screen: "garage" },
    ],
  },
  {
    name: "Servicing",
    rows: [
      { title: "Service on time, every time", text: "Tell us the mileage and we build a service plan for your exact car, with reminders before each interval so nothing slips.", cta: "Plan my service", screen: "home" },
      { title: "A fair price up front", text: "See a fixed quote for oil, filters, brakes and tyres before you book, from garages near you.", cta: "Get a quote", screen: "quote" },
      { title: "Book in two taps", text: "Pick a slot that suits you, drop the keys and get photo updates while the work is done.", cta: "Book a slot", screen: "garage" },
    ],
  },
  {
    name: "Inspection",
    rows: [
      { title: "Pass your annual inspection first time", text: "A quick pre-check flags the usual failure points, from bulbs to wipers to tyre tread, so you can sort them before the test.", cta: "Start the pre-check", screen: "chat" },
      { title: "Test centres near you", text: "Compare approved test centres around you and book a slot that fits your week.", cta: "Find a centre", screen: "garage" },
      { title: "Keep the certificate safe", text: "Your result and certificate are stored in your car space, with a reminder a month before the next one is due.", cta: "Open my space", screen: "space" },
    ],
  },
];

export const BADGES = ["Free online diagnosis", "Sample figure: 98% accuracy", "Sample figure: 100% satisfaction"];

export const REVIEWS = {
  title: ["Our drivers are our", "best ambassadors"],
  p1: ["At Sparkplum nothing makes us prouder than the", "trust", "of the people who use us."],
  p2: "These are sample notes in the style of what drivers tell us: how a diagnosis, a fair quote and a vetted garage take the worry out of car care.",
  cards: [
    { title: "Sample review", text: "Placeholder text: the online diagnosis was quick and simple, I booked the same day and the bill matched the quote.", name: "Amira (sample)", place: "Sample town" },
    { title: "Sample review", text: "Placeholder text: an amber light came on before a weekend away. I found a garage nearby, the quote was clear and the car was ready in time.", name: "Tom (sample)", place: "Sample town" },
    { title: "Sample review", text: "Placeholder text: no need to ring ten garages to check the price. Friendly, fast replies from the team.", name: "Lena (sample)", place: "Sample town" },
  ],
};

export const CHAT = [
  { who: "client", text: "I hear a strange noise when I start the car, it is worrying me" },
  { who: "bot", text: "Do you only hear it when you start, or also while you are driving?" },
  { who: "client", audio: "0:04" },
  { who: "bot", text: "Diagnosis in progress..." },
] as const;

export const MAP = {
  tag: "Sparkplum network",
  t1a: "At Sparkplum,",
  t1b: "only trusted, vetted and experienced garages",
  t1c: "join our network",
  t2: "Your car is in good hands!",
  search: "What is your number plate?",
  q: "Your garage is not in our network yet?",
  desc: "Send us a request, whether you are a driver who wants to recommend your garage or a garage that wants to join Sparkplum.",
  link: "Join our network",
  note: "Sample network map of an invented region",
  pins: [
    { name: "Harrowfield", x: 345, y: 175, hub: true },
    { name: "Northgate", x: 375, y: 40 },
    { name: "Easton Vale", x: 600, y: 190 },
    { name: "Westmere", x: 150, y: 285 },
    { name: "Millbrook", x: 460, y: 380 },
    { name: "Kestrel Bay", x: 205, y: 460 },
    { name: "Southport", x: 570, y: 520 },
  ],
};

export const ARTICLES = [
  { title: "Fuel use creeping up: why is your car drinking more?", tags: ["Preventive care"], img: "/sparkplum/art-fuel.jpg" },
  { title: "Engine warning light on: what will the repair cost?", tags: ["Prices"], img: "/sparkplum/art-dash.jpg" },
  { title: "Smoke from the exhaust: what your car is trying to tell you", tags: ["Repairs"], img: "/sparkplum/art-mechanic.jpg" },
];

export const CTA = { sub: "Sample figure: most breakdowns can be caught early", title: "Anticipate and take back control", btn: "Start my online diagnosis", value: 71 };

export const FOOT = {
  news: "Stay in the loop with Sparkplum",
  contact: ["hello@sparkplum.example", "+44 0000 000 000 (sample)"],
  social: ["Instagram", "TikTok", "X (Twitter)", "LinkedIn"],
  cols: [
    { title: "Product", links: ["Diagnose my vehicle", "Online Flash Diagnosis", "Pro Diagnosis PlumScan", "Our articles"] },
    { title: "Company", links: ["About us", "Our values", "Join the community", "Careers", "Press"] },
  ],
  services: ["Find a garage", "Become a partner garage"],
  support: ["FAQ", "Contact us"],
  legal: ["Legal notice", "Privacy policy"],
  note: "Design replica of driveberry.fr for the Motion Library. Sparkplum is fictional; all garages, people, reviews, figures and contact details are samples.",
};
