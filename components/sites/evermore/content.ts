export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const HERO = "1620342242548-f49a774555a4";

export const STEPS = [
  { n: "01", t: "100+ lab tests", d: "One blood draw at a partner lab near you, twice a year." },
  { n: "02", t: "Results explained", d: "Every marker in plain language, with what is normal for you." },
  { n: "03", t: "Follow your plan", d: "Food, movement and follow-ups, ordered by what matters most." },
];

export const CONDITIONS_A = ["Iron deficiency", "Prediabetes", "Thyroid imbalance", "High cholesterol", "Vitamin D deficiency", "Kidney strain", "Insulin resistance", "Anemia", "Inflammation", "Low testosterone"];
export const CONDITIONS_B = ["Fatty liver", "B12 deficiency", "Hypothyroidism", "Gout risk", "Perimenopause", "Autoimmune markers", "Heart disease risk", "Electrolyte imbalance", "Low ferritin", "High blood pressure risk"];

export const PANELS = [
  { k: "Heart", m: ["ApoB", "LDL particle size", "Lipoprotein (a)", "Triglycerides", "HDL"] },
  { k: "Hormones", m: ["Testosterone", "Estradiol", "Progesterone", "DHEA-S", "SHBG"] },
  { k: "Thyroid", m: ["TSH", "Free T3", "Free T4", "TPO antibodies", "Reverse T3"] },
  { k: "Metabolic", m: ["Fasting glucose", "HbA1c", "Insulin", "Uric acid", "Leptin"] },
  { k: "Nutrients", m: ["Vitamin D", "B12", "Folate", "Magnesium", "Ferritin"] },
  { k: "Liver & kidney", m: ["ALT", "AST", "GGT", "Creatinine", "eGFR"] },
  { k: "Immune & inflammation", m: ["hs-CRP", "White cell count", "ESR", "Homocysteine", "Neutrophils"] },
  { k: "Aging", m: ["Biological age", "Sex hormone binding", "IGF-1", "Albumin", "Cystatin C"] },
];

export const TABS = [
  { k: "Action plan", img: "1552674605-db6ffd4facb5", t: "Action plan", rows: [["Built around your results", "Every recommendation ties back to a marker, so you know why."], ["Focused on high impact", "Three things to start with, not thirty."], ["Updated with your results", "Your plan changes when your numbers do."]] },
  { k: "Clinician notes", img: "1631217868264-e5b90bb7e133", t: "Clinician notes", rows: [["Reviewed by a clinician", "A licensed clinician reads every result before you do."], ["Written for you", "Short notes on what stood out and what to watch."], ["Flags that matter", "Anything urgent is called out and followed up."]] },
  { k: "Ask a clinician", img: "1584516150909-c43483ee7932", t: "Ask a clinician", rows: [["Book a video visit", "Talk through your results with a clinician in-app."], ["Bring your questions", "Medications, symptoms, family history."], ["Get a referral", "We point you to the right specialist when needed."]] },
  { k: "Protocols", img: "1486218119243-13883505764c", t: "Protocols", rows: [["Food first", "Simple swaps chosen for your markers."], ["Movement", "Training ideas matched to your energy and goals."], ["Supplements, if needed", "Only where your data says so, and never required."]] },
];

export const HOW = [
  { n: "1", t: "Book a visit", d: "Pick a time at a partner lab near you, or have a nurse come to you.", img: "1614935151651-0bea6508db6b" },
  { n: "2", t: "One quick draw", d: "About fifteen minutes. No fasting needed for most panels.", img: "1606206591513-adbfbdd7a177" },
  { n: "3", t: "Results in about ten days", d: "Every marker explained, with clinician notes and your plan.", img: "1581594693702-fbdc51b2763b" },
  { n: "4", t: "Retest in six months", d: "See what changed, and keep what works.", img: "1480179087180-d9f0ec044897" },
];

export const FAQ = [
  ["What does membership include?", "Two full panels a year, results with clinician notes, a personal plan, and in-app visits with a clinician."],
  ["Do I need a doctor's referral?", "No. Our clinicians order the tests for you as part of membership."],
  ["Can I use my HSA or FSA?", "Yes, membership is eligible for most HSA and FSA accounts."],
  ["Does this replace my doctor?", "No. Evermore works alongside your doctor, and you can share your results with them in one tap."],
  ["Where can I get tested?", "At partner labs across the country, or at home in select cities."],
];

export const FINAL = ["1591814966847-0c852315add1", "1764684808878-5df006862285", "1486218119243-13883505764c"];
