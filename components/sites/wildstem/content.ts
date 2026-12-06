// Wildstem: a fictional artisan florist in Bristol. All copy is original sample text; photos are Unsplash.
export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const NAV = ["Bouquets", "House and garden plants", "Subscriptions"];
export const MORE = ["Workshops", "Our promise", "Our shops", "Florist tips", "Contact us", "FAQ"];

export const KICKER = "artisan florists";
// three headline lines; each carries one small drawn shape (see Site.tsx)
export const HERO_LINES = ["pickers of joy", "and makers", "of moments"];
export const HERO_TEXT = { before: "Flower advice and delivery across Bristol and nearby,", pill: "in under 4 hours", after: ", for homes and businesses alike." };
export const HERO_LINK = "Shop our bouquets";
// tilted photo frames that drift down into a fanned stack under the hero
export const HERO_PHOTOS = [
  { id: "1457089328109-e5d9bd499191", alt: "A dark, rich bouquet of anemones and roses" },
  { id: "1494337095615-b5f370aad75f", alt: "A peach and white bouquet wrapped in paper" },
  { id: "1771411545978-38ee41347c07", alt: "A bright bunch of mixed tulips" },
];

export type Product = { name: string; price: string; id: string; alt: string };
export const OFFERS = {
  title: "This week's offers",
  emoji: "💐✨",
  link: "All our flowers",
  items: [
    { name: "White peony wrap", price: "£28.00 to £52.00", id: "1557925923-6885735abfb1", alt: "White bouquet wrapped in kraft paper, held in a hand" },
    { name: "Blush tulip bunch", price: "£24.00 to £46.00", id: "1586554978186-deffc54a0a5c", alt: "Pink tulips on a white surface" },
    { name: "Sweet pink bouquet", price: "£32.00 to £58.00", id: "1680563094046-5d846e2c59d1", alt: "Pink roses in pink wrapping paper" },
  ] as Product[],
};
export const PLANTS = {
  title: "Our",
  emoji: "🪴",
  tail: "for winter",
  emoji2: "❄️",
  link: "All our plants",
  items: [
    { name: "Aloe in a stone pot", price: "£18.00", id: "1509423350716-97f9360b4e09", alt: "Aloe in a white stone pot" },
    { name: "Pilea, white pot, 12cm", price: "£16.00 to £24.00", id: "1609061801093-1b7a8a574c69", alt: "Pilea in a white ceramic pot" },
    { name: "Olive leaf, ceramic, 14cm", price: "£26.00 to £34.00", id: "1765507377750-f419fd7af9da", alt: "Small leafy plant in a white pot" },
  ] as Product[],
};

export const TRUST = {
  title: "Why trust us?",
  text: "Behind every bouquet: the craft of our florists and a promise of fresh flowers, fairly priced and put together with care.",
  cards: [
    { title: "Since 2009", text: "A love of flowers and the feelings they stir has rooted us in Bristol for years. A family story built on care, a good eye and work done properly, one stem at a time." },
    { title: "Made by hand", text: "Every arrangement is put together by our team of florists across our sample studios in Clifton, Bedminster and Stokes Croft. Modern, personal and never off the shelf." },
    { title: "Proudly Bristol", text: "Our studios sit in the neighbourhoods we deliver to. With a local courier partner, we bring flowers to your door in under 4 hours." },
    { title: "Short supply", text: "Our flowers come from growers close to home wherever we can, bought at the early market straight from the people who grow them. No middle layer, just freshness." },
  ],
};

export const STORY = {
  arc: "From the stem to your door",
  text: "We are artisan florists who catch a feeling and turn it into flowers, working to brighten your days a little.",
  cta: "Read our story",
};

export const BUSINESS = {
  title: "Ordering for a business?",
  text: "Offices, schools, restaurants, salons and venues: dedicated services to dress your space, thank your team, mark an occasion or fill your events with flowers:",
  list: [
    "Flowers, plants, made-to-order bouquets or gift cards.",
    "Flower or plant subscriptions delivered to your door with no fuss.",
    "Vases and pots suited to your flowers and plants as they grow.",
  ],
  after: "All of these can include hire and regular care at a rhythm that suits you.",
  cta: "Get in touch",
  img: "1642751652611-bb9a7cad58a3",
  alt: "A florist arranging a bouquet of pink and white flowers",
};

export const TIPS = {
  title: "Our florists share what they know",
  text: "Which flowers for which occasion? How do I keep my plants happy? We tell you everything.",
  cta: "Read all our tips",
};

export const FOOT = {
  products: { label: "Our products", links: ["Bouquets", "House and garden plants", "Subscriptions"] },
  about: { label: "About", links: ["Our promise", "Workshops", "Our shops", "Florist tips", "Contact us", "FAQ"] },
  legal: ["Legal notice", "Privacy policy", "Delivery and Click & Collect"],
  copy: "2026 © Wildstem (fictional)",
  note: "Design replica after ohlesfleurs.com for the Motion Library. Fictional brand, sample content.",
};
