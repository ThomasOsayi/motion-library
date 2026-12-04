// All copy for the Arden replica. Arden Film Foundation, every film title, director, producer,
// festival, grant and number below is invented sample content.

export const img = (n: string) => `/arden/${n}`;

export const BRAND = {
  name: "Arden",
  sub: "Film Foundation",
  year: "2026",
  note: "Design replica of siena.film for study. Arden Film Foundation is fictional; all names, prices and copy are sample content.",
};

export type Note = { label: string; text: string };
export type Film = {
  id: string;
  title: string;
  lines: string[]; // how the big title breaks
  category: string;
  year: string;
  minutes: number;
  director: string;
  producers: string;
  awardYear: string;
  award: string;
  wreath: [string, string, string]; // three tiny lines inside the laurel
  logline: string;
  notes: [Note, Note, Note];
  photo: string;
  focus?: [number, number];
  synopsis: string;
  crew: { role: string; name: string }[];
};

export const FILMS: Film[] = [
  {
    id: "night-counter",
    title: "Night Counter",
    lines: ["Night", "Counter"],
    category: "Feature Film",
    year: "2025",
    minutes: 104,
    director: "Ines Malvar",
    producers: "Teo Brandt",
    awardYear: "2025",
    award: "Arden Feature Grant",
    wreath: ["Arden", "Feature Fund", "2025"],
    logline: "A diner that never closes",
    notes: [
      { label: "Programme", text: "Feature development, two years" },
      { label: "Shot over", text: "Thirty one nights in one diner" },
      { label: "Premiere", text: "Opening night, Arden Season" },
    ],
    photo: "f1.jpg",
    synopsis: "A night cook keeps a roadside diner open through one long winter, and the regulars who drift in after midnight slowly become the only family she has left.",
    crew: [{ role: "Director", name: "Ines Malvar" }, { role: "Director of photography", name: "Oskar Lind" }],
  },
  {
    id: "the-quiet-room",
    title: "The Quiet Room",
    lines: ["The Quiet", "Room"],
    category: "Documentary",
    year: "2024",
    minutes: 81,
    director: "Hollis Varga",
    producers: "Mara Okonjo",
    awardYear: "2024",
    award: "Best First Documentary",
    wreath: ["Official", "Arden Doc Lab", "2024"],
    logline: "Portrait of a retired projectionist",
    notes: [
      { label: "Doc Lab", text: "Mentored edit, six months" },
      { label: "Archive", text: "Forty hours of home film restored" },
      { label: "Screened at", text: "Arden Season, main hall" },
    ],
    photo: "f2.jpg",
    synopsis: "A retired projectionist rebuilds the booth of his shuttered cinema inside his apartment, one salvaged part at a time, and screens the reels nobody else remembers.",
    crew: [{ role: "Director", name: "Hollis Varga" }, { role: "Editor", name: "June Aaltonen" }],
  },
  {
    id: "steam",
    title: "Steam",
    lines: ["Steam"],
    category: "Short Film",
    year: "2025",
    minutes: 22,
    director: "Rafe Dunmore",
    producers: "Ada Kerrigan",
    awardYear: "2025",
    award: "Short Film Commission",
    wreath: ["Arden", "Shorts Fund", "2025"],
    logline: "One crossing, one minute, one city",
    notes: [
      { label: "Commission", text: "Made for the Arden Shorts strand" },
      { label: "Format", text: "Single take on sixteen millimetre" },
      { label: "Screened at", text: "Arden Shorts, late programme" },
    ],
    photo: "f3.jpg",
    synopsis: "Two strangers meet in the steam of a street vent at four in the morning. The whole film runs in the time it takes the lights to change twice.",
    crew: [{ role: "Director", name: "Rafe Dunmore" }, { role: "Sound", name: "Pia Okafor" }],
  },
  {
    id: "low-road",
    title: "Low Road",
    lines: ["Low", "Road"],
    category: "Feature Film",
    year: "2026",
    minutes: 118,
    director: "Celeste Arno",
    producers: "Wim Haddad",
    awardYear: "2026",
    award: "Production Grant",
    wreath: ["Arden", "Production Fund", "2026"],
    logline: "A slow chase through the pines",
    notes: [
      { label: "In production", text: "Principal photography this spring" },
      { label: "Locations", text: "Nine forest roads, one car" },
      { label: "Release", text: "Planned for Arden Season 2026" },
    ],
    photo: "f4.jpg",
    synopsis: "A courier with a sealed parcel and no instructions drives the forest roads at night, followed at a distance by headlights that never come any closer.",
    crew: [{ role: "Director", name: "Celeste Arno" }, { role: "Composer", name: "Lev Sandor" }],
  },
  {
    id: "late-light",
    title: "Late Light",
    lines: ["Late", "Light"],
    category: "Documentary",
    year: "2024",
    minutes: 74,
    director: "Noor Ellison",
    producers: "Bram Ostrova",
    awardYear: "2024",
    award: "Arden Archive Award",
    wreath: ["Selection", "Arden Archive", "2024"],
    logline: "The last tenants of an old school",
    notes: [
      { label: "Archive Award", text: "Restoration of school records" },
      { label: "Filmed over", text: "One year of afternoons" },
      { label: "Screened at", text: "Arden Season, morning strand" },
    ],
    photo: "f5.jpg",
    synopsis: "When a village school closes, its caretaker stays on to film the light moving through the empty classrooms, and the former pupils who come back to say goodbye.",
    crew: [{ role: "Director", name: "Noor Ellison" }, { role: "Camera", name: "Tilde Moreau" }],
  },
  {
    id: "white-pines",
    title: "White Pines",
    lines: ["White", "Pines"],
    category: "Feature Film",
    year: "2023",
    minutes: 97,
    director: "Anselm Rook",
    producers: "Mara Okonjo",
    awardYear: "2023",
    award: "Best Debut Feature",
    wreath: ["Winner", "Arden Season", "2023"],
    logline: "A fire watch, a fog, a radio",
    notes: [
      { label: "First feature", text: "Developed in the Arden Lab" },
      { label: "Cast", text: "Two actors, one tower" },
      { label: "Screened at", text: "Arden Season, closing night" },
    ],
    photo: "f6.jpg",
    synopsis: "A fire lookout loses radio contact during a week of fog and starts to hear a second voice on the dead channel, calm and patient and always one hour ahead.",
    crew: [{ role: "Director", name: "Anselm Rook" }, { role: "Production design", name: "Elsa Vik" }],
  },
  {
    id: "lamplighter",
    title: "Lamplighter",
    lines: ["Lamp", "Lighter"],
    category: "Short Film",
    year: "2024",
    minutes: 18,
    director: "Yusuf Ferreira",
    producers: "Ada Kerrigan",
    awardYear: "2024",
    award: "Young Filmmaker Prize",
    wreath: ["Prize", "Arden Young", "2024"],
    logline: "The man who walks the night shift",
    notes: [
      { label: "Young Prize", text: "Awarded to a first time director" },
      { label: "Crew", text: "Five people, one bicycle" },
      { label: "Screened at", text: "Arden Shorts, opening block" },
    ],
    photo: "f7.jpg",
    synopsis: "A street maintenance worker walks the same route every night, fixing lamps that no one notices are broken, until one block goes dark and stays dark.",
    crew: [{ role: "Director", name: "Yusuf Ferreira" }, { role: "Editor", name: "Rosa Ilic" }],
  },
  {
    id: "behind-the-glass",
    title: "Behind the Glass",
    lines: ["Behind", "the Glass"],
    category: "Documentary",
    year: "2026",
    minutes: 88,
    director: "Thea Lindqvist",
    producers: "Wim Haddad",
    awardYear: "2026",
    award: "Arden Craft Fellowship",
    wreath: ["Fellow", "Arden Craft", "2026"],
    logline: "A year with a camera crew",
    notes: [
      { label: "Fellowship", text: "Twelve months on working sets" },
      { label: "Subjects", text: "Grips, gaffers, focus pullers" },
      { label: "Release", text: "Arden Season 2026" },
    ],
    photo: "f8.jpg",
    synopsis: "A portrait of the people who stand just outside the frame: a year spent with a camera crew moving from set to set and never once appearing on screen.",
    crew: [{ role: "Director", name: "Thea Lindqvist" }, { role: "Sound", name: "Pia Okafor" }],
  },
  {
    id: "last-reel",
    title: "Last Reel",
    lines: ["Last", "Reel"],
    category: "Feature Film",
    year: "2026",
    minutes: 126,
    director: "Marguerite Osei",
    producers: "Teo Brandt",
    awardYear: "2026",
    award: "Arden Restoration Grant",
    wreath: ["Arden", "Restoration", "2026"],
    logline: "One print left in the world",
    notes: [
      { label: "Restoration", text: "A lost reel rebuilt frame by frame" },
      { label: "Score", text: "Performed live at each screening" },
      { label: "Premiere", text: "Arden Season 2026, main hall" },
    ],
    photo: "f9.jpg",
    synopsis: "An archivist discovers the only surviving print of a forgotten film and has nine days to restore it before the building that holds it is sold.",
    crew: [{ role: "Director", name: "Marguerite Osei" }, { role: "Composer", name: "Lev Sandor" }],
  },
];

export const MENU = {
  links: ["Work", "About", "Contact"],
  legal: ["Cookie", "Terms", "Privacy"],
};

export const TIPS = [
  "Scroll to move from film to film",
  "Hold and drag to travel through the reel",
  "Open the film list in the ticket to jump",
  "Use the right menu for the foundation",
  "Click Explore to open a film's notes",
];
