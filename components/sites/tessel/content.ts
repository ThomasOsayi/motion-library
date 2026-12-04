// Tessel is fictional. Every name, figure and quote below is sample content.
export const IMG = "/tessel";

export const NAV = [
  { label: "Solutions", href: "#solution", img: `${IMG}/sol-cell.jpg` },
  { label: "Tech", href: "#method", img: `${IMG}/side-lattice.jpg` },
  { label: "Industries", href: "#industries", img: `${IMG}/ind-space.jpg` },
];
export const COMPANY = [
  { label: "Manifesto", href: "#future", img: `${IMG}/hot-manifesto.jpg` },
  { label: "Careers", href: "#production", img: `${IMG}/step-finishing.jpg` },
  { label: "Whitepapers", href: "#method", img: `${IMG}/hot-industries.jpg` },
];

export const HERO = {
  title: ["Lighter", "by Design"],
  lead: "The composite parts maker that steers every fibre along its load path, at production volume.",
  dim: "Lighter structures, shorter programmes, fewer parts.",
};

export const METHOD = {
  head: "Tessel invented VTP.",
  sub: ["Variable", "Tow", "Placement."],
  label: "The VTP Method",
  body: "Composites have been laid in straight plies for decades. VTP lets each tow bend around holes, joints and load paths, so the fibre goes where the stress goes. Fewer layers, less weight, the same stiffness.",
  link: "See how it works",
  boxes: ["Conventional / straight ply laminate", "VTP / steered tow laminate"],
  stat: ["Up to 58% lighter,", "8x faster layup"],
};

export const CHIPS = [
  { id: "volume", label: "At volume", title: "Production rate, not prototype rate", body: "Steered tow cells run around the clock with the same programme on every part, so the hundredth part matches the first. Capacity grows by adding cells, not people.", at: 0.22, off: [0, 0.75, 0] as [number, number, number] },
  { id: "rework", label: "Zero rework", title: "Inspected in line", body: "Every course is scanned as it is laid. Gaps, overlaps and wrinkles are caught before cure, so nothing reaches the autoclave out of tolerance.", at: 0.48, off: [0, -0.7, 0.2] as [number, number, number] },
  { id: "faster", label: "8x faster", title: "From model to preform in minutes", body: "One digital thread links the stress model to the machine path. Change the design in the morning, lay the new preform after lunch.", at: 0.82, off: [0, 0.6, 0] as [number, number, number] },
];

export const STATEMENT = [
  { t: "How we work.", dim: true },
  { t: "We run complete factories for composite parts. Our own machines and software control every step, from a spool of raw tow to a cured, coated and inspected component," },
  { t: "with the design and testing included.", dim: true },
];

export const ADVANTAGE = {
  kicker: "Our edge",
  title: "Advanced parts, open to every programme.",
  body: [
    "We are the only team running steered fibre placement as a full production line, from first model to final inspection.",
    "Machines, code and plant are built in house and tuned as one system.",
  ],
  list: [
    { h: "Stronger parts", p: "Steering opens shapes that straight plies cannot reach, so each part carries load with less material." },
    { h: "Shorter programmes", p: "Preforms come off the line in minutes, so iterations take days, not quarters." },
    { h: "Volume on demand", p: "Automated cells add capacity without adding defects." },
  ],
};

export const STEPS = [
  { n: "01", label: "Digital thread (design & simulation)", img: `${IMG}/step-digital.jpg` },
  { n: "02", label: "Tow preparation & cold storage", img: `${IMG}/step-material.jpg` },
  { n: "03", label: "Tool making (metal, composite)", img: `${IMG}/step-tooling.jpg` },
  { n: "04", label: "Steered tow placement cells", img: `${IMG}/step-placement.jpg` },
  { n: "05", label: "Cure (autoclave, press, oven)", img: `${IMG}/step-curing.jpg` },
  { n: "06", label: "Non-destructive inspection", img: `${IMG}/step-inspection.jpg` },
  { n: "07", label: "Finishing & coating", img: `${IMG}/step-finishing.jpg` },
];

export const QUOTES = [
  { co: "northwind", name: "Northwind Aero", who: "J. Marlow, Head of Structures @Northwind Aero", q: "Tessel gave our wing team a material that finally follows the load. We cut a full rib out of the design and the box still came in stiffer than the baseline." },
  { co: "kestrel", name: "Kestrel Systems", who: "R. Adeyemi, Programme Lead @Kestrel Systems", q: "On a programme with no slack in the schedule, they turned a new preform around in a day. Their line behaved like an extension of our own engineering floor." },
  { co: "orbita", name: "Orbita Launch", who: "S. Lindqvist, Director of Manufacturing @Orbita Launch", q: "Mass is everything for us. The steered interstage panels were lighter than we thought composites could get, and the inspection data came with every single part." },
  { co: "halden", name: "Halden Mobility", who: "M. Okafor, Supplier Quality Manager @Halden Mobility", q: "First delivery was on time, in tolerance and well documented. A strong start to a long partnership." },
];

export const BUSINESS = {
  kicker: "Business model",
  title: "No machines to buy. Just better parts, delivered.",
  left: [
    "Tessel removes the trade offs in composite manufacturing.",
    "We take a part from structural concept to finished, certified component.",
    "One system joins design tools, material science and automated production.",
    "Each programme is set up around the customer. We deliver preforms or finished parts, and can stand up a dedicated line near your plant for high volume.",
  ],
  lead: "What that means for you:",
  right: [
    { h: "Zero CapEx.", p: "Capacity without capital. We run the line, you receive the parts." },
    { h: "One system.", p: "Software, cells and plant on one site. No brokers, no gaps." },
    { h: "Ready to scale.", p: "From the first prototype to full rate, without retooling." },
  ],
  others: ["Fragmented supplier chains", "Low, manual throughput", "Scaling with risk"],
  ours: ["One production system", "Automated high-rate layup", "Scale from day one"],
};

export const SOLUTION = [
  { h: "Automated high-rate cells", img: `${IMG}/sol-gripper.jpg` },
  { h: "From model to part", img: `${IMG}/sol-design.jpg` },
  { h: "Built around your programme", img: `${IMG}/sol-cell.jpg` },
];

export const INDUSTRIES = [
  { k: "Defence", img: `${IMG}/ind-defence.jpg` },
  { k: "Aerospace", img: `${IMG}/ind-aero.jpg` },
  { k: "Space", img: `${IMG}/ind-space.jpg` },
  { k: "Automotive", img: `${IMG}/ind-auto.jpg` },
];

export const FUTURE = {
  title: "Structures for the next century.",
  lead: "We are not only improving composites. We are widening what can be made.",
  dim: [
    "Without the limits of straight plies, designers get a new vocabulary for physical things: lighter, quicker to build, tougher and far more efficient.",
    "Tessel lays the structural groundwork for the next generation of vehicles.",
  ],
};

export const FEATURES = [
  { h: "Steered tows", p: "The only process that curves fibre freely, so shapes are no longer limited by plies.", icon: "waves" },
  { h: "Lighter structures", p: "Up to 58% mass reduction at equal or better stiffness.", icon: "layers" },
  { h: "Zero rework", p: "Every part inspected in line. Nothing ships out of tolerance.", icon: "check" },
  { h: "Faster iterations", p: "8x quicker than hand layup. Preforms in minutes, parts in hours.", icon: "expand" },
  { h: "One partner", p: "Design, tooling, production and test, under one roof.", icon: "nodes" },
];
