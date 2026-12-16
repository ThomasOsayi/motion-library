// Mesaline Television: an invented TV production company. Every name, show, person, partner, address and
// headline below is a sample written for this design replica; photos are from Unsplash.

export const nav = ["Work", "About", "Crew", "Casting", "Press"];
export const social = ["instagram", "vimeo", "linkedin"];

export const hero = {
  title: ["Ready for", "wide open TV?"],
  lead: "Mesaline is where wide open places meet wide awake stories.",
  text: "From the first pitch to the final mix, we make shows people stay up for.",
  stills: ["/mesaline/hero-1.jpg", "/mesaline/hero-2.jpg", "/mesaline/hero-3.jpg"],
};

export const clock = { place: ["Shot in", "the high desert"], zone: "MT" };

export const clients = {
  title: ["Big sky", "stories", "told true."],
  lead: "We go after the stories worth the drive and shoot them with patience, nerve and care.",
  text: "Every show starts with a person and a place. We stay long enough to get both right, so a series feels lived in, never staged. Good television travels further than any of us.",
  cta: "See the slate",
  // Fictional networks and streamers (sample marks drawn in type, not real logos).
  logos: [
    { name: "Canyon One", style: "slab" },
    { name: "TRAILHEAD+", style: "wide" },
    { name: "kdsr", style: "round", sub: "seven" },
    { name: "North Fork", style: "serif" },
    { name: "BASIN", style: "box" },
    { name: "Juniper", style: "script" },
    { name: "SALTFLAT", style: "wide", sub: "studios" },
    { name: "Open Range", style: "slab" },
    { name: "ridge", style: "round", sub: "tv" },
    { name: "DUSKLINE", style: "box" },
    { name: "Arroyo", style: "serif", sub: "media group" },
    { name: "MESQUITE", style: "wide" },
  ],
};

export const about = {
  title: ["made in the", "high desert"],
  lead: "Built on red rock and long horizons, we make shows that hold their shape for years.",
  text: "The desert is not our backdrop, it is our method. Big light, hard distances and quiet towns teach us to plan well and listen longer. Mesaline could only come from here, from country as wide as the stories we chase.",
  cta: "About Mesaline",
  layers: ["/mesaline/canyon-0.jpg", "/mesaline/canyon-1.webp", "/mesaline/canyon-2.webp", "/mesaline/canyon-3.webp"],
};

export const team = {
  title: ["Good", "shows", "need", "good", "crews"],
  cta: "Meet the crew",
  people: [
    { name: "Cal Ortega", role: "President", img: "/mesaline/team-1.jpg" },
    { name: "Juniper Hale", role: "SVP, Development", img: "/mesaline/team-2.jpg" },
    { name: "Wes Albright", role: "CFO", img: "/mesaline/team-3.jpg" },
    { name: "Noor Castellan", role: "VP, Production", img: "/mesaline/team-4.jpg" },
    { name: "Dev Marchetti", role: "Post Production Lead", img: "/mesaline/team-5.jpg" },
    { name: "Rosa Tamsin", role: "Co-founder", img: "/mesaline/team-6.jpg" },
  ],
};

export const stories = {
  title: ["big sky.", "big talk."],
  lead: "The latest from Mesaline",
  text: "News, festival notes and stories from the set worth passing on.",
  cta: "All press",
  cards: [
    { title: "Salt Flat Kitchen lands a prime time slot", date: "07.10.2026", img: "/mesaline/press-1.jpg" },
    { title: "A full house for the Night Market premiere", date: "02.09.2026", img: "/mesaline/press-2.jpg" },
    { title: "Red Rock Rescue is renewed for season three", date: "01.09.2026", img: "/mesaline/press-3.jpg" },
    { title: "Our edit suite picks up a regional craft nod", date: "28.08.2026", img: "/mesaline/press-4.jpg" },
  ],
};

export const bands = [
  { key: "contact", word: "contact", line: ["Come say", "hello"], cta: "Contact us", tone: "red", arrow: "right", form: "Tell us what you are working on" },
  { key: "pitch", word: "Pitch us", line: ["Bring us", "the big idea"], cta: "Pitch us", tone: "blue", arrow: "left", form: "Pitch us the idea. We read every one" },
  { key: "casting", word: "Casting", line: ["Ready to be", "on television?"], cta: "Cast me already", tone: "orange", arrow: "right", form: "Tell us your story and where you are" },
] as const;

export const footer = {
  address: "118 W. Canyon Road, Suite 4, Moab, UT 84532 (sample)",
  mail: "hello@mesaline.tv",
  note: "Design replica of monument.tv for the Motion Library. Mesaline Television, its shows, people, partners and press are invented samples. Photos from Unsplash.",
};
