// Rightbench: a fictional remote staffing service. All copy, names, figures and quotes are sample content
// written for this design replica; people shown are Unsplash portraits (see public/rightbench/CREDITS.md).

export const P = (n: number) => `/rightbench/p${n}.jpg`;

export const NAV = {
  links: ["How it works", "Pricing", "Industries", "Stories", "Careers"],
  industries: [
    ["Bookkeeping firms", "Small practices and solo accountants"],
    ["Property managers", "Lettings, block and holiday portfolios"],
    ["Estate agents", "Independent agents and small teams"],
    ["Clinics and practices", "Dental, physio and private care"],
    ["Online shops", "Shopify brands and small marketplaces"],
    ["Coaches and studios", "Consultants, courses and agencies"],
    ["Trades and home services", "Builders, cleaners and installers"],
    ["Law firms", "High street and boutique practices"],
  ],
  signIn: "Sign in",
  cta: "Start matching",
};

export const HERO = {
  kick: "Remote hiring, judged on real work",
  title: ["Meet remote operators built for ", "how you run"],
  lines: [
    "Every operator on our bench is mid-level or senior and has done a paid trial of the job.",
    "See your strongest fits as early as this afternoon.",
  ],
  ask: "Who do you need?",
  chips: ["Executive Assistant", "Operations", "Bookkeeping", "Customer Care", "Marketing", "Not sure yet"],
  fine: "Rather talk it through? The first call costs nothing.",
  cta: "Book a free fit call",
};

export const NOTES = [
  { img: P(9), name: "Tomás V.", role: "Operations Lead, Guadalajara", tag: "Fills your gaps", cls: "n1" },
  { img: P(15), name: "Lerato N.", role: "Operations Lead, Cape Town", tag: "Close match", cls: "n3" },
  { img: P(5), name: "Bea C.", role: "Executive Assistant, Cebu", tag: "Trialled on the job", cls: "n2" },
];

export const HERO_CARD = {
  img: P(13),
  name: "Rosa M.",
  role: "Operations Lead · Cebu",
  badge: "Trial week",
  chip: "Standout",
  lab1: "Work sample scored for your role",
  bars: [
    { k: "Judgment", v: 94, lv: "Strong fit", l: 0 },
    { k: "Accuracy", v: 89, lv: "Good match", l: 1 },
    { k: "Tone", v: 96, lv: "Strong fit", l: 0 },
  ],
  lab2: "From her work sample",
  sample: "Spotted a supplier charging twice for one pallet and got $3,140 back before anyone asked.",
  lab3: "How she works",
  traits: ["Writes before calls", "Closes loops", "Blunt feedback", "Early starts"],
  intro: "90-sec intro · hear her before you book",
};

export const STATS = [
  { v: "9,400", k: "Work samples this month" },
  { v: "<3 days", k: "Median time to shortlist" },
  { v: "96%", k: "Still placed at 6 months" },
  { v: "800+", k: "Teams matched", to: 800, suf: "+" },
];
export const HUB = { v: "Operator hubs", k: "Philippines, Mexico and South Africa" };

export const LOGOS: [string, string][][] = [
  [["Northpine", "a"], ["Cask & Co", "b"], ["HARBOR LANE", "c"], ["fennix", "d"], ["Brightwell", "e"], ["OAKTREE", "f"], ["mosaic realty", "g"]],
  [["Tallow", "b"], ["KITEBIRD", "c"], ["Quarry Legal", "a"], ["larkspur", "d"], ["DRIFTWOOD", "f"]],
];

export const PROBLEM = {
  kick: "The trouble",
  title: "Most hiring mistakes looked great on the call",
  rows: [
    ["Every CV says the same thing", "Lists of tools and duties tell you nothing about how someone handles a messy Tuesday.", "You see a real work sample first"],
    ["Calls reward confidence", "The smoothest talker is not always the steadiest operator, and it shows in month three.", "We match on how you actually run"],
    ["Then the agency vanishes", "Most services send an invoice after the start date and leave the rest to you.", "We stay on after the hire"],
  ],
};

export const STANDARD = {
  kick: "The Rightbench way",
  title: ["Everything a remote hire needs,", "from week one to year one"],
  lede: "We built Rightbench around those three problems. Here is what every team gets.",
  fit: { h: "Matched to how you manage", p: "We chart your working style next to theirs, so their strengths cover your blind spots instead of grinding against them." },
  hours: { h: "Operators who keep your hours", p: "Our people in the Philippines, Mexico and South Africa are matched to the hours your team actually works." },
  senior: { h: "Mid-level and senior only", p: "We place experienced operators who can run whole parts of the business, which is why we cost more than a gig site." },
  local: { h: "Employed properly,\nwith real benefits", p: "We handle contracts, payroll and tax where they live, and proper benefits keep good people with you." },
  plan: { h: "Every hire gets\na 90-day plan", p: "Early wins on fixed dates, with a success lead checking in. Nobody is counting minutes on a timesheet." },
  guar: { h: "A replacement promise for\nas long as you stay", p: "Every hire gets a two-week check-in, so a weak fit shows up early. If a hire ever stops working out, we find you the next one.", chips: ["Check-in at week two", "Replacement included"] },
};

