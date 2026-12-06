// Mara Ellingsen: a fictional beauty and fashion photographer from Oslo.
// All copy is original sample text; every photo is from Unsplash.
export const U = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const NAME = "Mara Ellingsen";
export const HEADER_LINES = [
  { link: "Mara Ellingsen", rest: " is a beauty & fashion" },
  { rest: "photographer from Oslo, Norway." },
];
export const NOTE = "Design replica after ottografie.nl for the Motion Library. Fictional brand, sample content.";
export const ABOUT_IMG = "1524504388940-b1c1722653e1";
export const ABOUT_TEXT =
  "Mara Ellingsen shoots skin, colour and character for beauty houses and fashion titles from her studio by the Oslo fjord. This is a sample bio written for a design replica; the projects below are invented and labelled as samples.";

export type Case = { title: string; img: string; year: string };
export type Category = { title: string; layout: "one" | "two" | "three" | "four"; cases: Case[] };

// Each category has its own scatter layout (is-one .. is-four) and its own set of photos.
export const CATEGORIES: Category[] = [
  {
    title: "Beauty",
    layout: "four",
    cases: [
      { title: "Red Velvet Hour", img: "1616683693504-3ea7e9ad6fec", year: "2025" },
      { title: "Gold Leaf Study", img: "1634727393469-46b4a27f0835", year: "2025" },
      { title: "Bare Gloss", img: "1616358278773-e5e4154a336f", year: "2024" },
      { title: "Emerald Lips", img: "1676484461169-f98e9cd9681f", year: "2024" },
      { title: "Silver Lines", img: "1634727393143-f8766cab4233", year: "2025" },
      { title: "Flame Season", img: "1767571849579-2d8df4b3ccc0", year: "2024" },
      { title: "Lily Skin", img: "1681765610494-debb299fdd63", year: "2023" },
      { title: "Pearl Freckles", img: "1706875765164-df4819e90ccc", year: "2025" },
      { title: "Coral Light", img: "1613552465135-e5bdaada10bc", year: "2023" },
    ],
  },
  {
    title: "Campaigns",
    layout: "one",
    cases: [
      { title: "North Coat", img: "1529139574466-a303027c1d8b", year: "2025" },
      { title: "Yellow Drift", img: "1562151270-c7d22ceb586a", year: "2024" },
      { title: "City Bloom", img: "1562572159-4efc207f5aff", year: "2025" },
      { title: "Studio Teal", img: "1509631179647-0177331693ae", year: "2024" },
      { title: "Scarlet Bag", img: "1787009357835-426adbefab1b", year: "2025" },
      { title: "Winter Puffer", img: "1629374029669-aab2f060553b", year: "2023" },
      { title: "Dune Ink", img: "1595882669314-919b3d51f2c7", year: "2024" },
      { title: "Concrete Suit", img: "1764264829693-7418f9bd02a0", year: "2025" },
    ],
  },
  {
    title: "Editorial",
    layout: "two",
    cases: [
      { title: "Lilac Gown", img: "1760893107461-baee57948240", year: "2025" },
      { title: "Wind Study", img: "1574015974293-817f0ebebb74", year: "2024" },
      { title: "White Crown", img: "1601597565151-70c4020dc0e1", year: "2025" },
      { title: "Night Sequin", img: "1551113006-731674fbb3ff", year: "2023" },
      { title: "Tulle Cloud", img: "1779406970957-71df0abe57f8", year: "2025" },
      { title: "Monochrome", img: "1659522761084-79196b64abe4", year: "2024" },
      { title: "Spotlight", img: "1610765431323-d88c88a2b2c8", year: "2024" },
    ],
  },
  {
    title: "Portraits",
    layout: "three",
    cases: [
      { title: "Bare Shoulder", img: "1524502397800-2eeaad7c3fe5", year: "2025" },
      { title: "Coastal Girl", img: "1783916812204-1e975731de9d", year: "2024" },
      { title: "Indigo Hour", img: "1779406391538-e74b208168fa", year: "2025" },
      { title: "Quiet Freckles", img: "1554151228-14d9def656e4", year: "2024" },
      { title: "Golden Dusk", img: "1778517436057-4ed5f9fe95bd", year: "2025" },
      { title: "Night Gaze", img: "1557296387-5358ad7997bb", year: "2023" },
      { title: "Soft Fur", img: "1611166819965-87dc032ed901", year: "2024" },
      { title: "Pink Room", img: "1531746020798-e6953c6e8e04", year: "2025" },
      { title: "Blue Study", img: "1534528741775-53994a69daeb", year: "2024" },
      { title: "Copper Wall", img: "1526510747491-58f928ec870f", year: "2023" },
    ],
  },
];

// Loader: the order the category names sit in across the middle, and its full-bleed photos.
export const LOADER_LABELS = ["Campaigns", "Editorial", "Portraits", "Beauty"];
export const LOADER_IMGS = ["1597143720220-5ea9b8022bc2", "1606047501623-c254efe43bb5", "1571513722275-4b41940f54b8"];
