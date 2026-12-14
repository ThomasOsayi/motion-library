/* Cuspwell: a fictional AI-assisted dental lab. All copy, names, figures and prices are samples written for this replica. */

export const TOPBAR = { hiring: "Now hiring", careers: "Careers", login: "Log in", region: "English (US)" };

export type NavLink = { label: string; menu?: { title: string; links: string[]; featured?: { kicker?: string; title: string; img: string } ; foot?: string; cols?: { title: string; links: string[] }[] } };

export const NAV: NavLink[] = [
  {
    label: "Lab Services",
    menu: {
      title: "Full service lab",
      links: ["See every restoration", "Crowns and bridges", "Implant work", "Partial dentures", "Full dentures", "Clear aligners", "Night guards", "Sleep appliances"],
      featured: { title: "Sample catalog with turnaround days", img: "/cuspwell/featured.jpg" },
      foot: "Talk to our clinical desk",
    },
  },
  {
    label: "Solutions",
    menu: {
      title: "Tools and support",
      links: [],
      cols: [
        { title: "Tools and support", links: ["Lumen scanner and cart", "Chairside app", "Clinical desk", "One connected workflow"] },
        { title: "Practice size", links: ["Single practice", "Group practice", "Multi-site groups"] },
      ],
    },
  },
  { label: "Pricing" },
  {
    label: "Learning",
    menu: {
      title: "Learning library",
      links: ["Browse everything", "Articles", "Guides", "Webinars", "Events", "Practice notes", "Newsroom"],
      featured: { kicker: "Webinar", title: "Shade matching for anterior work", img: "/cuspwell/design.jpg" },
    },
  },
  {
    label: "Case Studies",
    menu: { title: "Case studies", links: ["Clinical case studies", "Growth case studies"] },
  },
];

export const SALES = "Sales: (555) 014-2290";
export const CTA = { sample: "Get free sample", pricing: "Get pricing", started: "Get started", email: "Email address" };

export const HERO = {
  title: ["The dental lab", "that reads", "every scan"],
  watch: "Watch now",
  time: "0:42",
};

export const STATEMENT = {
  title: "Lab work without the guesswork",
  sub: "One lab that scans, designs and mills under one roof, with software checking every margin.",
};

export const RAIL = [
  { title: "A scanner on loan, at no cost", img: "/cuspwell/card-scan.jpg", art: "photo" },
  { title: "Milled and finished in our own lab", img: "/cuspwell/card-model.jpg", art: "photo" },
  { title: "Contour, our AI design engine", art: "mesh" },
  { title: "AI checks on every margin", art: "scan" },
] as const;

export const CRAFT = {
  title: "A small marvel in every case",
  sub: "From a single crown to a full arch of removables",
  cta: "See the work",
  tabs: ["Fixed", "Removables"],
};

export const STATS_HEAD = {
  title: "The new chairside normal",
  sub: "Sample figures from practices that moved their lab work to Cuspwell.",
};

export const STATS = [
  { value: 27, suf: "%", label: "More treatment plans accepted", icon: "bars" },
  { value: 3, pre: "", suf: " in 4", label: "Dentists adjust less at the chair", icon: "people" },
  { value: 36, pre: "$", suf: "k", label: "Less spent on equipment per site", icon: "curve" },
  { value: 2, suf: "", label: "Visits for a full denture", icon: "cal" },
  { value: 97, suf: "%", label: "Seat right the first time", icon: "check" },
  { value: 4, suf: "+", unit: "Visits", label: "Saved monthly with AI scan review", icon: "list" },
];

export const COLLAB = {
  title: "Talk to your technician while the patient is still in the chair",
  sub: "Message the bench, hop on a video call, and have scans checked before you seat.",
  slides: [
    { label: "Chairside help", img: "/cuspwell/chair.jpg", tag: "Chat" },
    { label: "Design review", img: "/cuspwell/design.jpg", tag: "Review" },
    { label: "Live scan check", img: "/cuspwell/chat.jpg", tag: "Call" },
  ],
  people: [
    { name: "Sample technician", img: "/cuspwell/tech-face.jpg" },
    { name: "Sample dentist", img: "/cuspwell/pr-2.jpg" },
  ],
};

