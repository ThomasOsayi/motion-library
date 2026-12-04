import type { WatchOpts } from "@/lib/patterns/watch-3d";

export type RoomKind = "hall" | "orbits" | "hoops" | "sheets" | "night" | "ribbons" | "arches" | "pillars" | "trio";

export type Chapter = {
  key: string;
  title: string[];          // title lines on the chapter screen
  room: RoomKind;
  theme: "light" | "dark";  // dark = dark text on a light room (nav dots, cursor)
  bg: string;               // fog / clear colour of the room
  wall: string;             // main surface colour
  accent: string;           // decor accent
  watch: WatchOpts;
  single: {
    title: string;
    intro: string;
    hTitle: string;
    hText: string;
    kTitle: string;
    kText: string;
    cta: string;
    pieces: string[];
  };
};

export const BRAND = "Maison Orrery";
export const EVENT = ["HOURS", "& ORBITS"];

export const INTRO = {
  presents: "Presents",
  scroll: "Scroll",
  text: "At Maison Orrery, a watch is a small model of the sky: every hand a planet, every hour a turn of the heavens.",
};

export const CHAPTERS: Chapter[] = [
  {
    key: "celeste", title: ["Orbite", "Céleste"], room: "orbits", theme: "light", bg: "#d9c6ae", wall: "#e9dac6", accent: "#c9a464",
    watch: { metal: "gold", dial: "#f3ecdf", ink: "#3a3026", indices: "bars", complication: "moon", sub: "PHASE DE LUNE", strap: "#5a3d28" },
    single: {
      title: "Orbite Céleste: a sky that fits on the wrist",
      intro: "The Orbite Céleste began as a sketch of the brass orrery that stands in our workshop window. Its moon window turns once every lunar month, quietly, like the real one.",
      hTitle: "A moon that keeps its own time",
      hText: "The phase disc is hand painted in midnight lacquer and carries a moon in pale gold leaf. It needs one correction every hundred and twenty two years.",
      kTitle: "Turned, not stamped",
      kText: "Each case is turned from a solid gold bar on a rose engine lathe, then polished by hand in four passes until the flanks hold a reflection without a ripple.",
      cta: "The Orbite collection", pieces: ["Orbite Céleste 38", "Orbite Céleste 34", "Orbite Céleste Night", "Orbite Céleste Gold"],
    },
  },
  {
    key: "meridian", title: ["Meridian"], room: "hoops", theme: "light", bg: "#3a2416", wall: "#4b2e1c", accent: "#d6ad62",
    watch: { metal: "gold", dial: "#f6f1e6", ink: "#1e1a16", indices: "numerals", strap: "#1b1410", seconds: "#1e3a7a" },
    single: {
      title: "Meridian: the line where every day begins",
      intro: "Named after the line that splits the globe, the Meridian is our most classical watch. Open numerals, a slim case and nothing that does not tell the time.",
      hTitle: "A larger, calmer dial",
      hText: "For this edition the case grows to forty millimetres while the bezel narrows, so the dial reads larger without the watch feeling heavier on the wrist.",
      kTitle: "A movement made to measure",
      kText: "Calibre OR 12 was drawn around the case, not the other way round. Its rotor sits low and thin, which lets the Meridian keep a profile under eight millimetres.",
      cta: "The Meridian collection", pieces: ["Meridian 40", "Meridian 36", "Meridian Small Seconds", "Meridian Rose"],
    },
  },
  {
    key: "perihelion", title: ["Perihelion"], room: "sheets", theme: "light", bg: "#c9beb0", wall: "#d8cfc3", accent: "#8c8378",
    watch: { metal: "steel", dial: "#dfe1e3", ink: "#1f2226", indices: "mixed", complication: "smallSeconds", strap: "#1c1c1e", hands: "#1f2226", seconds: "#1f2226" },
    single: {
      title: "Perihelion: drawn closest to the sun",
      intro: "Perihelion is the moment an orbit comes nearest to its star. Our designers took it as a brief for a watch that reads at a glance, sketched in pencil long before any screen.",
      hTitle: "From the drawing board",
      hText: "More than two hundred sheets of studies hang in the atelier: dial weights, hand lengths, the angle of each numeral. The final watch keeps the honesty of those drafts.",
      kTitle: "A small seconds, set low",
      kText: "The seconds live in their own sub-dial at six, driven by a separate wheel so the central hands stay slim and the dial keeps its quiet symmetry.",
      cta: "The Perihelion collection", pieces: ["Perihelion Steel", "Perihelion Two Tone", "Perihelion Limited", "Perihelion 37"],
    },
  },
  {
    key: "nocturne", title: ["Nocturne", "Phase"], room: "night", theme: "light", bg: "#0b0b0d", wall: "#e9e6e1", accent: "#ffffff",
    watch: { metal: "steel", dial: "#16213b", dialEdge: "#0a0f1d", ink: "#e9e3d2", indices: "dots", complication: "moon", gems: true, strap: "#0f1424", hands: "#e9e3d2", seconds: "#c9a464", sub: "NOCTURNE" },
    single: {
      title: "Nocturne Phase: a watch for the hour after dark",
      intro: "Some hours are best read by moonlight. The Nocturne Phase pairs a deep blue sunburst with a moon disc and a bezel that catches the smallest light in the room.",
      hTitle: "Forty eight stones, one ring of light",
      hText: "Each stone is set by hand in its own claw, then the bezel is checked under a single lamp so that the ring sparkles evenly from every angle.",
      kTitle: "Blue that changes with the light",
      kText: "The dial is cut in a sunburst before seven coats of blue are laid down. In daylight it reads navy, under a lamp it shifts almost to black.",
      cta: "The Nocturne collection", pieces: ["Nocturne Phase 38", "Nocturne Phase Set", "Nocturne Steel", "Nocturne Small"],
    },
  },
  {
    key: "equinoxe", title: ["Equinoxe"], room: "ribbons", theme: "light", bg: "#d8d2c8", wall: "#ece8e1", accent: "#d4ab5f",
    watch: { metal: "gold", dial: "#141210", ink: "#e6d3a6", indices: "dots", gems: true, strap: "#141210", hands: "#e6c88a", seconds: "#e6c88a" },
    single: {
      title: "Equinoxe: day and night in perfect balance",
      intro: "Twice a year the day and the night are exactly the same length. Equinoxe answers with a lacquered black dial set inside a bright ring of gold and stones.",
      hTitle: "Gold that seems to move",
      hText: "The ribbons that surround the watch in our gallery are cast from the same alloy as its case: a warm yellow gold with a touch of copper.",
      kTitle: "Lacquer, fired five times",
      kText: "Grand feu lacquer is applied in thin layers, each fired at high temperature. One dial in three survives the process without a single mark.",
      cta: "The Equinoxe collection", pieces: ["Equinoxe Gold", "Equinoxe Set", "Equinoxe Lacquer", "Equinoxe 33"],
    },
  },
  {
    key: "halo", title: ["Halo", "Joaillerie"], room: "arches", theme: "light", bg: "#e6d7c8", wall: "#f1e6da", accent: "#d99c82",
    watch: { metal: "rose", dial: "#f3e1d8", ink: "#6b4436", indices: "bars", gems: true, gemColor: "#fff6f0", strap: "#e9d3c6", hands: "#6b4436", seconds: "#6b4436" },
    single: {
      title: "Halo Joaillerie: the jeweller's watch",
      intro: "Halo is where our watchmakers and our setters share a bench. A rose gold case, a blush dial and a full circle of stones that frames the hour like a halo.",
      hTitle: "Arches of light",
      hText: "The collection takes its rhythm from the arcades of our first atelier, where the light came in through tall arched windows over the benches.",
      kTitle: "Set by eye",
      kText: "Our setters choose every stone by eye from a tray of hundreds, matching tone and fire before a single claw is raised.",
      cta: "The Halo collection", pieces: ["Halo 32 Rose", "Halo 28 Set", "Halo Pearl", "Halo Mini"],
    },
  },
  {
    key: "aphelion", title: ["Aphelion"], room: "pillars", theme: "light", bg: "#cbd0c6", wall: "#e3e4dc", accent: "#41594a",
    watch: { metal: "steel", dial: "#2f4a3c", dialEdge: "#1a2a22", ink: "#ece6d6", indices: "bars", strap: "#2a2a26", hands: "#ece6d6", seconds: "#d4ab5f", sub: "AUTOMATIQUE" },
    single: {
      title: "Aphelion: the farthest point, the longest journey",
      intro: "At aphelion a planet is as far from its star as it will ever be. Our steel traveller for long journeys, with a forest green dial and a case built to be worn every day.",
      hTitle: "Steel, brushed and polished",
      hText: "Brushed flanks hide the marks of daily life while the polished bevels keep the case bright. Seventy hours of power let it rest a weekend and still run on Monday.",
      kTitle: "Green from the garden",
      kText: "The dial colour was matched to the cypress trees outside the atelier, then deepened at the edge so the hands stand out in any light.",
      cta: "The Aphelion collection", pieces: ["Aphelion 39 Green", "Aphelion 39 Silver", "Aphelion GMT", "Aphelion 36"],
    },
  },
  {
    key: "icons", title: ["The Icons"], room: "trio", theme: "light", bg: "#d9cbb8", wall: "#ebe0d1", accent: "#c9a464",
    watch: { metal: "gold", dial: "#efe6d6", ink: "#3a3026", indices: "numerals", strap: "#4a3424" },
    single: {
      title: "The Icons: three shapes of time",
      intro: "Every Maison has a handful of watches it returns to again and again. Ours share a round case, an honest dial and a crown you can wind without looking.",
      hTitle: "Variations on a circle",
      hText: "The circle never goes out of fashion. This year it comes in three sizes, three metals and three dials, each one a new reading of the same idea.",
      kTitle: "Built to be handed down",
      kText: "Every icon leaves the atelier with a service book and a promise: we will repair it, whatever its age, for as long as the Maison exists.",
      cta: "All the icons", pieces: ["Icon Gold 38", "Icon Steel 36", "Icon Rose 34", "Icon Night 38"],
    },
  },
];

export const COMMUNITY = {
  title: ["Join the", "Orrery Circle"],
  text: "A meeting place for people who love slow, careful watchmaking, where the Maison shares studio notes and early news.",
  handle: "@MAISONORRERY",
};

export const NOTE = "Design replica of cartier-waw-0225.dev.60fps.fr for study. Maison Orrery is fictional; all names, prices and copy are sample content.";
