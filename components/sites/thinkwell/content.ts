/* Thinkwell: a fictional consumer research company. All names, numbers and copy are sample content. */

export const BRAND = { name: "Thinkwell", email: "hello@thinkwell.example" };

export const MENU = [
  { label: "Services", img: "/thinkwell/m-services.jpg", stacked: true, links: ["Panel recruitment", "Live moderation", "Checking synthetic answers", "All services"] },
  { label: "Methods", img: "/thinkwell/m-method.jpg", links: ["Kitchen table interviews", "Pop-up taste tests", "Video diaries", "Store walk-alongs", "Group chats", "Home visits", "Concept sprints", "Usability sessions", "Pair interviews", "Street intercepts", "Community boards", "Shelf tests", "Unboxing studies"] },
  { label: "Sectors", img: "/thinkwell/m-sectors.jpg", links: ["Groceries", "Beauty", "Gaming", "Banking", "Travel", "Mobility", "Sport", "Drinks", "Home and garden", "Pets", "Streaming", "Health"] },
  { label: "Strategy", img: "/thinkwell/m-strategy.jpg", links: ["Launching a product", "Entering a market", "Naming and packaging", "Pricing with confidence", "Keeping customers", "Finding new audiences", "Refreshing a brand", "Choosing what to build", "All decisions"] },
];
export const MORE = [
  { label: "Panel", img: "/thinkwell/m-network.jpg" },
  { label: "About us", img: "/thinkwell/m-about.jpg" },
  { label: "Journal", img: "/thinkwell/m-insights.jpg" },
];
export const MOBILE_EXTRA = ["Pricing", "Panel", "About us", "Journal"];

export const HERO = { title: ["Listen to", "real people"], tag: "Research with a human pulse" };

export const INTRO =
  "Thinkwell runs consumer research with real people in their own kitchens, shops and group chats. We find the voices behind your numbers, in any city, so your next decision is a little braver and a lot better informed.";

export const TILES = [
  { title: "No more guesswork.", text: "Five agencies, six time zones and a spreadsheet of half answers: that is how research used to feel. We put recruiting, fieldwork and analysis in one small team, so nothing gets lost between the brief and the finding.", cta: "Services", tone: "red" },
  { title: "One brief, one crew.", text: "Tell us what keeps you up at night once. A single lead shapes the method, finds the people, runs the sessions and writes the story, and you hear from the same voice every week until the last slide.", cta: "Methods", tone: "yellow" },
  { title: "Fluent in people.", text: "Teenagers on a console, parents in a checkout queue, chefs on a Monday morning. Our moderators live in the markets they work in, so they hear the jokes, the hesitations and the things nobody writes down.", cta: "Sectors", tone: "blue" },
  { title: "Big world, small team.", text: "Whether it is one town or twelve countries, the study feels the same: one plan, one standard, one place to see it all. Our panel grows every week across homes, high streets and online communities.", cta: "Our panel", tone: "pink" },
];

export const CALLOUT = {
  title: ["Ready when", "you are!"],
  text: "Testing a recipe in one city or a brand in ten, we will make the research simple, quick and properly human from the first call. Tell us what you are working on.",
  perks: ["Answers in weeks, not quarters", "One lead from brief to story", "Built for many markets at once"],
};

export const AUDIENCE = { a: "Hearing the people", b: "behind your numbers" };

export const NUMBERS = {
  title: ["A few numbers behind the", "stories", "we tell"],
  text: "Every figure here is a sample, but the idea is real: a wide panel, steady work and studies that change what teams decide to build.",
  cards: [
    { stat: "48+", text: "Cities where our moderators live and work, so every session feels local.", tone: "blue", icon: "globe" },
    { stat: "320+", text: "Studies delivered for food, beauty, gaming and finance teams, and counting.", tone: "green", icon: "check" },
    { stat: "70+", text: "Brands, from household names to two-person start-ups, that came back for more.", tone: "red", icon: "heart" },
  ],
};

export const ARTICLES = [
  { tags: ["Guide", "Methods"], title: "The friendly guide to running research in many countries at once", img: "/thinkwell/a1.jpg" },
  { tags: ["Case study", "Food"], title: "Six cities, one pizza: what 400 tasters taught a frozen food team about crust", img: "/thinkwell/a2.jpg" },
  { tags: ["Retail"], title: "Why the checkout queue is the most honest focus group in town", img: "/thinkwell/a3.jpg" },
  { tags: ["Students", "Tech"], title: "Study tables and side quests: how students really choose a laptop", img: "/thinkwell/a4.jpg" },
];

/* fictional client names for the logo rails */
export const BRANDS = [
  ["Pebble Bank", "Orbit Snacks", "Kindred Cola", "Lumo Games", "Fernway Hotels", "Brightloaf", "Northpaw", "Saltmarsh Tea"],
  ["Quillo", "Moss & Ivy", "Tandem Bikes", "Copperjar", "Wavelet Audio", "Juniper Health", "Fizzbin", "Halcyon Air"],
  ["Plumtree", "Stackhouse", "Velvet Spoon", "Rally Shoes", "Glimmer Labs", "Oakline", "Puddle Toys", "Sunday Press"],
];

export const FOOTER = {
  text: "Got a question that only people can answer? Tell us what you are working on and we will show you how we would find out. Whether it is a new city or a new product, we are ready when you are.",
  nav: [["Services", "Methods", "Sectors", "Strategy", "Pricing", "Panel", "About us"], ["Journal", "Contact", "Privacy", "Cookie settings"]],
  offices: [
    { city: "Lisbon", lines: ["Rua das Flores 12, 2nd floor", "1200 Lisbon, Portugal", "Mon to Fri, 9:00 to 18:00 (WET)"] },
    { city: "Toronto", lines: ["88 Harbour Lane, Suite 4", "Toronto ON, Canada", "Mon to Fri, 9:00 to 17:30 (ET)"] },
  ],
};
