// Ember Road: a fictional tailor-made travel company. Every trip, price, stay, planner note and journal post
// below is sample content written for this replica. Photos are from Unsplash (see public/emberroad).

export const img = (n: string) => `/emberroad/${n}.jpg`;

export type Dest = {
  id: string;
  name: string;
  imgs: string[];
  feature: string;
  soon?: boolean;
  links: string[];
};

export const DESTS: Dest[] = [
  { id: "morocco", name: "Morocco", imgs: ["mo1", "mo2", "mo3"], feature: "mo2", links: ["Overview", "Itineraries", "Places to stay", "Where to go", "When to go", "Experiences", "Field notes"] },
  { id: "jordan", name: "Jordan", imgs: ["jo1", "jo2", "jo3"], feature: "jo2", links: ["Overview", "Itineraries", "Places to stay", "Where to go", "When to go", "Experiences", "Field notes"] },
  { id: "oman", name: "Oman", imgs: ["om1", "om2", "om3"], feature: "om2", links: ["Overview", "Itineraries", "Places to stay", "Where to go", "When to go", "Experiences"] },
  { id: "uzbekistan", name: "Uzbekistan", imgs: ["uz1", "uz2", "uz3"], feature: "uz3", links: ["Overview", "Itineraries", "Places to stay", "Where to go", "When to go", "Experiences"] },
  { id: "georgia", name: "Georgia", imgs: ["ge1", "ge2", "ge3"], feature: "ge1", links: ["Overview", "Itineraries", "Places to stay", "Where to go", "When to go", "Experiences"] },
  { id: "kyrgyzstan", name: "Kyrgyzstan", imgs: [], feature: "vr4", soon: true, links: ["Overview", "Places to stay", "Where to go", "When to go"] },
  { id: "beyond", name: "Beyond the Road", imgs: ["be1", "be2", "be3"], feature: "be1", links: [] },
];

export const DEST_BG = ["bg1", "bg2", "bg3", "bg4", "bg5", "bg6", "bg7"];

export const ABOUT = [["Why Ember Road", "Meet the planners", "Our Lisbon studio"], ["Travelling lightly", "Financial protection", "Planner notes"], ["Press enquiries"]];

export type InspNode = { label: string; kids?: InspNode[] };
export const INSPIRATION: InspNode[] = [
  {
    label: "Trip type",
    kids: [
      { label: "Craft and Heritage", kids: [{ label: "Craft and Heritage in Morocco" }, { label: "Craft and Heritage in Uzbekistan" }] },
      { label: "Desert and Mountain", kids: [{ label: "Desert and Mountain in Jordan" }, { label: "Desert and Mountain in Oman" }] },
      { label: "Travelling Lightly" },
      { label: "Honeymoons", kids: [{ label: "Honeymoons in Oman" }] },
      { label: "Solo", kids: [{ label: "Solo travel in Georgia" }] },
      { label: "Slow luxury", kids: [{ label: "Slow luxury in Morocco" }, { label: "Slow luxury in Jordan" }] },
    ],
  },
  {
    label: "Family journeys",
    kids: [
      { label: "Families", kids: [{ label: "Families in Morocco" }, { label: "Families in Oman" }] },
      { label: "Three generations" },
      { label: "Teenagers", kids: [{ label: "Teenagers in Jordan" }, { label: "Teenagers in Georgia" }] },
      { label: "Little embers (small kids)", kids: [{ label: "Little embers in Oman" }] },
    ],
  },
  { label: "Pairings", kids: [{ label: "Jordan and Oman" }, { label: "Uzbekistan and Georgia" }] },
  { label: "Field guides", kids: [{ label: "The Atlas passes" }, { label: "A night in Wadi Rum" }, { label: "Tbilisi supper guide" }, { label: "Samarkand at dawn" }] },
  { label: "When to go", kids: [{ label: "Weather in Morocco" }, { label: "Weather in Jordan" }, { label: "Weather in Oman" }, { label: "Weather in Uzbekistan" }, { label: "Weather in Georgia" }] },
];

