// All copy for the Frostline replica. Frostline is fictional; every stat, name and customer is sample content.

export const NAV = [
  { id: "solutions", label: "Solutions", glyph: "print", items: ["Passwordless Sign-in", "Biometric Password Manager", "Passwordless SSO", "Phishing-Proof MFA", "Credential Audit"] },
  { id: "resources", label: "Resources", glyph: "torus", items: ["Resource Hub", "Field Guides", "Data Sheets & Briefs", "Journal", "Events", "Glossary", "White Papers"] },
  { id: "partners", label: "Partners", glyph: "bolt", items: ["Partner Program", "Internal-Use Licence", "Partner Portal"] },
  { id: "company", label: "Company", glyph: "mobius", items: ["About Us", "Careers", "Contact"] },
] as const;

export const HERO = {
  caption: "Passwordless",
  h1a: "AI writes the perfect lure.",
  h1b: "We take away the catch.",
  text: "IT providers and security teams: give every client sign-in that cannot be phished, so even a flawless fake comes back empty.",
  ctas: ["Book a demo", "Try it free"],
};

export const SHOWCASE = {
  caption: "Identity Suite",
  h2a: "Human scammer or AI model: nobody can steal a secret that isn't there.",
  h2b: "One phishing-proof suite that makes sign-in simpler and stronger for providers and their clients",
  items: [
    { title: "Passkey Vault", glyph: "mobius" },
    { title: "Biometric Password Manager", glyph: "print" },
    { title: "Adaptive MFA", glyph: "torus" },
    { title: "Single Sign-On", glyph: "bolt" },
  ],
  text: "Frostline folds four core identity tools into one multi-tenant console. Fewer vendors, lower spend, and a hard stop on the top cause of breaches: stolen credentials.",
};

export const LOGOS = ["Northvale", "QUARRY/SYS", "Halcyon Grid", "BRIGHTWATER", "meridian ops", "Tessaract", "OAKSHIELD", "Lumen&Co"];

export const FEATURES = {
  caption: "AI Phishing",
  h2a: "Phishing was always the problem.",
  h2b: "AI put it on an assembly line.",
  lede: "Attackers can now spin up tailored campaigns in minutes, for pennies, at a scale nobody has seen before.",
  items: [
    { title: "4.8x more phishing attempts", text: "Since generative\nAI went mainstream", fig: "surge" },
    { title: "79% of lures written by AI", text: "Typos and clumsy layouts no longer give a fake away.", fig: "fan" },
    { title: "90% cheaper and 6-minute campaigns", text: "Low cost lets attackers launch more often and at far greater scale.", fig: "cost" },
    { title: "From 11% to 51% click-through", text: "Machine-written lures convince far more people.", fig: "bars" },
  ],
};

export const MASTER = {
  caption: "The Vault Problem",
  h2: "A master password is the juiciest target in security.",
  text: "Classic password managers lock every credential behind one remembered phrase. One believable fake sign-in page or one cloned helpdesk voice, and the whole vault walks out the door. Frostline's fix: stop guarding the master password. Delete it.",
  email: "dana.k@yourfirm.com",
};

export const CHANGED = {
  caption: "What Changed",
  h2a: "People can't spot the fake and",
  h2b: "AI filters are always a step behind",
  cards: [
    { title: "People", text: "Awareness training assumes staff can tell real from fake. Against machine-made content they increasingly can't, and making them the last line of defence isn't fair." },
    { title: "AI Filters", text: "Filters and AI-versus-AI detection guess from yesterday's attacks. Each jump in attacker AI wears them down. It is an arms race defenders cannot win." },
  ],
};

export const HOW = {
  caption: "How It Works",
  h2: "Take away the target and even the perfect phish has nothing to land on.",
  text: "Old-style sign-in hands attackers something to steal: passwords, one-time codes and other shared secrets. Frostline swaps every phishable secret for passwordless sign-in built on FIDO2, device-bound passkeys and split-key cryptography.",
  steps: [
    { title: "A look, not a password", text: "People sign in with biometrics. Nothing to remember, nothing to type, nothing a scammer, human or AI, can coax out of them." },
    { title: "Keys stay put", text: "Credentials are bound to the device. They can't be typed into a fake page, read out to a cloned voice, intercepted or replayed." },
    { title: "Older apps included", text: "For apps that still need passwords, a biometric vault with no master password, built on split-key cryptography, so no single secret exists to give away." },
  ],
};

export const SAFER = {
  caption: "The Experience",
  h2a: "Safer and quicker.",
  h2b: "Have both.",
  text: "Security used to mean friction: passwords, codes, resets, lockouts. Frostline ends the trade-off. People sign in with a glance, and providers watch password-reset tickets, one of their biggest time sinks, vanish along with the passwords.",
};

