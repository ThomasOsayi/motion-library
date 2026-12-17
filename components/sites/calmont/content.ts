// Calmont Wealth: a fictional independent fiduciary adviser. All copy is original sample copy.
const u = (id: string, w: number, q = 72) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMG = {
  hero: u("1500534314209-a25ddb2bd429", 2000) + "&h=1250",
  heroSm: u("1500534314209-a25ddb2bd429", 900) + "&h=1400",
  sats: [
    { src: u("1511632765486-a01980e01a18", 500), alt: "Friends watching a sunset together", depth: 1.5, cls: "s1" },
    { src: u("1414609245224-afa02bfb3fda", 500), alt: "Sun setting over the sea", depth: 0.8, cls: "s2" },
    { src: u("1600596542815-ffad4c1539a9", 500), alt: "A family home at dusk", depth: 0.7, cls: "s3" },
    { src: u("1500382017468-9049fed747ef", 500), alt: "A field at sunrise", depth: 0.8, cls: "s4" },
  ],
  philosophy: u("1500964757637-c85e8a162699", 1400),
  sea: u("1468581264429-2548ef9eb732", 2400),
  seaSm: u("1468581264429-2548ef9eb732", 1200),
};

export const NAV = {
  items: [
    {
      label: "How We Help",
      links: ["Financial Planning", "Investment Management", "Retirement Income", "Tax Strategy", "Business Owners"],
    },
    { label: "About Us", links: ["Our Philosophy", "Who We Serve", "Our Team", "Get in Touch"] },
  ],
  cta: "Book a Call",
};

export const HERO = {
  eyebrow: "INDEPENDENT  ·  FIDUCIARY  ·  PLANNING FIRST",
  title: ["Wealth guidance,", "steady as the hills."],
  sub: "One adviser for your plan, your portfolio and the long view, all working from the same joined-up picture.",
  cta: "Book a first chat",
  button: "Meet the Team",
  backdrop: { lead: "Picture one person patiently looking after ", em: "the fine print", tail: "." },
};

export const HELP = {
  title: "Ways We Help.",
  cards: [
    {
      title: "Financial Planning",
      body: "A plan that grows with you, mapped to your goals, your people and each chapter ahead, so every later choice has a reason.",
      img: u("1418065460487-3e41a6c84dc5", 1000),
    },
    {
      title: "Investment Management",
      body: "Patient, research-led portfolios that serve the plan, set out in a written investment policy you read, question and sign off.",
      img: u("1506377247377-2a5b3b417ebb", 1000),
    },
    {
      title: "Retirement Income",
      body: "A calmer view of the years after work: where the income comes from, what could shift, and how to keep the life you want.",
      img: u("1509023464722-18d996393ca8", 1000),
    },
    {
      title: "Tax Strategy",
      body: "Planning across the whole year, with early notes and timely moves as allowances, deadlines and chances come round.",
      img: u("1501854140801-50d01698950b", 1000),
    },
    {
      title: "Business Owners",
      body: "Advice that links the company to the rest of your finances, from the growing years through to handing on or selling.",
      img: u("1516483638261-f4dbaf036963", 1000),
    },
  ],
};

export const MISSION = {
  eyebrow: "Our Mission",
  title: "Ready for each chapter of life.",
  body: "We help you move through the years with a clear head and a settled mind. A written plan, revisited at regular check-ins, shows how your money is likely to respond as markets, circumstances and ambitions change.",
  strong: "What we recommend follows your stated goals, your circumstances and the plan we agreed together.",
  cta: "Book a first chat",
};

export const PHILOSOPHY = {
  eyebrow: "Our Philosophy",
  title: "We think good advice should leave you calmer, clearer and more certain.",
  body: "We look after your financial life the way a thoughtful host looks after a guest: noticing needs early, keeping every promise, and treating real care as the everyday standard rather than a special occasion.",
  strong: "Each recommendation we make is held to that standard.",
  cta: "Book a first chat",
};

export const PROMISE = {
  eyebrow: "Our Promise",
  title: "We listen first, learn what matters, then plan it with you.",
  list: [
    "Every investment choice starts from your plan",
    "A written investment policy agreed with you",
    "We get in touch before you need to ask",
    "Plain answers on fees, risk and our reasoning",
  ],
  cta: "Book a first chat",
};

export const END = {
  eyebrow: "ADVICE, THE STEADY WAY",
  title: ["Service that lets you", "breathe a little slower."],
  sub: ["Run like good hospitality:", "Attention. Clarity. Follow-through."],
  cols: [
    { t: "Be Listened To.", b: "Listening is not an add-on, it is the starting point. Each conversation tells us what matters most to you, with money and beyond it." },
    { t: "Feel Informed.", b: "Confidence comes from knowing. We explain what is going on, why it matters to you and how it touches the plan." },
    { t: "Feel Looked After.", b: "We try to spot questions before they become problems and deal with them inside the plan, then follow up promptly and plainly." },
    { t: "Rely on Us.", b: "Good service does not replace sound investing, it supports it. Clear notes, a steady view and advice fitted to your life help when markets move." },
  ],
};

export const FOOTER = {
  title: ["Let's talk about what Calmont", "could do for your family."],
  sub: "A first conversation is relaxed, private and comes with no commitment at all. It is how we would want to be treated too.",
  cta: "Start the Conversation",
  about: ["Philosophy", "Who We Serve", "Our Team", "Get in Touch"],
  services: ["Financial Planning", "Investment Management", "Retirement Income", "Tax Strategy", "Business Owners"],
  meaning: "Calmont, a calm mount: the steady high ground your plans are made from, where the weather of the markets feels a little farther away.",
  label: "Sample regulatory disclosures",
  notes: [
    "Calmont Wealth is a fictional firm. Sample text: advisory services would be offered through a registered investment adviser; nothing on this page is an offer, solicitation or recommendation.",
    "Sample text: content is for illustration only and is not investment, tax or legal advice, and it does not create an advisory relationship. All investing involves risk, including the possible loss of principal.",
  ],
  credit: "Design replica after sereinwealth.com, built for the Motion Library. Photography from Unsplash; illustrations generated.",
};
