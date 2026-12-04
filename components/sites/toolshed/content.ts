// All copy for the Toolshed replica. Toolshed, its founders, members, reviews, client sites, prices and
// numbers are invented samples for a design study.

export const img = (n: string) => `/toolshed/${n}`;

export const HERO = {
  left: "Motion Kit",
  right: "Made to Ship",
  // [text, highlight?, round?]
  desc: [
    ["Membership stocked with "], ["React", 1, 1], [" & "], ["GSAP", 1], [" snippets, "],
    ["cursors", 1], [", "], ["eases", 1, 1], [" and a scroll animation "], ["course", 1],
  ] as [string, number?, number?][],
};

export type MockKind =
  | "counter" | "timeline" | "grid" | "stack" | "menu" | "magnet" | "scramble" | "trail" | "sticky"
  | "glitch" | "form" | "tabs" | "drawer" | "palette" | "marquee" | "hours" | "tilt" | "loader" | "split";

export const WHEEL: { t: string; k: MockKind }[] = [
  { t: "Mega Menu Slide", k: "menu" },
  { t: "Sticky Card Stack", k: "sticky" },
  { t: "Text Scramble Reveal", k: "scramble" },
  { t: "Image Trail Cursor", k: "trail" },
  { t: "Magnetic Buttons", k: "magnet" },
  { t: "Rolling Counter", k: "counter" },
  { t: "Scroll Timeline", k: "timeline" },
  { t: "Column Grid Reveal", k: "grid" },
  { t: "Hover Card Stack", k: "stack" },
];

export const INTRO =
  "Toolshed is a growing membership of React and vanilla JS resources. Get the components, motion recipes and source code behind sites that win awards.";

export const REEL = { left: "Play", right: "Reel", label: "Toolshed in use", time: "01:12", scribble: "Take a quick look!" };

export const FOUNDERS = [
  { first: "Mara", last: "Lindqvist", img: "f1.jpg" },
  { first: "Teo", last: "Achterberg", img: "f2.jpg" },
];

export const UPDATES: { when: string; title: string; cat: string; k: MockKind }[] = [
  { when: "2 days ago", title: "Command Palette", cat: "Navigation", k: "palette" },
  { when: "5 days ago", title: "Image Glitch Effect", cat: "Gimmicks", k: "glitch" },
  { when: "1 week ago", title: "Multi Step Form", cat: "Forms", k: "form" },
  { when: "1 week ago", title: "Elastic Tabs", cat: "Buttons", k: "tabs" },
  { when: "2 weeks ago", title: "Layered Drawer Menu", cat: "Navigation", k: "drawer" },
];

export const PLATFORM = {
  title: "The platform",
  scribble: "( The Shed )",
  p: "Made by two developers who ship award-winning sites, the shed hands you the techniques, components, code and tooling behind their client work. Copy it, bend it, ship it.",
  bottom: "We built Toolshed so creative developers spend less time rebuilding and more time shipping.",
  btn: "About the Shed",
};

export const SHED_CATS: [number, string][] = [
  [18, "Utilities & Scripts"], [16, "Scroll Animations"], [15, "Buttons"], [12, "Video & Audio"], [11, "Sliders & Marquees"],
  [10, "Cursor Animations"], [9, "Gimmicks"], [7, "Hover Interactions"], [6, "Navigation"], [6, "Sections & Layouts"],
];

export const SHED_CARDS: { t: string; k: MockKind | "photo"; img?: string; tag?: string }[] = [
  { t: "Horizontal Scroll Sections", k: "photo", img: "m1.jpg", tag: "New" },
  { t: "Opening Hours Table", k: "hours", tag: "New" },
  { t: "3D Tilt Hover", k: "tilt" },
  { t: "Split Text Intro", k: "split" },
  { t: "Crisp Page Loader", k: "loader" },
  { t: "Logo Marquee", k: "marquee" },
];

export const TOOLKIT = {
  title: ["A growing toolkit for", "creative developers"],
  p: "Everything below comes with one membership:",
};

export type Product = { id: string; tab: string; title: string; p: string; theme: "dark" | "lime" | "purple" | "light" | "coral"; vis: string };
export const PRODUCTS: Product[] = [
  { id: "shed", tab: "The Shed", title: "The Shed", p: "Our ever-growing dashboard stocked with ready-to-use components.", theme: "dark", vis: "dash" },
  { id: "course", tab: "Scroll Course", title: "Scroll Course", p: "Learn to build scroll stories that make a site feel directed, step by step.", theme: "lime", vis: "course" },
  { id: "buttons", tab: "Buttons", title: "Button Pack", p: "Ninety accessible buttons with hover moves you can paste in seconds.", theme: "dark", vis: "buttons" },
  { id: "easings", tab: "Easings", title: "Easings", p: "Copy-ready curves for CSS and GSAP, tuned by feel, named by mood.", theme: "light", vis: "easings" },
  { id: "icons", tab: "Icons", title: "Icon Library", p: "A tidy set of crisp, scalable icons drawn on one grid.", theme: "dark", vis: "icons" },
  { id: "community", tab: "Community", title: "Community", p: "Meet the people who care about great websites as much as you do.", theme: "purple", vis: "faces" },
];

