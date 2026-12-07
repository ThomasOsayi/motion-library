// Merrydown Farm: a fictional family dairy farm attraction in the fictional county of Harrowshire.
// All copy is original sample text; events, prices and quotes are samples; photos are Unsplash.
export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const NAV: { label: string; items: string[] }[] = [
  { label: "Play", items: ["Hay Bale Maze", "Play Barn", "Tractor Track", "Mini Golf", "Splash Pad"] },
  { label: "Ice Cream", items: ["Our Flavours", "Sundae School", "Take Home Tubs"] },
  { label: "Food & Drink", items: ["Dairy Kitchen", "The Milk Hut", "Drive-In Diner"] },
  { label: "What's On", items: ["Events", "Lantern Trail", "Quiet Mornings", "Accessibility", "Our Herd", "Community", "FAQs", "Lost Property"] },
  { label: "Parties", items: ["Birthday Parties"] },
  { label: "Passes & Gifts", items: ["Barn Pass", "Gift Cards", "School Groups"] },
];

export const BAR = [
  { pre: "Open ", b1: "10am-5pm", mid: " every day. The Drive-In Diner opens ", b2: "12pm-6pm." },
  { pre: "Our next ", b1: "Quiet Morning", mid: " is ", b2: "Saturday 12th December 9:00-11:00am", post: ". General entry from 11:00am that day." },
];

export const HERO = { id: "1543589077-47d81606c1bf", alt: "Red baubles and a knitted stocking on a lit Christmas tree" };

export const STEPS = [
  {
    n: 1, title: "Book Your Entry", text: "Free parking, plus unlimited runs round the Hay Bale Maze.", cta: "Book now",
    id: "1500076656116-558758c991c1", alt: "A red timber barn and grain silo at sunset", tone: "gold",
  },
  {
    n: 2, title: "Play", text: "Pay as you go, or save with a Barn Pass.", cta: "What's here",
    id: "1575783970733-1aaedde1db74", alt: "A colourful climbing frame with yellow slides under a blue sky", tone: "rose",
  },
  {
    n: 3, title: "Eat", text: "Hearty farm food and ice cream churned from our own milk.", cta: "View menu",
    id: "1551183053-bf91a1d81141", alt: "A pan of creamy tagliatelle with herbs", tone: "lilac",
  },
];

export const EVENTS = [
  { title: "Lantern Night Trail", id: "1508361001413-7a9dca21d08a", alt: "Two glowing carved pumpkins in the dark" },
  { title: "Birthday Bash Sundays", id: "1530103862676-de8c9debad1d", alt: "A ceiling full of bright party balloons" },
  { title: "Cocoa & Carols Evening", id: "1542990253-0d0f5be5f0ed", alt: "Hot chocolate being poured into a mug" },
  { title: "Meet the Calves", id: "1500595046743-cd271d694d30", alt: "Curious cows and calves in a field at golden hour" },
  { title: "Quiet Morning Grotto", id: "1482517967863-00e15c9b44be", alt: "Soft lights and stockings by a Christmas tree" },
  { title: "Sundae School Masterclass", id: "1567206563064-6f60f40a2b57", alt: "Trays of colourful gelato in a parlour counter" },
];

// Sample quotes, written for this replica. Always shown with a "Sample review" tag.
export const QUOTES = [
  "“We came for an hour and stayed until closing. The maze, the calves, then a sundae each. Easy day.”",
  "“My two are little explorers, and this place gives them space to run and plenty to find.”",
  "“I came here as a kid and now I bring my own. Same happy feeling, better ice cream.”",
  "“The quiet mornings make such a difference for us. Calm, kind staff and no rush at all.”",
];

export const QUOTE_TITLE = "Harrowshire’s happiest family day out";

export const SPLASH = {
  farm: {
    heading: "#MAKEMERRY", phoneHeading: "Play, Scoop, Repeat",
    line: ["Harrowshire’s family", "dairy farm", "day out"],
    primary: "Merrydown Farm", secondary: "Book Tickets",
  },
  diner: {
    heading: "Roll Up, Spoon Out, Kick Back",
    line: ["A dessert diner", "you can drive", "right into"],
    primary: "Visit the Drive-In Diner",
  },
  foot: "Two days out from one dairy family: the farm since 1962, the diner since last spring.",
};

export const FOOTER = {
  colA: ["Privacy Policy", "Health & Safety", "Terms & Conditions", "Opening Times"],
  colB: ["Rainy Day Promise", "Jobs", "Getting Here", "Our Story"],
  address: ["Merrydown Farm", "Brook Lane", "Little Wexley", "Harrowshire", "HW4 2MD"],
  info: ["Tel: 01632 960 214", "Open: 7 days a week", "10am-5pm Daily"],
  note: "Design replica of theicecreamfarm.co.uk for the Motion Library. Merrydown Farm is fictional; events, prices, quotes and photos are samples.",
};
