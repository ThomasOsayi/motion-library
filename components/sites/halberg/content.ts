// Copy for the Halberg Lowe replica. Halberg Lowe is fictional; every name, role and headline is sample content.

export const BRAND = { name: "Halberg Lowe", short: "HL", reference: "kuemmerlein.de" };

export const NAV = [
  { label: "Expertise", sub: true },
  { label: "People" },
  { label: "Notaries" },
  { label: "About" },
  { label: "Careers", sub: true },
  { label: "News", sub: true },
  { label: "Contact" },
];

export const PRACTICE = [
  "Banking and Finance", "Commercial Contracts", "Competition", "Construction", "Corporate", "Data Protection",
  "Disputes and Arbitration", "Employment", "Energy", "Intellectual Property", "Insolvency", "Mergers and Acquisitions",
  "Planning and Environment", "Private Wealth", "Public Procurement", "Real Estate", "Regulation", "Tax", "Technology",
];
export const SECTORS = [
  "Automotive", "Chemicals", "Data and AI", "Energy and Hydrogen", "Healthcare", "Retail and Logistics",
  "Real Estate and Housing", "Infrastructure", "Circular Economy", "Sustainability", "Family Offices",
  "Private Equity and Venture", "Mining and Resources", "Sport and Events",
];

export const HERO = {
  eyebrow: "Our promise to you",
  title: ["Keep it clear,", "make it matter"],
  sub: "Where others complicate, we make business law easy to act on",
};

export const BENEFIT = {
  title: ["Your benefit:", "Clarity that counts."],
  body: "We turn complex situations into plain, workable answers that you can explain in one meeting and that add measurable value to your business.",
  link: "See your advantages",
};

export const WHY = {
  title: "Why work with us?",
  sub: "Recognised. Connected. A fast boat in business law.",
  items: ["Fast moves", "Agility", "Fresh thinking", "Precise outcomes"],
};

export const CTA_INTL = "Working across borders";

export const SOLUTIONS = {
  title: "Our solutions",
  body: "The simplest answer is often the hardest one to deliver. That is exactly where we do our best work for you.",
  link: "Learn more",
  buttons: ["Practice areas", "Sectors"],
};

export const CTA_MEET = "Book an introductory call";

export const TEAM = {
  title: ["A team that counts.", "Clarity that works."],
  body: "Meet the partners and associates behind the work. Each of them is there to make results easier for you to use, so you can decide with confidence. Always with one promise: keep it clear, make it matter.",
  link: "Meet your team",
  note: "Sample profiles",
};

// fictional people (sample content); photo index into /halberg/team/pN.jpg
export const PEOPLE: { name: string; cred?: string; role?: string; img: number }[] = [
  { name: "Daniel Varga", role: "Partner", img: 1 },
  { name: "Dr. Lena Hartwell", cred: "LL.M.", role: "Partner", img: 2 },
  { name: "Martin Ashby", role: "Partner", img: 3 },
  { name: "Sofia Brennan", role: "Counsel", img: 4 },
  { name: "Jonas Pike", cred: "LL.M.", img: 5 },
  { name: "Dr. Rita Collier", role: "Partner", img: 6 },
  { name: "Samuel Okafor", role: "Partner", img: 7 },
  { name: "Grace Mbeki", img: 8 },
  { name: "Tobias Wren", cred: "M.Sc.", role: "Partner", img: 9 },
  { name: "Hanna Lindqvist", cred: "LL.M.", img: 10 },
  { name: "Dr. Omar Haddad", role: "Partner", img: 11 },
  { name: "Mei Tanaka", role: "Counsel", img: 12 },
  { name: "Elias Moreno", role: "Partner", img: 13 },
  { name: "Dr. Clara Yun", cred: "LL.M.", role: "Partner", img: 14 },
  { name: "Nina Albrecht", img: 15 },
  { name: "Ayesha Grant", role: "Partner", img: 16 },
  { name: "Dr. Valeria Ross", role: "Partner", img: 17 },
  { name: "Imani Clarke", cred: "LL.B.", img: 18 },
];

export const INSIGHTS = {
  title: "Insights that make things simpler",
  link: "View all insights",
  items: [
    { date: "02. December 2026", author: "Dr. Lena Hartwell", tag: "Real Estate", title: "Signing on behalf of a parent: when a notary can pause a property sale", img: "/halberg/news1.jpg" },
    { date: "27. November 2026", author: "Tobias Wren", tag: "Data Protection", title: "Beneficial ownership registers: why blanket privacy requests rarely succeed", img: "/halberg/news2.jpg" },
    { date: "26. November 2026", author: "Daniel Varga", tag: "Firm News", title: "Shortlisted: Halberg Lowe named among six firms for a regional award", img: "/halberg/news3.jpg" },
  ],
};

export const AWARDS = {
  title: "A new standard",
  body: "Trust the voice of our clients. They tell you most clearly how we make complexity simple.",
  link: "Meet your team",
  // fictional award marks, drawn as SVG
  logos: [
    { top: "Leading firm", mid: "Counsel 500", year: "2026", dark: true },
    { top: "Future", mid: "Employer", year: "2026" },
    { top: "Top", mid: "Workplace", year: "2025", grey: true },
    { top: "Ranked", mid: "Advisory Index", year: "2026" },
  ],
};

export const PRINCIPLES = {
  lead: "Clarity that works.",
  items: [
    "See how we change legal advice for your success.",
    "Clarity as a principle",
    "Empathy as added value",
    "High standards, low egos",
    "Agility over armies",
  ],
};

export const JOIN = {
  title: "Clarity meets excellence: join our team.",
  body: "HL. Our promise in two letters: Halberg Lowe, straight to the point.",
};

export const MEDIA = {
  body: "Help us change the way legal advice is given, so it becomes simpler and faster for our clients to put into practice. Help us set a new standard in our field, one that can change a great deal.",
  link: "Learn more",
};

export const FOOTER = {
  cols: [
    { h: "Firm", items: ["People", "Notaries", "About", "Careers", "News", "Contact"] },
    { h: "Information", items: ["Privacy", "Imprint", "Cookie settings", "Whistleblowing"] },
    { h: "Social media", items: ["LinkedIn", "Instagram", "Facebook"] },
  ],
  note: "Design replica of kuemmerlein.de for study. Halberg Lowe is fictional; all names, prices and copy are sample content.",
};

export const COOKIE = {
  text: "This site uses tracking technologies to provide its services, improve them continuously and show content that fits your interests. You can withdraw your consent at any time with effect for the future. More details are in our privacy notice.",
  accept: "Accept",
  decline: "Decline",
  more: "More",
};
