// Sample copy for Ampleaf Power, a fictional home battery company. Every name, price, quote and press mention is invented.

export const NAV = [
  {
    label: "Backup",
    cols: [
      { head: "Backup", rows: [["See your home's pricing", "Pick your utility to see plans and pricing for your home."], ["How it works", "Steady for your home. Steady for the grid."]] },
      { head: "Products", rows: [["Ampleaf Cell", "Our home battery for backup power and lower bills, in our sample service area."], ["With a portable generator", "Let your portable top the battery up."], ["With solar", "Store what your roof makes."]] },
    ],
  },
  {
    label: "Energy",
    cols: [
      { head: "Energy", rows: [["For home", "A fixed-rate energy plan that comes with the battery."], ["For businesses", "Custom plans for shops, clinics and offices."]] },
      { head: "Tools", rows: [["Compare your bill", "Ampleaf against a typical utility bill (sample)."]] },
    ],
  },
  {
    label: "Resources",
    cols: [
      { head: "Resources", rows: [["Help center", "Member support and answers."], ["Stories", "How sample members save and stay powered."], ["Journal", "Updates and notes from the team."]] },
    ],
  },
  { label: "Partners" },
  {
    label: "Company",
    cols: [
      { head: "Ampleaf", rows: [["About", "Our mission and team."], ["Press", "News and announcements."]] },
      { head: "Careers", rows: [["Careers", "For engineers, operators and makers."], ["Field careers", "For electricians who install the batteries."]] },
    ],
  },
] as { label: string; cols?: { head: string; rows: [string, string][] }[] }[];

export const STRESS = {
  a: "Energy bills keep climbing.",
  b: "And households are feeling it.",
  chips: ["Rising energy costs", "More frequent outages"],
};

export const BP = [
  { title: "One of the roomiest home batteries", body: ["", "40 kWh", " in every Ampleaf Cell, enough to run a whole home through a long outage."] },
  { title: "Days of backup", body: ["About 36 to 72 hours of backup from one or two batteries, depending on your home and your region. A generator inlet or rooftop solar can stretch it further (neither is required).", "", ""] },
  { title: "From Phoenix summer to Denver winter", body: ["Rated from -22 to 122°F, sealed against dust storms and flash floods.", "", ""] },
  { title: "Fair, simple pricing", body: ["Whole-home backup without the five-figure cost of a standby generator or a solar install.", "", ""] },
];

export const HOW = [
  { t: "See if Ampleaf serves your area", b: "Enter your zip code or pick your utility to check whether we install near you." },
  { t: "Learn about your plan", b: "We show the plan available at your address and your monthly price." },
  { t: "Enjoy steady, affordable power", b: "Pay a refundable deposit, send a few photos and we install your Ampleaf Cell, backup and savings included." },
];

export const SAY = [
  { name: "Dana R.", text: "Switching to Ampleaf was the easiest home upgrade we have made. The battery covered a six hour outage and the kids never noticed." },
  { name: "Marcus T.", text: "Clear pricing, a tidy install and a crew that cleaned up after themselves. Our bill has been lower every month since." },
  { name: "The Okafor family", text: "We barely think about the power anymore. That is the point.", photo: "/ampleaf/say-1.jpg" },
  { name: "Priya S.", text: "I asked a lot of questions and got straight answers every time. The app shows exactly what the battery is doing." },
  { name: "Glen and Ruth", text: "Our street went dark in the July storm. We had lights, fans and a working fridge.", photo: "/ampleaf/say-2.jpg" },
  { name: "Lena V.", text: "Install took a single morning. The cabinet is quieter than our dishwasher." },
  { name: "Tom W.", text: "Rooftop solar plus the Cell has made our house feel independent.", photo: "/ampleaf/say-3.jpg" },
  { name: "Ana M.", text: "Friendly support and no surprise fees. I recommended it to two neighbours already." },
  { name: "Chris B.", text: "Peace of mind every monsoon season, at a price that made sense for us." },
];