export const ROLES = ["Executive Assistant", "Operations", "Bookkeeping", "Customer Care", "Marketing"];
export const READY = {
  kick: "On the bench",
  title: ["Meet the operators", "before you decide"],
  lede: "Pick a role and see who could start.",
  cta: "See full profiles, free",
  note: "Sample profiles. Names shortened, people are stock portraits.",
};

type Cand = { img: string; name: string; role: string; yrs: number; proof: string; tags: string[] };
export const CANDS: Cand[][] = [
  [
    { img: P(1), name: "Ana L.", role: "Executive Assistant, Manila", yrs: 8, proof: "On her trial, Ana cleared an 80-email backlog to the six that needed the founder and drafted replies in his voice. Reviewers praised what she chose to leave alone.", tags: ["Inbox control", "Founder voice", "Triage"] },
    { img: P(8), name: "Priya D.", role: "Executive Assistant, Johannesburg", yrs: 7, proof: "Priya rebuilt a week that had four clashing meetings across two time zones and kept the owner's thinking time intact. Each trade-off came with a one-line reason.", tags: ["Diary defence", "Time zones", "Judgment"] },
    { img: P(10), name: "Clara F.", role: "Executive Assistant, Monterrey", yrs: 6, proof: "Clara turned five scattered team updates into a two-page board pack and sent it a day early. It went out without a single edit.", tags: ["Board packs", "Summaries", "Ahead of time"] },
  ],
  [
    { img: P(13), name: "Rosa M.", role: "Operations Lead, Cebu", yrs: 9, proof: "Rosa found a supplier charging twice for one pallet, worth $3,140, without being asked to look. Then she added a check so it cannot slip through again.", tags: ["Finding leaks", "Supplier checks", "Prevention"] },
    { img: P(9), name: "Tomás V.", role: "Operations Lead, Guadalajara", yrs: 10, proof: "Tomás cleaned a 160-row vendor sheet and wrote a two-step fix for late payers. His notes were clear enough for a new starter to follow.", tags: ["Clean systems", "Vendor ops", "Playbooks"] },
    { img: P(15), name: "Lerato N.", role: "Operations Lead, Cape Town", yrs: 7, proof: "Lerato turned a long chat thread into a refunds process the reviewer adopted as written. Every step had one owner and one deadline.", tags: ["Process writing", "Ownership", "Clarity"] },
  ],
  [
    { img: P(3), name: "Joy R.", role: "Bookkeeper, Davao", yrs: 8, proof: "Joy reconciled a quarter of card spend in an afternoon and flagged three subscriptions nobody had used since spring.", tags: ["Reconciliation", "Spend audits", "Month end"] },
    { img: P(14), name: "Diego S.", role: "Bookkeeper, Puebla", yrs: 6, proof: "Diego untangled mixed personal and business costs for a sole trader and left a short note on what to change next year.", tags: ["Clean ledgers", "Sole traders", "Plain notes"] },
    { img: P(12), name: "Naledi K.", role: "Accounts Assistant, Durban", yrs: 5, proof: "Naledi chased nine overdue invoices with polite, firm emails and recovered six of them inside the trial week.", tags: ["Credit control", "Tone", "Follow-through"] },
  ],
  [
    { img: P(6), name: "Marco P.", role: "Customer Care Lead, Manila", yrs: 7, proof: "Marco answered forty sample tickets and cut the average reply to a third of its length without losing warmth.", tags: ["Ticket triage", "Short replies", "Warmth"] },
    { img: P(7), name: "Sofía G.", role: "Customer Care, Querétaro", yrs: 5, proof: "Sofía rewrote the returns macros in Spanish and English and spotted the one policy that kept causing refunds.", tags: ["Bilingual", "Macros", "Root causes"] },
    { img: P(11), name: "Sipho M.", role: "Customer Care, Pretoria", yrs: 6, proof: "Sipho calmed an angry sample caller, solved the issue on the call and logged a fix for the product team.", tags: ["Calm calls", "Escalations", "Feedback loops"] },
  ],
  [
    { img: P(16), name: "Paulo T.", role: "Marketing Manager, Quezon City", yrs: 7, proof: "Paulo reworked a four-email welcome sequence and showed the maths behind the expected lift. He cut the email that was not pulling its weight.", tags: ["Email flows", "Funnel maths", "Editing"] },
    { img: P(5), name: "Bea C.", role: "Content Marketer, Cebu", yrs: 5, proof: "Bea turned one long interview into a month of posts and a newsletter that the reviewer said sounded exactly like the founder.", tags: ["Repurposing", "Founder voice", "Calendars"] },
    { img: P(4), name: "Ricardo H.", role: "Growth Marketer, Mexico City", yrs: 9, proof: "Ricardo read a messy ads report and wrote a one-page summary with three moves, ranked by cost. The owner acted on it the same day.", tags: ["Reporting", "Ads", "Priorities"] },
  ],
];

