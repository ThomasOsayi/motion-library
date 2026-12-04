export const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const TEMPLATES = [
  { code: "T-07", tag: "New", name: "Rally", price: "Free", desc: "Reads like your Instagram grid. A free link-in-bio site for trainers who are just getting going.", who: "New trainers on Instagram · Light", img: "1589860518300-9eac95f784d9", phone: "1616279969096-54b228f5f103", mock: "Mara Quinn", theme: "light" },
  { code: "T-06", tag: "New", name: "Lone", price: "$49", desc: "Your weekly schedule is the homepage. For trainers who work for themselves, in more than one gym.", who: "Independent trainers · Dark", img: "1758875568932-0eefd3e60090", phone: "1574680376345-b2995af0324f", mock: "Leeds", theme: "dark" },
  { code: "T-05", tag: "New", name: "Grit", price: "$49", desc: "Black and yellow, big type, no yelling. For coaches whose clients have never set foot in a gym.", who: "Trainers who coach beginners · Bold", img: "1571019614242-c5c5dee9f50b", phone: "1584863265045-f9d10ca7fa61", mock: "Start here.", theme: "yellow" },
  { code: "T-04", tag: "New", name: "Ledger", price: "$79", desc: "Every client gets a chapter. Cinematic, photo-led and built around numbers they actually hit.", who: "Coaches with first clients · Photo-led", img: "1758875569399-99a7d80ace43", phone: "1738523687459-963f3fb56522", mock: "Four clients.", theme: "photo" },
  { code: "T-03", tag: "Live", name: "Tempo", price: "$49", desc: "Soft but sharp. For new coaches who help clients get strong, one session at a time.", who: "Strength coaches · Story-led", img: "1758875569256-f37c438cac65", phone: "1751456357793-9f626e986113", mock: "Tempo", theme: "serif" },
];

export const WORK = [
  { name: "Northline Studio", kind: "Website · Wellness", img: "1616279969856-759f316a5ac1", line: "Calm movement, no diet rules." },
  { name: "Kiln", kind: "Template · Live", img: "1648542036561-e1d66a5ae2b1", line: "Not sure where to start? That's where I start." },
];

export const PLANS = [
  { code: "AV-01 / Template", price: "From $49", d: "Pick a template made for trainers, drop in your words and photos, publish. Pay once.", list: ["Made for personal trainers", "Try the live demo on your phone first", "Edit it yourself, no code"], cta: "See the templates" },
  { code: "AV-02 / Done for you", price: "$429", d: "Any template up to $99 included. We set it up with your text, photos, prices and booking link.", list: ["Live on your domain in five days", "One round of changes included", "You can still edit it yourself later"], cta: "Get it set up", hot: true },
  { code: "AV-03 / Custom", price: "From $1,000", d: "A site built only for you, around your brand, story and offer.", list: ["Designed and built from scratch", "Editable later without a developer", "Launched on your domain, forms and SEO set up"], cta: "Send a message" },
];
