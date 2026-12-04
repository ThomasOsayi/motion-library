/* Relay Editions, Winter '26: "The Frost Fair Edition". All names, products and copy are sample content. */

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export type MockKind = "chart" | "table" | "phone" | "receipt" | "map" | "toggles" | "card" | "code" | "calendar" | "segment" | "email" | "list";

export type Card = { id: string; title: string; body: string; cta?: string; span?: 4 | 6 | 3 | 12; art?: string; pos?: string; mock: MockKind; prompt?: string };
export type Item = { id: string; title: string; body: string };

export type Chapter = {
  id: string;
  name: string;
  intro: string;
  art: string;
  pos?: string; // object-position desktop
  mpos?: string; // object-position phone
  cards?: Card[];
  list?: Item[];
};

export const EDITIONS = [
  { season: "Fall '26", theme: "Signal", current: false },
  { season: "Summer '26", theme: "Meridian", current: false },
  { season: "Winter '26", theme: "Frost Fair", current: true },
  { season: "Fall '25", theme: "Tidewater", current: false },
];

export const PROMPTS = [
  "Build an app that flags which products I should reorder this week.",
  "Make a shift planner for my two shop assistants.",
  "Create a tool that checks if an order can still be returned.",
  "Make a pop-up market app that prints discounted checkout links.",
  "Build an importer that turns a CSV of stockists into wholesale accounts.",
];

export const SKILLS = [
  "/editions", "/seo-polish", "/month-in-review", "/promo-kit", "/repeat-buyers", "/win-back", "/stock-check",
  "/lookbook", "/newsletter", "/channel-mix", "/hero-product", "/cart-leaks", "/bundle-ideas", "/discount-audit",
  "/smart-collections", "/social-week", "/return-reasons", "/welcome-series", "/gift-guide", "/new-markets",
];

export const BRIEFS = [
  { tag: "Brief", title: "Lift order value with a free shipping line", hue: "a" },
  { tag: "Brief", title: "Foot traffic is up. Bring it online", hue: "b" },
  { tag: "Brief", title: "January momentum: bundle, convert, scale", hue: "c" },
  { tag: "Brief", title: "Prepare for the thaw sale rush", hue: "d" },
  { tag: "Brief", title: "Unlock smarter growth with fewer markdowns", hue: "e" },
  { tag: "Brief", title: "Win back last winter's buyers", hue: "f" },
];

/* ---------- Chapter I, written out in full in Sections.tsx; these are its smaller pieces ---------- */
export const COPILOT_CARDS_A: Card[] = [
  { id: "copilot-reports", title: "Reports on request", body: "Ask Copilot for a custom report and it writes the query, draws the chart and saves it to your dashboard.", cta: "Read the guide", span: 6, art: "woodland", pos: "50% 40%", mock: "chart", prompt: "Show me my best customers from the last quarter" },
  { id: "copilot-audiences", title: "Audience builder", body: "Describe the shoppers you want to reach and Copilot assembles the segment, filters and all.", cta: "Read the guide", span: 6, art: "stream", pos: "50% 70%", mock: "segment", prompt: "Subscribers who have never placed an order" },
];
export const COPILOT_CARDS_B: Card[] = [
  { id: "copilot-photos", title: "Photo studio", body: "Swap backgrounds, remove clutter and widen the frame of any product shot with a sentence.", cta: "Read the guide", span: 6, art: "winter", pos: "50% 60%", mock: "card", prompt: "Set this jug on a frosted windowsill" },
  { id: "copilot-mobile-retouch", title: "Retouch on the go", body: "Polish product photos from the Relay mobile app before they go live.", cta: "Read the guide", span: 3, art: "stilllife", pos: "40% 50%", mock: "phone", prompt: "Brighten the pears" },
  { id: "copilot-email", title: "Email touch-ups", body: "Copilot rewrites, restyles and resizes blocks inside the Relay Mail editor.", cta: "Read the guide", span: 3, mock: "email" },
];
export const COPILOT_LIST: Item[] = [
  { id: "wide-view", title: "Wide view", body: "Copilot opens full screen when a task needs more room to work." },
  { id: "app-finder", title: "App finder", body: "Copilot can find, compare and install apps for you." },
  { id: "point-and-ask", title: "Point and ask", body: "Click any part of the admin and Copilot answers about exactly that." },
  { id: "long-memory", title: "Long memory", body: "Copilot remembers past chats and the way you like things done." },
  { id: "fast-accounts", title: "Fast accounts", body: "Copilot sets up wholesale accounts in a couple of messages." },
  { id: "cash-moves", title: "Cash moves", body: "Copilot checks your Relay Balance and moves money when you approve." },
  { id: "theme-blocks", title: "Blocks for any theme", body: "Copilot writes custom blocks for every theme in the Relay theme gallery." },
  { id: "tone-check", title: "Tone check", body: "Copilot keeps product copy in the voice you set once." },
];

