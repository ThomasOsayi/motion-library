/* Dogear Book Club: fictional brand. Every title, author, price, offer and note below is sample copy. */

export type Art = "ring" | "type" | "moth" | "city" | "skull" | "planet" | "wave" | "house" | "leaf" | "key" | "eye" | "boat";
export type Cover = { title: string; author: string; art: Art; bg: string; fg: string; accent: string; face: "display" | "serif" | "hand" | "cond" };

export const NAV = ["All books", "Gifting", "Merch", "FAQ"];
export const LOGIN = "Log in / Join";
export const REGION = "Shopping from Canada?";

export const HERO = {
  title: "Unwrap stories worth staying up for",
  text: "The book club that folds the corners down for you. Pick up to 3 new hardcovers a month, sent to your door. Then read them, and talk about them.",
  cta: "Join the club",
  note: "Posting across the US & Canada",
  egg: "Psst. Fold a corner, never a spine.",
};

const C = (title: string, author: string, art: Art, bg: string, fg: string, accent: string, face: Cover["face"]): Cover => ({ title, author, art, bg, fg, accent, face });

export const BOOKS: { cover: Cover; card: string; ink: string; tags: { t: string; c: string; k: string }[]; title: string; text: string; rot: number }[] = [
  { cover: C("The Lighthouse Ledger", "Ines Marlow", "ring", "#8e1220", "#fff3e6", "#f2b636", "cond"), card: "#140b0c", ink: "#fff", tags: [{ t: "Thriller", c: "#3b308f", k: "#fff" }], title: "The Lighthouse Ledger", text: "A keeper's logbook lists one more ship than ever docked. A tight, salty mystery for one long evening.", rot: 1.8 },
  { cover: C("Salt & Sorrel", "Bea Okonkwo", "type", "#c9b8ee", "#1f2a6b", "#f6e65a", "display"), card: "#9986b7", ink: "#000", tags: [{ t: "Debut", c: "#1ce8ed", k: "#000" }, { t: "Literary", c: "#670a2e", k: "#fff" }], title: "Salt & Sorrel", text: "Two sisters inherit a seaside cafe and a recipe box full of secrets. Warm, sharp and very funny.", rot: -0.9 },
  { cover: C("Moth Hours", "Clement Ashby", "moth", "#241216", "#f6e3c4", "#c9894a", "serif"), card: "#f1f6de", ink: "#000", tags: [{ t: "Fantasy", c: "#9982de", k: "#fff" }, { t: "Gothic", c: "#9982de", k: "#fff" }], title: "Moth Hours", text: "In a town where the lamps never go out, a girl made of dusk goes looking for the dark.", rot: -0.35 },
  { cover: C("Mistletoe Merger", "Dana Fairweather", "city", "#1d4f8a", "#fffbe8", "#e5383b", "display"), card: "#275e1b", ink: "#fff", tags: [{ t: "Romance", c: "#ff008c", k: "#fff" }, { t: "Comedy", c: "#0e7cff", k: "#fff" }], title: "Mistletoe Merger", text: "Rival toy shop owners are forced to share one window display for the holidays. Sparks, glitter, sabotage.", rot: 1.3 },
  { cover: C("Seven Cold Nights", "Various authors", "skull", "#13234d", "#ffe9e9", "#ff3b47", "hand"), card: "#ed2630", ink: "#fff", tags: [{ t: "Horror", c: "#000", k: "#fff" }, { t: "Dogear Original", c: "#a4f6f8", k: "#000" }], title: "Seven Cold Nights", text: "A winter anthology of seven short, spooky stories, one for each night you can't sleep.", rot: -1.45 },
  { cover: C("Paper Planets", "Ruth Calloway", "planet", "#0f1b2d", "#ffd24a", "#fd48f2", "display"), card: "#f1b1db", ink: "#000", tags: [{ t: "Sci-fi", c: "#3b308f", k: "#fff" }], title: "Paper Planets", text: "A cartographer maps worlds that only exist while someone is reading about them.", rot: 2.2 },
  { cover: C("The Quiet Orchard", "Lotte Fenwick", "leaf", "#e9d9b4", "#2c3b1e", "#b5452b", "serif"), card: "#2c3b1e", ink: "#fff", tags: [{ t: "Historical", c: "#f9a220", k: "#000" }], title: "The Quiet Orchard", text: "1953, Somerset. An apple harvest, a missing letter and three generations who never talk about it.", rot: -1.1 },
];

export const BOOKS_HEAD = { title: "Our Dec picks", text: ["Fresh titles land on the 1st of every month.", "We like a good routine."], note: "Quiet debuts and loud new releases", sample: "Sample titles" };

