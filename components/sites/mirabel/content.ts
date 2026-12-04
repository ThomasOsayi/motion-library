/* Mirabel: a fictional gentle bath and body line for the whole family, built around oat milk and
   small-batch meadow blends. Every name, price and line of copy here is sample content. */

export const IMG = (n: string) => `/mirabel/${n}.jpg`;

export const NAV = {
  links: [
    { label: "Our Story", href: "#story" },
    { label: "Shop", href: "#products", sub: ["Body Washes", "Body Lotions", "Hand Creams", "Balms", "Family Sets", "Gift Boxes"] },
    { label: "Journal", href: "#journal" },
    { label: "EN", href: "#top", sub: ["FR"] },
  ],
};

export const HERO = {
  label: "Oat milk and over 95% natural ingredients",
  title: "Gentle care, naturally",
  text: "Bath and body care made with creamy oat milk and soft meadow botanicals, blended in small batches for tiny hands, busy parents and everyone in between, so the whole family feels calm, comfortable and clean.",
  cta: "Shop all products",
};

export const STATEMENT = "Mirabel is a gentle bath line for the whole family.";

export type Product = { id: string; name: string; size: string; text: string; price: number; img: string; bg: string };
export const PRODUCTS: Product[] = [
  { id: "oat-wash", name: "Body wash – Oat Milk", size: "400ml", text: "A creamy, low foam wash that rinses clean and leaves skin soft as warm porridge.", price: 9.4, img: "p-wash", bg: "#E9DCCB" },
  { id: "rosehip-cream", name: "Hand & body cream – Wild Rosehip", size: "80ml", text: "Rich but quick to sink in. A small tube for coat pockets and changing bags.", price: 5.9, img: "p-lotion", bg: "#E5CFCB" },
  { id: "chamomile-balm", name: "Barrier balm – Chamomile", size: "50ml", text: "For dry patches, chapped cheeks and knuckles after a long winter walk.", price: 7.2, img: "p-cream", bg: "#D9D8D3" },
  { id: "oat-lotion", name: "Body lotion – Oat Milk", size: "500ml", text: "Our everyday lotion. Light, milky and gentle enough for the smallest arms.", price: 11.5, img: "p-milk", bg: "#B89878" },
  { id: "family-trio", name: "Family shower trio – Meadow", size: "3x250ml", text: "Three bright bottles, one for each shelf of the bathroom. Same gentle formula.", price: 19.8, img: "p-trio", bg: "#3B3640" },
  { id: "meadow-foam", name: "Foaming hand wash – Meadow", size: "300ml", text: "A cloud of mild foam that little ones love to pump. Rinses fast, no sting.", price: 6.8, img: "p-foam", bg: "#8E6A4E" },
  { id: "lavender-night", name: "Night cream – Lavender Cloud", size: "50ml", text: "A soft whipped cream for bedtime, with oat lipids and a drift of lavender.", price: 12.4, img: "p-balm", bg: "#E8E6EA" },
];

export type Series = { id: string; name: string; text: string; img: string; color: string };
export const SERIES: Series[] = [
  { id: "oat", name: "Oat Milk", text: "Our first and gentlest line. Creamy oat milk to cleanse, soften and comfort every skin in the house.", img: "s-oat", color: "#FF8754" },
  { id: "chamomile", name: "Chamomile", text: "Calming chamomile and golden oat oil for evenings, bath time and skin that needs a quiet moment.", img: "s-chamomile", color: "#FFD26A" },
  { id: "rosehip", name: "Wild Rosehip", text: "Bright rosehip and berry seed oils that restore a healthy glow after sun, wind and chlorine.", img: "s-rosehip", color: "#CC3743" },
  { id: "meadow", name: "Meadow", text: "A fresh green blend of linden, mint and nettle that wakes the senses without drying the skin.", img: "s-meadow", color: "#D9DFC3" },
  { id: "lavender", name: "Lavender Cloud", text: "A soft, sleepy line of lavender and oat cream that turns bedtime into a small ritual.", img: "s-lavender", color: "#D4DDF3" },
];

export const INGREDIENTS = [
  { name: "Colloidal Oat", img: "i-oat", text: "Finely milled oats that soothe itch, hold moisture and form a light protective veil." },
  { name: "Oat Kernel Oil", img: "i-oatoil", text: "Rich in lipids and ceramide precursors that help a dry skin barrier feel whole again." },
  { name: "Chamomile", img: "i-chamomile", text: "A calming flower water that eases redness and has been used at bath time for centuries." },
  { name: "Feverfew", img: "i-feverfew", text: "A small daisy that cools and comforts reactive skin after a long, warm day." },
  { name: "Lavender", img: "i-lavender", text: "A gentle floral note that relaxes the mind and keeps the evening ritual unhurried." },
  { name: "Calendula", img: "i-calendula", text: "Marigold petals infused in oil to support healing of small scrapes and chapping." },
  { name: "Raw Honey", img: "i-honey", text: "A natural humectant that draws water into the skin and leaves it smooth and supple." },
  { name: "Beeswax", img: "i-beeswax", text: "Seals in moisture on hands and lips and keeps our balms firm without any petroleum." },
  { name: "Shea Butter", img: "i-shea", text: "Deeply nourishing, melts on contact and softens rough elbows, knees and heels." },
  { name: "Oat Bran", img: "i-bran", text: "Gently buffs and brightens, the soft scrub in our weekly family bath soak." },
];

export const POSTS = [
  { title: "The chamomile hour: a slower bedtime for busy families", text: "Bath time does not need to be long to feel special. We asked three parents how they turned the last half hour of the day into something everyone looks forward to, with a warm cup, a soft towel and one small ritual each.", time: "4 min read", img: "j-tea" },
  { title: "Why oat milk is the kindest thing for dry winter skin", time: "3 min read", img: "j-hands" },
  { title: "A summer afternoon in the lavender rows", time: "6 min read", img: "j-field" },
  { title: "Building a simple routine your teenager will actually use", time: "2 min read", img: "j-shelf" },
];

export const NEEDS = ["Hydration", "Cleansing", "Protection", "Comfort"];
export const PRODUCT_CATS = ["Family Sets", "Body Lotions", "Body Washes", "Hand Creams", "Balms", "Gift Boxes"];
export const FOOT_LINKS = [
  ["Our Story", "Gentle Care", "Key Ingredients", "Journal", "Find a Stockist", "Contact"],
  ["Shipping Options", "Payment Methods", "Returns", "Terms of Use", "Privacy Policy", "Cancel an Order"],
  ["My Cart", "My Orders", "My Addresses"],
];
