// Homeroom: a fictional furniture membership. Every name, quote, handle, price and number here is a
// sample written for this design replica.

const I = (f: string) => `/homeroom/${f}`;
export const img = I;

export type Hot = { x: number; y: number; name: string; maker: string; price: string; img: string; def?: boolean };
export type Screen =
  | { kind: "photo"; img: string; hots: Hot[]; video?: boolean }
  | { kind: "ba"; before: string; after: string; hots: Hot[] }
  | { kind: "board" }
  | { kind: "plan" };
export type Slide = { title: string; tab: string; screen: Screen; blur: string };

export const TABS = [
  { id: "DETAILS", label: "Details", icon: "spark" },
  { id: "BEFORE & AFTER", label: "Before & After", icon: "split" },
  { id: "VIDEO TOUR", label: "Video Tour", icon: "film" },
  { id: "MATERIAL BOARD", label: "Material Board", icon: "swatch" },
  { id: "TOP DOWN", label: "Top Down", icon: "plan" },
  { id: "LIFESTYLE", label: "Lifestyle", icon: "sun" },
] as const;

const ROOM1: Hot[] = [
  { x: 0.504, y: 0.27, name: "Tiers Rattan Pendant", maker: "loom & lane", price: "$214.00", img: I("p-pendant.jpg"), def: true },
  { x: 0.33, y: 0.63, name: "Saddle Corner Sofa", maker: "fernwood", price: "$2,180.00", img: I("p-sofa.jpg") },
  { x: 0.557, y: 0.716, name: "Plank Coffee Table", maker: "fernwood", price: "$540.00", img: I("p-table.jpg") },
  { x: 0.186, y: 0.447, name: "Arches Print", maker: "small hours", price: "$68.00", img: I("p-print.jpg") },
  { x: 0.4, y: 0.9, name: "Ridge Flatweave Rug", maker: "tidewater", price: "$420.00", img: I("p-rug.jpg") },
];

export const HERO_SCREENS: Screen[] = [
  { kind: "photo", img: I("room1.jpg"), hots: ROOM1 },
  {
    kind: "ba", before: I("before.jpg"), after: I("room10.jpg"),
    hots: [
      { x: 0.5, y: 0.55, name: "Harbor Slipcover Sofa", maker: "tidewater", price: "$1,640.00", img: I("p-armchair.jpg"), def: true },
      { x: 0.52, y: 0.69, name: "Low Oak Table", maker: "fernwood", price: "$480.00", img: I("p-table.jpg") },
      { x: 0.8, y: 0.86, name: "Stripe Wool Rug", maker: "loom & lane", price: "$390.00", img: I("p-rug.jpg") },
    ],
  },
];
// the tour opens these by name
export const TOUR = { first: "Saddle Corner Sofa", ba: ["Harbor Slipcover Sofa", "Stripe Wool Rug"], last: "Tiers Rattan Pendant" };

const h = (x: number, y: number, name: string, maker: string, price: string, im: string, def = false): Hot => ({ x, y, name, maker, price, img: I(im), def });

export const SLIDES: Slide[] = [
  { title: "Warm Modernist", tab: "DETAILS", blur: "room1", screen: { kind: "photo", img: I("room1.jpg"), hots: ROOM1.slice(0, 4).map((x, i) => ({ ...x, def: i === 0 })) } },
  {
    title: "Empty to Finished", tab: "BEFORE & AFTER", blur: "room10",
    screen: { kind: "ba", before: I("before.jpg"), after: I("room10.jpg"), hots: HERO_SCREENS[1].kind === "ba" ? HERO_SCREENS[1].hots : [] },
  },
  {
    title: "Cabin Dining", tab: "VIDEO TOUR", blur: "room3",
    screen: { kind: "photo", img: I("room3.jpg"), video: true, hots: [h(0.55, 0.27, "Bell Glass Pendant", "small hours", "$186.00", "p-pendant.jpg", true), h(0.85, 0.75, "Spindle Dining Chair", "fernwood", "$310.00", "p-chair.jpg")] },
  },
  { title: "Loft Neutrals", tab: "MATERIAL BOARD", blur: "room6", screen: { kind: "board" } },
  {
    title: "Garden Lounge", tab: "DETAILS", blur: "room7",
    screen: { kind: "photo", img: I("room7.jpg"), hots: [h(0.73, 0.3, "Arc Floor Lamp", "small hours", "$298.00", "p-lamp.jpg", true), h(0.6, 0.62, "Moss Bench Sofa", "tidewater", "$1,390.00", "p-sofa.jpg"), h(0.85, 0.74, "Teak Low Table", "fernwood", "$460.00", "p-table.jpg")] },
  },
  { title: "Plan View", tab: "TOP DOWN", blur: "room4", screen: { kind: "plan" } },
  {
    title: "Gallery Wall", tab: "LIFESTYLE", blur: "room8",
    screen: { kind: "photo", img: I("room8.jpg"), hots: [h(0.5, 0.45, "Gilded Portrait Print", "small hours", "$140.00", "p-print.jpg", true), h(0.25, 0.66, "Cloud Boucle Sofa", "loom & lane", "$2,060.00", "p-armchair.jpg")] },
  },
  {
    title: "Arch & Ember", tab: "DETAILS", blur: "room11",
    screen: { kind: "photo", img: I("room11.jpg"), hots: [h(0.15, 0.62, "Ember Velvet Sofa", "tidewater", "$1,980.00", "p-sofa.jpg", true), h(0.77, 0.6, "Branch Floor Vase", "small hours", "$96.00", "p-lamp.jpg"), h(0.6, 0.9, "Ash Wool Rug", "loom & lane", "$510.00", "p-rug.jpg")] },
  },
];