export const STEPS = [
  { n: "Step #1", title: "Browse the drop", text: "On the 1st of every month we reveal 6 or 7 new titles. Watch our socials for early hints.", bg: "#1ce8ed" },
  { n: "Step #2", title: "Fill your box", text: "Pick up to 3 books per box. At least one has to come from this month's drop.", bg: "#fd48f2" },
  { n: "Step #3", title: "Meet it at the door", text: "Your box ships right away, in time for a slow weekend. Skip or pause any month.", bg: "#ffd24a" },
  { n: "Step #4", title: "Talk it through", text: "Post your stack and tag @dogearclub, or join the reading threads in the app.", bg: "#9982de" },
];
export const FLOW = { title: "How it works", note: "Think of us as your personal book scout", cta: "Become a member" };

export const BOX = { note: "Every box hides a bookmark for each book and a postcard you can trade in for credit!", title: ["Think", "inside", "the box."], small: "Made by readers, for readers", apps: ["Get the iPhone app", "Get the Android app"] };

export const GENRES = ["Horror", "Science Fiction", "Romance", "Thriller", "Literary Fiction", "Fantasy", "Gothic Fiction", "Historical Fiction", "Magical Realism", "Contemporary Fiction"];
export const GENRE_HEAD = { kicker: "Pick from", more: "and plenty more!", note: "A book for every kind of reader" };
/* four covers per genre (one per pop-out holder) */
export const GENRE_COVERS: Cover[][] = [
  [C("Hollow Pines", "M. Ferro", "skull", "#1b1b1b", "#f3e9d2", "#d7263d", "cond"), C("Who Knocks", "J. Abara", "eye", "#4a0d1a", "#ffe8d6", "#ffd24a", "hand"), C("Cellar Light", "N. Pike", "house", "#2a2f45", "#f0f0f0", "#ff6b35", "serif"), C("Bone Choir", "T. Wilde", "moth", "#0f0f0f", "#e0c8a8", "#a63d40", "serif")],
  [C("Orbit Debt", "K. Saito", "planet", "#091a33", "#8ff7ff", "#ffcc00", "display"), C("Ninth Moon", "A. Ruiz", "planet", "#2b0f4c", "#fff", "#1ce8ed", "cond"), C("Static Bloom", "P. Odu", "leaf", "#0a3d3d", "#d6fff6", "#fd48f2", "display"), C("Glass Tide", "R. Holm", "wave", "#123a6b", "#fff4cf", "#ff7aa2", "serif")],
  [C("Second Helpings", "L. Marsh", "city", "#ffb3c7", "#3a0d2e", "#ff3d68", "hand"), C("Wrong Platform", "E. Dunn", "city", "#ffe08a", "#1f3a93", "#e63946", "display"), C("Dear Neighbour", "S. Ono", "house", "#c6f1d6", "#16324f", "#ff5d8f", "hand"), C("Slow Waltz", "B. Kaur", "ring", "#3d1e6d", "#ffd6e7", "#ffb703", "serif")],
  [C("Night Ferry", "G. Lund", "boat", "#0b2027", "#f1f1f1", "#f2545b", "cond"), C("The Fourth Key", "H. Moss", "key", "#2d2d2d", "#ffd24a", "#ff4d4d", "cond"), C("Glasshouse", "O. Brandt", "eye", "#dfe7ec", "#1b1b1b", "#d62828", "display"), C("Low Tide", "C. Reyes", "wave", "#14213d", "#fca311", "#e5e5e5", "cond")],
  [C("Small Hours", "I. Novak", "leaf", "#f4ead5", "#5a3e2b", "#2a9d8f", "serif"), C("Borrowed Rooms", "Y. Haddad", "house", "#e76f51", "#fff8ec", "#264653", "serif"), C("The Long Table", "F. Grey", "type", "#fefae0", "#283618", "#bc6c25", "display"), C("Weather", "U. Lind", "wave", "#a8dadc", "#1d3557", "#e63946", "serif")],
  [C("Ember Crown", "D. Vale", "ring", "#2c0b3f", "#ffcf56", "#ff6f59", "serif"), C("Fox and Lantern", "W. Amos", "moth", "#123524", "#f7e8c5", "#e9b44c", "serif"), C("Thorn Atlas", "Q. Hale", "leaf", "#3b1f2b", "#f2d0a4", "#c03221", "cond"), C("Starling", "V. Ito", "planet", "#1b3a4b", "#fff", "#ffd24a", "hand")],
  [C("Black Veil", "M. Thorne", "moth", "#1a1423", "#e8d5b7", "#8c1c13", "serif"), C("Velvet Hall", "A. Crane", "house", "#3f0d12", "#f1e3cb", "#d4a373", "serif"), C("Ravenhurst", "E. Locke", "key", "#0d1b2a", "#e0e1dd", "#9d0208", "cond"), C("Pale Garden", "S. Moor", "leaf", "#d8e2dc", "#3d405b", "#81171b", "serif")],
  [C("The Ropewalk", "H. Penn", "boat", "#e9c46a", "#264653", "#9b2226", "serif"), C("Iron Bonnet", "K. Webb", "type", "#ffe5d9", "#432818", "#bb3e03", "cond"), C("Paper Empire", "J. Ruan", "ring", "#6a040f", "#ffe8d6", "#ffba08", "serif"), C("Last Telegram", "P. Stone", "key", "#f1faee", "#1d3557", "#e63946", "cond")],
  [C("Grandmother Rain", "L. Prado", "wave", "#2ec4b6", "#011627", "#ff9f1c", "hand"), C("House of Clocks", "R. Ilie", "house", "#fdf0d5", "#003049", "#c1121f", "serif"), C("Saltwater Bride", "N. Duarte", "boat", "#ffafcc", "#1b263b", "#ffc300", "hand"), C("The Lemon Year", "T. Arce", "planet", "#ffd60a", "#001d3d", "#ef476f", "display")],
  [C("Group Chat", "B. Lowe", "type", "#90e0ef", "#03045e", "#ff006e", "display"), C("Commute", "D. Ama", "city", "#ffbe0b", "#3a0ca3", "#fb5607", "display"), C("Soft Launch", "S. Park", "eye", "#ffc8dd", "#2b2d42", "#ef233c", "hand"), C("Rent Day", "M. Ochoa", "key", "#caffbf", "#1b4332", "#d00000", "cond")],
];

