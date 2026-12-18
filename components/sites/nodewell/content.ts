// Nodewell IT: a fictional managed IT partner for small offices. All copy, figures, quotes and contact
// details are original samples written for this design replica.
import type { GlobeCity } from "@/lib/patterns/particle-globe";

export const BRAND = { name: "Nodewell", tag: "IT" };

export const NAV = {
  items: [
    {
      label: "services", menu: true, links: [
        ["Managed IT", "One monthly plan for every laptop, login and licence."],
        ["Helpdesk", "Real people who pick up in minutes, not days."],
        ["Cyber Essentials", "The certificate, and the habits behind it."],
        ["Microsoft 365", "Mail, files and Teams set up the tidy way."],
        ["Wifi and networks", "Signal in every room, guests kept apart."],
        ["Backups", "Restores we actually test every quarter."],
      ],
    },
    { label: "routine", menu: false, links: [] },
    { label: "case notes", menu: true, links: [["Dental practices", ""], ["Law firms", ""], ["Studios", ""], ["Charities", ""]] },
    { label: "tools", badge: "free", menu: true, links: [["Health check", "Ten questions, one honest score."], ["Password audit", "See which logins are shared."], ["Backup test", "Book a sample restore."]] },
    { label: "more", menu: true, links: [["about Nodewell", ""], ["journal", ""], ["sample reviews", ""]] },
    { label: "contact", menu: false, links: [] },
  ] as { label: string; badge?: string; menu: boolean; links: string[][] }[],
  cta: "get in touch",
};

export const PHASES = [
  {
    n: "01", name: "AUDIT", letter: "A",
    tagline: "Most IT trouble starts with nobody knowing what is actually plugged in.",
    bullets: ["every laptop, licence and login, counted", "how your team really works, not the org chart version", "a map before a fix"],
  },
  {
    n: "02", name: "UNTANGLE", letter: "U",
    tagline: "If it breaks every Monday, it is not bad luck.",
    bullets: ["slow wifi, shared passwords and orphaned accounts, found", "a plain English health report you get to keep", "facts first. no jargon."],
  },
  {
    n: "03", name: "SECURE", letter: "S",
    tagline: "A backup you have never restored is only a hope.",
    bullets: ["two-step sign in on every account that matters", "patching on a schedule, not on a whim", "tested restores, not promises"],
  },
  {
    n: "04", name: "LAUNCH", letter: "L",
    tagline: "New kit is only finished when your team stops asking how.",
    bullets: ["rollouts after hours, so Monday just works", "short guides written for your staff, not for engineers", "adoption, not installation"],
  },
  {
    n: "05", name: "TEND", letter: "T",
    tagline: "IT that is left alone slowly falls apart.",
    bullets: ["a helpdesk that answers in minutes", "quarterly check-ins as your team grows", "a partner, not a ticket number"],
  },
];

export const HERO = {
  title: "Your office IT. Sorted.",
  sub: "A five-step routine that keeps your laptops, network and logins healthy. Managed IT and a real helpdesk for offices of 5 to 150 people.",
  stats: ["12 years", "340 offices", "9 towns"],
  rating: "4.9",
  sources: ["sample", "rating"],
  status: "online · bristol",
};

// fictional client wordmarks for the logo drift behind the stats bar (samples)
export const MARKS: { t: string; s: "caps" | "serif" | "thin" | "round" | "stamp" }[] = [
  { t: "HARBOUR&CO", s: "caps" }, { t: "Tillmore", s: "serif" }, { t: "QUAYSIDE", s: "thin" }, { t: "fenwick law", s: "round" },
  { t: "BRAMBLE", s: "stamp" }, { t: "Northgate", s: "serif" }, { t: "oak + ash", s: "round" }, { t: "PELLOW PRINT", s: "thin" },
  { t: "STACK/9", s: "caps" }, { t: "Cobble", s: "serif" }, { t: "MARROW", s: "stamp" }, { t: "linden vets", s: "round" },
];