export const STEPS = {
  kick: "How it works",
  title: "Hire in three steps",
  items: [
    ["Tell us the job", "One call about the work, your hours and how you like to run things."],
    ["Meet your best three", "Trialled on the job and matched to you, inside three days."],
    ["We take care of the rest", "Contracts, payroll, benefits\nand a 90-day plan."],
  ],
  more: "See the full process",
};

export const WALL = {
  title: "Owners who hire on proof",
  tag: "Work first, promises second",
  tag2: "Remote hiring",
  cta: "Read more sample stories",
  reviews: [
    { img: P(3), name: "Hana W.", role: "Practice Manager, Fernhill Dental", q: "For once we were genuinely keen on every shortlisted person and could not wait to meet them." },
    { img: P(6), name: "Oliver B.", role: "Founder, Kitebird Studio", q: "After a short handover week everything ran so smoothly that I stopped checking her work at all." },
    { img: P(10), name: "Imogen R.", role: "Director, Larkspur Lettings", q: "We cut hiring costs by half, grew the portfolio and finally have a hiring process we trust." },
    { img: P(11), name: "Sam O.", role: "Co-owner, Driftwood Builds", q: "Our new coordinator booked a big job in his first week, and now we are hiring two more." },
  ],
};

export const TEASE = {
  eb: "Style check · Your working profile",
  title: "What kind of manager are you?",
  lede: "See how you delegate, decide and like to work, in about three minutes",
  script: "Your working style is waiting…",
  cta: "Take the style check",
};

export const PRICE = {
  kick: "Pricing",
  title: "Priced around the person",
  lede: ["Their rate plus proper benefits.", "You see it before the first call."],
  cards: [
    ["Their hourly rate", "Set by the operator", "They name what they want to earn, and you see it before you meet."],
    ["Benefits", "Covered by us", "Health cover, paid leave, kit and training for your hire."],
    ["Your price", "One simple number", "Payroll, compliance and your success lead are all included."],
  ],
  range: "Most full-time roles land between $2,300 and $2,900 a month",
  range2: "Senior and specialist roles can cost more.",
  link: "See pricing",
};

export const FAQ = {
  title: "What owners ask first",
  items: [
    ["How is this different from a freelance marketplace?", "Marketplaces leave the vetting to you. We place mid-level and senior operators who have already done a paid trial of the job and are matched to how you work, priced on their own rate plus benefits, with a 90-day plan behind every hire."],
    ["How quickly can I meet people?", "For common roles you can meet trialled operators the same day. Your best three arrive within three days of your first call."],
    ["Does software pick who I meet?", "No. Software scores how each person did on the trial. Someone on our team reads every result and decides who you meet, and you decide who you hire."],
    ["Am I locked in?", "Nothing is binding until you choose someone. Once you hire, placements start with a three-month term."],
    ["What if a hire is not working out?", "The replacement promise lasts as long as you stay with us. Every hire has a two-week check-in, so a weak fit shows up early, and if it ever stops working we find you the next person."],
    ["Can I move over from my current provider?", "Yes. Tell us what your current assistant handles and we will match you with operators already trialled on that kind of work."],
  ],
};

export const CLOSER = {
  title: "Find your operator",
  lede: "Tell us the job and we will show you who can actually do it.",
  a: "Start matching",
  b: "Talk to our team",
  fine: "Nothing is binding until you choose who to hire.",
};

export const PEEK_LINES = [
  "Psst. Your operator is in here 👀",
  "Work first, guesswork never 🦉",
  "Shortlists in about three days ✨",
  "Tap me again. Go on 🎉",
  "Right, now go hire someone 💚",
];

export const FOOT = {
  tag: "Work first, promises second",
  sub: ["We show how remote operators perform", "for you before they ever reach your inbox."],
  cols: [
    ["Proof", ["The method", "Sample stories", "Research"]],
    ["Hiring now", ["How it works", "Pricing", "Industries", "Stories", "FAQs"]],
    ["For operators", ["Open roles", "How we hire", "Apply", "Operator FAQs"]],
    ["Company", ["About", "Start matching", "Take the style check"]],
  ] as [string, string[]][],
  legal: ["Privacy", "Terms"],
  note: "Design replica for the Motion Library, after the layout and motion of assistantly.com. Rightbench is fictional; names, figures, reviews and profiles are samples, and portraits are Unsplash stock photos.",
};
