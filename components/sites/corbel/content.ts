/* Corbel Talent: a fictional recruitment agency. Every client, case study, figure, quote, name, phone
   number and address below is a sample written for this design replica (after spheredigitalrecruitment.com).
   Photos are from Unsplash. */

export const MOSAIC = Array.from({ length: 26 }, (_, i) => `/corbel/m${String(i + 1).padStart(2, "0")}.webp`);

export type MenuItem = { label: string; items?: string[] };
export const MENU: MenuItem[] = [
  { label: "Hire Talent", items: ["Hiring overview", "Permanent Search", "Contract & Interim", "Embedded Teams"] },
  { label: "Case Studies" },
  { label: "Find A Job" },
  { label: "Specialisms", items: ["Product", "Data & AI", "Brand & Marketing", "Design", "Engineering", "Revenue"] },
  { label: "Industries", items: ["Fintech", "Climate Tech", "Consumer", "Health", "Agencies"] },
  { label: "Insights", items: ["Salary Guides", "Hiring Notes", "Events", "FAQs"] },
  { label: "About", items: ["Our People", "Work At Corbel"] },
  { label: "Contact" },
];

export const HERO = { l1: "We find", hi: "exceptional", l2: "people", sub: ["Locally rooted.", "Globally hiring."] };

export const INTRO = {
  kicker: "Great companies are built by great hires",
  text: "We help ambitious product, data, design and commercial teams find the people who carry them to their next stage.",
  avatars: ["/corbel/av1.webp", "/corbel/av2.webp", "/corbel/av3.webp"],
};

export type Case = { name: string; img: string; thumb: string; tags: string[]; stats: [string, string][] };
export const CASES: Case[] = [
  { name: "Fernway Health", img: "/corbel/case1.webp", thumb: "/corbel/case1s.webp", tags: ["Permanent Search"], stats: [["52", "Hires made"], ["4:1", "Interviews to placement"]] },
  { name: "Oddly Studio", img: "/corbel/case2.webp", thumb: "/corbel/case2s.webp", tags: ["Contract & Interim", "Agencies"], stats: [["31", "Hires made"], ["3:1", "Interviews to placement"]] },
  { name: "Halcyon Pay", img: "/corbel/case3.webp", thumb: "/corbel/case3s.webp", tags: ["Permanent Search", "Fintech"], stats: [["76", "Hires made"], ["3.5:1", "Interviews to placement"]] },
  { name: "Tidewell Energy", img: "/corbel/case4.webp", thumb: "/corbel/case4s.webp", tags: ["Embedded Teams", "Climate Tech"], stats: [["44", "Hires made"], ["4.5:1", "Interviews to placement"]] },
  { name: "Marrow & Pine", img: "/corbel/case5.webp", thumb: "/corbel/case5s.webp", tags: ["Contract & Interim", "Consumer"], stats: [["18", "Hires made"], ["2:1", "Interviews to placement"]] },
  { name: "Northlight Data", img: "/corbel/case6.webp", thumb: "/corbel/case6s.webp", tags: ["Permanent Search", "Data & AI"], stats: [["63", "Hires made"], ["3:1", "Interviews to placement"]] },
];

export const GLOBE = {
  kicker: "Four studios. One shortlist.",
  text: "Our recruiters work from four cities, so one of us is usually close enough for a coffee, an interview or an evening event.",
  nodes: [
    { label: "Toronto", x: 23, y: 30 },
    { label: "London", x: 75, y: 33 },
    { label: "Cape Town", x: 24, y: 74 },
    { label: "Singapore", x: 72, y: 69 },
  ],
  photos: [
    { src: "/corbel/city3.webp", x: 11, y: 18, size: 11, alt: "" },
    { src: "/corbel/city2.webp", x: 50, y: 21, size: 14, alt: "" },
    { src: "/corbel/city1.webp", x: 2, y: 60, size: 8, alt: "" },
    { src: "/corbel/city5.webp", x: 50, y: 89, size: 7, alt: "" },
    { src: "/corbel/city4.webp", x: 89, y: 78, size: 11, alt: "" },
  ],
};

export const SERVICES = {
  kicker: "What we do",
  text: "For fifteen years we have matched specialists with fast growing companies, from founding teams and board level leaders to the freelancers who fill the gaps in between.",
  rows: [
    { title: "Corbel Executive", text: "Board and leadership search, run end to end by a dedicated partner." },
    { title: "Permanent Search", text: "Full time hiring on a contingent, exclusive or retained basis." },
    { title: "Contract & Interim", text: "Day rate specialists and fixed term cover, ready in days rather than months." },
    { title: "Embedded Teams", text: "A recruiter inside your team for a hiring sprint, or a complete multi hire project." },
  ],
};

export const QUOTE = {
  kicker: "A market that keeps moving",
  title: "Hiring well has never mattered more",
  text: [
    "Products ship faster, teams form and re-form, and most of the edge a company has comes down to the people it can attract. That work starts with leadership and runs all the way to the first graduate hire.",
    "What we enjoy most is watching a shortlist we built turn into a team that wins. We try to run our own team the same way.",
  ],
  name: "Mara Ellison",
  role: "Founder (sample quote)",
};

export const STATS = [
  { n: "87%", text: "of the people we place are still in the role two years later." },
  { n: "x3", text: "faster to a first shortlist than our clients' in-house average." },
  { n: "12+", text: "nationalities across our own recruiting team, in four studios." },
];

export const CTA = { kicker: "Ready when you are", title: "Find your next hire or plan your next move" };

export const FOOTER = {
  browse: ["Post A Vacancy", "About Us", "Our People", "Case Studies", "Insights", "Contact"],
  social: ["LinkedIn", "Instagram"],
  talk: [["Toronto: +1 416 555 0142", "hello@corbel.example"], ["London: +44 20 7946 0321", "london@corbel.example"]],
  legal: ["Privacy Policy", "Terms & Conditions", "Inclusion Statement"],
  note: "Design replica of spheredigitalrecruitment.com for a motion library. Corbel Talent, its clients, case studies, figures, quote and contact details are samples. Photos from Unsplash.",
};
