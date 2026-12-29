// Harbour Table Fortnight: every restaurant, chef, recipe, date and partner here is an invented sample.

export const IMG = "/harbourtable/";

export const NAV_A = ["History of the table", "Kitchens", "Restaurants"];
export const NAV_B = ["The fortnight", "Recipes", "Interviews + Stories", "Contact"];

export const DATES = { from: "06.03", to: "21.03" };

export const C = {
  green: "#a9b791",
  sand: "#f2d69c",
  pink: "#ce8dbd",
  lilac: "#b69aec",
  taupe: "#9f8d88",
  red: "#d85a45",
  cream: "#e6e1dd",
};

export type Kitchen = { name: string; img: string; side: "left" | "right"; label: string };
export const KITCHENS: Kitchen[] = [
  { name: "Harbourside", img: "k-harbour.jpg", side: "left", label: C.lilac },
  { name: "Island", img: "k-island.jpg", side: "right", label: C.sand },
  { name: "Hill Country", img: "k-hill.jpg", side: "left", label: C.lilac },
  { name: "Smokehouse", img: "k-smoke.jpg", side: "right", label: C.sand },
  { name: "Market Garden", img: "k-garden.jpg", side: "left", label: C.lilac },
  { name: "Fishermen's", img: "k-fisher.jpg", side: "right", label: C.sand },
  { name: "Old Quarter", img: "k-quarter.jpg", side: "left", label: C.lilac },
  { name: "Bakers' Row", img: "k-bakers.jpg", side: "right", label: C.sand },
];

const TRI = [C.green, C.taupe, C.lilac, C.pink, C.green, C.sand, C.lilac, C.red];
const HOST_LIST: [string, number][] = [
  ["Anchor Hill", 2], ["Bell Buoy", 5], ["Breakwater", 0], ["Brine & Ember", 3], ["Cobble Kitchen", 6], ["Copper Kettle", 7],
  ["Driftwood", 1], ["Dry Dock Diner", 3], ["Fenwick's Oyster Bar", 5], ["Ferryman", 0], ["Gull House", 4], ["Harbourmaster's Table", 6],
  ["Kelp & Co", 4], ["Lantern Quay", 0], ["Low Tide", 5], ["Mariner's Rest", 2], ["Mollusc Club", 5], ["Netmender's", 1],
  ["Old Customs House", 6], ["Pierhead", 0], ["Pilot Cutter", 5], ["Quayside Bakehouse", 7], ["Rope Walk", 2], ["Saltpan Bistro", 1],
  ["Sea Lavender", 4], ["Signal Station", 3], ["Smack & Sail", 0], ["The Bollard", 6], ["The Tarred Rope", 3], ["Tidewater Grill", 2], ["Wharf No. 9", 7],
];
export const HOSTS = HOST_LIST.map(([name, k], i) => ({ name, kitchen: KITCHENS[k].name, tri: TRI[i % TRI.length] }));

export const RECIPES = [
  { title: "Poached cod in fennel broth with sea herbs", img: "r-cod.jpg", bg: C.green },
  { title: "Prawn and rice pot with lime, chilli and coriander", img: "r-prawn.jpg", bg: C.cream },
  { title: "Harbour linguine with mussels, tomato and garlic crumbs", img: "r-linguine.jpg", bg: C.sand },
  { title: "Grilled bavette with rosemary chips and green sauce", img: "r-bavette.jpg", bg: C.pink },
];

export const CHEFS = [
  { name: "Tomas Brennick", img: "chef-1.jpg" },
  { name: "Ines Varga and Olly Marsh", img: "chef-2.jpg" },
  { name: "Davi Okonjo", img: "chef-3.jpg" },
];

export const POCKET = ["p-1.jpg", "p-2.jpg", "p-3.jpg", "p-4.jpg", "p-5.jpg"];

export const PARTNERS = ["Saltmere Harbour Board", "Coastal Kitchens Guild", "Saltmere Fish Market"];
