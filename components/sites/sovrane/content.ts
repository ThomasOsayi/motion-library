// Every person, project, venue, figure and contact detail here is an invented sample for a fictional event house.
export const P = "/sovrane";

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
];

export const HERO = {
  title: ["Evenings", "worth keeping"],
  cta: "Plan your event",
  // positions follow the reference's scatter at three breakpoints: [top|bottom, left|right, width%, ratio(h/w %)]
  photos: [
    { src: `${P}/hero-1.jpg`, alt: "Sample photo: raised wine glasses at a dinner", cls: "p1" },
    { src: `${P}/hero-2.jpg`, alt: "Sample photo: a plated dinner course", cls: "p2" },
    { src: `${P}/hero-3.jpg`, alt: "Sample photo: a brass band playing under warm light", cls: "p3" },
    { src: `${P}/hero-4.jpg`, alt: "Sample photo: aged cheese on a board", cls: "p4" },
    { src: `${P}/hero-5.jpg`, alt: "Sample photo: a long table dressed with flowers", cls: "p5" },
  ],
};

export const ABOUT = {
  statement:
    "An event is more than logistics done well. It is a scene composed with care, where every detail is placed so the feeling outlasts the night.",
  more: "Learn more",
  portrait: { src: `${P}/founder.jpg`, alt: "Sample founder portrait (stock photo, not a real person at a real company)" },
  name: "Elise Varenne",
  tag: "Sample founder",
  bio: [
    "Sovrane Events began with one conviction: that a gathering can be designed as carefully as a room or a menu, and that the people inside it should feel it without ever seeing the effort.",
    "Elise spent a decade between conference stages, touring productions and private dinners before founding the house, and still walks every venue twice before she draws a single plan.",
    "The name comes from the old word for sovereign. The idea is simpler: each guest should leave feeling the evening was made for them, and carry a little of it home.",
  ],
  years: ["Over", "ten years", "of craft"],
  wide: { src: `${P}/founder-wide.jpg`, alt: "Sample photo: a banquet hall set for a gala" },
};

export const SERVICES = {
  tag: "Our services",
  items: [
    { title: "Corporate events", text: "Galas, conferences, product launches and recognition nights. We build events that lift a brand, rally a team and leave partners talking on the way home." },
    { title: "Galas and benefit nights", text: "Our team runs operations, suppliers and logistics end to end, so the evening runs without a seam from the first guest to the last cab." },
    { title: "Private events", text: "Milestone birthdays, intimate celebrations and receptions made to measure, shaped around the people you most want in the room." },
    { title: "Design and production", text: "From art direction to the full run of logistics, every detail is composed for flow, elegance and an ease nobody notices." },
  ],
};

export const WORK = {
  title: ["Private", "evening"],
  thumb: `${P}/work-thumb.jpg`,
  label: "Sample project",
  text: "A private evening for close family and friends: a long garden table, a slow menu, music after dark and small touches chosen so the night felt unhurried from start to finish.",
  year: "2026",
  kind: "Private",
  scroll: "Scroll the images",
  strip: Array.from({ length: 12 }, (_, i) => ({ s: `${P}/strip-${String(i + 1).padStart(2, "0")}-s.jpg`, l: `${P}/strip-${String(i + 1).padStart(2, "0")}.jpg` })),
};

export const VENUE = {
  title: ["The Corbel", "Vaults"],
  body: [
    "Set below the old market square, the Corbel Vaults pair two hundred years of stone with a modern way of hosting. Low arches, warm brick and candlelight make a room that feels private the moment the doors close.",
    "Corporate dinners, benefit nights, launches, concerts, talks or private celebrations: each one finds a setting worthy of it here. As the sample house that runs every event in the Vaults, we shape the evening around your plans, from the first sketch to the last song.",
  ],
  facts: ["Seats 100 guests (sample figure)", "Beneath the old market square"],
  cta: "Book the room",
  img: { src: `${P}/venue.jpg`, alt: "Sample photo: a vaulted stone hall standing in for the fictional Corbel Vaults" },
  note: "Sample venue",
};

export const PARTNERS = { tag: "Collaborators", note: "Sample marks, not real partners", names: ["Halden", "Oriel & Co", "Marlow Hall", "Fenwick", "Lumen Audio", "Corbel"] };

export const CTA = { title: "Ready for an evening worth keeping?", cta: "Plan your event" };

export const FOOTER = {
  about: "Sovrane Events designs and produces corporate, institutional and private events of the highest standard.",
  cta: "Plan your event",
  social: ["Instagram", "Facebook", "LinkedIn"],
  copy: "2026 © Sovrane Events",
  privacy: "Privacy policy",
  note: "Design replica of monarque-evenements.com for the Motion Library. Sovrane Events is fictional; all projects, people, venues, figures and contact details are samples.",
};

export const FORM = {
  title: "Plan your event",
  fields: [
    { label: "First name", name: "first", ph: "First name" },
    { label: "Last name", name: "last", ph: "Last name" },
    { label: "Email", name: "email", ph: "name@example.com", type: "email" },
    { label: "Phone", name: "phone", ph: "(***) *** ****" },
    { label: "Company", name: "company", ph: "Your company name", wide: true },
  ],
  types: ["Corporate", "Private", "Benefit", "Other"],
  vault: "Would you like to hold your event in the Corbel Vaults?",
  vaultTip: "Host your evening in a two hundred year old stone cellar below the old market square: low arches, warm brick and room for a hundred guests (sample venue).",
  submit: "Send",
  sent: "Sample form: nothing was sent. Sovrane Events is fictional.",
};
