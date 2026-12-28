// Twelve Pines: a fictional student apartment community next to the invented Halden State University.
// Floor plans, prices, distances, quotes, contact details and hours are samples written for the design replica.

export const NAV = ["Home", "Apartments", "Amenities", "Location", "How to Apply", "Gallery", "FAQ"];

// hero slides; zones are drawn in the 2000x1125 space of each photo (object-fit: cover)
export type Zone = { id: string; tip: string; d: string; tx: number; ty: number; flip?: boolean; light?: boolean };
export const SLIDES: { img: string; alt: string; zones: Zone[] }[] = [
  {
    img: "/twelvepines/hero-1.jpg",
    alt: "A bright bedroom with a desk, two lamps, an arched window and a made bed",
    zones: [
      { id: "desk", tip: "Built for focus", d: "M330 610 L1110 590 L1120 720 L340 760 Z", tx: 22, ty: 70 },
      { id: "bed", tip: "Designed to recharge", d: "M1380 650 L2000 640 L2000 1125 L1370 1125 Z", tx: 70, ty: 52 },
      { id: "night", tip: "Within reach", d: "M1235 600 L1395 600 L1400 1000 L1240 1000 Z", tx: 55, ty: 75, flip: true },
      { id: "light", tip: "", d: "M485 440 a120 110 0 1 0 240 0 a120 110 0 1 0 -240 0 Z", tx: 0, ty: 0, light: true },
    ],
  },
  {
    img: "/twelvepines/hero-2.jpg",
    alt: "A living room with a cream sofa and tall windows onto trees",
    zones: [
      { id: "sofa", tip: "Comfort in every corner", d: "M0 820 L880 780 L920 1125 L0 1125 Z", tx: 26, ty: 62 },
      { id: "table", tip: "Little details matter", d: "M1200 830 L2000 800 L2000 1125 L1190 1125 Z", tx: 64, ty: 58 },
    ],
  },
  {
    img: "/twelvepines/hero-3.jpg",
    alt: "A white kitchen with an island and three yellow bar stools",
    zones: [
      { id: "stools", tip: "Spaces meant to connect", d: "M120 790 L830 770 L830 1125 L120 1125 Z", tx: 30, ty: 64 },
      { id: "island", tip: "Room to cook together", d: "M300 560 L1590 540 L1600 840 L300 860 Z", tx: 46, ty: 44 },
      { id: "fridge", tip: "Stocked for game night", d: "M1600 330 L1980 320 L1990 1125 L1600 1125 Z", tx: 74, ty: 34 },
    ],
  },
];

export const GALLERY = {
  center: "/twelvepines/interior-wide.jpg",
  lt: "/twelvepines/room-3.jpg",
  rt: "/twelvepines/clubhouse.jpg",
  lm: "/twelvepines/room-5.jpg",
  rm: "/twelvepines/pool.jpg",
  lb: "/twelvepines/grill.jpg",
  rb: "/twelvepines/room-2.jpg",
};

export const PLANS = [
  { name: "A1", beds: 2, baths: 2, ft: "880", price: "645.00", img: "/twelvepines/room-1.jpg", body: "A two-bedroom layout with a private bath each, so mornings stay calm and evenings stay yours." },
  { name: "A1 Plus", beds: 2, baths: 2, ft: "940", price: "690.00", img: "/twelvepines/room-2.jpg", body: "The two-bedroom plan with upgraded finishes, a wider living room and a bench by the window." },
  { name: "B2", beds: 3, baths: 2, ft: "1,120", price: "610.00", img: "/twelvepines/room-3.jpg", body: "Three bedrooms around a shared kitchen and lounge, made for roommates who like to cook together." },
  { name: "B2 Plus", beds: 3, baths: 3, ft: "1,210", price: "655.00", img: "/twelvepines/room-4.jpg", body: "Three bedrooms and three baths, with built-in desks and shelving in every room." },
  { name: "C3", beds: 4, baths: 2, ft: "1,340", price: "585.00", img: "/twelvepines/room-5.jpg", body: "A four-bedroom layout with plenty of shared space and a bright, open living area." },
  { name: "C3 Plus", beds: 4, baths: 4, ft: "1,420", price: "640.00", img: "/twelvepines/room-6.jpg", body: "The four-bedroom plan with a bath for everyone and a sectional big enough for movie nights." },
];

