// Dulcie: a fictional independent bakery. Every product, price, address and quote below is a sample.

export const U = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=74`;

export const NAV = ["Cookies", "Cakes", "About", "Wholesale", "Contact"];
export const LANG = "Français";

export const HERO = { lines: ["A sweet", "soft spot"], img: "1495147466023-ac5c588e2e94", badge: "Grab one" };

export const INTRO = {
  title: "Made from scratch and meant to be shared.",
  text:
    "Find us on a quiet corner of the old mill district. Pull up a chair for a slow coffee, bring the laptop, or take a box of something sweet for the road. Cookies and layer cakes can be ordered online for pickup, so every occasion is covered.",
};

export type Product = {
  id: string;
  name: string;
  img: string;
  alt: string;
  img2: string;
  format: string;
  weight: string;
  price: number;
  notes: string[];
};

const box = "Sample box of 6";
export const COOKIES: Product[] = [
  { id: "confetti", name: "Confetti Cookie", img: "1621236378699-8597faf6a176", alt: "Sugar cookie with rainbow sprinkles on a white plate", img2: "1597733153203-a54d0fbc47de", format: box, weight: "4oz", price: 29, notes: ["Sprinkles", "Vanilla bean"] },
  { id: "campfire", name: "Campfire Cookie", img: "1625876981820-be17a6807189", alt: "Stack of chocolate chip cookies", img2: "1548365328-8c6db3220e4c", format: box, weight: "4oz", price: 29, notes: ["Toasted marshmallow", "Milk chocolate", "Graham"] },
  { id: "two-choc", name: "Two Chocolate Chunk Cookie", img: "1499636136210-6f4ee915583e", alt: "Chocolate chunk cookies on parchment", img2: "1558961363-fa8fdf82db35", format: box, weight: "4oz", price: 29, notes: ["White chocolate", "Dark chocolate", "Chunks"] },
  { id: "classic", name: "Brown Butter Chip Cookie", img: "1597733153203-a54d0fbc47de", alt: "A single chocolate chip cookie with crumbs", img2: "1625876981820-be17a6807189", format: box, weight: "4oz", price: 29, notes: ["Brown butter", "Sea salt"] },
  { id: "midnight", name: "Midnight Cocoa Cookie", img: "1558961363-fa8fdf82db35", alt: "Basket of dark chocolate cookies", img2: "1606313564200-e75d5e30476c", format: box, weight: "4oz", price: 29, notes: ["Cocoa", "Dark chocolate"] },
  { id: "dunk", name: "Milk and Cookies Stack", img: "1548365328-8c6db3220e4c", alt: "Stacked cookies beside a glass of milk", img2: "1499636136210-6f4ee915583e", format: box, weight: "4oz", price: 29, notes: ["Malted milk", "Chips"] },
  { id: "caramel", name: "Salted Caramel Drip Cookie", img: "1618923850107-d1a234d7a73a", alt: "Caramel poured over a stack of cookies", img2: "1597733153203-a54d0fbc47de", format: box, weight: "4oz", price: 31, notes: ["Caramel", "Flaky salt"] },
  { id: "sandwich", name: "Cookies and Cream Sandwich", img: "1557925923-cd4648e211a0", alt: "Chocolate cookie sandwich filled with cream", img2: "1558961363-fa8fdf82db35", format: box, weight: "5oz", price: 33, notes: ["Cream filling", "Cocoa crumb"] },
  { id: "brownie", name: "Fudge Brownie Cookie", img: "1590841609987-4ac211afdde1", alt: "Stack of fudgy brownies", img2: "1606313564200-e75d5e30476c", format: box, weight: "4oz", price: 29, notes: ["Fudge", "Cocoa nibs"] },
];

const cake = "Sample 6 inch";
export const CAKES: Product[] = [
  { id: "funfair", name: "Funfair Layer Cake", img: "1464349095431-e9a21285b5f3", alt: "Rainbow layer cake covered in sprinkles", img2: "1621303837174-89787a7d4729", format: cake, weight: "Serves 8", price: 68, notes: ["Sprinkles", "Vanilla"] },
  { id: "berry", name: "Summer Berry Cake", img: "1535141192574-5d4897c12636", alt: "White cake topped with fresh berries", img2: "1611293388250-580b08c4a145", format: cake, weight: "Serves 8", price: 72, notes: ["Strawberry", "Cream"] },
  { id: "fudge", name: "Double Fudge Cake", img: "1578985545062-69928b1d9587", alt: "Chocolate cake with ganache drip", img2: "1606890737304-57a1ca8a5b62", format: cake, weight: "Serves 8", price: 70, notes: ["Ganache", "Cocoa"] },
  { id: "cherry", name: "Black Cherry Stack", img: "1606890737304-57a1ca8a5b62", alt: "Layered chocolate cake with cherries", img2: "1578985545062-69928b1d9587", format: cake, weight: "Serves 10", price: 76, notes: ["Cherry", "Whipped cream"] },
  { id: "pink", name: "Pink Party Drip Cake", img: "1621303837174-89787a7d4729", alt: "Pink drip cake with an ice cream cone on top", img2: "1464349095431-e9a21285b5f3", format: cake, weight: "Serves 10", price: 78, notes: ["Strawberry", "Sprinkles"] },
  { id: "bramble", name: "Bramble Vanilla Cake", img: "1559620192-032c4bc4674e", alt: "Vanilla cake with blackberries on a green stand", img2: "1535141192574-5d4897c12636", format: cake, weight: "Serves 8", price: 72, notes: ["Blackberry", "Vanilla"] },
];

export const FAVS = [COOKIES[0], COOKIES[1], COOKIES[2]];
export const FAV_WORD = "Favourites";

export const ARCH_TITLE = ["Save room for", "something sweet"];
export const ARCHES = [
  "1442512595331-e89e73853f31",
  "1571115177098-24ec42ed204d",
  "1509042239860-f550ce710b93",
  "1556910103-1c02745aae4d",
  "1517433670267-08bbd4be890f",
  "1557925923-cd4648e211a0",
  "1495474472287-4d71bcdd2085",
  "1568254183919-78a4f43a2877",
  "1486427944299-d1955d23e34d",
  "1554118811-1e0d58224f24",
  "1519869325930-281384150729",
  "1483695028939-5bb13f8648b0",
];

// press-style notes: invented outlets, clearly marked as samples
export const PRESS = [
  { q: "The kind of sweets that send you straight back to being seven. Nothing fussy, everything done properly, and the layer cakes on the counter are hard to walk past.", by: "The Larkfield Ledger" },
  { q: "A sunny little cafe on the edge of the mill district, best known for tall layer cakes and some of the most generous cookies in town. Go early on a Saturday, the confetti cookies are usually gone by noon.", by: "Crumb Weekly" },
  { q: "If home is where the cookie jar is, we have more or less moved in. These are what cookies are supposed to taste like: crisp at the edge, soft in the middle and never too sweet.", by: "Saturday Table" },
  { q: "Why go: it feels like stepping into a calm, bright kitchen. The room is lovely and the bakes live up to it, from the brown butter chip to the funfair cake.", by: "Bites & Bylines" },
  { q: "A tender crumb that melts quickly, warm spice that never shouts, and an icing with a whisper of burnt sugar. A slice worth crossing the city for.", by: "The Morning Spoon" },
];

export const CTA = {
  arc: "Make it a cake day",
  img: "1559620192-032c4bc4674e",
  button: "Order",
  text: [
    "Ordering a cake from Dulcie is simple and personal. Stop by the counter on your way to work, give us a call during opening hours, or place your order online in a few taps.",
    "Pick a flavour from the seasonal list, then choose the day and time you want to collect it. Every cake is baked to order, so we ask for at least 48 hours notice. Tell us about allergies or a message for the top when you order, and we will take care of the rest. All that is left is candles and good company.",
  ],
};

export const NEWS = { title: ["Join the", "bake list"], text: "Get first word on seasonal flavours, pop ups and new cookie drops." };

export const FOOT = {
  name: "Dulcie Bakery",
  address: ["Sample address: 214 Mill Lane", "Larkfield, LK2 4DB"],
  email: "hello@dulcie.example",
  phone: "(555) 014-2290",
  menus: [["Cookies", "Cakes"], ["About", "Contact", "Wholesale"]],
  news: "Join the bake list",
  big: "Dulcie",
  copy: "Copyright 2026 | Dulcie Bakery",
  note: "Design replica of bernicebakery.com for the Motion Library. Dulcie is fictional; products, prices and photos are samples.",
};

export const MENU_IMGS = ["1535141192574-5d4897c12636", "1627834377411-8da5f4f09de8", "1464349095431-e9a21285b5f3"];