// Placement on the 1320 x 817 desktop deck (percent), entry offsets and timings per card, as measured on the reference.
export const SAY_POS = [
  { ws: 0.248, wd: 0.13, xs: 0.68, xd: 0.2, dx: 88.6, dy: 48, r0: 5.12, r1: -1.95, jx: 0, cw: 26.15, cx: 0.31, cy: 0 },
  { ws: 0.215, wd: 0.13, xs: 0.692, xd: 0.188, dx: 83.7, dy: 31.6, r0: 10.7, r1: -2.85, jx: 33, cw: 26.15, cx: 5.23, cy: 32.42 },
  { ws: 0.21, wd: 0.16, xs: 0.684, xd: 0.166, dx: 88.2, dy: 17.8, r0: 6.9, r1: 0.7, jx: -23, cw: 27.69, cx: 0, cy: 61.82 },
  { ws: 0.204, wd: 0.13, xs: 0.728, xd: 0.152, dx: 54, dy: 47, r0: 6.92, r1: 1, jx: 9, cw: 26.15, cx: 34.92, cy: 1.97 },
  { ws: 0.18, wd: 0.16, xs: 0.726, xd: 0.124, dx: 51.9, dy: 32.7, r0: 10.68, r1: -0.34, jx: 0, cw: 27.69, cx: 36.23, cy: 32.42 },
  { ws: 0.136, wd: 0.13, xs: 0.715, xd: 0.165, dx: 54.2, dy: 18.1, r0: 5.12, r1: -1.31, jx: -1, cw: 26.15, cx: 34.69, cy: 58.94 },
  { ws: 0.161, wd: 0.16, xs: 0.691, xd: 0.159, dx: 23.2, dy: 43.5, r0: 9.57, r1: -1.67, jx: 29, cw: 27.69, cx: 65, cy: 11.21 },
  { ws: 0.11, wd: 0.13, xs: 0.686, xd: 0.194, dx: 15.3, dy: 30.4, r0: 8.57, r1: -0.96, jx: -11, cw: 26.15, cx: 73.62, cy: 34.7 },
  { ws: 0.094, wd: 0.13, xs: 0.691, xd: 0.189, dx: 22.2, dy: 17.8, r0: 5.59, r1: -2.36, jx: 0, cw: 26.15, cx: 66.77, cy: 59.55 },
];

export const SPECS = [
  { group: "Power", rows: [["Total energy", "40 kWh"], ["Typical backup", "12 to 18 hours"], ["Reduced-use backup", "Up to 36 hours"], ["Grid frequency", "60 Hz"], ["AC voltage (nominal)", "120 / 240 V"]] },
  { group: "Features", rows: [["Auto-switch", "Within seconds"], ["Operating temperature", "-22 to 122 °F"], ["Noise at 1 meter", "55 dBA"]] },
  { group: "Other details", rows: [["Warranty and service", "Ampleaf handles it, for as long as you are a member"], ["Certifications", "Sample listing: UL 9540, UL 1741, IEEE 1547"]] },
];

export const FAQ = [
  ["What is Ampleaf? What is the Ampleaf Cell?", "Ampleaf is a fictional energy company made for this design replica. The Ampleaf Cell is its home battery: it backs up the whole house when the grid goes down and helps balance the local grid the rest of the time, which is how the plan keeps your rate low."],
  ["What is the warranty?", "For as long as you are a member, Ampleaf monitors, services and if needed replaces the battery at no extra cost (sample terms)."],
  ["Why does it cost less than a standby generator?", "You pay for the battery through a monthly plan instead of buying it outright, and the battery earns its keep by supporting the grid during demand peaks (sample explanation)."],
  ["What testing certifications does it have?", "This is a sample page; a real listing would name the safety and grid standards the product is certified to."],
  ["How long does installation take?", "Most installs take a single morning once permits are approved (sample timing)."],
];

export const FOOT = [
  { h: "How it works", l: ["Ampleaf Cell", "Home energy", "How Ampleaf works"] },
  { h: "Members", l: ["Stories", "Reviews", "Sign in"] },
  { h: "Partnerships", l: ["Homebuilders", "Installer partners", "Utilities"] },
  { h: "Resources", l: ["Compare your bill", "Resource hub", "Journal", "Help center"] },
  { h: "Company", l: ["About", "Careers", "Field careers"] },
];

export const PRESS = ["The Daily Current", "Grid Weekly", "Mesa Ledger", "Kilowatt Review"];

export const UTILITIES = ["Desert Valley Electric (sample)", "Front Range Power (sample)", "Saguaro Co-op (sample)", "My utility is not listed"];
