// Deeproot Gardens is a fictional garden building and irrigation firm in the invented town of Harrowmere.
// Every name, place, figure and photo caption here is a sample written for the Motion Library design replica.

export const BRAND = { name: "Deeproot Gardens", short: "Deeproot", town: "Harrowmere", phone: "+44 1632 960 418", email: "hello@deeproot.example", addr: "14 Kiln Lane, Harrowmere (sample address)" };

export const NAV = [
  { t: "Garden building", tag: "Ground · Structure · Planting" },
  { t: "Irrigation", tag: "Zoned · Automatic" },
  { t: "Root zone drip", tag: "Drip · Below the lawn" },
  { t: "Projects", tag: "Gardens we built" },
  { t: "About", tag: "A Harrowmere crew" },
  { t: "Contact", tag: "Free site visit" },
];

export const CH = {
  eyebrow: ["Deeproot Gardens · ", "Harrowmere"],
  h1: ["Good gardens", "grow from", "the ground up."],
  lede: "The lawn you see is only the last layer. How it looks in two summers is settled underneath: the levels, the drainage, the water. We build that part as well, from first sketch to handover.",
  stats: [["One crew", "Design + build"], ["Free", "Site visit"], ["40 km", "Around Harrowmere"]],
  cue: "Scroll under the lawn",
  descent: ["02 · Going down", "Below this line", "is where the work is."],
  below: { k: "03 · Under the surface", h: ["Under the lawn", "the garden starts."], b: "Topsoil, root zone, water, bedding, drainage. This is the build-up we lay before a single roll of turf goes down. The slowest stage to watch, and the one that decides everything above it." },
  water: { k: "04 · Irrigation", h: ["What stays hidden", "keeps it green."], b: "Water goes into the root zone, not into the air. We test the real pressure and flow at your tap first, because that sets how many zones you get and how many can run together. The pipework sits under the lawn.", cta: "Irrigation systems" },
  base: { k: "05 · Structure", h: ["Under the finish,", "a firm base."], b: "Levelled ground, good soil, careful drainage and a base that carries weight. One system, and no short cuts in the parts nobody sees." },
  railK: "06 · From ground to garden",
  rail: ["Ground", "Water", "Structure", "Planting", "Finished garden"],
  steps: [
    ["Ground", "Levelling, grading, footings for the paving and the drain runs set in."],
    ["Water", "Trenches, the main line, a lateral for each zone and drip taken down to the roots."],
    ["Structure", "Paving, paths and terrace, laid on bedding in the right order."],
    ["Planting", "Lawn, shrubs and perennials, picked for your soil and the way the light falls."],
    ["Finished garden", "Testing, a walk through the controls, handover. The system below, the garden above."],
  ],
  real: { k: "07 · The proof", h: ["Not a render.", "A garden we built."], b: "So far you have seen the system. From here it is the work: sample gardens around Harrowmere, made out of bare plots and tired yards." },
};

export const LABELS = {
  layers: [["01", "Surface"], ["02", "Topsoil"], ["03", "Root zone"], ["04", "Drainage"], ["05", "Base"]],
  tech: [["A", "Surface"], ["B", "Topsoil"], ["C", "Irrigation"], ["D", "Root zone"], ["E", "Drain"], ["F", "Base"]],
};

export const WORK = {
  k: "08 · Built work", h: ["Built", "gardens."],
  note: "After the model, the work. Sample gardens around Harrowmere, out of bare plots and tired yards, with the same build-up underneath.",
  spec: [["Sheet", "01"], ["Trade", "Garden building"], ["Place", "Harrowmere"], ["Status", "Built"]],
  hudL: "Selected work", hudR: "Harrowmere + 40 km", hudT: "Sheet", all: "All projects", cur: "View",
  plates: [
    { img: "w-02.jpg", cap: "Preparation", at: "Harrowmere", run: 0.05, dx: 26, dy: -6, w: 24, h: 58, near: 460, cull: 780, pos: "50% 60%" },
    { img: "w-03.jpg", cap: "Edging", at: "Harrowmere", run: 0.185, dx: 12, dy: 2, w: 32, h: 64, near: 880, cull: 1060, pass: true, pos: "50% 50%" },
    { img: "w-04.jpg", cap: "Path · stepping stones", at: "Alderby", run: 0.335, dx: -18, dy: 8, w: 32, h: 60, near: 520, cull: 820, pos: "50% 60%" },
    { img: "w-05.jpg", cap: "Turfing", at: "Fenwick Cross", run: 0.455, dx: 16, dy: -8, w: 32, h: 62, near: 480, cull: 860, pos: "50% 55%" },
    { img: "w-06.jpg", cap: "Existing", at: "Marlow Vale", run: 0.59, dx: -6, dy: 0, w: 48, h: 46, near: 1120, cull: 1300, pass: true, pos: "50% 50%" },
    { img: "w-07.jpg", cap: "Paving", at: "Thistlebrook", run: 0.745, dx: 12, dy: -4, w: 30, h: 70, near: 940, cull: 1120, pass: true, pos: "50% 60%" },
    { img: "w-08.jpg", cap: "Lawn · paving", at: "Harrowmere", run: 0.9, dx: 0, dy: 0, w: 44, h: 70, near: 4000, cull: 4400, pass: true, pos: "50% 70%" },
  ],
};

