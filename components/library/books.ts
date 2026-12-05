// Shelf data for the library index: which wing each replica sits in and how its spine looks.
// New replicas fall back to a wing guessed from their category and a colour hashed from the slug,
// so adding to lib/library.ts is all it takes to shelve a new book.

export type SpineStyle = "serif" | "cond" | "display" | "sans" | "type";
export type Spine = { bg: string; ink: string; font: SpineStyle; band?: string };

export const WINGS = [
  { id: "food", name: "Food & Drink" },
  { id: "local", name: "Local Services & Health" },
  { id: "stay", name: "Hospitality & Property" },
  { id: "shop", name: "Commerce & Product" },
  { id: "soft", name: "Software & Finance" },
  { id: "lux", name: "Luxury & Machines" },
  { id: "culture", name: "Culture & Institutions" },
] as const;
export type WingId = (typeof WINGS)[number]["id"];

const WING_OF: Record<string, WingId> = {
  castell: "culture", ridgeback: "shop", moko: "culture", thinkwell: "soft", nullpoint: "soft",
  kinetica: "soft", apotheka: "local", toolshed: "soft", bonebox: "culture", frostline: "soft",
  nook: "food", brava: "food", volpe: "food", vellara: "food", avelar: "food", bellino: "food",
  calder: "local", forma: "local", kestrel: "local", evermore: "local", wren: "local", mirabel: "local",
  velaro: "stay", mareka: "stay", olea: "stay",
  homeroom: "shop", umbra: "shop", lindgren: "shop", pello: "shop", holdup: "shop", kiteframe: "shop",
  margin: "soft", dockline: "soft", kova: "soft", relay: "soft", floe: "soft",
  atelier: "lux", orrery: "lux", paddock: "lux", tessel: "lux",
  arden: "culture", halvorsen: "culture", alder: "culture", brightside: "culture", halberg: "culture", osayi: "culture",
  voltbun: "food",
  ondina: "stay",
  anvl: "local",
  baseline: "local",
  northstead: "stay",
  hazel: "food",
  goblin: "shop",
  vennholt: "food",
  tuned: "food",
  rally: "local",
  ninety: "stay",
  clara: "stay",
  halflight: "lux",
  ashgrove: "culture",
  quarry: "lux",
  picaro: "food",
  neel: "food",
  bosco: "shop",
  lookout: "culture",
  vecindad: "culture",
  fadeline: "local",
  chezlune: "food",
  linde: "stay",
  abstainer: "food",
  verity: "local",
  solano: "stay",
  lumea: "lux",
  vesper: "local",
  amani: "stay",
  gravelwood: "culture",
  wagtail: "local",
  fanfare: "culture",
  stillhour: "local",
  juniper: "stay",
  solaria: "stay",
  ashcreek: "food",
  chomp: "food",
  noravale: "soft",
  bellbird: "local",
  vitalo: "soft",
  kakaw: "food",
  nalu: "food",
  cardon: "food",
  sparkway: "local",
  suds: "local",
  haulwell: "local",
  aerie: "local",
  ridgeline: "local",
};

export function wingOf(slug: string, category: string): WingId {
  if (WING_OF[slug]) return WING_OF[slug];
  const c = category.toLowerCase();
  if (/food|drink|restaurant|caf|coffee|wine|bar/.test(c)) return "food";
  if (/health|dental|clinic|salon|barber|beauty|fitness|local/.test(c)) return "local";
  if (/hotel|hospitality|estate|apartment|lodge|stay/.test(c)) return "stay";
  if (/commerce|store|shop|product|fashion|furniture/.test(c)) return "shop";
  if (/saas|software|app|fintech|ai/.test(c)) return "soft";
  if (/luxury|automotive|watch|industrial/.test(c)) return "lux";
  return "culture";
}

