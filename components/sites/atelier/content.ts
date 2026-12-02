// All imagery: Unsplash (free license). Brand, copy and logo are original to this demo.
export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Car cut-outs live in /public/atelier (Unsplash photos, backgrounds removed)
export const CARS = {
  left: "/atelier/car-left.webp",
  center: "/atelier/car-right.webp",
  right: "/atelier/car-center.webp",
  top: "/atelier/car-top.webp",
};

export const IMAGES = {
  cabin: "photo-1605647381739-9bba88b1c5d1",
  approach: "photo-1706675804644-b6ac394294b2",
  statement: "photo-1621249493115-e0cebda66166",
  builds: "photo-1549207107-2704df6b92ab",
  stock: "photo-1593427934550-4742b652ac84",
};

// Placeholder marques for the logo strip (fictional)
export const MARQUES = [
  { name: "NORDLINE", style: "wide" },
  { name: "Vesper", style: "serif" },
  { name: "AURUM", style: "spaced" },
  { name: "Kestrel", style: "italic" },
  { name: "OBSIDIAN", style: "wide" },
  { name: "Halcyon", style: "serif" },
  { name: "MERIDIAN", style: "spaced" },
];

export const STEPS = [
  {
    title: "Identity",
    body: "Every project starts with the driver, not the car. Your taste, your routine and the way you want to arrive all shape what we build.",
    image: "photo-1687652075931-2c115933da02",
  },
  {
    title: "Insight",
    body: "Exterior, cabin and performance are planned as one piece, so every change supports the others and the finished car reads as a single idea.",
    image: "photo-1549064233-945d7063292f",
  },
  {
    title: "Cohesion",
    body: "Nothing is added for the sake of it. Each part earns its place through balance, proportion and purpose until the build feels inevitable.",
    image: "photo-1770172505275-af7611ee5cc2",
  },
];

export const SERVICES = [
  {
    title: "Bodystyling",
    body: "Aero packages, carbon detailing and exterior refinement that change how a car carries itself while respecting the shape it was born with.",
    image: "photo-1783803116539-03b5750c0708",
  },
  {
    title: "Interior",
    body: "Leathers, stitching, trim and finishes chosen by hand, turning the cabin into a space that feels personal, tactile and calm.",
    image: "photo-1677917367471-6b098b6bcc96",
  },
  {
    title: "Wheels",
    body: "Forged and bespoke wheel fitments specified for stance, proportion and presence, matched to how the car is actually driven.",
    image: "photo-1611838608826-4c32a6160d90",
  },
  {
    title: "Lighting",
    body: "Light is a car's expression. From subtle smoked lenses to signature illumination, we use it to sharpen character after dark.",
    image: "photo-1730742298439-6d82f9edc3c2",
  },
  {
    title: "Exhaust",
    body: "Systems tuned for tone and response rather than volume. A sound with depth that matches the personality of the build.",
    image: "photo-1783819218480-b539c1dff408",
  },
  {
    title: "Protection",
    body: "Paint protection film in gloss, satin or colour, preserving the finish underneath while opening up a full visual transformation.",
    image: "photo-1780558852670-3f49298ecc1f",
  },
];