/* ---------- Chapter III, Storefront ---------- */
export const STORE_CARDS: Card[] = [
  { id: "edit-in-editor", title: "Edit store details in the editor", body: "Change products, collections, markets and custom fields without leaving the theme editor.", cta: "Read the guide", span: 6, art: "storefront", pos: "50% 30%", mock: "table" },
  { id: "theme-on-phone", title: "Themes from your phone", body: "Generate, preview and publish a new theme from the Relay mobile app.", cta: "Read the guide", span: 3, art: "woodland", pos: "30% 50%", mock: "phone", prompt: "Make it feel like a winter market" },
  { id: "any-cms", title: "Sell on any site", body: "Add products, a cart and checkout to an existing blog with the Relay embed.", cta: "Read the guide", span: 3, mock: "code" },
];
export const STORE_LIST: Item[] = [
  { id: "theme-upgrades", title: "300 theme refinements", body: "New transitions, interactive sections and faster pages for the Lantern theme." },
  { id: "variants", title: "4096 variants per product", body: "Merchandise bigger catalogs with up to 4096 variants on one product." },
  { id: "hidden-products", title: "Hidden product status", body: "Keep a product out of search and collections while its direct link still works." },
  { id: "collection-tools", title: "Collection tools", body: "Duplicate collections and exclude items from smart collections with rules." },
  { id: "vip-discounts", title: "Discounts for chosen customers", body: "Run automatic discounts that apply only to the customers you pick." },
  { id: "was-prices", title: "Was-prices in catalogs", body: "Set comparison prices per catalog right in the admin." },
  { id: "bundle-options", title: "Combined bundle options", body: "Merge options such as size and colour inside Relay Bundles." },
  { id: "unit-prices", title: "Unit pricing everywhere", body: "Show prices by weight, volume or count in every market." },
  { id: "domain-ideas", title: "Domain ideas", body: "Get suggestions for short domain names that are still free." },
  { id: "theme-search", title: "Better theme search", body: "Find a theme with sharper filters and templates that need less setup." },
  { id: "one-tap", title: "One-tap sign in", body: "Returning Relay shoppers sign in to any store with a single tap." },
  { id: "social-sign-in", title: "Social sign in", body: "Let customers sign in with the accounts they already use." },
];