export const AUDIT = {
  caption: "Credential Audit",
  h2: "See exactly where every client is exposed.",
  text: "Weak, reused and breached credentials scored per user and per tenant. Users get a to-do list; providers get a dashboard and a report worth opening every quarterly review with.",
  cta: "Explore the audit",
  tenants: [
    { n: "Brightmoor Dental", s: 58, dots: ["amber", "amber", "pink", ""], u: 131, ut: 148, w: 604, wp: 15, r: 471, rp: 11, c: 362, cp: 9, e: 12 },
    { n: "Calloway Partners", s: 86, dots: ["green", "green", "green", "amber"], u: 108, ut: 122, w: 418, wp: 12, r: 337, rp: 10, c: 201, cp: 6, e: 9 },
    { n: "Pinecrest Logistics", s: 90, dots: ["green", "green", "green", "green"], u: 79, ut: 88, w: 226, wp: 9, r: 179, rp: 8, c: 91, cp: 4, e: 6 },
    { n: "Oaken Health", s: 92, dots: ["green", "green", "green", "green"], u: 55, ut: 63, w: 141, wp: 9, r: 150, rp: 10, c: 49, cp: 3, e: 4 },
    { n: "Redfern Studio", s: 71, dots: ["green", "amber", "amber", ""], u: 92, ut: 103, w: 288, wp: 11, r: 241, rp: 9, c: 133, cp: 5, e: 7 },
  ],
};

export const QBR = {
  caption: "Client Onboarding",
  h2: "The easiest client conversation of your year.",
  text: "Your clients already read the deepfake and phishing headlines. Frostline turns that worry into your own white-label AI-defence service, and steady recurring revenue.",
  title: "Open your next review with this",
  quote: "“This is what AI phishing looks like today, and here is the one fix that doesn't rely on your team spotting fakes.”",
  points: ["A smaller decision than a stack overhaul", "Faster close: the threat is already in their news feed", "Fewer compromised-account tickets after rollout", "Sold as your AI-defence service, not ours"],
  cta: "Get the white-label review deck",
};

export const BENEFITS = {
  caption: "For Providers",
  h2a: "Made for the channel,",
  h2b: "end to end.",
  rows: [
    { t: "One console for every tenant", d: "Run every client from a single dashboard. White-label or gray-label it as your own service." },
    { t: "Live in minutes, not days", d: "No heavy rollout, no rip-and-replace. FIDO2 and SAML/OIDC hook into the stack clients already run, and reset tickets disappear with the passwords." },
    { t: "Pay as you grow", d: "Monthly billing, no setup or onboarding fees, no hidden costs and no long-term lock-in." },
    { t: "Support that partners with you", d: "Sales and technical training, pre-sales help, a named account team, live chat, email and phone." },
  ],
};

export const FAQ = [
  { q: "How does Frostline stop AI-powered phishing?", a: "It doesn't try to spot it; it makes it pointless. AI phishing works by tricking someone into handing over a credential. Frostline replaces passwords and codes with device-bound passkeys and biometrics, so there is no shared secret to type into a fake page or read out to a cloned voice. Someone can be fooled and it still doesn't matter." },
  { q: "Does Frostline only protect against AI attacks?", a: "No. Cryptography doesn't care who wrote the email. The same design defeats hand-written spear phishing, voice phishing, MFA-fatigue attacks and password reuse. AI is the reason to act now, not the limit of the protection." },
  { q: "Is Frostline an AI product?", a: "No, on purpose. Detection tools enter an arms race with attacker AI and lose value as it improves. Frostline's protection is structural: phishing-proof sign-in built on FIDO2 and split-key cryptography." },
  { q: "What about older apps that still need passwords?", a: "Frostline includes a biometric password vault with no master password. Passwordless wherever possible; passwords handled with biometrics where they can't be avoided yet." },
  { q: "How quickly can a provider roll it out?", a: "Minutes, not days. Multi-tenant setup, FIDO2, SAML and OIDC, monthly billing and white-label options. Start with an internal-use licence and protect your own team first." },
];

export const FOOTER = {
  cols: [
    { h: "Solutions", items: ["Passwordless Sign-in", "Biometric Password Manager", "Passwordless SSO", "Phishing-Proof MFA", "Credential Audit"] },
    { h: "Resources", items: ["Resource Hub", "Field Guides", "Glossary", "Journal"] },
    { h: "Company", items: ["About Us", "Careers", "Contact Us"] },
  ],
};
