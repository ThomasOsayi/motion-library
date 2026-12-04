export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const HERO = {
  title: ["Cue the", "house lights"],
  lede: "We stage rooms, launches and live nights that people keep talking about on the way home.",
};

/* hero card: what plays inside the card as it grows to fill the screen */
export const REEL = [
  { img: "1561489413-985b06da5bee", cap: "Built by hand" },
  { img: "1527529482837-4698179dc6ce", cap: "Crew of makers" },
  { img: "1492684223066-81342ee5ff30", cap: "Every seat counts" },
];
export const REEL_CITIES = ["Lisbon", "Ghent", "Porto", "Turin", "Leeds"];
export const REEL_AERIAL = "1499856871958-5b9627545d1a";

export const STATEMENT = ["Built for the", "encore. We make", "rooms that crowds", "replay long after", "the last song."];
export const STATEMENT_IMG = "1506157786151-b8491531f063";

export const PROJECTS = [
  {
    title: "Harbourline Summit 2026: Rotterdam. Four halls, one long weekend.",
    cat: "Congresses", city: "Rotterdam",
    desc: "Sample project. 6,200 delegates, four halls and a closing dinner on the quay.",
    img: "1587825140708-dfaf72ae4b04",
  },
  {
    title: "Northfield Cup Final: a stadium dressed like a living room",
    cat: "Arenas", city: "Leeds",
    desc: "Sample project. 3,400 hospitality guests across seven lounges, built in a week.",
    img: "1492684223066-81342ee5ff30",
  },
  {
    title: "Lumen Expo: forty metres of stand in nine days",
    cat: "Exhibits", city: "Milan",
    desc: "Sample project. A modular pavilion with a working café and a rooftop for demos.",
    img: "1563841930606-67e2bce48b78",
  },
  {
    title: "Copperleaf Gala: two hundred tables, one candlelit hall",
    cat: "Events", city: "Porto",
    desc: "Sample project. A warehouse turned into a ballroom, then back again by Monday.",
    img: "1519167758481-83f550bb49b3",
  },
  {
    title: "Field Notes Forum: ideas, coffee and a very long table",
    cat: "Congresses", city: "Ghent",
    desc: "Sample project. Three days, 120 leaders, one table that ran the length of the room.",
    img: "1505373877841-8d25f7d46678",
  },
];

/* invented names only, flagged as sample in the UI */
export const CLIENTS = [
  "Halverd", "Moonrow", "Pilotfish", "Brightwater Labs", "Kestrel & Co", "Orbis Rail", "Tamarind",
  "Novaline", "Greyhaven", "Quillstone", "Saltmarsh Group", "Verdigris", "Lanternfield", "Ashby Motors", "Copperleaf",
];

export const SERVICES = [
  {
    name: "Events", bg: "#f7ffdc", sub: "Launches, Galas, Brand Nights and Live Content",
    body: "From product reveals to midnight dinners, we plan nights that line up the brief, the brand and the people in the room.",
    img: "1464366400600-7168b8af9bc3",
  },
  {
    name: "Exhibits", bg: "#d1f3f5", sub: "Stands, Pavilions, Roadshows and Pop-up Builds",
    body: "Being there is the easy part. We design modular spaces that invite people in, keep them talking and pack down clean.",
    img: "1560439514-4e9645039924",
  },
  {
    name: "Congresses", bg: "#ddd9ff", sub: "Summits, Offsites, Delegate Journeys",
    body: "Big agendas, small details. We run meetings that keep a thousand people on time and still feel personal.",
    img: "1540575467063-178a50c2df87",
  },
  {
    name: "Arenas", bg: "#ffddc4", sub: "Matchdays, Fan Zones and Venue Dressing",
    body: "We turn concrete bowls into places to linger, from hospitality lounges to the walk out of the tunnel.",
    img: "1522158637959-30385a09e0da",
  },
];

export const NOTES = [
  {
    meta: [["Guests", "2,400"], ["Format", "Gala dinner"], ["Season", "Winter"], ["City", "Porto"]],
    quote: "We had nine days, an empty warehouse and a brief that just said candlelight. The room looked like it had always been there.",
    who: "Producer's note", role: "Copperleaf Gala, sample",
    img: "1505236858219-8359eb29e329",
  },
  {
    meta: [["Guests", "3,400"], ["Format", "Hospitality"], ["Season", "Spring"], ["City", "Leeds"]],
    quote: "Seven lounges, one tunnel and a forecast of rain. We built the roof first and the party second.",
    who: "Site lead's note", role: "Northfield Cup Final, sample",
    img: "1459865264687-595d652de67e",
  },
  {
    meta: [["Guests", "120"], ["Format", "Leadership forum"], ["Season", "Autumn"], ["City", "Ghent"]],
    quote: "The whole plan fitted on one long table. Everyone could see everyone, and nobody checked their phone.",
    who: "Planner's note", role: "Field Notes Forum, sample",
    img: "1556761175-b413da4baf72",
  },
];

export const STATS = [
  { n: "180", sup: "+", label: ["Shows", "Produced"], desc: "Big rooms, small rooms. Each one built to leave a mark.", img: "1459865264687-595d652de67e" },
  { n: "94", sup: "%", label: ["Clients", "Return"], desc: "Most of our work comes back around. That is the best review we know.", img: "1523580494863-6f3031224c94" },
  { n: "17", sup: "", label: ["Crew", "Languages"], desc: "One crew, seventeen languages and a lot of good translations.", img: "1528605248644-14dd04022da1" },
  { n: "2.4", sup: "K", label: ["Coffees", "a Season"], desc: "Load-ins start early. We keep a running count, honestly.", img: "1533174072545-7a4b6ad7a6c3" },
];

export const CITIES = ["Lisbon", "Porto", "Ghent", "Turin", "Leeds", "Bergen", "Lyon", "Kraków", "Valencia", "Bremen", "Utrecht", "Bilbao", "Tallinn"];
export const REGIONS = [
  { name: "Western Europe", cities: "Lisbon, Porto, Ghent, Lyon, Leeds, Utrecht, Bilbao, Valencia, Bremen, Turin" },
  { name: "Northern Europe", cities: "Bergen, Tallinn, Aarhus, Turku" },
  { name: "Central Europe", cities: "Kraków, Brno, Graz, Ljubljana" },
];

export const JOURNAL = [
  { date: "14.10.26", color: "#2e9e73", title: "Load-in at dawn: what a stadium looks like before the crowd arrives", body: "Four hours before gates open, the bowl is quiet. This is where most of a matchday is really won: cables taped, lounges dressed, a hundred small checks done twice." },
  { date: "02.09.26", color: "#ddd9ff", title: "Why we sketch every room by hand before it goes near a render", body: "A pencil plan is fast, cheap and easy to argue with. We draw the walk from the door to the bar before anything else, then build the room around it." },
  { date: "21.07.26", color: "#4d73e0", title: "Ten small things exhibitors forget, and how to plan around them", body: "Power on the wrong side, a door that opens into the stand, nowhere to put coats. None of it is glamorous and all of it shows up on the day." },
];

export const CONTACT_IMG = "1530103862676-de8c9debad1d";

export const MENU = ["About", "Events", "Exhibits", "Congresses", "Arenas", "Projects", "Journal", "Contact"];
