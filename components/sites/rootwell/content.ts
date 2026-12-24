// Rootwell Institute: a fictional school that certifies root-cause nutrition practitioners. Every course, figure,
// person and answer here is an invented sample; the profile photos are stock subjects, not students, and no
// testimonial is presented. Not medical advice.

export const NAV = ["Courses", "Events", "Stories", "Articles", "FAQ"];
export const NAV_R = ["About", "Contact"];

export const HERO = {
  slides: ["/rootwell/h1.jpg", "/rootwell/h2.jpg", "/rootwell/h3.jpg", "/rootwell/h4.jpg"],
  slidesM: ["/rootwell/h1-m.jpg", "/rootwell/h2-m.jpg", "/rootwell/h3-m.jpg", "/rootwell/h4-m.jpg"],
  title: "Leaders in root-cause nutrition education",
  text: "The integrative nutrition certification that brings functional lab work, clinical nutrition and business mentoring together.",
  cta: "Learn More",
  stats: [
    { label: "Course Units", value: 640, suffix: "+" },
    { label: "Countries Taught", value: 38 },
    { label: "Lab Panels Covered", value: 19 },
  ],
};

export const COURSES = {
  title: "Evidence-led education across the whole spectrum of client health.",
  cta: "All Courses",
  items: [
    { title: "Functional Blood Work", units: 120, text: "Read full blood panels with functional ranges, pattern recognition and clinical reasoning, so the causes behind a normal-looking result stop slipping past you." },
    { title: "Lab Methods", units: 18, text: "Understand how each test is collected, processed and reported, and when a result is worth a second look before you act on it." },
    { title: "Women's Health", units: 58, text: "Follow the arc from first cycle to menopause and turn symptoms, cycle notes and core labs into nutrition-first plans." },
    { title: "Gut Repair", units: 41, text: "Work from the top of the digestive tract down to restore absorption, a steady microbiome and a healthy gut lining." },
    { title: "Whole Food Protocols", units: 22, text: "Build realistic eating plans around real kitchens, real budgets and real schedules, and keep clients on them." },
    { title: "Stress and Adrenals", units: 64, text: "Spot the physical and emotional stress patterns behind slow recovery, and rebuild steadier daily rhythms." },
    { title: "Research Skills", units: 16, text: "Read a paper quickly, judge its quality and turn what holds up into practical changes for your clients." },
    { title: "Metabolic Health", units: 37, text: "Map blood sugar, appetite and energy together, and plan the small changes that move all three at once." },
    { title: "Body Composition", units: 12, text: "Measure what matters beyond the scale and track change over months in a way clients find motivating." },
    { title: "Family Nutrition", units: 29, text: "Plan for whole households, from picky eaters to busy parents, without cooking three different dinners." },
  ].map((c, i) => ({ ...c, img: `/rootwell/c${i + 1}.jpg` })),
};

export const DIFFERENT = {
  title: "What sets our certification apart",
  cta: "Explore Courses",
  slides: [
    { control: "Clinical Mentoring", title: "Live mentoring every week, with real client cases at the centre", text: "A growing library of clinical, mindset and business calls. From lab reviews to growing a practice, there is a live session most days of the week (sample schedule).", img: "/rootwell/t1.jpg" },
    { control: "Practitioner Community", title: "A practitioner community for quick answers and steady support", text: "Bring a difficult case and get thoughtful feedback from experienced practitioners, with a support team on hand when you need it.", img: "/rootwell/t2.jpg" },
    { control: "Business Growth", title: "Business mentoring with simple online systems that scale", text: "Learn to grow a compliant, client-first practice online, with clear offers, honest marketing and a small team behind you.", img: "/rootwell/t3.jpg" },
    { control: "Research Backed", title: "Grounded in a growing library of peer-reviewed research", text: "We read the studies so you can spend your time with clients, and keep every module up to date as the evidence moves.", img: "/rootwell/t4.jpg" },
  ],
};

export const SEQUENCE = {
  bg: "/rootwell/cells.jpg",
  bgM: "/rootwell/cells-m.jpg",
  lines: [
    "If you keep second-guessing every recommendation, you are not alone.",
    "We have trained practitioners who felt exactly the same ...",
    "What changes the moment you follow a framework instead of working it out alone?",
  ],
  words: ["Overwhelmed", "Doubtful", "Stuck", "Unseen", "Hesitant", "Isolated"],
};

export const SIDES = {
  title: "Made for people who care too much to settle.",
  tags: ["Real Change", "Steady Leaders", "Your Own Way"],
  text: "At Rootwell, learning is not about ticking boxes or memorising protocols. It is about thinking clearly, leading with confidence and building a practice that lasts.",
  cta: "About Us",
};

export const PROFILES = {
  caption: "However far away it feels right now",
  title: "You are one step closer to being the practitioner you and your clients deserve",
  note: "Sample profiles with stock photos, not real students.",
  items: [
    { name: "Dr Elin Marsh", role: "General Practitioner" },
    { name: "Owen Hale", role: "Strength Coach" },
    { name: "Priya Castell", role: "Pharmacist" },
    { name: "Tomas Reyna", role: "Physiotherapist" },
    { name: "Hannah Lowe", role: "Health Coach" },
    { name: "Marcus Bell", role: "Clinic Owner" },
    { name: "Sofia Varga", role: "Dietitian" },
    { name: "Leo Park", role: "Personal Trainer" },
  ].map((p, i) => ({ ...p, img: `/rootwell/p${i + 1}.jpg`, thumb: `/rootwell/p${i + 1}-s.jpg` })),
};

export const FAQ = {
  title: "Answers to help you decide with confidence",
  help: ["Need help?", "Get in touch with us"],
  cta: "Contact Us",
  items: [
    { q: "What does a root-cause nutrition practitioner do?", a: "They look for the patterns behind a client's symptoms, using history, food, lifestyle and lab work, and build a plan that works alongside the client's own doctor." },
    { q: "How is this different from conventional dietetics?", a: "It overlaps a lot. The emphasis here is on reading patterns across several systems at once and on long-term coaching rather than a single plan." },
    { q: "What could I do with this certification?", a: "Graduates of a programme like this typically run their own practice, join a clinic team or add the work to an existing health career. Scope of practice depends on where you live." },
    { q: "Is the course accredited?", a: "Rootwell is a fictional sample. A real school would list its accrediting bodies and what they cover here." },
    { q: "Can I practise outside my home country?", a: "Rules differ by country and region, so check with the local regulator before you take on clients there." },
  ],
};

export const CTA = {
  small: "Clarity, confidence and better results start with one conversation. Let us plan your next step together.",
  title: "Lab work is only the beginning",
  cta: "Book a career call",
  bg: "/rootwell/cta.jpg",
  bgM: "/rootwell/cta-m.jpg",
};

export const FOOT = {
  discover: ["Courses", "Events", "Stories", "About", "Contact", "Articles", "FAQ"],
  legal: ["Privacy Policy", "Cookie Policy", "Terms and Conditions"],
  contact: ["+44 0000 000 000", "hello@rootwell.example"],
  socials: ["IG", "IN", "YT", "FB"],
  note: "Design replica: Rootwell is a fictional school. Figures, courses and profiles are samples; nothing here is medical advice.",
};