export const VISION = { title: "Cuspwell Lumen", sub: "A light, quick intraoral scanner that ships with your account." };

export const PRACTICE_HEAD = {
  title: "Made for one chair. Ready for a hundred.",
  sub: "From a first practice to a group of sites, Cuspwell keeps lab work calm and consistent.",
};
export const PRACTICES = [
  { title: "Single practices", text: "Fewer remakes, quicker seats and more time with patients.", img: "/cuspwell/pr-1.jpg" },
  { title: "Group practices", text: "The same standards in every room, with shared digital records.", img: "/cuspwell/pr-2.jpg" },
  { title: "Multi-site groups", text: "Predictable margins and one lab partner across every location.", img: "/cuspwell/pr-3.jpg" },
];

export const TOUR_HEAD = { title: "Walk through the lab", note: "Sample tour stops, not customer reviews" };
export const TOUR = [
  { name: "Scan intake", place: "Stop 1 of 6", img: "/cuspwell/tour-1.jpg" },
  { name: "Design bench", place: "Stop 2 of 6", img: "/cuspwell/tour-2.jpg" },
  { name: "Margin check", place: "Stop 3 of 6", img: "/cuspwell/tour-3.jpg" },
  { name: "Model room", place: "Stop 4 of 6", img: "/cuspwell/tour-4.jpg" },
  { name: "Finishing", place: "Stop 5 of 6", img: "/cuspwell/tour-5.jpg" },
  { name: "Final inspection", place: "Stop 6 of 6", img: "/cuspwell/tour-6.jpg" },
];

export const FAQ_HEAD = { title: "Questions, answered", more: "Still curious? Our team will walk you through it.", cta: "Get in touch" };
export const FAQ = [
  { q: "What is Cuspwell?", a: ["Cuspwell is a sample digital dental lab: practices scan, send and track cases in one place, and our technicians design and mill in our own building.", "This page is a design replica, so every answer here is sample copy."] },
  { q: "Why go digital with lab work?", a: ["Digital scans skip the impression tray, arrive at the lab in minutes and can be checked by software before a technician starts.", "That usually means fewer remakes and shorter waits."] },
  { q: "How does the AI design step work?", a: ["Contour drafts each restoration from the scan, a technician refines it, and a second check compares margins and contacts before milling."] },
  { q: "Which restorations can I order?", a: ["Crowns, bridges, implant work, partial and full dentures, aligners, night guards and sleep appliances, all from the same account."] },
  { q: "What does a case cost?", a: ["Sample prices start at $99 per crown unit with no scanner fee. Real pricing would depend on volume and material."] },
  { q: "How fast are turnarounds?", a: ["A sample single crown ships in five working days; dentures run on a two-visit plan."] },
];

export const BAND = { title: "A calmer way to do lab work.", sub: "Join the practices that let their lab read the scan before they even ask." };

export const FOOTER = {
  notes: [
    "Product availability and turnaround days are samples.",
    "The scanner offer, prices and figures on this page belong to a fictional brand. Cuspwell is not a real company and no offer is made here.",
  ],
  cols: [
    { title: "Cuspwell", links: ["Home", "Pricing", "Get in touch", "Careers", "Privacy", "Terms"] },
    { title: "Products and tools", links: ["Lumen scanner", "Chairside app", "Lab services", "Crowns and bridges", "Dentures", "Aligners", "Sleep appliances"] },
    { title: "Practices", links: ["Single practice", "Group practice", "Multi-site groups", "Refer a practice", "Log in"] },
    { title: "Resources", links: ["Learning library", "Articles", "Webinars", "Guides", "Sample catalog"] },
  ],
  copy: "© 2026 Cuspwell (fictional)",
  footnote: "Design replica for the Motion Library. Fictional brand; prices, figures and copy are samples.",
};
