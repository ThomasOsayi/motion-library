/* Relay Editions, Winter '26: "The Maiolica Edition". Relay is fictional; every product, number and line of copy is sample content. */

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export const EDITIONS = [
  { season: "Fall '26", theme: "Momentum" },
  { season: "Spring '26", theme: "Everyday" },
  { season: "Winter '26", theme: "Maiolica", current: true },
  { season: "Summer '25", theme: "Tidelines" },
];

/** A dashboard widget id; see Dash.tsx */
export type DashKind =
  | "brief" | "builder" | "flow" | "composer" | "theme" | "photo" | "phoneEdit" | "email" | "skills" | "todo" | "voice"
  | "agentCards" | "knowledge" | "rollouts" | "rehearsal" | "editor" | "phoneTheme" | "plugin" | "atelier"
  | "hub" | "scanner" | "subs" | "network" | "sms" | "payButton" | "transfers" | "watch" | "feed" | "deals" | "exchange"
  | "card" | "rules" | "label" | "code" | "terminal" | "chart";

export type Feature = {
  id: string;
  label: string;
  body: string;
  cta?: string;
  dash: DashKind;
  layout?: "wide" | "half" | "third" | "dark";
  bg?: string; // painted backdrop for composer cards
  prompt?: string;
};
export type Group = { id: string; title: string; features: Feature[] };
export type Item = { title: string; body: string };
export type Chapter = {
  id: string;
  name: string;
  tagline: string;
  groups: Group[];
  list?: Item[];
  /** a dark interlude band after the groups */
  dark?: { title: string; body: string; cta: string; dash: DashKind };
};

export const PROMPTS = [
  "Create an app that tells me which products to reorder this week.",
  "Create a shift planner for my two shop assistants.",
  "Create an app that checks whether an order can still be returned.",
  "Create a market-day app that prints discounted checkout links.",
  "Create an importer that turns a CSV of stockists into wholesale accounts.",
];

export const SKILLS = [
  { k: "/editions", d: "Walk me through the updates from this Edition that matter for my shop." },
  { k: "/seo-polish", d: "Take my best seller and tune it for search." },
  { k: "/month-in-review", d: "Summarise how my shop did over the last 30 days." },
  { k: "/promo-kit", d: "Plan a complete promotion from discount to email." },
  { k: "/repeat-check", d: "Show me how often customers come back and why." },
  { k: "/win-back", d: "Build a segment of customers who have gone quiet." },
  { k: "/stock-check", d: "Flag the products that need attention in my inventory." },
  { k: "/lookbook", d: "Make a lifestyle image of my top products for social." },
  { k: "/newsletter", d: "Draft an email campaign that earns its open." },
  { k: "/channel-mix", d: "Compare my ad channels and move budget where it works." },
  { k: "/hero-product", d: "Give me a full picture of my top product and one bold idea." },
  { k: "/cart-leaks", d: "Find out where shoppers leave checkout." },
  { k: "/bundle-ideas", d: "Suggest products that sell better together." },
  { k: "/discount-audit", d: "Tell me which discount codes actually pay for themselves." },
  { k: "/smart-collections", d: "Sort my catalog into collections that help people browse." },
  { k: "/social-week", d: "Write a week of posts for my best seller." },
  { k: "/return-reasons", d: "Find the patterns behind my returns." },
  { k: "/welcome-series", d: "Set up a welcome sequence for first-time buyers." },
  { k: "/gift-guide", d: "Build a gift guide with its own landing page." },
  { k: "/new-markets", d: "Tell me whether to sell abroad and help me set it up." },
];

const doc = "Read the guide";

