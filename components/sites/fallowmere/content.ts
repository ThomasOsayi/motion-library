// Sample content for the Fallowmere Country Club design replica. The club, its place, hours, figures,
// weather and contact details are invented; photos are Unsplash (see public/fallowmere/CREDITS.md).
export const IMG = "/fallowmere";

export const WELCOME = "Now welcoming new members: come for a round and get to know the Club in person.";
export const HOURS = "7 AM – 10 PM";
export const WEATHER_SAMPLE = { temp: 18, wind: 14, dir: 292, code: 1 };

export const NAV = [
  { label: "Our Story", to: "story" },
  { label: "The Courses", to: "courses" },
  { label: "Membership", to: "membership" },
  { label: "Weddings & Events", to: "events" },
  { label: "Community", to: "community" },
  { label: "Guests", to: "guests" },
  { label: "Contact", to: "contact", wipe: true },
];
export const LOGINS = ["Tee Sheet", "Member Portal"];

// Display headings: caps lines then a script line. d = desktop break, m = phone break.
export type Head = { caps: string; em: string; mcaps?: string; mem?: string };
export const HERO: Head = { caps: "A Lakeside Links.", em: "Kept for the next century.", mcaps: "A lakeside links. Kept for the", mem: "next century." };

export const STORY = {
  eyebrow: "Our story",
  head: { caps: "Laid out in 1908.\nPlanting for the", em: "next hundred summers.", mcaps: "Laid out in 1908. Planting for the next", mem: "hundred summers." } as Head,
  body: [
    "Fallowmere began as nine holes mown into a sheep meadow on the north shore of Wendle Water. A handful of families built the first clubhouse from lake stone, and their hedgerows still mark where one fairway ends and the next begins.",
    "More than a century later the Club plays thirty-six holes across a quiet, rolling estate, with a junior programme that fills the practice green every summer evening. The aim has not changed: good golf, kept well, among people who know your name.",
  ],
  cta: "Contact us",
};

export const COURSES = {
  eyebrow: "The courses",
  head: { caps: "Two lakeside courses.", em: "One unhurried afternoon.", mcaps: "Two lakeside courses. One unhurried", mem: "afternoon." } as Head,
  // sample figures
  stats3: [{ l: "Established", v: 1908, sep: false }, { l: "Total holes", v: 36 }, { l: "Par rating", v: 72 }],
  stats2: [{ l: "Meadow Course", v: 6904, suf: " YDS" }, { l: "Shore Course", v: 6518, suf: " YDS" }],
  body: [
    "The Meadow Course climbs gently away from the water through old hedgerows and wide, generous fairways, while the Shore Course follows the lake edge, where the wind off the water decides more than one round each week. Between them, thirty-six holes that reward patience as much as distance.",
    "Back at the clubhouse, the terrace looks straight down the eighteenth, the kitchen keeps a proper Sunday lunch on the menu and the bar stays open long after the last group walks in.",
  ],
  mbody: [
    "The Meadow Course climbs gently away from the water through old hedgerows and wide, generous fairways, while the Shore Course follows the lake edge.",
    "The wind off the water decides more than one round each week. Between them, thirty-six holes that reward patience as much as distance.",
    "Back at the clubhouse, the terrace looks straight down the eighteenth and the bar stays open long after the last group walks in.",
  ],
  ctas: ["Download scorecards", "Learn more"],
  detail: `${IMG}/detail.jpg`,
  gallery: [`${IMG}/wide.jpg`, `${IMG}/pair1.jpg`, `${IMG}/pair2.jpg`],
};

export const MEMBERSHIP = {
  eyebrow: "welcome",
  em: "Membership",
  caps: "at Fallowmere Country Club",
  body: [
    "Fallowmere is for golfers who want a home course rather than a booking: a regular game, a locker with your name on it and a membership you might one day hand down. Whether you have just moved to the lake or have played here for decades, there is a way to belong.",
    "Members also enjoy visiting privileges at a small circle of partner clubs, so a good round is never far from home.",
  ],
  cta: "Inquire about membership",
  img: `${IMG}/card.jpg`,
};

