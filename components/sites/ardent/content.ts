// Ardent Bespoke: a fictional prestige collision repair and restoration workshop. All copy is original sample
// copy; the workshop, its address, phone, email and history are invented. Marque names are listed only as the
// kinds of cars such a workshop works on, with no endorsement or certification implied.

export const BRAND = "Ardent Bespoke";
export const LOGO = ["A", "R", "D", "E", "N", "T"];

export const NAV = ["Services", "Marques", "About", "Contact", "Careers"];

export const SLIDES = [
  {
    img: "/ardent/h1.jpg",
    title: "Precision is our baseline",
    copy: "Three decades of returning prestige cars to the road exactly as they left the factory.",
    link: "Our story",
  },
  {
    img: "/ardent/h2.jpg",
    title: "Every panel, matched",
    copy: "Structural repair, paint and alignment under one roof, by one team that signs off every car.",
    link: "Services",
  },
  {
    img: "/ardent/h3.jpg",
    title: "Restored, not replaced",
    copy: "Original parts are saved wherever they can be, and documented for the owner when they cannot.",
    link: "Restorations",
  },
];

export const STATEMENT = {
  label: ["Factory aligned", "Collision centre"],
  text:
    "Ardent is one of a small number of independent workshops trusted to repair prestige cars to their makers' own standard. Dedicated tooling, factory-trained technicians and a measured, photographed process mean every car leaves our floor in exactly the shape it was designed to hold.",
};

export const GALLERY = ["/ardent/g1.jpg", "/ardent/g2.jpg", "/ardent/g3.jpg", "/ardent/g4.jpg"];

export const MARQUES = {
  label: "Marques",
  side: "Ardent works only with the world's most demanding marques.",
  list: [
    "Porsche", "Bentley", "Ferrari", "Rolls-Royce", "Aston Martin", "Lamborghini",
    "McLaren", "Mercedes-AMG", "BMW M", "Audi RS", "Range Rover", "Maserati",
  ].map((name, i) => ({ name, img: `/ardent/m${i + 1}.jpg` })),
};

export const SERVICES = {
  label: "Tailored solutions",
  text:
    "From a scuffed bumper to a full structural restoration, Ardent looks after the whole journey for owners of luxury and performance cars. Purpose-built facilities, specialist tooling and technicians with thirty years on the tools make sure every car is treated the way its badge deserves, and every owner the way they expect to be.",
  title: "Our services",
  list: [
    "Insurance Repairs",
    "Claims Handling",
    "Privately Commissioned Repairs",
    "Detailing, Ceramic Coating and Paint Protection Film",
    "Vehicle Transport and Collection",
    "Courtesy Car Programme",
  ],
};

export const FOOT = {
  blurb: ["Automotive group.", "Melbourne, Australia.", "Since 1994. © 2026 Ardent.", "Sample brand, all rights reserved."],
  blocks: [
    { title: "Contact", lines: ["+61 3 0000 0000", "hello@ardent.example", "8am to 5pm Monday to Friday"] },
    { title: "Ardent Workshop", lines: ["120 Sample Road,", "Richmond VIC 3121", "workshop@ardent.example"] },
    { title: "Ardent Studio", lines: ["8 Example Lane,", "Collingwood VIC 3066", "studio@ardent.example"] },
  ],
  handle: "@ardentbespoke",
  legal: ["Privacy"],
  note: "Design replica: a fictional workshop with sample copy and Unsplash photography.",
};
