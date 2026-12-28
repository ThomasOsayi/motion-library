// Les Garances: a fictional family holiday home in an invented village in south west France.
// Hosts, address, reviews, availability and prices are samples written for the design replica.

export const NAV = [
  { href: "#gr-about", label: "About the house" },
  { href: "#gr-photos", label: "Photos" },
  { href: "#gr-reviews", label: "Reviews" },
  { href: "#gr-book", label: "Book" },
];

export const INTRO =
  "A warm welcome to Les Garances, our holiday home in the Lot valley. Take a look around and feel free to get in touch with any questions.";

export const STORY = [
  "For years our family spent every summer exploring France. Loving it was never quite enough, so one autumn we decided to buy a house of our own there.",
  "We chose the green hills above the Lot, where every stay still brings us rest and quiet. Now we would love for you to enjoy a holiday at Les Garances too.",
];

export const REVIEWS = [
  { text: "Two lovely weeks exploring the valley. Quiet, spotless and thoughtfully equipped, with comfortable beds, cool bedrooms and a pool we never wanted to leave. The games room was the kids' favourite.", name: "Sample guest A.", when: "Stayed in August 2026", grade: "10" },
  { text: "A wonderful base for walks and markets. Plenty of space for three generations and a terrace made for long dinners.", name: "Sample guest B.", when: "Stayed in July 2026", grade: "9.6" },
  { text: "Everything we needed and more: a travel cot, a high chair and a basket of toys. The pool has no fence, so little ones need watching, but the hosts mentioned that before we booked.", name: "Sample guest C.", when: "Stayed in June 2026", grade: "9.8" },
  { text: "That view over the hills in the evening! The kitchen had every pan and the village bakery is a short walk away. We hope to come back next spring.", name: "Sample guest D.", when: "Stayed in June 2026", grade: "9.8" },
  { text: "Our second stay and it felt like coming home. Calm, comfortable and close to the river for canoeing.", name: "Sample guest E.", when: "Stayed in October 2025", grade: "9.7" },
  { text: "The panoramic view was the highlight. So was the silence.", name: "Sample guest F.", when: "Stayed in June 2025", grade: "8.4" },
  { text: "A very comfortable house with room to spread out, a market town nearby and sunsets from the terrace every night.", name: "Sample guest G.", when: "Stayed in August 2025", grade: "8.9" },
  { text: "Lovely hosts, a beautiful garden and a balcony that catches the morning sun. In one word: delightful.", name: "Sample guest H.", when: "Stayed in July 2025", grade: "10" },
];

// Weekly stays, Friday to Friday. Booked weeks are samples. Dates are yyyy-mm-dd.
export const BOOKED: [string, string][] = [
  ["2026-12-18", "2027-01-08"],
  ["2027-01-22", "2027-02-05"],
  ["2027-02-12", "2027-02-26"],
  ["2027-03-19", "2027-03-26"],
  ["2027-04-02", "2027-04-16"],
  ["2027-05-07", "2027-05-14"],
  ["2027-07-02", "2027-08-27"],
];
export const WEEK_PRICE = 1190; // sample price per week, euros
export const TODAY = "2026-12-28";

export const ADDRESS = ["Chemin des Garances 12", "Saint-Aubert-du-Lot", "France (sample)"];