export const QUOTES = [
  { name: "Hana Okafor", role: "Practice manager · dental", text: "Our booking screens used to freeze twice a week. Since the audit they have not frozen once, and I finally know what we pay for each month." },
  { name: "Tom Ridley", role: "Partner · small law firm", text: "They found four people still sharing one admin password. Two days later everyone had their own login and a key in their pocket." },
  { name: "Priya Shah", role: "Studio lead", text: "The helpdesk picks up. That sounds small until you have spent years emailing a box that never answers. It is the best money we spend." },
  { name: "Gareth Lewis", role: "Office manager · charity", text: "Moving twenty laptops to a new office over one weekend, with nothing lost and nobody confused on Monday, felt like a magic trick." },
  { name: "Mia Duarte", role: "Founder · design shop" , text: "Straight answers, no jargon and a monthly price that does not move." },
  { name: "Sam Achebe", role: "Operations · accountants", text: "We failed our first security questionnaire from a big client. Nodewell got us through the next one in a month and explained every step so we can keep it up ourselves." },
  { name: "Ella Brooks", role: "Owner · physio clinic", text: "The wifi in the back rooms is finally fast, the guests are on their own network and my receptionist stopped restarting the router every lunchtime." },
  { name: "Owen Hart", role: "Director · print studio", text: "They tested a restore of our job files in front of me. I did not know backups could be checked like that. Now I sleep a bit better." },
];

export const RAIL = {
  label: "the routine",
  title: "The 5 routine",
  lead: "Small offices rarely have an IT team. Nodewell becomes one: a five-step routine that finds what is fragile, fixes it and keeps it fixed. No lock-in. No jargon. No surprise bills.",
  list: "audit · untangle · secure · launch",
  last: "tend",
};

export const AUDIT = {
  label: "the check-up",
  title: "What's slowing you down?",
  sub: ["You name the problem. Nodewell maps the fix.", "See what happens next..."],
  counterLabel: "problems mapped (sample)",
  live: "live",
  placeholders: [
    "our wifi drops every afternoon",
    "we all share one password",
    "new starters wait days for a laptop",
    "I have no idea if our backups work",
    "email keeps landing in spam",
  ],
  keywords: [
    { text: "the wifi drops every afternoon", count: 21, kind: "network" },
    { text: "the printer hates everyone", count: 17, kind: "kit" },
    { text: "we all share one password", count: 12, kind: "security" },
    { text: "backups? what backups", count: 9, kind: "security" },
    { text: "new starters wait days for a laptop", count: 14, kind: "kit" },
    { text: "email keeps landing in spam", count: 8, kind: "mail" },
    { text: "nobody knows who has admin", count: 11, kind: "security" },
    { text: "the shared drive is chaos", count: 19, kind: "files" },
    { text: "laptops take ages to start", count: 15, kind: "kit" },
    { text: "our server sounds like a jet", count: 6, kind: "kit" },
  ],
  fixes: {
    network: ["Survey the rooms and map the dead spots", "Split staff, guests and devices onto their own networks", "Watch the line and fix drops before you notice"],
    kit: ["Count every device and its age", "Replace the worst offenders, tune the rest", "Ship new starters a ready laptop on day one"],
    security: ["Give everyone their own login and two-step sign in", "Remove old accounts and shared admin", "Test a restore and write down how"],
    mail: ["Check the domain records that decide spam", "Clean up the mailbox rules and forwards", "Watch delivery reports every week"],
    files: ["Map who needs what folder", "Move the drive into tidy, permissioned spaces", "Keep versions so mistakes undo in a click"],
    other: ["Start with a free thirty minute call", "Run the audit on your office", "Send you a plain English plan"],
  } as Record<string, string[]>,
  marquee: "Your tech does not have to be fancy. It has to work on Monday morning. ",
};

export const CONTACT = {
  label: "talk to nodewell",
  cards: [
    { kind: "email", title: "email", line: "write to Nodewell", value: "hello@nodewell.example", href: "mailto:hello@nodewell.example" },
    { kind: "phone", title: "helpdesk", line: "call the desk", value: "0117 000 0000 (sample)", href: "#" },
  ],
};