/* ---------- Chapters IV to XII: the same card and list pattern ---------- */
export const CHAPTERS: Chapter[] = [
  { id: "copilot", name: "Copilot", art: "copilot", pos: "50% 22%", mpos: "50% 20%", intro: "The assistant that knows your store as well as you do, and never clocks off." },
  { id: "agentic", name: "Agentic", art: "agentic", pos: "50% 45%", mpos: "62% 50%", intro: "Sell inside AI chats with tools that send your catalog to every assistant at once." },
  { id: "storefront", name: "Storefront", art: "storefront", pos: "50% 28%", mpos: "50% 30%", intro: "Try store changes on simulated shoppers before a single real customer sees them." },
  {
    id: "retail", name: "Retail", art: "retail", pos: "50% 40%", mpos: "40% 50%",
    intro: "Counter hardware that stays connected, even when the market gets busy.",
    cards: [
      { id: "relay-dock", title: "Relay Dock", body: "One wired dock for readers, printers and scanners. No pairing, no dropouts.", cta: "Shop hardware", span: 6, art: "retail", pos: "50% 75%", mock: "toggles" },
      { id: "pos-subscriptions", title: "Subscriptions at the till", body: "Sign customers up for a subscription in person with Relay Subscriptions.", cta: "Read the guide", span: 6, art: "winter", pos: "60% 40%", mock: "receipt" },
    ],
    list: [
      { id: "quick-count", title: "Quick stock count", body: "Scan shelves from the POS and stock updates on every channel." },
      { id: "one-editor", title: "One editor for the till", body: "Customise the display, grid, receipts and lock screen in one place." },
      { id: "local-courier", title: "Same-day courier", body: "Book a local courier for in-store orders straight from the POS." },
    ],
  },
  {
    id: "marketing", name: "Marketing", art: "marketing", pos: "50% 35%", mpos: "50% 40%",
    intro: "Reach buyers wherever they browse, from chat assistants to text messages.",
    cards: [
      { id: "relay-network", title: "Relay Network ads", body: "Show your products across partner stores and only pay for orders that land.", cta: "Read the guide", span: 6, art: "marketing", pos: "50% 80%", mock: "chart" },
      { id: "relay-texts", title: "Texts in Relay Mail", body: "Send SMS campaigns from the same place you write your emails.", cta: "Get the app", span: 6, art: "stream", pos: "50% 30%", mock: "phone", prompt: "Thaw sale starts at noon" },
    ],
    list: [
      { id: "form-translate", title: "Forms that translate", body: "Signup forms switch language to match the shopper." },
      { id: "segment-templates", title: "Segment template search", body: "Find a ready-made audience by typing what you need." },
      { id: "utm-builder", title: "Link builder", body: "Make tagged campaign links without a spreadsheet." },
    ],
  },
  {
    id: "checkout", name: "Checkout", art: "checkout", pos: "50% 50%", mpos: "40% 50%",
    intro: "Faster payment for returning buyers, tuned market by market.",
    cards: [
      { id: "named-pay-button", title: "A pay button that knows you", body: "Returning buyers see their saved card right on the button.", cta: "Read the guide", span: 6, art: "checkout", pos: "30% 50%", mock: "card" },
      { id: "per-market-checkout", title: "Checkout per market", body: "Give each market its own fields, copy and branding.", cta: "Read the guide", span: 6, mock: "toggles" },
    ],
  },
  {
    id: "operations", name: "Operations", art: "operations", pos: "50% 45%", mpos: "55% 50%",
    intro: "Inventory, staff and numbers that stay in step without a weekly scramble.",
    cards: [
      { id: "flex-transfers", title: "Flexible transfers", body: "Move stock between locations in partial batches.", cta: "Read the guide", span: 4, art: "operations", pos: "50% 60%", mock: "list" },
      { id: "quick-sale", title: "Quick sale on mobile", body: "Ring up an order from your phone in three taps.", cta: "Read the guide", span: 4, mock: "phone", prompt: "Wool mittens x2" },
      { id: "wrist-metrics", title: "Numbers on your wrist", body: "New watch widgets for sales, orders and visitors.", cta: "Read the guide", span: 4, art: "woodland", pos: "70% 50%", mock: "chart" },
    ],
  },
  {
    id: "relay-app", name: "Relay app", art: "app", pos: "50% 35%", mpos: "50% 40%",
    intro: "Your store, inside the app millions of shoppers already open every day.",
    cards: [
      { id: "living-storefronts", title: "Living storefronts", body: "Your store page in the app updates with every new drop.", cta: "Read the guide", span: 4, art: "app", pos: "50% 70%", mock: "phone", prompt: "New in: felted slippers" },
      { id: "deals-feed", title: "Deals feed", body: "Offers land in a feed tuned to each shopper.", cta: "Read the guide", span: 4, mock: "list" },
      { id: "shoppable-film", title: "Shoppable film", body: "Tag products in short videos that buyers can shop.", cta: "Read the guide", span: 4, art: "winter", pos: "30% 60%", mock: "card" },
    ],
  },
  {
    id: "wholesale", name: "Wholesale", art: "wholesale", pos: "50% 55%", mpos: "50% 50%",
    intro: "Sell to stockists with the same tools you use for everyone else.",
    cards: [
      { id: "stockist-network", title: "Stockist network, worldwide", body: "List your range for retailers in every Relay market.", cta: "Read the guide", span: 6, art: "wholesale", pos: "50% 40%", mock: "map" },
      { id: "bank-payments", title: "Bank payments for trade", body: "Let trade buyers pay invoices by bank transfer.", cta: "Read the guide", span: 6, mock: "receipt" },
    ],
    list: [
      { id: "find-retailers", title: "Find retailers", body: "Suppliers can now discover shops that fit their range." },
      { id: "split-requests", title: "Payment per shipment", body: "Request payment each time part of an order ships." },
    ],
  },
  {
    id: "finance", name: "Finance", art: "finance", pos: "50% 50%", mpos: "50% 50%",
    intro: "Steadier cash flow, with funding that tops itself up as you sell.",
    cards: [
      { id: "rolling-funding", title: "Rolling funding", body: "A funding line that refills as you repay with sales.", cta: "Read the guide", span: 6, art: "finance", pos: "50% 30%", mock: "chart" },
      { id: "auto-transfers", title: "Automatic transfers", body: "Set rules that sweep money between accounts.", cta: "Read the guide", span: 3, mock: "toggles" },
      { id: "staff-cards", title: "Staff card limits", body: "Spend controls for every team card.", cta: "Read the guide", span: 3, art: "stilllife", pos: "60% 50%", mock: "card" },
    ],
  },
  {
    id: "shipping", name: "Shipping", art: "shipping", pos: "50% 60%", mpos: "50% 50%",
    intro: "Labels, boxes and returns handled before the kettle boils.",
    cards: [
      { id: "return-labels", title: "Prepaid return labels", body: "Send return labels from more carriers in one click.", cta: "Read the guide", span: 6, art: "shipping", pos: "50% 70%", mock: "receipt" },
      { id: "box-per-variant", title: "A box for every variant", body: "Set the default package per variant so rates are right first time.", cta: "Read the guide", span: 6, mock: "table" },
    ],
  },
  {
    id: "developer", name: "Developer", art: "developer", pos: "50% 30%", mpos: "50% 30%",
    intro: "Build commerce agents, embed checkout anywhere and ship it from one dashboard.",
    cards: [
      { id: "agent-console", title: "Agents from the console", body: "Spin up a commerce agent with catalog access in the developer console.", cta: "Read the docs", span: 6, art: "developer", pos: "50% 60%", mock: "code" },
      { id: "open-catalog", title: "Open catalog", body: "Query every product in the Relay catalog from your own app.", cta: "Read the docs", span: 6, mock: "table" },
    ],
    list: [
      { id: "web-checkout-kit", title: "Checkout kit for web", body: "Drop a full checkout into any web page." },
      { id: "copilot-for-devs", title: "Copilot for developers", body: "Ask Copilot to scaffold apps and explain API errors." },
      { id: "faster-cli", title: "A faster CLI", body: "Theme and app commands now run up to twice as fast." },
    ],
  },
];

