/* Brightside Fest: all copy is original sample content. Names, people, handles and posts are fictional. */

export const IMG = "/brightside";

export const DATE = "Sat 12th September, Port Amberley";

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Speakers", href: "#speakers" },
  { label: "Activities", href: "#activities" },
];

export const HERO = {
  h1: "Design talks, festival vibes, good times.",
  h2: "Brightside is back.",
  cards: [
    { src: `${IMG}/hero1.jpg`, alt: "A crowd gathered under orange bunting at golden hour" },
    { src: `${IMG}/hero2.jpg`, alt: "Bunting strung above festival stalls" },
    { src: `${IMG}/hero4.jpg`, alt: "A speaker talking to a full room" },
    { src: `${IMG}/hero3.jpg`, alt: "People relaxing on the grass at an outdoor festival" },
  ],
};

export const SPONSORS = ["Supported by", "lumen", "paperkite"] as const;

export const ABOUT = {
  label: "What is Brightside?",
  h2: "The No.1 Fest for:",
  box: "Designers & Makers",
  p: "Think conference, but outdoors, with a brass band, cold drinks and far better vibes. Catch design and build talks while having a properly good time.",
  cta: "Watch the 2025 Recap",
  left: [`${IMG}/p1.jpg`, `${IMG}/c4.jpg`, `${IMG}/p3.jpg`, `${IMG}/a1.jpg`],
  right: [`${IMG}/p4.jpg`, `${IMG}/c2.jpg`, `${IMG}/p5.jpg`, `${IMG}/hero2.jpg`],
};

export type Speaker = { name: string; tag: string; color: string; img: string; bio: string; col: string };
/* **word** marks bold words */
export const SPEAKERS: Speaker[] = [
  { name: "Arun Vale", tag: "Keynote", color: "yellow", img: `${IMG}/sp-s2.webp`, col: "c2",
    bio: "Our resident **grid** whisperer and **pun** enthusiast. He co-founded the fest and opens Brightside '26 as our **keynote** speaker." },
  { name: "Theo Marsh", tag: "Development", color: "orange", img: `${IMG}/sp-s1.webp`, col: "c3",
    bio: "We only went and booked the **CSS** wizard himself. Maker of **tiny tools** and big ideas, we can't wait to learn from **Theo**." },
  { name: "Nadia Brook", tag: "Animation", color: "mango", img: `${IMG}/sp-s3.webp`, col: "c4",
    bio: "Our **motion** fairy is here to sprinkle **easing** magic, **timeline** tricks and the secrets of making a page feel alive." },
  { name: "Mei Lindqvist", tag: "Design", color: "pink", img: `${IMG}/sp-s5.webp`, col: "c5",
    bio: "Clients want to **hire** her, designers want to **be** her. Mei shares how she built a **studio** of one that ships **big** work." },
  { name: "Kofi Ansel", tag: "Animation", color: "yellow", img: `${IMG}/sp-s4.webp`, col: "c6",
    bio: "We all wanted to **animate** something cool with **vectors**, and Kofi shows us how with his **playful** and **punchy** style." },
];

export const EXPECT = [
  { label: "Expert Talks", color: "orange", img: `${IMG}/hero4.jpg` },
  { label: "Fun + Games", color: "pink", img: `${IMG}/a1.jpg` },
  { label: "Food + Drink", color: "mango", img: `${IMG}/hero2.jpg` },
  { label: "Live Music", color: "yellow", img: `${IMG}/p3.jpg` },
  { label: "Community", color: "orange", img: `${IMG}/hero1.jpg` },
];

export const COMMUNITY = {
  h2: ["An Event Run by", "The Community,"],
  box: "For The Community",
  p: "This is a **not-for-profit** day run by **volunteer** community members. At Brightside we lead with kindness, inclusivity, support and plenty of **FUN**, obviously.",
  people: [
    { name: "Priya Holt", img: `${IMG}/c1.jpg`, color: "pink" },
    { name: "Jonah Reed", img: `${IMG}/c2.jpg`, color: "mango" },
    { name: "Rory Finch", img: `${IMG}/c3.jpg`, color: "yellow" },
    { name: "Leo Grant", img: `${IMG}/c4.jpg`, color: "orange" },
    { name: "Ada Moss", img: `${IMG}/c5.jpg`, color: "yellow" },
    { name: "Felix Hart", img: `${IMG}/a3.jpg`, color: "pink" },
  ],
};

export const POSTS = [
  { name: "Rosa Kim", handle: "@rosamakes", img: `${IMG}/a1.jpg`, time: "1:21 PM · Sep 13, 2025",
    text: "Not exaggerating when I say Brightside was my favourite design day of the year. The talks were sharp and the vibes were even better." },
  { name: "Omar Sayed", handle: "@omarbuilds", img: `${IMG}/a2.jpg`, time: "4:38 PM · Sep 13, 2025",
    text: "A conference that feels like a summer fete. Talks, coffee, games and a brass band. Every event should work like this." },
  { name: "Tilly Brown", handle: "@tillydraws", img: `${IMG}/a4.jpg`, time: "5:25 PM · Sep 13, 2025",
    text: "So glad I grabbed a ticket early. Already counting down to next year. Can I reserve my spot now? :)" },
  { name: "Juno Park", handle: "@junoparks", img: `${IMG}/c5.jpg`, time: "2:21 PM · Sep 13, 2025",
    text: "What a day. So many kind people and so many ideas to steal for Monday morning. Thank you, Brightside!" },
  { name: "Ben Ortiz", handle: "@benortiz_", img: `${IMG}/c2.jpg`, time: "5:25 PM · Sep 13, 2025",
    text: "Yesterday was easily one of the best days of my year. Brilliant speakers, brilliant people. See you in 2026!" },
];

export const FAQ = {
  img: `${IMG}/faq.jpg`,
  items: [
    { q: "Can I get a discount?", a: "Yes. Students, freelancers between gigs and anyone who volunteers on the day get a **reduced ticket**. Drop us a line and we will sort you out, no awkward forms." },
    { q: "How do I get there?", a: "Brightside lives in **Harbour Gardens**, a short walk from Port Amberley **tram** stop. Bike racks sit by the main gate and the **Quayside car park** is round the corner." },
    { q: "Is food included?", a: "Your ticket comes with **lunch from a street food truck**, unlimited coffee and a welcome drink. Veggie, vegan and gluten-free options are always on." },
    { q: "What should I bring?", a: "A **laptop or notebook**, sun cream, a jumper for the evening and a good mood. We bring the deckchairs, the shade and the snacks." },
    { q: "Is there an afterparty?", a: "Of course. The day rolls straight into an **evening set** with live music on the lawn, and the bar stays open until late." },
  ],
};

export const PREFOOTER = {
  h2: "Get Your Ticket for the Community-Led Event of the Year",
  p: "As designers and builders, this is the event we always wanted, so we made it. No stuffy halls, no dull lanyards, just a friendly crowd swapping ideas with a cold drink and a bun in hand.",
};

export const FOOTER = {
  h2: "See you there!",
  p: "Say hello at hello@brightside.example if you have any questions.",
  note: "Design replica of flowfest.co.uk for study. Brightside Fest is fictional; all names, prices and copy are sample content. Speakers and posts are samples, not real people or genuine reviews.",
};
