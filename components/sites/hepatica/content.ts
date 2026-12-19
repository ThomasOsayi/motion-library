// Hepatica Foundation: a fictional national liver-health charity. All copy is original sample copy;
// figures and the story are samples written for this design replica, not real data or real people.

export const IMG = (n: string) => `/hepatica/${n}.jpg`;

export type NavGroup = { label: string; items: string[] };

export const NAV: NavGroup[] = [
  { label: "liver health", items: ["Your Liver", "Fatty Liver", "Liver Tests Explained", "Living With a Liver Condition", "Care in Later Stages", "Jaundice and Itch", "The Full A to Z"] },
  { label: "resources", items: ["Recipes", "Guides Library", "For Patients", "For Caregivers", "Transplant Support", "Research Studies", "Common Myths", "Questions for Your Doctor"] },
  { label: "get involved", items: ["Events", "Volunteer", "Give Once", "Give Monthly", "Give in Tribute", "Partner With Us", "Fundraise Your Way", "Leave a Legacy", "All Ways to Give"] },
  { label: "about us", items: ["Who We Are", "Programs", "Our Team", "News and Stories", "Local Chapters", "Our Impact", "Media", "Partners", "Careers", "Contact"] },
  { label: "clinicians & researchers", items: ["Grants and Awards", "Funded Projects"] },
];

export const HERO = {
  title: ["caring for the", "organ that"],
  accent: "cares for you",
  sub: "We turn careful research into clear, practical guides, so you can look after your liver: the quiet, hardworking organ that keeps every day going.",
  ann: {
    label: "Announcement",
    title: "The Spring Liver Walk is back",
    text: "Gather a team, pick a goal and walk 5 km with us in your city. Sample event for this design replica.",
    cta: "Register a team",
  },
};

export const CARDS = [
  { img: "card-1", alt: "A father carrying his two children outside on a sunny day", title: "Know your liver", text: "small daily habits can protect your liver for years to come", cta: "Your Liver & Liver Health" },
  { img: "card-2", alt: "Two hikers walking a mountain trail", title: "Support the community", text: "your gift helps people living with a liver condition today", cta: "Ways to Give" },
  { img: "card-3", alt: "A researcher filling a sample tray with a pipette", title: "For researchers", text: "we fund liver research and share tools for better prevention and care", cta: "Learn More" },
];

export const STAT = {
  big: "1 in 5",
  title: "of us will meet a liver condition.",
  note: "Sample figure for this design replica, not a real statistic.",
  text: "We would love to see that number shrink. By backing research and sharing plain-language guides, we help people spot problems early, find good care and keep their liver strong.",
  cta: "Get to know us",
};

export const STORY = {
  pre: "Meet Noor",
  title: "a nurse who started a walking club",
  text: [
    "Meet Noor, our sample storyteller.",
    "Noor has spent twelve years on a busy hospital ward, and she has seen how often liver problems are found late. So one spring she asked a few colleagues to walk after their shifts.",
    "The group now meets every Sunday, raises money for the foundation and shares liver-friendly lunches. Noor is an invented person and this is a sample story written for this design replica.",
  ],
  cta: "Read the full story",
};

export const NEWS = {
  pre: "Stay in the loop",
  title: "join the hepatica foundation newsletter",
  text: "Get practical liver tips, new guides, research news, stories from our community and ways to take part, about once a month.",
};

export const FOOT = {
  links: ["Privacy Policy", "Accessibility", "Linking Policy", "Inclusion Policy", "Editorial Policy", "Medical Disclaimer", "Our Commitments"],
  meta: ["© 2026 Hepatica Foundation (fictional)", "Registered charity no. 0000 0000 SAMPLE", "Design replica of liver.ca for the Motion Library"],
  phone: "1-800-000-0000",
};
