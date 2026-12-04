// Bonebox: all copy is original sample content for a fictional agency.

export const LABELS = {
  hero: ["YOU FOUND US", "MIND THE BONES", "LOOKING SKELETAL TODAY", "WELCOME IN, SIT DOWN"],
  cases: ["WORK WITH A PULSE", "CASES WITH SPINE", "OUR BEST BITS", "RECEIPTS, NOT PROMISES"],
  services: ["WHAT WE BILL FOR", "TRICKS IN THE BAG", "WHERE THE MARROW IS"],
  logos: ["PEOPLE WHO CALLED BACK", "BRAVE CLIENTS ONLY", "STILL ON GOOD TERMS"],
  culture: ["THE CREW BEHIND IT", "WHO SHOWS UP", "SOFT TISSUE"],
  footer: ["YOUR MOVE", "WE READ EVERYTHING", "SAY SOMETHING", "BRING A HARD ONE"],
};

export type Tile =
  | { kind: "img"; src: string; w: "p" | "l"; pos?: string; kb?: boolean }
  | { kind: "panel"; w: "p" | "l"; panel: string };

export type Case = { slug: string; name: string; tags: string[]; text: string; tiles: Tile[]; site?: boolean };

export const CASES: Case[] = [
  {
    slug: "halden", name: "Halden", tags: ["Branding", "Corporate"],
    text: "Halden makes swimwear for people who swim in cold water all year. We built an identity that feels like the first breath after the plunge: a loud orange, a calm grid and packaging that survives a wet bag on a pier at seven in the morning.",
    tiles: [{ kind: "panel", w: "p", panel: "halden-mark" }, { kind: "panel", w: "l", panel: "halden-box" }, { kind: "img", src: "phone", w: "p", kb: true }, { kind: "img", src: "friends", w: "l", pos: "50% 40%" }],
  },
  {
    slug: "northwake", name: "Northwake", tags: ["Experience", "Portfolio"], site: true,
    text: "Northwake is an architecture studio designing for slow cities. Their new site moves like a walk through one of their buildings: projects open room by room, and the scroll never hurries you past the details that matter.",
    tiles: [{ kind: "panel", w: "l", panel: "northwake-site" }, { kind: "img", src: "sketch", w: "p", pos: "40% 50%" }, { kind: "img", src: "lounge", w: "l", kb: true }],
  },
  {
    slug: "quanta", name: "Quanta Grid", tags: ["Corporate", "Portfolio"],
    text: "Quanta Grid helps large organisations run AI on infrastructure they actually own. We shaped a brand that explains hard things plainly, and a site that turns a dense offer into a clear path for engineers and boards alike.",
    tiles: [{ kind: "panel", w: "p", panel: "quanta-mark" }, { kind: "img", src: "earth", w: "p", kb: true }, { kind: "img", src: "laptop", w: "l" }, { kind: "panel", w: "l", panel: "quanta-site" }],
  },
  {
    slug: "clear-air", name: "CLEAR AIR", tags: ["Branding", "Campaign", "Corporate"], site: true,
    text: "Clear Air is a youth foundation working towards a generation that never picks up the habit. The campaign speaks the way teenagers talk to each other, with posters, short films and a site that hands them the words.",
    tiles: [{ kind: "img", src: "hood", w: "p", pos: "50% 30%" }, { kind: "img", src: "confetti", w: "l", kb: true }, { kind: "panel", w: "l", panel: "clear-poster" }, { kind: "panel", w: "p", panel: "clear-type" }],
  },
  {
    slug: "rua", name: "Rua United", tags: ["Branding", "Campaign", "Experience"],
    text: "Rua United runs street football programmes in eleven cities. We gave the foundation a crest kids want on their sleeve, a kit system volunteers can print themselves and a match-day experience that tells every story from the pitch.",
    tiles: [{ kind: "img", src: "balloons", w: "l", kb: true }, { kind: "panel", w: "p", panel: "rua-crest" }, { kind: "img", src: "team", w: "l", pos: "50% 50%" }],
  },
  {
    slug: "hearth", name: "Hearth", tags: ["Branding", "Corporate", "Portfolio"],
    text: "Hearth is a social-first story studio. Their new brand puts the people up front: portraits of the team, a type system that shouts in short bursts and a showreel site that loads as fast as a phone scroll.",
    tiles: [{ kind: "img", src: "smile", w: "p", pos: "50% 25%" }, { kind: "img", src: "man", w: "p", pos: "50% 25%", kb: true }, { kind: "panel", w: "p", panel: "hearth-type" }, { kind: "img", src: "stripes", w: "p", pos: "50% 25%" }],
  },
  {
    slug: "volt", name: "Volt Arena", tags: ["Campaign", "Experience"],
    text: "A self-initiated concept for a basketball club rebuilding its home court. Not a commission, just a question we wanted to answer: what would a match-night app feel like if it was designed by the fans in the top row?",
    tiles: [{ kind: "panel", w: "p", panel: "volt-phone" }, { kind: "img", src: "retro", w: "l", kb: true }, { kind: "panel", w: "p", panel: "volt-ticket" }],
  },
];

export const SERVICES = [
  { key: "Brand", items: ["Brand strategy", "Identity systems", "Naming", "Campaigns", "Motion design", "Art direction", "Photo and film", "3D"] },
  { key: "Digital", items: ["Digital strategy", "UX and UI design", "Design systems", "Websites", "Web apps", "Creative front-end", "Headless CMS", "E-commerce", "Accessibility"] },
  { key: "Growth", items: ["Growth strategy", "Paid social", "Search and content", "CRM and email", "Conversion work", "Analytics", "Launch support"] },
];

export const LOGOS = ["halden", "NORTHWAKE", "Quanta", "RUA", "hearth.", "VOLT", "Ostra", "MERIDIAN", "Kiln&Co", "pelago"];

export const NAV = [
  { t: "Work", icon: "grid" },
  { t: "What we do", icon: "spark", sub: ["Branding", "Websites", "Products", "Growth"] },
  { t: "About us", icon: "skull" },
  { t: "Careers", icon: "bolt", sub: ["Open roles", "Internships"] },
  { t: "Contact", icon: "chat" },
];
