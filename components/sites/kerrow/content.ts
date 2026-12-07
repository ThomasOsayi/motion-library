// Kerrow Architecture: a fictional residential architecture practice in the fictional coastal town of
// Saltmarsh Bay. All copy is original sample text; projects are samples; photos are Unsplash.
export const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const BRAND = "Kerrow Architecture";
export const MONO = "KA";
export const NAV = ["Works", "Studio", "Process", "Gallery"];

export const HERO = {
  facade: { id: "1600585154340-be6161a56a0c", alt: "A dark timber house at dusk with its living room lit up beneath a large tree" },
  interior: { id: "1604014237800-1c9102c219da", alt: "An open living and dining room with a timber feature wall and wide glass doors" },
  label: "Featured project",
  project: "Banksia Pool House",
  year: "2024",
  link: "View project",
  heading: "Kerrow homes are defined by grounded forms, filtered light and a quiet calm that settles in over time",
  scroll: "(Scroll down)",
};

export const ABOUT = {
  heading: ["Homes shaped", "by the coast"],
  image: { id: "1600566753086-00f18fb6b3ea", alt: "A bright double-height living room with a timber stair and a dog asleep on the rug" },
  paragraphs: [
    "We sit down with clients at the first sketch and stay with them to the last site visit, with plain advice along the way. We also work hand in hand with builders, engineers and landscapers so each stage runs smoothly and the finished home goes past what we first imagined.",
    "A clear thread runs through our work, yet no two houses look alike. Each one grows out of its own brief, its own block of land and the way light and wind move across it, shaped by our small studio.",
  ],
  cta: "Learn more about our studio",
  eyebrow: "(Our Studio)",
};

export type Work = { name: string; year: string; id: string; alt: string; orient: "landscape" | "portrait" };
export const WORKS: Work[] = [
  { name: "Kerrow Studio", year: "2026", id: "1600566753190-17f0baa2a6c3", alt: "A narrow timber and black steel studio building beside a raked gravel path", orient: "landscape" },
  { name: "Banksia Pool House", year: "2024", id: "1600585154526-990dced4db0d", alt: "A black clad two storey house with warm light in its tall windows", orient: "portrait" },
  { name: "Tidewater", year: "Under construction", id: "1600047509807-ba8f99d2cdde", alt: "A white rendered house with a timber clad upper box and a new lawn", orient: "landscape" },
  { name: "Marram", year: "2026", id: "1602343168117-bb8ffe3e2e9f", alt: "A white house with deep balconies set behind a long blue pool", orient: "portrait" },
  { name: "Halyard House", year: "2026", id: "1600607688969-a5bfcd646154", alt: "A dark timber house wrapped round a lawn under a big gum tree", orient: "landscape" },
  { name: "Lantern Guest House", year: "2024", id: "1523217582562-09d0def993a6", alt: "A small white cubic guest house with a path through the grass", orient: "portrait" },
];
export const WORKS_HEAD = { top: "Selected", bottom: "Works", cta: "View all works", view: "View project" };

export const PROCESS = {
  eyebrow: "(Our Process)",
  image: { id: "1600573472550-8090b5e0745e", alt: "A glass stair landing looking out to a pool and a city skyline" },
  stages: [
    "Site visit + brief",
    "Concept design",
    "Design development",
    "Planning approval",
    "Building approval plans + documentation",
    "Interiors + build support",
  ],
  first: "Our",
  p1: "approach at Kerrow is set up to make the path from first sketch to handover as calm and enjoyable as it can be.",
  p2: "With our 6-stage process, we put clarity, collaboration and your brief first. At every step you will know where things stand and what comes next.",
  cta: "Get to know our process",
};

// Sample note, clearly labelled: not a real client testimonial.
export const NOTE = {
  eyebrow: "(Sample client note)",
  left: { id: "1580587771525-78b9dba3b914", alt: "A white and timber house with long glass walls above an infinity pool" },
  paragraphs: [
    "\"This is placeholder text standing in for a client story. It describes the kind of experience the studio aims for: a first meeting where the brief is taken seriously, a team that listens closely and a design process that feels relaxed rather than rushed.",
    "In a real site this space would hold a genuine quote, shared with the client's permission. For this design replica it simply shows how a longer note sits beside the project image, with a name and the house it belongs to underneath.\"",
  ],
  name: "Sample homeowner",
  role: "Driftwood House (sample)",
  aside: { id: "1618219908412-a29a1bb7b86e", alt: "A calm hallway with a timber slatted ceiling and herringbone floor" },
  cover: { id: "1502005229762-cf1b2da7c5d6", alt: "A white stairwell with a timber handrail and pendant lights" },
  project: "Driftwood House",
  place: "Saltmarsh Bay",
  year: "2023",
};