export const LINES = [
  { title: "Campus", time: "4 min", w: "35%" },
  { title: "Groceries & pharmacy", time: "6 min", w: "55%" },
  { title: "Cafes & food spots", time: "9 min", w: "70%" },
];

export const AMENITIES = [
  { title: "Grilling Courtyard", body: "Shaded grills and long tables for easy evenings with friends.", img: "/twelvepines/grill.jpg" },
  { title: "Resort-Style Pool", body: "Cool off, catch some sun and reset between classes.", img: "/twelvepines/pool.jpg" },
  { title: "Study Rooms", body: "Quiet rooms with big windows for deep focus and group projects.", img: "/twelvepines/study.jpg" },
  { title: "Fitness Center", body: "Cardio and strength equipment, open whenever you are.", img: "/twelvepines/fitness.jpg" },
  { title: "Resident Lounge", body: "Armchairs, coffee and a corner for every kind of break.", img: "/twelvepines/lounge.jpg" },
];

export const STEPS = [
  { title: "Find your space", body: "Compare floor plans, pick the layout that fits your routine and choose your roommates or let us match you.", color: "#e8ceff", icon: "plan" },
  { title: "Apply in minutes", body: "Fill in a short online application. It is quick, clear and built to get you an answer without delays.", color: "#feb7b9", icon: "heart" },
  { title: "Move in, settle fast", body: "Once approved, your room is ready on arrival. Pick up your keys and start living comfortably from day one.", color: "#efe7e0", icon: "moon" },
];

export const QUOTES = [
  { name: "Sample resident A.", img: "/twelvepines/face-1.jpg", text: "\u201cMove-in took an afternoon. My room was ready, the wifi worked and I was at the pool by five. It made the first week of term so much easier.\u201d" },
  { name: "Sample resident B.", img: "/twelvepines/face-2.jpg", text: "\u201cThe study rooms are my favourite part. Quiet when I need it, and my friends are a two minute walk away when I do not.\u201d" },
  { name: "Sample resident C.", img: "/twelvepines/face-3.jpg", text: "\u201cHaving my own bathroom and an individual lease took a lot of stress out of sharing. The team answers messages fast too.\u201d" },
];

export const FAQS = [
  { q: "How do I apply for an apartment?", a: "Choose Apply Now, pick your lease term and floor plan, and complete the short online form. Applying with friends? Make sure everyone chooses the same floor plan." },
  { q: "What does individual leasing mean?", a: "Each resident signs their own lease and is only responsible for their share of the rent." },
  { q: "What do I need to apply?", a: "A photo ID, your student details and a guarantor if required. Your lease is generated once the application is reviewed." },
  { q: "Do I need a guarantor?", a: "Most first-year students apply with a guarantor. If you do not have one, ask the leasing team about the alternatives." },
  { q: "How long does approval take?", a: "Most applications are reviewed within two working days." },
  { q: "Can I apply if I am not a student?", a: "Twelve Pines is designed for students, but young professionals are welcome to ask about availability." },
  { q: "How do I pay rent?", a: "Rent is paid monthly through the resident portal by card or bank transfer." },
];

export const CONTACT = {
  address: ["12 Pinecrest Lane", "Halden, ST 00000 (sample)"],
  phone: "+1 (555) 012-1212",
  email: "hello@twelvepines.example",
  hours: ["Mon - Fri: 10am - 6pm", "Sat: 10am - 5pm", "Sun: 1pm - 5pm"],
};