export const HERO = {
  title: ["A better way to", "furnish your home."],
  para: "Homeroom is a membership for people who want their place to feel finished. Over 120 makers in one place, prices only members see, a real design team on call, and one app to plan and buy it all.",
  cta: "Join Homeroom",
  backers: "Started by an interior architect and a team from",
  teaser: "Watch the 60-second tour",
};
// fictional studios, drawn as type so nothing reads as a real logo
export const BACKERS = [
  { name: "Northwall", style: "serif" },
  { name: "KILN & CO", style: "mono" },
  { name: "atlas labs", style: "round" },
  { name: "Fieldhouse", style: "italic" },
  { name: "MERIDIAN", style: "wide" },
];

export const SEC2 = {
  title: ["Everything it takes", "to finish a room."],
  cards: [
    { title: "Plan and buy in one app", body: "Design around the room you actually have, your taste and your budget. Then shop every piece, all in one place." },
    { title: "Prices only members see", body: "Member pricing on eligible pieces. You see exactly what you save before you approve anything." },
    { title: "A real design team on call", body: "A person places your order, follows every delivery and handles the makers for you." },
  ],
  typed: ["Swap the rug", "Make it warmer", "Go a little bolder"],
};

export const QUOTES = [
  {
    quote: "I sent a photo of a hotel lobby I loved and got my living room back in that exact mood.",
    name: "Maya Lindqvist", role: "Founder, Kettle & Pine", av: I("av4.jpg"), tags: [{ t: "KETTLE & PINE", c: "#f2c14e", l: "K" }],
  },
  {
    quote: "It feels like texting a friend who happens to be a very good interior designer.",
    name: "Daniel Okafor", role: "Product lead at Fernway", av: I("av2.jpg"), tags: [{ t: "FERNWAY", c: "#e86a1f", l: "F" }],
  },
  {
    quote: "We furnished a two-bedroom in one weekend and every single piece actually fit.",
    name: "Theo Marsh", role: "Creator, Small Space Theo", av: I("av1.jpg"), tags: [{ t: "412K", c: "#e5372b", l: "▶" }, { t: "96K", c: "#c13584", l: "◎" }],
  },
];

export const SEC4 = {
  title: ["One cart.", "120+ makers."],
  body: "Browse over 8 million pieces. Place them in your room together, then check out once across every maker.",
};

export const SEC5 = {
  title: ["Real rooms.", "Real reactions."],
  sub: "18,000+ rooms designed. Members keep coming back.",
  note: "Sample testimonials written for this design replica.",
  cards: [
    { name: "Nora", img: I("vt1.jpg"), av: I("vt1.jpg"), quote: "Every piece in the app is something you can really buy. That sold me." },
    { name: "Jules", img: I("vt2.jpg"), av: I("vt2.jpg"), quote: "The best part was snapping my empty corner and seeing it furnished a minute later." },
    { name: "Ama", img: I("vt3.jpg"), av: I("vt3.jpg"), quote: "I think in pictures, and this finally let me see my room before I spent anything." },
    { name: "Walt", img: I("vt4.jpg"), av: I("vt4.jpg"), quote: "Honestly all I did was tap the pieces I liked. They handled the rest." },
    { name: "Lena", img: I("vt5.jpg"), av: I("vt5.jpg"), quote: "It made the whole process calmer. One order, one person to text." },
  ],
};

