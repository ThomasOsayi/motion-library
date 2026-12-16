/* Cellara Biologics: a fictional biologics developer. All copy, names, programmes, figures and news below are
   invented sample content for a design replica (after polpharmabiologics.com). */

export const BRAND = { name: "Cellara", sub: "Biologics" };

export const LOADER = { left: "Cell to vial", right: "Biologics" };

export const NAV = {
  drop: { label: "Company", items: ["About us", "What we do"] },
  links: ["Pipeline", "Partnerships", "Insights", "Careers"],
  cta: "Contact",
};

export const HERO = {
  title: "Reliable medicine is never an accident. It’s built.",
  sub: "Care in every molecule.",
  cta: "Get in touch",
};

export const TRACK = {
  title: "An independent biologics developer with a decade of approvals.",
  sub: "Made to carry programmes from first cell to final shelf.",
  label: "What we do",
  heading: "We develop affordable biologics. From first cell to steady supply.",
  stats1: [
    { k: "Approved programmes (sample)", v: "3" },
    { k: "Years in biologics", v: "14+" },
    { k: "Quality standards", v: "GMP · FDA · EMA · ICH" },
  ],
  stats2: [
    { k: "Headquarters", v: "Lake Geneva, Switzerland" },
    { k: "Supply reach", v: "EU · US · Asia Pacific" },
  ],
  badge: "3D render",
};

export const WEKNOW = {
  big: "We know",
  w1: "that each stage of a programme asks for its own expertise and undivided attention.",
  note: ["Molecules are only half the job.", "We run the handovers."],
  goalTitle: "Our goal",
  goal: "To move every programme as one connected system, from first cell to steady supply.",
  goalNote: ["The whole biologics lifecycle.", "One development plan."],
};

export const PILLARS_HEAD = { title: "Built in Switzerland, shipped worldwide", sub: "Why partners choose us." };

export const PILLARS = [
  {
    step: "Market reach",
    title: "Ready for every market",
    body: "Each programme is planned for approval in several regions at once, so partners reach their markets sooner.",
  },
  {
    step: "Regulatory & quality",
    title: "A spotless record",
    body: "Development built on careful regulatory work, so partners launch with confidence. Sample record: no major findings at inspection.",
  },
  {
    step: "Supply reliability",
    title: "Made to keep flowing",
    body: "Linked manufacturing and distribution, planned to keep supply steady as volumes grow.",
  },
  {
    step: "Partnership model",
    title: "One partner, every step",
    body: "A single accountable team running development, manufacturing and supply, so partners can focus on patients and launch.",
  },
];

export const CONCEPT = { title: "From first cell to steady supply", sub: "We run the whole biologics lifecycle" };

export const LIFECYCLE = {
  eyebrow: "How it works",
  title: "We run the whole biologics lifecycle",
  body: "An early map of patents and prior art steers development, sets the product apart and protects its long-term value.",
  cta: "Work with us",
  groups: [
    {
      n: "1",
      title: "Development",
      rows: [
        "Planned for scale from the first day",
        "GMP manufacturing set up for compliance",
        "Tech transfer handled from start to finish",
        "Clinical strategy, study design, delivery and reporting",
        "Device design focused on ease of use and access",
      ],
    },
    { n: "2", title: "Regulatory", rows: ["One shared regulatory plan", "A dossier written for global filing", "Ready for inspection from the outset"] },
    { n: "3", title: "Commercial supply", rows: ["Continuity designed into the programme", "Launch planning across regions", "Operational risk managed ahead of time"] },
    { n: "4", title: "Lifecycle management", rows: ["Post-approval changes handled in house", "New indications and process updates", "Accountable long after launch"] },
  ],
};

export const PIPELINE = {
  title: "Biologics pipeline",
  sub: "Sample programmes built for lasting, affordable access.",
  cols: ["Programme", "Reference class", "Therapy area", "Status", "Partner"],
  rows: [
    { name: "CLR-101", ref: "Anti-VEGF antibody", area: "Ophthalmology", status: "Approved (sample)*", partner: "Northwind Pharma, Arbor Health" },
    { name: "CLR-204", ref: "Anti-integrin antibody", area: "Neurology", status: "Approved (sample)", partner: "Meridian Generics" },
    { name: "CLR-310", ref: "Anti-integrin antibody", area: "Gastroenterology", status: "Filed", partner: "Lumen Biopharma" },
    { name: "CLR-412", ref: "Anti-CD20 antibody", area: "Neurology", status: "In development", partner: "Arbor Health, Solis Labs" },
    { name: "CLR-518", ref: "Anti-IL-23 antibody", area: "Immunology", status: "In development", partner: "Solis Labs" },
  ],
  legend: ["* Sample data for a design replica.", "All programme codes, partners and statuses are invented."],
  trusted: "Sample partners",
  logos: ["Northwind", "Meridian", "Arbor Health", "Lumen", "Solis Labs"],
  more: "More",
};

export const TEAM = {
  title: "Meet the people behind every programme",
  sub: "Deep expertise. Small on purpose.",
  people: [
    { name: "Daniel Okafor", role: "Chief Business Officer", img: "/cellara/team-1.jpg" },
    { name: "Marta Lindqvist", role: "Director, Business Development", img: "/cellara/team-2.jpg" },
    { name: "Henrik Baumann", role: "VP, Partnerships", img: "/cellara/team-3.jpg" },
    { name: "Elena Ruiz", role: "Senior Director, Alliances", img: "/cellara/team-4.jpg" },
  ],
  link: "LinkedIn",
};

export const INSIGHTS = {
  title: "Insights",
  cards: [
    { d: ["02", "12", "2026"], title: "Cellara and Northwind sign a supply and licence deal for a sample immunology programme", tone: "light" },
    { d: ["14", "10", "2026"], title: "Arbor Health joins the CLR-412 programme as a regional partner", tone: "dark" },
    { d: ["21", "08", "2026"], title: "First patients enrolled in a sample Phase 1 study with a partner CRO", tone: "teal" },
    { d: ["30", "06", "2026"], title: "Our new fill and finish suite passes its first audit (sample news)", tone: "light" },
  ],
  read: "Read",
  more: "More",
};

export const JOIN = {
  title: "Help move biologics from the lab bench to the patient",
  body: "If hard problems and meaningful work keep you going, we would like to meet you.",
  cta: "See open roles",
  ellipse: "Join us",
  side: ["Our people are at the centre of everything we do.", "Scientists, engineers, quality experts and business people who share a care for detail and for patients."],
};

export const CTA = { title: "A good partner changes the outcome", sub: "Our partnerships rest on trust, ownership and a long view.", btn: "Let’s build it together" };

export const FOOTER = {
  officeTitle: "Our office",
  office: ["Cellara Biologics SA (fictional),", "Quai du Lac 12, 1800 Vevey, Switzerland"],
  email: "hello@cellara.example",
  links: ["About us", "What we do", "Pipeline", "Insights", "Careers", "Partnerships", "Contact"],
  small: ["Cookie settings", "Terms of use", "Imprint", "Privacy policy", "Cookie policy", "Code of conduct", "Supplier code"],
  legal: "© 2026 Cellara Biologics. Sample content.",
  corner: "Design replica",
  note: "A design replica after polpharmabiologics.com. Brand, copy, people, programmes and figures are fictional; renders are generated, portraits from Unsplash.",
};
