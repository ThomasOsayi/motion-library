// Ostra Interiors: a fictional turnkey interior and exterior design studio in Antwerp.
// All copy is original sample text; photos are Unsplash.
export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const BRAND = "Ostra Interiors";
export const WORDMARK = "OSTRA";
export const LOADER_WORD = "OSTRA INTERIORS";

export const HERO_LINES = ["Antwerp @ Turnkey homes, worldwide", "Ostra Interiors designs and delivers complete homes, inside and out"];
export const HERO_YEAR = "©2026";

// Collage around the wordmark. Speed = extra upward travel per scrolled pixel (reference: 1/5, 0, 1/8, 1/3).
export const HERO_IMAGES = [
  { id: "1615874694520-474822394e73", alt: "Sample project: dark sitting room with two black armchairs by the fire", speed: 1 / 5 },
  { id: "1785535573662-417e82193598", alt: "Sample project: marble wall, white armchair and a lamp", speed: 0 },
  { id: "1661107259637-4e1c55462428", alt: "Sample project: pale bathroom with a large mirror", speed: 1 / 8 },
  { id: "1765745518673-b562b7304a53", alt: "Sample project: dark marble and walnut bathroom", speed: 1 / 3 },
];

export const INTRO = {
  title: "From plan to keys",
  lines: ["Complete", "Interiors &", "Exteriors"],
  script: "Crafted",
  text: "Ostra Interiors takes a home from the first sketch to the last cushion: concept, material palettes, joinery, contractors and styling, run by one studio and handed over ready to live in.",
  links: [
    { label: "Studio", href: "#os-studio" },
    { label: "Work", href: "#os-work" },
    { label: "Shop", href: "#os-shop" },
  ],
};

export const DUO = [
  { id: "1572726729207-a78d6feb18d7", alt: "Sample project detail: amber candles on a stone ledge" },
  { id: "1698864551603-0f7aefaebeb4", alt: "Sample project: dark dining corner against a stone wall" },
];

export const CONTACT = {
  title: "Start a project",
  lines: ["Let's", "Shape", "Your home"],
  script: "Begin",
  text: "Planning a villa, an apartment or a full renovation? Tell us about it and we will set up a first walk-through.",
  links: [
    { label: "Write to us", href: "mailto:hello@example.com" },
    { label: "Book a call", href: "#os-contact" },
  ],
};

export const PRODUCT = {
  img: "1601922046210-41e129a3e64a",
  alt: "Sample product: a single lit candle in the dark",
  lines: ["Ostra", "Home", "Candle"],
  script: "Ember",
  tag: "(Sample product)",
  text: "Our first scented candle: cedar smoke, amber resin and a trace of fig leaf, poured into a hand-glazed stoneware vessel. Warm, slow and a little smoky.",
  cta: "Visit the shop",
};

export const NEXT = { title: "What we do", word: "Studio", script: "Our craft" };

export const NAV = [
  { label: "Home", href: "#os-top" },
  { label: "Studio", href: "#os-studio" },
  { label: "Work", href: "#os-work" },
  { label: "Contact", href: "#os-contact" },
  { label: "Shop", href: "#os-shop" },
];

export const FOOTER = [
  "Antwerp @ Turnkey homes, worldwide",
  "Ostra Interiors is a fictional studio. All projects shown are samples",
];
export const LEGAL = ["Terms", "Privacy", "Cookies"];
export const NOTE = "Design replica after aebeleinteriors.com for the Motion Library. Fictional brand, sample content.";