export const TYPES = {
  eyebrow: "membership types",
  head: { caps: "A membership for\nevery kind of", em: "golfing life.", mcaps: "A membership for every kind of", mem: "golfing life." } as Head,
  items: [
    { t: "Full\nMembership", d: "Both courses, every season, with full playing and social privileges. The complete Fallowmere membership, and the one most families start with." },
    { t: "Weekday\nMembership", d: "Unlimited golf from Monday to Friday for those whose weekends are already spoken for, with guest passes for the occasional Saturday." },
    { t: "Corporate\nMembership", d: "Transferable playing rights and hosting privileges for firms that like to do business over eighteen holes and a long lunch." },
  ],
  cta: "Inquire about membership",
  img: `${IMG}/types.jpg`,
};

export const EVENTS = {
  eyebrow: "Weddings & Events",
  head: { caps: "A lakeside setting", em: "made for occasions.", mcaps: "A lakeside setting", mem: "made for occasions." } as Head,
  body: [
    "With the lake below and old oaks on the lawn, Fallowmere makes a calm, beautiful backdrop for weddings, private parties and long summer dinners. Exchange vows on the terrace lawn, with the orangery standing by if the weather turns, then move inside for dinner, dancing and a kitchen that cooks every course on site.",
    "Planning something for colleagues instead? Our events team builds days around your group, from a morning shotgun start to a team dinner on the terrace, and takes care of every detail in between.",
  ],
  cta: "Request a quote",
  main: `${IMG}/ev-main.jpg`,
  gallery: [`${IMG}/ev1.jpg`, `${IMG}/ev2.jpg`, `${IMG}/ev3.jpg`],
};

export const COMMUNITY = {
  eyebrow: "community",
  head: { caps: "A table that", em: "keeps growing.", mcaps: "A table that", mem: "keeps growing." } as Head,
  body: [
    "Fallowmere has always been more than its courses. It is where the same four meet at eight every Saturday, where juniors who learned to putt on the practice green come back as members, and where the long table in the dining room fills with three generations of one family after the club championship.",
    "None of that is nostalgia. It is simply what happens when a club is looked after, and it is the part of Fallowmere we work hardest to keep, one member and one season at a time.",
  ],
  cta: "Join the community",
  img: `${IMG}/community.jpg`,
};

export const GUESTS = {
  eyebrow: "Guest information",
  head: { caps: "A good round starts", em: "before the first tee.", mcaps: "A good round starts before the", mem: "first tee." } as Head,
  body: [
    "Fallowmere is a private club and we are glad you are here. Collared shirts and tailored shorts or trousers are expected on the course, phones are best kept on silent, and every golfer repairs pitch marks, replaces divots and rakes the bunkers behind them.",
    "When you arrive, follow the lane past the boathouse to the bag drop, then check in at the pro shop beside the practice green. On the course, keep up with the group ahead, play ready golf and keep carts on the paths around tees and greens.",
  ],
  cta: "Contact us",
  img: `${IMG}/guests.jpg`,
};

export const HERITAGE = {
  eyebrow: "Heritage",
  head: { caps: "Where good habits", em: "take root." } as Head,
  body: [
    "Some of our best days at Fallowmere happen every year: the same early tee time for the same four friends, the junior who comes back with a handicap lower than her coach's, the first swim off the boathouse jetty when the season ends.",
    "A club lasts when people keep showing up for it. That is what we are building toward for the next hundred years, one member and one tradition at a time.",
  ],
};

export const DUAL = [
  { tag: "Membership", title: "Inquire now", img: `${IMG}/cta1.jpg` },
  { tag: "Location", title: "Visit us", img: `${IMG}/cta2.jpg` },
];

export const FOOTER = {
  contact: ["Mon–Sun, 7am–10pm", "1 Heronsgate Lane, Fallowmere,\nWendle Water (sample address)", "+00 0000 0000 (sample)", "hello@fallowmere.example"],
  legal: ["Privacy Policy", "Cookie Settings"],
  social: ["Instagram", "Facebook", "LinkedIn"],
};

export const MODAL = {
  eyebrow: "Est. 1908 · Wendle Water",
  head: { caps: "Be part of what", em: "comes next" } as Head,
  body: [
    "For more than a century Fallowmere has been shaped by the people who keep coming back: members who return season after season, juniors who grow up on the practice green, families who have made the Club part of their story.",
    "A new chapter is starting, and we would like you along for it. Sign up to hear about membership openings, events and what is ahead for the Club, straight from us.",
  ],
  img: `${IMG}/modal.jpg`,
};