const SPINES: Record<string, Spine> = {
  castell: { bg: "#f7f8f3", ink: "#3d3530", font: "cond", band: "#7a6f66" },
  ridgeback: { bg: "#271c13", ink: "#d0ad92", font: "display", band: "#7b553b" },
  moko: { bg: "#fbb035", ink: "#3a1e1e", font: "display", band: "#935050" },
  thinkwell: { bg: "#8bd661", ink: "#132a0c", font: "sans" },
  nullpoint: { bg: "#e3fbf6", ink: "#1f3a33", font: "type", band: "#a8c1b3" },
  kinetica: { bg: "#1a1a18", ink: "#e8e6df", font: "type", band: "#535750" },
  apotheka: { bg: "#09543d", ink: "#e7efe9", font: "serif", band: "#b1c0bd" },
  toolshed: { bg: "#f4f4f4", ink: "#1e1e1e", font: "sans", band: "#ccf9ae" },
  bonebox: { bg: "#222230", ink: "#d8d6e4", font: "cond", band: "#7d7b8c" },
  frostline: { bg: "#000000", ink: "#f0e4ee", font: "sans", band: "#2c1c29" },
  atelier: { bg: "#1c1c1e", ink: "#d8c08a", font: "display", band: "#d8c08a" },
  margin: { bg: "#e9e5dc", ink: "#1d1d1d", font: "sans" },
  floe: { bg: "#bcd3e3", ink: "#14324a", font: "serif" },
  osayi: { bg: "#111", ink: "#f1efe9", font: "cond", band: "#e9e778" },
  homeroom: { bg: "#d9c3a5", ink: "#3a2a1c", font: "serif" },
  dockline: { bg: "#1e3a5f", ink: "#f2f2ee", font: "cond", band: "#f6b73c" },
  kiteframe: { bg: "#ff4f2e", ink: "#111", font: "cond" },
  velaro: { bg: "#efe6d6", ink: "#6b4f2e", font: "display", band: "#b89a6a" },
  calder: { bg: "#dfe9e6", ink: "#20453f", font: "serif" },
  mirabel: { bg: "#f2d7d3", ink: "#7a3d3a", font: "display" },
  nook: { bg: "#f4c430", ink: "#2a1a0a", font: "cond" },
  forma: { bg: "#151515", ink: "#c8ff3c", font: "cond", band: "#c8ff3c" },
  brava: { bg: "#d4342a", ink: "#fff3e0", font: "display" },
  halberg: { bg: "#23312b", ink: "#e7dcc5", font: "serif", band: "#b8995a" },
  alder: { bg: "#3e5c3a", ink: "#f4efe0", font: "serif", band: "#e2c56b" },
  kova: { bg: "#6f4cff", ink: "#fff", font: "sans" },
  brightside: { bg: "#ff8fc7", ink: "#24124a", font: "cond", band: "#ffe14d" },
  umbra: { bg: "#0d0d0d", ink: "#f2f2f2", font: "cond" },
  volpe: { bg: "#5a1f2a", ink: "#ead9b8", font: "display", band: "#c9a45a" },
  tessel: { bg: "#8b9097", ink: "#111", font: "type" },
  arden: { bg: "#2a2633", ink: "#f0e6d0", font: "serif", band: "#c94b3a" },
  vellara: { bg: "#0f2d2a", ink: "#e9d7a8", font: "display", band: "#e9d7a8" },
  lindgren: { bg: "#e7e2d7", ink: "#2b2b2b", font: "sans" },
  halvorsen: { bg: "#3a2e24", ink: "#efe2c9", font: "serif", band: "#a8834f" },
  relay: { bg: "#e0ded2", ink: "#292919", font: "display", band: "#7b5cff" },
  orrery: { bg: "#7a1e2b", ink: "#f2dfb2", font: "display", band: "#e0c27a" },
  kestrel: { bg: "#ff6128", ink: "#0b0b0b", font: "serif" },
  avelar: { bg: "#2b1912", ink: "#f6e2c9", font: "cond", band: "#d81f2a" },
  mareka: { bg: "#f5eee6", ink: "#55692a", font: "serif", band: "#2a5b9b" },
  pello: { bg: "#b5a3e8", ink: "#2f2f2d", font: "sans" },
  paddock: { bg: "#141414", ink: "#e4f53c", font: "sans", band: "#e4f53c" },
  bellino: { bg: "#d8312f", ink: "#f6ead6", font: "display" },
  evermore: { bg: "#f6f0e7", ink: "#dd5b33", font: "serif" },
  holdup: { bg: "#d7f23c", ink: "#183a10", font: "cond" },
  olea: { bg: "#13150c", ink: "#f3e8c9", font: "display" },
  wren: { bg: "#2e4a3b", ink: "#f3e1e2", font: "display", band: "#7a2e3f" },
  voltbun: { bg: "#12220f", ink: "#cfea3d", font: "display", band: "#f3c6dd" },
  ondina: { bg: "#5a3a28", ink: "#e9d7b4", font: "display", band: "#c9a96e" },
  anvl: { bg: "#121211", ink: "#ff5b1f", font: "cond", band: "#ff5b1f" },
  baseline: { bg: "#f3efe7", ink: "#12120f", font: "sans", band: "#17322a" },
  northstead: { bg: "#1a1a1b", ink: "#e3c5a0", font: "sans", band: "#b88a5a" },
  hazel: { bg: "#e4a62f", ink: "#2b1a0e", font: "serif", band: "#8e1f2f" },
  goblin: { bg: "#6b3a1f", ink: "#7ee03a", font: "display", band: "#f6e3b4" },
  vennholt: { bg: "#da291c", ink: "#fffaf2", font: "cond", band: "#161515" },
  tuned: { bg: "#c8102e", ink: "#f7f0e2", font: "serif", band: "#f2c230" },
  rally: { bg: "#0e0e0d", ink: "#f4f3ef", font: "cond", band: "#b54a24" },
  ninety: { bg: "#1f2a44", ink: "#eceae6", font: "cond", band: "#ff7a1a" },
  clara: { bg: "#3a8197", ink: "#eeebe4", font: "cond", band: "#a0efe9" },
  halflight: { bg: "#ede6d6", ink: "#2a2725", font: "serif", band: "#2a2725" },
  ashgrove: { bg: "#04080a", ink: "#f1f0ee", font: "serif", band: "#7fd4a0" },
  quarry: { bg: "#080808", ink: "#c9ced4", font: "sans", band: "#c9ced4" },
  picaro: { bg: "#b5123a", ink: "#f2ece1", font: "display", band: "#fbb81c" },
  neel: { bg: "#0d1640", ink: "#d8b46a", font: "serif", band: "#d8b46a" },
  bosco: { bg: "#0f1a10", ink: "#f3efe6", font: "serif", band: "#bdd6ea" },
  lookout: { bg: "#ffffff", ink: "#000000", font: "type", band: "#000000" },
  vecindad: { bg: "#ece7df", ink: "#0b0b0b", font: "cond", band: "#3a86ff" },
  fadeline: { bg: "#0d0d0d", ink: "#f2f2f2", font: "cond", band: "#d9d9d9" },
  chezlune: { bg: "#f6f1e3", ink: "#1a2e18", font: "serif", band: "#e2913a" },
  linde: { bg: "#0e1201", ink: "#fff0ca", font: "serif", band: "#bc6f45" },
  abstainer: { bg: "#0f0f0f", ink: "#ffffff", font: "cond", band: "#ff5aa5" },
  verity: { bg: "#2c1910", ink: "#ebe6d9", font: "sans", band: "#858078" },
  solano: { bg: "#d93636", ink: "#ecffb3", font: "cond", band: "#570007" },
  lumea: { bg: "#050322", ink: "#e8e6df", font: "serif", band: "#e3d58e" },
  vesper: { bg: "#f7e4e8", ink: "#824953", font: "serif", band: "#355342" },
  amani: { bg: "#5c6e21", ink: "#f6efea", font: "serif", band: "#373f1d" },
  gravelwood: { bg: "#cca7e4", ink: "#15663c", font: "display", band: "#b9efc8" },
  wagtail: { bg: "#ffffff", ink: "#373f4d", font: "serif", band: "#f04ea6" },
  fanfare: { bg: "#eae3dc", ink: "#1e1e1e", font: "sans", band: "#e0ff98" },
  stillhour: { bg: "#f0ece6", ink: "#111111", font: "serif", band: "#ccbb99" },
  juniper: { bg: "#17231f", ink: "#f4f1ea", font: "serif", band: "#52615c" },
  solaria: { bg: "#a2b8c6", ink: "#ffffff", font: "serif", band: "#54452f" },
  ashcreek: { bg: "#3b1013", ink: "#e5240a", font: "cond", band: "#e5240a" },
  chomp: { bg: "#f91814", ink: "#f5e3cd", font: "display", band: "#ffd750" },
  noravale: { bg: "#f6f6f0", ink: "#474040", font: "serif", band: "#fdb022" },
  bellbird: { bg: "#415b41", ink: "#ffffff", font: "cond", band: "#91b536" },
  vitalo: { bg: "#1f2025", ink: "#ffffff", font: "sans", band: "#ff9500" },
  kakaw: { bg: "#2f1b12", ink: "#fff4e3", font: "display", band: "#c2db6f" },
  nalu: { bg: "#463721", ink: "#ffe386", font: "cond", band: "#ece2b1" },
  cardon: { bg: "#c76a55", ink: "#f8f2e5", font: "cond", band: "#779580" },
  sparkway: { bg: "#fed346", ink: "#1b1a1a", font: "sans", band: "#d7edf5" },
  suds: { bg: "#00843d", ink: "#ffc400", font: "display", band: "#7d00b7" },
  haulwell: { bg: "#233152", ink: "#16d3a9", font: "sans", band: "#6994f4" },
  aerie: { bg: "#1e6b66", ink: "#fef9f3", font: "serif", band: "#ff7b5e" },
  ridgeline: { bg: "#24262b", ink: "#ede9e2", font: "serif", band: "#ac9376" },
};

export function spineOf(slug: string): Spine {
  if (SPINES[slug]) return SPINES[slug];
  let h = 0; for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { bg: `hsl(${h % 360} 38% 34%)`, ink: "#f3ead6", font: (["serif", "cond", "display", "sans"] as SpineStyle[])[h % 4] };
}

// stable pseudo-random per slug, 0..1
export function rand(slug: string, n = 1) {
  let h = 2166136261 ^ n; for (const c of slug) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 1000) / 1000;
}