export const BENEFITS = { title: "Why Dogear?", labels: [
  { t: "Every genre", bg: "#ff008c", c: "#fff" },
  { t: "Free shipping", bg: "#f9a220", c: "#670a2e" },
  { t: "Fair prices", bg: "#9982de", c: "#fff" },
  { t: "Sturdy hardcovers", bg: "#1ce8ed", c: "#3b308f" },
  { t: "Hand-picked books", bg: "#857521", c: "#fff" },
] };

export const FAQ = { title: "Common questions", cta: "See every answer", items: [
  { q: "What does a membership cost, roughly?", a: "Boxes start at $19 for one hardcover and go up to $45 for three. Shipping is included and you can skip any month. (Sample prices.)" },
  { q: "Which countries does Dogear post to?", a: "Right now we post across the US and Canada. We are working on the UK next, so keep an eye on the newsletter." },
  { q: "How do I join the club?", a: "Make an account, pick your books before the 20th and we send your first box straight away. That is all there is to it." },
] };

export const GIFT = { curve: "A gift worth unfolding", text: "Give a membership and let them choose their own books. No guessing at their shelves. Order now and get an e-gift card to print out or forward right away. If you are lucky, they might lend you a copy.", cta: "Shop gifts", inbox: "Every box includes", extras: ["Bookmark", "Postcard", "Sticker", "Reading note"] };

export const BADGE = ["First box just $5 with code FOLDED (US only)", "First box just $5 with code FOLDED (US only)"];

export const CHOICE = { title: ["Members' Picks", "of the Year"], text: "Every year Dogear members vote for their favourite reads and we print a special edition of the winners. These titles won the most hearts over the last few years.", next: "Next vote opens Autumn 2027", years: [
  { y: "2027", cover: null as Cover | null, who: "" },
  { y: "2026", cover: C("Wolf Weather", "Rosa Achterberg", "moth", "#20232a", "#ffd9a0", "#c1272d", "cond") as Cover | null, who: "RA" },
  { y: "2025", cover: C("The Ferryman's Tab", "Idris Kalu", "boat", "#e85d2a", "#fff3d6", "#21295c", "serif") as Cover | null, who: "IK" },
  { y: "2024", cover: C("Neon Psalms", "Mae Whitlock", "city", "#14213d", "#ffe156", "#fd48f2", "display") as Cover | null, who: "MW" },
] };

export const EXCLUSIVE = { title: "Dogear Originals", text: ["Short story collections by Dogear writers.", "Only found in our boxes."], cards: [
  { cover: C("Seven Cold Nights", "Various authors", "skull", "#13234d", "#ffe9e9", "#ff3b47", "hand"), title: "Seven Cold Nights", text: "A winter companion to last year's Halloween collection, Twelve Small Hauntings.", authors: ["Ola Brant", "Kit Morrow", "Jun Sato", "Ada Pell", "Rui Matos", "Lena Voss", "Tom Ashe"], notes: ["\"Cosy for one page, terrifying the next.\" (editor's note)", "\"Read it with the lights on.\" (editor's note)"], frame: "#e8343c", bg: "#8ef1f4" },
  { cover: C("Twelve Small Hauntings", "Various authors", "eye", "#0d0d0d", "#ff3b47", "#ffd24a", "cond"), title: "Twelve Small Hauntings", text: "Our first original anthology: twelve stories, each short enough for one bus ride.", authors: ["Mira Holt", "Sam Oyelaran", "Pip Garnet", "Bo Lindqvist", "Nell Ward"], notes: ["\"Where the Originals began.\" (editor's note)", "\"Our most traded postcard.\" (editor's note)"], frame: "#000", bg: "#ffbdf9" },
] };

export const FOOTER = { mail: "Join our mailing list", placeholder: "Email address", submit: "Subscribe", links: ["Terms", "Privacy"], copy: "© 2026 Dogear Book Club (fictional).", note: "Design replica for the Motion Library. Fictional brand; titles, prices and copy are samples." };
