// Sample content for the Leeward Yacht Group design replica. Brokerage, people, yachts, prices and quotes are invented.
export const NAV = [
  { label: "Our services", drop: true },
  { label: "Our yachts" },
  { label: "Resources" },
  { label: "About us", drop: true },
  { label: "FAQ" },
  { label: "Contact us" },
];

export const YACHTS = [
  { name: "Saltglass", img: "/leeward/y1.jpg", specs: [["Manufacturer", "Halyard Marine"], ["Model", "HM 48"], ["Year built", "2023"], ["Length", "14.60 m / 47.9 ft"], ["Price", "$1,180,000 USD"]] },
  { name: "Merrow Bay", img: "/leeward/y2.jpg", mimg: "/leeward/y2-m.jpg", specs: [["Manufacturer", "Tern Yachts"], ["Model", "Tern 62"], ["Year built", "2019"], ["Length", "18.90 m / 62 ft"], ["Price", "$3,450,000 USD"]] },
  { name: "Kittiwake", img: "/leeward/y3.jpg", specs: [["Manufacturer", "Northline Composites"], ["Model", "Northline 55"], ["Year built", "2024"], ["Length", "16.8 m / 55 ft"], ["Price", "POA"]] },
  { name: "Blue Lantern", img: "/leeward/y4.jpg", specs: [["Manufacturer", "Halyard Marine"], ["Model", "HM 52"], ["Year built", "2017"], ["Length", "15.9 m / 52 ft"], ["Price", "$1,095,000 USD"]] },
];

export const SERVICES = [
  { t: "Buy Yacht", d: "Ready to buy? Start with people who have sailed what they sell. We shortlist, survey and sea-trial with you, and tell you plainly when a boat is not the one.", img: "/leeward/s1.jpg" },
  { t: "Sell Yacht", d: "We price from real sold data, prepare the boat properly and put it in front of the buyers who are actually looking for it, then handle the paperwork to the last signature.", img: "/leeward/s2.jpg" },
  { t: "Build Yacht", d: "From the first sketch with the yard to the launch day, we sit on your side of the table for specification, contracts, build visits and sea trials.", img: "/leeward/s3.jpg" },
  { t: "Shore Support", d: "Crew, refits, berths and logistics handled from the dock, so the time you spend aboard is time spent sailing.", img: "/leeward/s4.jpg" },
];

export const BENEFITS = [
  { t: "Hands-on technical know-how", d: "Our brokers have skippered, delivered and refitted the boats we list, so the questions get asked before the survey does." },
  { t: "A record that holds up", d: "Years of performance yacht deals across three oceans, with buyers who come back for the next one (sample figures)." },
  { t: "Independent advice", d: "We are not tied to a yard or a brand, which leaves us free to tell you what we would buy with our own money." },
  { t: "A boat chosen for you", d: "Market knowledge and a long list of private sellers, narrowed down to the few boats that fit how you actually sail." },
];

export const JOURNEYS = [
  { name: "Tidemark", meta: ["58 ft", "Undisclosed", "2012 (Refit 2023)"], line: "A blue-water cruiser for a family's first ocean year.", who: "The Ashby family", role: "Sample client story", text: "A family of four wanted one boat that could cross an ocean and still be easy to handle short-handed. We found it, refitted it and sailed the delivery with them.", img: "/leeward/j1.jpg" },
  { name: "Petrel", meta: ["44 ft", "Undisclosed", "2018"], line: "A light, quick boat for weekend racing and long summers.", who: "Noor and Ellis", role: "Sample client story", text: "They wanted speed without a race crew. A smaller, lighter hull turned out to be the answer, and it is the boat they still race every season.", img: "/leeward/j2.jpg" },
  { name: "Wayfarer", meta: ["62 ft", "Undisclosed", "2016 (Refit 2022)"], line: "A refit that turned a tired charter boat into a home.", who: "Matteo R.", role: "Sample client story", text: "A former charter catamaran, bought below market and rebuilt over one winter with a yard we trust, now cruising the islands full time.", img: "/leeward/j3.jpg" },
];

export const REVIEWS = [
  { q: "We knew which boat we wanted. They talked us out of it, and into a better one.", t: "Plain advice, fast answers and a survey we could understand. We would buy through them again.", who: "Sample review", role: "Placeholder buyer quote" },
  { q: "They sold our boat in six weeks and every buyer they brought was serious.", t: "The listing was honest, the photos were good and the paperwork never landed on our desk.", who: "Sample review", role: "Placeholder seller quote" },
  { q: "The build visits alone paid for the fee.", t: "Every time the yard had a question, we had someone on our side who knew the answer.", who: "Sample review", role: "Placeholder new-build quote" },
];

export const FAQS = [
  { q: "Why choose Leeward Yacht Group?", a: "We are an independent brokerage that puts the client first. Every broker has years at sea, and we only take on as many clients as we can look after properly." },
  { q: "What does a broker actually do?", a: "A broker finds, checks and negotiates for you, manages surveys, sea trials and closing, and makes sure nothing in the paperwork surprises you later." },
  { q: "Do you only work with multihulls?", a: "Most of our work is performance catamarans and fast monohulls, but we advise on any boat where speed and seakeeping matter." },
  { q: "What makes the team different?", a: "We have built, raced, delivered and repaired the boats we sell, so our advice comes from the deck, not the brochure." },
  { q: "Where do you operate?", a: "From two offices on the water, with brokers who travel to wherever the boat is." },
];

export const RESOURCES = [
  { d: "08.09.2026", t: "Island hopping in the shoulder season: where to sail when the crowds leave", tag: "Lifestyle", img: "/leeward/r1.jpg" },
  { d: "21.08.2026", t: "Reading a survey report: the five lines that matter most", tag: "Guides", img: "/leeward/r2.jpg" },
  { d: "30.07.2026", t: "Single-handed across the bay: notes from a delivery skipper", tag: "News", img: "/leeward/r3.jpg" },
];
