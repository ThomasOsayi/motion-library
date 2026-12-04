// Forma Club: fictional premium gym and wellness club chain. All names, clubs, classes and copy are sample content.
const P = "/forma/";

export const BRAND = "Forma";
export const CITIES = "London, Leeds, Bristol and Leith";

export type HeroSlide = {
  id: string;
  kind: "band" | "split" ;
  word: string;
  band: string; // band colour
  ink: string;
  img: string;
  blur?: string;
  callout: string;
  badge?: [string, string];
  note?: string;
  centre?: [string, string];
  cta?: string;
};

export const HERO: HeroSlide[] = [
  { id: "winter", kind: "band", word: "New Year Pass", band: "#ffe000", ink: "#161003", img: P + "hero-rope.jpg", callout: CITIES, badge: ["Zero", "Joining fee"], note: "Only until 31 December" },
  { id: "start", kind: "split", word: "New Year Pass", band: "#ffe000", ink: "#161003", img: P + "hero-yoga.jpg", blur: P + "hero-yoga-blur.jpg", callout: CITIES, centre: ["The best time to start", "is before January"], cta: "Join" },
  { id: "daily", kind: "band", word: "Train every day", band: "#b76eff", ink: "#ffffff", img: P + "hero-group.jpg", callout: "06:00 to 23:00", note: "At your Forma club" },
];

export const GRID = ["g01", "g02", "g03", "g04", "g05", "g06", "g07", "g08", "g09", "g10", "g11", "g12", "g13", "g14", "g15", "g16"].map((n) => P + n + ".jpg");
// desktop slots on a 10-column grid (col, row; row 3 = bottom line) for the scattered photos, like a loose contact sheet
export const GRID_SLOTS: [number, number][] = [
  [0, 0], [1, 0], [3, 0], [4, 0], [6, 0], [8, 0],
  [1, 1], [7, 1], [9, 1],
  [2, 3], [4, 3], [6, 3], [8, 3], [0, 3], [5, 1.4], [3, 1],
];

export const AMENITIES = ["Heated indoor pool", "Sauna, steam room and hot tub", "Strength and cardio floor", "Private reformer studio", "Group classes"];

export const FULLS = [
  { img: P + "f-pool.jpg", alt: "Indoor lap pool with lane ropes" },
  { img: P + "g05.jpg", alt: "Strength floor with racks and machines" },
  { img: P + "f-pool2.jpg", alt: "Long indoor pool under a skylight" },
  { img: P + "f-lockers.jpg", alt: "Steel lockers and benches" },
  { img: P + "g13.jpg", alt: "Reformer studio" },
];

export const CLASSES = [
  { name: "Ride 45", tag: "Cardio", img: P + "c-spin.jpg", side: "l" },
  { name: "Heavy Bag", tag: "Power", img: P + "c-box.jpg", side: "r" },
  { name: "Slow Flow", tag: "Mind", img: P + "c-yoga.jpg", side: "l" },
  { name: "Reformer", tag: "Core", img: P + "c-pilates.jpg", side: "r" },
  { name: "Rope Burn", tag: "HIIT", img: P + "c-ropes.jpg", side: "l" },
  { name: "Bell Club", tag: "Strength", img: P + "c-kettle.jpg", side: "r" },
  { name: "Swim Lab", tag: "Aqua", img: P + "c-swim.jpg", side: "l" },
];

export const SOCIAL = [
  { k: "IG", img: P + "s-1.jpg", label: "Instagram" },
  { k: "FB", img: P + "s-2.jpg", label: "Facebook" },
  { k: "YT", img: P + "s-3.jpg", label: "YouTube" },
  { k: "TK", img: P + "s-4.jpg", label: "TikTok" },
];

export const MENU = [
  { label: "Join Forma", hi: true },
  { label: "Home", dim: true },
  { label: "Clubs", more: true },
  { label: "Classes" },
  { label: "Training Hub" },
  { label: "Timetable" },
];

export const CLUBS = ["Forma Shoreditch", "Forma Canary Wharf", "Forma Leeds Dock", "Forma Bristol Harbour", "Forma Leith Shore"];

export const APP_ROWS = ["Book a class", "Today's plan", "Body scan results", "Coach chat", "Club check-in", "Guest passes"];
