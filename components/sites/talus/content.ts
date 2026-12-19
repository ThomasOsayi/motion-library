/* Talus Mountain Guides: fictional guiding company in the fictional Varden Range.
   All trips, prices, stats, guides, quotes and contact details are samples. */

export const IMG = {
  hero: ["/talus/hero-1.jpg", "/talus/hero-2.jpg", "/talus/hero-3.jpg"],
  heroM: "/talus/hero-m.jpg",
  intro1: "/talus/intro-1.jpg",
  intro2: "/talus/intro-2.jpg",
  contact: "/talus/contact.jpg",
};

export const HERO = { title: "Guided Alpine Journeys Since 1971" };

export type MenuItem = { label: string; sub?: string[] };

export const EXPLORE: MenuItem[] = [
  { label: "Glacier days", sub: ["Skarn Glacier heli walk", "Icefall discovery day", "Glacier ice climbing"] },
  { label: "Alpine hiking", sub: ["Corrie Tarns circuit", "Hollin Saddle crossing", "Mount Brask day hike"] },
  { label: "Learn the ropes", sub: ["Alpine foundations (5 days)", "Snow and ice skills (7 days)", "Crevasse rescue weekend", "Avalanche awareness", "Technical climbing course"] },
  { label: "Private guiding | bespoke trips" },
  { label: "Guided ascents", sub: ["Mount Varden", "The Talus Spire", "Brask North Ridge", "Westwall granite week"] },
  { label: "Ski the Varden", sub: ["Ski touring basics", "Varden haute route", "Heli ski days"] },
  { label: "Expeditions abroad", sub: ["High Andes training trip", "Himalayan trekking peak", "Arctic ski crossing"] },
];

export const PREPARE = ["About", "Our guides", "FAQ", "Gear guide", "Gift vouchers", "Booking terms", "Mountain webcam", "Member login"];

export const INTRO = {
  lead: "From glacier walks to first summits, our certified guides have been leading people safely through the Varden Range since 1971.",
  title: "The Range Shapes Us. Your Climb Starts Here.",
  body: [
    "Talus Mountain Guides works out of Corrie Village, at the foot of the Varden Range. Eighteen of the range's twenty peaks over 3,000 metres sit within a day of our door, so most trips start with a short walk instead of a long drive.",
    "Our guided trips cover climbing and mountaineering courses, glacier heli walks and backcountry ski touring, from the Skarn icefields and the Hollin Peaks to the Tarn Heights and the granite walls of the Westwall.",
  ],
};

export const STATS = [
  { value: 55, suffix: "+", label: "Years guiding in the Varden", text: "One of the range's longest-running guiding companies, since 1971." },
  { value: 38420, suffix: "+", label: "Guests guided safely", text: "Climbers, skiers and walkers from all over the world." },
  { value: 12480600, suffix: "+", label: "Vertical metres climbed", text: "Courses, ascents and tours across glaciers, ridges and peaks." },
  { value: 100, suffix: "%", label: "Respect for the range", text: "Every trip starts and ends with care for the mountains we work in." },
];

export const TRIPS = [
  { title: "Skarn Glacier Heli Walk", text: "A short flight onto the Skarn Glacier and a guided walk through blue ice, seracs and meltwater channels.", img: "/talus/trip-1.jpg", price: "from $640" },
  { title: "Ski Touring Basics", text: "Three days of skinning, transitions and safe route choice on the gentle bowls above Corrie Village.", img: "/talus/trip-2.jpg", price: "from $1,180" },
  { title: "Mount Varden Ascent", text: "A five-day guided climb of the range's highest peak, with an acclimatisation day at Brask Hut.", img: "/talus/trip-3.jpg", price: "from $3,950" },
  { title: "Freeride Heli Days", text: "Untracked lines in the Tarn Heights with a guide who picks the snow and the slope for the day.", img: "/talus/trip-4.jpg", price: "from $1,420" },
  { title: "Corrie Tarns Circuit", text: "A three-day hut-to-hut walk past the alpine tarns, for walkers who want their first taste of the high range.", img: "/talus/trip-5.jpg", price: "from $890" },
];

