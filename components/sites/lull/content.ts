// LULL. is a fictional caffeine-free calm-focus drink. Every product, dose, stockist and press note here is a sample.

export type Flavor = {
  id: string; number: string; sku: string; name: string; descriptor: string; pair: string; pairCaps: string;
  moment: string; line: string; pitch: string; lead: string; bloom: string; deep: string; price: number;
};
export type Active = {
  id: string; name: string; pill: string; lines: string[]; latin: string; counter: string; text: string;
  source: string; role: string; mg: number; halo: string;
};

export const ACTIVES: Active[] = [
  { id: "theanine", name: "L-Theanine", pill: "L-THEANINE", lines: ["L-", "THEANINE"], latin: "Camellia sinensis", counter: "01 / 04",
    text: "An amino acid drawn from green tea that takes the edge off a busy head without slowing it down.",
    source: "Green tea leaf", role: "Settled attention", mg: 200, halo: "#B9D2D0" },
  { id: "balm", name: "Lemon Balm", pill: "LEMON BALM", lines: ["LEMON", "BALM"], latin: "Melissa officinalis", counter: "02 / 04",
    text: "A garden mint with a bright citrus smell, steeped for centuries to quieten a restless afternoon.",
    source: "Leaf extract", role: "Easing restlessness", mg: 400, halo: "#B6C9AE" },
  { id: "saffron", name: "Saffron", pill: "SAFFRON", lines: ["SAFFRON"], latin: "Crocus sativus", counter: "03 / 04",
    text: "A few threads of the autumn crocus, measured to the milligram, for a warmer and steadier mood.",
    source: "Stigma extract", role: "A brighter mood", mg: 28, halo: "#E3BC92" },
  { id: "gotu", name: "Gotu Kola", pill: "GOTU KOLA", lines: ["GOTU", "KOLA"], latin: "Centella asiatica", counter: "04 / 04",
    text: "A creeping marsh herb with coin-shaped leaves, long brewed by students the night before a test.",
    source: "Whole herb", role: "Clear recall", mg: 250, halo: "#C8B3C7" },
];
export const TOTAL_MG = ACTIVES.reduce((s, a) => s + a.mg, 0); // 878

export const FLAVORS: Flavor[] = [
  { id: "mist", number: "LULL.01", sku: "01", name: "Mist", descriptor: "signature", pair: "Pear & Sorrel", pairCaps: "PEAR · SORREL",
    moment: "For long afternoons", line: "For the stretch between lunch and the last email.",
    pitch: "The signature blend, poured over cold pressed pear and a sour edge of sorrel. Soft, dry and a little green, for work that wants you present and unhurried.",
    lead: "theanine", bloom: "#b9d2d0", deep: "#6f9894", price: 22 },
  { id: "glow", number: "LULL.02", sku: "02", name: "Glow", descriptor: "bright", pair: "Grapefruit & Ginger", pairCaps: "GRAPEFRUIT · GINGER",
    moment: "For early starts", line: "For mornings that want a lift and no crash.",
    pitch: "Pink grapefruit and fresh ginger over the same four actives. The first can of the day, for when you want to get going and stay level once you have.",
    lead: "saffron", bloom: "#ebc59a", deep: "#b9814a", price: 22 },
  { id: "hush", number: "LULL.03", sku: "03", name: "Hush", descriptor: "dark fruit", pair: "Plum & Hibiscus", pairCaps: "PLUM · HIBISCUS",
    moment: "For the late shift", line: "For evening focus that lets you sleep after.",
    pitch: "Blood plum and tart hibiscus, still built on the four actives. A late can for the second wind that never keeps you up past it.",
    lead: "balm", bloom: "#c8b2c6", deep: "#8e6c8c", price: 22 },
];
export const leadFirst = (f: Flavor) => [ACTIVES.find((a) => a.id === f.lead)!, ...ACTIVES.filter((a) => a.id !== f.lead)];

