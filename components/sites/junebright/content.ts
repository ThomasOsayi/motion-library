// June Bright is a fictional retired teacher, author and speaker. Every name, book, letter, figure and review here is
// an invented sample for the design replica; the portrait is a stock subject.

export const NAV = [
  { href: "#books", label: "Books" },
  { href: "#letters", label: "Letters" },
  { href: "#about", label: "About" },
  { href: "#speaking", label: "Speaking" },
];

export const HERO = {
  line: "Every morning is a fresh page.",
  bio: "I'm June Bright. I taught second grade for 31 years, and now I write books for grown-ups and little ones about curiosity, kindness, and trying again.",
};

// words wrapped in * render bold
export const MANIFESTO =
  "I am a *teacher*, a *gardener*, a *grandmother*, and a *late bloomer*. I retired at sixty with a bicycle and a notebook, and wrote down the stories I told for thirty years. I am proof it is never too late.";

export const BOOKS_INTRO = {
  title: "My recent books",
  text: "One is for grown-ups who wonder whether it is too late to start something. One is for children who are up before everyone else. Both began at my kitchen table.",
};

export const BOOKS = [
  {
    id: "pip",
    word: "pip",
    tone: "sun" as const,
    meta: "New picture book · Ages 4 to 8",
    title: "Pip and the Very Early Bird",
    text: "Pip is always awake first, and the house is always too quiet. One morning a small brown bird taps on the window with a plan, and Pip finds out the best part of the day is out there waiting.",
  },
  {
    id: "fresh",
    word: "june",
    tone: "ink" as const,
    meta: "4.8 sample rating · The memoir",
    title: "Fresh Page: A Teacher's Second Act",
    text: "On my last day of school the children gave me a blank notebook and told me to fill it. This is what I wrote: a mill town childhood, thirty-one years of second graders, and the year I learned to ride a bicycle at sixty.",
  },
];

export const BANNER = {
  a: "Thirty-one years teaching children to read.",
  b: "Then one story of my own.",
  cta: "More about me",
};

export const REVIEWS_HEAD = { title: "What readers are saying", score: "4.8", line: "sample rating out of 5", sub: "Invented reviews for this replica" };

export const REVIEWS = [
  { name: "Rosa M.", title: "Read it in one sitting", text: "I bought this for my mother and ended up reading it on the train home myself. It is warm and funny and it made me want to call my old teachers.", tag: "Sample review" },
  { name: "Theo K.", title: "A gentle push", text: "June writes like she is sitting across the table from you. I finished it and signed up for the pottery class I had been putting off for ten years.", tag: "Sample review" },
  { name: "B. Lindqvist", title: "The bicycle chapter", text: "The chapter about learning to ride at sixty had me laughing out loud and then crying a little. A lovely, honest book about starting over.", tag: "Sample review" },
  { name: "Ama", title: "For every teacher", text: "Every teacher I know needs this book. It remembers why we do the job, the small wins and the hard days, without ever getting preachy.", tag: "Sample review" },
  { name: "Priya Nair", title: "Our new bedtime story", text: "My daughter asks for Pip every single night. She now leaves a slice of apple on the windowsill for the early bird.", tag: "Sample review" },
  { name: "Hollis", title: "Quietly brave", text: "Short chapters, big heart. I keep it on my nightstand and read one whenever I need a reminder that it is not too late.", tag: "Sample review" },
  { name: "Dee", title: "Like a letter from a friend", text: "It reads like a long letter from a friend who has figured a few things out and is kind enough to share them.", tag: "Sample review" },
  { name: "Marguerite O. Hale", title: "Never too late", text: "Simply encouraging.", tag: "Sample review" },
];

export const LETTERS = {
  title: "Letters from June",
  text: "Every other Sunday I write one letter, the way I used to write notes home in the children's book bags. Twelve so far, on retiring, gardening badly, grandchildren, and learning new things slowly.",
  cta: "Read all letters",
  latest: { num: "Latest letter, #12", date: "Dec 14, 2026", title: "What the garden taught me in December", text: "\u201CNothing looks like it is growing in December. Then you dig a little and the bulbs are already there, fat and patient, waiting for their turn.\u201D" },
  rows: [
    { num: "#11", title: "Learning to swim at sixty-three", text: "Three lessons a week at the town pool, one very patient instructor, and a lot of water up my nose.", date: "Nov 30" },
    { num: "Note", title: "A quick note from June, a little update", text: "Packing for a week of school visits, and letter #11 on the way.", date: "Nov 16" },
    { num: "#06", title: "The last day of school", text: "Thirty-one years of goodbyes, and the notebook that started all of this.", date: "Aug 24" },
  ],
};

export const FAQ = {
  eyebrow: "FAQ",
  title: "Questions, answered.",
  text: "A few things readers often ask about June, her books, and how to reach her.",
  items: [
    { q: "Who is June Bright?", a: "June Bright is a fictional retired second grade teacher of 31 years, a memoirist, and a children's author. She writes for grown-ups and little ones about curiosity, kindness, and trying again. (She is a sample person for this design replica.)" },
    { q: "What books has June written?", a: "Two so far: the memoir Fresh Page: A Teacher's Second Act, and the picture book Pip and the Very Early Bird for ages 4 to 8. Both are invented sample titles." },
    { q: "Where can I buy June's books?", a: "Nowhere yet, because they are samples. On a real author site this answer would link to each book page and the shops that carry it." },
    { q: "Does June speak at schools and events?", a: "Yes. June visits schools and libraries and speaks to book clubs, teacher groups, and community halls, in person or online. The speaking inquiry link is a sample and sends nothing." },
    { q: "How can I keep up with June?", a: "Read Letters from June, her free letter every other Sunday, or follow her sample social accounts linked in the footer." },
  ],
};

export const SPEAKING = {
  title: "Invite me to your school, library, or book club.",
  text: "A teacher of 31 years and an author, with a story for audiences of every age.",
  cta: "Speaking inquiries",
};

export const FOOTER = {
  bio: "I'm June Bright, a retired second grade teacher, author, and speaker. (A fictional person for this design replica.)",
  nav: [{ href: "#top", label: "Home" }, ...NAV],
  social: ["Instagram", "Newsletter"],
  sign: ["St", "art", " fresh"],
};
