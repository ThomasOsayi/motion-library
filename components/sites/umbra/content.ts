// Umbra: fictional independent streetwear boutique. All names, prices and copy are sample content.
export const IMG = (n: string) => `/umbra/${n}.jpg`;

export const BANNER = ["Free shipping from €160", "The \"Penumbra\" drop is live now"];

export const NAV = [
  { label: "Shop", href: "#shop" },
  { label: "Our story", href: "#story" },
  { label: "Lookbook", href: "#lookbook" },
];

export const HERO = {
  labels: ["Umbra", "Penumbra", "Collection", "2026"],
  screens: ["screen-1", "screen-2", "screen-3"],
  film: "Watch film",
  latest: "Latest drop",
};

export const TAGLINE = {
  before: "Small-batch streetwear, cut and finished",
  after: "in our own studio for people who pick craft and character over mass production.",
};

export type Product = {
  id: string; name: string; price: number; tags: string[]; imgs: string[]; colors: string[]; alt: string; meta: string;
};

export const PRODUCTS: Product[] = [
  { id: "afterglow", name: "Afterglow", price: 125, tags: ["Hoodie"], imgs: ["hoodie-a", "hoodie-b"], colors: ["#111"], alt: "Model in a heavyweight black hoodie against a grey wall", meta: "Hoodie, black, M" },
  { id: "low-tide", name: "Low Tide", price: 48, tags: ["New", "Hat"], imgs: ["hat-b", "hat-a"], colors: ["#1f3fbf", "#111"], alt: "Model in a black wide-brim hat against a dark wall", meta: "Bucket hat, black, one size" },
  { id: "static", name: "Static", price: 46, tags: ["T-shirt"], imgs: ["tee-a", "tee-b"], colors: ["#1f3fbf", "#111"], alt: "Model in a boxy black t-shirt against a dark wall", meta: "T-shirt, black, L" },
];

export const STORY = {
  title: "Craft and character",
  cta: "About us",
  img: "story",
  alt: "Three friends in glasses and soft layers leaning together on a sofa",
  spots: [
    { x: 24, y: 58, label: "Low Tide hat", price: 48 },
    { x: 49, y: 70, label: "Afterglow hoodie", price: 125 },
    { x: 77, y: 52, label: "Static tee", price: 46 },
    { x: 60, y: 33, label: "Halo frames", price: 90 },
  ],
};

export const LOOK = {
  label: "Our products",
  title: ["Limited runs -", "Built to last"],
  cta: "All pieces",
  cats: [
    { id: "tees", label: "T-shirt", img: "look-1", side: "look-2", icon: "tee" as const },
    { id: "hoodies", label: "Hoodie", img: "look-4", side: "look-3", icon: "hoodie" as const },
    { id: "caps", label: "Cap", img: "look-2", side: "look-5", icon: "cap" as const },
    { id: "socks", label: "Socks", img: "look-5", side: "look-1", icon: "sock" as const },
  ],
};

export const FOOT = {
  info: ["Terms of sale", "Returns and exchanges", "Privacy policy"],
  social: ["Instagram", "Twitter", "Facebook"],
  contact: "Contact us",
  note: "Design replica of oflyn.fr for study. Umbra is fictional; all names, prices and copy are sample content.",
};
