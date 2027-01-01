// Sorel: a fictional solo kinesiologist, Aveline Sorel, in the invented village of Wrenmoor.
// All copy is original sample copy for the Motion Library design replica. No real practice, person or reviews.

export const BRAND = { first: "Aveline", last: "Sorel", place: "Wrenmoor" };

export const NAV = {
  links: [
    { label: "Home", href: "#top" },
    { label: "My practice", href: "#practice" },
  ],
  sessions: [
    { label: "Children & teens", href: "#children" },
    { label: "Adults & expecting parents", href: "#adults" },
    { label: "Animals", href: "#animals" },
  ],
  cta: "Get in touch",
  book: "Book a session",
};

// one word a day, picked by day of the year (the reference links each to a post; these link nowhere)
export const WORDS = ["Patience", "Lightness", "Curiosity", "Courage", "Release", "Rest", "Smile"];

export const HERO = {
  role: "Certified kinesiologist",
  line: "For emotional release and coming back to yourself",
};

export const EMPHASIS = {
  one: { lead: "Welcome", rest: " to a space of kindness, listening and light, where mind, body and spirit settle into the rhythm of the heart." },
  two: { tag: "A note on the door", text: "Listening to the heart is a skill we learn slowly, one gentle session at a time." },
  three: {
    text: "Each session is an invitation to know yourself a little better, to notice how you work and to move toward a steadier, kinder balance.",
    tag: "Stay the author of your own pace",
    cta: "Discover my practice",
  },
};

export const ABOUT = {
  tag: "Aveline Sorel",
  text: "Kinesiology is a gentle practice that works through a quiet dialogue with the body, to support a sense of inner balance.",
};

export const SIGN = {
  title: "A session can bring a little more lightness, confidence and joy into your days.",
  body: [
    "You move at your own pace. I am simply a companion on your path.",
    "*You travel between the conscious and the unconscious* through the body, to meet yourself again and *keep your own balance.*",
  ],
  cta: "Book a session",
};

export const OFFERS_INTRO = { tag: "Sessions", title: "Everything comes back to kindness, and listening to your body is the secret." };

export type Offer = { id: string; title: string[]; list: string[]; body: string[]; cta: string; art: "kite" | "sprout" | "cat" };
export const OFFERS: Offer[] = [
  {
    id: "children", title: ["For", "Children & Teens"], art: "kite",
    list: ["Learning differences", "Friendship worries", "Bedwetting, night fears", "Study stress"],
    body: ["In a busy, always-on world, children and teenagers can *lose their footing in big feelings and in who they are.* Sessions give them *a calm hour to find a little more ease in everyday life.*"],
    cta: "Discover the sessions",
  },
  {
    id: "adults", title: ["For Adults", "& Expecting Parents"], art: "sprout",
    list: ["Stress and overload", "Restless sleep", "Emotional and physical tiredness", "Finding direction (personal, work or family)"],
    body: [
      "Faster and faster... our lives race to the rhythm of duties and lists. The body keeps its own tempo, and when the two drift apart we feel it.",
      "*Sessions are a space to pause and listen to what the body is telling you,* so you can *live your present more fully* and *look ahead with a calmer mind.*",
    ],
    cta: "Discover the sessions",
  },
  {
    id: "animals", title: ["For Animals"], art: "cat",
    list: ["Fussy eating", "Focus and performance", "Low mood, restlessness", "Unusual habits, itching"],
    body: [
      "Our animals deserve as much as they give us. Sessions let us *tune in to them and ease the tension they carry, or the tension they pick up from you.*",
      "The aim is *a calmer bond with their human* and a quieter home. Always alongside your vet, never instead.",
    ],
    cta: "Discover the sessions",
  },
];

export const GALLERY = [
  { src: "/sorel/g1.webp", alt: "Hands holding a brass singing bowl and its wooden striker", w: 700, h: 933 },
  { src: "/sorel/g2.webp", alt: "One hand resting gently in another", w: 760, h: 950 },
  { src: "/sorel/g3.webp", alt: "A quiet room with a low sofa by a tall window", w: 900, h: 600 },
  { src: "/sorel/g4.webp", alt: "Bundles of dried lavender hanging from a wooden rack", w: 700, h: 875 },
  { src: "/sorel/g5.webp", alt: "A hand holding a small amber glass bottle", w: 700, h: 875 },
];

export const ETHICS_TAG = "Ethics";
export const ETHICS = [
  { t: "Respect", body: "Everyone is *welcomed without judgement,* with respect for their dignity, age, beliefs, freedom of choice and *the rights the law guarantees them.*" },
  { t: "Frame", body: "*Kinesiology does not replace medical care:* no diagnosis, prognosis or medical treatment is given or prescribed." },
  { t: "Confidentiality", body: "What is shared in a session stays in the room. Notes are kept private and *never passed on without your consent.*" },
  { t: "Responsibility", body: "I work alongside other professionals and *point people toward a doctor or specialist* whenever their needs go beyond my field. For animals, *my sessions never take the place of a vet* and a vet should be seen whenever their health calls for it." },
  { t: "Neutrality", body: "Kinesiology is an independent wellbeing practice. It is not a religion, a dogma, a philosophy, a political party or a pastime." },
];

// Sample notes only: written for this design replica, not reviews from real clients.
export const NOTES_TITLE = "Words from the people I have walked alongside.";
export const NOTES = [
  { text: "Sample note. This card shows where a client's own words would sit, a few honest lines about how the sessions felt and what changed for them. [...]", who: "Sample note" },
  { text: "Sample note. Longer notes fit too: a client might describe how sessions are spaced to suit their needs rather than set monthly, and what they noticed between visits. The card grows to fit the text and the signature stays at the foot. [...]", who: "Sample note" },
  { text: "Sample note. A third colour for a third voice, so the row reads like a handful of letters rather than a table. Real words from real clients belong here, with their permission.", who: "Sample note" },
  { text: "Sample note. Short and kind, the way most thank-you notes are. Written for the Motion Library design replica, not by a client.", who: "Sample note" },
  { text: "Sample note. A parent might write about bringing a child along, in their own words and with their consent.", who: "Sample note" },
];

export const FOOTER = {
  tag: `Certified kinesiologist in ${BRAND.place}`,
  line: "Your bubble of kindness, listening and light, given over to your wellbeing",
  contact: { tag: "Contact", email: "hello@avelinesorel.example", phone: "01632 960 482" },
  hours: { tag: "Hours & place", days: "Monday to Saturday, 9am to 7pm", addr: ["12 Orchard Lane", `${BRAND.place}, sample address`] },
  legal: ["Privacy policy", "Legal notice"],
  copy: `© ${BRAND.first} ${BRAND.last} 2027. Sample brand`,
  credit: "Design replica of melinegobet.fr for the Motion Library",
};
