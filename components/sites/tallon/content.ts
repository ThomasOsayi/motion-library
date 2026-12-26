// Tallon is a fictional family kitchen and bathroom cabinetmaker. Every project, person, place, figure and contact
// detail below is a sample written for the Motion Library replica of armoiresmathurin.com.

export const NAV = [
  { label: "Projects", to: "projects" },
  { label: "About", to: "about" },
  { label: "Contact", to: "contact" },
  { label: "Start a project", to: "start" },
] as const;

export type HeroSlide = { id: string; title: string; text: string; card: string; bg: string; alt: string };

export const HERO: HeroSlide[] = [
  {
    id: "harbour",
    title: "Kitchen «Harbour»",
    text: "Discover this made-to-measure family kitchen by the water, where pale oak, honed stone and soft white lacquer make room for cooking, homework and long Sunday breakfasts.",
    card: "/tallon/card-harbour.jpg",
    bg: "/tallon/hero-harbour.jpg",
    alt: "Sample project: oak and white kitchen with a long island",
  },
  {
    id: "larch",
    title: "Kitchen «Larch»",
    text: "A renovation where opening one wall let the light in, and made space for a generous island, more storage and a coffee corner of its own.",
    card: "/tallon/card-larch.jpg",
    bg: "/tallon/hero-larch.jpg",
    alt: "Sample project: warm wood kitchen with tall windows",
  },
  {
    id: "fernmoor",
    title: "Bathroom «Fernmoor»",
    text: "Proof that a bathroom can be calm and practical at once: a floating walnut vanity, hidden storage and stone that is kind underfoot.",
    card: "/tallon/card-fernmoor.jpg",
    bg: "/tallon/hero-fernmoor.jpg",
    alt: "Sample project: bathroom with a wooden double vanity and a freestanding tub",
  },
];

export const STORY = {
  tag: ["A family story,", "from one generation to the next"],
  img: "/tallon/about-workshop.jpg",
  title:
    "Our family business puts people at the heart of every project, designing made-to-measure kitchens and bathrooms with care, craft and a touch of character.",
  cta: "About",
};

export type Feature = { id: string; title: string; main: string; second: string; alt: string };

export const LATEST = {
  title: ["Our latest", "projects"],
  all: "See all projects",
  items: [
    { id: "slate", title: "Kitchen «Slate»", main: "/tallon/feat-slate.jpg", second: "/tallon/feat-slate-b.jpg", alt: "Sample project: black and oak kitchen with a fluted island" },
    { id: "linden", title: "Kitchen «Linden»", main: "/tallon/feat-linden.jpg", second: "/tallon/feat-linden-b.jpg", alt: "Sample project: taupe kitchen with a stone backsplash" },
    { id: "moss", title: "Bathroom «Moss»", main: "/tallon/feat-moss.jpg", second: "/tallon/feat-moss-b.jpg", alt: "Sample project: bathroom with a deep green lacquered vanity" },
  ] as Feature[],
};

export const PROCESS = {
  left: "From the first sketch to the last hinge, we turn your ideas into rooms that are personal, practical and built to measure.",
  right: ["Our strength:", "staying with you from start to finish"],
  steps: [
    { n: "01", title: "First meeting", img: "/tallon/step-1.jpg", text: "On our first visit we take the time to understand how you live, take the first measurements and talk it through with you, so the project starts from your habits rather than a catalogue." },
    { n: "02", title: "Concept presentation", img: "/tallon/step-2.jpg", text: "In the showroom we walk you through the 3D plans, help you choose woods, lacquers, stones and handles, and hand you a detailed quote for the whole project." },
    { n: "03", title: "Signing the agreement", img: "/tallon/step-3.jpg", text: "Once the plans and materials are approved, you sign the agreement that makes the project official. The drawings then go to our technical designers." },
    { n: "04", title: "Technical planning", img: "/tallon/step-4.jpg", text: "We send you the technical drawings by email for approval, then plan the final measurements and the installation date together." },
    { n: "05", title: "Final measurements", img: "/tallon/step-5.jpg", text: "When you are ready to go ahead, we come back to the house for a second, precise round of measurements, so fabrication can begin." },
    { n: "06", title: "Fabrication", img: "/tallon/step-6.jpg", text: "Your cabinets are made in our own workshop once the plans are signed off. Depending on materials and complexity it usually takes a few weeks, and every piece is checked before it leaves." },
    { n: "07", title: "Delivery and installation", img: "/tallon/step-7.jpg", text: "Cabinets usually arrive the day before installation. Fitting takes one or several days, depending on the size and the layout of the room." },
    { n: "08", title: "Enjoy", img: "/tallon/step-8.jpg", text: "The room is finally yours. Time to cook, gather and make memories in a space built to measure and made to last." },
  ],
};

