// Sample copy for the Apotheka replica. Apotheka is fictional; every name, figure and listing is sample content.

export const NAV_L = [
  { label: "Buy", href: "#listings" },
  { label: "Sell", href: "#push" },
  { label: "Resources", href: "#resources" },
];
export const NAV_R = [
  { label: "About", href: "#family" },
  { label: "Approach", href: "#steps" },
  { label: "Contact", href: "#footer" },
];

export const HERO = {
  eyebrow: "Step in with confidence",
  title: ["Buy and sell", "pharmacies"],
  mark: ["minus the", "migraine"],
  body: "Apotheka does more than find you the right pharmacy. We help you take it on with real independence: advice, training, digital tools and follow-up after the keys change hands.",
  buy: "I'm buying",
  sell: "I'm selling",
};

export const MISSION = {
  eyebrow: "Your pharmacy, peace of mind",
  title: ["More than a simple", "dispensary deal:"],
  mark: ["here's our mission"],
  cards: [
    { hand: "heart", title: "A calm purchase", body: "Full transparency, the right numbers at the right time and short courses so you feel ready to run the counter." },
    { hand: "snap", title: "Paperwork, lightened", body: "Online tools and a process rebuilt for the way independent pharmacists work today." },
    { hand: "wave", title: "Always within reach", body: "Our advisors go further than the transaction. They pick up the phone, know your file by heart and stay in step with your plans." },
  ],
};

export const STEPS = {
  eyebrow: "Your needs, our answers",
  title: ["A path", "for the bold."],
  mark: ["Not an obstacle course"],
  cta: "Discover the approach",
  cards: [
    { title: "One advisor for a project that holds up", body: "Buying or selling a pharmacy can make your head spin. Apotheka hands you the controls with regular one-to-one sessions, a review of your numbers and a lot more besides." },
    { title: "Buy or sell without the hassle", body: "We are there at every stage and check every line so nothing slips. Whether you are taking over a dispensary or handing one on, no nasty surprises." },
    { title: "Need a valuation?", body: "Every solid sale or negotiation starts with a fair price. Our team brings years of deals to the table to value your pharmacy properly." },
    { title: "Coaching so day one feels easy", body: "Leading a team will be your everyday. Better to arrive ready: Apotheka pairs you with working pharmacists and managers who have been there." },
  ],
};

export const PUSH = [
  { hand: "fistbump", eyebrow: "Sell your pharmacy", title: ["Ready for a", "change of air?"], cta: "Find out more" },
  { hand: "pill", eyebrow: "Buy your pharmacy", title: ["Ready to put", "your name above", "the door?"], cta: "Find out more" },
];

export type Listing = { badge?: "Exclusive" | "New" | "Turnkey"; ref: string; title: string; type: string; area: string; region: string; band: "lt17" | "mid" | "gt3"; tags: string[] };
export const LISTINGS: Listing[] = [
  { badge: "Exclusive", ref: "Ref. 06448204", title: "Harbourside gem, very well kept", type: "Seaside", area: "Cornwall (TR)", region: "south-west", band: "mid", tags: ["exclusive", "frr"] },
  { badge: "New", ref: "Ref. 13680151", title: "The steady one", type: "Town", area: "West Yorkshire (LS)", region: "yorkshire", band: "lt17", tags: ["new"] },
  { badge: "Turnkey", ref: "Ref. 01192334", title: "Market town pharmacy near York", type: "Town", area: "North Yorkshire (YO)", region: "yorkshire", band: "mid", tags: ["turnkey"] },
  { badge: "Exclusive", ref: "Ref. 13842015", title: "Manchester, £5M+, confidential file", type: "Neighbourhood", area: "Greater Manchester (M)", region: "north-west", band: "gt3", tags: ["exclusive"] },
  { badge: "Turnkey", ref: "Ref. 71013169", title: "Only pharmacy in a Cotswold village", type: "Rural", area: "Gloucestershire (GL)", region: "south-west", band: "lt17", tags: ["turnkey", "frr"] },
  { badge: "New", ref: "Ref. 13582188", title: "Ready to be reinvented", type: "Village", area: "Lancashire (PR)", region: "north-west", band: "lt17", tags: ["new"] },
  { ref: "Ref. 73538937", title: "Lakeland pharmacy, 15 minutes from Keswick", type: "Mountain", area: "Cumbria (CA)", region: "north-west", band: "mid", tags: [] },
  { ref: "Ref. 38876259", title: "Busy corner pharmacy in a big Midlands city", type: "Neighbourhood", area: "West Midlands (B)", region: "midlands", band: "gt3", tags: [] },
  { badge: "New", ref: "Ref. 06982737", title: "Brighton, small but beautifully run", type: "Seaside", area: "East Sussex (BN)", region: "south-east", band: "lt17", tags: ["new"] },
  { badge: "Exclusive", ref: "Ref. 06029467", title: "Norwich west, comfortable and cosy", type: "Shopping centre", area: "Norfolk (NR)", region: "east", band: "mid", tags: ["exclusive"] },
];