export const WHY = {
  scribble: "Why Toolshed?",
  title: "Sharpen your craft and join a crew of developers who care about great websites as much as you do.",
  rows: [
    ["Ship faster, ship better", "Every resource saves you an afternoon of rebuilding. Each one comes from a real client project, so you can spend your time on the parts that make a site yours."],
    ["Speed up every build", "These are not watered-down templates. Each piece is fast, flexible and production-ready, so the polish stays in and the deadline stays put."],
    ["A shed that keeps growing", "New resources, recipes and techniques land every week. The shed grows with you, so your toolkit never goes stale."],
  ] as [string, string][],
  trusted: ["Trusted by", "busy studios"],
  logos: ["Northwind", "pixelmoss", "HALCYON", "Brightfold", "kiteline", "ODDFORM", "Verdant/", "lumen.co"],
};

export const REVIEWS = [
  { h: "Toolshed helped me say yes to briefs I used to turn down", p: "Within a few months I had shipped my first award-nominated site and won two clients I had been chasing for a year. The resources are clear, fast and easy to adapt, and the community made learning the hard parts feel normal.", name: "Ines Carvalho", role: "Creative developer", img: "a3.jpg", city: "Lisbon", lat: 38.7, lon: -9.1 },
  { h: "The cleanest motion code I have worked with", p: "I open the shed before I open a blank file now. Every component is written like someone will have to maintain it later, which is exactly what my team needed.", name: "Joon Park", role: "Frontend lead", img: "a4.jpg", city: "Seoul", lat: 37.5, lon: 127 },
  { h: "It feels like a senior dev sitting next to you", p: "The course explained scroll timing in a way that finally clicked. I rebuilt my portfolio in a weekend and the enquiries changed the week after.", name: "Adaeze Okafor", role: "Freelance designer", img: "a11.jpg", city: "Lagos", lat: 6.5, lon: 3.4 },
  { h: "Worth it for the easings alone", p: "Small details are what clients notice. Having tuned curves and buttons ready to paste lets our studio spend the budget on the ideas instead.", name: "Liam Fraser", role: "Studio owner", img: "a10.jpg", city: "Toronto", lat: 43.7, lon: -79.4 },
  { h: "My go-to place for anything that moves", p: "Whether it is a marquee, a cursor or a page transition, the answer is usually already in the shed, documented and ready.", name: "Priya Raman", role: "Webflow developer", img: "a9.jpg", city: "Melbourne", lat: -37.8, lon: 145 },
];

export const PRICING = {
  title: "Everything you need in one membership",
  scribble: ["Save 20%", "per seat"],
  solo: { tag: "1 seat", name: "Solo", a: 19, q: 24, per: "Per month, billed", cta: "Become a member" },
  team: { tag: "Min 2 seats", name: "Team", a: 15, q: 19, per: "Per seat/month, billed", cta: "Sign up your team", scribble: ["Save an extra", "20% per seat!"] },
  count: 236,
};

export type SiteMock = { name: string; handle: string; used: number; kind: string; res: string[] };
export const SHOWCASE: SiteMock[] = [
  { name: "Ledgerly", handle: "@nadia.builds", used: 4, kind: "ledger", res: ["Falling Shapes Physics", "Variable Font Hover", "Radial Card Marquee", "3D Card Stack"] },
  { name: "Brindle Club", handle: "@studio.oslo", used: 3, kind: "club", res: ["Text Scramble Reveal", "Magnetic Buttons", "Crisp Page Loader"] },
  { name: "Fieldnote", handle: "@heyrafa", used: 5, kind: "field", res: ["Split Text Intro", "Sticky Card Stack", "Logo Marquee", "Image Trail Cursor", "Scroll Timeline"] },
  { name: "Orbit Records", handle: "@kitwu", used: 2, kind: "orbit", res: ["Rolling Counter", "Mega Menu Slide"] },
  { name: "Kiln Studio", handle: "@makers.of.kiln", used: 3, kind: "kiln", res: ["Hover Card Stack", "Column Grid Reveal", "Elastic Tabs"] },
  { name: "Saltwater", handle: "@juno.dev", used: 4, kind: "salt", res: ["Horizontal Scroll Sections", "Opening Hours Table", "3D Tilt Hover", "Command Palette"] },
  { name: "Northbound", handle: "@otto.k", used: 2, kind: "north", res: ["Layered Drawer Menu", "Image Glitch Effect"] },
  { name: "Pomelo", handle: "@sunnyside.web", used: 3, kind: "pomelo", res: ["Multi Step Form", "Split Text Intro", "Magnetic Buttons"] },
];

export const TRY = { tag: "Try for free", pre: "Want a taste first?", title: "Try the Free Toolshed", btn: "Open the demo", scribble: ["Try 20", "tools for free"] };

export const FOOTER = {
  news: "Get the Toolshed newsletter",
  cols: [
    { h: "Product", links: [["The Shed"], ["Scroll Course"], ["Button Pack", "New"], ["Icon Library"], ["Community"], ["Easings", "New", "dim"]] },
    { h: "Community", links: [["Showcase"], ["About Toolshed"], ["Updates"]] },
    { h: "Membership", links: [["Collection"], ["Pricing"], ["FAQs"], ["Support"]] },
  ] as { h: string; links: string[][] }[],
  legal: ["Licensing", "Terms", "Privacy", "Cookies"],
  note: "Design replica of osmo.supply for study. Toolshed is fictional; all names, reviews, prices and copy are sample content.",
};

export const MENU = {
  products: [["The Shed"], ["Scroll Course"], ["Button Pack", "New"], ["Community"]],
  explore: [["Toolshed Showcase"], ["Collection", "236"], ["Pricing"]],
  small: [["Icon Library"], ["Easings", "New"]],
};

export const FACES = ["a2.jpg", "a3.jpg", "a4.jpg", "a6.jpg", "a8.jpg", "a9.jpg", "a10.jpg", "a11.jpg", "a18.jpg"];