export type Region = { id: string; title: string; text: string };
export const REGIONS: Region[] = [
  { id: "skarn", title: "Skarn Icefields", text: "Our home ground. A broad plateau of ice feeding five glaciers, where most of our courses learn to rope up, move on ice and read crevasses." },
  { id: "hollin", title: "The Hollin Peaks", text: "A crown of rocky summits on the northern edge of the range, quiet and remote, with long ridges that suit multi-day guided ascents." },
  { id: "varden", title: "Mount Varden Massif", text: "The highest ground in the range. Steep snow faces, a classic north ridge and the Brask Hut perched on its shoulder." },
  { id: "tarn", title: "Tarn Heights", text: "Rolling high country with dozens of alpine tarns. Gentle in summer for walkers, and deep powder bowls for ski touring in winter." },
  { id: "westwall", title: "The Westwall", text: "Sheer granite walls above the western fjords. Clean rock, long days and some of the best guided climbing in the range." },
  { id: "corrie", title: "Corrie Basin", text: "The glacial valley around our base in Corrie Village, with short approaches to ice climbing, skills days and easy summits." },
];

export const PLACES = [
  { name: "Corrie Village", x: 512, y: 548, home: true },
  { name: "Brask Hut", x: 600, y: 430 },
  { name: "Lake Ostra", x: 410, y: 655 },
  { name: "Hollin", x: 662, y: 248 },
  { name: "Sundby", x: 300, y: 770 },
  { name: "Kell Harbour", x: 760, y: 600 },
];

export const TEAM = {
  eyebrow: "Guided by experts",
  text: "Driven by care for the range, our guides share a lifetime of mountain craft, putting safety and good judgement ahead of every summit.",
  cta: "Meet our guides",
  slides: [
    { img: "/talus/guide-1.jpg", name: "Ines Varga", role: "Lead alpine guide (sample)" },
    { img: "/talus/guide-2.jpg", name: "Tomas Reuel", role: "Ski guide (sample)" },
    { img: "/talus/guide-3.jpg", name: "Maren Holt", role: "Trekking guide (sample)" },
    { img: "/talus/guide-4.jpg", name: "Ari Lindqvist", role: "Rock guide (sample)" },
  ],
};

export const REVIEWS = [
  { name: "Hanna B.", ago: "3 weeks ago", text: "Our guide read the weather perfectly and turned a cloudy forecast into the best summit day of the trip. Patient, clear and calm on the ropes." },
  { name: "Daniel O.", ago: "1 month ago", text: "I joined the snow and ice course with zero experience. By day five I was leading easy ground on the glacier and actually understood why." },
  { name: "Priya S.", ago: "1 month ago", text: "The heli walk was spectacular. Small group, lots of time on the ice and a guide who knew every crevasse by name." },
  { name: "Lukas M.", ago: "2 months ago", text: "Ski touring basics was exactly the right pace. Great snow, good huts and a lot of practical avalanche know-how." },
  { name: "Grace T.", ago: "3 months ago", text: "Booked a private day for my father's seventieth. They planned an easy summit with views across the whole range. He has not stopped talking about it." },
];

export const PARTNERS = ["Varden Safety Council", "Alpine Rescue Trust", "Range Huts Assoc.", "Kea Glacier Watch", "Green Trails Fund", "Mountain Guides Board", "Corrie Clean Air", "Ice Science Lab"];

export const CONTACT = {
  name: "Talus Mountain Guides Ltd",
  text: "Talus Mountain Guides leads walking, climbing and ski trips in the Varden Range from our base in Corrie Village. Our certified guides run skills courses, glacier days, guided ascents and ski touring for every level.",
  address: "14 Glacier Road | Corrie Village | Varden Range",
  email: "hello@talusguides.example",
  phone: "+00 4 210 5560",
};

export const FOOTER = {
  company: "Talus Mountain Guides Ltd",
  address: ["14 Glacier Road", "Corrie Village", "Varden Range"],
  blurb: "Guiding in the Varden Range since 1971.",
  hours: ["8:30 am to 5:30 pm, 7 days."],
  brands: ["Talus Heliski", "Varden Ski Tours", "Talus Ice School"],
  note: "Design replica of alpineguides.co.nz for a motion library. Talus Mountain Guides, the Varden Range, its guides, trips, prices, stats, reviews and contact details are samples.",
};
