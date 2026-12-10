// Ostrander Museum: a fictional museum of fine arts in Veldmere, a made-up old town on a canal.
// Every name, address, opening time, activity and notice below is sample copy written for this design replica.
// The paintings are real public domain works from The Metropolitan Museum of Art (Open Access, CC0);
// showing them here does not mean the fictional museum owns them.

export const P = (f: string) => `/ostrander/${f}.jpg`;

export const NOTICE =
  "Because of high interest in the Winter Portraits exhibition, please book your tickets online before you visit.";

export const NAV = [
  { label: "Visit", href: "#visit" },
  { label: "See & Do", href: "#families" },
  { label: "Collection", href: "#highlights" },
  { label: "About us", href: "#about" },
];

export const DIRECT = {
  title: "Directly to",
  links: ["Families & children", "Groups & tours", "Projects & research", "Venue hire", "Education"],
  accent: "Support us",
};

export const INFO = {
  name: "Ostrander Museum",
  address: "Lange Gasthuisstraat 14, Veldmere",
  days: "Open Tuesday to Sunday",
  hours: "11 am to 5 pm",
  menuHours: ["Open Tuesday to Sunday", "from 11 am till 5 pm"],
};

export const HERO = {
  img: "hero",
  alt: "Harvesters resting in a golden wheat field, a painting by Pieter Bruegel the Elder, 1565",
};

export const INTRO = {
  title: "Welcome to the Ostrander Museum",
  img: "intro",
  alt: "A merry company on a terrace, a painting by Jan Steen, about 1670",
  body: [
    "The Ostrander Museum is the museum of fine arts of Veldmere. It began in 1862 with the bequest of Cornelia Ostrander, a cloth merchant who collected portraits, and it has grown into a house of old masters, quiet interiors and bright modern work, shown side by side in a former almshouse on the canal.",
    "Come for the portraits, stay for the courtyard garden, and find something new in every room of the old town's favourite building.",
  ],
  cta: "Plan your visit",
};

// Real works, real makers, real dates (The Met, Open Access). Captions follow the reference card: maker, life dates, title.
export const HIGHLIGHTS = [
  { img: "h1", name: "Johannes Vermeer", years: "(1632 - 1675)", title: "Study of a Young Woman" },
  { img: "h2", name: "Rembrandt van Rijn", years: "(1606 - 1669)", title: "Self-Portrait, 1660" },
  { img: "h3", name: "Diego Velázquez", years: "(1599 - 1660)", title: "Juan de Pareja" },
  { img: "h4", name: "Gustav Klimt", years: "(1862 - 1918)", title: "Mäda Primavesi" },
  { img: "h5", name: "Adélaïde Labille-Guiard", years: "(1749 - 1803)", title: "Self-Portrait with Two Pupils" },
  { img: "h6", name: "Vincent van Gogh", years: "(1853 - 1890)", title: "Self-Portrait with a Straw Hat" },
  { img: "h7", name: "Paul Cézanne", years: "(1839 - 1906)", title: "Madame Cézanne in a Red Dress" },
  { img: "h8", name: "Petrus Christus", years: "(active 1444 - 1475/76)", title: "Portrait of a Carthusian" },
];

export const FAMILIES = [
  { img: "f1", tag: "Activity", when: "Always on", title: "The great look and listen trail", pos: "50% 40%" },
  { img: "f2", tag: "Activity", when: "Always on", title: "Bubble hunt in the galleries", pos: "50% 35%" },
  { img: "f3", tag: "Activity", when: "Always on", title: "Paint your own family portrait", pos: "50% 25%" },
  { img: "f4", tag: "Activity", when: "Weekends", title: "Dress up like a guild master", pos: "40% 30%" },
  { img: "f5", tag: "Activity", when: "Always on", title: "Spot the animals in the paintings", pos: "50% 45%" },
  { img: "f6", tag: "Activity", when: "On request", title: "Celebrate your birthday at the museum", pos: "50% 40%" },
];

export const BANNERS = [
  {
    id: "about",
    img: "banner1",
    pos: "50% 30%",
    label: "Who started the collection in 1862?",
    title: "About the Ostrander bequest",
    cta: "Learn more",
    alt: "Aristotle with a Bust of Homer, a painting by Rembrandt, 1653",
  },
  {
    id: "building",
    img: "banner2",
    pos: "50% 55%",
    label: "Veldmere's museum of fine arts",
    title: "About the Ostrander Museum",
    cta: "Read more",
    alt: "A brick palace and its formal garden, a painting by Jan van der Heyden, about 1670",
  },
];

export const FOOT_NAV = { accent: "Support us", links: ["News", "Press", "Work with us", "Contact"] };
export const LEGAL = ["Terms and conditions", "Privacy statement", "Credits"];

export const FOOTNOTE =
  "Design replica of franshalsmuseum.nl. Sample content, fictional museum. Paintings: The Metropolitan Museum of Art, Open Access (public domain).";
