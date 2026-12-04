// All copy for the Calder replica. Calder Dental Atelier, its studios, clinicians, numbers,
// phone numbers and reviews are invented samples.

export const img = (n: string) => `/calder/${n}`;

export const BRAND = { name: "Calder", line2: "Dental Atelier", full: "Calder Dental Atelier" };

export const STUDIOS = [
  { name: "Linden Park", phone: "(555) 014-2210", addr: "214 Linden Park Row, Suite 3, Linden Park", hours: [["Mon-Thu", "8:30 am - 5:00 pm"], ["Friday", "8:30 am - 2:00 pm"]] },
  { name: "Harbor Row", phone: "(555) 014-2235", addr: "9 Quayside Walk, Harbor Row", hours: [["Mon-Thu", "8:00 am - 4:00 pm"]] },
  { name: "Westmere", phone: "(555) 014-2271", addr: "61 Orchard Lane, Floor 2, Westmere", hours: [["Mon-Fri", "8:30 am - 5:00 pm"]] },
];

export const PRE = ["Implant Restoration", "Esthetic Design", "Restorative Care"];

export const HERO = {
  l1: "Refined",
  l2a: "Esthetic",
  l2b: "Dentistry",
  tagA: "Smiles shaped to feel",
  tagB: "as good as they look, every day",
  science: ["Clinical precision, guided", "by an artist's eye."],
  line: "Your smile, quietly perfected",
  labels: ["Implant Restoration", "Esthetic Design", "Restorative Care"],
};

export const GOAL = {
  lead: "Our aim is",
  text: "to pair clinical precision with an artist's eye, so every smile we shape looks natural, lasts for years and feels unmistakably yours.",
  note: "Our clinicians train every year and plan each case together, so care stays careful, calm and consistent from the first visit to the final fitting.",
  more: "+18",
  cta: "About Us",
};

export const SERVICES = [
  {
    a: "Esthetic", b: "Dentistry", italicFirst: true, img: "portrait.jpg", menu: "m1.jpg", thumb: "t1.jpg",
    desc: "From whitening and veneers to full smile design, we plan every detail so results look natural and feel like you.",
    items: ["Smile Design", "Bonding & Contouring", "Teeth Whitening", "Porcelain Veneers"],
  },
  {
    a: "Restorative", b: "Dentistry", italicFirst: true, img: "s2.jpg", menu: "m2.jpg", thumb: "t2.jpg",
    desc: "Careful restorative work that rebuilds, protects and renews teeth, so they work as well as they look.",
    items: ["Dental Implants", "Crowns & Bridges", "Full Mouth Rehabilitation", "Tooth-Colored Fillings"],
  },
  {
    a: "Preventive", b: "Care", italicFirst: true, img: "s3.jpg", menu: "m3.jpg", thumb: "t3.jpg",
    desc: "Routine exams, cleanings and screenings that keep small issues small and your smile healthy for decades.",
    items: ["Oral Cancer Screening", "Comprehensive Exams", "Deep Cleanings", "Fluoride Treatments", "Hygiene Visits"],
  },
  {
    a: "Beyond", b: "the Smile", italicFirst: true, img: "s4.jpg", menu: "m4.jpg", thumb: "t4.jpg",
    desc: "Facial esthetics, night guards and sleep appliances, tailored for comfort, confidence and better rest.",
    items: ["Facial Esthetics", "Custom Night Guards", "Sleep Apnea Appliances", "TMJ Therapy"],
  },
];

export const SERVICE_NAMES = SERVICES.map((s) => `${s.a} ${s.b}`);

export const BANNER = { l: "Gentler", cTop: "Modern dentistry:", c: "Faster", r: "More precise" };

export const TECH_HEAD = { l1: "Technology-Led", l2a: "Dentistry", l2i: "for", l2b: "Lasting", l3: "Results" };

export const TECH = [
  { name: "Digital Impressions", img: "k1.jpg" },
  { name: "Soft Tissue Laser", img: "k2.jpg" },
  { name: "Intraoral Camera", img: "k3.jpg" },
  { name: "Digital Imaging", img: "k4.jpg" },
  { name: "Same-Day Crowns", img: "k5.jpg" },
  { name: "3D Cone Beam Scan", img: "k6.jpg" },
];

export const TEAM = {
  title: "Our Clinicians",
  people: [
    { name: "Dr. Mara Ellison", role: "Founding partner", bio: "Leads esthetic and implant planning. Known for unhurried consultations and veneers that read as natural teeth." },
    { name: "Dr. Theo Ramsay", role: "Partner", bio: "Restorative specialist with a focus on full mouth rehabilitation, careful bite work and long-lasting crowns." },
    { name: "Dr. Ines Calloway", role: "Associate", bio: "Preventive and family care, gentle with nervous patients, and the studio lead for digital scanning." },
  ],
  skillA: "Skilled clinicians",
  skillB: "giving calm, careful care with modern tools.",
  typed: ["Our team is here to give you calm, careful care", "Our team is here to give you results that last"],
  cta: "Meet The Team",
};

export const WHY = { cap: "Why choose us?", a1: "We are ", ai: "here", b1: "to ", bi: "Refine", c: "Your Smile" };

export const STATS = [
  { n: "28", l: "Years of practice", c: "s-slate", d: 230 },
  { n: "12k", l: "Veneers placed", c: "s-white", d: 230 },
  { n: "1.8k", l: "Hours of training", c: "s-grey", d: 230 },
  { n: "3", l: "Studios", c: "s-blue", d: 230 },
  { n: "18K+", l: "Smiles cared for", c: "s-sand", d: 315 },
  { n: "24K", l: "Crowns placed", c: "s-sand", d: 320 },
];

export const QUOTES = [
  { t: "Implant Restoration", q: "I put off replacing a missing tooth for years. The team explained every step, the visits ran on time and the new tooth simply feels like mine. I wish I had come in sooner.", a: "Sample patient, J.R." },
  { t: "Crowns & Bridges", q: "Two old crowns were redone in a single day with the scanner instead of messy moulds. The colour match is perfect and nobody can tell which teeth are new.", a: "Sample patient, A.M." },
  { t: "Full Mouth Rehabilitation", q: "A long treatment plan, handled with real patience. Every appointment had a clear purpose and I always left knowing what came next. I can finally eat and smile without thinking.", a: "Sample patient, K.L." },
  { t: "Deep Cleanings", q: "I used to dread cleanings. Here it was gentle, quick and nobody lectured me. The hygienist showed me exactly what to change at home and my gums are much better.", a: "Sample patient, D.S." },
];

export const PREFOOT = { l1: "Your ", li: "Finest", r1: "Shaping", r2: "Smile ", ri: "with Care", cap: ["Premium esthetic", "dentistry"] };

export const FOOT = {
  title: "Ready for Your New Smile? ", ti: "Book a call.",
  clinic: ["Home", "About us", "Technology", "Contact"],
  legal: ["Privacy Policy", "Accessibility Statement", "Terms & Conditions"],
  note: "Design replica of aventuradentalarts.com for study. Calder Dental Atelier is fictional; all names, prices and copy are sample content.",
};

export const MENU = { pages: ["About Us", "Laboratory", "Technology", "Contact"], small: ["Patient form", "FAQ"] };
