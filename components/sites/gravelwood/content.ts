export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const HERO = "1696093613122-fa728044bd28";
export const FILM = ["1675213131698-b3cd0b797eeb", "1632061046597-325464194c23", "1663515994080-e0615f6a047c"];

export const STATS = [
  { n: "4", l: "Editions", r: -6 },
  { n: "1500", l: "Riders", r: 3 },
  { n: "450", l: "Km of gravel", r: -2 },
  { n: "2", l: "Disciplines", r: 5 },
];

export const EVENTS = [
  { d: "Saturday, October 3", t: "Gravel ride", p: "Four distances on gravel roads that cross the most beautiful country in the region, with a meal waiting at the finish.", chips: ["40 km", "80 km", "129 km", "130 km"], cta: "Sold out", tone: "lilac", img: "1707212126168-f606e242cc27" },
  { d: "Sunday, October 4", t: "Trail run", p: "Same land, same mood, two legs. Gravel loops through the woods, with lunch included.", chips: ["40 km", "24 km", "10 km"], cta: "Sign up now", tone: "green", img: "1760464907224-0a1dda1596b9" },
  { d: "Saturday + Sunday", t: "The full weekend", p: "Why choose? The full package exists for exactly that. Ride on Saturday, run on Sunday, party in between. You're a machine, act like one.", chips: ["Ride", "Run"], cta: "Sold out", tone: "lilac", img: "1520095972714-909e91b038e5" },
];

export const RIDERS = [
  { n: "Sam Ortiz", r: "Front of the pack, always", img: "1622314873267-d44e38cdd652" },
  { n: "Lea Brandt", r: "Double distance, double fun", img: "1600366249664-acd65e33e5d2" },
  { n: "Noah Kim", r: "Coffee stop specialist", img: "1600492110240-63958f19b8b8" },
  { n: "Ivy Laurent", r: "Adventure parent", img: "1739889399693-8a46b389473f" },
  { n: "Marco Reyes", r: "Keeps an eye on the fast lane", img: "1697182113488-d079854897ff" },
  { n: "June Park", r: "Chief chiller of the trail run", img: "1794261463029-5fb10b7b0d03" },
  { n: "Theo & Ana", r: "Here since day one", img: "1751575004372-2eeba67e52e5" },
  { n: "Rafa Cruz", r: "Party in the back master", img: "1629733613868-a37c4cf8bdf3" },
];

export const POINTS = ["End of neutral start, km 1.7", "Feed station, km 29", "Caution: fast traffic, km 31.7", "Caution: fast traffic, km 68.7", "Feed station, km 70", "Single track segment, km 97", "Feed station, km 100", "Barista stop, km 100"];

export const PHOTOS = ["1700667878010-8ddf2ccc60d0", "1599729008570-9c6aa5c043d9", "1501238295340-c810d3c156d2", "1635636150471-cf9298889fc7", "1520095972714-909e91b038e5", "1682133114083-81319fc857fe", "1641035855294-2ffcf272a5e8"];

export const SCHEDULE = {
  Friday: [["4pm", "Group ride, two paces"], ["5:30pm", "Site opens and check-in"], ["6:30pm", "Carb-load dinner"]],
  Saturday: [["8am", "Site opens"], ["8am to 11am", "Plate pick-up"], ["10am", "130 km start"], ["10:30am", "129 km start"], ["11am", "80 km start"], ["11:30am", "40 km start"], ["4pm", "Podium and prizes"], ["4pm to 11pm", "Party"]],
  Sunday: [["7:30am", "Site opens"], ["9am", "40 km run start"], ["9am", "24 km run start"], ["9:30am", "Brunch ride and recovery spin"], ["9:30am", "10 km run start"]],
} as const;

export const SPONSORS = {
  "Presented by": ["Northfield Outfitters"],
  Gold: ["Pine Hollow Coffee", "Alder Cycles"],
  Silver: ["Ridge & Co.", "Loop Bakery", "Stonepath", "Kettle Brewing", "Fern Studio"],
  Bronze: ["Moss Apparel", "Brightside Bikes", "Cedar Print"],
};

export const VOLUNTEER = "1472653816316-3ad6f10a6592";
export const PRESS = [
  { t: "The town talks about it!", s: "The local paper meets the riders", img: "1663264891853-a32793671359" },
  { t: "Gravelwood on the radio!", s: "A morning show previews the weekend", img: "1716556739367-487a80c8dc73" },
  { t: "Heading for the gravel!", s: "A cycling magazine rides our roads", img: "1681295690709-6340be90f967" },
  { t: "Save the date!", s: "Dates for the next edition", img: "1608139446491-2910a9abf308" },
  { t: "Behind the scenes", s: "Course marking with the crew", img: "1633799643552-dbfa97142a28" },
];
export const ECHO = ["1582711012124-a56cf82307a0", "1454908027598-28c44b1716c1", "1684348406379-950ef79e81c9", "1635510238778-eb94974402c1", "1500293669-115211273e5c"];
export const SHOP = [
  { t: "Tech Tee 2026: 44$", p: "Last year's edition. A few sizes left, stock limited.", img: "1576435728678-68d0fbf94e91" },
  { t: "Bottle: 18$", p: "Insulated, logo on both sides.", img: "1595525491210-ae5556191bf4" },
];
