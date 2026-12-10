// Zumi Mate: a fictional organic sparkling yerba mate. Every name, flavour, price, offer and line of copy
// below is a sample written for this design replica.

export const U = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=74`;

export type Flavor = {
  key: string; name: string; can: [string, string]; bg: string; deep: string; edge: string;
  label: { top: string; bottom: string; mark: string; motif: string };
};

// order follows the wheel: step i shows flavour i % 4; the page opens on Lime & Basil (step 3)
export const FLAVORS: Flavor[] = [
  { key: "orange", name: "Blood Orange", can: ["BLOOD", "ORANGE"], bg: "#ffd372", deep: "#f15b40", edge: "#2b3d73",
    label: { top: "#ffd372", bottom: "#f7a531", mark: "#fff", motif: "#e72f63" } },
  { key: "plum", name: "Plum & Rose", can: ["PLUM", "& ROSE"], bg: "#88c1f8", deep: "#2b3d73", edge: "#0e0e0e",
    label: { top: "#9ccbfa", bottom: "#4f7fd8", mark: "#fff", motif: "#f6b1cf" } },
  { key: "guava", name: "Guava Punch", can: ["GUAVA", "PUNCH"], bg: "#f6b1cf", deep: "#e72f63", edge: "#2b3d73",
    label: { top: "#f7b9d3", bottom: "#ec6f9c", mark: "#fff", motif: "#ffd372" } },
  { key: "lime", name: "Lime & Basil", can: ["LIME", "& BASIL"], bg: "#acd084", deep: "#195e1c", edge: "#0e0e0e",
    label: { top: "#c4e09b", bottom: "#7fbf52", mark: "#fff", motif: "#2f7d32" } },
];
export const START = 3;

export const BANNER = "Free shipping on every order over $40 in the region (sample offer)";

export const SHOP = [
  ...FLAVORS.map((f, i) => ({ label: f.name, i })),
  { label: "Mix pack", i: -1 },
];
export const LEARN = [
  { label: "Where to buy", art: "pin" },
  { label: "Yerba mate 101", art: "leaf" },
  { label: "FAQ", art: "chat" },
  { label: "Say hello", art: "mail" },
] as const;

export const INTRO = { side: ["ORGANIC", "MATE"], lines: ["BUBBLY", "PLANT", "ENERGY"] };

export const WHAT = {
  title: ["Zumi? Yerba mate?", "So what is in the can?"],
  sub: "(the straight answers, no fluff)",
};

export const BENEFITS = [
  { t: "Smooth lift", p: "A steady lift that carries you through the afternoon, with no sudden drop." },
  { t: "Plant caffeine", p: "The caffeine comes straight from organic mate leaves. Nothing synthetic." },
  { t: "Polyphenols", p: "Mate leaves are naturally rich in polyphenols. A nice little bonus." },
  { t: "Plant based", p: "Vegan from leaf to lid, and it still tastes like a treat." },
];
export const BEST = "NOTHING BUT LEAVES";

export const DUO = [
  { id: "1497534446932-c925b458314e", alt: "Three tall fruit spritzers with lime and strawberries on a white table" },
  { id: "1534353473418-4cfa6c56fd38", alt: "A cold yellow drink with a straw in front of palm leaves" },
];

export const FLAV_TITLE = "FLAVOURS";
export const FLAV_SUB = "Bright, juicy and bubbly. Colours that wake up your taste buds.";

export const PRODUCTS = [
  // opens on the hero flavour, like the reference
  ...[3, 0, 1, 2].map((i) => { const f = FLAVORS[i]; return { name: f.name, img: `/zumi/can-${f.key}.png`, bg: f.bg, deep: f.deep, i, price: "$32 / 12 cans" }; }),
  { name: "Mix pack", img: "", bg: "#fef7e6", deep: "#0e0e0e", i: -1, price: "$34 / 12 cans" },
];

export const SUB = {
  lines: ["SHOULD WE", "BRING IT", "EVERY WEEK?"],
  copy: "Set up a delivery* and save 10% on every box.",
  cta: "Subscribe",
  note: "* We do not deliver to the moon yet. Working on it.",
  badge: ["FRESH", "EVERY", "WEEK"],
};

export const INSTA = {
  handle: "@ZUMIMATE",
  title: ["FOR A FIZZY HIT", "OF COLOUR IN YOUR FEED."],
  photos: [
    { id: "1595981267035-7b04ca84a82d", alt: "A pink drink with lemon slices on a wooden table" },
    { id: "1600271886742-f049cd451bba", alt: "A glass of orange juice with a lemon slice and a straw" },
    { id: "1611083517823-b432dc3b7320", alt: "Friends walking on a sunny beach" },
    { id: "1513558161293-cdaf765ed2fd", alt: "A sparkling drink with lime and mint" },
  ],
};

export const FOOTER = {
  copy: "2026 © Zumi Mate (sample)",
  links: ["Terms of use", "Refund policy"],
  credits: "Credits",
  play: "Press Space to jump",
  playTouch: "Tap to jump",
  yum: "YUM!",
  oops: "OOPS!!!",
};

export const FOOTNOTE = "Design replica of manayerbamate.com. Sample content, fictional brand.";

export const MOBILE_MENU = ["Shop", "Flavours", "Subscription", "Where to buy", "Yerba mate 101", "FAQ", "Say hello"];
