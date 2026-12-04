/* Ridgeback Motors: all copy is original sample content. The brand, models, prices,
   dates and places are fictional. */

export const img = (f: string) => `/ridgeback/${f}`;

export const BRAND = {
  name: "Ridgeback",
  full: "Ridgeback Motors",
  est: "EST 2023",
  built: "High plains built",
};

export const MODELS = [
  { id: "outrider", name: "Outrider", kind: "SUV", nav: "Outrider SUV", line: "The first utility, reborn.", tag: "The original utility, renewed", img: "suv.jpg", price: "$58,000" },
  { id: "fieldhand", name: "Fieldhand", kind: "Truck", nav: "Fieldhand Truck", line: "The pickup that never clocks out.", tag: "The hardest working pickup", img: "truck.jpg", price: "$58,000" },
] as const;

export const NAV = ["Our history", "Owners club", "Ridgeback Supply", "Journal", "Events", "Plant tours", "Careers", "Support", "Contact us"];

export const HERO = {
  title: "Back on the ridge again.",
  sub1: ["Entry-model pricing expected to start under ", "$58,000."],
  sub2: ["First deliveries targeted for 2028, subject to change. ", "Full disclaimer."],
  shots: ["hero-a.jpg", "hero-c.jpg", "hero-b.jpg"],
};

export const FILM = {
  frames: ["sv-1.jpg", "sv-2.jpg", "sv-3.jpg"],
  k1: {
    lines: ["A utility legend,", "back on dirt."],
    text: "The new Ridgeback Outrider and Fieldhand are here. Descended from a 1962 farm hauler and rebuilt for an electric century. Willing on the highway. Better beyond it.",
    note: "1",
    ctas: ["Outrider SUV", "Fieldhand Truck"],
  },
  k2: {
    lines: ["The wagon", "that came first."],
    text: "The original Ridgeback hauled feed at dawn and families by noon. It turned a work tool into a weekend habit and taught a generation that one rig could do both. Its spirit is rebuilt and ready to run again.",
    note: "2",
    cta: "Our history",
  },
  book: { head: "Claim your place in line.", cta: "Reserve now" },
};

export const VIEW = {
  tag: "1962",
  text: "In 1962 the Ridgeback Implement Company built balers and hitch carts for prairie farms. Then a short run of utility wagons left the line with a fold-flat windshield and a bench for six, and the orders never stopped. That stubborn build quality still sets the bar for everything we make today.",
  lines: ["Proven", "Since", "Mile One"],
  tiles: ["pc-01.jpg", "pc-02.jpg", "pc-03.jpg", "pc-04.jpg", "pc-05.jpg", "pc-06.jpg", "pc-07.jpg", "pc-08.jpg", "pc-09.jpg", "pc-10.jpg", "pc-11.jpg", "pc-12.jpg"],
};

export const TREAD = {
  frames: ["tm-1.jpg", "tm-6.jpg", "tm-2.jpg", "tm-7.jpg", "tm-8.jpg", "tm-3.jpg", "tm-9.jpg", "tm-4.jpg", "tm-5.jpg", "tm-10.jpg"],
  night: "night.jpg",
};

export const CAMP = {
  lines: ["For", "The Ones", "Who", "Wander."],
  before: "47°29'12.4\"N  111°17'40.9\"W",
  after: "46°52'03.1\"N  113°59'27.6\"W",
  text: "Our roots run deep, but they do not fence us in. We are pairing the bones of the wagon that started it all with the quiet torque of modern electric drive, to build something that belongs to no category but its own. Less a vehicle than an invitation to keep going past the end of the pavement.",
  badge: "TOWARD THE NEXT RIDGE ✦ TOWARD THE NEXT RIDGE ✦ ",
};

export const EVENT = {
  lines: ["Watch the", "homecoming."],
  text: "On May 9, 2026, Ridgeback Motors rolled out its next generation on a gravel ridge outside Great Falls, Montana.",
  more: ["Relive the full event ", "here", "."],
  main: "ev-main.jpg",
  film: ["ev-main.jpg", "ev-1.jpg", "ev-2.jpg", "ev-3.jpg", "ev-4.jpg", "ev-5.jpg"],
  thumbs: ["ev-1.jpg", "ev-2.jpg", "ev-3.jpg", "ev-4.jpg", "ev-5.jpg", "ev-6.jpg", "ev-main.jpg", "tm-5.jpg"],
};

export const DUO = { lines: ["Two rigs.", "Every errand."] };

export const HAUL = {
  title: "Here for the long road.",
  text: "This is a company built the way our trucks are: to take a beating and keep its promises. Engineered in Billings, assembled in Great Falls and staffed by people who grew up fixing things themselves, Ridgeback is planning for decades, not quarters. The next great utility maker, carried forward by the one that came first.",
  cta: "Our history",
};

export const LEGAL = [
  "Performance and off-road capability vary by model, trim, equipment, terrain, conditions and driving style. Always assess conditions and stay within the limits of your vehicle and your experience.",
  "Some features shown are optional and may carry added cost. Availability and pricing will be shared closer to production.",
  "Capacities and payload vary by model and trim and depend on total loaded weight. Follow local laws when carrying passengers and cargo.",
  "Dimensions shown for prototype vehicles are estimates and may change in the final production model.",
  "Extended range refers to the planned onboard generator option, which allows charging at public stations or running on gasoline. Consult the owner guide for operating limits.",
  "Pricing reflects projections for vehicles at the prototype stage. Reservations are open, vehicles are not yet for sale, and every figure on this page is sample content.",
];

export const FOOT = {
  news: ["Claim your place in line.", "Get the dispatch."],
  sub: "Subscribe",
  legal: ["Business ethics", "Supplier setup", "Privacy", "Terms of use", "Cookies", "Legal"],
  copy: "© 2026 Ridgeback Motors. A design replica.",
  note: "Design replica of scoutmotors.com for study. Ridgeback Motors is fictional; all names, prices and copy are sample content.",
  poster: "Reserve",
};

export const RESERVE = {
  title: "Reserve Now",
  sub: "Hold your place in line for $100 USD",
  energy: [
    { id: "ev", name: "Electric", range: "Up to 340 mile range (est.)", note: "3", text: "A fully electric drivetrain with a projected range of up to 340 miles. Ideal for drivers who want the quietest, simplest ownership." },
    { id: "rx", name: "Electric + Range Extender", range: "520+ mile range (est.)", note: "4", text: "Charge at home or top up at any fuel stop with the onboard generator, for a projected range of more than 520 miles." },
  ],
  trims: [
    { id: "base", name: "Base", add: 0, text: "Steel bumpers, 33 in all-terrain tires, cloth bench." },
    { id: "trail", name: "Trailhand", add: 6500, text: "Locking differentials, rock rails, 35 in tires." },
    { id: "ranch", name: "Rancher", add: 9800, text: "Leather bench, onboard 7.2 kW power, tow package." },
  ],
  colors: [
    { id: "ember", name: "Ember Clay", hex: "#b4532b" },
    { id: "slate", name: "Ridge Slate", hex: "#5e646a" },
    { id: "sage", name: "Prairie Sage", hex: "#7c8467" },
    { id: "bone", name: "Bone White", hex: "#e4ddd0" },
    { id: "night", name: "Night Pine", hex: "#1f2a26" },
  ],
  fee: "$100 USD",
  feeText: "Your reservation fee is fully refundable. Options and pricing may change.",
};
