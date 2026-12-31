// Saddlecut: an invented one-person leather workshop on the invented Gannet Island. Every model, price, leather name,
// shipping figure and commission below is a sample for the design replica.

export type Model = { id: string; name: string; tag: string; cards: string; price: number; desc: string; imgs: string[] };
export type Leather = { nm: string; hex: string; img: string };

export const BRAND = {
  name: "Saddlecut",
  tagLines: ["HAND CUT & SEWN", "LEATHER GOODS", "GANNET ISLAND"],
  foot: ["49.9\u00b0N 126.4\u00b0W (SAMPLE)", "TILLOW COVE, GANNET IS.", "\u00a9 SADDLECUT 2026"],
  handle: "@SADDLECUT_BENCH",
};

export const MODELS: Model[] = [
  { id: "I", name: "SLIP", tag: "Slim card sleeve", cards: "3 TO 6 CARDS", price: 95, desc: "The everyday slim. Two pockets and a centre slot, cut close so it rides in a front pocket and forgets it is there.", imgs: ["/saddlecut/models/slip-1.jpg", "/saddlecut/models/slip-2.jpg"] },
  { id: "II", name: "FOLD", tag: "Bifold", cards: "6 TO 8 CARDS", price: 145, desc: "A plain bifold sized for a full stack of cards, four pockets a side behind one clean folded face.", imgs: ["/saddlecut/models/fold-1.jpg", "/saddlecut/models/fold-2.jpg", "/saddlecut/models/fold-3.jpg"] },
  { id: "III", name: "FLAP", tag: "Bifold + cash flap", cards: "3 TO 6 CARDS + CASH FLAP", price: 155, desc: "Cards on the left, folded notes held under a stitched inner flap on the right. Thin enough to sit on.", imgs: ["/saddlecut/models/flap-1.jpg", "/saddlecut/models/flap-2.jpg", "/saddlecut/models/flap-3.jpg"] },
  { id: "IV", name: "LEDGER", tag: "Full-size bifold", cards: "6 TO 8 CARDS + NOTE SLOT", price: 195, desc: "The long one, for receipts, travel notes and a passport's worth of cards. Built to be carried for twenty years.", imgs: ["/saddlecut/models/ledger-1.jpg", "/saddlecut/models/ledger-2.jpg", "/saddlecut/models/ledger-3.jpg"] },
  { id: "V", name: "DRIFTER", tag: "\u201cDrifter\u201d", cards: "4 TO 6 CARDS + NOTE SLOT", price: 75, desc: "One piece of leather, one seam, one slot for notes. The least wallet you can carry and still call it one.", imgs: ["/saddlecut/models/drifter-1.jpg", "/saddlecut/models/drifter-2.jpg", "/saddlecut/models/drifter-3.jpg"] },
];

// 14 sample colours; textures are generated (see public/saddlecut/CREDITS.md)
export const LEATHERS: Leather[] = [
  ["SAND", "#d3a874"], ["TOFFEE", "#9a5b2e"], ["CONKER", "#6c4227"], ["PEAT", "#4b3324"], ["SLATE", "#18181b"],
  ["BONE", "#e6e0d4"], ["GORSE", "#dca322"], ["EMBER", "#c0581b"], ["ROSEHIP", "#a62f27"], ["SLOE", "#5c222d"],
  ["MOSS", "#61623b"], ["FIR", "#2b5646"], ["TIDE", "#294663"], ["HEATHER", "#56476b"],
].map(([nm, hex]) => ({ nm, hex, img: `/saddlecut/leathers/${nm.toLowerCase()}.webp` }));

export const LEATHER_NOTE = "SAMPLE RANGE: VEGETABLE-TANNED SHOULDER, SMOOTH GRAIN, ANILINE DYED. COLOURS VARY HIDE TO HIDE.";

export const findLeather = (nm: string | null | undefined) => LEATHERS.find((l) => l.nm === nm) ?? null;
export const isDark = (hex: string) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16 & 255) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000 < 130; };
export const leatherBg = (l: Leather) => `linear-gradient(145deg,rgba(255,255,255,.14),rgba(0,0,0,.3)),url(${l.img}) center / cover no-repeat ${l.hex}`;
export const comboText = (picks: string[]) => picks.length >= 2 ? `Exterior ${picks[0]} \u00b7 Interior ${picks[1]}` : picks[0] ? `${picks[0]} inside & out` : "NONE";

export const TAG_PRICE = { each: 2400, set: 8400, setSize: 4 }; // cents, sample
export const tagTotal = (n: number) => Math.floor(n / TAG_PRICE.setSize) * TAG_PRICE.set + (n % TAG_PRICE.setSize) * TAG_PRICE.each;
export const money = (c: number) => "$" + (c % 100 ? (c / 100).toFixed(2) : String(c / 100));
export const SHIPPING = "Island post $18 \u00b7 Mainland $26 (sample)";

export const HOME = {
  kickerL: "CUSTOM ORDER, MADE BY HAND, TO ORDER",
  kickerR: "EST. TILLOW COVE",
  h1: "Your leather goods, cut & sewn to order.",
  lede: "Hand cut and saddle stitched at one bench on Gannet Island, in leathers you pick. One maker, one hide at a time, and every order starts flat.",
  tracks: [
    { key: "wallets", label: "CUSTOM WALLETS", cta: "DESIGN YOUR WALLET", to: "w" as const, steps: [
      { n: "01", t: "Choose your model", d: "Five sample wallets, $75 to $195. Slim sleeve to full-size bifold." },
      { n: "02", t: "Pick your leathers", d: "One colour outside, one inside, or the same hide throughout. Vegetable-tanned and aniline dyed." },
      { n: "03", t: "Send the request", d: "I reply to confirm leather and timing, then send a payment link. A conversation, not a checkout." },
    ] },
    { key: "tags", label: "CUSTOM LUGGAGE TAGS", cta: "CUSTOMIZE A LUGGAGE TAG", to: "tt" as const, steps: [
      { n: "01", t: "Design your tag", d: "Name, town, phone, email. The engraving redraws as you type. $24 each, or four for $84." },
      { n: "02", t: "Choose your leather", d: "One colour for the whole set, cut and laser engraved at the bench." },
      { n: "03", t: "Send the request", d: "Same as wallets: once I confirm, you pay by a link. Nothing is charged up front." },
    ] },
  ],
  guarantee: { k: "GUARANTEE ON EVERY PIECE, EVERY BUILD", d: "Covers defects and blown stitches. If a seam lets go, send it back and I mend it or make it again." },
  closing: "No stock, no batches. A ten-year guarantee against defects and blown stitches.",
};

export const GALLERY = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `/saddlecut/gallery/${i}.jpg`);

export const TAG_FIELDS = [
  { key: "name", label: "NAME:", placeholder: "Name on the tag", maxLen: 40, required: true },
  { key: "address", label: "TOWN:", placeholder: "Town, region", maxLen: 48, required: false },
  { key: "mobile", label: "PHONE:", placeholder: "+1 555-555-0100", maxLen: 24, required: false },
  { key: "email", label: "EMAIL:", placeholder: "you@example.com", maxLen: 48, required: false },
] as const;

export const MARKS = [
  { key: "badge", label: "BADGE" },
  { key: "wordmark", label: "WORDMARK" },
  { key: "island", label: "ISLAND" },
] as const;
export type MarkKey = (typeof MARKS)[number]["key"];
