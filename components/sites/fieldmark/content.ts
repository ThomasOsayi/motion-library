// Fieldmark: a fictional builder of multisport courts and five-a-side pitches. Every project, figure, client, quote and
// article here is sample content; photos from Unsplash, drawings are our own SVGs.

export const BRAND = "Fieldmark";
export const PHONE = "+44 1632 960 418";
export const EMAIL = "hello@fieldmark.example";

export const SURNAV = { papers: "Download our white papers", lang: "EN", contact: "Contact us" };

export type NavCard = { label: string; desc: string };
export type Menu = {
  id: string;
  label: string;
  cols: { title: string; cards?: NavCard[]; feature?: "3d" | "badge" | "article" | "jobs" }[];
};

export const MENUS: Menu[] = [
  {
    id: "courts",
    label: "Our courts",
    cols: [
      { title: "Our sports courts", cards: [
        { label: "The multisport concept", desc: "Up to 9 sports on one court" },
        { label: "The five-a-side concept", desc: "Five, four or even three a side" },
        { label: "Our projects", desc: "Courts we have built" },
      ] },
      { title: "How we work with you", cards: [
        { label: "Installation process", desc: "With you before, during and after" },
        { label: "Grants and funding", desc: "Unlock up to 80% of the cost" },
      ] },
      { title: "Explore your future court in 3D", feature: "3d" },
    ],
  },
  {
    id: "commit",
    label: "Our commitments",
    cols: [
      { title: "Our commitments", cards: [
        { label: "Environment", desc: "A firm commitment since 2008" },
        { label: "Safety", desc: "Play with complete peace of mind" },
        { label: "Social mission", desc: "Bringing your neighbourhood to life" },
      ] },
      { title: "Standards and safety", feature: "badge" },
      { title: "", feature: "article" },
    ],
  },
  {
    id: "about",
    label: "About Fieldmark",
    cols: [
      { title: "About Fieldmark", cards: [
        { label: "Our mission", desc: "Every game starts somewhere" },
        { label: "Our innovations", desc: "Our people, our patents" },
        { label: "Our story", desc: "Thirty years of courts and play" },
        { label: "Our team", desc: "People united by sport" },
      ] },
      { title: "Our mission", feature: "badge" },
      { title: "Join us", feature: "jobs" },
    ],
  },
];

export const HERO = {
  title: ["This is where", "it all begins"],
  strip: ["s0", "s1", "s2", "s3", "s4", "big", "s6", "s7", "s8", "s9", "s10"],
};

export const BIG_TITLE = ["Seasoned athlete or weekend player,", "whatever your sport,", "our courts are yours"];

export const CONCEPTS = [
  { img: "c1", legend: "[ 3D multisport ]", tag: "Multisport", tagTone: "blue", title: ["Our own invention: up to 8 sports", "on one and the same court"], cta: "Discover the court" },
  { img: "c2", legend: "[ 3D five-a-side ]", tag: "Five-a-side pitch", tagTone: "green", title: ["The five-a-side pitch approved by", "leagues and by demanding players"], cta: "Discover the pitch" },
] as const;

export const COMMIT = {
  title: ["Our commitments:", "no limits on freeing up", "the joy of sport"],
  tags: ["Accessible", "Durable", "Playful", "Technical", "Friendly", "Good-looking"],
};

export const PROJECTS = [
  { img: "r1", title: ["Indoor play reimagined", "with the Ashby Rovers"], spec: "Multisport 250 in timber and composite", region: "East Midlands" },
  { img: "r2", title: ["A beach court for", "the whole of Seabrook"], spec: "Sand court with nets and seating", region: "South West" },
  { img: "r3", title: ["Clay courts brought back", "to life in Holloway"], spec: "Two refurbished clay courts", region: "Greater London" },
];

export const STATS = [
  { hi: "2,400 courts", rest: " across the UK and abroad" },
  { pre: "An ", hi: "independent, family-run", rest: " builder since 1994" },
  { pre: "Designed and built ", hi: "100% in our own workshops", rest: "" },
];

export const CLIENTS = {
  text: ["Clients such as county councils,", "school trusts, league clubs, city parks", "and ", "more than 900 towns", " that have trusted us"],
  crests: [
    { name: "Northvale", sub: "County Council", shape: "shield" },
    { name: "Harbour", sub: "City Parks", shape: "round" },
    { name: "Kestrel", sub: "Schools Trust", shape: "shield" },
    { name: "Ridgeway", sub: "District", shape: "round" },
    { name: "Lowfield", sub: "Football League", shape: "shield" },
  ],
};