export const HERO = {
  lines: ["Roads of a", "hundred", "horizons"],
  desc: ["Tailor-made private journeys to Morocco, Jordan, Oman,", "Uzbekistan and Georgia."],
  imgs: ["hero1", "hero2", "hero3"],
};

export const INTRO = {
  hand: "Tailor-made private journeys",
  text: "We plan unhurried, deeply personal journeys for curious travellers, along old trade routes and into the quiet places between them. We think the real luxury is time that feels like your own.",
  cta: "Our approach",
};

export type Trip = { title: string; a: string; b: string };
export const TRIP_TYPES: Trip[] = [
  { title: "Craft and Heritage", a: "t16", b: "t10" },
  { title: "Travelling Lightly", a: "t14", b: "t12" },
  { title: "Desert and Mountain", a: "t13", b: "t6" },
  { title: "Teenagers", a: "t1", b: "t5" },
  { title: "Little Embers", a: "t3", b: "t8" },
  { title: "Honeymoons", a: "t7", b: "t4" },
  { title: "Three Generations", a: "t15", b: "t11" },
  { title: "Solo", a: "t2", b: "t9" },
];
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const JOURNEY = {
  marquee: ["The road is", "half", "the story"],
  hand: "Be our guest",
  body: "From courtyard riads to hilltop guesthouses and desert camps, our address book is full of small places we have stayed in ourselves. Every itinerary is built around where you sleep: your taste, your budget and what you would like to wake up to.",
  cta: "Find your stay",
  imgs: ["jr1", "jr2", "jr3"],
};

export const ITIN = {
  hand: "Get inspired",
  title: ["Trade the map for a", "better story"],
  body: "A journey should feel like it was written for you, because it was. Below are a few sample routes through Morocco, Jordan, Oman, Uzbekistan and Georgia, but every Ember Road trip starts from a blank page and is shaped around what you love and what you would rather skip.",
  cards: [
    { title: "Atlas and Ocean", where: "Morocco", nights: 9, price: "2,980", img: "it2", badge: true },
    { title: "Rose City and Red Sands", where: "Jordan", nights: 8, price: "3,240", img: "it3", badge: true },
    { title: "Mountains to the Gulf", where: "Oman", nights: 10, price: "4,150", img: "it4", badge: true },
    { title: "Blue Domes Slowly", where: "Uzbekistan", nights: 11, price: "3,620", img: "it5" },
    { title: "Caucasus Supper Trail", where: "Georgia", nights: 9, price: "2,760", img: "it6" },
    { title: "Kasbahs with Little Ones", where: "Morocco", nights: 12, price: "3,410", img: "it1" },
  ],
};

export const NOTES = {
  title: ["From", "our", "planners"],
  label: "Sample planner notes",
  items: [
    { q: "Leave a whole afternoon empty in Fes. The best thing that happens there is rarely the thing you planned.", who: "Ines, Morocco planner (sample)" },
    { q: "In Wadi Rum we time the jeep out so you reach the dunes as the light turns copper, then walk the last part.", who: "Karim, Jordan planner (sample)" },
    { q: "Oman rewards slowness. Two nights in the mountains changes the whole rhythm of the trip.", who: "Leila, Oman planner (sample)" },
    { q: "Go to the Registan before breakfast, then again after dark. They feel like two different cities.", who: "Timur, Uzbekistan planner (sample)" },
    { q: "Say yes to the second supper invitation in Kakheti. Pack a lighter lunch the day before.", who: "Nino, Georgia planner (sample)" },
  ],
  img: "note",
  facts: [
    { k: "Built from scratch", v: "every itinerary" },
    { k: "Planners who have", v: "walked the route" },
  ],
};

