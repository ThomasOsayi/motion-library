// LIAIS(O)N Milano: a fictional agency that pairs fashion and beauty brands with photographers, stylists and
// directors. Every name, number, client and credit below is an invented sample for this design replica.

export const U = (id: string, w: number, h?: number, q = 72) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=${q}`;

export const NAV = [
  { slug: "agency", label: "Agency" },
  { slug: "pairing", label: "Pairing" },
  { slug: "services", label: "Services" },
  { slug: "journal", label: "Journal" },
  { slug: "contact", label: "Contact" },
];

export const CONTACT = {
  name: "Giulia Ferrante",
  phone: "+39 02 555 0142",
  email: "studio@liaison.example",
  insta: "instagram",
};

/* hero photos, baked to black and white in public/liaison (one per lap of the endless page) */
export const HEROES = ["/liaison/hero-1.jpg", "/liaison/hero-2.jpg", "/liaison/hero-3.jpg"];

export const CARD = {
  city: "Milano",
  tagline: ["the matchmaking agency", "between fashion houses,", "beauty brands &", "creative talent"],
  scroll: "scroll down",
};

export const BRIEF = {
  lead: ["Finding the right", "creative partner"],
  big: ["talented", "reliable", "on brief", "fairly priced"],
  body: ["is a puzzle for every", "marketing director facing", "an endless stream of", "studios, freelancers", "and agencies."],
  small: ["Between cold pitches and", "time consuming meetings,", "finding the right match takes", "patience and precision."],
};

export const ROLES = ["Talent scout", "Matchmaker", "Go-between"];

/* six photos drifting at different depths around the role words (ScrollSmoother-style speeds + pointer inertia) */
export const DRIFT = [
  { id: "1502823403499-6ccfcf4fb453", ratio: 1.3333, speed: 0.8, lag: 0 },
  { id: "1541701494587-cb58502866ab", ratio: 0.5625, speed: 0.9, lag: 0.1 },
  { id: "1519699047748-de8e457a634e", ratio: 1.5094, speed: 0.85, lag: 0 },
  { id: "1534528741775-53994a69daeb", ratio: 1.4997, speed: 0.9, lag: 0 },
  { id: "1566174053879-31528523f8ae", ratio: 1.4442, speed: 0.9, lag: 0.1 },
  { id: "1581044777550-4cfa60707c03", ratio: 1.3333, speed: 1.1, lag: 0 },
];

export const PAIRING = {
  intro: ["Pairing", "a sharp read", "of creative marketing", "with deep roots in", "Milan's", "creative circles", "for a single", "purpose"],
  headline: "make the match",
  after: ["between", "your brand", "and the", "partner suited", "to"],
  close: ["your brief,", "your budget,", "your world."],
  footer: ["zero", "matching fees"],
  photo: "1550614000-4895a10e1bfd",
};

export type Cover = { id: string; title: string; credit: string; ratio: number };
export type Step = { n: string; word: string; text: string; inertia: number; covers: Cover[] };

/* the three steps of the horizontal showcase; each lap of the page shows the next sample cover */
export const STEPS: Step[] = [
  {
    n: "01", word: "Listen", inertia: 1.1,
    text: "Liaison Milano sits down with brand leads to pin down the real need and shape a creative answer together. A frank first conversation, so the partner we put forward fits the brief from day one.",
    covers: [
      { id: "1487958449943-2429e8be8625", title: "Ardesia", credit: "Set design, 3D", ratio: 0.8 },
      { id: "1511818966892-d7d671e672a2", title: "Nebbia", credit: "Campaign, Retouch", ratio: 0.75 },
    ],
  },
  {
    n: "02", word: "Scout", inertia: 2.2,
    text: "We walk the studios, shows and portfolios of Milan and beyond to find the best in each discipline and keep a tight roster of names. We follow every new wave, and we move with it.",
    covers: [
      { id: "1618005198919-d3d4b5a92ead", title: "Velluto", credit: "Casting, Art direction", ratio: 1.3333 },
      { id: "1557672172-298e090bd0f1", title: "Lumen Parfums", credit: "Film, Post-production", ratio: 1.3333 },
    ],
  },
  {
    n: "03", word: "Pair", inertia: 3.3,
    text: "We introduce your brand to the right creative partner and stay close for the whole collaboration, keeping the daily back and forth simple and the project moving. Our measure of success: your trust.",
    covers: [
      { id: "1495385794356-15371f348c31", title: "Casa Orsetti", credit: "Photo, Styling", ratio: 0.6667 },
      { id: "1617137968427-85924c800a22", title: "Terzo Atelier", credit: "Lookbook, Direction", ratio: 0.6667 },
    ],
  },
];

export const CLIENTS_BG = "1529626455594-4ff0802cfb7e";
export const CATEGORIES = ["Luxury", "Fashion", "Beauty", "Lifestyle", "Tech"];

/* sample client roster: invented names, category index 1..5 */
export const CLIENTS: [string, number][] = [
  ["Acqua Selva", 3], ["Alba Moda", 2], ["Ardesia", 4], ["Arno & Figli", 1], ["Aurelio Watches", 1],
  ["Bacca Rosa", 3], ["Bellandi", 2], ["Brera Optics", 4], ["Calvi Gioielli", 1], ["Casa Orsetti", 4],
  ["Cielo Skin", 3], ["Corso Nove", 2], ["Dolomia", 4], ["Duomo Digital", 5], ["Elba Swim", 2],
  ["Ferro & Lana", 2], ["Fiorella", 3], ["Gessato", 2], ["Giardino Verde", 4], ["Ivo Calzature", 1],
  ["Lago Studio", 5], ["Lumen Parfums", 3], ["Maison Ombra", 1], ["Marea", 2], ["Mirtillo", 3],
  ["Navigli Supply", 4], ["Nebbia", 3], ["Nove Volt", 5], ["Oro Lento", 1], ["Pietra Nera", 1],
  ["Porta Ticinese", 2], ["Quarzo", 5], ["Riva Bianca", 4], ["Sale & Pepe", 4], ["Seta Viva", 2],
  ["Sforza Leather", 1], ["Solare Labs", 5], ["Terzo Atelier", 2], ["Tufo", 3], ["Velluto", 1],
  ["Vento Bikes", 5], ["Zefiro", 3],
];

export const SERVICES = [
  {
    title: "Content", n: "01",
    items: [["CS", "Creative agencies & studios"], ["BS", "Brand strategy"], ["C", "Photo & film campaigns"], ["P", "Photo & video production"], ["BC", "Brand content & storytelling"], ["T", "Talent, directors & photographers"], ["PP", "3D, post-production, CGI & VFX"]],
  },
  {
    title: "Live", n: "02",
    items: [["EV", "Events & brand experiences"], ["BA", "Brand activations"], ["PU", "Pop-ups & temporary spaces"], ["RD", "Retail design & visual merchandising"], ["SD", "Scenography & set design"], ["IX", "Immersive & interactive experiences"], ["AC", "Art & culture collaborations"], ["SPG", "Seeding, packaging & gifting"]],
  },
  {
    title: "Digital", n: "03",
    items: [["IM", "Influence, creators & talent"], ["SM", "Digital strategy & social media"], ["PR", "PR & press"], ["CT", "Creative technology"], ["AI", "AI & generative work"], ["XR", "AR / VR / XR experiences"], ["W", "Web platforms"], ["GA", "Gamification & digital activations"]],
  },
];

export const JOURNAL = {
  label: "Journal",
  text: "Read the latest from fashion, beauty and luxury, and keep up with Liaison",
  photos: ["1490481651871-ab68de25d43d", "1558769132-cb1aea458c5e", "1445205170230-053b83016050", "1537832816519-689ad163238b", "1492707892479-7bc8d5a4ee93"],
  popupTitle: "The Journal",
  popupText: "Discover the latest news from fashion, beauty and luxury",
};

export const OUTRO_TEXT = [
  "Liaison Milano guides marketing and communication leads looking for the right creative partner.",
  "We promise brands trust, transparency and agility, so we can build,",
  "together, a partnership that lasts.",
];

export const FOOTNOTE = "Design replica of curatr.paris for the Motion Library. Brand, copy and clients are fictional samples.";