export const SERVICES = {
  no: "09", h: ["Three services,", "one way of working."],
  items: [
    { name: "Garden building", tag: "Ground · Structure · Planting", desc: "Levelling, turf, planting, paving and garden structures. A bare plot or a tired yard, built into a finished garden." },
    { name: "Irrigation systems", tag: "Zoned · Automatic", desc: "An automatic, zoned system with smart control and rain and frost sensors, sized on the real figures from your water supply, then built and tested." },
    { name: "Root zone drip", tag: "Drip · Below the lawn", desc: "Drip lines buried in the root zone. No sprinklers and no spray lost to the wind: far less water, and nothing to see." },
  ],
};

export const PROCESS = {
  no: "10", h: ["From the first line", "to the finished garden."],
  lede: "You never find out halfway through what it costs, or that something does not fit.",
  stations: ["Site visit", "Plan & price", "Groundworks", "Build", "Handover"],
  steps: [
    ["Free site visit", "We come out, look at the ground, the soil and the aspect, and test the pressure at your tap. Then we talk about how you want to use the garden."],
    ["Plan & price", "We set out the layout and the irrigation zones, then give you an itemised, fixed price. No surprises later."],
    ["Groundworks & soil", "Grading, levelling, footings for the paving, drainage. A firm base under the part that shows."],
    ["Build", "Paving, irrigation, planting, turf, in one planned order, so nothing has to be dug up twice."],
    ["Handover & care", "We test it, show you how it runs and hand it over. Ongoing care and seasonal servicing are ours too, if you want them."],
  ],
};

export const PROOF = {
  no: "11",
  slots: [
    { big: "One crew.", d: "Not one firm for the plan, another for the paving and a third for the water. One crew works from the plan to the handover, so the details line up and nobody can blame somebody else." },
    { num: "40", unit: "km", d: "Harrowmere and the villages around it: Alderby, Fenwick Cross, Marlow Vale, Thistlebrook, Oakhurst Green, Bramcote, Ellery and Kingsbeck (sample area)." },
    { upto: "Up to", num: "60", unit: "%", d: "Less water with root zone drip than with sprinklers, as a sample figure. The real saving depends on the soil, the planting and the weather." },
    { num: "1", unit: "working day", d: "We call you back within one working day of your message. The site visit is free and you are under no obligation." },
    { word: ["Full", "warranty."], d: "The plan and the whole build are ours, so we stand behind our own work. The terms are written into the price." },
  ],
  areaK: "Where we work",
  area: "We are a Harrowmere crew and most of our work is in the town and the villages around it: Alderby, Fenwick Cross, Marlow Vale, Thistlebrook, Oakhurst Green, Bramcote, Ellery and Kingsbeck. For bigger projects we travel further out towards Saltmarsh, Wyncombe and Hollins End. If your village is not on the list, give us a call and we will probably find a way.",
  partnersK: "Suppliers we work with (sample marks)",
  partners: ["VERDAN", "Rainline", "TURFWORKS", "Hydrex"],
};

export const FAQ = {
  no: "12", h: "Common questions", meta: "Worth knowing · 06 items",
  items: [
    ["What does a garden or an irrigation system cost?", "It depends on the size of the area, the ground, how much paving there is and, for irrigation, the number of zones and the water supply. That is why we do not work from a price list: after the free site visit you get an itemised quote with every cost in it, at a fixed price."],
    ["Do the garden and the irrigation have to be done together?", "No, we take on either one by itself. But if a new garden is going in, it pays to plan both at once: irrigation is easiest to lay before the lawn and paving, so the least has to be lifted. It can also go into a finished garden; we lift the turf carefully and put it back."],
    ["How long does the work take?", "It depends on the size: an irrigation system is usually a few days, and so is a small garden, while a large garden with paving and structures can take several weeks. You get a realistic schedule at the planning stage, written into the quote."],
    ["When is the best time to start?", "Groundworks, paving, structures and irrigation can go ahead almost all year. Planting and turf are best in spring and early autumn. At the site visit we find the timing that suits you."],
    ["Will you still be around after handover?", "Yes. We offer ongoing garden care if you want it, from mowing and pruning to bed upkeep, and seasonal servicing for irrigation: spring start up, autumn drain down and fault finding."],
    ["Is there a warranty on the work?", "Yes. Because the plan and the whole build are ours, we stand behind our own work. The terms for paving, structures, planting and irrigation are set out in the quote."],
  ],
  call: ["Not the answer you needed?", "Call us."],
};

export const END = {
  no: "13 · Let's start", h: ["Your garden", "starts here."],
  lede: "Book a free site visit in Harrowmere or the villages around it. We look at the ground, listen to what you want and show you what it could become, with no obligation.",
  mkL: "±0.00 surface", mkR: "Deeproot · Harrowmere",
  contact: [["Email", BRAND.email], ["Reply time", "1 working day"]],
};

export const FOOT = {
  about: "Garden building and irrigation, planned and built in Harrowmere and the villages around it. From plan to handover, one crew.",
  cols: [["Services", ["Garden building", "Irrigation systems", "Root zone drip"]], ["Company", ["Projects", "About", "Contact"]]],
  note: "Deeproot Gardens is a fictional firm in an invented town. This page is a design replica made for the Motion Library after rapidkert.com: every name, place, figure, supplier mark and caption is a sample, and the photos are Unsplash stock.",
};