export const REGIONS: { id: string; label: string; counties: string[] }[] = [
  { id: "north-west", label: "North West", counties: ["Cumbria (CA)", "Lancashire (PR)", "Greater Manchester (M)", "Merseyside (L)"] },
  { id: "yorkshire", label: "Yorkshire", counties: ["North Yorkshire (YO)", "West Yorkshire (LS)", "South Yorkshire (S)"] },
  { id: "midlands", label: "Midlands", counties: ["West Midlands (B)", "Derbyshire (DE)", "Leicestershire (LE)"] },
  { id: "east", label: "East of England", counties: ["Norfolk (NR)", "Suffolk (IP)", "Cambridgeshire (CB)"] },
  { id: "south-east", label: "South East", counties: ["East Sussex (BN)", "Kent (CT)", "Surrey (GU)"] },
  { id: "south-west", label: "South West", counties: ["Cornwall (TR)", "Devon (EX)", "Gloucestershire (GL)", "Bristol (BS)"] },
];
export const BANDS = [
  { id: "lt17", label: "Under £1.7M" },
  { id: "mid", label: "£1.7M to £3M" },
  { id: "gt3", label: "Over £3M" },
];
export const STRENGTHS = [
  { id: "frr", label: "Freehold" },
  { id: "exclusive", label: "Exclusive" },
  { id: "turnkey", label: "Turnkey" },
  { id: "new", label: "New" },
];
export const PLACES = ["Village", "Seaside", "Shopping centre", "Neighbourhood", "Mountain", "Rural", "Town"];

export const FAQ = {
  eyebrow: "Your questions",
  title: ["Pharmacy deals:", "the FAQ by Apotheka"],
  cta: "Our answers",
  cards: [
    { title: "Why use a pharmacy transaction specialist?", body: "Whether you are looking for a pharmacy to buy or thinking about selling your own, a pharmacy transaction is a commitment. Every deal touches regulation, staff, stock and premises at once, so a specialist keeps the moving parts in order." },
    { title: "What does a pharmacy transaction cost?", body: "The cost depends on whether you are buying or selling. Fees are not split the same way between buyer and seller and also depend on how the deal is structured, as a business sale or a share sale." },
    { title: "What are the steps of a pharmacy sale?", body: "The steps are the same whether you buy or sell. The process follows a legal and regulatory frame of its own and runs step by step from first contact to the day you take over the dispensary." },
    { title: "How long does a pharmacy transaction take?", body: "A pharmacy transaction takes four to eight months on average, for a purchase or a sale, depending mostly on financing and the regulator's approvals." },
  ],
};

export const COMMUNITY = {
  eyebrow: "A community of (future) professionals",
  title: ["Good advice,"],
  mark: ["well dispensed"],
  body: "Apotheka is about sharing the good stuff, because you should know much more, much sooner, to make the right calls.",
  posts: [
    { img: "", tags: ["Article", "Business"], date: "04/01/2027", title: "Happy new year 2027", body: "Here is to the year ahead." },
    { img: "/apotheka/blog-blister.jpg", tags: ["Article", "Practice"], date: "13/01/2027", title: "Dispensing pain relief", body: "What the new guidance on stronger painkillers means behind your counter." },
    { img: "/apotheka/blog-shop.jpg", tags: ["Article", "Enterprise"], date: "10/02/2026", title: "Pharmacy: business or shares?", body: "Buying a pharmacy goes through several steps, starting with one question: do I buy the business itself, or the company that owns it?" },
    { img: "/apotheka/blog-orange.jpg", tags: ["Article", "Legal"], date: "15/10/2025", title: "Pharmacies and the commercial lease", body: "The lease is one of the contracts a pharmacy cannot live without: it sets the terms for the premises and the relationship with the landlord." },
    { img: "/apotheka/blog-pills.jpg", tags: ["Article", "Finance"], date: "15/11/2025", title: "Reading the value of a pharmacy: the key ratios", body: "Valuing a pharmacy today takes more than a glance at the accounts. Beyond the figures, you need to understand what the business can really generate." },
  ],
  topics: ["B2B", "Enterprise", "Study and training", "Practice", "Finance", "Legal"],
  event: { tags: ["Event", "Practice"], date: "20/03/2027 in Leeds", title: ["Pharmacy day:", "AI behind", "the counter"], cta: "See the event" },
};

export const FAMILY = {
  eyebrow: "The family",
  title: ["Here for you."],
  mark: ["Right next door."],
  body: "From Leeds to Bristol, by way of Manchester and Norwich, Apotheka advisors are never far away.",
  cta: "About us",
  people: [
    { id: "nora", name: "Nora", motto: "Make your plans shine", img: "/apotheka/team-1.jpg", tags: ["LS", "BD", "HX", "YO", "HG"], lon: -1.55, lat: 53.8 },
    { id: "theo", name: "Theo", motto: "Pharmacy is life", img: "/apotheka/team-2.jpg", tags: ["M", "SK", "WA", "BL", "OL", "PR"], lon: -2.24, lat: 53.48 },
    { id: "ravi", name: "Ravi", motto: "Free to be yourself", img: "/apotheka/team-3.jpg", tags: ["BS", "BA"], lon: -2.59, lat: 51.45 },
    { id: "elin", name: "Elin", motto: "People first, always", img: "/apotheka/team-4.jpg", tags: ["NR", "IP", "CB", "PE", "CO", "SG", "LU", "MK"], lon: 1.1, lat: 52.63 },
  ],
};

export const FOOTER = {
  cards: [
    { hand: "point", title: "Stay in the loop", body: "Every month, our best advice and the dates of upcoming events.", cta: "Join the newsletter" },
    { hand: "ok", title: "And your project?", body: "We are here to talk through your plans and ambitions.", cta: "Talk to an advisor" },
  ],
  links: ["About", "Approach", "Buy", "Sell", "Resources", "Contact"],
  legal: ["Legal notice", "Privacy", "Credits"],
};

export const NOTE = "Design replica of phamilypharma.com for study. Apotheka is fictional; all names, prices and copy are sample content.";