export const SEC6 = {
  followers: "150K+ Followers",
  title: "From our community",
  handle: "@HOMEROOM.HOME",
  posts: [
    { img: I("com1.jpg"), cap: ["pov: your place finally", "looks like you"], mono: false },
    { img: I("com2.jpg"), cap: ["what I want my entry", "to feel like:"], mono: false },
    { img: I("com3.jpg"), cap: ["what a room can", "look like if you add:", "", "-colour", "-pattern", "-texture"], mono: true },
  ],
  comments: [
    [
      ["“You read my mind on this one.”", "@wren.at.home", I("av4.jpg")],
      ["\"Whatever this style is called, I want all of it. The lighting is perfect.\"", "@marisol.makes", I("av6.jpg")],
      ["\"Saving this for when we move in March.\"", "@the.hollis.flat", I("av5.jpg")],
      ["\"Every piece in here is shoppable? That's wild.\"", "@kofi.builds", I("av2.jpg")],
      ["“The side tables tuck away so neatly. Want.”", "@casa.oaks", I("av3.jpg")],
    ],
    [
      ["\"This is the house I keep picturing.\"", "@juno.rooms", I("av6.jpg")],
      ["\"The colours are so warm without being heavy. Love the art too.\"", "@pieter.draws", I("av7.jpg")],
      ["\"Shop the post, then shop the room. Smart.\"", "@studio.ninefold", I("av1.jpg")],
      ["\"Literally my dream living room.\"", "@ada.finds", I("av5.jpg")],
    ],
    [
      ["\"More people need to be this brave with colour. It looks so alive.\"", "@sana.k.home", I("av4.jpg")],
      ["\"Where is that mirror from??\"", "@six.of.cups", I("av8.jpg")],
      ["“Such a happy room. Big good energy.”", "@realtor.min", I("av3.jpg")],
      ["\"Perfect in every inch.\"", "@dale.reupholstered", I("av7.jpg")],
    ],
  ] as [string, string, string][][],
  note: "Sample posts and comments for a design replica. Handles are fictional.",
};

export const FAQ = [
  ["How does Homeroom work?", "Snap a photo of your room and tell us what you want it to feel like. You get finished looks built from real pieces you can buy, then adjust anything with a tap or a text. When you are happy, check out once and we handle the orders."],
  ["Who is Homeroom for?", "Anyone furnishing a place: a first apartment, a new house, or one room that never felt done. If you care how your home feels but don't want to project-manage twelve stores, it's for you."],
  ["Is Homeroom a design app?", "It's a design app, a store and a service in one. You design in the app, buy across makers in one cart, and a real person looks after delivery."],
  ["Where is Homeroom available?", "Across the continental US today, with more regions on the way. Some makers ship further than others; you'll see it on every piece."],
  ["Will Homeroom design around my actual room?", "Yes. Your photo is the starting point, so the looks respect your walls, windows, floor and the pieces you're keeping."],
  ["Are the pieces real, and can I buy them?", "Every piece you see is a real product from a real maker, with live prices and stock."],
  ["Can I change just one thing?", "Of course. Swap a lamp, try a warmer rug, or ask for a bolder version. Small changes are what most members do."],
  ["What happens when I want to buy something?", "Approve your cart and we place every order for you. You get one receipt and one place to track it all."],
  ["Can I talk to a real person?", "Yes. Your design team is a text away, before and after you buy."],
  ["What does membership include?", "Unlimited room designs, member pricing on eligible pieces, a dedicated design team and delivery tracking across makers."],
  ["Can Homeroom help me stay on budget?", "Set a number and every look stays under it. We'll show you where a splurge or a save makes the biggest difference."],
  ["What if I want to return furniture?", "Returns follow each maker's policy, and we handle the back and forth for you."],
];

export const PRE = {
  tag: "ON IPHONE AND ANDROID",
  title: ["8 million pieces", "in your pocket."],
  lines: ["Snap your room.", "Get looks you can buy.", "Text your designer anytime."],
  cta: "Get started",
};

export const GUIDE = {
  title: ["The Field Guide to", "Warm Rooms"],
  lede: "25 design moves worth stealing, free.",
  cta: "Send me the guide",
  legal: "Demo form for a design replica: nothing is sent or stored.",
  done: "Your guide is ready.",
  doneLede: "Open it now, or save it for later.",
  file: "25 Moves for a Warmer Home",
  offer: "Want to try Homeroom?",
  offerLines: ["Design your room with real pieces you can buy.", "Save with member pricing."],
  pages: [
    { img: I("guide1.jpg"), big: "How to light a room properly.", small: "Three layers, every time" },
    { img: I("guide2.jpg"), big: "Keep the bulbs warm.", small: "2700K is the sweet spot" },
    { img: I("guide3.jpg"), big: "Mix two woods, not five.", small: "Tone on tone reads calm" },
    { img: I("guide4.jpg"), big: "Rugs go under the legs.", small: "At least the front two" },
  ],
};

export const FOOT = {
  nav: ["Home", "About", "Journal", "Makers", "Contact"],
  legal: ["Privacy", "Terms", "Returns", "Credits"],
  copy: "© 2026 Homeroom (sample brand) · Design replica",
};
