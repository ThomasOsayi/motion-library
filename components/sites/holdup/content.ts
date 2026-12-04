export const U = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const ROLLS = [
  { k: "Cloth tape", c: "#7d6cf0", sub: "Hand-tearable · fabric", use: "Repairs, hems, bags and anything that bends." },
  { k: "Double-sided", c: "#6aa7e6", sub: "Thin · clean edge", use: "Photos, crafts and invisible fixes." },
  { k: "Stationery tape", c: "#f05a3c", sub: "Matte · write-on", use: "Labels, notes and school projects." },
  { k: "Masking tape", c: "#f5c400", sub: "Low tack · paint-safe", use: "Walls, edges and temporary marks." },
  { k: "Packing tape", c: "#d7f23c", sub: "Clear · heavy hold", use: "Boxes, moves and parcels that travel." },
];

export const SCRAP = {
  gift: "1513885535751-8b9238bd345a",
  craft: "1596464716127-f2a82984de30",
  box: "1536356915696-c6bf1c01da46",
  wrap: "1549465220-1a8b9238cd48",
};

export const SLIDES = [
  { word: "To protect", img: "1617909517054-64d4958be1c9", note: "Every box, every move", roll: 4 },
  { word: "To pack", img: "1766040923580-16ad32fae8b4", note: "Parcels that arrive in one piece", roll: 3 },
  { word: "To create", img: "1609446154807-d56805f0e007", note: "Rainy-day projects", roll: 2 },
];

export const TODO = ["Wrap the gifts", "Fix the backpack strap", "Label the moving boxes", "Science fair poster"];
