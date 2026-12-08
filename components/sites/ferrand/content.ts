// Ferrand Hale: a fictional London boutique for business disputes, restructuring and distressed acquisitions.
// Every name, case, date, number and address below is a sample written for this design replica.

/** Unsplash crop helper. `bw` bakes black and white in on the CDN (no CSS filter on big layers). */
export const U = (id: string, w: number, h?: number, bw = false, tone = "&con=8") =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=72${bw ? `&sat=-100${tone}` : ""}`;
/** deeper, higher contrast black and white for the architecture plates */
export const DEEP = "&con=30&exp=-8";

export const NAV = ["The firm", "Lawyers", "Cases", "Contact"];
export const LANG = "FR";

export const HERO = {
  pre: "Business lawyers for",
  em: "hard cases",
  sub: "For disputes, restructurings and deals that cannot wait.",
  claim: [
    "We step in once the situation is already moving: the dispute has started or is on its way, and decisions have to be made quickly. Our job is to help you ",
    "take or take back control",
    ", on behalf of the company, its directors, or the buyer who comes in to rescue it.",
  ],
};

export const TEAM_TITLE = "The team";
export const TEAM_INTRO =
  "Ferrand Hale brings together a small group of specialist lawyers who pool their experience on every matter, so each client gets the whole team behind one decision.";

export type Person = { name: string; role: string; img: string };
export const TEAM: Person[] = [
  { name: "Eleanor Ferrand", role: "Partner, Solicitor", img: "1573497019940-1c28c88b4f3e" },
  { name: "Marcus Hale", role: "Partner, Solicitor", img: "1560250097-0b93528c311a" },
  { name: "Priya Anand", role: "Solicitor", img: "1544005313-94ddf0286df2" },
  { name: "Gregory Ashworth", role: "Barrister, Counsel", img: "1472099645785-5658abf4ff4e" },
  { name: "Clara Lindqvist", role: "Solicitor", img: "1438761681033-6461ffad8d80" },
  { name: "Daniel Okafor", role: "Associate", img: "1500648767791-00dcc994a43e" },
];

export const ENGAGE = {
  label: "Our commitment",
  tabs: ["Promise", "Method", "Mandates"],
  items: [
    { k: "Our promise", em: "Deliver", rest: " on every mandate.", suite: "" },
    { k: "Our method", em: "Take or take back control", rest: ",", suite: "so you can lead the business and meet every demand the mandate brings." },
    { k: "Our mandates", pre: "Each one a ", em: "challenge", rest: ",", suite: "met every time with the clearest strategy and the best result we can win." },
  ] as { k: string; pre?: string; em: string; rest: string; suite: string }[],
  imgs: ["1486406146926-c627a92ad1ab", "1511818966892-d7d671e672a2", "1554469384-e58fac16e23a"],
};

export const STATEMENT = { pre: "Restore, contest, ", em: "with rigour, intensity and conviction.", img: "1519501025264-65ba15a82390" };

export const EXPERTISE = {
  label: "Expertise",
  intro: ["We combine analysis, advice and action ", "vertically", " and ", "horizontally", " to see difficulty coming and see every mandate through."],
  items: [
    {
      id: "turnaround",
      t: "Early intervention and turnaround",
      p: [
        "We help diagnose the trouble early and shape the response: standstills, creditor negotiations and confidential arrangements before anything reaches a court.",
        "Quiet, negotiated solutions are at the heart of our practice.",
      ],
    },
    {
      id: "insolvency",
      t: "Insolvency proceedings",
      p: [
        "We advise and represent companies and their directors through administration, restructuring plans and liquidation, from the first filing to the exit.",
        "To give clients the full picture we work closely with turnaround funds, investment banks and forensic accountants.",
      ],
    },
    {
      id: "distressed",
      t: "Distressed acquisitions",
      p: [
        "We act for buyers and investors taking over businesses or single assets in difficulty, whether through a negotiated deal or a court process.",
        "Every step is secured, from the first offer to the transfer of staff and contracts.",
      ],
    },
    {
      id: "disputes",
      t: "Commercial and civil disputes",
      p: [
        "High stakes litigation for and against companies: directors' liability, shareholder conflicts, commercial and industrial claims and property disputes, before trial and in court.",
      ],
    },
    {
      id: "corporate",
      t: "Corporate and commercial contracts",
      p: [
        "We draft the documents that keep a business moving: supply and distribution agreements, reorganisations, disposals and acquisitions, and the corporate housekeeping behind them.",
        "First known for disputes and restructuring, the team is just as trusted on transactions.",
      ],
    },
  ],
};

export const CASES_BAND = { k: "Cases", link: "Recent anonymised samples of our work", img: "1449157291145-7efd050a4d0e" };

export const CASES = {
  label: "Cases",
  intro: [
    "Confidentiality comes first in our profession, without exception. The summaries below are ",
    "fictional samples",
    " written for this design replica, in the ",
    "anonymised",
    " style a firm like ours would use to describe the kind of situations it handles.",
  ],
  all: "All cases",
  rows: [
    { c: "Early intervention and turnaround", t: "A creditor standstill agreed in nine days for a family owned logistics group, ahead of a refinancing" },
    { c: "Insolvency proceedings", t: "Directors' liability defended through a liquidation, with the backing of their insurer" },
    { c: "Distressed acquisitions", t: "Purchase of the assets of three hotel companies belonging to the same group, sold out of administration" },
    { c: "Commercial and civil disputes", t: "Personal liability claim against a listed company director brought by minority shareholders" },
    { c: "Corporate and commercial contracts", t: "Restructuring the UK property holdings of one of the most sought after international design studios" },
    { c: "Commercial and civil disputes", t: "Shareholder deadlock resolved through a court appointed receiver" },
    { c: "Early intervention and turnaround", t: "A flawed restructuring plan set aside before sanction" },
    { c: "Insolvency proceedings", t: "Resisting claims from a liquidator acting under creditor pressure" },
  ],
};

export const FIRM = {
  label: "The firm",
  lede: "Ferrand Hale brings together lawyers who have, for the most part, worked side by side for many years, mainly in civil, commercial, criminal and tax matters for business.",
  link: "Discover the firm",
  cols: [
    { k: "Who we defend", d: "Companies and their directors, shareholders, buyers and investors, and the insured or insurers behind directors' liability cover." },
    { k: "Who we usually face", d: "Most often lenders, industrial groups, counterparties or co-shareholders who have turned against our clients." },
    { k: "Who we work with", d: "Administrators and insolvency practitioners, investment banks, turnaround funds and forensic accountants." },
  ],
  sectorsK: "Sectors",
  sectorsIntro: "Recognised expertise for a varied client base, handling every legal question in the life of a business with rigour and speed.",
  sectors: [
    "Insolvency practitioners",
    "Banking, insurance and investment",
    "Fashion and luxury",
    "Hotels and restaurants",
    "Property and construction",
    "Manufacturing",
    "Art market",
    "Media, telecoms and technology",
    "Professional services",
    "Trade bodies",
  ],
  milestonesK: "Milestones",
  milestones: [
    { y: "1999", d: "Eleanor Ferrand starts in commercial litigation in the City." },
    { y: "2002", d: "Marcus Hale joins her practice, first as an associate, then as partner." },
    { y: "2007", d: "Ferrand and Partners is founded." },
    { y: "2018", d: "Move to Fenmore Row and adoption of the name Ferrand Hale." },
    { y: "2022", d: "Alliance with a Paris restructuring firm." },
    { y: "2024", d: "Independent again, with the same core team." },
  ],
};

export const CONTACT = {
  label: "Get in touch",
  img: "1480714378408-67cf0d13bc1b",
  cols: [
    { k: "Telephone", v: "+44 20 7946 0123", href: "#" },
    { k: "Email", v: "office@ferrand.example", href: "#" },
    { k: "Address", v: "9 Fenmore Row\nLondon\nEC4A 2BB" },
  ],
};

export const FOOT = {
  address: ["9 Fenmore Row", "London EC4A 2BB, United Kingdom", "+44 20 7946 0123", "office@ferrand.example"],
  site: ["The firm", "Lawyers", "Cases", "Contact", "LinkedIn"],
  reg: "A fictional sample firm made for the Motion Library. It is not a law firm, is not regulated and gives no legal advice.",
  note: "Design replica of cahnwilson.com for the Motion Library. Firm, people and cases are fictional samples.",
  copy: "2026 Ferrand Hale (sample). All rights reserved.",
  legal: "Legal notice",
};
