export const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const FLAVORS = [
  { name: "Straight Black", short: ["Straight", "Black"], c: "#c8102e", c2: "#7a0a1c", bg: "linear-gradient(#c8102e, #6d0b18)", origin: "Single origin, Huila", extra: "Nothing added", price: "$45.99" },
  { name: "Vanilla Roast", short: ["Vanilla", "Roast"], c: "#1f5fbf", c2: "#123a78", bg: "linear-gradient(#1f5fbf, #0f2c5e)", origin: "Single origin, Huila", extra: "Real vanilla bean", price: "$45.99" },
  { name: "Cocoa Smooth", short: ["Cocoa", "Smooth"], c: "#5a1f2b", c2: "#2e0d14", bg: "linear-gradient(#5a1f2b, #22090f)", origin: "Single origin, Huila", extra: "Raw cacao", price: "$45.99" },
];

export const POUR = "1620360289812-0abdae69d6d2";
export const VOICES = [
  { n: "01", by: "Sample customer A", role: "Designer, sample", q: "Smooth, not bitter, and it actually gets me through the afternoon.", img: "1600209142000-aa256622e64a" },
  { n: "02", by: "Sample customer B", role: "Nurse, sample", q: "I keep a few in the staff fridge. The vanilla one is the favourite.", img: "1666282020483-6ebeb210b1c3" },
  { n: "03", by: "Sample customer C", role: "Lawyer, sample", q: "Dairy free and not too sweet. That is how I want to start the day.", img: "1615472847433-132ce7066fbe" },
];

export const FAQ = [
  ["How do I reach customer service?", "Through the contact form or by email. Subscriptions can be edited, skipped or cancelled from your account. Sample answer."],
  ["Can I buy a large quantity for an event?", "Yes. Teams and events get case pricing and a set delivery day. Sample answer."],
  ["How does the subscription work?", "Pick your cans and a schedule. We ship monthly and you can change it any time. Sample answer."],
  ["What is in the can?", "Cold brew made from one origin, water and, depending on the flavour, vanilla bean or cacao. Sample answer."],
];