export const ART_CREDITS = [
  ["hero.jpg", "Aert van der Neer, Sports on a Frozen River, ca. 1660", "437192"],
  ["copilot.jpg", "Rembrandt, Portrait of a Man (\"The Auctioneer\"), ca. 1658 to 1662", "437406"],
  ["agentic.jpg", "Pieter de Hooch, Paying the Hostess, ca. 1670", "436677"],
  ["storefront.jpg", "Johannes Vermeer, Young Woman with a Water Pitcher, ca. 1662", "437881"],
  ["retail.jpg", "Pieter de Hooch, A Couple Playing Cards, with a Serving Woman, ca. 1665 to 1675", "459085"],
  ["marketing.jpg", "Jan Steen, Merry Company on a Terrace, ca. 1670", "437749"],
  ["checkout.jpg", "Willem Claesz Heda, Still Life with Oysters, a Silver Tazza, and Glassware, 1635", "438376"],
  ["operations.jpg", "Aert van der Neer, The Farrier, 1650s", "437190"],
  ["app.jpg", "Pieter de Hooch, The Visit, ca. 1657", "436678"],
  ["wholesale.jpg", "Pieter Bruegel the Elder, The Harvesters, 1565", "435809"],
  ["finance.jpg", "Willem Kalf, Still Life with Fruit, Glassware, and a Wanli Bowl, 1659", "436805"],
  ["shipping.jpg", "Meyndert Hobbema, Entrance to a Village, ca. 1665", "436652"],
  ["developer.jpg", "Eglon van der Neer, The Reader", "437193"],
  ["stream.jpg", "Jacob van Ruisdael, The Forest Stream, ca. 1660", "437546"],
  ["woodland.jpg", "Meyndert Hobbema, Woodland Road, ca. 1670", "436653"],
  ["winter.jpg", "Barend Cornelis Koekkoek, Winter Landscape, Holland, 1833", "436826"],
  ["stilllife.jpg", "Georg Flegel, Still Life, ca. 1625 to 1630", "436305"],
];