export const CLOSING = { label: "last word", lead: "Every office", rest: "deserves", accent: "calm IT" };

export const SOCIAL = ["linkedin", "instagram", "facebook", "youtube", "x"];

export const FOOTER = {
  cols: [
    { h: "popular services", links: ["Managed IT", "Helpdesk", "Cyber Essentials", "Microsoft 365", "Wifi and networks", "All services →"] },
    { h: "company", links: ["Services", "Case notes", "Journal", "Routine", "About Nodewell", "Contact"] },
    { h: "quick links", links: ["Health check", "Password audit", "Backup test", "Sample reviews", "Sitemap"] },
  ],
  clocks: [
    { city: "bristol", cc: "uk", role: "hq", tz: "Europe/London", live: true },
    { city: "cardiff", cc: "uk", role: "desk", tz: "Europe/London" },
    { city: "toronto", cc: "ca", role: "partner", tz: "America/Toronto" },
  ],
  stats: ["12 years", "340 offices", "9 towns"],
  legal: ["Privacy", "Terms", "Cookies"],
  note: "Nodewell IT is fictional. A design replica of weevolveit.com's layout and motion, built for the Motion Library; brand, copy, quotes, figures and contact details are invented samples.",
};

export const CITIES: GlobeCity[] = [
  { name: "Bristol", lat: 51.4545, lng: -2.5879, hub: true },
  { name: "Toronto", lat: 43.6532, lng: -79.3832, hub: true },
  { name: "Cardiff", lat: 51.4816, lng: -3.1791 }, { name: "London", lat: 51.5074, lng: -0.1278 },
  { name: "Manchester", lat: 53.4808, lng: -2.2426 }, { name: "Leeds", lat: 53.8008, lng: -1.5491 },
  { name: "Edinburgh", lat: 55.9533, lng: -3.1883 }, { name: "Dublin", lat: 53.3498, lng: -6.2603 },
  { name: "Belfast", lat: 54.5973, lng: -5.9301 }, { name: "Paris", lat: 48.8566, lng: 2.3522 },
  { name: "Amsterdam", lat: 52.3676, lng: 4.9041 }, { name: "Lisbon", lat: 38.7223, lng: -9.1393 },
  { name: "Berlin", lat: 52.52, lng: 13.405 }, { name: "Oslo", lat: 59.9139, lng: 10.7522 },
  { name: "Reykjavik", lat: 64.1466, lng: -21.9426 }, { name: "New York", lat: 40.7128, lng: -74.006 },
  { name: "Halifax", lat: 44.6488, lng: -63.5752 }, { name: "Boston", lat: 42.3601, lng: -71.0589 },
  { name: "Chicago", lat: 41.8781, lng: -87.6298 }, { name: "Montreal", lat: 45.5019, lng: -73.5674 },
  { name: "Vancouver", lat: 49.2827, lng: -123.1207 }, { name: "Denver", lat: 39.7392, lng: -104.9903 },
  { name: "Mexico City", lat: 19.4326, lng: -99.1332 }, { name: "Madrid", lat: 40.4168, lng: -3.7038 },
  { name: "Milan", lat: 45.4642, lng: 9.19 }, { name: "Cape Town", lat: -33.9249, lng: 18.4241 },
  { name: "Lagos", lat: 6.5244, lng: 3.3792 }, { name: "Dubai", lat: 25.2048, lng: 55.2708 },
];

export const LINKS: [string, string][] = [
  ...["Cardiff", "London", "Manchester", "Leeds", "Edinburgh", "Dublin", "Belfast", "Paris", "Amsterdam", "Lisbon", "Berlin", "Oslo", "Reykjavik", "New York", "Halifax", "Madrid", "Milan", "Cape Town", "Lagos", "Dubai"].map((c) => ["Bristol", c] as [string, string]),
  ...["Boston", "Chicago", "Montreal", "Vancouver", "Denver", "Mexico City", "New York"].map((c) => ["Toronto", c] as [string, string]),
];