export const PILLS = [
  { text: "L-Theanine 200 mg", x: "14%", y: "20%", size: 18, ink: true, m: { x: "6%", y: "15%", size: 13 } },
  { text: "Caffeine-free", x: "74%", y: "16%", size: 13, ink: false, m: { x: "58%", y: "10%", size: 11 } },
  { text: "Lemon Balm 400 mg", x: "70%", y: "74%", size: 19, ink: true, m: { x: "36%", y: "66%", size: 13 } },
  { text: "Brewed in Hobart", x: "12%", y: "72%", size: 12, ink: false, m: { x: "7%", y: "61%", size: 10 } },
  { text: "Saffron 28 mg", x: "78%", y: "42%", size: 15, ink: true, m: { x: "55%", y: "32%", size: 12 } },
  { text: "Calm, steady focus", x: "8%", y: "44%", size: 12, ink: false, m: { x: "5%", y: "37%", size: 10 } },
  { text: "Gotu Kola 250 mg", x: "34%", y: "12%", size: 16, ink: true, m: { x: "18%", y: "22%", size: 12 } },
  { text: "878 mg active blend", x: "48%", y: "82%", size: 13, ink: false, m: { x: "26%", y: "72%", size: 11 } },
];

export const STORY = {
  title: "Slowly made over five years.",
  intro: "LULL. started as a polite no to the third coffee. Four actives, three cans and five years of testing, built to feel like an ordinary good day rather than a buzz.",
  chapters: [
    { year: "2020", title: "A question at the kitchen table.", img: "/lull/story-1.jpg",
      caption: "Fig. 01 · First brew, a teapot and a notebook, 2020",
      text: "LULL. began in a North Hobart kitchen with a kettle, a pile of tea tins and two people who were tired of feeling wired by three. The brief was short: something to drink at two in the afternoon that keeps the mind on the page and lets the body stay calm." },
    { year: "2021", title: "Dialling in the blend.", img: "/lull/story-2.jpg",
      caption: "Fig. 02 · Bench trials with a food lab, 2021",
      text: "A year of bench trials with a small food lab in the north of the island. Forty versions of the blend, tasted blind on Friday afternoons, until four actives stayed in at doses the team could stand behind and a flavour that did not taste like medicine." },
    { year: "2022", title: "The first shelf.", img: "/lull/story-3.jpg",
      caption: "Fig. 03 · First stockist window, Elizabeth Street, 2022",
      text: "LULL.01 Mist went on sale in three corner shops on one street. The first pallet lasted eleven days. Word travelled the slow way, from counter to counter, and the business moved out of the kitchen and into a shared unit by the river." },
    { year: "2023", title: "A second can, a second city.", img: "/lull/story-4.jpg",
      caption: "Fig. 04 · Launch night for Glow, Launceston, 2023",
      text: "LULL.02 Glow arrived for the early crowd, grapefruit and ginger for mornings that need a lift without the drop. Launceston followed, then a run of independent grocers who liked that the cans sold themselves with no shouting on the label." },
    { year: "2024", title: "Late hours, on purpose.", img: "/lull/story-5.jpg",
      caption: "Fig. 05 · Across the strait, Fitzroy, 2024",
      text: "LULL.03 Hush completed the set, made for evening work that should not follow you to bed. The cans crossed Bass Strait into a handful of Melbourne cafes, the team grew to nine, and the recipe stayed exactly the same." },
  ],
};

export const PRESS = {
  title: "Heard around.",
  quotes: [
    { q: "A functional drink that tastes like somebody made a choice, not a compromise.", by: "The Slow Desk" },
    { q: "Proof that a can of botanicals can be as considered as the desk you put it on.", by: "Field Notes Weekly" },
    { q: "Our afternoon meetings switched from coffee to these. Nobody has mentioned it.", by: "Low Light" },
  ],
  names: ["The Slow Desk", "Harbour Review", "Field Notes Weekly", "Pantry Quarterly", "Low Light"],
};

export const STOCKISTS = [
  { city: "Hobart", shops: [
    ["Salt & Board Grocer", "14 Elizabeth Street"], ["The Quiet Pantry", "201 Murray Street"], ["Tinder Coffee", "9 Bathurst Street"],
    ["Common Ground Wholefoods", "77 Liverpool Street"], ["Northside Deli", "330 Elizabeth Street"]] },
  { city: "Launceston", shops: [
    ["Riverbend Provisions", "48 Brisbane Street"], ["Paterson Larder", "12 Paterson Street"], ["Oak & Tin", "5 George Street"],
    ["The Corner Store", "102 Wellington Street"], ["Gorge Road Cafe", "3 Cataract Walk"]] },
  { city: "Melbourne", shops: [
    ["Brunswick Larder", "214 Sydney Road"], ["Fitzroy Fine Foods", "61 Gertrude Street"], ["Low Tide Espresso", "18 Acland Street"],
    ["Carlton Pantry Co.", "90 Lygon Street"], ["South Lane Grocer", "7 Degraves Street"]] },
];
export const SOON = ["Sydney", "Adelaide", "Auckland", "Singapore", "London"];