export const STAYS_INTRO = {
  hand: "Featured stays",
  title: ["Where mint tea and stories", "pour"],
  body: "Riad, desert camp or mountain guesthouse? We know the right room for your budget and taste. Wander through a few of the places we love below, then we will weave your favourites into a route with your own driver, guides and the moments you will talk about for years.",
};
export const STAYS = [
  { name: "Dar Safran", where: "Marrakech, Morocco", img: "st2", desc: "A quiet eight-room riad off the medina's busy lanes, with a roof terrace that catches the evening call to prayer." },
  { name: "Qasr al Wadi", where: "Wadi Rum, Jordan", img: "st1", desc: "Low stone suites set into the sand, built to keep cool by day and open to the stars by night." },
  { name: "Bayt Nakhla", where: "Nizwa, Oman", img: "st8", desc: "A restored merchant's house among date palms, a short walk from the old souq and the fort." },
  { name: "Hovli Kamol", where: "Bukhara, Uzbekistan", img: "st4", desc: "Carved wooden pillars, painted ceilings and a courtyard where breakfast runs late." },
  { name: "Sakhli Mta", where: "Kazbegi, Georgia", img: "st3", desc: "A family guesthouse with a wall of glass facing the glacier and a kitchen that never seems to close." },
  { name: "Riad Anwar", where: "Fes, Morocco", img: "st5", desc: "Zellige, cedar and a small plunge pool in a house that has belonged to the same family for four generations." },
  { name: "Ras Lagoon Camp", where: "Ras al Jinz, Oman", img: "st6", desc: "Canvas pavilions behind the dunes, near the beach where green turtles come ashore." },
  { name: "Dead Sea Terraces", where: "Madaba, Jordan", img: "st7", desc: "Stepped rooms over the valley, a long pool and the West Bank hills turning pink at dusk." },
];

export const CLOSE = {
  hand: "On the ground",
  title: ["Get up", "close"],
  body: [
    "We steer away from the busiest stops and fill our routes with the quieter ones: a weaver's courtyard, a shepherd's track, a family kitchen in the hills.",
    "Short films from the road, shot by our planners on their research trips.",
  ],
  films: ["vr1", "vr2", "vr3", "vr4"],
  label: "Sample film stills",
};

export const NEWS = {
  title: ["Discover a", "quieter road", "off the worn path"],
  featured: { title: "A slow week in the Atlas: what we learned on our last research trip", tags: ["Families", "Walking", "Food", "Craft", "Slow travel"], img: "j0" },
  items: [
    { title: "Samarkand at dawn: where to stand before the crowds arrive", tags: ["Culture", "Photography"], img: "j1" },
    { title: "The tilemakers of Bukhara and the colours they still mix by hand", tags: ["Craft", "Culture"], img: "j2" },
    { title: "Why Amman deserves more than a night", tags: ["Food", "Cities"], img: "j3" },
    { title: "Oman's mountain villages with children", tags: ["Families", "Walking"], img: "j4" },
    { title: "What to pack for the desert in winter", tags: ["Practical"], img: "j5" },
    { title: "Supper in Tbilisi: twelve tables we keep returning to", tags: ["Food"], img: "j6" },
    { title: "Kasbah country: a road trip south of the Atlas", tags: ["Road trips", "Heritage"], img: "j7" },
    { title: "Dhows, coves and the Musandam coast", tags: ["Coast", "Slow travel"], img: "j8" },
  ],
};

export const CTA = {
  title: ["Choose", "your", "road"],
  body: "Talk to one of our planners to get started. After all, your travel journal will not write itself.",
  btn: "Start planning",
  img: "bg7",
};

export const FOOTER = {
  locations: DESTS.map((d) => d.name),
  contact: ["hello@emberroad.example", "+00 000 000 000 (sample)"],
  social: ["Instagram", "Pinterest", "YouTube"],
  links: ["Booking conditions", "Privacy", "Travelling lightly", "Careers", "Press", "Questions", "Planner notes", "Contact", "Financial protection"],
  note: "Design replica for the Motion Library, after reddottours.com. Brand, copy, trips, prices and stays are fictional samples; photos from Unsplash.",
};

export const SEARCH_SUGGEST = ["Morocco", "Jordan", "Oman", "Uzbekistan", "Georgia", "Honeymoons", "Families"];
