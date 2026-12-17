// Brockley Valuations: a fictional independent valuer. Every person, number, registration and address is a sample.

export const U = (id: string, w = 1000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const PHONE = "0400 000 000";
export const MAIL = "hello@brockley.example";
export const ADDR1 = "Level 2, 14 Sample Lane";
export const ADDR2 = "Millbrook 0000";

export const NAV = ["Valuations", "Our method", "From the sett", "Tools", "About", "Contact"];

export const HERO = {
  title: "What would your property fetch?",
  sub: "Independent valuations signed by a registered valuer. Based in Millbrook, working further afield by arrangement. One fixed fee, quoted for free.",
};

export const CRED = "Registered valuer · Valuers Registration Board (sample) · Member, Property Institute (sample) · Since 2016";

export const STANDARD = {
  title: "A number you can lean on.",
  lead: "We walk through every property ourselves. Each figure is drawn from recent comparable sales and signed by a registered valuer, so it holds up when the stakes are real.",
  link: "How we work",
  chip: "Signed and dated",
  img: U("1551135049-8a33b5883817", 1400),
};

export const SERVICES = [
  { title: "A house or unit", desc: "Homes, units and terraces, whether you are buying, selling or simply curious.", link: "Residential valuations", img: U("1586982599726-11708daaceca"), alt: "Grey timber farmhouse behind a garden of lavender" },
  { title: "A commercial building", desc: "Shops, offices and warehouses, assessed on rent, yield and the wider market.", link: "Commercial valuations", img: U("1554469384-e58fac16e23a"), alt: "Curved glass office towers seen from below" },
  { title: "An estate", desc: "Value at the date of passing, prepared for executors, lawyers and accountants.", link: "Estate valuations", img: U("1595156065915-cd4b74cbe287"), alt: "Brick and white weatherboard family house with a tiled roof" },
  { title: "A block or a site", desc: "Vacant lots, subdivisions and acreage, measured against recent land sales.", link: "Land valuations", img: U("1783936987332-61088a7d5678"), alt: "Development land by the water seen from above" },
  { title: "Land being acquired", desc: "Evidence for compensation when a public body takes some or all of a property.", link: "Acquisition valuations", img: U("1764340267454-5a84f1c8ad90"), alt: "Old stone rail bridge over a wooded gully" },
  { title: "For tax, family law or super", desc: "Separation, capital gains, self managed super and insurance replacement.", link: "Every valuation type", img: U("1630070129836-09673985a61a"), alt: "Two brick houses with tiled roofs against a clear sky" },
];

export const ABOUT = {
  title: "Meet the director",
  body: "Ruben Hale spent twelve years in valuation and land development before opening the practice. Every file gets senior eyes, and every figure is one he will stand behind.",
  rows: [
    ["Registration", "Registered valuer 0000 (sample), since 2016"],
    ["Certification", "Certified Practising Valuer, Property Institute (sample)"],
    ["Office", "Level 2, 14 Sample Lane, Millbrook"],
  ] as [string, string][],
  link: "Ruben's valuer profile",
  caption: "Ruben Hale, Director (sample person)",
  img: U("1560250097-0b93528c311a", 1000),
};

export const CONTACT = {
  title: "Talk to a valuer",
  body: "Send the address and what the valuation is for. We reply with scope, timing and a fixed fee, usually the same day. Quotes cost nothing.",
  cards: ["Email a valuation request", "How an engagement works"],
};

export const FOOT = [
  { key: "Valuations", links: ["Residential valuations", "Commercial valuations", "Family law and estate valuations", "Self managed super valuations", "Capital gains tax valuations", "Retrospective valuations", "Insurance valuations", "Pre-purchase and pre-sale valuations"] },
  { key: "Practice", links: ["Our method", "About the practice", "Areas we cover", "Contact"] },
  { key: "From the sett", links: ["What moves a residential valuation", "Looking back: valuations for capital gains", "Valuing property inside super", "Valuations when a relationship ends", "All notes"] },
  { key: "Tools", links: ["Which valuation fits?", "Stamp duty estimator", "Rental yield calculator", "Capital gains timeline"] },
];
