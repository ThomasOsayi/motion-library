export const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

// public-domain botanical prints (Unsplash) used as the engraved frieze behind the wordmark
export const BOTANICALS = ["1584282000369-8b26844c9188", "1579167728798-a1cf3d595960", "1584282617200-32f377e493ef", "1584284621485-c955b915f5cb", "1584283626572-b768ba958d00"];

export const CORNERS = ["1769485016772-c5a4234a6be3", "1775135981378-4e7c1767436d", "1516008684536-605574d804ce", "1710367847914-a1c8d2c5aa63"];

export const VALUES = [
  ["Bespoke", "Every piece is drawn for you, from a first conversation to the final line."],
  ["Safety", "Single-use needles, hospital-grade cleaning and time to ask anything."],
  ["Inclusion", "Every body, every skin tone, every first-timer. No judgement at the door."],
  ["Craft", "Artists who keep learning, and who will tell you when an idea needs time."],
];

export const ARTISTS = [
  { name: "Theo Marsh", img: "1552627019-947c3789ffb5", styles: ["Black & grey", "Illustrative", "Ornamental"], bio: "Tattooing for over a decade, Theo brings a calm, careful approach to every piece. Whether it is a full arm or your first small tattoo, he takes his time.", quote: "There is no point worrying about what you cannot change. Just be happy with where you are, and get some good tattoos.", bg: "#2e4a3b" },
  { name: "Nadia Vey", img: "1775567950587-f8440ec16499", styles: ["Fine line", "Botanical", "Script"], bio: "Nadia draws delicate, single-needle work and botanicals that sit with the body. Her books open twice a year.", quote: "The best tattoos look like they were always meant to be there.", bg: "#7a2e3f" },
  { name: "Ari Okafor", img: "1650783756107-739513b38177", styles: ["Neo traditional", "Colour", "Flash"], bio: "Bold lines, saturated colour and a drawer full of flash. Ari loves a walk-in day and a strange idea.", quote: "Bring me the weirdest thing you have been thinking about. We will make it work.", bg: "#3d3a5c" },
  { name: "Jonah Reid", img: "1605647533135-51b5906087d0", styles: ["Blackwork", "Geometric", "Dotwork"], bio: "Jonah builds big geometric and dotwork pieces with patience, over several sittings.", quote: "Good work is slow work. That is the whole secret.", bg: "#5a4a2e" },
];

export const STYLES = [
  { k: "Fine line", tags: ["Minimal", "Elegant", "Delicate"], img: "1547754145-ef9ff306e3f3", who: [1] },
  { k: "Illustrative", tags: ["Detailed", "Realistic", "Textured"], img: "1595862645152-2f32bd80ce1d", who: [0, 1] },
  { k: "Neo traditional", tags: ["Timeless", "Detailed", "Dramatic"], img: "1597852075234-fd721ac361d3", who: [2] },
  { k: "Ornamental", tags: ["Symmetry", "Intricate", "Graceful"], img: "1568515045052-f9a854d70bfd", who: [0, 3] },
  { k: "Black & grey", tags: ["Shading", "Soft", "Classic"], img: "1604449325317-4967c715538a", who: [0, 3] },
];

export const STORY = "1570168983832-8989dae1522e";

export const AFTERCARE = [
  ["First 24 hours", "Leave the wrap on for as long as your artist says, then wash gently with warm water and unscented soap."],
  ["Keep it clean", "Pat dry with a clean towel. Thin layer of balm, twice a day. Less is more."],
  ["Hands off", "It will itch. Do not pick, scratch or peel. Let it flake on its own."],
  ["Sun and water", "No swimming or sunbathing for two weeks. After that, sunscreen forever."],
];

export const FAQ = [
  ["How much is the deposit?", "Deposits are set per artist and come off the final price of your tattoo."],
  ["How much will my tattoo cost?", "It depends on size, placement and detail. Your artist will give you an estimate after your consultation."],
  ["Is the studio inclusive?", "Yes. Wren & Ink is a safe space for every body and every identity, and we mean it."],
  ["What aftercare do you recommend?", "We send you home with a printed guide and a balm, and you can message us any time while it heals."],
  ["What is the minimum age?", "You must be 18 or over, with photo ID on the day."],
];

export const CANNED: Record<string, string> = {
  price: "Prices depend on size, placement and detail. Your artist quotes after a short consultation.",
  book: "Tap Book a session at the bottom of the page, choose an artist and pick a time. A small deposit holds your slot.",
  hurt: "Honestly, a little. Most people describe it as a hot scratch. Your artist will check in with you throughout.",
  default: "Thanks for asking. A real studio would reply here within a day. Try asking about price, booking or pain.",
};
