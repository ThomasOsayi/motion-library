// Lanterna: a fictional live show and entertainment producer. All copy is original sample text.
export const U = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=78`;

export const NAV = [
  { label: "Discover Lanterna", href: "#about" },
  { label: "Shows & Experiences by Lanterna", href: "#shows" },
  { label: "News", href: "#news" },
];

export const CONTACT_MENU = [
  "Work with us",
  "Bookings & press",
  "Join the newsletter",
  "Careers",
];

export const HERO = {
  before: "Gather ",
  inner: "a",
  after: "round",
  img: "1508807526345-15e9b5f4eaff", // ensemble on a dark stage
};

export const SHOWS = [
  { title: "Saltwind", sub: "An open air harbour spectacle", img: "1518834107812-67b0b7c58434" },
  { title: "Ember Hall", sub: "A revue of fire, rope and song", img: "1522158637959-30385a09e0da" },
  { title: "Paper Moon Parade", sub: "A lantern procession for whole towns", img: "1563841930606-67e2bce48b78" },
];

export const ABOUT = {
  title: "We are Lanterna",
  body: [
    "Lanterna is a live show company started in 2004 by a circle of set builders, acrobats and composers.",
    "Lanterna writes, builds and tours live shows and visitor experiences for theatres, festivals and cities.",
    "Lanterna keeps testing what happens when circus, music and light share one stage, and how far a crowd will follow.",
  ],
  cta: "Discover Lanterna",
};

export const FILM = {
  title: "LIGHT THE(M) UP +",
  channel: "Lanterna",
  poster: "1514525253161-7a46d19cd819",
  shots: [
    { id: "1514525253161-7a46d19cd819", lights: [[0.5, 0.35, 0.08]] as [number, number, number][] },
    { id: "1518834107812-67b0b7c58434", lights: [] },
    { id: "1533174072545-7a4b6ad7a6c3", lights: [[0.5, 0.55, 0.07]] as [number, number, number][] },
    { id: "1522158637959-30385a09e0da", lights: [[0.5, 0.2, 0.09]] as [number, number, number][] },
  ],
};

export const NEWS = {
  title: "News & Events",
  cta: "Read more news",
  items: [
    { title: "Paper Moon Parade lights up its twelfth city this spring", img: "1535525153412-5a42439a210d" },
    { title: "Lanterna opens a rehearsal hall for young circus artists", img: "1516307365426-bea591f05011" },
    { title: "Ember Hall extends its winter season by six weeks", img: "1503095396549-807759245b35" },
  ],
};

export const FOOTER = {
  contact: "Contact us",
  tagline: "LIGHT THEM UP",
  socials: ["Instagram", "LinkedIn", "YouTube", "Facebook", "TikTok"] as const,
  note: "© Lanterna (sample brand). Design replica for study; shows, news and copy are invented samples.",
};
