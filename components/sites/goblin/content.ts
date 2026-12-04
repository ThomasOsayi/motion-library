// Every bag is drawn in code: two colours, a fruit motif and a sour score. No photos needed.
export type Flavor = { name: string; notes: string; a: string; b: string; fruit: "berry" | "citrus" | "apple" | "melon" | "cherry" | "grape"; sour: number; lore: string; limited?: boolean; isNew?: boolean };

export const FLAVORS: Flavor[] = [
  { name: "Bramble Berry", notes: "Blackberry · Cherry · Vanilla", a: "#5b2a86", b: "#e2477a", fruit: "berry", sour: 51, lore: "Old Moss swears the bramble patch moves at night. The berries taste better for it.", isNew: true },
  { name: "Swamp Apple", notes: "Green apple · Lime", a: "#1f7a3a", b: "#b6e84a", fruit: "apple", sour: 62, lore: "Picked from the one tree in the bog that nobody planted.", limited: true, isNew: true },
  { name: "Mango Fizz", notes: "Mango · Lime", a: "#e0761b", b: "#ffd23f", fruit: "citrus", sour: 44, lore: "Fizzes twice: once in the bag, once on your tongue.", limited: true, isNew: true },
  { name: "Frost Lemon", notes: "Lemon · Mint", a: "#2b6fd6", b: "#bfe9ff", fruit: "citrus", sour: 71, lore: "Brewed in the coldest cave, under a lemon moon.", limited: true, isNew: true },
  { name: "Cherry Bomb", notes: "Cherry · Raspberry", a: "#a3121f", b: "#ff7a59", fruit: "cherry", sour: 66, lore: "Handle with care. Or don't. They are gummies.", limited: true },
  { name: "Grape Gloom", notes: "Grape · Blueberry", a: "#311b6b", b: "#8b5cf6", fruit: "grape", sour: 38, lore: "Gloomy on the outside, cheerful in the middle.", limited: true },
  { name: "Melon Moon", notes: "Watermelon · Kiwi", a: "#0f766e", b: "#fb7185", fruit: "melon", sour: 29, lore: "Only harvested under a full moon. Probably.", limited: true },
  { name: "Tangerine Toad", notes: "Tangerine · Peach", a: "#c2410c", b: "#fdba74", fruit: "citrus", sour: 57, lore: "The toad guards the orchard and asks for one gummy as a toll.", limited: true },
];

export const REVIEWS = [
  { q: "They all tasted like real fruit with a proper sour kick, and the sour meters are spot on.", by: "Sample reviewer" },
  { q: "My kid asks every week when the next goblin bag lands. The little stories on the back are a hit.", by: "Sample reviewer" },
  { q: "Quick delivery and fun gifts. I keep a bag in my desk for emergencies.", by: "Sample reviewer" },
];

export const FAQ = [
  ["Are these made with real fruit?", "Yes, this fictional brand uses fruit purées for flavour and colour in its sample copy."],
  ["Does this candy contain gluten?", "The gummies in this design study are written as gluten free. A real shop would list its allergens here."],
  ["When is shipping free?", "Ten bags or more ship free. Mix any flavours you like."],
  ["Do I need a subscription?", "No. Buy single bags, a box or a monthly delivery."],
  ["What dyes do you use?", "Colours from fruit and vegetable juices in the sample copy."],
  ["How does the Goblin Box work?", "Pick ten flavours or let us pick a mix. It ships once a month."],
];