export const CTA = { lines: ["Quiet in its form", "Generous in its life"], button: "Tell us about your project" };

export const FOOT = {
  image: { id: "1586023492125-27b2c045efd7", alt: "A white room with a yellow armchair, a black door and a slim floor lamp" },
  nav: ["Home", "Works", "In Progress", "Archive", "Studio", "Process", "Gallery", "Contact Us"],
  aboutEyebrow: "(Our coast)",
  about:
    "We design from a small studio a short walk from the water, for families who want homes that sit lightly on their land, weather well and keep the sea breeze moving through every room.",
  info: [
    ["A:", "Level 2, 14 Tidewater Lane, Saltmarsh Bay"],
    ["E:", "studio@kerrow.example"],
    ["P:", "(00) 5550 1402"],
    ["H:", "Monday to Friday, 8:30am to 5:00pm"],
  ],
  badge: "Sample member badge",
  legal: ["Privacy Policy", "Terms of Service"],
  social: "Instagram",
  note: "Design replica of oharchitecture.com.au for the Motion Library. Kerrow Architecture is fictional; projects and photos are samples.",
};

export const MENU = ["Home", "Works", "Studio", "Process", "Gallery"];
export const LOADER = "(Architecture + Interior Design Studio)";

export const ENQUIRY = {
  eyebrow: "(Project enquiry)",
  intro:
    "To begin, share a few details about your project so we can see whether our studio is the right fit. Someone from the team will read through everything and reply within 5 business days to talk about next steps.",
  image: { id: "1600566752355-35792bedcfea", alt: "A dark bathroom with a freestanding white bath under a high window" },
};

export type Field =
  | { kind: "text"; label: string; name: string; placeholder: string; type?: string; required?: boolean; note?: string }
  | { kind: "area"; label: string; name: string; placeholder: string; required?: boolean }
  | { kind: "choice"; label: string; name: string; options: string[]; multi?: boolean; required?: boolean; hint?: string; note?: string };

export const STEPS: { group: string; fields: Field[] }[] = [
  {
    group: "Your personal details",
    fields: [
      { kind: "text", label: "Name", name: "name", placeholder: "Your name", required: true },
      { kind: "text", label: "Email address", name: "email", placeholder: "Your email address", type: "email", required: true },
      { kind: "text", label: "Phone number", name: "phone", placeholder: "0400 000 000", type: "tel" },
    ],
  },
  {
    group: "Your personal details",
    fields: [{ kind: "choice", label: "Have you worked with an architect before?", name: "before", options: ["Yes", "No"], required: true }],
  },
  {
    group: "Project particulars",
    fields: [
      {
        kind: "choice", label: "What kind of project do you have in mind?", name: "type", multi: true, required: true, hint: "(choose any that apply)",
        options: ["New home", "Renovation + extension", "Small commercial", "Interiors only", "Other / not sure"],
      },
    ],
  },
  {
    group: "Project particulars",
    fields: [
      { kind: "text", label: "Where is the site?", name: "site", placeholder: "Saltmarsh Bay", required: true },
      {
        kind: "text", label: "Rough timeline for design and build (if known)", name: "timeline", placeholder: "Around 12 months",
        note: "Sample note: new projects usually start 8 to 12 weeks after we first meet, and design through to build-ready drawings takes 6 to 12 months.",
      },
    ],
  },
  {
    group: "Project particulars",
    fields: [
      {
        kind: "choice", label: "Budget range (if known)", name: "budget",
        options: ["Under $600k", "$600k to $1M", "$1M to $1.6M", "$1.6M to $2.5M", "$2.5M +"],
        note: "Sample note: every proposal is written for its project once we have met, with fees and inclusions set out clearly.",
      },
    ],
  },
  {
    group: "Project particulars",
    fields: [{ kind: "choice", label: "Do you have a builder yet?", name: "builder", options: ["Yes", "Not yet, but someone in mind", "No, we would like help choosing"] }],
  },
  {
    group: "About the site",
    fields: [{ kind: "area", label: "Tell us a little about the site and how you want to live there", name: "brief", placeholder: "Slope, views, who lives there, what you love about the place..." }],
  },
  {
    group: "Almost done",
    fields: [{ kind: "choice", label: "How did you hear about us?", name: "heard", options: ["A friend", "Instagram", "Search", "Saw a house", "Other"] }],
  },
];