export const APPROACH = {
  title: "A people-first approach, a design that feels like you.",
  cta: "About",
  text: "At Tallon we build made-to-measure rooms with care and attention. Every detail is drawn around your needs, because the people we work for come first and their satisfaction is our job.",
  img: "/tallon/approach.jpg",
};

export const FOOT = {
  menu: ["Projects", "About", "FAQ", "Journal", "Contact", "Start a project"],
  branches: ["Harbourside", "Northfield", "Old Mill", "Lakeview", "Westbrook"],
  details: ["(Head office)", "", "12 Sample Lane", "Harbourside, ON A0A 0A0", "1-800-000-0000", "", "Licence no. 0000-0000-00 (sample)"],
  cta: ["Ready to start", "your project?"],
  ctaBtn: "Start a project",
  note:
    "© 2026 Tallon kitchens and bathrooms. Design replica of armoiresmathurin.com for the Motion Library. Tallon is fictional; all projects, people, figures, partner marks and contact details are samples.",
};

export const CERTS = [
  { id: "guild", name: "Cabinetmakers Guild (sample mark)" },
  { id: "chamber", name: "Harbourside Chamber of Commerce (sample mark)" },
  { id: "made", name: "Made Local (sample mark)" },
  { id: "network", name: "Northfield Business Network (sample mark)" },
  { id: "photo", name: "Studio photo credit (sample mark)" },
];

/* The project page (?project=harbour) */
export const PROJECT = {
  id: "harbour",
  title: "Kitchen «Harbour»",
  tags: ["Modern and contemporary", "Kitchens"],
  facts: [["Project no.", "10 482 (sample)"], ["Designer", "Ines (sample)"], ["Completed", "2026"]],
  designer: {
    name: "Ines (sample)",
    role: "Kitchen designer",
    tag: "Harbourside",
    img: "/tallon/designer.jpg",
    text: "A sample designer profile. Ines listens first and draws second: she likes unexpected ideas, honest materials and rooms that look like the people who live in them. With her, you do not just follow a plan, you make something real together.",
  },
  hero: "/tallon/wide-harbour.jpg",
  lead:
    "The owners wanted a kitchen unlike the ones they kept seeing: bold, yet calm enough to age well. Pale oak came first, then a soft white lacquer to keep the room bright through long winters. The island became the meeting point of the house, with a deep worktop, three seats and a sink facing the water. Full-height cabinets hide the fridge, the pantry and the clutter, so the room stays open, practical and entirely their own.",
  desc: ["The quiet charm of a kitchen that dares to be different.", "Drawn for everyday life by the harbour."],
  duos: [
    [
      { img: "/tallon/proj-1.jpg", cap: "The parallel layout makes the most of every inch while keeping the way through clear." },
      { img: "/tallon/proj-2.jpg", cap: "A dark island anchors the pale cabinets." },
    ],
    [
      { img: "/tallon/proj-3.jpg", cap: "Full-height cabinets frame the cooker and multiply the storage." },
      { img: "/tallon/proj-4.jpg", cap: "Clean lines and a textured backsplash let the materials speak." },
    ],
    [
      { img: "/tallon/proj-5.jpg", cap: "A soft palette that warms the whole room." },
      { img: "/tallon/proj-6.jpg", cap: "Three seats at the island to cook, talk or simply linger." },
    ],
  ],
  materials: [
    { img: "/tallon/mat-oak.jpg", name: "Solid oak fronts", ref: "Natural oil finish, sample ref. OK-210" },
    { img: "/tallon/mat-lacquer.jpg", name: "Lacquered fronts", ref: "Soft white satin, sample ref. LQ-04" },
    { img: "/tallon/mat-quartz.jpg", name: "Quartz worktop, 3 cm", ref: "Honed pale veined, sample ref. QZ-77" },
    { img: "/tallon/mat-ash.jpg", name: "Ash interior shelves", ref: "Sanded and sealed, sample ref. AS-12" },
  ],
  others: [
    { id: "slate", title: "Kitchen «Slate»", img: "/tallon/feat-slate.jpg" },
    { id: "linden", title: "Kitchen «Linden»", img: "/tallon/feat-linden-b.jpg" },
    { id: "moss", title: "Bathroom «Moss»", img: "/tallon/feat-moss.jpg" },
    { id: "fernmoor", title: "Bathroom «Fernmoor»", img: "/tallon/card-fernmoor.jpg" },
  ],
  marquee: "Start a project",
};

/* bathroom pages reuse the sample layout with their own copy */
export const PROJECT_BATH = {
  tags: ["Warm minimalism", "Bathrooms"],
  lead:
    "The brief was simple: a bathroom that feels calm first thing in the morning and stays tidy without effort. A floating walnut vanity keeps the floor clear and the room light, deep drawers swallow towels and bottles, and a stone top wraps around two basins so mornings run side by side. Warm lighting, soft stone underfoot and no visible clutter: a small room that feels generous.",
  desc: ["Calm, warm and easy to keep that way.", "Drawn for slow mornings."],
};
