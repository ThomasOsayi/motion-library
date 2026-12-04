export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const HERO = "1781455793310-8427c96454c7";

export const REELS = [
  { loc: "Northside", c: "Step inside and see how a Fadeline cut comes together", img: "1585747860715-2ba37e788b70" },
  { loc: "Riverside", c: "Clean fades. Sharp lineups. No shortcuts.", img: "1599351431202-1e0f0137899a" },
  { loc: "Riverside", c: "A higher standard of men’s grooming", img: "1657105052497-f996284ffff8" },
  { loc: "Northside", c: "Your weekly reset: sharp fades and good energy", img: "1503951914875-452162b0f3f1" },
  { loc: "Riverside", c: "Fitted in, fresh out. That’s how we do it.", img: "1599011176306-4a96f1516d4d" },
  { loc: "Northside", c: "Hot towel, straight razor, no rush", img: "1517832606299-7ae9b720a186" },
  { loc: "Northside", c: "Kids’ cuts on Saturday mornings", img: "1640301133857-c4bc5789c1bb" },
  { loc: "Riverside", c: "Not ready for the weekend till that fade is done", img: "1635273051937-a0ddef9573b6" },
];

export const WALK = [
  { k: "Fadeline Barber Co.", h: "Top rated barber shop on the north side", p: "Fadeline is a fictional two-shop barbershop, built here as a design study. Clean fades, sharp tapers and classic cuts in a calm, modern room.", img: "1781768526571-ef9c333279c7", tag: "h2" },
  { k: "What sets us apart", h: "Refined grooming with attention to every detail", p: "Known for clean fades, sharp tapers, detailed beard work and classic haircuts, in a setting that feels unhurried. Sample copy.", img: "1773904215697-e6c21fc27ac2", tag: "h3" },
  { k: "Fadeline special", h: "Fresh cuts & espresso on the house", p: "Every haircut comes with an espresso pulled at the bar while you wait. More than a barbershop: an hour that feels like a reset. Sample copy.", img: "1553787499-4036afbbcd8d", tag: "h3" },
];

// Sample prices for a fictional shop.
export const SERVICES: Record<string, { n: string; d: string; p: string }[]> = {
  "Cuts & Beards": [
    { n: "Haircut", d: "Clean haircut tailored to your style and hair type.", p: "$00.00" },
    { n: "Haircut & Beard", d: "Fresh haircut plus a beard trim, shaped and lined up right.", p: "$00.00" },
    { n: "Haircut & Beard + Hot Towel Shave", d: "Full haircut and beard service with a hot towel finish.", p: "$00.00" },
    { n: "Haircut & Beard + Wax", d: "The combo, with a nose or ear wax to clean things up.", p: "$00.00" },
  ],
  "Line Ups & Shaves": [
    { n: "Line up", d: "Edges and neckline cleaned up between cuts.", p: "$00.00" },
    { n: "Beard trim", d: "Shape, length and a sharp line.", p: "$00.00" },
    { n: "Hot towel shave", d: "Straight razor, hot towels, cold finish.", p: "$00.00" },
  ],
  "Seniors 60+": [
    { n: "Senior haircut", d: "A classic cut, at a gentler price.", p: "$00.00" },
    { n: "Senior cut & beard", d: "Haircut and beard tidy.", p: "$00.00" },
  ],
  Kids: [
    { n: "Kids’ haircut", d: "Twelve and under. Patience included.", p: "$00.00" },
    { n: "Kids’ fade", d: "Skin or low fade, kept simple.", p: "$00.00" },
  ],
};

export const GALLERY = [
  "1647140655214-e4a2d914971f", "1593702275687-f8b402bf1fb5", "1599351431202-1e0f0137899a", "1567894340315-735d7c361db0", "1640301133543-41fe25ad6450", "1672642150228-3fcd5826ec26",
  "1648221122323-572c13a31663", "1635273051839-003bf06a8751", "1493256338651-d82f7acb2b38", "1657105052497-f996284ffff8", "1599011176306-4a96f1516d4d", "1640301133857-c4bc5789c1bb",
];

export const SHOPS = [
  { n: "01", chip: "Main & Fourth", t: "Northside", area: "Serving the north side and the old town. Sample address.", img: "1776066361432-4116f0b43e45", ph: "(000) 000-0000" },
  { n: "02", chip: "River & Mill", t: "Riverside", area: "Serving Riverside, the mills and the east end. Sample address.", img: "1776066361467-f70a25cf0dc8", ph: "(000) 000-0000" },
];

export const BARBERS = [
  { n: "Dario", s: "Northside", img: "1558730234-d8b2281b0d00" },
  { n: "Malik", s: "Northside", img: "1450133064473-71024230f91b" },
  { n: "Theo", s: "Northside", img: "1618566105831-d604c45a7316" },
  { n: "Ravi", s: "Riverside", img: "1676439777386-d67cd2b32e7b" },
  { n: "Jonah", s: "Riverside", img: "1485921040253-3601b55d50aa" },
  { n: "Elias", s: "Riverside", img: "1567186937675-a5131c8a89ea" },
  { n: "Marco", s: "Northside", img: "1562004760-aceed7bb0fe3" },
];

export const FAQ = [
  { q: "Do I need to book an appointment or do you take walk-ins?", a: "Walk-ins are welcome at both shops, but booking online is the easiest way to lock in a time with the barber you want. Sample answer." },
  { q: "What are your hours?", a: "Open seven days a week, 9am to 8pm. Sample hours." },
  { q: "Do you cut children’s hair?", a: "Yes, kids are welcome any day. Saturday mornings are the quietest time." },
  { q: "What is the Fadeline experience?", a: "Your cut, a hot towel finish and an espresso from the bar, all at the same price." },
  { q: "Where are you, and is there parking?", a: "Both shops sit in small plazas with free parking out front. Sample answer." },
  { q: "What payment methods do you accept?", a: "Cash, debit and all major cards." },
];
