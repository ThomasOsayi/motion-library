// Halyard Records: a fictional independent label from Tollmouth, a made-up harbour town.
// Every artist, release, product, price, date and line of history below is a sample written for this design replica.

export const U = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=76`;

export const BRAND = { name: "Halyard", full: "Halyard Records" };

export const HERO = {
  img: "1522863602463-afebb8886ab2",
  alt: "A singer lit in violet on a club stage",
};

/* latest releases listed over the hero film */
export const RELEASES = [
  { artist: "Juno Vale", title: "Saltwater Static" },
  { artist: "MOTH CHOIR", title: "Lanterns" },
  { artist: "Ezra Quill", title: "the long way back" },
  { artist: "Della Rowe", title: "Paper Boats in the Rain" },
];

/* merch rail: plain photos, every product and price is a sample */
export const MERCH = [
  { name: "Mooring Pair Tee Pack", price: "$48.00", img: "1562135291-7728cc647783", fit: "contain", badge: "New" },
  { name: "Amber Press LP, Juno Vale", price: "$34.00", img: "1616714109948-c74fe5029a4d", fit: "cover" },
  { name: "Night Shift Tee", price: "$40.00", img: "1610502778270-c5c6f4c7d575", fit: "contain" },
  { name: "Tape Edition Cassette", price: "$14.00", img: "1571330735066-03aaa9429d89", fit: "cover" },
  { name: "Harbour White Tee", price: "$38.00", img: "1651761179569-4ba2aa054997", fit: "contain" },
  { name: "Signal Orange 12 inch", price: "$30.00", img: "1580656449278-e8381933522c", fit: "cover" },
];

/* roster portraits (cycled through the list) */
const P = [
  "1517230878791-4d28214057c2", "1595422656857-ced3a4a0ce25", "1526218626217-dc65a29bb444", "1608319917470-9d9179430f8d",
  "1549761505-a31eb21119d6", "1571310100246-e0676f359b42", "1556848798-ee649b672584", "1565145368739-29e5a81be478",
  "1505282722405-413748d3de7a", "1597169428801-7c1adf2623bd", "1623517272043-cae1572afc96", "1460723237483-7a6dc9d0b212",
  "1493225457124-a3eb161ffa5f", "1597656370793-12900b6d9a28", "1510731491328-7363eecd7b2d", "1501962679900-bea61483313b",
  "1531463368359-151247409561", "1600119692885-8b04faa7f329", "1520872024865-3ff2805d8bb3", "1484876065684-b683cf17d276",
  "1468392788711-903a924761a6", "1519326773765-3ae3b02c44cc",
];

const CURRENT = [
  "Ada Kestrel", "Bram Okoro", "Cleo Marsh", "Della Rowe", "Dune Theory", "Ezra Quill", "Fenna Lux", "Gull Season",
  "Hollis Grey", "Ines Arrow", "Ivo Patch", "Juno Vale", "Kit Lantern", "Lark & Ledger", "Lior Banks", "Mara Tide",
  "MOTH CHOIR", "Nico Ferro", "Ottoline", "Pale Harbour", "Quinn Ashby", "Rook Avenue", "Sable Twins", "Saint Pilot",
  "Tamsin Gale", "The Low Tides", "Umber Kids", "Vesna Moor", "Wren Halloway", "Yara Sol", "Zeno Bright",
];
const LEGACY = [
  "The Breakwater Band", "Cora Linnet", "Duke Halsey", "Glass Harbour", "Mabel Oyelaran", "Pier Six Orchestra",
  "Ruth Calloway", "The Signal Men", "Tolly Brooks", "Winifred Ash",
];

export type Artist = { name: string; img: string };
export const ARTISTS: Artist[] = CURRENT.map((name, i) => ({ name, img: P[i % P.length] }));
export const LEGACY_ARTISTS: Artist[] = LEGACY.map((name, i) => ({ name, img: P[(i * 3 + 5) % P.length] }));

/* about: horizontal decade timeline */
export type Block = { h2?: string; h3?: string; p: string; img?: string; bg: string; photo?: string; reverse?: boolean; mark?: boolean };
export const ABOUT: Block[] = [
  {
    mark: true, bg: "#000000", reverse: true,
    p: "Halyard Records started as a tape-copying room above a chandlery in Tollmouth and grew into a label that has carried four generations of harbour-town songwriters out into the world. From pressing our first run of three hundred singles to steering careers across five decades, our story is the story of the artists who trusted us with theirs.",
  },
  {
    h2: "1970s", h3: "1979: Rope, Tape and a Borrowed Lathe", bg: "#D9D9D9", img: "1526394931762-90052e97b376",
    p: "Founder Agnes Halyard bought a used cutting lathe from a closing radio station and set it up between coils of rope and spare sails. The first Halyard single, a fishermen's choir recorded in one take, sold out at the harbour market in a weekend.",
  },
  {
    h2: "1980s", bg: "#000000",
    p: "Through the eighties the label moved into an old customs house and signed the town's restless club bands. Cassettes travelled up and down the coast in the backs of vans, and Halyard became the name you looked for on a sleeve.",
  },
  {
    h2: "1990s", h3: "A Bigger Boat", bg: "#D9D9D9", img: "1603048588665-791ca8aea617",
    p: "The nineties brought national radio, a first gold record and a studio of our own on Pier Six. We kept the pressing plant running, kept the doors open to walk-in demos and kept saying yes to the odd ones.",
  },
  {
    h2: "2000s", bg: "#000000", img: "1590602847861-f357a9332bbc",
    p: "When the industry went online we went with it, but we never stopped cutting vinyl. The Halyard sound widened to folk, soul, electronic and everything that refused to sit still.",
  },
  {
    h2: "2010s", h3: "Open Water", bg: "#D9D9D9", photo: "1470229722913-7c0e2dbbafd3",
    p: "A new generation arrived through bedroom recordings and late-night uploads. We built a development house for first-time artists and toured them in a single converted ferry bus.",
  },
  {
    h2: "2020s", bg: "#282828", photo: "1540039155733-5bb30b53aa14", reverse: true,
    p: "Today Halyard is an independent home for thirty-one artists and a catalogue that stretches back almost fifty years. The lathe still works. We still listen to every demo that comes through the door.",
  },
];

export const FUND = {
  img: "1602973240044-ac77578f6dc5",
  alt: "A lit recording sign in a dark studio corridor",
  paras: [
    "We, and our artists, are committed to backing the places where music begins: rehearsal rooms, youth studios, small venues and the people who keep them open.",
    "We do this through the Halyard Harbour Fund, which gives every artist a say in where part of each release's income goes, from free studio hours for teenagers to repairs for the venues that gave our roster their first stage.",
  ],
};

export const NEW_SOUND = "New sound. Come aboard.";

export const SOCIALS = ["YouTube", "X", "Instagram", "Facebook", "TikTok"];

export const LEGAL = ["Send us feedback", "Privacy policy", "How we use your data", "Terms and conditions", "Why music matters"];

export const FOOTNOTE =
  "Halyard Records is a fictional label made for a design replica. All artists, releases, products, prices and history are sample content. Photography from Unsplash.";
