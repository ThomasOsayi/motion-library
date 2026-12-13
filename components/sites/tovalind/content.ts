// Tova Lind: a fictional commercials director. Every client, film title, producer and figure is sample content; stills from Unsplash.

export const NAME = ["tova", "lind"];
export const HANDLE = "(tovalind)";
export const EMAIL = "hello@tovalind.example";

export const HERO = {
  title: ["Directors", "Reel", "2026"],
  bio: ["Tova Lind is a commercials director", "from Malmö, Sweden and co-founder", "of Long Take Films"],
};

const w = (n: number) => `/tovalind/w${String(n).padStart(2, "0")}.jpg`;
// [brand, film, grid column start (of 12), span, ratio]
type Raw = [string, string, number, number, "16/9" | "4/3"];
const RAW: Raw[][] = [
  [["Nordfjord Air", "The Long Way Home", 4, 7, "16/9"]],
  [["Kolm Denim", "Stand Very Still", 3, 6, "4/3"], ["Brightwater", "The Night Shift", 9, 4, "4/3"]],
  [["Brightwater", "The Lift", 5, 5, "16/9"]],
  [["Tellus Mobile", "Wrong Number", 7, 6, "4/3"], ["Mjölk Dairy", "Ask the Cow", 3, 4, "4/3"]],
  [["Brightwater", "Full Stadium", 4, 7, "16/9"]],
  [["Parcelly", "The Biggest Week", 7, 6, "4/3"]],
  [["Static Magazine", "Loud Mothers", 3, 5, "16/9"], ["Saltviken", "Slow Living", 8, 4, "4/3"]],
  [["Tellus Mobile", "Two for Tuesday", 5, 5, "16/9"]],
  [["Bazaarly", "Sell the Couch", 3, 6, "4/3"], ["Caffè Orso", "Morning Ritual", 9, 4, "4/3"]],
  [["Caffè Orso", "The Real Thing", 5, 5, "16/9"]],
  [["Fixit Glue", "One Minute", 7, 6, "4/3"], ["Harbor Bank", "Tomato Day", 3, 4, "4/3"]],
  [["Tellus Mobile", "Interviews", 5, 5, "16/9"]],
  [["Vinto", "A New Look", 3, 5, "16/9"]],
  [["Ostra Wafers", "The Visitor", 4, 7, "16/9"]],
  [["Pale Ale Co.", "Beach Day", 3, 6, "4/3"], ["Tellus Mobile", "The Seat Beside You", 9, 4, "4/3"]],
  [["Sunny Rolls", "The Turnaround", 5, 5, "16/9"]],
];
let k = 0;
export const ROWS = RAW.map((row) => row.map(([brand, film, col, span, ratio]) => ({ brand, film, col, span, ratio, img: w((k++ % 22) + 1) })));

export const CONTACT = {
  heading: "Say hello",
  quote: "I'm terrible at answering email",
  hurry: "In a hurry? Please contact my lovely producers",
  locations: [
    { region: "United Kingdom", name: "Northlight", lines: ["Unit 4, 12 Canal Yard", "London E8 0AA", "+44 (0)20 0000 0000", "uk@northlight.example"] },
    { region: "France", name: "Maison Plan", lines: ["18 rue des Ateliers", "75011 Paris", "+33 (0)1 00 00 00 00", "paris@maisonplan.example"] },
    { region: "United States", name: "Bright Room", lines: ["220 Lincoln Blvd", "Venice, CA 90291", "(310) 000-0000", "hello@brightroom.example"] },
    { region: "Germany and Austria", name: "Filmhaus Elbe", lines: ["Speicherstraße 7", "20457 Hamburg", "+49 40 0000000", "info@filmhauselbe.example"] },
    { region: "Nordics", name: "Long Take Films", lines: ["Stora Varvsgatan 1", "211 19 Malmö", "+46 40 000 000", "hej@longtake.example"] },
  ],
  repped: [["Northlight", "UK"], ["Maison Plan", "FR"], ["Bright Room", "US"], ["Filmhaus Elbe", "DE"], ["Long Take Films", "SE"]],
};

export const SOCIAL = ["Mail", "Vimeo", "Instagram"];

export const BIO = {
  intro: ["Tova was just named one of the", "ten directors to watch this year", "by a trade magazine (sample)."],
  label: "About Tova",
  timeline: [
    { img: "/tovalind/t01.jpg", cap: "Film school, Gothenburg / SE", year: "", text: "She studied documentary first and fiction later, and still shoots every job as if nobody is acting." },
    { img: "/tovalind/t02.jpg", cap: "First projector, Malmö / SE", year: "(2009)", text: "A secondhand projector and a bedsheet turned a flat in Malmö into a weekly cinema for friends." },
    { img: "/tovalind/t03.jpg", cap: "Shooting in the fjords / NO", year: "(2015)", text: "Her first big commercial was shot over nine days of rain, with a crew of eleven and one very patient horse." },
    { img: "/tovalind/t04.jpg", cap: "Edit suite, Copenhagen / DK", year: "(2018)", text: "She cuts her own rough edits, usually at night, usually to the wrong music on purpose." },
    { img: "/tovalind/t05.jpg", cap: "Long Take Films, Malmö / SE", year: "(2021)", text: "With two producers she opened Long Take Films, a small company for directors who like people more than gear." },
  ],
  quote: ["“One of the warmest", "comic voices working", "in advertising today.”"],
  quoteBy: "Sample press quote",
  viralLabel: "Most watched",
  viralTitle: "Ask the Cow",
  views: 48201733,
  awards: [["Gold, Film Craft", "Sample festival, 2024"], ["Silver, Comedy", "Sample awards, 2023"], ["Best New Director", "Sample showcase, 2019"]],
};

export const FOOTNOTE = "Design replica for study, after alitwotimes.com (Awwwards Site of the Month, August 2020). Tova Lind, her clients, films, producers and press are fictional sample content; stills from Unsplash.";