export const VISION = {
  tag: "[ Our vision ]",
  a: "We believe in what sport does, well beyond the pitch.",
  b: "We believe a multisport court is not only a place where you score points. It is a place where you make memories...",
  cta: "Discover our mission",
};

export const ENV = {
  tag: "[ Our suppliers ]",
  title: ["Since 1994, Fieldmark", "has built with the", "environment in mind"],
  cols: [
    { h: "Eco-design", p: "Our courts have been through full life-cycle studies by independent labs, so we can keep cutting their footprint year after year." },
    { h: "Environmental policy", p: "The environment sits at the centre of every decision. Our workshops run on certified energy and environmental management systems." },
  ],
  cta: "Discover our commitments",
};

export const QUOTES = [
  { name: "Mr. Hale", role: "Mayor of Little Barrow", text: "“We built a space for young people that brings them together and builds their independence, while staying close to what a small town needs.”", rot: 3, pos: [5.8, 40.8] },
  { name: "Ms. Okafor", role: "Deputy Mayor of Saint Wennick", text: "“We turned an old tennis court into a lively social space, with new equipment that fits right in and brings people together.”", rot: -4.5, pos: [24.6, 2.5] },
  { name: "Mr. Varga", role: "Head of Pointfield College", text: "“We built a space for sport and team spirit, backed by a serious partner, and it has strengthened the bonds within our group.”", rot: 11, pos: [55.5, 6.2] },
  { name: "Mrs. Lindqvist", role: "Mayor of Fayford", text: "“Thanks to Fieldmark we gave our town a boost, focusing on young people and building partnerships that enrich the community.”", rot: -15, pos: [66.2, 30.2] },
];

export const BIG3D = { tag: "[ 3D multisport ]", title: ["Explore and test", "every option of the", "multisport court in 3D"], cta: "Discover the multisport court" };

export const NEWS = [
  { img: "n1", tag: "Innovation", tone: "blue", date: "[ 21/08/2026 ]", title: ["The design challenges of", "multisport courts"] },
  { img: "n2", tag: "Sport", tone: "black", date: "[ 21/08/2026 ]", title: ["The rules of five-a-side,", "explained"] },
];

export const FAQ = [
  { q: "How much does a multisport court cost?", a: "It depends on the size, the sports you want and the surface. A compact court starts at a sample figure of around £45,000, and most towns can cover a large part of it with grants." },
  { q: "How big is a multisport court?", a: "Our most common sizes run from 12 x 24 m to 15 x 30 m, but every court is drawn for its site, so we adapt to the space you have." },
  { q: "Who can buy a multisport court?", a: "Councils, towns, schools, clubs, housing associations and private sites. If you have the ground and the will, we can help." },
  { q: "I have a court or pitch project. Where do I start?", a: "Call or email us. We visit the site, listen to what the players need and come back with a drawing, a 3D view and a quote." },
  { q: "Are there grants for a multisport court or a five-a-side pitch?", a: "Yes. National and regional sports funds, lottery programmes and local schemes can cover up to 80% of the cost. Our white paper lists them." },
];

export const CONTACT = {
  tag: "[ Contact ]",
  lead: "Got a court project?",
  text: "At this stage, ask us anything. Our team is here to talk it through.",
  cta: "Email us",
  call: "Or call us on",
};

export const PAPER = { tag: "[ White papers ]", title: "Grants and funding", meta: "PDF 1.6 MB" };

export const NEWSLETTER = { tag: "[ Newsletter ]", title: ["Don't stay on the sideline:", "sign up for the newsletter"], placeholder: "Your email", cta: "Sign up", fine: "By signing up you accept our", link: "Privacy policy" };

export const FOOTER = {
  cols: [
    { h: "Our courts", links: ["The multisport concept", "Our projects", "The five-a-side concept"] },
    { h: "How we work", links: ["Installation process", "Grants and funding"] },
    { h: "Our commitments", links: ["Environment", "Safety", "Social mission"] },
    { h: "About Fieldmark", links: ["Our mission", "Our innovations", "Our story", "Our team", "News"] },
  ],
  support: "Building places to play since 1994",
  legal: ["Legal notice", "Choose language:", "EN-GB"],
  footnote: "Design replica for the Motion Library. Fictional brand; projects, figures and copy are samples.",
};
