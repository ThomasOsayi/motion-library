// Zoomies Walk Club: a fictional in-home dog walking and pet sitting crew. All copy, prices and stories are sample content.
export const U = (id: string, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${w}&q=72`;

export const NAV = ["pricing", "about us", "services", "journal", "contact"];

export const HERO = {
  left: "A walked dog is",
  right: ["a sleepy d", "o", "g!"],
  small: "Walkers and sitters who come to your door",
  details: "At Zoomies we treat your dog like the family member they are, with the same routine, the same treats and the same walker every week.",
};

export const SERVICES = [
  { name: "dog walking", note: "Solo or buddy walks, 30 or 60 minutes" },
  { name: "drop-in visits", note: "Food, water, cuddles and a garden lap" },
  { name: "overnight stays", note: "A sitter sleeps over, your dog stays home" },
];

export const STEPS = [
  { title: ["Tell us", "about them"], n: "01.", desc: "Fill in a short profile with your dog's habits, quirks and a photo.", tint: "" },
  { title: ["We call", "you back"], n: "02.", desc: "Within a day we match you with walkers who live close by.", tint: "purple2" },
  { title: ["Meet and", "sniff"], n: "03.", desc: "Your walker visits first so everyone can say hello, treats included.", tint: "purple3" },
  { title: ["The walks", "begin"], n: "04.", desc: "Same walker, same route, photos after every outing.", tint: "purple4" },
];
export const STEP_POS = [
  { top: 48, rotate: -3.077 }, { top: 76, rotate: -1.206 }, { top: 114, rotate: -4.402 }, { top: 140, rotate: 6.321 },
];

export const CARE = {
  kicker: "Walks, visits and sleepovers, all at your place",
  title: "Home is the best kennel!",
};

// Sample stories written for this design replica, not real customer reviews.
export const STORIES = [
  { n: "01", name: "sample A", text: "Our walker sends a photo from the park every day and Biscuit comes home ready for a long nap." },
  { n: "02", name: "sample B", text: "We were away for a week and Pepper never left her own sofa. The sitter even watered the plants." },
  { n: "03", name: "sample C", text: "Two walks a week changed everything. Our puppy is calmer, sleeps better and loves the doorbell now." },
  { n: "04", name: "sample D", text: "They learned Otis's odd little routine in one visit. He waits by the door for them now." },
  { n: "05", name: "sample E", text: "Booking is simple and the same friendly face turns up every Tuesday and Friday without fail." },
];

export const CONTACT = { phone: "555-014-2290" };

// Sample prices for the design replica.
export const PRICES = [
  { name: "Single walk (30 min)", price: "$28", desc: "To try us out", save: "", popular: false },
  { name: "Twice a week", price: "$210\\mo.", desc: "Works out at $26 a walk", save: "", popular: false },
  { name: "Three times a week", price: "$288\\mo.", desc: "Works out at $24 a walk", save: "", popular: true },
];

export const PHOTOS = [
  "1530281700549-e82e7bf110d6", "1543466835-00a7907e9de1", "1548199973-03cce0bbc87b", "1504595403659-9088ce801e29",
  "1552053831-71594a27632d", "1544568100-847a948585b9", "1534361960057-19889db9621e", "1587300003388-59208cc962cb",
  "1605568427561-40dd23c2acea",
];

export const FOOTER = {
  area: "Riverside and the Old Town, sample service area",
  email: "hello@zoomies.example",
  col1: ["pricing", "about us", "services", "journal", "contact"],
  col2: ["privacy", "terms", "faq", "instagram", "tiktok"],
};
