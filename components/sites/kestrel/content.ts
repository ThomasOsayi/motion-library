export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const IMG = {
  thumb: "1567894340315-735d7c361db0",
  cover: "1705976062088-5433328c2dcd",
  app: "1610475680335-dafab5475150",
};

export const LOCATIONS = [
  { name: "Logan Square", img: "1539125530496-3ca408f9c2d9", addr: "2410 N Milwaukee Ave", hours: "Mon to Sat 9am to 9pm, Sun 10am to 6pm", chairs: 8 },
  { name: "Wicker Park", img: "1571965065982-e46361be3604", addr: "1538 N Damen Ave", hours: "Mon to Sat 9am to 9pm, Sun 10am to 6pm", chairs: 6 },
  { name: "West Loop", img: "1711477270970-14340bee9000", addr: "908 W Randolph St", hours: "Mon to Fri 7am to 9pm, Sat 8am to 8pm", chairs: 10 },
  { name: "Pilsen", img: "1585636548840-d6f68632d2bf", addr: "1822 S Halsted St", hours: "Tue to Sun 10am to 8pm", chairs: 5 },
  { name: "Andersonville", img: "1747442318345-05eb86983b50", addr: "5310 N Clark St", hours: "Mon to Sat 9am to 8pm", chairs: 6 },
];

export const BARBERS = [
  { name: "Marco", img: "1599351431202-1e0f0137899a", text: "Twelve years behind the chair. Skin fades, beard sculpting and the hot towel finish everyone comes back for." },
  { name: "Dre", img: "1517832606299-7ae9b720a186", text: "Textured crops and curl work. Ask him about shape-ups that still look right three weeks later." },
  { name: "Theo", img: "1593702275687-f8b402bf1fb5", text: "Classic scissor cuts, side parts and the long-on-top looks that need a steady hand and patience." },
  { name: "Sami", img: "1599011176306-4a96f1516d4d", text: "Beard specialist. Straight razor lines, oil and balm, and a calm half hour in the middle of your week." },
];

export const APP = [
  "Reschedule or cancel without picking up the phone",
  "Pick your barber, your chair and your time in under a minute. Booking through the app is free.",
  "Get a reminder the day before, so you never miss a slot again",
];

export const PAPER = [
  { tag: "Grooming", date: "November 24, 2026", title: "Low taper or mid fade: how to choose the one that suits your head shape", img: "1759134198561-e2041049419c" },
  { tag: "Grooming", date: "November 12, 2026", title: "The wedding cut timeline: when to book you and your groomsmen", img: "1773904215697-e6c21fc27ac2" },
  { tag: "Style", date: "October 30, 2026", title: "Growing out a buzz cut without the awkward middle months", img: "1648221122323-572c13a31663" },
  { tag: "Care", date: "October 18, 2026", title: "Beard oil, balm or butter: what each one actually does", img: "1657105052497-f996284ffff8" },
  { tag: "Shop", date: "October 2, 2026", title: "Inside our West Loop shop: ten chairs and a coffee bar", img: "1759142449398-89357aa1bb36" },
];

export const FAQ = [
  { group: "General information & contacts", items: [
    ["Where are you located?", "Five shops across Chicago: Logan Square, Wicker Park, West Loop, Pilsen and Andersonville. Every address is in the Locations section above."],
    ["How do I reach you for general questions?", "Write to hello@kestrelbarbers.example and someone from the front desk will answer within one working day."],
    ["Are you hiring?", "We are always glad to meet licensed barbers. Send a short note and a few photos of your work to the same address."],
  ] },
  { group: "Additional information & support", items: [
    ["Do gift cards expire?", "No. Kestrel gift cards never expire and work at every shop."],
    ["How do I raise a complaint?", "Tell the shop lead on the day, or write to us. We would rather fix it than lose you."],
    ["Can I write for the Paper?", "If you have a grooming story or a style guide in you, pitch it to the editor at the address above."],
  ] },
  { group: "Services & conditions", items: [
    ["Will I be charged tax?", "Prices on the booking page include service only. Sales tax is added at checkout."],
    ["Are the drinks complimentary?", "Coffee, water and a soft drink are on us at every visit."],
    ["Will my hair be washed?", "Every cut ends with a rinse and style. Ask for a full wash and scalp massage as an add-on."],
  ] },
  { group: "Booking & cancellation", items: [
    ["Do I need an appointment?", "Walk-ins are welcome when a chair is free, but booking guarantees your barber and time."],
    ["What is your cancellation policy?", "Cancel or move your booking up to two hours before at no cost, in the app or online."],
    ["What happens if I miss my appointment?", "A missed booking without notice is charged half the service price on your next visit."],
  ] },
];