export const CHAPTERS: Chapter[] = [
  {
    id: "squire", name: "Squire",
    tagline: "The AI-powered Relay expert who cares about your shop as much as you do.",
    groups: [
      { id: "squire-insights", title: "Insights, delivered at dawn", features: [
        { id: "morning-brief", label: "Morning briefs", body: "Squire Dispatch writes a short brief each day with ideas and next steps drawn from market trends and your own numbers.", cta: doc, dash: "brief", layout: "wide" },
      ] },
      { id: "squire-handoff", title: "Busywork, handed off", features: [
        { id: "app-builder", label: "Apps on request", body: "Ask Squire for a small app built around the way your shop works.", cta: doc, dash: "builder", layout: "wide" },
        { id: "flows", label: "Workflow building", body: "Describe the routine you want automated and Squire builds it in Relay Flow.", cta: "Get the app", dash: "flow", layout: "wide" },
        { id: "reports", label: "Reports on request", body: "Squire writes the query and draws the chart in the RelayQL editor.", cta: doc, dash: "composer", layout: "half", bg: "/relay/card-leaves.jpg", prompt: "Show me my highest value products from the last three months" },
        { id: "segments", label: "Audience builder", body: "Squire builds a customer segment from a sentence, or tidies one you started.", cta: doc, dash: "composer", layout: "half", bg: "/relay/card-moss.jpg", prompt: "Subscribers who have never placed an order" },
      ] },
      { id: "squire-design", title: "Designs, polished", features: [
        { id: "theme-edits", label: "Theme edits", body: "Tell Squire the change you want and watch your theme update in place.", cta: doc, dash: "theme", layout: "wide" },
        { id: "photo-studio", label: "Photo studio", body: "Swap backgrounds, remove clutter and widen the frame of any product shot.", cta: doc, dash: "photo", layout: "third", prompt: "Put this jacket on a model by a fountain" },
        { id: "photo-mobile", label: "Retouch on the go", body: "Polish product shots from the Relay mobile app.", cta: doc, dash: "phoneEdit", layout: "third", prompt: "Show the deck in someone's hand" },
        { id: "email-edits", label: "Email touch-ups", body: "Squire restyles and rewrites blocks inside Relay Mail.", cta: doc, dash: "email", layout: "third", prompt: "Give the email a dark background and bold type" },
      ] },
      { id: "squire-chores", title: "Chores, shortened", features: [
        { id: "skills", label: "Saved skills", body: "Turn your favourite prompts into reusable skills, share them with other shop owners and borrow theirs.", cta: doc, dash: "skills", layout: "wide" },
        { id: "multi-step", label: "Multi-step tasks", body: "Squire can plan, keep a to-do list and work through several actions in a row.", cta: doc, dash: "todo", layout: "half" },
        { id: "voice", label: "Voice on mobile", body: "Talk to Squire on the move, right in the Relay mobile app.", cta: doc, dash: "voice", layout: "half" },
      ] },
    ],
    list: [
      { title: "Wide view", body: "Squire opens full screen when a task needs room." },
      { title: "App finder", body: "Squire can find, compare and install apps for you." },
      { title: "Point and ask", body: "Click any part of the admin and Squire answers about exactly that." },
      { title: "Long memory", body: "Squire remembers past chats and how you like things done." },
      { title: "Fast accounts", body: "Squire sets up wholesale accounts in a couple of messages." },
      { title: "Cash moves", body: "Squire checks your Relay Purse and moves money when you approve." },
      { title: "Blocks for any theme", body: "Squire writes custom blocks for every theme in the Relay theme gallery." },
    ],
  },
  {
    id: "agentic", name: "Agentic",
    tagline: "Sell inside AI chats with tools that send your catalog to every assistant at once.",
    groups: [
      { id: "agentic-storefronts", title: "Every chat, a shop window", features: [
        { id: "agent-storefronts", label: "Relay Agent Storefronts", body: "Set how your brand appears to the millions of people who now shop inside AI chats, with more assistants joining soon.", cta: doc, dash: "agentCards", layout: "dark" },
        { id: "knowledge", label: "A knowledge base for agents", body: "Answer the questions shoppers ask assistants once, and every agent uses the same answer.", cta: doc, dash: "knowledge", layout: "wide" },
      ] },
    ],
  },
  {
    id: "online", name: "Online",
    tagline: "Check store changes with A/B rollouts and an AI tool that rehearses real shopping.",
    groups: [
      { id: "online-launch", title: "Launches, rehearsed", features: [
        { id: "rollouts", label: "Time your launches with Rollouts", body: "Schedule theme changes and run A/B tests from the admin.", cta: doc, dash: "rollouts", layout: "wide" },
        { id: "rehearsal", label: "Relay Rehearsal app", body: "Simulated shoppers built from billions of real visits try your store first and tell you what to fix before launch.", cta: "Get the app", dash: "rehearsal", layout: "wide" },
      ] },
      { id: "online-build", title: "Stores, built faster", features: [
        { id: "editor", label: "Store details in the theme editor", body: "Change products, collections, markets and custom fields without leaving the editor.", cta: doc, dash: "editor", layout: "half" },
        { id: "phone-theme", label: "Themes from your phone", body: "Generate, preview and publish a theme from the Relay mobile app.", cta: doc, dash: "phoneTheme", layout: "third" },
        { id: "plugin", label: "Sell on any blog", body: "Add products, a cart and checkout to an existing site with the Relay plugin.", cta: doc, dash: "plugin", layout: "third" },
      ] },
    ],
    list: [
      { title: "300 theme refinements", body: "New transitions, interactive sections and faster pages for the Lantern theme." },
      { title: "4096 variants per product", body: "Merchandise bigger catalogs with up to 4096 variants on one product." },
      { title: "Hidden product status", body: "Keep a product out of search and collections while its direct link still works." },
      { title: "Collection tools", body: "Duplicate collections and leave items out of smart collections with rules." },
      { title: "Discounts for chosen customers", body: "Run automatic discounts that apply only to the customers you pick." },
      { title: "Was-prices in catalogs", body: "Set comparison prices per catalog right in the admin." },
      { title: "Combined bundle options", body: "Merge options such as size and colour inside Relay Bundles." },
      { title: "Unit pricing everywhere", body: "Show prices by weight, volume or count in every market." },
      { title: "Domain ideas", body: "Get suggestions for short domain names that are still free." },
      { title: "One-tap sign in", body: "Returning Relay shoppers sign in to any store with a single tap." },
    ],
    dark: { title: "Introducing Atelier", body: "An app where shop owners can try the newest AI tools in one place.", cta: "Get the app", dash: "atelier" },
  },
  {
    id: "retail", name: "Retail",
    tagline: "New counter hardware built to stay connected through the busiest market day.",
    groups: [
      { id: "retail-hub", title: "Hardware, steadied", features: [
        { id: "hub", label: "Relay Hub", body: "One wired hub for card readers, printers and scanners, with the processing power of a small computer. No pairing, no dropouts.", cta: "Shop hardware", dash: "hub", layout: "dark" },
        { id: "scanner", label: "Scanners that just work", body: "Pick from newly supported barcode scanners or any standard USB scanner.", cta: "Visit the hardware store", dash: "scanner", layout: "half" },
        { id: "subs", label: "Subscriptions at the till", body: "Sign customers up for a subscription in person with Relay Subscriptions.", cta: doc, dash: "subs", layout: "half" },
      ] },
    ],
    list: [
      { title: "Quick stock count", body: "Scan shelves from the POS and stock updates on every channel." },
      { title: "One editor for the till", body: "Customise the display, grid, receipts and lock screen in one place." },
      { title: "Same-day courier", body: "Book a local courier for in-store orders straight from the POS." },
      { title: "Prices per location", body: "Set prices and publish products per shop and online." },
      { title: "QR code payments", body: "Let customers scan a code and pay on their own phone." },
      { title: "Refund choices", body: "Refund to the original card, a gift card or store credit on one screen." },
    ],
  },
  {
    id: "marketing", name: "Marketing",
    tagline: "Grow sales with a product network that trades shelf space between shops.",
    groups: [
      { id: "marketing-network", title: "Shelves, shared", features: [
        { id: "network", label: "Relay Product Network", body: "Fill gaps in your range by showing products from other Relay brands in your search, collections and emails, and earn on every sale.", cta: doc, dash: "network", layout: "wide" },
        { id: "sms", label: "Texts in Relay Mail", body: "Write, schedule and track SMS campaigns next to your emails.", cta: "Get the app", dash: "sms", layout: "half" },
        { id: "forms", label: "Forms that translate", body: "Signup forms switch to the shopper's language on their own.", cta: doc, dash: "chart", layout: "half" },
      ] },
    ],
    list: [
      { title: "One campaign, every audience", body: "Run a single campaign for new and returning customers." },
      { title: "More ad channels", body: "Get promoted on new channels and pay only when someone buys." },
      { title: "Segments by category", body: "Group customers by the categories they viewed or bought." },
      { title: "Dynamic product blocks", body: "Emails pull in your best sellers or a chosen collection on send." },
      { title: "Campaign calendar", body: "Plan emails and texts on one calendar." },
    ],
  },
  {
    id: "checkout", name: "Checkout",
    tagline: "Convert more shoppers with a checkout that remembers them and pays their way.",
    groups: [
      { id: "checkout-pay", title: "Payments, personal", features: [
        { id: "pay-button", label: "A pay button that knows you", body: "The last four digits of a saved card appear right on the Relay Pay button.", cta: doc, dash: "payButton", layout: "wide" },
      ] },
    ],
    list: [
      { title: "Pay later in more countries", body: "Offer Relay Pay instalments with terms up to 24 months." },
      { title: "Wallets inside Relay Pay", body: "Add a phone wallet as a payment method in Relay Pay." },
      { title: "Renewal reminders", body: "Subscribers hear from you before their card expires." },
      { title: "Switch with no downtime", body: "Move to Relay Payments without pausing checkout." },
      { title: "Faster onboarding", body: "Shorter forms, clearer steps and help from AI to fill them in." },
    ],
  },
  {
    id: "operations", name: "Operations",
    tagline: "Steadier everyday work with flexible stock moves and analytics that spot trends early.",
    groups: [
      { id: "operations-stock", title: "Stock, in motion", features: [
        { id: "transfers", label: "Flexible transfers", body: "Receive items from anywhere, edit shipments in transit and handle the messy cases.", cta: doc, dash: "transfers", layout: "wide" },
        { id: "watch", label: "Your shop on your wrist", body: "Key numbers and widgets on your watch, updated as orders land.", cta: doc, dash: "watch", layout: "half" },
        { id: "heatmap", label: "Heatmaps in analytics", body: "See sales by hour and weekday to find your busiest moments.", cta: doc, dash: "chart", layout: "half" },
      ] },
    ],
    list: [
      { title: "Dispute summaries", body: "AI drafts chargeback responses with tracking and your policies." },
      { title: "Passkey sign in", body: "Open your admin with a fingerprint, face or PIN." },
      { title: "Bot filtering", body: "Leave bot visits out of your conversion rate." },
      { title: "Full stock history", body: "Every inventory change, with no time limit." },
      { title: "Minute-level filters", body: "Watch a product drop down to the minute." },
      { title: "Bin locations", body: "Pick faster with a shelf location for every SKU." },
    ],
  },
  {
    id: "app", name: "Relay app",
    tagline: "Reach millions of ready-to-buy shoppers with storefronts that adapt to each of them.",
    groups: [
      { id: "app-store", title: "Storefronts, tailored", features: [
        { id: "feed", label: "Storefronts that adapt", body: "Your store inside the Relay app rearranges itself for each shopper.", cta: "Read the article", dash: "feed", layout: "half" },
        { id: "deals", label: "A feed for deals", body: "Markdowns, price drops and campaigns get their own feed.", cta: "Read the article", dash: "deals", layout: "half" },
      ] },
    ],
    list: [
      { title: "Custom product pages", body: "Add sections, video and your branding, then preview before going live." },
      { title: "Try-on and more", body: "Products appear in immersive experiences for the right shoppers." },
      { title: "Tracking in more countries", body: "Shoppers follow their parcels in 21 more countries." },
    ],
  },
  {
    id: "wholesale", name: "Wholesale",
    tagline: "Take wholesale worldwide, meet new stockists and get paid in more ways.",
    groups: [
      { id: "wholesale-exchange", title: "Stockists, found", features: [
        { id: "exchange", label: "Relay Exchange, everywhere", body: "Source and sell other Relay brands straight from your admin, now in every country.", cta: doc, dash: "exchange", layout: "wide" },
        { id: "bank-pay", label: "Bank payments", body: "Accept bank transfers at checkout with Relay Payments.", cta: doc, dash: "rules", layout: "half" },
        { id: "per-shipment", label: "Pay per shipment", body: "Request payment for each shipment of a split order.", cta: doc, dash: "label", layout: "half" },
      ] },
    ],
    list: [
      { title: "Store credit for companies", body: "Issue credit to company locations from their profile." },
      { title: "Pickup for wholesale", body: "Buyers can choose in-store pickup at checkout." },
      { title: "Order review rules", body: "Decide which orders need a second look." },
      { title: "Instant imports", body: "Public price lists let retailers import your products at once." },
    ],
  },
  {
    id: "finance", name: "Finance",
    tagline: "Money tools built for growing shops, and for keeping the coin rolling in.",
    groups: [
      { id: "finance-capital", title: "Cash, on hand", features: [
        { id: "capital", label: "Funding that keeps going", body: "Apply once and draw on Relay Capital whenever you need it.", cta: doc, dash: "chart", layout: "half" },
        { id: "rules", label: "Automatic transfers", body: "Set rules in Relay Purse and money moves on its own.", cta: doc, dash: "rules", layout: "half" },
        { id: "cards", label: "Staff cards with limits", body: "Issue Relay Purse cards to your team with spending controls.", cta: doc, dash: "card", layout: "wide" },
      ] },
    ],
    list: [
      { title: "Capital in more countries", body: "Fast funding with flexible repayment in three more markets." },
      { title: "Margins by market", body: "Compare real and estimated costs, duties and shipping per market." },
      { title: "Same-day transfers", body: "Send money before 1pm and it arrives the same day." },
      { title: "Real-time fraud alerts", body: "Get a text the moment a card is used somewhere odd." },
    ],
  },
  {
    id: "shipping", name: "Shipping",
    tagline: "Ship greyhound-fast with more label, partner and carrier options.",
    groups: [
      { id: "shipping-labels", title: "Parcels, sent", features: [
        { id: "returns", label: "Return labels", body: "Create, send and track return labels from the admin with pay-on-scan rates.", cta: doc, dash: "label", layout: "half" },
        { id: "packages", label: "A default box per variant", body: "Set a package for each variant for sharper rates and faster labels.", cta: doc, dash: "scanner", layout: "half" },
      ] },
    ],
    list: [
      { title: "Custom sender name", body: "Choose the name printed on your labels." },
      { title: "More fulfilment partners", body: "Pick from more warehouses and track how they perform." },
      { title: "More carriers", body: "Buy labels for more national carriers right in the admin." },
      { title: "In-progress status", body: "Mark orders as in progress and add notes to the timeline." },
    ],
  },
  {
    id: "developer", name: "Developer",
    tagline: "A whole new way to build for commerce, with AI at the workbench.",
    groups: [
      { id: "dev-agentic", title: "Agents, equipped", features: [
        { id: "agents", label: "Build commerce agents", body: "Bring native shopping into AI conversations with the Relay Catalog API and Checkout tools, all from the new Dev Desk.", cta: "Read the docs", dash: "code", layout: "wide" },
        { id: "mcp", label: "Full tool support", body: "Relay Dev Tools check every API call as you type and generate working code.", cta: "Read the docs", dash: "terminal", layout: "wide" },
      ] },
    ],
    list: [
      { title: "Squire app extensions", body: "Let merchants reach your app's data and actions from Squire." },
      { title: "Faster bulk jobs", body: "Bulk operations accept every mutation and much bigger files." },
      { title: "Binary tests for functions", body: "Test against real production data before you ship." },
      { title: "Token expiry", body: "Expiring tokens with standard refresh for safer apps." },
      { title: "New theme code editor", body: "Search across files, autocomplete and side-by-side diffs." },
      { title: "Nested cart lines", body: "Attach add-ons such as warranties to a cart line." },
    ],
  },
];
